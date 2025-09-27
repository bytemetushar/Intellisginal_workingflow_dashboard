// src/components/common/TrafficCharts.jsx
import { useState, useRef, useEffect } from "react";
import { LineChart, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Line, ResponsiveContainer, Area, AreaChart } from "recharts";
import { Play, Pause, RotateCcw, TrendingUp, Activity } from "lucide-react";

// Sample data representing the charts from the images
const CHART_SCENARIOS = {
  scenario1: {
    title: "RL Agent Performance - Balanced Traffic",
    description: "Reinforcement Learning agent managing normal traffic conditions",
    queuesData: [
      { step: 0, N: 1, S: 1, E: 1, W: 1 },
      { step: 5, N: 2, S: 1, E: 2, W: 1 },
      { step: 10, N: 3, S: 2, E: 2, W: 1 },
      { step: 15, N: 2, S: 2, E: 3, W: 2 },
      { step: 20, N: 2, S: 2, E: 2, W: 2 },
      { step: 25, N: 3, S: 2, E: 2, W: 1 },
      { step: 30, N: 2, S: 2, E: 1, W: 1 },
      { step: 35, N: 2, S: 1, E: 2, W: 2 },
      { step: 40, N: 1, S: 2, E: 2, W: 1 },
      { step: 45, N: 2, S: 2, E: 3, W: 2 },
      { step: 50, N: 1, S: 1, E: 2, W: 1 },
      { step: 55, N: 2, S: 2, E: 1, W: 2 },
      { step: 60, N: 1, S: 1, E: 2, W: 1 },
      { step: 65, N: 2, S: 2, E: 2, W: 1 },
      { step: 70, N: 1, S: 2, E: 1, W: 2 },
      { step: 75, N: 2, S: 1, E: 2, W: 1 },
      { step: 80, N: 1, S: 2, E: 1, W: 2 },
      { step: 85, N: 2, S: 1, E: 2, W: 1 },
      { step: 90, N: 1, S: 2, E: 1, W: 1 },
      { step: 95, N: 1, S: 1, E: 2, W: 1 },
      { step: 100, N: 1, S: 1, E: 1, W: 2 }
    ],
    waitPassedData: [
      { step: 0, totalWait: 0, passed: 0 },
      { step: 10, totalWait: 2, passed: 1 },
      { step: 20, totalWait: 4, passed: 3 },
      { step: 30, totalWait: 3, passed: 4 },
      { step: 40, totalWait: 5, passed: 3 },
      { step: 50, totalWait: 4, passed: 4 },
      { step: 60, totalWait: 4, passed: 3 },
      { step: 70, totalWait: 3, passed: 4 },
      { step: 80, totalWait: 4, passed: 3 },
      { step: 90, totalWait: 3, passed: 4 },
      { step: 100, totalWait: 2, passed: 3 }
    ]
  },
  scenario2: {
    title: "Markov Fallback - High Congestion",
    description: "System switches to Markov model during peak traffic",
    queuesData: [
      { step: 0, N: 2, S: 3, E: 1, W: 4 },
      { step: 5, N: 5, S: 8, E: 6, W: 12 },
      { step: 10, N: 8, S: 12, E: 10, W: 14 },
      { step: 15, N: 12, S: 14, E: 13, W: 15 },
      { step: 20, N: 10, S: 12, E: 14, W: 14 },
      { step: 25, N: 8, S: 10, E: 12, W: 13 },
      { step: 30, N: 6, S: 8, E: 10, W: 12 },
      { step: 35, N: 5, S: 6, E: 8, W: 10 },
      { step: 40, N: 4, S: 5, E: 6, W: 8 },
      { step: 45, N: 3, S: 4, E: 5, W: 6 },
      { step: 50, N: 2, S: 3, E: 4, W: 5 },
      { step: 55, N: 2, S: 2, E: 3, W: 4 },
      { step: 60, N: 1, S: 2, E: 2, W: 3 },
      { step: 65, N: 1, S: 1, E: 2, W: 2 },
      { step: 70, N: 1, S: 1, E: 1, W: 2 },
      { step: 75, N: 1, S: 1, E: 1, W: 1 },
      { step: 80, N: 1, S: 1, E: 1, W: 1 },
      { step: 85, N: 1, S: 1, E: 1, W: 1 },
      { step: 90, N: 1, S: 1, E: 1, W: 1 },
      { step: 95, N: 1, S: 1, E: 1, W: 1 },
      { step: 100, N: 1, S: 1, E: 1, W: 1 }
    ],
    waitPassedData: [
      { step: 0, totalWait: 10, passed: 2 },
      { step: 10, totalWait: 40, passed: 5 },
      { step: 20, totalWait: 80, passed: 8 },
      { step: 30, totalWait: 120, passed: 12 },
      { step: 40, totalWait: 150, passed: 15 },
      { step: 50, totalWait: 160, passed: 18 },
      { step: 60, totalWait: 155, passed: 20 },
      { step: 70, totalWait: 145, passed: 22 },
      { step: 80, totalWait: 130, passed: 24 },
      { step: 90, totalWait: 110, passed: 25 },
      { step: 100, totalWait: 90, passed: 26 }
    ]
  },
  scenario3: {
    title: "Extreme Congestion - System Learning",
    description: "RL agent adapting to unprecedented traffic conditions",
    queuesData: [
      { step: 0, N: 15, S: 2, E: 3, W: 1 },
      { step: 5, N: 14, S: 3, E: 5, W: 6 },
      { step: 10, N: 13, S: 5, E: 8, W: 12 },
      { step: 15, N: 12, S: 8, E: 12, W: 14 },
      { step: 20, N: 10, S: 12, E: 14, W: 15 },
      { step: 25, N: 8, S: 14, E: 15, W: 14 },
      { step: 30, N: 6, S: 15, E: 14, W: 12 },
      { step: 35, N: 4, S: 14, E: 12, W: 10 },
      { step: 40, N: 3, S: 12, E: 10, W: 8 },
      { step: 45, N: 2, S: 10, E: 8, W: 6 },
      { step: 50, N: 2, S: 8, E: 6, W: 4 },
      { step: 55, N: 3, S: 6, E: 4, W: 3 },
      { step: 60, N: 4, S: 4, E: 3, W: 2 },
      { step: 65, N: 5, S: 3, E: 2, W: 2 },
      { step: 70, N: 6, S: 2, E: 2, W: 1 },
      { step: 75, N: 7, S: 2, E: 1, W: 1 },
      { step: 80, N: 8, S: 1, E: 1, W: 1 },
      { step: 85, N: 9, S: 1, E: 1, W: 1 },
      { step: 90, N: 10, S: 1, E: 1, W: 1 },
      { step: 95, N: 11, S: 1, E: 1, W: 1 },
      { step: 100, N: 12, S: 1, E: 1, W: 1 }
    ],
    waitPassedData: [
      { step: 0, totalWait: 20, passed: 1 },
      { step: 10, totalWait: 60, passed: 3 },
      { step: 20, totalWait: 120, passed: 5 },
      { step: 30, totalWait: 180, passed: 8 },
      { step: 40, totalWait: 220, passed: 12 },
      { step: 50, totalWait: 240, passed: 15 },
      { step: 60, totalWait: 220, passed: 18 },
      { step: 70, totalWait: 200, passed: 20 },
      { step: 80, totalWait: 180, passed: 22 },
      { step: 90, totalWait: 160, passed: 23 },
      { step: 100, totalWait: 150, passed: 24 }
    ]
  }
};

