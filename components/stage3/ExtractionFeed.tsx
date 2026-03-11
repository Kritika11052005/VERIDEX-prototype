/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState, useRef } from "react";
import FeedEvent from "./FeedEvent";

const EVENTS = [
  { time: "12:04:31", tag: "ISO", content: "ISO 37001 §8.4 matched · sim 0.91 · DOC-001", color: "iso" },
  { time: "12:04:32", tag: "ISO", content: "ISO 37301 §8.3 matched · sim 0.88 · DOC-001", color: "iso" },
  { time: "12:04:32", tag: "ISO", content: "ISO 20400 §6.3 matched · sim 0.81 · DOC-001", color: "iso" },
  { time: "12:04:33", tag: "ENTITY", content: "Vendor: ACME Trading Pvt Ltd · DOC-003", color: "cyan" },
  { time: "12:04:34", tag: "ENTITY", content: "Subsidiary: Gulf Holdings FZE · UAE · DOC-002", color: "cyan" },
  { time: "12:04:35", tag: "CLAIM", content: "All gifts above ₹1,000 must be logged", color: "gold" },
  { time: "12:04:36", tag: "CLAIM", content: "Dual approval required above ₹5L · DOC-004", color: "gold" },
  { time: "12:04:37", tag: "TXN", content: "ACC-0042 → ACC-0091 · ₹2,34,000 · 2024-03-14", color: "dim" },
  { time: "12:04:38", tag: "TXN", content: "ACC-0091 → ACC-0023 · ₹2,31,500 · 2024-03-14", color: "dim" },
  { time: "12:04:39", tag: "TXN", content: "ACC-0023 → ACC-0042 · ₹2,28,000 · 2024-03-15", color: "dim" },
  { time: "12:04:40", tag: "⚠ FLAG", content: "CYCLE DETECTED: ACC-0042 → ... → ACC-0042", color: "risk-critical" },
  { time: "12:04:41", tag: "SANCTION", content: "Gulf Holdings FZE · OFAC check · CLEAR", color: "risk-low" },
  { time: "12:04:42", tag: "CLAIM", content: "100% procurement staff trained · DOC-006", color: "gold" },
];

interface ExtractionFeedProps {
  onComplete: () => void;
}

export default function ExtractionFeed({ onComplete }: ExtractionFeedProps) {
  const [activeEvents, setActiveEvents] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (currentIndex < EVENTS.length) {
      const timer = setTimeout(() => {
        setActiveEvents(prev => [...prev, EVENTS[currentIndex]]);
        setCurrentIndex(prev => prev + 1);
      }, 600);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        onComplete();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, onComplete]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [activeEvents]);

  const progress = Math.min(100, (currentIndex / EVENTS.length) * 100);

  return (
    <div className="flex-1 border border-border bg-bg-base/50 rounded-[4px] flex flex-col min-h-0">
      {/* Terminal View */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-1.5 scrollbar-thin scrollbar-thumb-border-active"
      >
        {activeEvents.map((event, i) => (
          <FeedEvent key={i} event={event} isNew={i === activeEvents.length - 1} />
        ))}
      </div>

      {/* Progress Footer */}
      <div className="border-t border-border px-4 py-2 bg-bg-panel/80 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4 flex-1 max-w-[400px]">
          <span className="text-[9px] mono text-text-secondary w-12">{Math.round(progress)}%</span>
          <div className="flex-1 h-1 bg-bg-base rounded-full overflow-hidden border border-border/30">
            <div
              className="h-full bg-cyan transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        <span className="text-[9px] mono text-text-secondary tracking-widest">
          {currentIndex === EVENTS.length ? 'EXTRACTION COMPLETE' : 'SYSTEM STATUS: BUSY'}
        </span>
      </div>
    </div>
  );
}
