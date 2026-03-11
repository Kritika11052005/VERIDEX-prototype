"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { MOCK_DATA } from "@/lib/mockData";
import { fadeUpStagger } from "@/lib/animations";
import PatternCard from "@/components/stage6/PatternCard";
import FlowDiagram from "@/components/stage6/FlowDiagram";

// Removed GraphViewer to prioritize clear 2D process-flow visualization

export default function Stage6Page() {
  const [selectedPatternId, setSelectedPatternId] = useState<number | null>(null);

  useEffect(() => {
    fadeUpStagger(".pattern-content", 0.08);
  }, []);

  return (
    <div className="flex flex-col gap-8 h-[calc(100vh-140px)]">
      <div className="grid grid-cols-[1fr_420px] gap-8 h-full min-h-0">
        {/* LEFT: THREE.JS GRAPH */}
        <div className="pattern-content flex flex-col h-full min-h-0 border border-border rounded-[6px] bg-bg-base relative overflow-hidden">
          <div className="absolute top-4 left-6 z-10 space-y-1 pointer-events-none">
            <div className="text-[10px] tracking-[0.3em] text-text-secondary uppercase">
               TRANSACTION FLOW ANALYSIS
            </div>
            <div className="text-[12px] mono text-cyan font-bold uppercase">
               PROCESS FLOW · 128-BIT TRACE
            </div>
          </div>

          {/* VIEW TOGGLE REMOVED - 2D ONLY AS REQUESTED */}

          <div className="flex-1 min-h-0 relative">
            <FlowDiagram patternId={selectedPatternId} />
          </div>
          
          {/* Legend */}
          <div className="absolute bottom-4 left-6 z-10 flex gap-6 pointer-events-none">
            <LegendItem label="Company" color="#1a3a5c" />
            <LegendItem label="Flagged" color="#ff3b5c" />
            <LegendItem label="Offshore" color="#ff9500" />
            <LegendItem label="Vendor" color="#4a6a8a" />
          </div>
        </div>

        {/* RIGHT: FINDINGS PANEL */}
        <div className="pattern-content flex flex-col h-full min-h-0">
          <div className="text-[10px] tracking-[0.3em] text-text-secondary uppercase mb-4">
            DETECTED PATTERNS · 3 FLAGS
          </div>
          
          <div className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-thin scrollbar-thumb-border-active">
            {MOCK_DATA.patterns.map((pattern) => (
              <PatternCard 
                key={pattern.id} 
                pattern={pattern} 
                isActive={selectedPatternId === pattern.id}
                onSelect={() => setSelectedPatternId(pattern.id)}
              />
            ))}
          </div>

          <div className="mt-6 space-y-6 pt-6 border-t border-border">
            <div className="p-4 bg-bg-panel/50 border border-border rounded-[4px]">
              <p className="text-[10px] text-text-secondary mono leading-relaxed uppercase tracking-wider italic">
                &quot;PATTERN FLAGS ARE INVESTIGATIVE LEADS · NOT CONFIRMED FINDINGS. LOW PENALTY APPLIED · HUMAN FORENSIC REVIEW RECOMMENDED.&quot;
              </p>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}

function LegendItem({ label, color }: { label: string, color: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
      <span className="text-[9px] mono text-text-secondary uppercase tracking-widest">{label}</span>
    </div>
  );
}
