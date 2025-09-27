// src/components/sections/Configuration.jsx
import { MapPin, Car, Truck, Bike, Bus, Activity, Brain, Network, Zap } from "lucide-react";
import AnimatedCard from "../common/AnimatedCard";
import { VEHICLE_TYPES, LANE_CAPACITIES, RL_PARAMETERS, MARKOV_CONFIG, JUNCTION_SETTINGS, MQTT_CONFIG, EMERGENCY_SETTINGS } from "../../utils/constants";

const Configuration = () => {
  return (
    <div className="space-y-8">
      <h2 className="text-4xl font-bold text-white mb-6">IntelliSignalLite Configuration</h2>
      
      <div className="grid lg:grid-cols-2 gap-8">
        <AnimatedCard className="p-6 bg-gradient-to-br from-emerald-500/20 to-teal-500/20" delay={0.1}>
          <div className="flex items-center gap-3 mb-4">
            <MapPin className="w-7 h-7 text-emerald-400" />
            <h3 className="text-xl font-bold text-white">Junction Settings</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">Junction ID</span>
              <span className="text-emerald-400 font-mono">{JUNCTION_SETTINGS.junctionId}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">Min Green Time</span>
              <span className="text-emerald-400 font-mono">{JUNCTION_SETTINGS.minGreenTime}s</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">Max Green Time</span>
              <span className="text-emerald-400 font-mono">{JUNCTION_SETTINGS.maxGreenTime}s</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">Max Cycle Length</span>
              <span className="text-emerald-400 font-mono">{JUNCTION_SETTINGS.maxCycleLength}s</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">Pedestrian Clearance</span>
              <span className="text-emerald-400 font-mono">{JUNCTION_SETTINGS.pedestrianClearance}s</span>
            </div>
          </div>
        </AnimatedCard>

        <AnimatedCard className="p-6 bg-gradient-to-br from-cyan-500/20 to-blue-500/20" delay={0.2}>
          <div className="flex items-center gap-3 mb-4">
            <Car className="w-7 h-7 text-cyan-400" />
            <h3 className="text-xl font-bold text-white">Vehicle Weights</h3>
          </div>
          <div className="space-y-3">
            {VEHICLE_TYPES.map(({ type, weight, icon: IconName, color }) => {
              const IconComponent = { Bus, Truck, Car, Bike }[IconName] || Car;
              return (
                <div key={type} className="flex items-center justify-between p-3 bg-black/20 rounded-lg">
                  <div className="flex items-center gap-3">
                    <IconComponent className={`w-5 h-5 ${color}`} />
                    <span className="text-gray-300">{type}</span>
                  </div>
                  <span className="text-cyan-400 font-mono">{weight}</span>
                </div>
              );
            })}
          </div>
        </AnimatedCard>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <AnimatedCard className="p-6 bg-gradient-to-br from-purple-500/20 to-indigo-500/20" delay={0.3}>
          <div className="flex items-center gap-3 mb-4">
            <Activity className="w-7 h-7 text-purple-400" />
            <h3 className="text-xl font-bold text-white">Lane Capacities</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {LANE_CAPACITIES.map(({ direction, capacity, color }) => (
              <div key={direction} className="p-3 bg-black/20 rounded-lg text-center">
                <div className={`text-2xl font-bold ${color}`}>{capacity}</div>
                <div className="text-gray-400 text-sm">{direction}</div>
              </div>
            ))}
          </div>
        </AnimatedCard>

        <AnimatedCard className="p-6 bg-gradient-to-br from-yellow-500/20 to-orange-500/20" delay={0.4}>
          <div className="flex items-center gap-3 mb-4">
            <Brain className="w-7 h-7 text-yellow-400" />
            <h3 className="text-xl font-bold text-white">RL Agent Parameters</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">Learning Rate</span>
              <span className="text-yellow-400 font-mono">{RL_PARAMETERS.learningRate}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">Discount Factor</span>
              <span className="text-yellow-400 font-mono">{RL_PARAMETERS.discountFactor}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">Exploration Rate</span>
              <span className="text-yellow-400 font-mono">{RL_PARAMETERS.explorationRate}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">State Size</span>
              <span className="text-yellow-400 font-mono">{RL_PARAMETERS.stateSize}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">Action Size</span>
              <span className="text-yellow-400 font-mono">{RL_PARAMETERS.actionSize}</span>
            </div>
          </div>
        </AnimatedCard>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <AnimatedCard className="p-6 bg-gradient-to-br from-pink-500/20 to-purple-500/20" delay={0.5}>
          <div className="flex items-center gap-3 mb-4">
            <Network className="w-7 h-7 text-pink-400" />
            <h3 className="text-xl font-bold text-white">Markov Fallback</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">Variance Threshold</span>
              <span className="text-pink-400 font-mono">{MARKOV_CONFIG.varianceThreshold}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">Stable Steps Required</span>
              <span className="text-pink-400 font-mono">{MARKOV_CONFIG.stableStepsRequired}</span>
            </div>
            <div className="p-3 bg-black/20 rounded-lg">
              <div className="text-gray-300 mb-3 font-semibold">Transition Probabilities</div>
              <div className="grid grid-cols-4 gap-1 text-xs">
                <div className="text-center text-gray-400 p-2">State</div>
                <div className="text-center text-gray-400 p-2">1</div>
                <div className="text-center text-gray-400 p-2">2</div>
                <div className="text-center text-gray-400 p-2">3</div>
                
                {MARKOV_CONFIG.transitionMatrix.map((row, i) => (
                  <div key={i} className="grid grid-cols-4 col-span-4 gap-1">
                    <div className="text-pink-400 p-2 font-semibold">{i + 1}</div>
                    {row.map((val, j) => (
                      <div key={j} className="bg-pink-500/30 p-2 rounded text-center text-pink-300">
                        {val}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedCard>

        <AnimatedCard className="p-6 bg-gradient-to-br from-teal-500/20 to-emerald-500/20" delay={0.6}>
          <div className="flex items-center gap-3 mb-4">
            <Network className="w-7 h-7 text-teal-400" />
            <h3 className="text-xl font-bold text-white">MQTT Configuration</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">Broker Host</span>
              <span className="text-teal-400 font-mono">{MQTT_CONFIG.brokerHost}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">Broker Port</span>
              <span className="text-teal-400 font-mono">{MQTT_CONFIG.brokerPort}</span>
            </div>
            <div className="p-3 bg-black/20 rounded-lg">
              <div className="text-gray-300 mb-2 font-semibold">Topics:</div>
              <div className="space-y-1 text-xs">
                {MQTT_CONFIG.topics.map((topic, index) => (
                  <div key={index} className="text-teal-400 font-mono bg-black/30 p-2 rounded">
                    {topic}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedCard>
      </div>

      <AnimatedCard className="p-6 bg-gradient-to-br from-red-500/20 to-orange-500/20" delay={0.7}>
        <div className="flex items-center gap-3 mb-4">
          <Zap className="w-7 h-7 text-red-400" />
          <h3 className="text-xl font-bold text-white">Emergency Settings</h3>
        </div>
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">Validation Required</span>
              <span className="text-red-400 font-semibold">
                {EMERGENCY_SETTINGS.validationRequired ? '✓ Enabled' : '✗ Disabled'}
              </span>
            </div>
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">Min ETA</span>
              <span className="text-red-400 font-mono">{EMERGENCY_SETTINGS.minETA} seconds</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
              <span className="text-gray-300">Max Preemption Time</span>
              <span className="text-red-400 font-mono">{EMERGENCY_SETTINGS.maxPreemptionTime} seconds</span>
            </div>
          </div>
          <div className="p-3 bg-red-500/10 rounded-lg border border-red-500/30">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-red-400 font-semibold">Emergency Protocol Active</span>
            </div>
            <p className="text-gray-300 text-sm">
              System continuously monitors for emergency vehicle signals and automatically 
              adjusts traffic patterns to ensure rapid response times.
            </p>
          </div>
        </div>
      </AnimatedCard>
    </div>
  );
};

export default Configuration;