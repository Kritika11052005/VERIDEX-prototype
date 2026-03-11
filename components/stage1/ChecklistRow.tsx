"use client";

import { Check, X, Minus } from "lucide-react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

interface ChecklistRowProps {
  doc: any;
  index: number;
  onToggle: () => void;
}

export default function ChecklistRow({ doc, index, onToggle }: ChecklistRowProps) {
  const iconRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (doc.uploaded && iconRef.current) {
      gsap.fromTo(iconRef.current, 
        { scale: 0.5, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }
      );
    }
  }, [doc.uploaded]);

  return (
    <div 
      onClick={onToggle}
      className={`
        grid grid-cols-[30px_1fr_100px_80px] px-4 py-2 text-[11px] mono cursor-pointer 
        hover:bg-white/5 transition-colors items-center
        ${doc.uploaded ? "text-text-primary" : "text-text-secondary"}
      `}
    >
      <span className="text-[10px] text-text-secondary">#{index.toString().padStart(2, '0')}</span>
      <span className="truncate">{doc.name}</span>
      
      <div className="flex items-center gap-2">
        <div ref={iconRef} className="flex items-center gap-1.5">
          {doc.uploaded ? (
            <>
              <div className="w-4 h-4 rounded-full bg-risk-low/10 border border-risk-low flex items-center justify-center">
                <Check size={8} className="text-risk-low" strokeWidth={4} />
              </div>
              <span className="text-[9px] text-risk-low uppercase tracking-tighter">UPLOADED</span>
            </>
          ) : (
            <>
              <div className="w-4 h-4 rounded-full bg-risk-critical/10 border border-risk-critical flex items-center justify-center">
                <X size={8} className="text-risk-critical" strokeWidth={4} />
              </div>
              <span className="text-[9px] text-risk-critical uppercase tracking-tighter">MISSING</span>
            </>
          )}
        </div>
      </div>

      <div className="text-[10px] mono">
        {!doc.uploaded && doc.penalty > 0 ? (
          <span className="text-risk-critical">−{doc.penalty} PTS</span>
        ) : (
          <span className="text-text-secondary">—</span>
        )}
      </div>
    </div>
  );
}
