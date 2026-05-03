import React from "react";
import { Wifi } from "lucide-react";

export default function Footer() {
  return (
    <footer className="fixed bottom-0 left-64 right-0 h-10 bg-surface-container/80 backdrop-blur-md border-t border-white/10 px-6 flex justify-between items-center z-50">
      <div className="flex items-center gap-6 font-mono text-[10px] font-bold text-gray-500 uppercase tracking-widest">
        <span className="flex items-center gap-2">
          <i className="w-2 h-2 rounded-full bg-tertiary shadow-[0_0_8px_rgba(74,225,118,0.6)] animate-pulse"></i>
          System Ready
        </span>
        <span className="flex items-center gap-2">
          <Wifi className="w-3.5 h-3.5 text-secondary" />
          Connected: TX-GATEWAY-08
        </span>
      </div>
      <div className="font-mono text-[10px] text-white/40 tracking-widest uppercase">
        Last Telemetry: 0.2s ago
      </div>
    </footer>
  );
}
