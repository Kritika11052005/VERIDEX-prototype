/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

interface ClauseTableProps {
  clauses: any[];
}

export default function ClauseTable({ clauses }: ClauseTableProps) {
  if (clauses.length === 0) {
    return (
      <div className="flex-1 border border-border rounded-[4px] bg-bg-panel/50 flex flex-col items-center justify-center p-12 text-center gap-4">
        <div className="text-[10px] tracking-[0.3em] text-text-secondary uppercase">NO CLAUSE DATA EXTRACTED</div>
        <p className="text-[11px] text-text-secondary mono max-w-[400px]">
          Clauses for this standard have not been mapped yet. Most clauses are inherited from general compliance frameworks or are currently unverifiable.
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 border border-border rounded-[4px] bg-bg-panel overflow-hidden flex flex-col">
      <div className="grid grid-cols-[80px_1fr_120px_100px_100px] px-6 py-3 bg-bg-panel-2 text-[9px] text-text-secondary mono tracking-widest uppercase border-b border-border">
        <span>CLAUSE</span>
        <span>NAME</span>
        <span>STATUS</span>
        <span>SCORE</span>
        <span>CITATION</span>
      </div>

      <div className="divide-y divide-border overflow-y-auto">
        {clauses.map((clause, i) => (
          <div key={i} className="grid grid-cols-[80px_1fr_120px_100px_100px] px-6 py-4 items-center gap-4 hover:bg-white/5 transition-colors">
            <span className="text-[11px] mono text-cyan">{clause.clause}</span>
            <span className="text-[12px] mono text-text-primary truncate">{clause.name}</span>

            <div className="flex items-center gap-2">
              <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-[1px] border mono
                ${clause.status === 'COMPLIANT' ? 'border-risk-low text-risk-low' : clause.status === 'PARTIAL' ? 'border-gold text-gold' : 'border-risk-critical text-risk-critical'}
              `}>
                {clause.status}
              </span>
            </div>

            <div className="flex gap-1 text-xs">
              {Array.from({ length: 5 }).map((_, j) => (
                <div
                  key={j}
                  className={`w-2.5 h-1.5 rounded-[1px] ${j < Math.ceil(clause.score / 20) ? (clause.score > 75 ? 'bg-risk-low' : clause.score > 40 ? 'bg-gold' : 'bg-risk-critical') : 'bg-bg-base border border-border/30'}`}
                />
              ))}
            </div>

            <span className="text-[10px] mono text-text-secondary uppercase">{clause.citation}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
