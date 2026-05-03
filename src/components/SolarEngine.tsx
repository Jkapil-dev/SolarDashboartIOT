import React from "react";
import { motion } from "framer-motion";
import { useSolarData } from "../hooks/useSolarData";

export default function SolarEngine() {
  const { azimuth, elevation: altitude, status, connected } = useSolarData();

  return (
    <div className="glass-panel rounded-xl p-6 relative overflow-hidden h-full flex flex-col group">
      <div className="absolute top-6 left-6 z-20">
        <span className={`px-3 py-1.5 rounded text-[10px] font-bold tracking-widest uppercase mb-3 inline-block shadow-[0_0_10px_rgba(255,140,0,0.2)] ${
          connected ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
        }`}>
          {connected ? 'ACTIVE TRACKING' : 'DISCONNECTED'}
        </span>
        <h3 className="font-sans text-3xl font-semibold tracking-tight text-white drop-shadow-md">
          Solar Position Engine
        </h3>
      </div>
      
      {/* Background Visual */}
      <div className="absolute inset-0 flex items-center justify-center z-0">
        <div className="relative w-full h-full opacity-40 mix-blend-screen overflow-hidden">
          <motion.img 
            initial={{ scale: 1.05 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
            src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=2672&ixlib=rb-4.0.3" 
            alt="Solar array" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-base via-surface-dim/80 to-transparent"></div>
        </div>

        {/* Rotating Rings */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute w-[340px] h-[340px] rounded-full border border-secondary/20 shadow-[0_0_30px_rgba(0,229,255,0.1)_inset]"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-secondary rounded-full glow-blue"></div>
        </motion.div>
        
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute w-[260px] h-[260px] border border-dashed border-primary/20 rounded-full"
        ></motion.div>
      </div>

      {/* Gauges Overlay */}
      <div className="absolute flex justify-end bottom-6 right-6 z-20">
        <div className="flex gap-4 sm:gap-10 bg-surface-container-high/60 backdrop-blur-md p-4 rounded-xl border border-white/5 shadow-xl">
          {/* Azimuth Gauge */}
          <div className="text-center">
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90 drop-shadow-[0_0_8px_rgba(0,229,255,0.4)]">
                <circle cx="50%" cy="50%" r="35%" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-white/10" />
                <circle 
                  cx="50%" cy="50%" r="35%" 
                  stroke="currentColor" 
                  strokeWidth="4" 
                  fill="transparent" 
                  strokeDasharray="220" 
                  strokeDashoffset={220 - (azimuth / 360) * 220}
                  className="text-secondary transition-all duration-1000 ease-linear" 
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute font-mono text-xl sm:text-2xl font-medium text-secondary">
                {Math.round(azimuth)}°
              </span>
            </div>
            <span className="font-mono text-[9px] sm:text-[11px] font-semibold tracking-[0.15em] text-gray-400 mt-2 block uppercase">Azimuth</span>
          </div>

          {/* Altitude Gauge */}
          <div className="text-center">
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90 drop-shadow-[0_0_8px_rgba(255,140,0,0.4)]">
                <circle cx="50%" cy="50%" r="35%" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-white/10" />
                <circle 
                  cx="50%" cy="50%" r="35%" 
                  stroke="currentColor" 
                  strokeWidth="4" 
                  fill="transparent" 
                  strokeDasharray="220" 
                  strokeDashoffset={220 - (altitude / 90) * 220}
                  className="text-primary transition-all duration-1000 ease-linear" 
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute font-mono text-xl sm:text-2xl font-medium text-primary">
                {Math.round(altitude)}°
              </span>
            </div>
            <span className="font-mono text-[9px] sm:text-[11px] font-semibold tracking-[0.15em] text-gray-400 mt-2 block uppercase">Altitude</span>
          </div>
        </div>
      </div>
    </div>
  );
}