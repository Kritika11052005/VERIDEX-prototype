"use client";

import { Info } from "lucide-react";

export default function StatFlag({ text }: { text: string }) {
  return (
    <div className="bg-bg-panel/50 border border-border rounded-[4px] p-4 flex gap-4 items-start">
      <div className="mt-0.5 text-text-secondary">
        <Info size={14} />
      </div>
      <p className="text-[11px] text-text-primary leading-relaxed mono opacity-90">
        {text}
      </p>
    </div>
  );
}
