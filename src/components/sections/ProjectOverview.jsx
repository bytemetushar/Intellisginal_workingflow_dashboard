// src/components/sections/ProjectOverview.jsx
import { Zap, Brain, Network } from "lucide-react";
import AnimatedCard from "../common/AnimatedCard";

const ProjectOverview = () => {
  return (
    <div className="space-y-8">
      <h2 className="text-4xl font-bold text-white mb-6">Project Overview</h2>
      
      <AnimatedCard className="p-8 bg-gradient-to-br from-emerald-500/20 to-teal-500/20" delay={0.1}>
        <div className="flex items-center gap-4 mb-6">
          <div className="p-4 bg-emerald-500/20 rounded-2xl">
            <Zap className="w-8 h-8 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white">IntelliSignal System</h3>
            <p className="text-emerald-300">Next-Generation Traffic Management</p>
          </div>
        </div>
        <p className="text-gray-300 text-lg leading-relaxed">
          IntelliSignal revolutionizes urban traffic management by dynamically optimizing traffic light timing 
          using advanced AI algorithms. Our system combines Reinforcement Learning with Markov Models to 
          create intelligent, adaptive traffic control that reduces congestion and improves traffic flow.
        </p>
      </AnimatedCard>

      <div className="grid md:grid-cols-2 gap-6">
        <AnimatedCard className="p-6 bg-gradient-to-br from-cyan-500/20 to-blue-500/20" delay={0.2}>
          <div className="flex items-center gap-3 mb-4">
            <Brain className="w-7 h-7 text-cyan-400" />
            <h3 className="text-xl font-bold text-white">AI-Powered Intelligence</h3>
          </div>
          <p className="text-gray-300">
            Advanced Reinforcement Learning algorithms continuously learn from traffic patterns 
            to make optimal timing decisions in real-time.
          </p>
        </AnimatedCard>

        <AnimatedCard className="p-6 bg-gradient-to-br from-purple-500/20 to-indigo-500/20" delay={0.3}>
          <div className="flex items-center gap-3 mb-4">
            <Network className="w-7 h-7 text-purple-400" />
            <h3 className="text-xl font-bold text-white">Predictive Modeling</h3>
          </div>
          <p className="text-gray-300">
            Markov Models provide robust fallback mechanisms and predictive capabilities 
            for stable traffic light operation.
          </p>
        </AnimatedCard>
      </div>

      <AnimatedCard className="p-6 bg-gradient-to-r from-teal-500/20 to-emerald-500/20" delay={0.4}>
        <h3 className="text-xl font-bold text-white mb-4">Key Benefits</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="flex items-center gap-3 text-gray-300">
            <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
            <span>Reduced traffic congestion by up to 40%</span>
          </div>
          <div className="flex items-center gap-3 text-gray-300">
            <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
            <span>Lower vehicle emissions and fuel consumption</span>
          </div>
          <div className="flex items-center gap-3 text-gray-300">
            <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
            <span>Improved pedestrian safety and crossing times</span>
          </div>
          <div className="flex items-center gap-3 text-gray-300">
            <div className="w-2 h-2 bg-indigo-400 rounded-full"></div>
            <span>Real-time adaptation to traffic conditions</span>
          </div>
        </div>
      </AnimatedCard>
    </div>
  );
};

export default ProjectOverview;