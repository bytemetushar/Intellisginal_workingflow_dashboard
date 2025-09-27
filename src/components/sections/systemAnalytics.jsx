// src/components/sections/SystemAnalytics.jsx
import { Activity, Clock, Zap, Network } from "lucide-react";
import AnimatedCard from "../common/AnimatedCard";
import { PERFORMANCE_METRICS, EMERGENCY_SETTINGS } from "../../utils/constants";

const SystemAnalytics = () => {
  return (
    <div className="space-y-10 w-full">
      <h2 className="text-4xl font-bold text-white mb-6">System Analytics</h2>
      
      <AnimatedCard className="p-8 bg-gradient-to-br from-purple-500/20 to-indigo-500/20" delay={0.1}>
        <div className="flex items-center gap-4 mb-6">
          <Activity className="w-8 h-8 text-purple-400" />
          <div>
            <h3 className="text-2xl font-bold text-white">Real-time Performance Metrics</h3>
            <p className="text-purple-300">Comprehensive system monitoring and analytics</p>
          </div>
        </div>
      </AnimatedCard>

      <div className="grid lg:grid-cols-3 gap-6">
        <AnimatedCard className="p-6 bg-gradient-to-br from-emerald-500/20 to-teal-500/20" delay={0.2}>
          <div className="flex items-center gap-3 mb-4">
            <Clock className="w-7 h-7 text-emerald-400" />
            <h3 className="text-xl font-bold text-white">Traffic Efficiency</h3>
          </div>
          <div className="space-y-3">
            <div className="p-3 bg-black/20 rounded-lg text-center">
              <div className="text-3xl font-bold text-emerald-400">{PERFORMANCE_METRICS.congestionReduction}%</div>
              <div className="text-gray-400 text-sm">Congestion Reduction</div>
            </div>
            <div className="p-3 bg-black/20 rounded-lg text-center">
              <div className="text-3xl font-bold text-emerald-400">{PERFORMANCE_METRICS.avgWaitTime}s</div>
              <div className="text-gray-400 text-sm">Avg Wait Time</div>
            </div>
          </div>
        </AnimatedCard>

        <AnimatedCard className="p-6 bg-gradient-to-br from-cyan-500/20 to-blue-500/20" delay={0.3}>
          <div className="flex items-center gap-3 mb-4">
            <Zap className="w-7 h-7 text-cyan-400" />
            <h3 className="text-xl font-bold text-white">AI Performance</h3>
          </div>
          <div className="space-y-3">
            <div className="p-3 bg-black/20 rounded-lg text-center">
              <div className="text-3xl font-bold text-cyan-400">{PERFORMANCE_METRICS.modelAccuracy}%</div>
              <div className="text-gray-400 text-sm">Model Accuracy</div>
            </div>
            <div className="p-3 bg-black/20 rounded-lg text-center">
              <div className="text-3xl font-bold text-cyan-400">{PERFORMANCE_METRICS.responseTime}s</div>
              <div className="text-gray-400 text-sm">Response Time</div>
            </div>
          </div>
        </AnimatedCard>

        <AnimatedCard className="p-6 bg-gradient-to-br from-purple-500/20 to-indigo-500/20" delay={0.4}>
          <div className="flex items-center gap-3 mb-4">
            <Network className="w-7 h-7 text-purple-400" />
            <h3 className="text-xl font-bold text-white">Network Status</h3>
          </div>
          <div className="space-y-3">
            <div className="p-3 bg-black/20 rounded-lg text-center">
              <div className="text-3xl font-bold text-purple-400">{PERFORMANCE_METRICS.systemUptime}</div>
              <div className="text-gray-400 text-sm">System Uptime</div>
            </div>
            <div className="p-3 bg-black/20 rounded-lg text-center">
              <div className="text-3xl font-bold text-purple-400">{PERFORMANCE_METRICS.connectedNodes}</div>
              <div className="text-gray-400 text-sm">Connected Nodes</div>
            </div>
          </div>
        </AnimatedCard>
      </div>

      <AnimatedCard className="p-6 bg-gradient-to-r from-teal-500/20 to-emerald-500/20" delay={0.5}>
        <h3 className="text-xl font-bold text-white mb-4">Emergency Response</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">Validation Required</span>
              <span className="text-emerald-400">
                {EMERGENCY_SETTINGS.validationRequired ? '✓ Enabled' : '✗ Disabled'}
              </span>
            </div>
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">Min ETA</span>
              <span className="text-emerald-400">{EMERGENCY_SETTINGS.minETA} seconds</span>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">Max Preemption Time</span>
              <span className="text-emerald-400">{EMERGENCY_SETTINGS.maxPreemptionTime} seconds</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">Response Success Rate</span>
              <span className="text-emerald-400">{PERFORMANCE_METRICS.responseSuccessRate}%</span>
            </div>
          </div>
        </div>
      </AnimatedCard>

      <div className="grid lg:grid-cols-2 gap-8">
        <AnimatedCard className="p-6 bg-gradient-to-br from-indigo-500/20 to-blue-500/20" delay={0.6}>
          <h3 className="text-xl font-bold text-white mb-4">Traffic Flow Analysis</h3>
          <div className="space-y-4">
            <div className="p-4 bg-black/20 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-300">Peak Hour Efficiency</span>
                <span className="text-indigo-400 font-bold">92%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-indigo-500 h-2 rounded-full" style={{ width: '92%' }}></div>
              </div>
            </div>
            <div className="p-4 bg-black/20 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-300">Off-Peak Efficiency</span>
                <span className="text-indigo-400 font-bold">97%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-indigo-500 h-2 rounded-full" style={{ width: '97%' }}></div>
              </div>
            </div>
          </div>
        </AnimatedCard>

        <AnimatedCard className="p-6 bg-gradient-to-br from-green-500/20 to-emerald-500/20" delay={0.7}>
          <h3 className="text-xl font-bold text-white mb-4">Environmental Impact</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">CO₂ Reduction</span>
              <span className="text-green-400 font-bold">23%</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">Fuel Savings</span>
              <span className="text-green-400 font-bold">18%</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">NOx Reduction</span>
              <span className="text-green-400 font-bold">15%</span>
            </div>
          </div>
        </AnimatedCard>
      </div>
    </div>
  );
};

export default SystemAnalytics;