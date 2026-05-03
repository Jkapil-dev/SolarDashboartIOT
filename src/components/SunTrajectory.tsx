import React from "react";
import { motion } from "framer-motion";
import { useTelemetry } from "../hooks/useTelemetry";

export default function SunTrajectory() {
  const { azimuth, altitude } = useTelemetry();
  
  // Map simulated time of day from azimuth (approx tracking)
  // Let's say azimuth 90 = 0% (x=0), azimuth 270 = 100% (x=200)
  const mapAzimuthToX = (az: number) => {
    const minAz = 90;
    const maxAz = 270;
    const range = maxAz - minAz;
    let clampedAz = Math.max(minAz, Math.min(maxAz, az));
    return ((clampedAz - minAz) / range) * 180 + 10; // map to 10-190
  };

  const mapAltitudeToY = (alt: number) => {
    // 0 deg = y: 90, 90 deg = y: 0
    return 90 - (alt / 90) * 90;
  };

  return (
    <div className="glass-panel rounded-xl p-6 h-full overflow-hidden relative flex flex-col">
      <h4 className="font-mono text-xs font-semibold tracking-[0.1em] text-white mb-4 uppercase">Sun Trajectory</h4>
      
      <div className="mt-auto relative w-full flex-1 flex flex-col justify-end pb-4">
        <svg className="w-full absolute inset-0 h-full overflow-visible" viewBox="0 0 200 100" preserveAspectRatio="none">
          <path d="M 10 90 Q 100 0 190 90" fill="none" stroke="rgba(255,255,255,0.15)" strokeDasharray="4 4" strokeWidth="2"></path>
          
          {/* Current Sun Position */}
          <motion.circle 
            animate={{ cx: mapAzimuthToX(azimuth), cy: mapAltitudeToY(altitude) }}
            transition={{ duration: 1, ease: "linear" }}
            r="7" fill="#ff8c00" className="drop-shadow-[0_0_12px_rgba(255,140,0,1)]"
          />
          
          {/* Horizon Line */}
          <line x1="0" y1="90" x2="200" y2="90" stroke="white" strokeOpacity="0.2" strokeWidth="1"></line>
        </svg>
        
        <div className="flex justify-between w-full font-mono text-[10px] font-bold tracking-widest text-gray-500 uppercase mt-auto pt-6">
          <span>06:00 AM</span>
          <span>NOON</span>
          <span>07:30 PM</span>
        </div>
      </div>
    </div>
  );
}
