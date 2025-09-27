// src/components/dashboard/IntelliSignalDashboard.jsx
import { useState, useEffect, useRef } from "react";

// Layout Components
import Header from "../layout/Header";
import SideBar from "../layout/SideBar";
import FloatingActions from "../layout/FloatingActions";

// Common Components
import ParticleBackground from "../common/ParticleBackground";
// Section Components
import ProjectOverview from "../sections/ProjectOverview";
import Architecture from "../sections/Architecture";
import Configuration from "../sections/configuration";
import RLMarkovModels from "../sections/RlMarkovModel";
import SystemAnalytics from "../sections/systemAnalytics";

const IntelliSignalDashboard = () => {
  const [active, setActive] = useState("Project Overview");
  const contentRef = useRef(null);

  // Load GSAP with ScrollTrigger
  useEffect(() => {
    if (typeof window !== 'undefined' && !window.gsap) {
      const gsapScript = document.createElement('script');
      gsapScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js';
      gsapScript.async = true;
      
      const scrollTriggerScript = document.createElement('script');
      scrollTriggerScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js';
      scrollTriggerScript.async = true;
      
      gsapScript.onload = () => {
        document.head.appendChild(scrollTriggerScript);
        scrollTriggerScript.onload = () => {
          if (window.gsap && window.ScrollTrigger) {
            window.gsap.registerPlugin(window.ScrollTrigger);
          }
        };
      };
      
      document.head.appendChild(gsapScript);
    }
  }, []);

  // Content transition animation when switching sections
  useEffect(() => {
    if (typeof window !== 'undefined' && window.gsap && contentRef.current) {
      window.gsap.fromTo(contentRef.current.children,
        { y: 30, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.1, ease: "power2.out" }
      );
    }
  }, [active]);

  const renderContent = () => {
    switch (active) {
      case "Project Overview":
        return <ProjectOverview />;
      case "Architecture":
        return <Architecture />;
      case "Configuration":
        return <Configuration />;
      case "RL & Markov Models":
        return <RLMarkovModels />;
      case "System Analytics":
        return <SystemAnalytics />;
      default:
        return <ProjectOverview />;
    }
  };

  return (
    <div className="min-h-screen w-screen bg-gray-950 text-white relative overflow-hidden">
      <ParticleBackground />
      <div className="flex h-screen flex-col relative z-10">
        <Header />
        <main className="flex flex-1 overflow-hidden">
          <SideBar active={active} setActive={setActive} />
          <div className="flex-1 p-8 overflow-y-auto" ref={contentRef}>
            <div className=" mx-auto">
              {renderContent()}
            </div>
          </div>
        </main>
      </div>
      {/* <FloatingActions /> */}
    </div>
  );
};

export default IntelliSignalDashboard;