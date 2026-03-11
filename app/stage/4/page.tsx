/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect } from "react";
import { MOCK_DATA } from "@/lib/mockData";
import { fadeUpStagger } from "@/lib/animations";
import ISOTabs from "@/components/stage4/ISOTabs";
import ClauseTable from "@/components/stage4/ClauseTable";
import RadialScoreChart from "@/components/stage4/RadialScoreChart";
import UnifiedScoreBar from "@/components/stage4/UnifiedScoreBar";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Stage4Page() {
  const [activeTab, setActiveTab] = useState("ISO 37001");
  const isoData = (MOCK_DATA.isoScores as any)[activeTab];

  useEffect(() => {
    fadeUpStagger(".iso-content", 0.08);
  }, [activeTab]);

  return (
    <div className="flex flex-col gap-8 h-full">
      <ISOTabs activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="grid grid-cols-[1fr_320px] gap-8 flex-1 min-h-0">
        {/* LEFT: MAIN CONTENT */}
        <div className="iso-content flex flex-col gap-6 overflow-y-auto">
          <div className="space-y-1">
            <div className="text-[10px] tracking-[0.3em] text-text-secondary uppercase">
              {activeTab} · {isoData.label}
            </div>
            <div className="h-1 bg-bg-panel rounded-full overflow-hidden border border-border mt-2">
              <div
                className="h-full bg-cyan transition-all duration-1000 ease-out"
                style={{ width: `${isoData.overall}%` }}
              />
            </div>
          </div>

          {(activeTab === "ISO 19600") && (
            <div className="bg-risk-high/10 border border-risk-high/30 p-4 rounded-[4px] space-y-2">
              <p className="text-[11px] text-risk-high mono font-bold">
                ⚠ LEGACY STANDARD DETECTED — ISO 19600 has been superseded by ISO 37301 (2021).
              </p>
              <p className="text-[10px] text-text-primary/70 mono leading-relaxed">
                Clauses have been auto-mapped to their ISO 37301 equivalents. Score is inherited from ISO 37301 assessment.
              </p>
            </div>
          )}

          <ClauseTable clauses={isoData.clauses || []} />
        </div>

        {/* RIGHT: SIDEBAR */}
        <div className="iso-content flex flex-col gap-8 border-l border-border pl-8">
          <div className="space-y-4">
            <div className="text-[10px] tracking-[0.3em] text-text-secondary uppercase">STANDARD SCORE</div>
            <RadialScoreChart score={isoData.overall} color={isoData.overall > 75 ? 'risk-low' : isoData.overall > 50 ? 'gold' : 'risk-critical'} />
            <div className="space-y-1">
              <span className="text-[9px] text-text-secondary tracking-[0.1em] mono uppercase">WEIGHT IN UNIFIED SCORE</span>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-1.5 bg-bg-panel rounded-full overflow-hidden">
                  <div className="h-full bg-cyan w-[25%]" />
                </div>
                <span className="text-[10px] mono text-cyan">25%</span>
              </div>
            </div>
          </div>

          <div className="h-px bg-border" />

          <div className="space-y-6">
            <div className="text-[10px] tracking-[0.3em] text-text-secondary uppercase">UNIFIED MULTI-ISO SCORE</div>
            <div className="flex items-baseline gap-2">
              <span className="text-[48px] font-bold text-gold mono leading-none">{MOCK_DATA.scores.isoUnified}</span>
              <span className="text-[18px] text-text-secondary mono">/100</span>
            </div>
            <UnifiedScoreBar />
            <p className="text-[9px] text-text-secondary tracking-[0.1em] mono uppercase">WEIGHTED ACROSS 8 ISO STANDARDS</p>
          </div>

          <div className="mt-auto pt-8">
            <Link href="/stage/5">
              <Button className="w-full h-10 px-6 rounded-[3px] mono text-[11px] tracking-widest border border-cyan text-cyan bg-cyan/5 hover:bg-cyan/15 flex items-center justify-center gap-2 shadow-[var(--cyan-glow)]">
                PROCEED TO CONTRADICTIONS <ArrowRight size={14} />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
