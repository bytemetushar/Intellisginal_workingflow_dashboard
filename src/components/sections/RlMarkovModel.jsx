// src/components/sections/RLMarkovModels.jsx
import { Brain, Network, Zap, Cpu } from "lucide-react";
import AnimatedCard from "../common/AnimatedCard";
import a11 from "../../assets/11.jpg"
import a12 from "../../assets/12.jpg"
import a13 from "../../assets/13.jpg"
import a14 from "../../assets/14.jpg"
import a15 from "../../assets/15.jpg"
import a16 from "../../assets/16.jpg"

const RLMarkovModels = () => {
  return (
    <div className="space-y-8">
      <h2 className="text-4xl font-bold text-white mb-6">RL & Markov Models</h2>
      
      <AnimatedCard className="p-8 bg-gradient-to-br from-indigo-500/20 to-purple-500/20" delay={0.1}>
        <div className="flex items-center gap-4 mb-6">
          <Brain className="w-8 h-8 text-indigo-400" />
          <div>
            <h3 className="text-2xl font-bold text-white">Advanced AI Models</h3>
            <p className="text-indigo-300">Intelligent decision-making algorithms</p>
          </div>
        </div>
        <p className="text-gray-300 text-lg">
          Our system leverages cutting-edge Reinforcement Learning for adaptive traffic control, 
          backed by robust Markov Models for predictable and stable operation.
        </p>
      </AnimatedCard>

      <div className="grid lg:grid-cols-2 gap-8">
        <AnimatedCard className="p-6 bg-gradient-to-br from-emerald-500/20 to-teal-500/20" delay={0.2}>
          <div className="flex items-center gap-3 mb-6">
            <Zap className="w-7 h-7 text-emerald-400" />
            <h3 className="text-xl font-bold text-white">Reinforcement Learning Agent</h3>
          </div>
          
          <div className="space-y-4">
            <div className="p-4 bg-black/20 rounded-lg">
              <h4 className="text-emerald-400 font-semibold mb-2">State Representation</h4>
              <p className="text-gray-300 text-sm">4-dimensional state space capturing traffic density, 
              waiting time, queue length, and emergency vehicle presence</p>
            </div>
            
            <div className="p-4 bg-black/20 rounded-lg">
              <h4 className="text-emerald-400 font-semibold mb-2">Action Space</h4>
              <div className="grid grid-cols-3 gap-2 mt-2">
                <div className="text-center p-2 bg-emerald-500/20 rounded">
                  <div className="text-emerald-400 font-bold">1</div>
                  <div className="text-xs text-gray-400">Extend</div>
                </div>
                <div className="text-center p-2 bg-emerald-500/20 rounded">
                  <div className="text-emerald-400 font-bold">2</div>
                  <div className="text-xs text-gray-400">Maintain</div>
                </div>
                <div className="text-center p-2 bg-emerald-500/20 rounded">
                  <div className="text-emerald-400 font-bold">3</div>
                  <div className="text-xs text-gray-400">Switch</div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-black/20 rounded-lg">
              <h4 className="text-emerald-400 font-semibold mb-2">Reward Function</h4>
              <p className="text-gray-300 text-sm">Optimizes for reduced waiting time, improved throughput, 
              and balanced traffic flow across all approaches</p>
            </div>
          </div>
        </AnimatedCard>

        <AnimatedCard className="p-6 bg-gradient-to-br from-purple-500/20 to-indigo-500/20" delay={0.3}>
          <div className="flex items-center gap-3 mb-6">
            <Network className="w-7 h-7 text-purple-400" />
            <h3 className="text-xl font-bold text-white">Markov Chain Model</h3>
          </div>
          
          <div className="space-y-4">
            <div className="p-4 bg-black/20 rounded-lg">
              <h4 className="text-purple-400 font-semibold mb-3">Transition Probabilities</h4>
              <div className="grid grid-cols-4 gap-1 text-xs">
                <div className="text-center text-gray-400 p-1">State</div>
                <div className="text-center text-gray-400 p-1">1</div>
                <div className="text-center text-gray-400 p-1">2</div>
                <div className="text-center text-gray-400 p-1">3</div>
                
                <div className="text-purple-400 p-1">1</div>
                <div className="bg-purple-500/30 p-1 rounded text-center">0.6</div>
                <div className="bg-purple-500/20 p-1 rounded text-center">0.3</div>
                <div className="bg-purple-500/10 p-1 rounded text-center">0.1</div>
                
                <div className="text-purple-400 p-1">2</div>
                <div className="bg-purple-500/20 p-1 rounded text-center">0.2</div>
                <div className="bg-purple-500/30 p-1 rounded text-center">0.5</div>
                <div className="bg-purple-500/20 p-1 rounded text-center">0.3</div>
                
                <div className="text-purple-400 p-1">3</div>
                <div className="bg-purple-500/10 p-1 rounded text-center">0.1</div>
                <div className="bg-purple-500/20 p-1 rounded text-center">0.4</div>
                <div className="bg-purple-500/30 p-1 rounded text-center">0.5</div>
              </div>
            </div>

            <div className="p-4 bg-black/20 rounded-lg">
              <h4 className="text-purple-400 font-semibold mb-2">Fallback Mechanism</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300">Variance Threshold</span>
                  <span className="text-purple-400">15%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300">Stable Steps Required</span>
                  <span className="text-purple-400">10</span>
                </div>
              </div>
            </div>
          </div>
        </AnimatedCard>
      </div>

      <AnimatedCard className="p-6 bg-gradient-to-r from-indigo-500/20 to-purple-500/20" delay={0.4}>
        <div className="flex items-center gap-3 mb-4">
          <Cpu className="w-7 h-7 text-indigo-400" />
          <h3 className="text-xl font-bold text-white">Model Integration</h3>
        </div>
        <p className="text-gray-300 mb-4">
          The system seamlessly integrates both models to ensure optimal performance under all traffic conditions.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-3 bg-black/20 rounded-lg">
            <div className="text-emerald-400 text-lg font-bold">RL Active</div>
            <div className="text-gray-400 text-sm">Normal Operation</div>
          </div>
          <div className="text-center p-3 bg-black/20 rounded-lg">
            <div className="text-yellow-400 text-lg font-bold">Hybrid</div>
            <div className="text-gray-400 text-sm">Transition Phase</div>
          </div>
          <div className="text-center p-3 bg-black/20 rounded-lg">
            <div className="text-purple-400 text-lg font-bold">Markov</div>
            <div className="text-gray-400 text-sm">Fallback Mode</div>
          </div>
        </div>
      </AnimatedCard>

      {/* Interactive Traffic Analytics */}
      <AnimatedCard className="p-6 bg-gradient-to-br from-gray-800/50 to-gray-900/50" delay={0.5}>
        <div className="flex items-center gap-3 mb-6">
          <Zap className="w-7 h-7 text-cyan-400" />
          <h3 className="text-xl font-bold text-white">Traffic Analytics</h3>
        </div>
        <p className="text-gray-300 mb-6">
          Interactive visualization showing how different AI models handle various traffic scenarios. 
          Watch as the system adapts and learns from real-time conditions.
        </p>
        <div>
          <h4 className="text-xl font-bold text-white mb-2">Queue lane analysis</h4>
          <h3 className="font-bold text-white m-2">Hybrid Model (RL + Markov)</h3>
          <img src={a11} alt="" />
          <h3 className="font-bold text-white m-2">Markov Model</h3>
          <img src={a14} alt="" />
          <h3 className="font-bold text-white m-2">RL Model</h3>
          <img src={a15} alt="" />
        </div>
        <div>
          <h4 className="text-xl font-bold text-white m-3">Waiting analysis analysis</h4>
          <h3 className="font-bold text-white m-2">Hybrid Model (RL + Markov)</h3>
          <img src={a12} alt="" />
      <h3 className="font-bold text-white m-2">Markov Model</h3>
          <img src={a13} alt="" />
          <h3 className="font-bold text-white m-2">RL Model</h3>
          <img src={a16} alt="" />
        </div>
      </AnimatedCard>
    </div>
  );
};

export default RLMarkovModels;