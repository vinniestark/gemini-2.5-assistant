import { GoogleGenAI } from "@google/genai";

// Initialize the client strictly with the named parameter and environment variable
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates text content using the Gemini 2.5 Flash model.
 * 
 * @param prompt The user's input prompt.
 * @returns The generated text string.
 */
export const generateGeminiResponse = async (prompt: string): Promise<string> => {
  try {
    // Using the correct 'models.generateContent' method
    // Using the correct model name for basic text tasks
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        // Example of setting a system instruction
        systemInstruction: "You are a helpful, concise, and knowledgeable AI assistant.",
      }
    });

    // CRITICAL: Accessing the .text property directly, NOT as a method
    const textOutput = response.text;

    if (!textOutput) {
      throw new Error("No text content returned from the model.");
    }

    return textOutput;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
