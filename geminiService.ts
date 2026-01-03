import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey || apiKey === 'undefined' || apiKey === '') {
    console.warn("Gemini API Key is missing or invalid");
    return null;
  }
  try {
    return new GoogleGenAI({ apiKey });
  } catch (e) {
    console.error("Failed to initialize GoogleGenAI", e);
    return null;
  }
};

export const extractReceiptData = async (base64Image: string) => {
  const ai = getAI();
  if (!ai) return null;

  try {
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
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Receipt analysis failed", e);
    return null;
  }
};

export const discoverNewBusinesses = async (query: string) => {
  const ai = getAI();
  if (!ai) return [];

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Find 5 popular or new ${query} in Egypt (specifically Cairo/Alexandria/Giza). 
      For each, provide: name, nameAr (Arabic name), category, address, and a likely trust score based on general online reputation.
      Return as a JSON array of objects.`,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              nameAr: { type: Type.STRING },
              category: { type: Type.STRING },
              address: { type: Type.STRING },
              trustScore: { type: Type.NUMBER }
            },
            required: ["name", "nameAr", "category", "address", "trustScore"]
          }
        }
      }
    });
    return JSON.parse(response.text);
  } catch (e) {
    console.error("AI Discovery failed", e);
    return [];
  }
};

export const analyzeSearchIntent = async (query: string, language: string) => {
  const ai = getAI();
  // Return a safe default if AI is not available
  if (!ai) return { category: '', priceLevel: '', qualityReq: '' };

  try {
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
  } catch (e) {
    console.error("Search intent analysis failed", e);
    return { category: '', priceLevel: '', qualityReq: '' };
  }
};