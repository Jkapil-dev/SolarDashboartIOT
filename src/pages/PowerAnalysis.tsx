import React, { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from "recharts";
import { motion, AnimatePresence } from "framer-motion";
import { useTelemetry } from "../hooks/useTelemetry";

const generateData = (points: number, multiplier: number) => {
  return Array.from({ length: points }).map((_, i) => ({
    time: `${String(Math.floor(i / 2) + 6).padStart(2, '0')}:${i % 2 === 0 ? '00' : '30'}`,
    power: Math.floor(Math.random() * 200 + 400 * multiplier * Math.sin(Math.PI * (i / points))),
    predicted: Math.floor(Math.random() * 50 + 450 * multiplier * Math.sin(Math.PI * (i / points))),
    voltage: 48 + Math.random() * 2,
    current: 10 + Math.random() * 5 * multiplier,
  }));
};

const dataMap = {
  today: generateData(24, 1),
  week: generateData(7, 0.8).map((d, i) => ({ ...d, time: `Day ${i + 1}` })),
  month: generateData(30, 0.9).map((d, i) => ({ ...d, time: `${i + 1}` })),
};

export default function PowerAnalysis() {
  const { realPower, dailyYield, busVoltage, amperage } = useTelemetry();
  const [activeTab, setActiveTab] = useState<"today" | "week" | "month">("today");
  
  const data = dataMap[activeTab];

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-wide">Power Analytics</h2>
          <p className="text-sm text-gray-400 font-mono mt-1 uppercase tracking-widest">Yield & Performance Metrics</p>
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

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Real-time Power" value={`${realPower} W`} sub="+2.4% vs expected" trend="up" color="primary" />
        <KPICard title="Accumulated Yield" value={`${dailyYield} kWh`} sub={`Target: 5.0 kWh`} trend="neutral" color="tertiary" />
        <KPICard title="Avg Bus Voltage" value={`${busVoltage} V`} sub="Optimal range" trend="neutral" color="secondary" />
        <KPICard title="Peak Amperage" value={`${(amperage * 1.1).toFixed(1)} A`} sub="At 13:45 today" trend="down" color="error" />
      </div>

      {/* Main Chart */}
      <div className="glass-panel rounded-xl p-6 flex-1 min-h-[400px]">
        <h4 className="font-mono text-xs font-semibold tracking-[0.1em] text-white mb-6 uppercase">
          Power Output Curve ({activeTab})
        </h4>
        <div className="w-full h-[calc(100%-40px)]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorPower" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ff8c00" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#ff8c00" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ffffff" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#ffffff" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff" vertical={false} strokeOpacity={0.05} />
              <XAxis dataKey="time" stroke="#666" tick={{fill: '#888', fontSize: 12, fontFamily: 'monospace'}} axisLine={false} tickLine={false} />
              <YAxis stroke="#666" tick={{fill: '#888', fontSize: 12, fontFamily: 'monospace'}} axisLine={false} tickLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#191f2f', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontFamily: 'monospace' }} 
                itemStyle={{ color: '#fff' }}
              />
              <Legend wrapperStyle={{ paddingTop: '20px', fontFamily: 'monospace', fontSize: '12px' }} />
              <Area type="monotone" name="Actual (W)" dataKey="power" stroke="#ff8c00" strokeWidth={3} fillOpacity={1} fill="url(#colorPower)" />
              <Area type="monotone" name="Predicted (W)" dataKey="predicted" stroke="rgba(255,255,255,0.3)" strokeWidth={2} strokeDasharray="5 5" fillOpacity={1} fill="url(#colorPredicted)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function KPICard({ title, value, sub, trend, color }: any) {
  const colors = {
    primary: "text-primary border-primary",
    secondary: "text-secondary border-secondary",
    tertiary: "text-tertiary border-tertiary",
    error: "text-error border-error"
  };
  
  return (
    <div className={`glass-panel p-5 rounded-xl border-l-2 ${colors[color as keyof typeof colors]} flex flex-col gap-2`}>
      <span className="font-mono text-[10px] uppercase tracking-widest text-gray-500">{title}</span>
      <span className="text-3xl font-mono text-white font-medium">{value}</span>
      <span className="text-xs text-gray-400 font-sans mt-auto">{sub}</span>
    </div>
  );
}
