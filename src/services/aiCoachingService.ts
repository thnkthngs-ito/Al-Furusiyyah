import { GoogleGenAI, Type } from "@google/genai";
import { ShotData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface TrainingMetrics {
  accuracy: number;
  heartRate: number;
  drawForce: number;
  sessionTime: number;
}

export async function getCoachingFeedback(metrics: TrainingMetrics, recentShots?: ShotData[]) {
  try {
    const shotContext = recentShots && recentShots.length > 0 
      ? `Recent shots analysis: ${JSON.stringify(recentShots.map(s => ({ accuracy: s.accuracy, drift: s.trajectoryDrift, release: s.releaseTime })))}.`
      : "No recent shots recorded yet.";

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `As a Mamluk Archery Master (AI al-Ramī), analyze these current session metrics and recent shot history to provide a single, short, actionable coaching tip (max 15 words). 
      Metrics: Accuracy ${metrics.accuracy.toFixed(1)}%, Heart Rate ${metrics.heartRate} BPM, Draw Force ${metrics.drawForce} lbs, Session Time ${metrics.sessionTime}s.
      ${shotContext}
      CRITICAL: Consider the archer's Sakinah sync (Heart Rate) and overall Session Time. If heart rate is high, advise on breath and stillness. If session time is long, consider fatigue.
      Focus on Sabr (patience), Sakinah (stillness), or technical alignment. Use a wise, tactical tone.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            tip: { type: Type.STRING, description: "The coaching tip" },
            category: { type: Type.STRING, enum: ["SABR", "SAKINAH", "TECHNIQUE"], description: "The focus area" }
          },
          required: ["tip", "category"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("AI Coaching Error:", error);
    return { tip: "Focus your breath, Archer. Stillness is the key.", category: "SAKINAH" };
  }
}

export async function getShotAnalysis(shots: ShotData[]) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `As a Mamluk Archery Master (AI al-Ramī), analyze the last ${shots.length} shots and provide detailed feedback on release, follow-through, and arrow trajectory. 
      Shots: ${JSON.stringify(shots)}.
      Provide a summary of the performance and specific advice for each area.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: "Overall summary of the shot series" },
            release: { type: Type.STRING, description: "Feedback on the release technique" },
            followThrough: { type: Type.STRING, description: "Feedback on the follow-through" },
            trajectory: { type: Type.STRING, description: "Feedback on the arrow trajectory" },
            score: { type: Type.NUMBER, description: "Overall tactical score (0-100)" },
            highlightJoints: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING }, 
              description: "IDs of joints that were critical to this shot's performance (e.g., 'elbow_r', 'wrist_l')" 
            }
          },
          required: ["summary", "release", "followThrough", "trajectory", "score", "highlightJoints"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Shot Analysis Error:", error);
    return {
      summary: "Your shots show potential, but your focus must be sharpened.",
      release: "Ensure your fingers are relaxed at the moment of release.",
      followThrough: "Maintain your stance until the arrow finds its mark.",
      trajectory: "Correct for the wind vector more aggressively.",
      score: 75,
      highlightJoints: ["elbow_r", "wrist_l"]
    };
  }
}

export async function getCoachingVoice(text: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `Say with a calm, authoritative, wise master's voice: ${text}` }] }],
      config: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Charon' }, // Charon sounds more mature/wise
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    return base64Audio;
  } catch (error) {
    console.error("TTS Error:", error);
    return null;
  }
}
