/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { MOCK_DATA } from "@/lib/mockData";
import FindingCard from "./FindingCard";

const TABS = ["CRITICAL", "CONTRADICTIONS", "PATTERNS", "ISO GAPS", "RECOMMENDATIONS"];

export default function FindingsTabs() {
  const [activeTab, setActiveTab] = useState("CRITICAL");

  return (
    <div className="flex flex-col gap-6 flex-1 min-h-0">
      <div className="flex border-b border-border w-full gap-8">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`
              pb-3 text-[10px] mono tracking-[0.2em] transition-all relative
              ${activeTab === tab ? "text-cyan" : "text-text-secondary hover:text-text-primary"}
            `}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan shadow-[0_0_8px_rgba(0,200,255,0.5)]" />
            )}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {activeTab === "CRITICAL" && (
          <>
            <FindingCard
              severity="CRITICAL"
              title="Dual approval violation in payment ledger"
              citation="DOC-004 p.7 × DOC-008 rows 234–241"
              tags={["§8.5", "−25 PTS", "CONTRADICTION"]}
            />
            <FindingCard
              severity="CRITICAL"
              title="Absence of 3 years of payment records"
              citation="Tier 1 Missing Document"
              tags={["TIER 1", "−25 PTS", "ABSENCE"]}
            />
          </>
        )}

        {activeTab === "CONTRADICTIONS" && MOCK_DATA.contradictions.map(c => (
          <FindingCard
            key={c.id}
            severity={c.severity}
            title={c.claim.text}
            citation={`${c.claim.doc} vs ${c.evidence.doc}`}
            tags={[`${c.claim.clause}`, `−${c.penalty} PTS`, "CONTRADICTION"]}
          />
        ))}

        {activeTab === "PATTERNS" && MOCK_DATA.patterns.map(p => (
          <FindingCard
            key={p.id}
            severity={p.type === 'CYCLE' ? 'CRITICAL' : 'HIGH'}
            title={p.crimeType}
            citation={`${p.accounts.length} nodes involved`}
            tags={[`${p.type}`, `−${p.penalty} PTS`]}
          />
        ))}

        {activeTab === "ISO GAPS" && Object.entries(MOCK_DATA.isoScores).map(([standard, data]: [string, any]) => (
          <div key={standard} className="space-y-4">
            <div className="flex items-center gap-3 mt-6 first:mt-0">
              <div className="h-[1px] flex-1 bg-border" />
              <span className="text-[9px] mono text-cyan tracking-[0.3em] uppercase">{standard} · {data.overall}%</span>
              <div className="h-[1px] flex-1 bg-border" />
            </div>
            {data.clauses.filter((c: any) => c.status !== 'COMPLIANT').map((clause: any, idx: number) => (
              <FindingCard
                key={`${standard}-${idx}`}
                severity={clause.status === 'NON-COMPLY' ? 'CRITICAL' : 'HIGH'}
                title={`${clause.clause}: ${clause.name}`}
                citation={clause.citation === 'missing' ? 'Document Absence' : `Ref: ${clause.citation}`}
                tags={[standard, clause.status, `${clause.score}%`]}
              />
            ))}
          </div>
        ))}

        {activeTab === "RECOMMENDATIONS" && (
          <div className="space-y-4">
            <RecommendationItem
              id="01" priority="CRITICAL" clause="§8.5"
              action="Submit 3 years of payment records immediately."
              impact="+18–22 pts" effort="QUICK WIN"
            />
            <RecommendationItem
              id="02" priority="HIGH" clause="§8.4"
              action="Initiate retroactive due diligence for 12 flagged vendors."
              impact="+10–12 pts" effort="MEDIUM"
            />
          </div>
        )}
      </div>

      <div className="flex gap-4 mt-8">
        <button className="h-10 px-6 border border-cyan/30 bg-cyan/5 text-cyan mono text-[10px] tracking-widest rounded-[3px] hover:bg-cyan/10 transition-colors uppercase">
          ↓ Download PDF Report
        </button>
        <button className="h-10 px-6 border border-border bg-bg-panel/50 text-text-secondary mono text-[10px] tracking-widest rounded-[3px] hover:bg-bg-panel transition-colors uppercase">
          ↓ Executive Summary
        </button>
      </div>
    </div>
  );
}

function RecommendationItem({ id, priority, clause, action, impact, effort }: any) {
  return (
    <div className="bg-bg-panel border border-border p-4 rounded-[4px] relative group hover:border-cyan/30 transition-colors">
      <div className="flex items-start gap-4">
        <span className="text-[14px] font-bold text-cyan mono">{id}</span>
        <div className="space-y-2 flex-1">
          <div className="flex items-center gap-3">
            <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-[1px] border mono border-current ${priority === 'CRITICAL' ? 'text-risk-critical' : 'text-risk-high'}`}>
              {priority}
            </span>
            <span className="text-[9px] text-cyan mono font-bold uppercase">{clause}</span>
          </div>
          <p className="text-[12px] text-text-primary mono leading-tight">{action}</p>
          <div className="flex gap-4 pt-1">
            <span className="text-[9px] text-text-secondary mono uppercase">Impact: <span className="text-risk-low">{impact}</span></span>
            <span className="text-[9px] text-text-secondary mono uppercase">Effort: {effort}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
