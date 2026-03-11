"use client";

import { AlertTriangle, X } from "lucide-react";
import { Button } from "./button";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

interface WarningModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  missingCount: number;
}

export default function WarningModal({ isOpen, onClose, onConfirm, missingCount }: WarningModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      gsap.fromTo(modalRef.current,
        { scale: 0.9, opacity: 0, y: 20 },
        { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.7)" }
      );
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        ref={overlayRef}
        onClick={onClose}
        className="absolute inset-0 bg-bg-base/80 backdrop-blur-md"
      />

      {/* Modal */}
      <div
        ref={modalRef}
        className="relative w-full max-w-[440px] bg-bg-panel border border-risk-critical/30 shadow-[0_0_50px_rgba(255,50,50,0.1)] rounded-[4px] overflow-hidden"
      >
        {/* Header decoration */}
        <div className="h-1 bg-risk-critical animate-pulse" />

        <div className="p-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-full bg-risk-critical/10 flex items-center justify-center text-risk-critical border border-risk-critical/20">
              <AlertTriangle size={24} />
            </div>
            <div>
              <h2 className="text-[14px] font-bold text-text-bright tracking-[0.1em] mono uppercase">Forensic Alert</h2>
              <p className="text-[10px] text-risk-critical mono tracking-wider">CRITICAL DATA ABSENCE DETECTED</p>
            </div>
          </div>

          <p className="text-[12px] text-text-secondary leading-relaxed mb-8 mono">
            Analytical engine reports <span className="text-risk-critical font-bold">{missingCount} REQUIRED DOCUMENTS</span> are missing from the intake buffer.
            Proceeding will result in a significant accuracy penalty and may trigger a Misrepresentation Flag.
          </p>

          <div className="flex flex-col gap-3">
            <Button
              onClick={onConfirm}
              variant="outline"
              className="w-full h-11 border-risk-critical/30 text-risk-critical hover:bg-risk-critical/10 rounded-[2px] text-[11px] mono tracking-[0.2em] font-bold uppercase transition-all"
            >
              Continue Anyway
            </Button>
            <Button
              onClick={onClose}
              className="w-full h-11 bg-white/5 hover:bg-white/10 text-text-primary rounded-[2px] text-[11px] mono tracking-[0.2em] uppercase transition-all"
            >
              Go Back & Upload
            </Button>
          </div>
        </div>

        {/* Decorative corner */}
        <div className="absolute top-0 right-0 p-2">
          <button aria-label="Close" onClick={onClose} className="text-text-secondary hover:text-text-bright transition-colors">
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
