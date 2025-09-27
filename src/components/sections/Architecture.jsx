// src/components/sections/Architecture.jsx
import { Cpu, Brain, Network, Activity } from "lucide-react";
import AnimatedCard from "../common/AnimatedCard";

const Architecture = () => {
  return (
    <div className="space-y-8">
      <h2 className="text-4xl font-bold text-white mb-6">System Architecture</h2>
      
      <AnimatedCard className="p-8 bg-gradient-to-br from-indigo-500/20 to-purple-500/20" delay={0.1}>
        <div className="flex items-center gap-4 mb-6">
          <Cpu className="w-8 h-8 text-indigo-400" />
          <h3 className="text-2xl font-bold text-white">Dual-Model Architecture</h3>
        </div>
        <p className="text-gray-300 mb-6">
          IntelliSignal employs a sophisticated dual-model approach combining the adaptability 
          of Reinforcement Learning with the reliability of Markov Models.
        </p>
      </AnimatedCard>

      <div className="grid lg:grid-cols-2 gap-8">
        <AnimatedCard className="p-6 bg-gradient-to-br from-emerald-500/20 to-teal-500/20" delay={0.2}>
          <div className="flex items-center gap-3 mb-4">
            <Brain className="w-7 h-7 text-emerald-400" />
            <h3 className="text-xl font-bold text-white">Reinforcement Learning Model</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">Learning Rate</span>
              <span className="text-emerald-400 font-mono">0.01</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">Discount Factor</span>
              <span className="text-emerald-400 font-mono">0.95</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">Exploration Rate</span>
              <span className="text-emerald-400 font-mono">0.1</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">State Space</span>
              <span className="text-emerald-400 font-mono">4 dimensions</span>
            </div>
          </div>
        </AnimatedCard>

        <AnimatedCard className="p-6 bg-gradient-to-br from-purple-500/20 to-indigo-500/20" delay={0.3}>
          <div className="flex items-center gap-3 mb-4">
            <Network className="w-7 h-7 text-purple-400" />
            <h3 className="text-xl font-bold text-white">Markov Fallback Model</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">Variance Threshold</span>
              <span className="text-purple-400 font-mono">0.15</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">Stability Steps</span>
              <span className="text-purple-400 font-mono">10</span>
            </div>
            <div className="p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300 block mb-2">Transition Matrix</span>
              <div className="grid grid-cols-3 gap-2 text-xs">
                {[[0.6, 0.3, 0.1], [0.2, 0.5, 0.3], [0.1, 0.4, 0.5]].map((row, i) => 
                  row.map((val, j) => (
                    <span key={`${i}-${j}`} className="text-purple-400 font-mono bg-black/30 p-1 rounded text-center">
                      {val}
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>
        </AnimatedCard>
      </div>

      <AnimatedCard className="p-6 bg-gradient-to-r from-cyan-500/20 to-teal-500/20" delay={0.4}>
        <div className="flex items-center gap-3 mb-4">
          <Activity className="w-7 h-7 text-cyan-400" />
          <h3 className="text-xl font-bold text-white">System Flow</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-black/20 rounded-lg">
            <div className="w-12 h-12 bg-cyan-500/30 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-cyan-400 font-bold">1</span>
            </div>
            <p className="text-gray-300 text-sm">Traffic Detection</p>
          </div>
          <div className="text-center p-4 bg-black/20 rounded-lg">
            <div className="w-12 h-12 bg-emerald-500/30 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-emerald-400 font-bold">2</span>
            </div>
            <p className="text-gray-300 text-sm">RL Decision Making</p>
          </div>
          <div className="text-center p-4 bg-black/20 rounded-lg">
            <div className="w-12 h-12 bg-purple-500/30 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-purple-400 font-bold">3</span>
            </div>
            <p className="text-gray-300 text-sm">Markov Validation</p>
          </div>
          <div className="text-center p-4 bg-black/20 rounded-lg">
            <div className="w-12 h-12 bg-teal-500/30 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-teal-400 font-bold">4</span>
            </div>
            <p className="text-gray-300 text-sm">Signal Control</p>
          </div>
        </div>
      </AnimatedCard>
    </div>
  );
};

export default Architecture;