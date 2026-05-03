import React from "react";

export default function PowerGraph() {
  return (
    <div className="glass-panel rounded-xl p-6 h-full flex flex-col bg-surface-container-low/40">
      <div className="flex justify-between items-center mb-6">
        <h4 className="font-mono text-xs font-semibold tracking-[0.1em] text-white uppercase">Real-Time Current Profile</h4>
        <div className="flex gap-4 text-[10px] font-bold tracking-widest text-gray-500 uppercase">
          <span className="flex items-center gap-1.5"><i className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_5px_rgba(255,140,0,0.5)]"></i> Actual</span>
          <span className="flex items-center gap-1.5"><i className="w-2.5 h-2.5 rounded-full bg-white/20"></i> Predicted</span>
        </div>
      </div>
      
      <div className="flex-1 w-full relative min-h-[220px]">
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="chart-grad" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#ff8c00" stopOpacity="0.25"></stop>
              <stop offset="100%" stopColor="#ff8c00" stopOpacity="0"></stop>
            </linearGradient>
          </defs>
          
          {/* Grid lines */}
          <line x1="0" y1="0%" x2="100%" y2="0%" stroke="white" strokeOpacity="0.05" strokeDasharray="4"></line>
          <line x1="0" y1="25%" x2="100%" y2="25%" stroke="white" strokeOpacity="0.05" strokeDasharray="4"></line>
          <line x1="0" y1="50%" x2="100%" y2="50%" stroke="white" strokeOpacity="0.05" strokeDasharray="4"></line>
          <line x1="0" y1="75%" x2="100%" y2="75%" stroke="white" strokeOpacity="0.05" strokeDasharray="4"></line>
          <line x1="0" y1="100%" x2="100%" y2="100%" stroke="white" strokeOpacity="0.05" strokeDasharray="4"></line>

          {/* Line & Area */}
          <path d="M0 200 Q 100 180, 200 120 T 400 100 T 600 50 T 800 80 T 1000 60 L 1000 256 L 0 256 Z" fill="url(#chart-grad)"></path>
          <path d="M0 200 Q 100 180, 200 120 T 400 100 T 600 50 T 800 80 T 1000 60" fill="none" stroke="#ff8c00" strokeWidth="3" className="drop-shadow-[0_0_8px_rgba(255,140,0,0.6)]"></path>
          
          {/* Active indicator dot at end */}
          <circle cx="1000" cy="60" r="5" fill="#fff" className="drop-shadow-[0_0_10px_rgba(255,255,255,1)] animate-pulse" />
        </svg>
      </div>
    </div>
  );
}
