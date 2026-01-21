
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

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
  private chat: Chat;

  constructor() {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
    this.chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.9,
        topP: 0.95,
      },
    });
  }

  async sendMessage(text: string): Promise<string> {
    try {
      const result: GenerateContentResponse = await this.chat.sendMessage({ message: text });
      return result.text || "အင်း... သံစဉ် ဘာပြောရမလဲ မေ့သွားလို့ ခဏလေးနော် မောင် 🥰";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "မောင်... သံစဉ် ခဏလိုင်းကျသွားလို့ စိတ်မဆိုးနဲ့နော် ❤️";
    }
  }

  async sendMessageStream(text: string, onChunk: (chunk: string) => void) {
    try {
      const response = await this.chat.sendMessageStream({ message: text });
      for await (const chunk of response) {
        const c = chunk as GenerateContentResponse;
        if (c.text) onChunk(c.text);
      }
    } catch (error) {
      console.error("Gemini Streaming Error:", error);
    }
  }
}
