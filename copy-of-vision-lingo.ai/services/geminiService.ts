import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const apiKey = process.env.API_KEY || '';

// Initialize the Gemini API client
const ai = new GoogleGenAI({ apiKey });

export const analyzeImageWithGemini = async (
  base64Image: string,
  targetLanguage: string
): Promise<AnalysisResult> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please check your configuration.");
  }

  // Remove data URL prefix if present (e.g., "data:image/jpeg;base64,")
  const cleanBase64 = base64Image.split(',')[1] || base64Image;

  try {
    const prompt = `
      1. Analyze the provided image and generate a concise, factual description in English.
      2. Translate that exact English description into ${targetLanguage}.
      
      Return the result in JSON format with keys: 'englishCaption' and 'translatedCaption'.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg', // Assuming JPEG for simplicity, logic works for PNG too usually
              data: cleanBase64
            }
          },
          {
            text: prompt
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            englishCaption: { type: Type.STRING },
            translatedCaption: { type: Type.STRING }
          },
          required: ["englishCaption", "translatedCaption"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const parsedResult = JSON.parse(text) as AnalysisResult;
    return parsedResult;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to analyze image. Please try again.");
  }
};
