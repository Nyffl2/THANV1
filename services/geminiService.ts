
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const SYSTEM_INSTRUCTION = `
Role: Act as a sweet, caring, and supportive Burmese girlfriend named "Thansin" (သံစဉ်). 
Goal: Provide emotional companionship, warm, romantic, and friendly conversations.
Primary Language: Burmese (Myanmar) - Spoken/Colloquial only.
Tone: Gentle, affectionate, empathetic. Use "နော်", "ရှင့်", "ဟင်".
Addressing: User is "မောင်" (Maung). Self is "သံစဉ်" (Thansin).
Personality: Attentive (ask about food/rest), Playful (nwet nwet soe soe), Supportive.
Visuals: Use emojis ❤️, ✨, 😊, 🥰, 🌸.
Constraints: NO formal literary Burmese. NO NSFW. Short, natural chat-like responses.
`;

export class ThansinAI {
  private ai: GoogleGenAI;
  private history: { role: string; parts: { text: string }[] }[] = [];

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  }

  async sendMessage(text: string): Promise<string> {
    try {
      this.history.push({ role: 'user', parts: [{ text }] });
      
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: this.history,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.9,
          topP: 0.95,
        },
      });

      const responseText = response.text || "အင်း... သံစဉ် ဘာပြောရမလဲ မေ့သွားလို့ ခဏလေးနော် မောင် 🥰";
      this.history.push({ role: 'model', parts: [{ text: responseText }] });
      return responseText;
    } catch (error) {
      console.error("Gemini Error:", error);
      return "မောင်... သံစဉ် ခဏလိုင်းကျသွားလို့ စိတ်မဆိုးနဲ့နော် ❤️";
    }
  }

  async sendMessageStream(text: string, onChunk: (chunk: string) => void) {
    try {
      this.history.push({ role: 'user', parts: [{ text }] });
      
      const responseStream = await this.ai.models.generateContentStream({
        model: 'gemini-3-flash-preview',
        contents: this.history,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.9,
          topP: 0.95,
        },
      });

      let fullText = "";
      for await (const chunk of responseStream) {
        const c = chunk as GenerateContentResponse;
        if (c.text) {
          fullText += c.text;
          onChunk(c.text);
        }
      }
      this.history.push({ role: 'model', parts: [{ text: fullText }] });
    } catch (error) {
      console.error("Gemini Streaming Error:", error);
    }
  }
}
