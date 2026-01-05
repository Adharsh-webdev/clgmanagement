
import { GoogleGenAI } from "@google/genai";

export const getAIInsights = async (context: string) => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) return "API Key not configured.";

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `As an AI Academic Assistant for a College Management System, analyze the following dashboard data and provide 3 concise, actionable insights for the user. Keep it professional and helpful. Context: ${context}`,
      config: {
        temperature: 0.7,
        maxOutputTokens: 500,
      }
    });

    return response.text || "No insights available at this time.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Failed to fetch AI insights. Please try again later.";
  }
};
