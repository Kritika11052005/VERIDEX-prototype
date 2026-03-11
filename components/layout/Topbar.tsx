"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { pulsingDot } from "@/lib/animations";
import { MOCK_DATA } from "@/lib/mockData";
import { Check } from "lucide-react";

const STAGES = [
  { id: 1, label: "UPLOAD", path: "/stage/1" },
  { id: 2, label: "ABSENCE", path: "/stage/2" },
  { id: 3, label: "EXTRACT", path: "/stage/3" },
  { id: 4, label: "ISO SCORE", path: "/stage/4" },
  { id: 5, label: "CONTRADICT", path: "/stage/5" },
  { id: 6, label: "PATTERNS", path: "/stage/6" },
  { id: 7, label: "REPORT", path: "/stage/7" },
];

export default function Topbar() {
  const pathname = usePathname();
  const currentStage = STAGES.find((s) => pathname.startsWith(s.path))?.id || 0;

  return (
    <header className="sticky top-0 z-50 h-[60px] bg-bg-base/80 backdrop-blur-md border-b border-border flex items-center justify-between px-6">
      {/* LEFT: Wordmark */}
      <div className="flex flex-col">
        <h1 className="text-[18px] tracking-[0.2em] text-cyan font-bold leading-none">VERIDEX</h1>
        <span className="text-[9px] text-text-secondary tracking-widest mt-1">
          FORENSIC COMPLIANCE INTELLIGENCE
        </span>
      </div>

      {/* CENTER: Pipeline Navigation */}
      <nav className="flex items-center gap-2">
        {STAGES.map((stage, index) => (
          <div key={stage.id} className="flex items-center">
            <PipelineStep 
              stage={stage} 
              active={currentStage === stage.id} 
              completed={currentStage > stage.id}
              locked={currentStage < stage.id}
            />
            {index < STAGES.length - 1 && (
              <span className="mx-2 text-text-secondary text-[10px]">→</span>
            )}
          </div>
        ))}
      </nav>

      {/* RIGHT: Company Info & Risk Badge */}
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-[9px] text-text-secondary mono uppercase tracking-widest">
            {MOCK_DATA.company.name} · {MOCK_DATA.company.ref}
          </p>
        </div>
        <RiskBadge stageId={currentStage} />
      </div>
    </header>
  );
}

function PipelineStep({ stage, active, completed, locked }: any) {
  const dotRef = useRef(null);

  useEffect(() => {
    if (active && dotRef.current) {
      pulsingDot(dotRef.current);
    }
  }, [active]);

  return (
    <Link 
      href={stage.path}
      className={`flex items-center gap-1.5 transition-opacity ${locked ? "opacity-40 pointer-events-none" : "hover:opacity-100"}`}
    >
      <div className={`
        text-[10px] mono border px-1.5 py-0.5 rounded-[2px] flex items-center gap-1.5
        ${active ? "border-cyan text-cyan" : completed ? "border-risk-low text-risk-low" : "border-border text-text-secondary"}
      `}>
        {completed ? (
          <Check size={8} strokeWidth={4} />
        ) : active ? (
          <div ref={dotRef} className="w-1.5 h-1.5 rounded-full bg-cyan" />
        ) : (
          <span>{stage.id}</span>
        )}
        <span className="tracking-widest whitespace-nowrap">{stage.label}</span>
      </div>
    </Link>
  );
}

function RiskBadge({ stageId }: { stageId: number }) {
  if (stageId < 2) {
    return (
      <div className="border border-text-secondary text-text-secondary text-[9px] px-2 py-0.5 rounded-[2px] tracking-widest mono uppercase">
        PENDING
      </div>
    );
  }

  return (
    <div className="border border-risk-critical text-risk-critical bg-risk-critical/5 text-[9px] px-2 py-0.5 rounded-[2px] tracking-widest mono uppercase font-bold">
      HIGH RISK
    </div>
  );
}
