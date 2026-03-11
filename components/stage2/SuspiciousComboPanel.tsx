"use client";

import { useEffect, useRef } from "react";
import { Zap } from "lucide-react";
import { gsap } from "gsap";

export default function SuspiciousComboPanel() {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (panelRef.current) {
      const tl = gsap.timeline();
      tl.to(panelRef.current, {
        opacity: 0.4,
        duration: 0.2,
        repeat: 5,
        yoyo: true,
        ease: "power2.inOut"
      }).to(panelRef.current, {
        opacity: 1,
        duration: 0.5
      });
    }
  }, []);

  return (
    <div 
      ref={panelRef}
      className="border-l-4 border-l-contradiction bg-contradiction/[0.04] border border-border rounded-[6px] p-6 space-y-4"
    >
      <div className="flex items-center gap-3">
        <Zap size={20} className="text-contradiction fill-contradiction" />
        <span className="text-[12px] tracking-[0.3em] text-contradiction font-bold mono uppercase">
          ⚡ SUSPICIOUS REFUSAL PATTERN DETECTED
        </span>
      </div>

      <p className="text-[14px] text-text-primary leading-relaxed mono font-bold">
        Payment Records + Intercompany Transaction Log + Bank Account Register are simultaneously absent. 
        This exact combination conceals circular transaction networks and shell company layering chains. 
        Probability of coincidental omission: &lt;2%.
      </p>

      <div className="text-[10px] text-contradiction mono uppercase tracking-widest font-bold">
        AUTOMATIC HIGH RISK FLAG RAISED — STAGE SCORE LOCKED
      </div>
    </div>
  );
}
