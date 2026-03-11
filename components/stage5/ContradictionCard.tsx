/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useRef } from "react";
import { Zap } from "lucide-react";
import { gsap } from "gsap";

interface ContradictionCardProps {
  contradiction: any;
}

export default function ContradictionCard({ contradiction }: ContradictionCardProps) {
  const zapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (zapRef.current) {
      gsap.fromTo(zapRef.current,
        { scale: 0, opacity: 0 },
        {
          scale: 1.5, opacity: 1, duration: 0.4,
          delay: 0.2, ease: "back.out(2)",
          onComplete: () => {
            gsap.to(zapRef.current, {
              scale: 1,
              duration: 0.2,
              repeat: 3,
              yoyo: true,
              opacity: 0.6
            });
          }
        }
      );
    }
  }, []);

  return (
    <div className="bg-bg-panel border border-border rounded-[6px] overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 bg-bg-panel-2 border-b border-border">
        <span className="text-[10px] mono font-bold text-text-bright tracking-widest uppercase">CONTRADICTION #{contradiction.id}</span>
        <div className="flex gap-4">
          <span className="text-[9px] mono text-risk-critical font-bold uppercase tracking-widest">SEVERITY: ■ {contradiction.severity}</span>
        </div>
      </div>

      <div className="grid grid-cols-[1fr_40px_1fr] items-center p-6 relative">
        {/* LEFT: CLAIM */}
        <div className="bg-bg-panel-2/50 border-l-[3px] border-l-gold p-4 space-y-3 rounded-r-[2px]">
          <div className="flex items-center justify-between">
            <span className="text-[9px] text-gold mono font-bold tracking-widest uppercase">CLAIM</span>
            <span className="text-[9px] text-text-secondary mono">{contradiction.claim.doc} · p.{contradiction.claim.page}</span>
          </div>
          <p className="text-[12px] text-text-primary mono leading-relaxed italic">
            &quot;{contradiction.claim.text}&quot;
          </p>
        </div>

        {/* CENTER: SEPARATOR */}
        <div className="flex items-center justify-center relative h-full">
          <div className="w-px h-16 bg-border/40" />
        </div>

        {/* RIGHT: EVIDENCE */}
        <div className="bg-bg-panel-2/50 border-l-[3px] border-l-risk-critical p-4 space-y-3 rounded-r-[2px]">
          <div className="flex items-center justify-between">
            <span className="text-[9px] text-risk-critical mono font-bold tracking-widest uppercase">EVIDENCE</span>
            <span className="text-[9px] text-text-secondary mono">{contradiction.evidence.doc} · rows {contradiction.evidence.rows}</span>
          </div>
          <p className="text-[12px] text-text-primary mono leading-relaxed">
            {contradiction.evidence.text}
          </p>
        </div>
      </div>

      <div className="px-6 py-2 border-t border-border/50 bg-bg-panel flex items-center justify-between">
        <div className="flex gap-4">
          <span className="text-[9px] text-text-secondary mono uppercase tracking-widest">PENALTY: <span className="text-risk-critical font-bold">−{contradiction.penalty} PTS</span></span>
          <span className="text-[9px] text-text-secondary mono uppercase tracking-widest">CLAUSE: <span className="text-cyan font-bold">{contradiction.claim.clause}</span></span>
        </div>
        {contradiction.misrepresentation && (
          <span className="text-[9px] text-contradiction mono font-bold uppercase tracking-widest">⚑ MISREPRESENTATION FLAG</span>
        )}
      </div>
    </div>
  );
}
