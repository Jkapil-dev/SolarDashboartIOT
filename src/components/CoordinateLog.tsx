import React, { useEffect, useState } from "react";
import { Lock } from "lucide-react";

export default function CoordinateLog() {
  const [uptimeStr, setUptimeStr] = useState("14d 06h 22m");

  useEffect(() => {
    // Just a fun little effect to make the uptime tick occasionally
    const interval = setInterval(() => {
      const now = new Date();
      setUptimeStr(`14d 06h ${now.getMinutes()}m`);
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-panel rounded-xl p-6 h-full flex flex-col">
      <h4 className="font-mono text-xs font-semibold tracking-[0.1em] text-white mb-6 uppercase">Coordinate Log</h4>
      
      <div className="space-y-4 font-mono text-xs flex-1 flex flex-col justify-center">
        <div className="flex justify-between items-center group">
          <span className="text-gray-400 font-semibold tracking-wider uppercase group-hover:text-gray-300 transition-colors">Latitude</span>
          <span className="text-white font-medium">32.7767&deg; N</span>
        </div>
        
        <div className="flex justify-between items-center group">
          <span className="text-gray-400 font-semibold tracking-wider uppercase group-hover:text-gray-300 transition-colors">Longitude</span>
          <span className="text-white font-medium">96.7970&deg; W</span>
        </div>
        
        <div className="flex justify-between items-center group">
          <span className="text-gray-400 font-semibold tracking-wider uppercase group-hover:text-gray-300 transition-colors">Uptime</span>
          <span className="text-tertiary font-medium">{uptimeStr}</span>
        </div>
        
        <div className="flex justify-between items-center pt-5 mt-2 border-t border-white/5 group">
          <span className="text-gray-400 font-semibold tracking-wider uppercase group-hover:text-gray-300 transition-colors">Firmware</span>
          <span className="text-white font-medium">v2.4.0-PRO</span>
        </div>
        
        <div className="flex justify-between items-center group">
          <span className="text-gray-400 font-semibold tracking-wider uppercase group-hover:text-gray-300 transition-colors">Encryption</span>
          <span className="flex items-center gap-1.5 text-secondary font-medium">
            AES-256 <Lock className="w-3 h-3 fill-secondary" />
          </span>
        </div>
      </div>
    </div>
  );
}
