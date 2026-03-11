"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    router.push("/stage/1");
  }, [router]);

  return (
    <div className="min-h-screen bg-bg-base flex items-center justify-center font-mono">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-2 border-cyan/20 border-t-cyan rounded-full animate-spin" />
        <span className="text-[10px] text-cyan tracking-[0.3em] uppercase">VERIDEX BOOTING...</span>
      </div>
    </div>
  );
}
