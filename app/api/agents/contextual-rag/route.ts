import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { ChatGroq } from '@langchain/groq';
import { PromptTemplate } from '@langchain/core/prompts';
import { HumanMessage } from '@langchain/core/messages';

const requestSchema = z.object({
  input: z.string().min(1, 'Input is required'),
  documents: z.array(z.string()).optional(), // Optional documents to add to knowledge base
});

// Simple in-memory knowledge base (in production, use a vector DB like Pinecone, Weaviate, etc.)
const knowledgeBase: Array<{ content: string; topic: string; source: string }> = [
  {
    content: 'AI automation refers to the use of artificial intelligence to automate tasks that typically require human intelligence. This includes natural language processing, decision-making, and pattern recognition.',
    topic: 'AI Basics',
    source: 'default',
  },
  {
    content: 'RAG (Retrieval-Augmented Generation) combines information retrieval with language generation. It retrieves relevant documents and uses them as context to generate accurate, informed responses.',
    topic: 'RAG Technology',
    source: 'default',
  },
  {
    content: 'Vector databases store documents as embeddings, allowing for semantic search. Similar concepts are found even if exact keywords differ, enabling more intelligent information retrieval.',
    topic: 'Vector Databases',
    source: 'default',
  },
];

// Simple keyword-based retrieval (in production, use semantic search with embeddings)
function retrieveRelevantDocs(query: string, limit: number = 3) {
  const queryLower = query.toLowerCase();
  const scored = knowledgeBase.map(doc => {
    const contentLower = doc.content.toLowerCase();
    const topicLower = doc.topic.toLowerCase();
    let score = 0;

    // Simple keyword matching
    const queryWords = queryLower.split(/\s+/);
    queryWords.forEach(word => {
      if (contentLower.includes(word)) score += 2;
      if (topicLower.includes(word)) score += 3;
    });

    return { ...doc, score };
  });

  return scored
    .filter(doc => doc.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

// Contextual RAG Agent Implementation
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { input, documents } = requestSchema.parse(body);

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Groq API key not configured' },
        { status: 500 }
      );
    }

    // Add new documents if provided
    if (documents && documents.length > 0) {
      documents.forEach((doc, idx) => {
        knowledgeBase.push({
          content: doc,
          topic: 'User Document',
          source: `user-${idx}`,
        });
      });
    }

    // Retrieve relevant context
    const relevantDocs = retrieveRelevantDocs(input, 3);

    // Initialize LLM
    const llm = new ChatGroq({
      model: 'llama-3.3-70b-versatile',
      temperature: 0.3,
      apiKey: apiKey,
    });

    // Create RAG prompt
    const ragPrompt = PromptTemplate.fromTemplate(`
You are an intelligent assistant that answers questions based on the provided context.

Context from knowledge base:
{context}

User Question: {question}

Instructions:
1. Answer the question using the context provided above
2. If the context doesn't contain enough information, say so and provide a general answer
3. Cite which parts of the context you used (mention the topic or source if available)
4. Be precise and concise
5. If the question is unclear, ask for clarification

Answer:
    `);

    const context = relevantDocs
      .map((doc, idx) => `[${idx + 1}] ${doc.content}${doc.topic ? ` (Topic: ${doc.topic})` : ''}`)
      .join('\n\n');

    const prompt = await ragPrompt.format({
      question: input.trim(),
      context: context || 'No relevant context found in knowledge base.',
    });

    // Generate response with timeout
    const response = await Promise.race([
      llm.invoke([new HumanMessage(prompt)]),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('RAG query timeout')), 25000)
      ),
    ]) as { content: string };

    return NextResponse.json(
      {
        output: response.content,
        metadata: {
          sourcesFound: relevantDocs.length,
          hasContext: context.length > 0,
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

    if (error instanceof Error && error.message === 'RAG query timeout') {
      return NextResponse.json(
        { error: 'Query timed out. Please try a simpler question.' },
        { status: 504 }
      );
    }

    console.error('RAG error:', error);
    return NextResponse.json(
      { error: 'Failed to process RAG query. Please check your API configuration.' },
      { status: 500 }
    );
  }
}

