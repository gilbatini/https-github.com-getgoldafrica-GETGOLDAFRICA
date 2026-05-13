import { GoogleGenAI } from "@google/genai";

// Declaration for process.env to satisfy TypeScript in Vite environment
declare const process: {
  env: {
    GEMINI_API_KEY?: string;
    [key: string]: string | undefined;
  };
};

let ai: GoogleGenAI | null = null;

export function getGeminiModel() {
  const apiKey = process.env.GEMINI_API_KEY;
  
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }

  if (!ai) {
    ai = new GoogleGenAI({ apiKey });
  }

  return ai;
}

export async function generateResponse(prompt: string) {
  const client = getGeminiModel();
  if (!client) {
    throw new Error("Gemini API Key not configured. Please add your key to the secrets.");
  }

  try {
    const response = await client.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    
    return response.text || "No response received.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}
