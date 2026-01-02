import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { ChatGroq } from '@langchain/groq';
import { PromptTemplate } from '@langchain/core/prompts';
import { HumanMessage } from '@langchain/core/messages';

const requestSchema = z.object({
  input: z.string().min(1, 'Input is required'),
  category: z.enum(['tech', 'business', 'science', 'general', 'ai']).optional(),
});

// News & Podcast Agent Implementation
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { input, category } = requestSchema.parse(body);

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
      temperature: 0.7,
      apiKey: apiKey,
    });

    // Create news and podcast prompt
    const newsPrompt = PromptTemplate.fromTemplate(`
You are an expert news curator and podcast recommendation AI. Based on the user's interest, provide:

1. **Latest News Summary** (5-7 relevant news items):
   - Headline
   - Brief summary (2-3 sentences)
   - Why it's relevant to the user's interest

2. **Podcast Recommendations** (5-7 podcasts):
   - Podcast name
   - Episode title or general topic
   - Why it matches their interest
   - Brief description

User Interest: {input}
Category: {category}

Format your response clearly with emojis and sections. Make it engaging and informative.
Current date context: {date}
    `);

    const prompt = await newsPrompt.format({
      input: input.trim(),
      category: category || 'general',
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }),
    });

    // Generate response with timeout
    const response = await Promise.race([
      llm.invoke([new HumanMessage(prompt)]),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('News fetch timeout')), 25000)
      ),
    ]) as { content: string };

    return NextResponse.json(
      {
        output: response.content,
        metadata: {
          category: category || 'general',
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

    if (error instanceof Error && error.message === 'News fetch timeout') {
      return NextResponse.json(
        { error: 'Request timed out. Please try again.' },
        { status: 504 }
      );
    }

    console.error('News & Podcast error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch news and podcasts. Please check your API configuration.' },
      { status: 500 }
    );
  }
}

