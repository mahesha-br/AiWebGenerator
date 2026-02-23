import { createOpenRouter } from '@openrouter/ai-sdk-provider';
import { streamText } from 'ai';

const openrouter = createOpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const systemInstruction = {
      role: 'system',
      content: 'You are an expert web developer. You must always wrap your final code response entirely within ```html ... ``` tags. Include no other markdown formatting.'
    };

    const result = await streamText({
      model: openrouter('meta-llama/llama-3.1-8b-instruct:free'),
      messages: [systemInstruction, ...messages],
    });

    const readableStream = new ReadableStream({
      async start(controller) {
        for await (const chunk of result.textStream) {
          controller.enqueue(new TextEncoder().encode(chunk));
        }
        controller.close();
      },
    });

    return new Response(readableStream, {
      headers: {
        'Content-Type': 'text/plain',
        'Cache-Control': 'no-cache',
      },
    });
  } catch (error: any) {
    console.error("Error from AI:", error);
    const errMessage = error?.message || "Internal Server Error";
    return new Response(JSON.stringify({ error: errMessage }), {
      status: error?.statusCode || 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}