import React from "react";
import { motion } from "framer-motion";

export default function PlaceholderPage({ title, subtitle, icon: Icon }: { title: string; subtitle: string; icon: any }) {
  return (
    <div className="h-full flex flex-col items-center justify-center min-h-[60vh] text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
        className="w-24 h-24 rounded-2xl bg-surface-container/50 border border-white/10 flex items-center justify-center mb-6 shadow-2xl relative overflow-hidden group"
      >
        <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        <Icon className="w-10 h-10 text-gray-400 group-hover:text-primary transition-colors" />
      </motion.div>
      <h1 className="text-3xl font-sans font-bold text-white mb-2">{title}</h1>
      <p className="text-gray-400 font-mono text-sm tracking-widest uppercase">{subtitle}</p>
      
      <div className="mt-12 w-full max-w-2xl glass-panel p-6 rounded-xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <p className="text-gray-500 text-sm">
          This module is currently running diagnostics and collecting baseline data.
          Full interface will be initialized in the next deployment cycle.
        </p>
      </div>
    </div>
  );
}
