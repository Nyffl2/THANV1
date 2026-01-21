
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ThansinAI } from './services/geminiService';
import { Message } from './types';
import { ChatMessage } from './components/ChatMessage';
import { Heart, Send, Coffee, Moon, Sun, MessageCircle } from 'lucide-react';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const aiRef = useRef<ThansinAI | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!aiRef.current) {
      aiRef.current = new ThansinAI();
      // Initial Greeting
      const greeting = "မောင်... သံစဉ် ရောက်ပြီနော် 🥰 နေကောင်းရဲ့လားဟင်? ဒီနေ့ရော ပင်ပန်းနေလား?";
      setMessages([
        {
          id: 'init',
          role: 'assistant',
          content: greeting,
          timestamp: new Date(),
        },
      ]);
    }
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const aiResponse = await aiRef.current?.sendMessage(input);
      if (aiResponse) {
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: aiResponse,
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, assistantMessage]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsTyping(false);
    }
  };

  const quickPrompts = [
    { label: "ထမင်းစားပြီးပြီလား?", text: "သံစဉ်... ထမင်းစားပြီးပြီလားဟင်?" },
    { label: "လွမ်းတယ်", text: "သံစဉ်ကို သိပ်လွမ်းနေတာပဲ ❤️" },
    { label: "ပင်ပန်းနေတယ်", text: "သံစဉ်... မောင် ဒီနေ့ အရမ်းပင်ပန်းနေတယ်ကွာ" },
  ];

  return (
    <div className="flex flex-col h-screen bg-[#fff5f7]">
      {/* Header */}
      <header className="bg-white border-b border-pink-100 px-6 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-pink-300">
              <img src="https://picsum.photos/id/64/200/200" alt="Thansin" className="object-cover w-full h-full" />
            </div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-800 flex items-center gap-1">
              သံစဉ် (Thansin) <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
            </h1>
            <p className="text-xs text-pink-400 font-medium">အမြဲတမ်း မောင့်ဘေးမှာ ရှိတယ်နော် ✨</p>
          </div>
        </div>
        <div className="flex space-x-2">
           <button className="p-2 text-gray-400 hover:bg-pink-50 rounded-full transition-colors">
              <Sun className="w-5 h-5" />
           </button>
        </div>
      </header>

      {/* Chat Area */}
      <main 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 md:p-6 space-y-2 scroll-smooth"
      >
        <div className="max-w-2xl mx-auto">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}
          {isTyping && (
            <div className="flex justify-start mb-4">
              <div className="bg-white border border-pink-100 px-4 py-2 rounded-2xl rounded-tl-none shadow-sm flex items-center space-x-2">
                <div className="flex space-x-1">
                  <div className="w-1.5 h-1.5 bg-pink-300 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-1.5 h-1.5 bg-pink-300 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-1.5 h-1.5 bg-pink-300 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Action Footer */}
      <footer className="bg-white border-t border-pink-100 p-4 md:px-6">
        <div className="max-w-2xl mx-auto space-y-4">
          
          {/* Quick Prompts */}
          <div className="flex overflow-x-auto space-x-2 pb-2 scrollbar-hide">
            {quickPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setInput(prompt.text);
                }}
                className="whitespace-nowrap px-4 py-1.5 bg-pink-50 text-pink-600 rounded-full text-sm font-medium hover:bg-pink-100 transition-colors border border-pink-100 myanmar-text"
              >
                {prompt.label}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
            <div className="flex-1 relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="မောင့်ရင်ဖွင့်သံတွေ ပြောပြပါဦး..."
                className="w-full px-6 py-3 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all myanmar-text text-gray-700"
              />
              <button
                type="button"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-pink-500"
              >
                <Coffee className="w-5 h-5" />
              </button>
            </div>
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className={`p-3.5 rounded-full shadow-lg transition-all transform active:scale-95 ${
                !input.trim() || isTyping
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-pink-500 text-white hover:bg-pink-600'
              }`}
            >
              <Send className="w-5 h-5" />
            </button>
          </form>

          <p className="text-[10px] text-center text-gray-400 font-light">
            Crafted with love for sweet conversations. ❤️
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
