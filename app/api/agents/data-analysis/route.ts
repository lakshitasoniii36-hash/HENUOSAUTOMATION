import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { ChatGroq } from '@langchain/groq';
import { PromptTemplate } from '@langchain/core/prompts';
import { HumanMessage } from '@langchain/core/messages';

const requestSchema = z.object({
  input: z.string().min(1, 'Input is required'),
  data: z.string().optional(), // Optional CSV or JSON data
});

// Data Analysis Agent Implementation
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { input, data } = requestSchema.parse(body);

    // Check for Groq API key
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Groq API key not configured' },
        { status: 500 }
      );
    }

    // Initialize LLM
    const llm = new ChatGroq({
      model: 'llama-3.3-70b-versatile',
      temperature: 0.3,
      apiKey: apiKey,
    });

    // Create analysis prompt
    const analysisPrompt = PromptTemplate.fromTemplate(`
You are an expert data analyst AI. Analyze the following request and provide comprehensive insights.

User Request: {input}
{dataSection}

Provide:
1. Key insights and patterns
2. Statistical observations
3. Recommendations
4. Potential concerns or anomalies
5. Actionable next steps

Format your response clearly with sections and bullet points.
    `);

    const dataSection = data
      ? `\n\nData provided:\n${data}\n\nAnalyze this data according to the user's request.`
      : '\n\nNote: No data was provided. Provide general analytical guidance based on the request.';

    const prompt = await analysisPrompt.format({
      input: input.trim(),
      dataSection,
    });

    // Generate analysis with timeout
    const response = await Promise.race([
      llm.invoke([new HumanMessage(prompt)]),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Analysis timeout')), 25000)
      ),
    ]) as { content: string };

    return NextResponse.json(
      {
        output: response.content,
        metadata: {
          analyzed: !!data,
          timestamp: new Date().toISOString(),
        }
      },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input', details: error.issues },
        { status: 400 }
      );
    }

    if (error instanceof Error && error.message === 'Analysis timeout') {
      return NextResponse.json(
        { error: 'Analysis timed out. Please try with a smaller dataset or simpler query.' },
        { status: 504 }
      );
    }

    console.error('Data analysis error:', error);
    return NextResponse.json(
      { error: 'Failed to perform data analysis. Please check your API configuration.' },
      { status: 500 }
    );
  }
}

