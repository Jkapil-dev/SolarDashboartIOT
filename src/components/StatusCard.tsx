import React from "react";
import { useSolarData } from "../hooks/useSolarData";

export default function StatusCard() {
  const { connected, status } = useSolarData();

  return (
    <div className="glass-panel rounded-xl p-6 flex flex-col justify-between h-full bg-surface-container-low/50 relative overflow-hidden">
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-secondary/10 rounded-full blur-[50px] pointer-events-none"></div>
      
      <div className="relative z-10">
        <h4 className="font-mono text-xs font-semibold tracking-[0.1em] text-gray-400 mb-6 uppercase">System Status</h4>
        
        <div className="space-y-5">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-300">Motors</span>
            <span className="text-tertiary text-[11px] font-bold px-3 py-1 bg-tertiary/10 rounded">OPTIMAL</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-300">Comm Link</span>
            <span className={`text-[11px] font-bold px-3 py-1 rounded ${
              connected ? 'text-green-400 bg-green-500/10' : 'text-red-400 bg-red-500/10'
            }`}>
              {connected ? 'STABLE' : 'DISCONNECTED'}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-300">Tracking Mode</span>
            <span className="text-primary text-[11px] font-bold px-3 py-1 bg-primary/10 rounded uppercase">
              {status || "IDLE"}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-300">Thermal</span>
            <span className="text-tertiary text-[11px] font-bold px-3 py-1 bg-tertiary/10 rounded">NORMAL</span>
          </div>
        </div>
      </div>
      
      <div className="relative z-10 pt-6 border-t border-white/10 mt-6">
        <button className="w-full bg-primary text-on-primary font-mono py-3.5 rounded-lg hover:brightness-110 active:scale-[0.98] transition-all uppercase tracking-widest font-bold">
          MANUAL OVERRIDE
        </button>
      </div>
    </div>
  );
}