"use client";

import { MOCK_DATA } from "@/lib/mockData";

export default function UnifiedScoreBar() {
  const standards = [
    { name: "ISO 37001", weight: 25, color: "bg-iso" },
    { name: "ISO 37301", weight: 15, color: "bg-cyan" },
    { name: "ISO 31000", weight: 15, color: "bg-amber-400" },
    { name: "ISO 27001", weight: 15, color: "bg-blue-400" },
    { name: "ISO 9001", weight: 10, color: "bg-risk-low" },
    { name: "ISO 20400", weight: 10, color: "bg-gold" },
    { name: "ISO 37000", weight: 5, color: "bg-purple-400" },
    { name: "OTHERS", weight: 5, color: "bg-gray-400" },
  ];

  return (
    <div className="w-full h-4 bg-bg-panel rounded-[2px] overflow-hidden flex border border-border/50">
      {standards.map((s, i) => (
        <div 
          key={i} 
          className={`h-full ${s.color} hover:brightness-125 transition-all cursor-help relative group`}
          style={{ width: `${s.weight}%` }}
        >
          {/* Tooltip */}
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-bg-panel-2 border border-border text-[8px] mono text-text-bright opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none">
            {s.name} ({s.weight}%)
          </div>
        </div>
      ))}
    </div>
  );
}
