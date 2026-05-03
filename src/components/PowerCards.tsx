import React from "react";
import { Zap, Activity, Sun, BatteryCharging } from "lucide-react";
import { useSolarData } from "../hooks/useSolarData";

export default function PowerCards() {
  const { busVoltage, amperage, realPower, dailyYield, connected, error } = useSolarData();

  const isOffline = error || !connected;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      <MetricCard 
        title="Bus Voltage" 
        value={isOffline ? "No Data" : busVoltage.toFixed(1)} 
        unit={isOffline ? "" : "V"} 
        icon={Zap} 
        color="secondary" 
        path="M0 30 Q 10 10, 20 25 T 40 15 T 60 20 T 80 10 T 100 15" 
      />
      
      <MetricCard 
        title="Amperage" 
        value={isOffline ? "No Data" : amperage.toFixed(1)} 
        unit={isOffline ? "" : "A"} 
        icon={Activity} 
        color="primary" 
        path="M0 20 Q 10 30, 20 15 T 40 25 T 60 10 T 80 20 T 100 15" 
      />
      
      <MetricCard 
        title="Real Power" 
        value={isOffline ? "No Data" : Math.round(realPower).toString()} 
        unit={isOffline ? "" : "W"} 
        icon={Sun} 
        color="primary" 
        path="M0 35 L 20 20 L 40 25 L 60 10 L 80 15 L 100 5" 
      />
      
      <MetricCard 
        title="Daily Yield" 
        value={isOffline ? "No Data" : dailyYield.toFixed(2)} 
        unit={isOffline ? "" : "kWh"} 
        icon={BatteryCharging} 
        color="tertiary" 
        path="M0 30 Q 50 25, 100 5" 
      />
    </div>
  );
}

// Keep your existing MetricCard function below (no change needed)
function MetricCard({ title, value, unit, icon: Icon, color, path, opacity = "1" }: any) {
  const colorMap: Record<string, string> = {
    primary: "text-primary",
    secondary: "text-secondary",
    tertiary: "text-tertiary",
  };
  
  const bgMap: Record<string, string> = {
    primary: "bg-primary/10",
    secondary: "bg-secondary/10",
    tertiary: "bg-tertiary/10",
  };

  const textColor = colorMap[color] || "text-white";
  const bgColor = bgMap[color] || "bg-white/10";

  return (
    <div className="glass-panel rounded-xl p-5 flex flex-col justify-between relative overflow-hidden group hover:bg-surface-container/50 transition-colors">
      <div className="flex justify-between items-start mb-4 relative z-10">
        <div>
          <p className="font-mono text-[10px] font-bold tracking-[0.15em] text-gray-400 uppercase mb-1">{title}</p>
          <div className="flex items-baseline gap-1">
            <span className="font-mono text-2xl font-bold text-white tracking-tight">{value}</span>
            <span className="font-mono text-xs text-gray-500 font-bold">{unit}</span>
          </div>
        </div>
        <div className={`p-2 rounded-lg ${bgColor} ${textColor}`}>
          <Icon className="w-5 h-5" strokeWidth={2.5} />
        </div>
      </div>
      
      <div className="relative h-12 w-full mt-2">
        <svg viewBox="0 0 100 40" className="w-full h-full overflow-visible" preserveAspectRatio="none">
          <path 
            d={path} 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
            className={`${textColor} opacity-50 group-hover:opacity-100 transition-opacity`}
            style={{ opacity: Number(opacity) }}
          />
        </svg>
      </div>
    </div>
  );
}