"use client";

import { ExternalLink } from "lucide-react";

interface FindingCardProps {
  severity: string;
  title: string;
  citation: string;
  tags: string[];
}

export default function FindingCard({ severity, title, citation, tags }: FindingCardProps) {
  return (
    <div className="bg-bg-panel border border-border p-4 rounded-[4px] hover:border-border-active transition-colors flex justify-between items-center group">
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-[1px] border mono border-current
            ${severity === 'CRITICAL' ? 'text-risk-critical' : severity === 'HIGH' ? 'text-risk-high' : 'text-gold'}
          `}>
            {severity}
          </span>
          <span className="text-[12px] mono text-text-primary font-bold">{title}</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-[9px] text-text-secondary mono uppercase tracking-widest">{citation}</span>
          <div className="flex gap-2">
            {tags.map((tag, i) => (
              <span key={i} className="text-[8px] px-1 bg-white/5 border border-border/50 text-text-secondary mono">{tag}</span>
            ))}
          </div>
        </div>
      </div>
      <button aria-label="button" className="opacity-0 group-hover:opacity-100 transition-opacity text-cyan">
        <ExternalLink size={14} />
      </button>
    </div>
  );
}
