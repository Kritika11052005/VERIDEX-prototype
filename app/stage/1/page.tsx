"use client";

import { useState, useEffect } from "react";
import { MOCK_DATA } from "@/lib/mockData";
import { fadeUpStagger } from "@/lib/animations";
import DropZone from "@/components/stage1/DropZone";
import DocumentChecklist from "@/components/stage1/DocumentChecklist";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import WarningModal from "@/components/ui/WarningModal";

const StatItem = ({ label, count, total, color }: { label: string, count: number, total: number, color: string }) => (
  <div className="flex flex-col">
    <span className="text-[10px] text-text-secondary mono tracking-widest uppercase">{label}</span>
    <div className="flex items-baseline gap-1">
      <span className={`text-[14px] font-bold text-${color} mono`}>{count}</span>
      <span className="text-[10px] text-text-secondary mono">/ {total}</span>
    </div>
  </div>
);

export default function Stage1Page() {
  const router = useRouter();
  const [docs, setDocs] = useState(MOCK_DATA.documents);
  const [isExtracting, setIsExtracting] = useState(false);
  const [workstep, setWorkstep] = useState<'upload' | 'results'>('upload');
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [uploadFileName, setUploadFileName] = useState<string>("");

  const uploadedCount = docs.filter(d => d.uploaded).length;
  const totalCount = docs.length;
  const progress = Math.round((uploadedCount / totalCount) * 100);
  const missingCount = totalCount - uploadedCount;
  
  // Requirement: If any document is missing, show warning.
  // We'll define "isLocked" as false because we WANT to allow clicking "Proceed" to trigger the warning.
  const isComplete = uploadedCount === totalCount;

  const handleUpload = (fileName: string) => {
    setUploadFileName(fileName);
    setIsExtracting(true);
    
    // Simulate forensic extraction delay
    setTimeout(() => {
        // Bulk upload: randomly set 60-80% of remaining docs as uploaded
        const unuploaded = docs.filter(d => !d.uploaded);
        const countToUpload = Math.ceil(unuploaded.length * (0.6 + Math.random() * 0.2));
        const idsToUpload = unuploaded
            .sort(() => 0.5 - Math.random())
            .slice(0, countToUpload)
            .map(d => d.id);

        setDocs(prev => prev.map(d => idsToUpload.includes(d.id) ? { ...d, uploaded: true } : d));
        setIsExtracting(false);
        setWorkstep('results');
    }, 2500);
  };

  const toggleDoc = (id: string) => {
    setDocs(prev => prev.map(d => d.id === id ? { ...d, uploaded: !d.uploaded } : d));
  };

  const handleProceed = () => {
    if (!isComplete) {
      setShowWarningModal(true);
    } else {
      router.push("/stage/2");
    }
  };

  useEffect(() => {
    fadeUpStagger(".stage-content", 0.1);
  }, []);

  useEffect(() => {
    if (workstep === 'results') {
      document.body.classList.add('stage-1-ready');
      window.dispatchEvent(new CustomEvent('stage-1-ready', { detail: { ready: true } }));
    } else {
      document.body.classList.remove('stage-1-ready');
      window.dispatchEvent(new CustomEvent('stage-1-ready', { detail: { ready: false } }));
    }
    return () => document.body.classList.remove('stage-1-ready');
  }, [workstep]);

  useEffect(() => {
    const onProceed = () => handleProceed();
    window.addEventListener('stage-1-proceed', onProceed);
    return () => window.removeEventListener('stage-1-proceed', onProceed);
  }, [docs, isComplete]); // Re-bind when completeness changes


  return (
    <div className="flex flex-col gap-8 min-h-[60vh] justify-center">
      {workstep === 'upload' ? (
        <div className="stage-content max-w-2xl mx-auto w-full space-y-6">
          <div className="flex flex-col items-center text-center gap-2">
            <div className="text-[10px] tracking-[0.4em] text-cyan uppercase font-bold">
              SYSTEM INITIALIZATION · STAGE 01
            </div>
            <h1 className="text-2xl font-bold tracking-tighter text-text-bright mono">DOCUMENT INTAKE</h1>
            <p className="text-[11px] text-text-secondary max-w-md mono">
              Upload the target directory or forensic image to begin automated entity extraction and compliance verification.
            </p>
          </div>
          
          <DropZone onUpload={handleUpload} uploadedDocs={docs.filter(d => d.uploaded)} isExtracting={isExtracting} />
          
          {isExtracting && (
            <div className="flex flex-col items-center gap-2">
              <div className="text-[10px] text-cyan/60 mono animate-pulse uppercase tracking-widest text-center">
                Analyzing: <span className="text-cyan font-bold">{uploadFileName}</span>
              </div>
              <div className="text-[9px] text-text-secondary mono animate-pulse uppercase tracking-widest">
                Analyzing file structure and metadata...
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-[38%_1fr] gap-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          {/* LEFT: DROP ZONE & HISTORY */}
          <div className="stage-content space-y-4">
            <div className="text-[10px] tracking-[0.3em] text-text-secondary uppercase">
              RE-UPLOAD OR UPDATE · STAGE 01
            </div>
            <DropZone onUpload={handleUpload} uploadedDocs={docs.filter(d => d.uploaded)} isExtracting={isExtracting} />
            
            <div className="space-y-1 mt-6">
              <div className="text-[9px] tracking-[0.2em] text-text-secondary uppercase mb-2">RECENTLY UPLOADED</div>
              <div className="border border-border rounded-[4px] bg-bg-panel/50 overflow-hidden">
                {docs.filter(d => d.uploaded).length > 0 ? (
                  docs.filter(d => d.uploaded).slice(-5).reverse().map(doc => (
                      <div key={doc.id} className="flex items-center justify-between px-3 py-2 border-b border-border last:border-0 hover:bg-white/5 transition-colors">
                        <div className="flex items-center gap-3">
                          <span className="text-[10px] text-cyan mono">{doc.id}</span>
                          <span className="text-[11px] text-text-primary truncate max-w-[180px]">{doc.name}</span>
                        </div>
                        <div className={`text-[8px] px-1.5 py-0.5 rounded-[1px] border mono
                          ${doc.tier === 1 ? 'border-risk-critical text-risk-critical' : doc.tier === 2 ? 'border-gold text-gold' : 'border-cyan text-cyan'}
                        `}>
                          TIER {doc.tier}
                        </div>
                      </div>
                    ))
                ) : (
                  <div className="px-3 py-4 text-center text-[10px] text-text-secondary mono italic opacity-40">
                    NO DATA IN BUFFER
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: CHECKLIST */}
          <div className="stage-content space-y-4">
            <div className="text-[10px] tracking-[0.3em] text-text-secondary uppercase">
              EXTRACTION RESULTS · {totalCount} TOTAL
            </div>
            <DocumentChecklist docs={docs} onToggle={toggleDoc} />
          </div>
        </div>
      )}

          {/* EXTRACTION PROGRESS (Non-fixed summary) */}
          <div className="mt-12 p-6 bg-bg-panel border border-border rounded-[4px] flex items-center justify-between">
            <div className="flex items-center gap-12">
              <div className="flex flex-col">
                <span className="text-[20px] font-bold text-cyan mono leading-none">{progress}%</span>
                <span className="text-[9px] text-text-secondary tracking-widest uppercase mt-1">COMPLETENESS</span>
              </div>
              <div className="w-[1px] h-8 bg-border" />
              <div className="flex items-center gap-8">
                <StatItem label="TIER 1" count={docs.filter(d => d.tier === 1 && d.uploaded).length} total={docs.filter(d => d.tier === 1).length} color="risk-critical" />
                <StatItem label="TIER 2" count={docs.filter(d => d.tier === 2 && d.uploaded).length} total={docs.filter(d => d.tier === 2).length} color="gold" />
                <StatItem label="TIER 3" count={docs.filter(d => d.tier === 3 && d.uploaded).length} total={docs.filter(d => d.tier === 3).length} color="cyan" />
              </div>
            </div>
            
            <div className="flex flex-col items-end">
              <div className="text-[10px] text-text-secondary mono tracking-widest uppercase">
                {uploadedCount}/{totalCount} DOCUMENTS
              </div>
              <div className="w-32 h-1 bg-bg-base rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-cyan transition-all duration-1000" style={{ width: `${progress}%` }} />
              </div>
            </div>
          </div>

      <WarningModal 
        isOpen={showWarningModal}
        onClose={() => setShowWarningModal(false)}
        onConfirm={() => router.push("/stage/2")}
        missingCount={missingCount}
      />
    </div>
  );
}
