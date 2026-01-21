
import React from 'react';
import { Message } from '../types';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isAssistant = message.role === 'assistant';

  return (
    <div className={`flex w-full mb-4 ${isAssistant ? 'justify-start' : 'justify-end'}`}>
      {isAssistant && (
        <div className="w-8 h-8 rounded-full bg-pink-200 flex items-center justify-center mr-2 shadow-sm border border-pink-300">
          <span className="text-sm">🌸</span>
        </div>
      )}
      <div
        className={`max-w-[80%] px-4 py-2 rounded-2xl shadow-sm text-sm md:text-base myanmar-text ${
          isAssistant
            ? 'bg-white text-gray-800 rounded-tl-none border border-pink-100'
            : 'bg-pink-500 text-white rounded-tr-none'
        }`}
      >
        <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
        <span className="text-[10px] opacity-60 mt-1 block text-right">
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </div>
  );
};
