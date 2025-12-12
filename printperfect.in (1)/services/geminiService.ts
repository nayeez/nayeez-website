import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateDesignAdvice = async (userQuery: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are an expert graphic design consultant for PrintPerfect.in. 
      The user is asking for advice on printing products or design ideas. 
      Keep your answer concise (under 80 words), encouraging, and professional.
      
      User Query: ${userQuery}`,
    });
    return response.text || "I couldn't generate a design tip right now. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to our design brain. Please try again later.";
  }
};