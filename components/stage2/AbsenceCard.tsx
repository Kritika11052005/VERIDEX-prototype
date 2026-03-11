"use client";

import { AlertTriangle } from "lucide-react";

interface AbsenceCardProps {
  doc: any;
  severity: "CRITICAL" | "HIGH";
  compact?: boolean;
}

const EXPLANATIONS: Record<string, string> = {
  "DOC-008": "Cannot detect smurfing, layering, circular transactions or mule accounts. 5 of 8 fraud patterns are UNVERIFIABLE without this dataset.",
  "DOC-009": "Conceals intercompany shell transfers and artificial value inflation. Essential for circular transaction detection.",
  "DOC-010": "Primary record for fund flow verification. Absence prevents cross-referencing ledger claims with actual settlement data.",
  "DOC-011": "Prevents verification of sanctions compliance. §8.4 status remains unverifiable.",
  "DOC-012": "Prevents audit of agent commissions and hidden beneficial ownership structures.",
  "DOC-013": "High risk for petty cash diversion and unrecorded gift/bribery transactions.",
  "DOC-014": "Indicator of low compliance maturity or active suppression of internal whistleblowing channels.",
};

export default function AbsenceCard({ doc, severity, compact }: AbsenceCardProps) {
  const explanation = EXPLANATIONS[doc.id] || "Absence of this document prevents full verification of related ISO clauses and forensic patterns.";

  return (
    <div className={`
      relative bg-bg-panel border border-border rounded-[6px] overflow-hidden
      ${severity === 'CRITICAL' ? 'border-l-[3px] border-l-risk-critical' : 'border-l-[3px] border-l-risk-high'}
      ${compact ? 'p-4' : 'p-6'}
    `}>
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center gap-3">
          <AlertTriangle size={compact ? 14 : 18} className={severity === 'CRITICAL' ? 'text-risk-critical' : 'text-risk-high'} />
          <h3 className={`${compact ? 'text-[12px]' : 'text-[14px]'} font-bold mono`}>{doc.name.toUpperCase()}</h3>
        </div>
        <span className={`${compact ? 'text-[10px]' : 'text-[12px]'} font-bold text-risk-critical mono uppercase tracking-wider`}>
          −{doc.penalty} PTS
        </span>
      </div>
      
      <div className="text-[9px] text-text-secondary tracking-[0.2em] mono uppercase mb-3">
        TIER {doc.tier} · {severity} ABSENCE
      </div>

      {!compact && (
        <p className="text-[12px] text-text-primary leading-relaxed mono">
          {explanation}
        </p>
      )}

      {compact && (
        <p className="text-[10px] text-text-primary leading-tight mono opacity-80">
          {explanation.split('.')[0]}.
        </p>
      )}
    </div>
  );
}
