"use client";

import { Bot, User as UserIcon } from "lucide-react";

interface ChatMessageProps {
  role: "bot" | "user";
  text: string;
}

export default function ChatMessage({ role, text }: ChatMessageProps) {
  const isBot = role === "bot";

  // Removed useEffect for typewriter

  return (
    <div className={`flex gap-3 ${isBot ? 'items-start' : 'items-start flex-row-reverse'}`}>
      <div className={`w-8 h-8 rounded-[2px] flex items-center justify-center shrink-0 border 
        ${isBot ? 'bg-cyan/10 border-cyan/40 text-cyan' : 'bg-gold/10 border-gold/40 text-gold'}
      `}>
        {isBot ? <Bot size={16} /> : <UserIcon size={16} />}
      </div>
      
      <div className={`
        max-w-[85%] p-3 rounded-[2px] text-[11px] mono border
        ${isBot ? 'bg-bg-panel border-border text-text-primary' : 'bg-gold/5 border-gold/30 text-text-bright'}
      `}>
        <div className="flex items-center gap-2 mb-1.5 opacity-40">
          <span className="text-[8px] uppercase tracking-widest">{isBot ? 'FORENSIC_ENGINE' : 'USER_AUTH'}</span>
          <span className="text-[8px]">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
        <div className="leading-relaxed">
          {text}
        </div>
      </div>
    </div>
  );
}
