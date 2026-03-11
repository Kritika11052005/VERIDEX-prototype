/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { RefreshCw, Waves, Link as LinkIcon } from "lucide-react";

interface PatternCardProps {
  pattern: any;
  isActive: boolean;
  onSelect: () => void;
}

export default function PatternCard({ pattern, isActive, onSelect }: PatternCardProps) {
  const getIcon = () => {
    switch (pattern.type) {
      case "CYCLE": return <RefreshCw size={16} className="text-risk-critical" />;
      case "FAN-IN": return <Waves size={16} className="text-risk-high" />;
      case "CHAIN": return <LinkIcon size={16} className="text-pattern" />;
      default: return null;
    }
  };

  const getBorderColor = () => {
    switch (pattern.type) {
      case "CYCLE": return isActive ? "border-risk-critical shadow-[0_0_12px_rgba(255,59,92,0.15)]" : "border-risk-critical/30";
      case "FAN-IN": return isActive ? "border-risk-high shadow-[0_0_12px_rgba(255,149,0,0.15)]" : "border-risk-high/30";
      case "CHAIN": return isActive ? "border-pattern shadow-[0_0_12px_rgba(0,212,170,0.15)]" : "border-pattern/30";
      default: return "border-border";
    }
  };

  return (
    <div
      onClick={onSelect}
      className={`
        bg-bg-panel border-l-4 rounded-[6px] p-5 cursor-pointer transition-all duration-300
        ${isActive ? "bg-bg-panel-2 translate-x-2" : "hover:bg-bg-panel-2/50"}
        ${getBorderColor()}
      `}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          {getIcon()}
          <span className="text-[12px] mono font-bold text-text-bright tracking-widest uppercase">
            {pattern.type} DETECTED
          </span>
        </div>
        <span className="text-[9px] mono text-text-secondary tracking-widest">INVESTIGATIVE LEAD</span>
      </div>

      <div className="space-y-3">
        <p className="text-[11px] mono text-cyan tracking-tight">
          {pattern.accounts.join(" → ")}
        </p>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col">
            <span className="text-[8px] text-text-secondary mono uppercase tracking-widest">AMOUNT CYCLED</span>
            <span className="text-[12px] font-bold text-text-primary mono">₹{pattern.amount.toLocaleString()}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[8px] text-text-secondary mono uppercase tracking-widest">TIME WINDOW</span>
            <span className="text-[12px] font-bold text-text-primary mono">{pattern.windowHours} HOURS</span>
          </div>
        </div>

        <div className="pt-2 border-t border-border/30 flex items-center justify-between">
          <span className="text-[9px] text-text-primary mono opacity-80 uppercase">{pattern.crimeType}</span>
          <span className="text-[9px] text-risk-critical mono font-bold uppercase">PENALTY: −{pattern.penalty}</span>
        </div>
      </div>
    </div>
  );
}
