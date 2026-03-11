/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

interface DocumentProcessorProps {
  docs: any[];
  isComplete: boolean;
}

export default function DocumentProcessor({ docs, isComplete }: DocumentProcessorProps) {
  const scanLineRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scanLineRef.current && !isComplete) {
      gsap.to(scanLineRef.current, {
        top: "100%",
        duration: 3,
        repeat: -1,
        ease: "linear",
      });
    } else if (isComplete && scanLineRef.current) {
      gsap.to(scanLineRef.current, { opacity: 0, duration: 0.5 });
    }
  }, [isComplete]);

  const activeDoc = docs.find(d => d.id === "DOC-002") || docs[0]; // Simplified for MVP

  return (
    <div className="flex-1 flex flex-col gap-4 min-h-0">
      {/* Queue list */}
      <div className="border border-border rounded-[4px] bg-bg-panel overflow-hidden shrink-0">
        {docs.slice(0, 4).map((doc, i) => (
          <div key={doc.id} className={`flex items-center justify-between px-3 py-1.5 border-b border-border last:border-0 ${i === 1 && !isComplete ? 'bg-cyan/5 border-l-2 border-l-cyan' : ''}`}>
            <span className="text-[10px] mono text-text-primary">{doc.id}  {doc.name}</span>
            <span className={`text-[9px] mono ${i < 1 || isComplete ? 'text-risk-low' : i === 1 ? 'text-cyan animate-pulse' : 'text-text-secondary'}`}>
              {i < 1 || isComplete ? '[COMPLETE ✓]' : i === 1 ? '[PROCESSING ►]' : '[QUEUED ·]'}
            </span>
          </div>
        ))}
      </div>

      {/* Preview Panel */}
      <div
        ref={containerRef}
        className="flex-1 border border-border rounded-[4px] bg-bg-input relative overflow-hidden p-6 font-mono text-[11px] leading-relaxed text-text-primary/40 select-none"
      >
        <div className="space-y-4">
          <p>This Anti-Bribery and Corruption Policy (the &quot;Policy&quot;) establishes the standards and procedures for ensuring compliance with all applicable anti-bribery and corruption laws, including but not limited to the Foreign Corrupt Practices Act (FCPA) and the UK Bribery Act. All employees, directors, and officers are required to adhere to these standards without exception.</p>
          <p>Section 8.4: Due Diligence. The Company shall conduct reasonable due diligence on all third parties, including vendors, agents, and consultants, before entering into any business relationship. This process must include a review of the third party&apos;s reputation, ownership, and experience.</p>
          <p>Section 8.5: Payment Controls. All payments must be supported by appropriate documentation. Payments exceeding ₹5,00,000 (Five Lakh Rupees) require dual signatory approval by both the Department Head and the Finance Director. Split payments to circumvent this limit are strictly prohibited.</p>
          <p>Section 8.7: Gifts and Hospitality. No employee may offer, give, or receive any gift or hospitality that could be perceived as influence. All gifts exceeding ₹1,000 must be recorded in the Central Gift Register within 48 hours.</p>
        </div>

        {/* Highlight Overlay (Simulated) */}
        {!isComplete && (
          <div className="absolute top-1/2 left-6 right-6 h-6 bg-cyan/20 border-y border-cyan/40 animate-pulse pointer-events-none" />
        )}

        {/* Scan Line */}
        {!isComplete && (
          <div
            ref={scanLineRef}
            className="absolute left-0 right-0 h-0.5 bg-cyan shadow-[0_0_8px_rgba(0,200,255,1)] z-10 pointer-events-none"
            style={{ top: "0%" }}
          />
        )}
      </div>
    </div>
  );
}
