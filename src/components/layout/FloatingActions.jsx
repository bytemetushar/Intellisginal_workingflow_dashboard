// src/components/layout/FloatingActions.jsx
import { Activity, Settings } from "lucide-react";

const FloatingActions = () => {
  return (
    <>
      {/* Floating Action Elements */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-20">
        <button className="w-12 h-12 bg-emerald-500/20 backdrop-blur-sm border border-emerald-500/30 rounded-full flex items-center justify-center hover:bg-emerald-500/30 hover:scale-110 transition-all duration-300 group">
          <Activity className="w-6 h-6 text-emerald-400 group-hover:rotate-180 transition-transform duration-300" />
        </button>
        <button className="w-12 h-12 bg-cyan-500/20 backdrop-blur-sm border border-cyan-500/30 rounded-full flex items-center justify-center hover:bg-cyan-500/30 hover:scale-110 transition-all duration-300 group">
          <Settings className="w-6 h-6 text-cyan-400 group-hover:rotate-90 transition-transform duration-300" />
        </button>
      </div>
      
      {/* Status Bar */}
      <div className="fixed bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-cyan-500 to-teal-500 opacity-50">
        <div className="h-full bg-white/30 animate-pulse"></div>
      </div>
    </>
  );
};

export default FloatingActions;