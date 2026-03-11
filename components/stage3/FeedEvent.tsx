"use client";

import { useEffect, useRef } from "react";
import { typewriter } from "@/lib/animations";
import { gsap } from "gsap";

interface FeedEventProps {
  event: any;
  isNew: boolean;
}

export default function FeedEvent({ event, isNew }: FeedEventProps) {
  const textRef = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isNew && textRef.current) {
      typewriter(textRef.current, event.content, 0.015);
      
      if (event.tag === "⚠ FLAG") {
        gsap.to(containerRef.current, {
          backgroundColor: "rgba(255, 59, 92, 0.1)",
          duration: 0.2,
          repeat: 3,
          yoyo: true,
        });
      }
    }
  }, [isNew, event.content, event.tag]);

  const getTagColor = (tag: string) => {
    switch (tag) {
      case "ISO": return "text-iso border-iso/30";
      case "ENTITY": return "text-cyan border-cyan/30";
      case "CLAIM": return "text-gold border-gold/30";
      case "⚠ FLAG": return "text-risk-critical border-risk-critical/30 font-bold";
      case "SANCTION": return event.content.includes("CLEAR") ? "text-risk-low border-risk-low/30" : "text-risk-critical border-risk-critical/30";
      default: return "text-text-secondary border-border/30";
    }
  };

  return (
    <div 
      ref={containerRef}
      className="flex gap-4 text-[11px] mono py-0.5 px-2 hover:bg-white/5 transition-colors group"
    >
      <span className="text-text-secondary shrink-0 opacity-50 group-hover:opacity-100">{event.time}</span>
      <div className={`
        min-w-[70px] px-1.5 py-0 border rounded-[1px] text-[8px] flex items-center justify-center tracking-widest
        ${getTagColor(event.tag)}
      `}>
        {event.tag}
      </div>
      <span ref={textRef} className={event.color === 'dim' ? 'text-text-secondary opacity-60' : 'text-text-primary'}>
        {!isNew ? event.content : ""}
      </span>
    </div>
  );
}
