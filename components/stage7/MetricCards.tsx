/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useRef } from "react";
import { MOCK_DATA } from "@/lib/mockData";
import { fillBar } from "@/lib/animations";

export default function MetricCards() {
  const s1Ref = useRef<HTMLDivElement>(null);
  const s2Ref = useRef<HTMLDivElement>(null);
  const s3Ref = useRef<HTMLDivElement>(null);
  const s4Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fillBar(s1Ref.current, "67%", 1);
    fillBar(s2Ref.current, "56%", 1);
    fillBar(s3Ref.current, "100%", 1); // Mocked full width for small counts
    fillBar(s4Ref.current, "100%", 1);
  }, []);

  return (
    <div className="grid grid-cols-5 gap-4">
      <MiniMetric label="COMPLETENESS" value="67%" color="text-cyan" barColor="bg-cyan" barRef={s1Ref} />
      <MiniMetric label="ISO COMPLIANCE" value="56%" color="text-iso" barColor="bg-iso" barRef={s2Ref} />
      <MiniMetric label="CONTRADICTIONS" value="4" color="text-risk-critical" barColor="bg-risk-critical" barRef={s3Ref} />
      <MiniMetric label="PATTERN FLAGS" value="3" color="text-pattern" barColor="bg-pattern" barRef={s4Ref} />
      <MiniMetric label="MATURITY" value="DEV" color="text-gold" barColor="bg-gold" noBar />
    </div>
  );
}

function MiniMetric({ label, value, color, barColor, barRef, noBar }: any) {
  return (
    <div className="bg-bg-panel border border-border p-4 rounded-[4px] space-y-3">
      <div className="flex flex-col">
        <span className={`text-[18px] font-bold mono ${color}`}>{value}</span>
        <span className="text-[8px] text-text-secondary mono tracking-widest uppercase truncate">{label}</span>
      </div>
      {!noBar && (
        <div className="h-1 bg-bg-base rounded-full overflow-hidden border border-border/30">
          <div ref={barRef} className={`h-full ${barColor}`} />
        </div>
      )}
    </div>
  );
}
