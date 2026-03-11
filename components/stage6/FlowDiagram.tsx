/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, RefreshCcw, LayoutGrid } from "lucide-react";
import { MOCK_DATA } from "@/lib/mockData";

interface FlowDiagramProps {
  patternId: number | null;
}

export default function FlowDiagram({ patternId }: FlowDiagramProps) {
  const pattern = MOCK_DATA.patterns.find(p => p.id === patternId);

  // If no pattern is selected, show a default or empty state
  if (!patternId || !pattern) {
    return (
      <div className="w-full h-full flex items-center justify-center text-text-secondary mono text-[10px] uppercase tracking-widest animate-pulse">
        SELECT A PATTERN TO VIEW FLOW ANALYSIS
      </div>
    );
  }

  // RENDER BASED ON TYPE
  const renderFlow = () => {
    switch (pattern.type) {
      case 'CHAIN':
        return renderChainFlow(pattern);
      case 'CYCLE':
        return renderCycleFlow(pattern);
      case 'FAN-IN':
        return renderFanInFlow(pattern);
      default:
        return renderChainFlow(pattern);
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-12 overflow-hidden bg-bg-base/50">
      {renderFlow()}

      {/* Background Decor */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-cyan/20 grid-pulse" />
        <div className="absolute top-0 right-1/4 w-[1px] h-full bg-cyan/20 grid-pulse" />
      </div>
    </div>
  );
}

function renderChainFlow(pattern: any) {
  return (
    <div className="relative flex flex-col items-center gap-16 w-full max-w-md">
      {/* Nodes mapped from pattern.accounts */}
      {pattern.accounts.map((accId: string, idx: number) => {
        const isFirst = idx === 0;
        const isLast = idx === pattern.accounts.length - 1;
        const isMule = !isFirst && !isLast;

        let label = "MULE ACCOUNT";
        if (isFirst) label = "VICTIM ACC";
        if (isLast) label = "CRIMINAL WALLET";
        if (isMule && idx > 1) label = `MULE ACC ${idx}`;

        const color = isFirst ? 'risk-low' : isLast ? 'risk-critical' : 'gold';
        // Generate a mock citation based on index
        const citation = `REF: DOC-00${8 + (idx % 3)} / PG-${12 + idx * 4}`;

        return (
          <div key={accId} className="relative flex flex-col items-center w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className={`z-10 px-6 py-4 ${isMule ? 'w-24 h-24 rounded-full p-2 text-center flex flex-col items-center justify-center' : 'rounded-[4px] min-w-[200px] text-center'} border-2 border-${color} bg-${color}/5 shadow-[0_0_20px_rgba(0,0,0,0.3)]`}
            >
              <div className={`text-[10px] font-bold text-${color} tracking-widest mono uppercase leading-tight`}>{label}</div>
              <div className="text-[9px] text-text-bright mono mt-1 font-bold">{accId}</div>
              <div className="text-[7px] text-text-secondary mono mt-1 opacity-80 italic">[{citation}]</div>
            </motion.div>

            {!isLast && (
              <div className="absolute top-full h-16 flex flex-col items-center">
                <div className={`relative flex-1 w-[2px] bg-${color} overflow-hidden`}>
                  <motion.div
                    animate={{ y: [0, 64] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                    className="absolute top-0 left-0 w-full h-8 bg-white/40 blur-[2px]"
                  />
                </div>
                <div className="text-[8px] mono text-text-secondary uppercase tracking-widest absolute -right-20 top-4">
                  {idx === 0 ? 'Fraud / Scam' : idx === 1 ? 'Relay' : 'Extract'}
                </div>
                <ArrowDown size={14} className={`text-${isFirst ? 'gold' : 'risk-critical'}`} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function renderCycleFlow(pattern: any) {
  return (
    <div className="relative w-96 h-96 flex items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        className="absolute inset-0 border-2 border-dashed border-cyan/20 rounded-full"
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <RefreshCcw size={48} className="text-cyan animate-spin-slow opacity-20" />
      </div>
      {pattern.accounts.map((accId: string, idx: number) => {
        const angle = (idx / pattern.accounts.length) * (Math.PI * 2);
        const x = Math.cos(angle) * 140;
        const y = Math.sin(angle) * 140;
        const citation = `REF: DOC-010 / PG-${2 + idx}`;

        return (
          <motion.div
            key={accId}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: idx * 0.1 }}
            style={{ x, y }}
            className="absolute z-10 w-24 h-24 rounded-full border-2 border-risk-critical bg-risk-critical/5 flex flex-col items-center justify-center text-center p-2 shadow-[0_0_15px_rgba(255,59,92,0.2)]"
          >
            <div className="text-[8px] font-bold text-risk-critical mono uppercase">NODE {idx + 1}</div>
            <div className="text-[8px] text-text-bright mono font-bold">{accId}</div>
            <div className="text-[6px] text-text-secondary mono mt-1">[{citation}]</div>
          </motion.div>
        );
      })}
      <div className="text-[10px] mono text-cyan absolute -bottom-12 tracking-[0.3em] uppercase">CIRCULAR TRANSFERS DETECTED</div>
    </div>
  );
}

function renderFanInFlow(pattern: any) {
  const targetAcc = pattern.accounts[0];
  const sources = pattern.accounts.slice(1);

  return (
    <div className="relative flex flex-col items-center gap-24">
      <div className="grid grid-cols-3 gap-12">
        {sources.map((accId: string, idx: number) => (
          <div key={accId} className="relative flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="w-20 h-20 rounded-full border border-gold bg-gold/5 flex flex-col items-center justify-center text-center p-2"
            >
              <div className="text-[8px] text-gold mono uppercase">SOURCE</div>
              <div className="text-[8px] text-text-bright mono font-bold">{accId}</div>
              <div className="text-[6px] text-text-secondary mono opacity-80">REF: DOC-003</div>
            </motion.div>
            <div className="absolute top-full h-24 w-full flex justify-center">
              <div className="w-[1px] h-full bg-gradient-to-b from-gold to-risk-critical opacity-40" />
              <motion.div
                animate={{ y: [0, 96] }}
                transition={{ repeat: Infinity, duration: 2, delay: idx * 0.3 }}
                className="absolute top-0 w-1 h-4 bg-white/40 blur-[1px]"
              />
            </div>
          </div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="px-10 py-5 rounded-[4px] border-2 border-risk-critical bg-risk-critical/10 shadow-[0_0_30px_rgba(255,59,92,0.2)] text-center"
      >
        <div className="text-[12px] font-bold text-risk-bright mono tracking-widest uppercase">AGGREGATOR WALLET</div>
        <div className="text-[10px] text-risk-critical mono mt-1 font-bold">{targetAcc}</div>
        <div className="text-[8px] text-text-secondary mono mt-2 uppercase tracking-tighter italic">[REF: DOC-008 / PG-42]</div>
        <div className="text-[7px] text-text-secondary mono mt-1 opacity-60 uppercase tracking-widest">Mule Account Consolidation</div>
      </motion.div>
    </div>
  );
}