const TrafficCharts = () => {
  const [currentScenario, setCurrentScenario] = useState('scenario1');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const chartContainerRef = useRef(null);
  const intervalRef = useRef(null);

  const scenario = CHART_SCENARIOS[currentScenario];
  const maxSteps = scenario.queuesData.length;

  // Auto-play functionality
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentStep(prev => {
          if (prev >= maxSteps - 1) {
            setIsPlaying(false);
            return maxSteps - 1;
          }
          return prev + 1;
        });
      }, 200);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, maxSteps]);

  // GSAP transition when switching scenarios
  useEffect(() => {
    if (typeof window !== 'undefined' && window.gsap && chartContainerRef.current) {
      window.gsap.fromTo(chartContainerRef.current.children,
        { y: 20, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.1, ease: "power2.out" }
      );
    }
    setCurrentStep(0);
    setIsPlaying(false);
  }, [currentScenario]);

  const handlePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStep(0);
  };

  const handleScenarioChange = (scenarioKey) => {
    setCurrentScenario(scenarioKey);
  };

  // Get current data based on animation step
  const getCurrentQueuesData = () => {
    return scenario.queuesData.slice(0, currentStep + 1);
  };

  const getCurrentWaitData = () => {
    return scenario.waitPassedData.slice(0, Math.floor(currentStep / 2) + 1);
  };

  return (
    <div className="space-y-6" ref={chartContainerRef}>
      {/* Scenario Selector */}
      <div className="flex flex-wrap gap-3 mb-6">
        {Object.entries(CHART_SCENARIOS).map(([key, data]) => (
          <button
            key={key}
            onClick={() => handleScenarioChange(key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
              currentScenario === key
                ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
            }`}
          >
            {data.title.split(' - ')[0]}
          </button>
        ))}
      </div>

      {/* Scenario Info */}
      <div className="p-4 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-xl border border-indigo-500/20">
        <div className="flex items-center gap-3 mb-2">
          <Activity className="w-5 h-5 text-indigo-400" />
          <h3 className="text-lg font-bold text-white">{scenario.title}</h3>
        </div>
        <p className="text-gray-300 text-sm">{scenario.description}</p>
        
        {/* Progress indicator */}
        <div className="mt-3 flex items-center gap-3">
          <span className="text-xs text-gray-400">Step: {currentStep + 1} / {maxSteps}</span>
          <div className="flex-1 bg-gray-700 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all duration-200"
              style={{ width: `${((currentStep + 1) / maxSteps) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3 mb-4">
        <button
          onClick={handlePlay}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg transition-colors duration-300"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        <button
          onClick={handleReset}
          className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors duration-300"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </button>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-1 gap-6">
        {/* Queue Length Chart */}
        <div className="p-6 bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl border border-gray-700/50">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="w-5 h-5 text-cyan-400" />
            <h4 className="text-lg font-bold text-white">Queues per Lane (Live)</h4>
          </div>
          
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={getCurrentQueuesData()}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
              <XAxis 
                dataKey="step" 
                stroke="#9CA3AF" 
                fontSize={12}
                axisLine={false}
                tickLine={false}
              />
              <YAxis 
                stroke="#9CA3AF" 
                fontSize={12}
                axisLine={false}
                tickLine={false}
                label={{ value: 'Queue Length', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: '#9CA3AF' } }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="N" 
                stroke="#3B82F6" 
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 5, stroke: '#3B82F6', strokeWidth: 2 }}
                name="North"
              />
              <Line 
                type="monotone" 
                dataKey="S" 
                stroke="#10B981" 
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 5, stroke: '#10B981', strokeWidth: 2 }}
                name="South"
              />
              <Line 
                type="monotone" 
                dataKey="E" 
                stroke="#EC4899" 
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 5, stroke: '#EC4899', strokeWidth: 2 }}
                name="East"
              />
              <Line 
                type="monotone" 
                dataKey="W" 
                stroke="#F59E0B" 
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 5, stroke: '#F59E0B', strokeWidth: 2 }}
                name="West"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Wait and Passed Chart */}
        <div className="p-6 bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl border border-gray-700/50">
          <div className="flex items-center gap-3 mb-4">
            <Activity className="w-5 h-5 text-emerald-400" />
            <h4 className="text-lg font-bold text-white">Wait and Passed per Step (Live)</h4>
          </div>
          
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={getCurrentWaitData()}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
              <XAxis 
                dataKey="step" 
                stroke="#9CA3AF" 
                fontSize={12}
                axisLine={false}
                tickLine={false}
              />
              <YAxis 
                stroke="#9CA3AF" 
                fontSize={12}
                axisLine={false}
                tickLine={false}
                label={{ value: 'Vehicles', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: '#9CA3AF' } }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }}
              />
              <Legend />
              <Area
                type="monotone"
                dataKey="totalWait"
                stackId="1"
                stroke="#6B7280"
                fill="#6B7280"
                fillOpacity={0.6}
                name="Total Wait"
              />
              <Area
                type="monotone"
                dataKey="passed"
                stackId="2"
                stroke="#10B981"
                fill="#10B981"
                fillOpacity={0.8}
                name="Passed"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-xl border border-indigo-500/20 text-center">
          <div className="text-2xl font-bold text-indigo-400">
            {scenario.queuesData[currentStep] ? 
              Math.max(...Object.values(scenario.queuesData[currentStep]).slice(1)) : 0}
          </div>
          <div className="text-xs text-gray-400">Max Queue</div>
        </div>
        
        <div className="p-4 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-xl border border-emerald-500/20 text-center">
          <div className="text-2xl font-bold text-emerald-400">
            {scenario.waitPassedData[Math.floor(currentStep / 2)]?.passed || 0}
          </div>
          <div className="text-xs text-gray-400">Vehicles Passed</div>
        </div>
        
        <div className="p-4 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 rounded-xl border border-yellow-500/20 text-center">
          <div className="text-2xl font-bold text-yellow-400">
            {scenario.waitPassedData[Math.floor(currentStep / 2)]?.totalWait || 0}
          </div>
          <div className="text-xs text-gray-400">Total Wait</div>
        </div>
        
        <div className="p-4 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-xl border border-cyan-500/20 text-center">
          <div className="text-2xl font-bold text-cyan-400">
            {((currentStep / maxSteps) * 100).toFixed(0)}%
          </div>
          <div className="text-xs text-gray-400">Progress</div>
        </div>
      </div>
    </div>
  );
};

export default TrafficCharts;