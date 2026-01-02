import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { ChatGroq } from '@langchain/groq';
import { PromptTemplate } from '@langchain/core/prompts';
import { HumanMessage } from '@langchain/core/messages';

const requestSchema = z.object({
  input: z.string().min(1, 'Input is required'),
  gameState: z.string().optional(), // FEN notation or move history
  action: z.enum(['analyze', 'move', 'suggest', 'new_game']).optional(),
});

// Simple chess move validator (basic implementation)
function isValidChessMove(move: string): boolean {
  // Basic validation: should match chess notation (e.g., e4, Nf3, O-O, etc.)
  const chessMovePattern = /^([a-h][1-8]|[NBRQK][a-h]?[1-8]?x?[a-h][1-8]|O-O|O-O-O|O-O\+|O-O-O\+)(\+|#|=)?$/i;
  return chessMovePattern.test(move.trim()) || move.toLowerCase().includes('castle') || move.toLowerCase().includes('resign');
}

// Chess Agent Implementation
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { input, gameState, action } = requestSchema.parse(body);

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

    const actionType = action || (input.toLowerCase().includes('new game') || input.toLowerCase().includes('start') ? 'new_game' : 'analyze');

    let chessPrompt: PromptTemplate;
    let promptContext = '';

    if (actionType === 'new_game') {
      chessPrompt = PromptTemplate.fromTemplate(`
You are a chess master AI. The user wants to start a new game.

Provide:
1. Welcome message
2. Starting position explanation
3. Tips for the opening
4. Suggest a first move (e.g., e4, d4, Nf3)

Be encouraging and educational.
      `);
      promptContext = 'Starting new game';
    } else if (actionType === 'move') {
      const isValid = isValidChessMove(input);
      chessPrompt = PromptTemplate.fromTemplate(`
You are a chess master AI analyzing a chess move.

User Move: {move}
Game State: {gameState}
Move Valid: {isValid}

Analyze this move:
1. Is it legal? (if not, explain why)
2. Strategic evaluation (good/bad/neutral and why)
3. Positional assessment
4. Potential threats or opportunities
5. Suggested follow-up moves
6. Alternative moves to consider

Be specific and educational. Use chess notation.
      `);
      promptContext = `Analyzing move: ${input}`;
    } else {
      // Analyze or suggest
      chessPrompt = PromptTemplate.fromTemplate(`
You are a chess master AI providing chess analysis and suggestions.

User Query: {input}
Game State: {gameState}

Provide:
1. Position analysis
2. Best moves to consider
3. Strategic recommendations
4. Tactical opportunities
5. Potential threats
6. General chess advice if no specific position

Be comprehensive and educational. Use proper chess notation (e.g., e4, Nf3, O-O).
      `);
      promptContext = `Analysis for: ${input}`;
    }

    const move = actionType === 'move' ? input : '';
    const isValid = actionType === 'move' ? isValidChessMove(input) : true;

    const prompt = await chessPrompt.format({
      input: input.trim(),
      move: move,
      gameState: gameState || 'Standard starting position',
      isValid: isValid ? 'Yes' : 'No',
    });

    // Generate response with timeout
    const response = await Promise.race([
      llm.invoke([new HumanMessage(prompt)]),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Chess analysis timeout')), 25000)
      ),
    ]) as { content: string };

    // Format response
    let formattedResponse = `♟️ **Chess Master Analysis**\n\n`;
    formattedResponse += response.content;

    if (actionType === 'move' && !isValid) {
      formattedResponse += `\n\n⚠️ **Note:** The move "${input}" may not be in standard chess notation. Please use algebraic notation (e.g., e4, Nf3, O-O).`;
    }

    return NextResponse.json(
      {
        output: formattedResponse,
        metadata: {
          action: actionType,
          moveValid: actionType === 'move' ? isValid : null,
          hasGameState: !!gameState,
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

    if (error instanceof Error && error.message === 'Chess analysis timeout') {
      return NextResponse.json(
        { error: 'Analysis timed out. Please try again.' },
        { status: 504 }
      );
    }

    console.error('Chess agent error:', error);
    return NextResponse.json(
      { error: 'Failed to process chess request. Please check your API configuration.' },
      { status: 500 }
    );
  }
}

