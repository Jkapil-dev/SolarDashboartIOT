import React, { useState } from "react";
import { LayoutDashboard, Cuboid, LineChart, Grid3X3, Radio, Terminal, Menu, X, Activity, AlertTriangle } from "lucide-react";
import { Routes, Route, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Dashboard from "./components/Dashboard";
import TopNav from "./components/TopNav";
import Footer from "./components/Footer";

// Pages
import ThreeDView from "./pages/ThreeDView";
import PowerAnalysis from "./pages/PowerAnalysis";
import LDRGridPage from "./pages/LDRGridPage";
import PlaceholderPage from "./pages/PlaceholderPage";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="min-h-screen bg-bg-base text-on-surface font-sans selection:bg-primary/30 flex overflow-hidden lg:overflow-visible">
      <TopNav toggleSidebar={toggleSidebar} />
      
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-30 lg:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Side Navigation */}
      <aside className={`fixed left-0 top-0 pt-20 flex flex-col z-40 h-screen w-64 border-r border-white/10 rounded-r-lg bg-surface-container/60 backdrop-blur-2xl shadow-2xl transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="px-6 mb-8 flex justify-between items-center lg:block">
          <div>
            <h2 className="text-lg font-bold text-white tracking-wide">HELIOS PRO</h2>
            <p className="text-[10px] text-gray-500 uppercase font-mono tracking-[0.2em] mt-1">Station ID: 08-TX</p>
          </div>
          <button className="lg:hidden text-gray-400 hover:text-white" onClick={toggleSidebar}>
            <X className="w-6 h-6" />
          </button>
        </div>
        <nav className="flex flex-col font-mono text-xs font-medium uppercase tracking-widest gap-1 overflow-y-auto pb-20">
          <NavItem to="/" icon={LayoutDashboard} label="Dashboard" onClick={() => setSidebarOpen(false)} />
          <NavItem to="/3d-view" icon={Cuboid} label="3D View" onClick={() => setSidebarOpen(false)} />
          <NavItem to="/power-analysis" icon={LineChart} label="Power Analysis" onClick={() => setSidebarOpen(false)} />
          {/* <NavItem to="/ldr-grid" icon={Grid3X3} label="LDR Grid" onClick={() => setSidebarOpen(false)} /> */}
          <NavItem to="/sensors" icon={Radio} label="Sensors" onClick={() => setSidebarOpen(false)} />
          <NavItem to="/logs" icon={Terminal} label="System Logs" onClick={() => setSidebarOpen(false)} />
          
          <div className="mt-8 mb-2 px-6 text-[10px] text-gray-600 font-bold border-t border-white/5 pt-6">DIAGNOSTICS</div>
          <NavItem to="/health" icon={Activity} label="System Health" onClick={() => setSidebarOpen(false)} />
          <NavItem to="/alerts" icon={AlertTriangle} label="Alerts" onClick={() => setSidebarOpen(false)} />
        </nav>
      </aside>

      <main className="lg:ml-64 pt-20 p-4 sm:p-8 min-h-screen pb-20 w-full overflow-y-auto overflow-x-hidden">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={
              <PageWrapper>
                <Dashboard />
              </PageWrapper>
            } />
            <Route path="/3d-view" element={
              <PageWrapper>
                <ThreeDView />
              </PageWrapper>
            } />
            <Route path="/power-analysis" element={
              <PageWrapper>
                <PowerAnalysis />
              </PageWrapper>
            } />
            <Route path="/ldr-grid" element={
              <PageWrapper>
                <LDRGridPage />
              </PageWrapper>
            } />
            <Route path="/sensors" element={
              <PageWrapper>
                <PlaceholderPage title="Sensors Platform" subtitle="Telemetric Data Collection" icon={Radio} />
              </PageWrapper>
            } />
            <Route path="/logs" element={
              <PageWrapper>
                <PlaceholderPage title="System Logs" subtitle="Event & Error Tracking" icon={Terminal} />
              </PageWrapper>
            } />
            <Route path="/health" element={
              <PageWrapper>
                <PlaceholderPage title="System Health" subtitle="Hardware & Software Diagnostics" icon={Activity} />
              </PageWrapper>
            } />
            <Route path="/alerts" element={
              <PageWrapper>
                <PlaceholderPage title="Alerts & Faults" subtitle="Critical Event Notifications" icon={AlertTriangle} />
              </PageWrapper>
            } />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="h-full"
    >
      {children}
    </motion.div>
  );
}

function NavItem({ to, icon: Icon, label, onClick }: { to: string; icon: any; label: string; onClick?: () => void }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) => `flex items-center gap-3 px-6 py-3 transition-all duration-300 group
        ${isActive 
          ? "bg-primary/10 text-primary border-r-2 border-primary" 
          : "text-gray-500 hover:text-secondary hover:bg-secondary/5 border-r-2 border-transparent"
        }
      `}
    >
      {({ isActive }) => (
        <>
          <Icon className={`w-5 h-5 transition-transform duration-300 ${isActive ? "" : "group-hover:translate-x-1"}`} strokeWidth={isActive ? 2.5 : 2} />
          <span>{label}</span>
        </>
      )}
    </NavLink>
  );
}
