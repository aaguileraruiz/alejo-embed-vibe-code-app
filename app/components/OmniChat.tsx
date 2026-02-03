"use client";

import { useState } from "react";
import { MessageSquare, X, Send, Sparkles } from "lucide-react";

export default function OmniChat() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-96 h-[500px] bg-white rounded-xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 fade-in duration-200">
          {/* Header */}
          <div className="bg-brand-primary p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-accent" />
              <div>
                <h3 className="font-bold text-sm">Data Assistant</h3>
                <p className="text-xs text-white/80">Ask questions about your data</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Mock Chat Content */}
          <div className="flex-1 bg-gray-50 p-4 overflow-y-auto">
             <div className="flex flex-col gap-3">
                <div className="self-start bg-white p-3 rounded-lg rounded-tl-none shadow-sm border border-gray-100 max-w-[85%]">
                    <p className="text-sm text-gray-700">Hello! I'm your AI data assistant. How can I help you analyze the figures today?</p>
                </div>
             </div>
          </div>

          {/* Input Area */}
          <div className="p-3 bg-white border-t border-gray-200 flex gap-2">
            <input
                type="text"
                placeholder="Ask a question..."
                className="flex-1 bg-gray-100 border-0 rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-brand-primary focus:outline-none"
            />
            <button className="bg-brand-primary text-white p-2 rounded-full hover:bg-brand-secondary transition">
                <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`${
            isOpen ? 'bg-gray-500 hover:bg-gray-600' : 'bg-brand-primary hover:bg-brand-secondary'
        } text-white p-4 rounded-full shadow-lg transition-all duration-200 flex items-center justify-center`}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </button>
    </div>
  );
}