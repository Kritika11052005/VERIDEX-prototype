"use client";

import { useEffect, useState, useRef } from "react";
import { MOCK_DATA } from "@/lib/mockData";
import { gsap } from "gsap";
import { fadeUpStagger } from "@/lib/animations";
import ContradictionCard from "@/components/stage5/ContradictionCard";

export default function Stage5Page() {
  const [phase, setPhase] = useState("init"); // init, scanning, revealing, complete
  const [contradictionCount, setContradictionCount] = useState(0);
  const scanLineRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();

    // t=0.0s: Initial Fade In
    tl.to(".reveal-0", { opacity: 1, duration: 0.5 });

    // t=0.7s: Scan Line Sweep
    tl.to(scanLineRef.current, {
      left: "100%",
      duration: 1.2,
      ease: "power1.inOut",
      onStart: () => setPhase("scanning"),
      delay: 0.5
    });

    // t=1.5s: Reveal Sequence - Faster and integrated
    tl.to({}, { 
      duration: 1.0,
      onStart: () => setPhase("revealing"),
      onUpdate: function() {
        const progress = this.progress();
        const count = Math.min(MOCK_DATA.contradictions.length, Math.floor(progress * (MOCK_DATA.contradictions.length + 1)));
        setContradictionCount(count);
      }
    });

    // Final state
    tl.to({}, {
      duration: 0.2,
      onComplete: () => {
        setPhase("complete");
        // No need for separate fadeUpStagger here as cards will be handled by their own entries or the list.
      }
    });

    return () => { tl.kill(); };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] relative overflow-hidden">
      {/* SCAN LINE */}
      <div 
        ref={scanLineRef}
        className="absolute top-0 bottom-0 w-px bg-cyan shadow-[0_0_20px_rgba(0,200,255,1)] z-50 pointer-events-none opacity-0"
        style={{ left: "-10%", opacity: phase === "scanning" ? 1 : 0 }}
      />

      {/* OPENING SEQUENCE */}
      <div className={`text-center space-y-6 ${phase === 'complete' ? 'mb-12' : ''}`}>
        <div className="reveal-0 opacity-0 space-y-2">
          <div className="text-[10px] tracking-[0.5em] text-text-secondary uppercase">
            CROSS-REFERENCING · CLAIMS VS EVIDENCE
          </div>
          <div className="text-[12px] mono text-cyan opacity-80">
            12 CLAIMS LOGGED · CHECKING AGAINST 89 TRANSACTION NODES
          </div>
        </div>

        {phase !== 'init' && phase !== 'scanning' && (
          <div className="space-y-4">
            <div 
              ref={counterRef}
              className={`text-[48px] font-bold text-risk-critical mono tracking-tighter ${contradictionCount > 0 ? 'animate-pulse' : ''}`}
            >
              {contradictionCount} CONTRADICTIONS DETECTED
            </div>
          </div>
        )}
      </div>

      {/* CONTRADICTION LIST */}
      <div className="w-full max-w-[900px] space-y-4 mb-20 min-h-[400px]">
        {MOCK_DATA.contradictions.map((c, idx) => {
          const isRevealed = idx < contradictionCount;
          return (
            <div 
              key={c.id} 
              className={`contradiction-card transition-all duration-500 transform ${isRevealed ? 'opacity-1 opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}
            >
              <ContradictionCard contradiction={c} />
            </div>
          );
        })}

        {/* BOTTOM SUMMARY BAR */}
        {phase === "complete" && (
          <div className="reveal-final bg-risk-critical/10 border border-risk-critical/30 rounded-[4px] p-6 flex items-center justify-between mt-8 animate-fade-in">
            <div className="flex items-center gap-6">
              <div className="flex flex-col">
                <span className="text-[20px] font-bold text-risk-critical mono">4</span>
                <span className="text-[9px] text-text-secondary mono tracking-widest">CONTRADICTIONS</span>
              </div>
              <div className="w-px h-8 bg-risk-critical/30" />
              <div className="flex flex-col">
                <span className="text-[20px] font-bold text-risk-critical mono">−70 PTS</span>
                <span className="text-[9px] text-text-secondary mono tracking-widest">TOTAL PENALTY</span>
              </div>
              <div className="w-px h-8 bg-risk-critical/30" />
              <div className="flex flex-col">
                <span className="text-[20px] font-bold text-contradiction mono">3</span>
                <span className="text-[9px] text-text-secondary mono tracking-widest">MISREPRESENTATION FLAGS</span>
              </div>
            </div>
            
            <div className="max-w-[300px] text-right">
              <p className="text-[11px] text-risk-critical mono leading-tight italic">
                &quot;More serious than compliance gaps — indicates active misrepresentation of controls&quot;
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
