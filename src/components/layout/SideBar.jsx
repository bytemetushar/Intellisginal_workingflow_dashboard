// src/components/layout/SideBar.jsx
import { useRef, useEffect } from "react";
import { Eye, Network, Settings, Brain, Activity } from "lucide-react";
import SideBarItem from "../common/SideBarItem";

const SideBar = ({ active, setActive }) => {
  const sidebarRef = useRef(null);
  
  const items = [
    { label: "Project Overview", icon: Eye, color: "emerald" },
    { label: "Architecture", icon: Network, color: "cyan" },
    { label: "Configuration", icon: Settings, color: "teal" },
    { label: "RL & Markov Models", icon: Brain, color: "indigo" },
    { label: "System Analytics", icon: Activity, color: "purple" },
  ];

  useEffect(() => {
    if (typeof window !== 'undefined' && window.gsap && window.ScrollTrigger) {
      window.gsap.fromTo(sidebarRef.current.children,
        { x: -50, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, stagger: 0.1, delay: 0.3 }
      );
    }
  }, []);

  return (
    <div className="w-72 bg-gray-900 h-full p-6 space-y-4" ref={sidebarRef}>
      {items.map((item) => (
        <SideBarItem
          key={item.label}
          icon={item.icon}
          label={item.label}
          color={item.color}
          active={active === item.label}
          onClick={() => setActive(item.label)}
        />
      ))}
    </div>
  );
};

export default SideBar;