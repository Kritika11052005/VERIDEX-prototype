"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MOCK_DATA } from "@/lib/mockData";

const STAGES = [
  { id: 1, label: "DOCUMENT UPLOAD", nextLabel: "PROCEED TO ANALYSIS", path: "/stage/1" },
  { id: 2, label: "ABSENCE ANALYSIS", nextLabel: "PROCEED TO DATA EXTRACTION", path: "/stage/2" },
  { id: 3, label: "DATA EXTRACTION", nextLabel: "PROCEED TO ISO SCORING", path: "/stage/3" },
  { id: 4, label: "ISO 37001 SCORING", nextLabel: "PROCEED TO CONTRADICTIONS", path: "/stage/4" },
  { id: 5, label: "CLAIMS VS REALITY", nextLabel: "VIEW TRANSACTION NETWORK", path: "/stage/5" },
  { id: 6, label: "PATTERN DETECTION", nextLabel: "GENERATE FINAL REPORT", path: "/stage/6" },
  { id: 7, label: "FINAL REPORT", nextLabel: "COMPLETE ASSESSMENT", path: "/stage/7" },
];

export default function StageFooter() {
  const pathname = usePathname();
  const router = useRouter();
  const [isStage1Ready, setIsStage1Ready] = useState(false);
  
  const currentStage = STAGES.find(s => pathname.startsWith(s.path));

  useEffect(() => {
    const handleReady = (e: any) => {
      setIsStage1Ready(e.detail?.ready ?? false);
    };
    window.addEventListener('stage-1-ready', handleReady as any);
    return () => window.removeEventListener('stage-1-ready', handleReady as any);
  }, []);

  if (!currentStage || currentStage.id === 7) return null;

  const isStage1 = currentStage.id === 1;
  const nextStage = STAGES.find(s => s.id === currentStage.id + 1);

  const handleNext = () => {
    if (isStage1) {
      window.dispatchEvent(new Event('stage-1-proceed'));
      return;
    }
    if (nextStage) {
      router.push(nextStage.path);
    }
  };

  return (
    <div className="fixed bottom-0 left-0 w-full bg-bg-panel/80 backdrop-blur-md border-t border-border px-10 py-4 flex items-center justify-between z-40 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center gap-8">
        <div className="flex flex-col">
          <span className="text-[10px] text-text-secondary tracking-[0.2em] mono uppercase">CURRENT STAGE</span>
          <span className="text-[14px] font-bold text-text-bright mono uppercase tracking-widest">{currentStage.label}</span>
        </div>
        <div className="w-[1px] h-8 bg-border" />
        <div className="flex flex-col">
          <span className="text-[10px] text-text-secondary tracking-[0.2em] mono uppercase">CASE REF</span>
          <span className="text-[14px] font-bold text-cyan mono">{MOCK_DATA.company.ref}</span>
        </div>
      </div>

      <Button 
        onClick={handleNext}
        className={`
          h-12 px-8 rounded-[3px] mono text-[12px] tracking-[0.2em] border border-cyan text-cyan bg-cyan/5 hover:bg-cyan/15 flex items-center gap-3 shadow-[var(--cyan-glow)] transition-all group
          ${isStage1 ? (isStage1Ready ? "opacity-100" : "opacity-0 pointer-events-none") : ""}
        `}
      >
        {currentStage.nextLabel} <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
      </Button>
    </div>
  );
}
