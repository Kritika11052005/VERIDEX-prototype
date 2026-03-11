"use client";

import { useState, useEffect } from "react";
import { MOCK_DATA } from "@/lib/mockData";
import { fadeUpStagger } from "@/lib/animations";
import DocumentProcessor from "@/components/stage3/DocumentProcessor";
import ExtractionFeed from "@/components/stage3/ExtractionFeed";
import Link from "next/link";

export default function Stage3Page() {
  const [isComplete, setIsComplete] = useState(false);
  const uploadedDocs = MOCK_DATA.documents.filter(d => d.uploaded);

  useEffect(() => {
    fadeUpStagger(".extraction-content", 0.1);
  }, []);

  return (
    <div className="flex flex-col gap-8 h-[calc(100vh-140px)]">
      <div className="grid grid-cols-[45%_1fr] gap-8 h-full min-h-0">
        {/* LEFT: DOCUMENT PROCESSOR */}
        <div className="extraction-content flex flex-col h-full min-h-0">
          <div className="text-[10px] tracking-[0.3em] text-text-secondary uppercase mb-4">
            PROCESSING DOCUMENTS · {uploadedDocs.length} QUEUED
          </div>
          <DocumentProcessor docs={uploadedDocs} isComplete={isComplete} />
        </div>

        {/* RIGHT: EXTRACTION FEED */}
        <div className="extraction-content flex flex-col h-full min-h-0">
          <div className="text-[10px] tracking-[0.3em] text-text-secondary uppercase mb-4">
            LIVE EXTRACTION FEED · REAL-TIME
          </div>
          <ExtractionFeed onComplete={() => setIsComplete(true)} />
        </div>
      </div>

      {/* FOOTER STATS & NAV (Only shown when complete) */}
      {isComplete && (
        <div className="fixed bottom-0 left-0 w-full bg-bg-panel border-t border-border px-10 py-4 flex items-center justify-between z-40 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-4 gap-8">
            <StatSmall label="CLAUSES MAPPED" value={47} />
            <StatSmall label="ENTITIES EXTRACTED" value={23} />
            <StatSmall label="CLAIMS LOGGED" value={12} />
            <StatSmall label="TXN NODES BUILT" value={89} />
          </div>
        </div>
      )}
    </div>
  );
}

function StatSmall({ label, value }: { label: string, value: number }) {
  return (
    <div className="flex flex-col">
      <span className="text-[18px] font-bold text-cyan mono">{value}</span>
      <span className="text-[8px] text-text-secondary tracking-[0.1em] mono uppercase">{label}</span>
    </div>
  );
}
