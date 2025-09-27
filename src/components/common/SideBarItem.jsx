// src/components/common/SideBarItem.jsx
import { useRef } from "react";

const SideBarItem = ({ icon: Icon, label, active, onClick, color = "emerald" }) => {
  const itemRef = useRef(null);
  
  const colorClasses = {
    emerald: active ? "bg-emerald-500 text-white shadow-emerald-500/50 shadow-lg" : "text-gray-300 hover:bg-emerald-500/20 hover:text-emerald-400 hover:shadow-md hover:shadow-emerald-500/20",
    cyan: active ? "bg-cyan-500 text-white shadow-cyan-500/50 shadow-lg" : "text-gray-300 hover:bg-cyan-500/20 hover:text-cyan-400 hover:shadow-md hover:shadow-cyan-500/20",
    teal: active ? "bg-teal-500 text-white shadow-teal-500/50 shadow-lg" : "text-gray-300 hover:bg-teal-500/20 hover:text-teal-400 hover:shadow-md hover:shadow-teal-500/20",
    indigo: active ? "bg-indigo-500 text-white shadow-indigo-500/50 shadow-lg" : "text-gray-300 hover:bg-indigo-500/20 hover:text-indigo-400 hover:shadow-md hover:shadow-indigo-500/20",
    purple: active ? "bg-purple-500 text-white shadow-purple-500/50 shadow-lg" : "text-gray-300 hover:bg-purple-500/20 hover:text-purple-400 hover:shadow-md hover:shadow-purple-500/20"
  };

  return (
    <button
      ref={itemRef}
      onClick={onClick}
      className={`flex items-center w-full p-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:translate-x-2 group relative overflow-hidden ${colorClasses[color]}`}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
      <Icon className="w-6 h-6 mr-3 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 relative z-10" />
      <span className="font-medium relative z-10">{label}</span>
      <div className={`absolute right-3 w-2 h-2 rounded-full transition-all duration-300 ${active ? 'opacity-100 scale-100' : 'opacity-0 scale-75'} ${active ? 'bg-white' : 'bg-current'}`}></div>
    </button>
  );
};

export default SideBarItem;