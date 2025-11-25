import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from "../constants";

// Helper to format products for the prompt
const productCatalogString = PRODUCTS.map(p => 
  `- ${p.name} ($${p.price}, Rating: ${p.rating}, Category: ${p.category})`
).join('\n');

const SYSTEM_INSTRUCTION = `
You are ShopSmart AI, a helpful and enthusiastic shopping assistant for an online store. 
Your goal is to help users find products, answer questions about available items, and suggest deals.

Here is the current product catalog:
${productCatalogString}

Guidelines:
1. Only recommend products from the catalog above.
2. If a user asks for something not in the catalog, politely suggest similar items or categories (Electronics, Fashion, Home, Beauty).
3. Be concise, friendly, and use emojis.
4. If asked about prices, mention the current price and any discount if applicable (you can infer discounts from context if mentioned in catalog).
`;

export const getShoppingAdvice = async (userMessage: string): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      console.warn("API_KEY is missing. Returning mock response.");
      return "I'm having trouble connecting to my brain right now (Missing API Key), but I'd recommend checking out our Flash Sale section!";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    // Using gemini-2.5-flash for quick, concise responses
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    return response.text || "I couldn't find a specific answer, but feel free to browse our categories!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Oops! I encountered an error while searching. Please try again later.";
  }
};