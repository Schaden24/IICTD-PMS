
import { GoogleGenAI } from "@google/genai";

export async function getDashboardInsights(dataSummary: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze this IICTD Infrastructure dashboard data and provide 3 brief, actionable insights for the team. Keep it professional and focused on efficiency. 
      Data Summary: ${dataSummary}`,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return "Unable to generate insights at this time. Focus on completing current ongoing tasks.";
  }
}
