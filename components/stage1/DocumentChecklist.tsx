"use client";

import { useState } from "react";
import ChecklistRow from "./ChecklistRow";

interface DocumentChecklistProps {
  docs: any[];
  onToggle: (id: string) => void;
}

export default function DocumentChecklist({ docs, onToggle }: DocumentChecklistProps) {
  return (
    <div className="flex flex-col gap-4">
      <TierSection 
        title="TIER 1 — CRITICAL" 
        docs={docs.filter(d => d.tier === 1)} 
        onToggle={onToggle}
        borderColor="border-risk-critical"
        badgeColor="bg-risk-critical/5 text-risk-critical"
      />
      <TierSection 
        title="TIER 2 — IMPORTANT" 
        docs={docs.filter(d => d.tier === 2)} 
        onToggle={onToggle}
        borderColor="border-gold"
        badgeColor="bg-gold/5 text-gold"
      />
      <TierSection 
        title="TIER 3 — STANDARD" 
        docs={docs.filter(d => d.tier === 3)} 
        onToggle={onToggle}
        borderColor="border-cyan"
        badgeColor="bg-cyan/5 text-cyan"
      />
    </div>
  );
}

function TierSection({ title, docs, onToggle, borderColor, badgeColor }: any) {
  const [isOpen, setIsOpen] = useState(true);
  const uploadedCount = docs.filter((d: any) => d.uploaded).length;
  const totalCount = docs.length;

  return (
    <div className={`border ${borderColor} rounded-[6px] bg-bg-panel overflow-hidden`}>
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center justify-between px-4 py-3 cursor-pointer bg-bg-panel-2 border-b ${borderColor}/20`}
      >
        <div className="flex items-center gap-3">
          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-[1px] border mono border-current ${badgeColor}`}>
            TIER {docs[0]?.tier}
          </span>
          <span className="text-[11px] font-bold tracking-widest text-text-bright mono uppercase">{title}</span>
        </div>
        <div className="text-[10px] mono text-text-secondary uppercase tracking-[0.1em]">
          {uploadedCount}/{totalCount} UPLOADED
        </div>
      </div>
      
      {isOpen && (
        <div className="divide-y divide-border">
          <div className="grid grid-cols-[30px_1fr_100px_80px] px-4 py-2 bg-bg-panel-2/50 text-[9px] text-text-secondary mono tracking-widest uppercase border-b border-border">
            <span>#</span>
            <span>Document Name</span>
            <span>Status</span>
            <span>Penalty</span>
          </div>
          {docs.map((doc: any, index: number) => (
            <ChecklistRow 
              key={doc.id} 
              doc={doc} 
              index={index + 1} 
              onToggle={() => onToggle(doc.id)} 
            />
          ))}
        </div>
      )}
    </div>
  );
}
