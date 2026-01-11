import { GoogleGenAI, Type } from "@google/genai";
import { ImageSize } from '../types';

const getClient = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

// Chatbot using Gemini 3 Pro
export const sendChatMessage = async (history: { role: string; parts: { text: string }[] }[], message: string) => {
  const ai = getClient();
  const chat = ai.chats.create({
    model: 'gemini-3-pro-preview',
    history: history,
    config: {
      systemInstruction: "You are a helpful, knowledgeable real estate agent assistant for LuxeEstate. You provide concise, polite, and sales-oriented answers.",
    }
  });
  
  const result = await chat.sendMessage({ message });
  return result.text;
};

// Grounded Search for Market Trends using Gemini 3 Flash
export const getMarketTrends = async () => {
  const ai = getClient();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "What are the top 3 current real estate market trends in the US for 2025? Provide a title and a short 1-sentence summary for each.",
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              summary: { type: Type.STRING },
            }
          }
        }
      }
    });
    
    // The response text might contain the JSON. 
    // Sometimes grounding chunks are separate, but we asked for JSON response.
    return response.text ? JSON.parse(response.text) : [];
  } catch (e) {
    console.error("Market trends error", e);
    return [
      { title: "Interest Rates Stabilizing", summary: "Mortgage rates are seeing a leveling off, encouraging more buyers to enter the market." },
      { title: "Suburban Revival", summary: "Demand for suburban properties continues to grow as remote work policies solidify." },
      { title: "Green Homes", summary: "Eco-friendly and energy-efficient homes are commanding premium prices." }
    ];
  }
};

// Maps Grounding for Property Scout using Gemini 2.5 Flash
export const findNearbyPlaces = async (location: string, type: string) => {
  const ai = getClient();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Find 3 popular ${type} in or near ${location}. Return a bulleted list with names and ratings if available.`,
      config: {
        tools: [{ googleMaps: {} }],
      }
    });
    return response.text;
  } catch (e) {
    console.error("Maps error", e);
    return "Unable to load map data at this time.";
  }
};

// Image Generation using Gemini 3 Pro Image
export const generateDreamHome = async (prompt: string, size: ImageSize = ImageSize.Size1K) => {
  const ai = getClient();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        imageConfig: {
          imageSize: size,
          aspectRatio: "16:9"
        }
      }
    });
    
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (e) {
    console.error("Image gen error", e);
    throw e;
  }
};

// Image Editing using Gemini 2.5 Flash Image
export const editRoomImage = async (base64Image: string, prompt: string) => {
  const ai = getClient();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/png',
              data: base64Image
            }
          },
          { text: prompt }
        ]
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (e) {
    console.error("Image edit error", e);
    throw e;
  }
};

// Fast AI for quick summaries using Gemini 2.5 Flash Lite
export const getQuickSummary = async (text: string) => {
    const ai = getClient();
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-lite-latest',
        contents: `Summarize this property description in 10 words or less: ${text}`
    });
    return response.text;
}
