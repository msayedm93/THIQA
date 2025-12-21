
import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const extractReceiptData = async (base64Image: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        { inlineData: { data: base64Image, mimeType: 'image/jpeg' } },
        { text: `Analyze this receipt. 
        1. Extract: Business Name, Date, Time, Total Amount, Tax ID. 
        2. Tamper Detection: Does this look photoshopped or taken from a screen? 
        Return as JSON.` }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          businessName: { type: Type.STRING },
          date: { type: Type.STRING },
          time: { type: Type.STRING },
          amount: { type: Type.NUMBER },
          taxId: { type: Type.STRING },
          isTampered: { type: Type.BOOLEAN },
          tamperReason: { type: Type.STRING }
        },
        required: ["businessName", "isTampered"]
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Failed to parse AI response", e);
    return null;
  }
};

export const analyzeSearchIntent = async (query: string, language: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `The user searched for: "${query}" in ${language}. 
    Translate this into a structured search intent (Category, Price Level, Quality Requirement). 
    Return JSON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          category: { type: Type.STRING },
          priceLevel: { type: Type.STRING, description: 'low, medium, or high' },
          qualityReq: { type: Type.STRING, description: 'expert, basic, or generic' }
        }
      }
    }
  });
  return JSON.parse(response.text);
};

export const checkFraudPatterns = async (reviews: any[]) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze these recent review patterns for fraud (Review Bursts): ${JSON.stringify(reviews)}. 
    Is there suspicious activity? Return JSON with boolean 'isFlagged' and 'reason'.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          isFlagged: { type: Type.BOOLEAN },
          reason: { type: Type.STRING }
        }
      }
    }
  });
  return JSON.parse(response.text);
};
