"use client";

import { useState, useRef, useEffect } from "react";
import { MOCK_DATA } from "@/lib/mockData";
import { Send, Bot, User as UserIcon } from "lucide-react";
import ChatMessage from "./ChatMessage";

export default function Chatbot() {
  const [messages, setMessages] = useState<{ role: "bot" | "user"; text: string }[]>([
    { role: "bot", text: "Identity verified. Forensic Neural Engine online. How can I assist with the ACME report?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: "user", text: userMsg }]);
    setInput("");

    // Simulate thinking
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      let response = "I'm sorry, I couldn't find specific data for that query. Try asking about 'compliance summary', 'missing documents', or 'ISO 37001'.";

      const lower = userMsg.toLowerCase();
      if (lower.includes("summary") || lower.includes("result")) response = MOCK_DATA.chatbotResponses.summary;
      else if (lower.includes("missing") || lower.includes("absent")) response = MOCK_DATA.chatbotResponses.missingDocs;
      else if (lower.includes("contradiction")) response = MOCK_DATA.chatbotResponses.contradictions;
      else if (lower.includes("37001")) response = MOCK_DATA.chatbotResponses.iso37001;

      setMessages(prev => [...prev, { role: "bot", text: response }]);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-full bg-bg-panel/30 border border-border rounded-[4px] overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 bg-bg-panel border-b border-border flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-cyan animate-pulse shadow-[0_0_8px_rgba(0,212,255,0.5)]" />
        <span className="text-[10px] mono font-bold text-text-bright tracking-[0.2em] uppercase">FORENSIC CHATBOT · v2.1</span>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-thin scrollbar-thumb-border-active"
      >
        {messages.map((msg, i) => (
          <ChatMessage key={i} role={msg.role} text={msg.text} />
        ))}
        {isTyping && <TypingIndicator />}
      </div>

      {/* Input */}
      <div className="p-4 bg-bg-panel border-t border-border">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="TYPE COMMAND OR QUERY..."
            className="w-full bg-bg-base border border-border px-4 py-3 rounded-[2px] text-[11px] mono text-text-primary focus:outline-none focus:border-cyan/50 placeholder:text-text-secondary/40 pr-12"
          />
          <button
            aria-label="button"
            onClick={handleSend}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-cyan transition-colors"
          >
            <Send size={16} />
          </button>
        </div>
        <div className="mt-2 flex gap-4 overflow-x-auto no-scrollbar pb-1">
          {["SUMMARY", "37001 GAPS", "CONTRADICTIONS"].map(s => (
            <button
              key={s}
              onClick={() => { setInput(s); }}
              className="whitespace-nowrap text-[8px] mono text-text-secondary hover:text-cyan border border-border hover:border-cyan/30 px-2 py-0.5 rounded-[1px] transition-all"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
/**
 * 3-Dot Typing Indicator
 */
function TypingIndicator() {
  return (
    <div className="flex gap-3 items-start animate-fade-in">
      <div className="w-8 h-8 rounded-[2px] flex items-center justify-center shrink-0 border bg-cyan/10 border-cyan/40 text-cyan">
        <Bot size={16} />
      </div>
      <div className="bg-bg-panel border border-border p-3 rounded-[2px] flex gap-1 items-center min-h-[40px]">
        <div className="w-1 h-1 bg-cyan rounded-full animate-bounce [animation-delay:-0.3s]" />
        <div className="w-1 h-1 bg-cyan rounded-full animate-bounce [animation-delay:-0.15s]" />
        <div className="w-1 h-1 bg-cyan rounded-full animate-bounce" />
      </div>
    </div>
  );
}
