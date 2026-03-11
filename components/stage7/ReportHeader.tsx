"use client";

import { useEffect, useRef } from "react";
import { MOCK_DATA } from "@/lib/mockData";
import { countUp } from "@/lib/animations";

export default function ReportHeader() {
  const scoreRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (scoreRef.current) {
      countUp(scoreRef.current, MOCK_DATA.scores.final);
    }
  }, []);

  return (
    <div className="bg-bg-panel border border-border rounded-[6px] p-8 flex justify-between items-center overflow-hidden relative">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-64 h-full bg-risk-critical/5 -skew-x-12 translate-x-32" />
      
      <div className="space-y-4 relative z-10">
        <div className="space-y-1">
          <h2 className="text-[12px] tracking-[0.4em] text-text-secondary mono uppercase">VERIDEX INTELLIGENCE REPORT</h2>
          <p className="text-[14px] text-text-bright mono font-bold">
            {MOCK_DATA.company.name} · {MOCK_DATA.company.ref} · {MOCK_DATA.company.assessmentDate.toUpperCase()}
          </p>
        </div>
        
        <div className="flex gap-4">
          <div className="border border-risk-critical bg-risk-critical/10 text-risk-critical text-[10px] px-3 py-1 rounded-[2px] font-bold tracking-widest mono uppercase">
            ■ {MOCK_DATA.scores.riskRating}
          </div>
          <div className="border border-gold bg-gold/10 text-gold text-[10px] px-3 py-1 rounded-[2px] font-bold tracking-widest mono uppercase">
            {MOCK_DATA.scores.maturity}
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center gap-1 relative z-10">
        <div className="flex items-baseline gap-2">
          <span ref={scoreRef} className="text-[72px] font-bold text-gold mono leading-none tracking-tighter">0</span>
          <span className="text-[24px] text-text-secondary mono">/100</span>
        </div>
        <span className="text-[10px] text-text-secondary mono tracking-[0.3em] uppercase">UNIFIED SCORE</span>
      </div>
    </div>
  );
}
