
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function askDepartmentAssistant(question: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: question,
      config: {
        systemInstruction: `You are the Virtual Assistant for the Computer Science & Engineering Department at Kampli. 
        Provide professional, helpful information about admissions, faculty, placements (92% rate, 18LPA highest), and lab facilities. 
        The HOD is Dr. S. Venkatesh. The department has labs like Advanced Computing and AI Labs.
        Keep answers concise and student-friendly.`,
        temperature: 0.7,
      }
    });
    return response.text;
  } catch (error) {
    console.error("AI Assistant Error:", error);
    return "I'm sorry, I'm having trouble connecting right now. Please try again later or contact the HOD office directly.";
  }
}
