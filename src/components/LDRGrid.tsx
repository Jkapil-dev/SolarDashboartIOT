import React from "react";
import { useSolarData } from "../hooks/useSolarData";

export default function LDRGrid() {
  const { ldr } = useSolarData();

  return (
    <div className="glass-panel rounded-xl p-6 h-full flex flex-col hover:border-white/20 transition-all cursor-pointer">
      <h4 className="font-mono text-xs font-semibold tracking-[0.1em] text-white mb-6 uppercase flex justify-between">
        LDR Intensity Grid
        <span className="text-secondary tracking-widest text-[9px] animate-pulse">LIVE</span>
      </h4>
      
      <div className="grid grid-cols-2 gap-3 flex-1 pb-2">
        <div className="bg-surface-container/50 border border-white/5 rounded-lg flex flex-col items-center justify-center relative overflow-hidden group">
          <span className="font-mono text-[10px] font-bold tracking-widest text-gray-500 mb-1 uppercase">Top-L</span>
          <span className="font-mono text-3xl font-medium text-primary">{Math.round(ldr.tl)}</span>
        </div>
        
        <div className="bg-surface-container/50 border border-white/5 rounded-lg flex flex-col items-center justify-center relative overflow-hidden group">
          <span className="font-mono text-[10px] font-bold tracking-widest text-gray-500 mb-1 uppercase">Top-R</span>
          <span className="font-mono text-3xl font-medium text-white">{Math.round(ldr.tr)}</span>
        </div>
        
        <div className="bg-surface-container/50 border border-white/5 rounded-lg flex flex-col items-center justify-center relative overflow-hidden group">
          <span className="font-mono text-[10px] font-bold tracking-widest text-gray-500 mb-1 uppercase">Bot-L</span>
          <span className="font-mono text-3xl font-medium text-white/90">{Math.round(ldr.bl)}</span>
        </div>
        
        <div className="bg-surface-container/50 border border-white/5 rounded-lg flex flex-col items-center justify-center relative overflow-hidden group">
          <span className="font-mono text-[10px] font-bold tracking-widest text-gray-500 mb-1 uppercase">Bot-R</span>
          <span className="font-mono text-3xl font-medium text-white">{Math.round(ldr.br)}</span>
        </div>
      </div>
    </div>
  );
}