
import { GoogleGenAI } from "@google/genai";

// Ensure the API key is available from environment variables
if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Translates a given text to a target language using the Gemini API.
 * @param text The text to translate.
 * @param targetLanguage The language to translate the text into (e.g., "English").
 * @returns The translated text as a string.
 */
export const translateText = async (text: string, targetLanguage: string): Promise<string> => {
  try {
    const prompt = `Translate the following Italian text to ${targetLanguage}. 
Provide only the raw translation of the text, without any additional comments, introductions, or explanations.

Italian Text:
---
${text}
---
`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 0.2, // Lower temperature for more deterministic translation
      }
    });

    return response.text.trim();

  } catch (error) {
    console.error("Error calling Gemini API for translation:", error);
    // Re-throw a more user-friendly error
    throw new Error("Failed to translate text. Please check the console for details.");
  }
};
