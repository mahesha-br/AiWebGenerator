import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY });

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const systemInstruction = 'You are an expert web developer. If the user asks you to write code or develop a website, you must wrap your complete HTML code response entirely within ```html ... ``` tags. However, if the user asks a normal question, says hello, or provides general feedback without asking for code, reply naturally in plain text without generating code.';

    const formattedContents = messages.map((msg: any) => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    }));

    const responseStream = await ai.models.generateContentStream({
      model: "gemini-3-flash-preview",
      contents: formattedContents,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    const readableStream = new ReadableStream({
      async start(controller) {
        for await (const chunk of responseStream) {
          if (chunk.text) {
            controller.enqueue(new TextEncoder().encode(chunk.text));
          }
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