"use client";

import { useEffect, useRef } from "react";
import { MOCK_DATA } from "@/lib/mockData";
import { fadeUpStagger, scanReveal, countUp } from "@/lib/animations";
import AbsenceCard from "@/components/stage2/AbsenceCard";
import SuspiciousComboPanel from "@/components/stage2/SuspiciousComboPanel";
import StatFlag from "@/components/stage2/StatFlag";

export default function Stage2Page() {
  const sectionLabelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sectionLabelRef.current) {
      scanReveal(sectionLabelRef.current);
    }
    fadeUpStagger(".absence-content", 0.07);
  }, []);

  const missingTier1 = MOCK_DATA.documents.filter(d => d.tier === 1 && !d.uploaded);
  const missingTier2 = MOCK_DATA.documents.filter(d => d.tier === 2 && !d.uploaded);
  const totalPenalty = MOCK_DATA.scores.contradictionPenalty + MOCK_DATA.scores.patternPenalty; // Using a proxy for missing doc penalty

  return (
    <div className="max-w-[1100px] mx-auto space-y-10 pb-20">
      {/* TOP METRICS ROW */}
      <div className="grid grid-cols-4 gap-4 absence-content">
        <MetricCard label="COMPLETENESS" value={67} suffix="%" color="cyan" isCircle />
        <MetricCard label="TIER 1 MISSING" value={missingTier1.length} color="risk-critical" />
        <MetricCard label="TIER 2 MISSING" value={missingTier2.length} color="gold" />
        <MetricCard label="PENALTY PTS" value={-115} color="risk-critical" prefix="" />
      </div>

      {/* TIER 1 MISSING */}
      <div className="space-y-4">
        <div ref={sectionLabelRef} className="text-[10px] tracking-[0.3em] text-text-secondary uppercase">
          CRITICAL ABSENCES · TIER 1
        </div>
        <div className="grid gap-4 absence-content">
          {missingTier1.map(doc => (
            <AbsenceCard key={doc.id} doc={doc} severity="CRITICAL" />
          ))}
        </div>
      </div>

      {/* SUSPICIOUS COMBINATION PANEL */}
      <div className="absence-content">
        <SuspiciousComboPanel />
      </div>

      {/* TIER 2 MISSING */}
      <div className="space-y-4">
        <div className="text-[10px] tracking-[0.3em] text-text-secondary uppercase">
          IMPORTANT ABSENCES · TIER 2
        </div>
        <div className="grid grid-cols-2 gap-4 absence-content">
          {missingTier2.map(doc => (
            <AbsenceCard key={doc.id} doc={doc} severity="HIGH" compact />
          ))}
        </div>
      </div>

      {/* STATISTICAL FLAGS */}
      <div className="space-y-4">
        <div className="text-[10px] tracking-[0.3em] text-text-secondary uppercase">
          STATISTICAL ANOMALIES
        </div>
        <div className="grid grid-cols-2 gap-4 absence-content">
          <StatFlag 
            text="0 whistleblowing complaints in 36 months · 800+ employees · Probability of zero genuine complaints: <0.1%" 
          />
          <StatFlag 
            text="Zero audit non-conformities across all 3 annual audits · Statistically improbable · Possible report filtering" 
          />
        </div>
      </div>

    </div>
  );
}

function MetricCard({ label, value, suffix = "", prefix = "", color, isCircle }: any) {
  const valueRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (valueRef.current) {
      countUp(valueRef.current, value);
    }
  }, [value]);

  return (
    <div className="bg-bg-panel border border-border p-5 flex flex-col items-center justify-center gap-2 rounded-[6px]">
      {isCircle ? (
        <div className="relative w-16 h-16 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90">
            <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="4" className="text-bg-base" />
            <circle 
              cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="4" 
              strokeDasharray={175.9} strokeDashoffset={175.9 * (1 - value / 100)} 
              className={`text-${color}`}
            />
          </svg>
          <span className={`absolute inset-0 flex items-center justify-center text-[16px] font-bold text-${color} mono`}>
            <span ref={valueRef}>0</span>{suffix}
          </span>
        </div>
      ) : (
        <span className={`text-[24px] font-bold text-${color} mono`}>
          {prefix}<span ref={valueRef}>0</span>{suffix}
        </span>
      )}
      <span className="text-[9px] text-text-secondary tracking-[0.2em] mono uppercase text-center">{label}</span>
    </div>
  );
}
