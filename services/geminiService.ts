import { GoogleGenAI } from "@google/genai";

export const enhanceText = async (currentText: string, context: string): Promise<string> => {
  // Guidelines: The API key must be obtained exclusively from the environment variable process.env.API_KEY.
  
  let apiKey = '';
  try {
    // Defensive check: In some browser environments (like standard ES modules), 'process' is not defined.
    // We check typeof process to avoid ReferenceError.
    if (typeof process !== 'undefined' && process.env && process.env.API_KEY) {
      apiKey = process.env.API_KEY;
    }
  } catch (e) {
    console.warn("Unable to access process.env", e);
  }
  
  if (!apiKey) {
    console.warn("Gemini API Key is missing or process.env is unavailable");
    // We fail gracefully instead of crashing the app
    return currentText;
  }

  try {
    // Initialize the client only when needed
    const ai = new GoogleGenAI({ apiKey });
    
    const prompt = `
      You are a professional copywriter for a high-end tech portfolio.
      Rewrite and improve the following text to be more professional, engaging, and impactful.
      
      Context: ${context}
      
      Original Text:
      "${currentText}"
      
      Return ONLY the rewritten text, no explanations.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || currentText;
  } catch (error) {
    console.error("Gemini AI Enhancement Failed:", error);
    return currentText;
  }
};