"use client";

import { useState, useEffect } from "react";

interface GlitchTextProps {
  text: string;
  className?: string;
  onComplete?: () => void;
}

export default function GlitchText({ text, className, onComplete }: GlitchTextProps) {
  const [displayText, setDisplayText] = useState("");
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#@$%&*0123456789";

  useEffect(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(
        text.split("")
          .map((char, index) => {
            if (index < iteration) return char;
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );

      if (iteration >= text.length) {
        clearInterval(interval);
        if (onComplete) onComplete();
      }

      iteration += 1 / 3;
    }, 30);

    return () => clearInterval(interval);
  }, [text, onComplete]);

  return <span className={className}>{displayText}</span>;
}
