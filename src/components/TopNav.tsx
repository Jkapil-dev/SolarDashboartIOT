import React from "react";
import { Bell, Settings, HelpCircle, Menu } from "lucide-react";

export default function TopNav({ toggleSidebar }: { toggleSidebar: () => void }) {
  return (
    <header className="fixed top-0 w-full z-50 flex items-center px-6 h-16 bg-surface-container/60 backdrop-blur-xl border-b border-white/10 glow-orange">
      <button className="lg:hidden text-gray-400 hover:text-white mr-4" onClick={toggleSidebar}>
        <Menu className="w-6 h-6" />
      </button>
      <div className="text-xl font-black tracking-tighter text-primary uppercase flex-1">
        HELIOS TRACKER
      </div>
      <nav className="hidden lg:flex gap-8 items-center font-sans tracking-tight text-sm font-semibold flex-1 justify-center">
        <a className="text-primary border-b-2 border-primary pb-1" href="#">LIVE VIEW</a>
        <a className="text-gray-400 hover:text-white transition-colors pb-1 border-b-2 border-transparent" href="#">SYSTEM HEALTH</a>
        <a className="text-gray-400 hover:text-white transition-colors pb-1 border-b-2 border-transparent" href="#">ALERTS</a>
      </nav>
      <div className="flex items-center gap-2 sm:gap-4 flex-1 justify-end">
        <button className="text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-300 p-2 rounded-full cursor-pointer active:scale-95">
          <Bell className="w-5 h-5" />
        </button>
        <button className="text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-300 p-2 rounded-full cursor-pointer active:scale-95 hidden sm:block">
          <Settings className="w-5 h-5" />
        </button>
        <button className="text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-300 p-2 rounded-full cursor-pointer active:scale-95 hidden sm:block">
          <HelpCircle className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
