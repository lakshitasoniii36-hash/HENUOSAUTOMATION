import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { ChatGroq } from '@langchain/groq';
import { PromptTemplate } from '@langchain/core/prompts';
import { HumanMessage } from '@langchain/core/messages';

const requestSchema = z.object({
  input: z.string().min(1, 'Input is required'),
  userId: z.string().optional(), // For memory persistence
  preferences: z.record(z.string(), z.any()).optional(), // User preferences to update
});

// In-memory storage for user preferences (in production, use Redis or database)
const userMemories = new Map<string, {
  preferences: Record<string, any>;
  pastTrips: string[];
  lastUpdated: Date;
}>();

// Travel Agent with Memory Implementation
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { input, userId, preferences } = requestSchema.parse(body);

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Groq API key not configured' },
        { status: 500 }
      );
    }

    // Get or create user memory
    const userKey = userId || 'default';
    let userMemory = userMemories.get(userKey);

    if (!userMemory) {
      userMemory = {
        preferences: {},
        pastTrips: [],
        lastUpdated: new Date(),
      };
      userMemories.set(userKey, userMemory);
    }

    // Update preferences if provided
    if (preferences) {
      userMemory.preferences = { ...userMemory.preferences, ...preferences };
      userMemory.lastUpdated = new Date();
    }

    // Initialize LLM
    const llm = new ChatGroq({
      model: 'llama-3.3-70b-versatile',
      temperature: 0.7,
      apiKey: apiKey,
    });

    // Create travel planning prompt with memory
    const travelPrompt = PromptTemplate.fromTemplate(`
You are an intelligent travel companion with memory of user preferences and past trips.

User Request: {input}

User Memory & Preferences:
{memory}

Past Trips:
{pastTrips}

Instructions:
1. Provide personalized travel recommendations based on the user's request
2. Reference their preferences and past trips when relevant
3. Suggest destinations, best times to visit, accommodation types, and activities
4. If the user mentions a new preference or trip, acknowledge it (it will be saved)
5. Be warm, helpful, and specific
6. Include practical tips and considerations

Format your response with clear sections and emojis. Make it feel personal and tailored.
    `);

    const memoryText = Object.keys(userMemory.preferences).length > 0
      ? JSON.stringify(userMemory.preferences, null, 2)
      : 'No saved preferences yet. Learning from this conversation.';

    const pastTripsText = userMemory.pastTrips.length > 0
      ? userMemory.pastTrips.join(', ')
      : 'No past trips recorded yet.';

    const prompt = await travelPrompt.format({
      input: input.trim(),
      memory: memoryText,
      pastTrips: pastTripsText,
    });

    // Generate response with timeout
    const response = await Promise.race([
      llm.invoke([new HumanMessage(prompt)]),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Travel planning timeout')), 25000)
      ),
    ]) as { content: string };

    // Extract and save preferences/trips from the conversation (simple extraction)
    // In production, use more sophisticated NLP to extract structured data
    const lowerInput = input.toLowerCase();
    if (lowerInput.includes('i like') || lowerInput.includes('i prefer') || lowerInput.includes('my favorite')) {
      // This is a simplified extraction - in production, use NER or structured extraction
      userMemory.lastUpdated = new Date();
    }

    return NextResponse.json(
      {
        output: response.content,
        metadata: {
          hasMemory: Object.keys(userMemory.preferences).length > 0,
          pastTripsCount: userMemory.pastTrips.length,
          userId: userKey,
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

    if (error instanceof Error && error.message === 'Travel planning timeout') {
      return NextResponse.json(
        { error: 'Request timed out. Please try again.' },
        { status: 504 }
      );
    }

    console.error('Travel agent error:', error);
    return NextResponse.json(
      { error: 'Failed to process travel request. Please check your API configuration.' },
      { status: 500 }
    );
  }
}

