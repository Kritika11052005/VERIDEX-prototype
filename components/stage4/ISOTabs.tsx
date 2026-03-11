/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { MOCK_DATA } from "@/lib/mockData";

const ISO_LIST = [
  "ISO 37001", "ISO 37301", "ISO 31000", "ISO 27001",
  "ISO 19600", "ISO 9001", "ISO 20400", "ISO 37000"
];

interface ISOTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function ISOTabs({ activeTab, onTabChange }: ISOTabsProps) {
  return (
    <div className="flex border-b border-border w-full overflow-x-auto no-scrollbar">
      {ISO_LIST.map((iso) => {
        const isActive = activeTab === iso;
        const score = (MOCK_DATA.isoScores as any)[iso]?.overall;

        return (
          <button
            key={iso}
            onClick={() => onTabChange(iso)}
            className={`
              flex flex-col items-start gap-1.5 px-6 py-3 border-b-2 transition-all min-w-[140px]
              ${isActive ? "border-cyan bg-cyan/5" : "border-transparent hover:bg-white/5 opacity-60 hover:opacity-100"}
            `}
          >
            <div className="flex items-center gap-2">
              <span className={`w-1.5 h-1.5 rounded-full ${score > 75 ? 'bg-risk-low' : score > 50 ? 'bg-gold' : score === null ? 'bg-text-secondary' : 'bg-risk-critical'}`} />
              <span className={`text-[11px] mono font-bold tracking-widest ${isActive ? 'text-cyan' : 'text-text-primary'}`}>
                {iso}
              </span>
            </div>
            <span className="text-[8px] text-text-secondary tracking-[0.1em] mono uppercase truncate w-full text-left">
              {(MOCK_DATA.isoScores as any)[iso]?.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
