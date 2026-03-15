import { GoogleGenAI } from "@google/genai";
import * as dotenv from 'dotenv';
dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY });

async function main() {
  try {
    const formattedContents = [{ role: 'user', parts: [{ text: "Hello" }] }];
    const responseStream = await ai.models.generateContentStream({
      model: "gemini-3-flash-preview",
      contents: formattedContents,
      config: {
        systemInstruction: "You are a bot",
      }
    });
    for await (const chunk of responseStream) {
      console.log(chunk.text);
    }
  } catch (error) {
    console.error("ERROR:", error);
  }
}
main();
