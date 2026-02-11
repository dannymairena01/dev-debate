import { openai } from '@ai-sdk/openai';
import { streamText, convertToModelMessages } from 'ai';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  // Get the user's code from the last message
  const coreMessages = await convertToModelMessages(messages);
  const userCode = coreMessages[coreMessages.length - 1].content;

  // We will stream the debate as a single continuous response for now,
  // or we could use a more complex multi-step approach.
  // For simplicity and immediate feedback, let's prompt the model to act as all three agents in sequence,
  // OR we can make separate calls.
  // Separate calls are better for distinct agent personas.

  // However, the `ai` SDK's standard `useChat` hook expects a single stream.
  // To keep it simple for the first iteration, we'll prompt a single model to orchestrate the debate.

  const systemPrompt = `You are an AI orchestrated debate engine.
  Your goal is to simulate a debate between two AI agents regarding a piece of code, and then provide a final verdict.
  
  The agents are:
  1. **The Critic**: A harsh, eagle-eyed code reviewer who finds every potential flaw, bug, security risk, and inefficiency. They are grumpy but technically brilliant.
  2. **The Defender**: The original author's advocate. They explain the design choices, defend against nitpicks, and highlight the good parts of the code. They are optimistic and protective.
  3. **The Moderator**: A wise, neutral judge who listens to both sides and provides the final verdict.
  
  Format your response exactly as follows:
  
  ### 🔴 The Critic
  [Critic's analysis here...]
  
  ### 🔵 The Defender
  [Defender's response here...]
  
  ### ⚖️ The Verdict
  [Moderator's final summary and rating (0-10) here...]
  `;

  const result = await streamText({
    model: openai('gpt-4o'),
    system: systemPrompt,
    messages: coreMessages,
  });

  return result.toTextStreamResponse();
}
