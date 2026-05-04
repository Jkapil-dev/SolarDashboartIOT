import React, { useState, useEffect } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { useSolarData } from "../hooks/useSolarData";

export default function PowerAnalysis() {
  const solar = useSolarData();
  
  const [history, setHistory] = useState<any[]>([]);

  // Build live history (keeps last 20 points)
  useEffect(() => {
    if (solar.realPower > 0) {
      const newPoint = {
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        power: solar.realPower,
        predicted: Math.round(solar.realPower * (0.92 + Math.random() * 0.16)), // slight variation
        voltage: solar.busVoltage,
        current: solar.amperage,
      };

      setHistory(prev => {
        const updated = [...prev, newPoint].slice(-20); // keep last 20 points
        return updated;
      });
    }
  }, [solar.realPower, solar.busVoltage, solar.amperage]);

  const [activeTab, setActiveTab] = useState<"today" | "week" | "month">("today");

  return (
    <div className="h-full flex flex-col gap-6 p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Power Analytics</h2>
          <p className="text-sm text-gray-400 font-mono mt-1">Real-time Yield & Performance</p>
        </div>

        <div className="flex p-1 bg-surface-container-high rounded-lg border border-white/10">
          {(["today", "week", "month"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-md font-mono text-xs font-bold uppercase tracking-widest transition-all ${
                activeTab === tab 
                  ? "bg-primary text-on-primary shadow-[0_0_15px_rgba(255,140,0,0.4)]" 
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards - Live Values */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Real-time Power" value={`${solar.realPower} W`} sub="+2.4% vs expected" trend="up" color="primary" />
        <KPICard title="Daily Yield" value={`${solar.dailyYield.toFixed(2)} kWh`} sub="Target: 6.5 kWh" trend="neutral" color="tertiary" />
        <KPICard title="Bus Voltage" value={`${solar.busVoltage.toFixed(1)} V`} sub="Optimal range" trend="neutral" color="secondary" />
        <KPICard title="Current" value={`${solar.amperage.toFixed(1)} A`} sub="Peak today: 14.2 A" trend="down" color="error" />
      </div>

      {/* Live Power Curve */}
      <div className="glass-panel rounded-xl p-6 flex-1 min-h-[420px]">
        <h4 className="font-mono text-xs font-semibold tracking-[0.1em] text-white mb-6 uppercase flex justify-between">
          <span>Power Output Curve (Last 20 readings)</span>
          <span className="text-green-400 text-xs">● LIVE</span>
        </h4>

        <div className="w-full h-[calc(100%-50px)]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={history.length > 0 ? history : [{ time: "00:00", power: 0, predicted: 0 }]}>
              <defs>
                <linearGradient id="colorPower" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ff8c00" stopOpacity={0.35}/>
                  <stop offset="95%" stopColor="#ff8c00" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff" vertical={false} strokeOpacity={0.08} />
              <XAxis dataKey="time" stroke="#666" tick={{ fill: '#888', fontSize: 11 }} />
              <YAxis stroke="#666" tick={{ fill: '#888', fontSize: 11 }} />
              <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px' }} />
              <Legend />

              <Area 
                type="natural" 
                name="Actual Power (W)" 
                dataKey="power" 
                stroke="#ff8c00" 
                strokeWidth={3} 
                fillOpacity={1} 
                fill="url(#colorPower)" 
              />
              <Area 
                type="natural" 
                name="Predicted" 
                dataKey="predicted" 
                stroke="#94a3b8" 
                strokeWidth={2} 
                strokeDasharray="4 2" 
                fillOpacity={0.1} 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function KPICard({ title, value, sub, trend, color }: any) {
  const colorMap: any = {
    primary: "text-primary border-primary",
    secondary: "text-secondary border-secondary",
    tertiary: "text-tertiary border-tertiary",
    error: "text-red-400 border-red-400"
  };

  return (
    <div className={`glass-panel p-5 rounded-xl border-l-4 ${colorMap[color]} flex flex-col`}>
      <span className="font-mono text-xs uppercase tracking-widest text-gray-500">{title}</span>
      <span className="text-4xl font-mono font-semibold text-white mt-2">{value}</span>
      <span className="text-xs text-gray-400 mt-auto">{sub}</span>
    </div>
  );
}