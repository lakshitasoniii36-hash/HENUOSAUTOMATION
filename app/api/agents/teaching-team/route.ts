import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { ChatGroq } from '@langchain/groq';
import { PromptTemplate } from '@langchain/core/prompts';
import { HumanMessage } from '@langchain/core/messages';

const requestSchema = z.object({
  input: z.string().min(1, 'Input is required'),
  learningStyle: z.enum(['visual', 'auditory', 'kinesthetic', 'reading']).optional(),
});

// Teaching Agent Team Implementation - Multi-Agent System
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { input, learningStyle } = requestSchema.parse(body);

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Groq API key not configured' },
        { status: 500 }
      );
    }

    // Initialize LLM for all agents
    const llm = new ChatGroq({
      model: 'llama-3.3-70b-versatile',
      temperature: 0.6,
      apiKey: apiKey,
    });

    // Agent 1: Concept Explainer
    const conceptPrompt = PromptTemplate.fromTemplate(`
You are the Concept Explainer agent in a teaching team. Your role is to break down complex topics into clear, digestible concepts.

Topic/Question: {input}
Learning Style: {learningStyle}

Provide:
1. Core concepts broken down step-by-step
2. Foundational understanding
3. Key terminology explained simply
4. How concepts relate to each other

Keep it clear and structured. Use analogies when helpful.
    `);

    // Agent 2: Example Provider
    const examplePrompt = PromptTemplate.fromTemplate(`
You are the Example Provider agent. Your role is to provide real-world examples and applications.

Topic: {input}
Learning Style: {learningStyle}

Provide:
1. 3-5 concrete, relatable examples
2. Real-world applications
3. Case studies or scenarios
4. Visual descriptions if helpful

Make examples diverse and memorable.
    `);

    // Agent 3: Practice Generator
    const practicePrompt = PromptTemplate.fromTemplate(`
You are the Practice Generator agent. Your role is to create exercises and practice problems.

Topic: {input}
Learning Style: {learningStyle}

Provide:
1. 2-3 practice problems or exercises
2. Step-by-step solutions
3. Tips for approaching similar problems
4. Progressive difficulty levels

Make practice engaging and educational.
    `);

    // Agent 4: Assessment Creator
    const assessmentPrompt = PromptTemplate.fromTemplate(`
You are the Assessment Creator agent. Your role is to create knowledge checks and assessments.

Topic: {input}
Learning Style: {learningStyle}

Provide:
1. 3-5 quiz questions or knowledge checks
2. Answers with explanations
3. Self-assessment criteria
4. Progress indicators

Make assessments fair and educational.
    `);

    const style = learningStyle || 'reading';

    // Run all agents in parallel
    const [conceptPromptText, examplePromptText, practicePromptText, assessmentPromptText] = await Promise.all([
      conceptPrompt.format({ input: input.trim(), learningStyle: style }),
      examplePrompt.format({ input: input.trim(), learningStyle: style }),
      practicePrompt.format({ input: input.trim(), learningStyle: style }),
      assessmentPrompt.format({ input: input.trim(), learningStyle: style }),
    ]);

    const [conceptResponse, exampleResponse, practiceResponse, assessmentResponse] = await Promise.all([
      llm.invoke([new HumanMessage(conceptPromptText)]),
      llm.invoke([new HumanMessage(examplePromptText)]),
      llm.invoke([new HumanMessage(practicePromptText)]),
      llm.invoke([new HumanMessage(assessmentPromptText)]),
    ]);

    // Combine responses from all agents
    const combinedResponse = `👨‍🏫 **Teaching Team - Multi-Agent Response**

**Topic:** ${input}

---

📚 **Concept Explainer Agent:**
${(conceptResponse as { content: string }).content}

---

💡 **Example Provider Agent:**
${(exampleResponse as { content: string }).content}

---

✏️ **Practice Generator Agent:**
${(practiceResponse as { content: string }).content}

---

📊 **Assessment Creator Agent:**
${(assessmentResponse as { content: string }).content}

---

*This response was generated collaboratively by our specialized teaching agent team, each focusing on different aspects of learning.*`;

    return NextResponse.json(
      {
        output: combinedResponse,
        metadata: {
          agentsUsed: 4,
          learningStyle: style,
          collaborative: true,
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

    console.error('Teaching team error:', error);
    return NextResponse.json(
      { error: 'Failed to process teaching request. Please check your API configuration.' },
      { status: 500 }
    );
  }
}

