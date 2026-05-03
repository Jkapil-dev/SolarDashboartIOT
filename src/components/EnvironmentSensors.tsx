import React from "react";
import { motion } from "framer-motion";   // or "motion" if using new package
import { useSolarData } from "../hooks/useSolarData";

export default function EnvironmentSensors() {
  const { surfaceTemp, humidity, connected, error } = useSolarData();
  const isOffline = error || !connected;

  return (
    <div className="glass-panel rounded-xl p-6 flex flex-col justify-between h-full">
      <h4 className="font-mono text-xs font-semibold tracking-[0.1em] text-white mb-6 uppercase">Environmental Sensors</h4>
      
      <div className="grid grid-cols-1 gap-5 flex-1">
        {/* Surface Temp */}
        <div className="flex items-center gap-6 glass-panel p-4 rounded-xl bg-surface-container/50 border-white/5 hover:bg-surface-container transition-colors">
          <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
            <svg className="w-full h-full transform -rotate-90 drop-shadow-[0_0_8px_rgba(255,180,171,0.2)]">
              <circle cx="40" cy="40" r="34" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-white/5" />
              <motion.circle 
                initial={{ strokeDashoffset: 213.6 }}
                animate={{ strokeDashoffset: isOffline ? 213.6 : 213.6 - (surfaceTemp / 100) * 213.6 }}
                transition={{ duration: 1, ease: "easeOut" }}
                cx="40" cy="40" r="34" stroke="currentColor" strokeWidth="4" 
                fill="transparent" 
                strokeDasharray="213.6" 
                className="text-error" 
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute font-mono text-lg font-bold text-white">{isOffline ? "--" : `${Math.round(surfaceTemp)}°`}</span>
          </div>
          <div>
            <p className="font-mono text-[10px] font-bold tracking-[0.15em] text-gray-400 mb-1 uppercase">Surface Temp</p>
            <p className="text-sm font-medium text-white/70 tracking-tight leading-snug">Within operating<br/>range</p>
          </div>
        </div>

        {/* Humidity */}
        <div className="flex items-center gap-6 glass-panel p-4 rounded-xl bg-surface-container/50 border-white/5 hover:bg-surface-container transition-colors">
          <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
            <svg className="w-full h-full transform -rotate-90 drop-shadow-[0_0_8px_rgba(0,229,255,0.2)]">
              <circle cx="40" cy="40" r="34" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-white/5" />
              <motion.circle 
                initial={{ strokeDashoffset: 213.6 }}
                animate={{ strokeDashoffset: isOffline ? 213.6 : 213.6 - (humidity / 100) * 213.6 }}
                transition={{ duration: 1, ease: "easeOut" }}
                cx="40" cy="40" r="34" stroke="currentColor" strokeWidth="4" 
                fill="transparent" 
                strokeDasharray="213.6" 
                className="text-secondary" 
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute font-mono text-lg font-bold text-white">{isOffline ? "--" : `${Math.round(humidity)}%`}</span>
          </div>
          <div>
            <p className="font-mono text-[10px] font-bold tracking-[0.15em] text-gray-400 mb-1 uppercase">Humidity</p>
            <p className="text-sm font-medium text-white/70 tracking-tight leading-snug">Relative air<br/>moisture</p>
          </div>
        </div>
      </div>
    </div>
  );
}