import React from "react";
import { motion } from "framer-motion";
import { useTelemetry } from "../hooks/useTelemetry";

export default function LDRGridPage() {
  const { ldr } = useTelemetry();
  
  const maxValue = 1024; // 10-bit ADC max

  return (
    <div className="h-full flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold text-white tracking-wide">Light Dependent Resistor Grid</h2>
        <p className="text-sm text-gray-400 font-mono mt-1 uppercase tracking-widest">Multi-directional irradiance sensors</p>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
        <LDRPanel label="Top Left (North-West)" value={ldr.tl} max={maxValue} position="tl" />
        <LDRPanel label="Top Right (North-East)" value={ldr.tr} max={maxValue} position="tr" />
        <LDRPanel label="Bottom Left (South-West)" value={ldr.bl} max={maxValue} position="bl" />
        <LDRPanel label="Bottom Right (South-East)" value={ldr.br} max={maxValue} position="br" />
      </div>

      {/* Analysis Panel */}
      <div className="glass-panel p-6 rounded-xl flex items-center justify-between">
        <div>
          <h4 className="font-mono text-xs font-semibold tracking-[0.1em] text-gray-400 uppercase">Computed Offset</h4>
          <p className="text-2xl font-mono text-white mt-1">Az: +0.4&deg; <span className="text-gray-500 mx-2">|</span> Alt: -1.2&deg;</p>
        </div>
        <div className="text-right">
          <span className="inline-block px-3 py-1 bg-tertiary/20 text-tertiary border border-tertiary/20 rounded font-mono text-xs uppercase font-bold tracking-widest">Tracking Optimal</span>
        </div>
      </div>
    </div>
  );
}

function LDRPanel({ label, value, max, position }: { label: string; value: number; max: number; position: string }) {
  const percentage = (value / max) * 100;
  
  // Decide base color based on intensity
  const getColor = () => {
    if (percentage > 85) return { bg: "bg-primary", border: "border-primary", text: "text-primary", glow: "shadow-[0_0_15px_rgba(255,140,0,0.4)]" };
    if (percentage > 50) return { bg: "bg-white", border: "border-white/50", text: "text-white", glow: "shadow-[0_0_10px_rgba(255,255,255,0.2)]" };
    return { bg: "bg-gray-500", border: "border-gray-700", text: "text-gray-400", glow: "" };
  };

  const style = getColor();

  return (
    <div className={`glass-panel p-8 rounded-xl flex flex-col relative overflow-hidden group hover:border-white/20 transition-colors`}>
      <div className="flex justify-between items-start mb-8 z-10 w-full">
        <span className="font-mono text-xs font-bold tracking-widest text-gray-500 uppercase">{label}</span>
        <span className={`font-mono text-4xl font-medium ${style.text}`}>{Math.round(value)}</span>
      </div>

      {/* Visual Level Indicator */}
      <div className="mt-auto relative w-full h-8 bg-surface-container-high rounded-full overflow-hidden border border-white/5 z-10">
        <motion.div 
          className={`h-full ${style.bg} ${style.glow} rounded-full`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ type: "spring", stiffness: 50, damping: 15 }}
        />
        
        {/* Notches */}
        <div className="absolute inset-0 flex justify-between px-[10%]">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="h-full w-px bg-white/10 mix-blend-overlay" />
          ))}
        </div>
      </div>

      {/* Background Graphic */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        {position.includes("t") ? (
          <div className="absolute top-0 w-full h-1/2 bg-gradient-to-b from-white to-transparent" />
        ) : null}
        {position.includes("b") ? (
          <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-white to-transparent" />
        ) : null}
        {position.includes("l") ? (
          <div className="absolute left-0 w-1/2 h-full bg-gradient-to-r from-white to-transparent" />
        ) : null}
        {position.includes("r") ? (
          <div className="absolute right-0 w-1/2 h-full bg-gradient-to-l from-white to-transparent" />
        ) : null}
      </div>
    </div>
  );
}
