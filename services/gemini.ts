
import { GoogleGenAI, Type } from "@google/genai";
import { Player, MatchContext, AnalysisOutput } from "../types";

export const generateTacticalReport = async (
  squad: Player[],
  context: MatchContext
): Promise<AnalysisOutput> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

  const squadText = squad.map(p => `
Player Name: ${p.name}
Position: ${p.position}
Tactical Style Suitability (0–10): ${p.tacticalSuitability}
Current Form (0–10): ${p.currentForm}
Fitness (%): ${p.fitness}
Avaibility: ${p.availability ? 'Yes' : 'No'}
  `).join('\n');

  const prompt = `
You are an elite football tactical AI acting as the Head Analyst for FC Barcelona.
Your task is to select the most optimal starting XI from the provided 15-player matchday squad.
You must strictly follow FC Barcelona’s tactical philosophy: positional play, ball dominance, high pressing, and technical superiority.

MATCH CONTEXT:
Opponent Name: ${context.opponentName}
Opponent Strength (1–5): ${context.opponentStrength}
Match Importance (1–5): ${context.matchImportance}
Preferred Formation: ${context.preferredFormation}
Tactical Style: ${context.tacticalStyle}

AVAILABLE SQUAD:
${squadText}

SELECTION RULES:
1. Select EXACTLY 11 players for the starting XI.
2. Respect formation position constraints strictly.
3. Players with fitness below 70% should be avoided unless unavoidable.
4. Against strong opponents (strength >= 4), prioritize defensive stability and experience.
5. For high-importance matches (importance >= 4), avoid risky low-form players.
6. Select only players whose availability is Yes.

SCORING LOGIC GUIDANCE:
Final Score = (0.35 * Form) + (0.30 * Fitness/10) + (0.20 * Tactical Suitability) - (0.15 * Opponent Strength)

OUTPUT:
Provide a comprehensive tactical report in the specified JSON structure.
`;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          formationUsed: { type: Type.STRING },
          startingXI: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                position: { type: Type.STRING }
              }
            }
          },
          bench: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                role: { type: Type.STRING }
              }
            }
          },
          captain: { type: Type.STRING },
          captainJustification: { type: Type.STRING },
          tacticalExplanation: { type: Type.STRING },
          keyStrengths: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          tacticalRisk: { type: Type.STRING }
        }
      }
    }
  });

  return JSON.parse(response.text);
};
