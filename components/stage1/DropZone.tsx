"use client";

import { useEffect, useRef } from "react";
import { Upload, Bot } from "lucide-react";
import { gsap } from "gsap";

interface DropZoneProps {
  onUpload: (fileName: string) => void;
  uploadedDocs: { id: string; name: string; tier: number; uploaded: boolean }[];
  isExtracting?: boolean;
}

export default function DropZone({ onUpload, isExtracting }: DropZoneProps) {
  const zoneRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleZoneClick = () => {
    if (!isExtracting && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      onUpload(files[0].name);
      // Reset input so the same file can be uploaded again if needed
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  useEffect(() => {
    if (iconRef.current && !isExtracting) {
      gsap.to(iconRef.current, {
        scale: 1.05,
        duration: 1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    } else {
      gsap.killTweensOf(iconRef.current);
    }
  }, [isExtracting]);

  const handleMouseEnter = () => {
    if (zoneRef.current && !isExtracting) {
      gsap.to(zoneRef.current, {
        borderColor: "#00c8ff",
        boxShadow: "0 0 12px rgba(0, 200, 255, 0.15), inset 0 0 20px rgba(0, 200, 255, 0.04)",
        duration: 0.3
      });
    }
  };

  const handleMouseLeave = () => {
    if (zoneRef.current) {
      gsap.to(zoneRef.current, {
        borderColor: "#1a3a5c",
        boxShadow: "none",
        duration: 0.3
      });
    }
  };

  return (
    <div
      ref={zoneRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleZoneClick}
      className={`relative w-full h-[400px] border border-dashed border-border-active bg-bg-panel/30 rounded-[6px] flex flex-col items-center justify-center gap-4 transition-all duration-500 ${!isExtracting ? 'cursor-pointer hover:bg-bg-panel/50' : 'cursor-wait bg-bg-panel/60'}`}
    >
      <input
        aria-label="label"
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept=".pdf,.docx,.xlsx,.csv,.zip"
      />
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(var(--cyan) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

      {!isExtracting ? (
        <>
          <div ref={iconRef} className="text-cyan drop-shadow-[0_0_10px_rgba(0,200,255,0.3)]">
            <Upload size={40} strokeWidth={1.5} />
          </div>
          <div className="flex flex-col items-center gap-2 text-center px-6">
            <span className="text-[18px] font-bold text-text-bright tracking-[0.2em] mono uppercase">DRAG FOLDER OR ZIP</span>
            <span className="text-[10px] text-text-secondary mono tracking-[0.25em] opacity-60">PDF · DOCX · XLSX · CSV · ZIP</span>
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center gap-6">
          <div className="relative">
            <div className="w-16 h-16 border-2 border-cyan/10 border-t-cyan rounded-full animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center text-cyan animate-pulse">
              <Bot size={24} />
            </div>
          </div>
          <div className="flex flex-col items-center gap-2 text-center">
            <span className="text-[14px] font-bold text-cyan tracking-[0.3em] mono animate-pulse uppercase">EXTRACTING FORENSIC DATA...</span>
            <div className="flex gap-1.5 mt-2">
              {[0, 1, 2].map(i => (
                <div key={i} className="w-1 h-1 bg-cyan rounded-full animate-bounce" style={{ animationDelay: `${i * 0.2}s` }} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-cyan/30" />
      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-cyan/30" />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-cyan/30" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-cyan/30" />
    </div>
  );
}
