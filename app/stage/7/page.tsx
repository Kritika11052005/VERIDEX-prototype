"use client";

import { useEffect } from "react";
import { fadeUpStagger } from "@/lib/animations";
import ReportHeader from "@/components/stage7/ReportHeader";
import MetricCards from "@/components/stage7/MetricCards";
import FindingsTabs from "@/components/stage7/FindingsTabs";
import Chatbot from "@/components/stage7/Chatbot";

export default function Stage7Page() {
  useEffect(() => {
    fadeUpStagger(".report-content", 0.08);
  }, []);

  return (
    <div className="flex gap-8 h-[calc(100vh-140px)]">
      {/* LEFT: REPORT DASHBOARD */}
      <div className="report-content flex-1 flex flex-col gap-8 min-w-0 overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-border-active">
        <ReportHeader />
        <MetricCards />
        <FindingsTabs />
      </div>

      {/* RIGHT: CHATBOT PANEL */}
      <div className="report-content w-[420px] shrink-0 border-l border-border pl-8 flex flex-col h-full min-h-0">
        <Chatbot />
      </div>
    </div>
  );
}
