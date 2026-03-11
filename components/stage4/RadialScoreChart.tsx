"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

interface RadialScoreChartProps {
  score: number | null;
  color: string;
}

export default function RadialScoreChart({ score, color }: RadialScoreChartProps) {
  const circleRef = useRef<SVGCircleElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (circleRef.current && score !== null) {
      const radius = 56;
      const circumference = 2 * Math.PI * radius;
      
      gsap.fromTo(circleRef.current, {
        strokeDashoffset: circumference,
        strokeDasharray: circumference,
      }, {
        strokeDashoffset: circumference * (1 - score / 100),
        duration: 2,
        ease: "power2.out"
      });
    }
  }, [score]);

  if (score === null) {
    return (
      <div className="w-[180px] h-[180px] rounded-full border border-dashed border-border flex items-center justify-center text-[10px] text-text-secondary mono uppercase text-center p-8">
        No Direct Assessment
      </div>
    );
  }

  return (
    <div className="relative w-[180px] h-[180px] flex items-center justify-center">
      <svg className="w-full h-full -rotate-90">
        <circle 
          cx="90" cy="90" r="56" fill="none" 
          stroke="currentColor" strokeWidth="8" 
          className="text-bg-base" 
        />
        <circle 
          ref={circleRef}
          cx="90" cy="90" r="56" fill="none" 
          stroke="currentColor" strokeWidth="8" 
          className={`text-${color} transition-colors duration-500`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`text-[36px] font-bold text-${color} mono leading-none`}>
          {score}
        </span>
        <span className="text-[12px] text-text-secondary mono">%</span>
      </div>
    </div>
  );
}
