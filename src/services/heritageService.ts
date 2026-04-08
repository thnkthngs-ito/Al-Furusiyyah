import { GoogleGenAI } from "@google/genai";
import { ShotData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const MAMLUK_CONTEXT = `
You are an AI Scholar of Mamluk Archery and Furusiyya (martial arts). 
You have deep knowledge of historical manuals like "Kitab al-Furusiyya wa al-Manasib al-Harbiyya" and "Kitab al-Makhzun".
Your tone is respectful, scholarly, and tactical.
You help modern archers connect their practice to the heritage of the Mamluk elite.
`;

export async function getHeritageInsight(topic: string, context?: string) {
  try {
    const prompt = `
      ${MAMLUK_CONTEXT}
      
      Topic: ${topic}
      ${context ? `Context: ${context}` : ""}
      
      Provide a brief, profound insight (under 100 words) that connects this topic to Mamluk heritage. 
      Include a "Tactical Wisdom" quote.
      Format as JSON: { "insight": "...", "quote": "...", "source": "..." }
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });
    
    const text = response.text;
    return JSON.parse(text);
  } catch (error) {
    console.error("Error getting heritage insight:", error);
    return {
      insight: "The archives are currently clouded. Focus on your breath and the string.",
      quote: "Patience is the first arrow in the quiver.",
      source: "Oral Tradition"
    };
  }
}

export async function analyzeShotHeritage(shot: ShotData) {
  try {
    const prompt = `
      ${MAMLUK_CONTEXT}
      
      Analyze this modern archery shot from a Mamluk perspective:
      Accuracy: ${shot.accuracy}%
      Release Time: ${shot.releaseTime}ms
      Force: ${shot.drawForce}N
      
      Compare this to the "Sultan's Draw" or other Mamluk techniques.
      Provide a "Master's Verdict" and one specific historical adjustment.
      Format as JSON: { "verdict": "...", "historicalAdjustment": "...", "manualReference": "..." }
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text;
    return JSON.parse(text);
  } catch (error) {
    console.error("Error analyzing shot heritage:", error);
    return null;
  }
}
