// src/components/common/TrafficSimulationCharts.jsx
import { useState, useRef, useEffect } from "react";
import { Play, Pause, RotateCcw, Activity, Brain, Network } from "lucide-react";

const TrafficSimulationCharts = () => {
  const [activeChart, setActiveChart] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const chartsRef = useRef(null);
  const animationRef = useRef(null);

  // Chart data representing the 6 scenarios from your images
  const chartData = [
    {
      id: 1,
      title: "RL Agent - Normal Traffic",
      type: "Queues per Lane",
      model: "Reinforcement Learning",
      description: "Optimal performance with balanced queue management",
      image: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==", // Placeholder
      maxQueue: 6,
      avgWait: 2.3,
      efficiency: 94
    },
    {
      id: 2,
      title: "RL Agent - Congestion Handling",
      type: "Wait and Passed per Step",
      model: "Reinforcement Learning",
      description: "Learning to handle moderate traffic increase",
      maxQueue: 8,
      avgWait: 4.1,
      efficiency: 87
    },
    {
      id: 3,
      title: "Markov Model - Steady State",
      type: "Wait and Passed per Step (Cumulative)",
      model: "Markov Chain",
      description: "Predictable patterns in traffic flow management",
      maxQueue: 200,
      avgWait: 15.2,
      efficiency: 78
    },
    {
      id: 4,
      title: "Peak Hour - Mixed Traffic",
      type: "Queues per Lane",
      model: "Hybrid (RL + Markov)",
      description: "Complex traffic patterns during rush hour",
      maxQueue: 15,
      avgWait: 8.7,
      efficiency: 82
    },
    {
      id: 5,
      title: "Heavy Congestion Response",
      type: "Queues per Lane",
      model: "Reinforcement Learning",
      description: "Adaptive response to extreme congestion",
      maxQueue: 15,
      avgWait: 12.3,
      efficiency: 71
    },
    {
      id: 6,
      title: "System Recovery Phase",
      type: "Wait and Passed per Step",
      model: "Markov Fallback",
      description: "Gradual return to normal traffic flow",
      maxQueue: 250,
      avgWait: 18.9,
      efficiency: 85
    }
  ];

  const currentChart = chartData[activeChart];

  // GSAP animation when switching charts
  useEffect(() => {
    if (typeof window !== 'undefined' && window.gsap && chartsRef.current) {
      window.gsap.fromTo(chartsRef.current.children,
        { x: 50, opacity: 0, scale: 0.95 },
        { x: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.1, ease: "power2.out" }
      );
    }
  }, [activeChart]);

  const handleChartChange = (index) => {
    setActiveChart(index);
    setIsAnimating(false);
  };

  const handleAnimation = () => {
    setIsAnimating(!isAnimating);
  };

  // SVG Chart Components that match your images
  const QueueChart = ({ data, animated = false }) => (
    <div className="relative">
      <svg width="100%" height="200" className="bg-gray-900 rounded-lg">
        {/* Grid lines */}
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#374151" strokeWidth="0.5" opacity="0.3"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        
        {/* Y-axis labels */}
        <text x="10" y="25" fill="#9CA3AF" fontSize="10">6</text>
        <text x="10" y="58" fill="#9CA3AF" fontSize="10">4</text>
        <text x="10" y="92" fill="#9CA3AF" fontSize="10">2</text>
        <text x="10" y="125" fill="#9CA3AF" fontSize="10">0</text>
        
        {/* Legend */}
        <g transform="translate(100, 10)">
          <rect x="0" y="0" width="12" height="3" fill="#3B82F6" opacity="0.8"/>
          <text x="18" y="8" fill="#9CA3AF" fontSize="10">N</text>
          
          <rect x="35" y="0" width="12" height="3" fill="#10B981" opacity="0.8"/>
          <text x="53" y="8" fill="#9CA3AF" fontSize="10">S</text>
          
          <rect x="70" y="0" width="12" height="3" fill="#EC4899" opacity="0.8"/>
          <text x="88" y="8" fill="#9CA3AF" fontSize="10">E</text>
          
          <rect x="105" y="0" width="12" height="3" fill="#F59E0B" opacity="0.8"/>
          <text x="123" y="8" fill="#9CA3AF" fontSize="10">W</text>
        </g>
        
        {/* Sample queue data visualization */}
        <g className={animated ? "animate-pulse" : ""}>
          {/* North lane (Blue) */}
          <polyline
            points="30,120 50,110 70,115 90,105 110,120 130,110 150,115 170,108 190,112 210,105"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="2"
            opacity="0.9"
          />
          
          {/* South lane (Green) */}
          <polyline
            points="30,130 50,125 70,120 90,118 110,125 130,120 150,122 170,118 190,125 210,120"
            fill="none"
            stroke="#10B981"
            strokeWidth="2"
            opacity="0.9"
          />
          
          {/* East lane (Pink) */}
          <polyline
            points="30,125 50,130 70,140 90,135 110,130 130,138 150,135 170,140 190,135 210,138"
            fill="none"
            stroke="#EC4899"
            strokeWidth="2"
            opacity="0.9"
          />
          
          {/* West lane (Yellow) */}
          <polyline
            points="30,135 50,140 70,130 90,128 110,135 130,132 150,130 170,135 190,132 210,130"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="2"
            opacity="0.9"
          />
        </g>
        
        {/* X-axis */}
        <text x="130" y="190" fill="#9CA3AF" fontSize="10" textAnchor="middle">Step</text>
      </svg>
    </div>
  );

  const WaitPassedChart = ({ data, animated = false }) => (
    <div className="relative">
      <svg width="100%" height="200" className="bg-gray-900 rounded-lg">
        {/* Grid */}
        <rect width="100%" height="100%" fill="url(#grid)" />
        
        {/* Y-axis labels */}
        <text x="10" y="25" fill="#9CA3AF" fontSize="10">8</text>
        <text x="10" y="58" fill="#9CA3AF" fontSize="10">6</text>
        <text x="10" y="92" fill="#9CA3AF" fontSize="10">4</text>
        <text x="10" y="125" fill="#9CA3AF" fontSize="10">2</text>
        <text x="10" y="158" fill="#9CA3AF" fontSize="10">0</text>
        
        {/* Legend */}
        <g transform="translate(80, 10)">
          <rect x="0" y="0" width="12" height="3" fill="#6B7280" opacity="0.8"/>
          <text x="18" y="8" fill="#9CA3AF" fontSize="10">Total Wait</text>
          
          <rect x="80" y="0" width="12" height="3" fill="#10B981" opacity="0.8"/>
          <text x="98" y="8" fill="#9CA3AF" fontSize="10">Passed</text>
        </g>
        
        {/* Area charts */}
        <g className={animated ? "animate-pulse" : ""}>
          {/* Total Wait (Gray area) */}
          <path
            d="M 30,150 Q 60,140 90,120 T 150,110 T 210,100 L 210,160 L 30,160 Z"
            fill="#6B7280"
            opacity="0.6"
          />
          
          {/* Passed (Green area) */}
          <path
            d="M 30,160 L 60,158 L 90,155 L 120,150 L 150,152 L 180,148 L 210,145 L 210,160 Z"
            fill="#10B981"
            opacity="0.8"
          />
        </g>
        
        <text x="130" y="190" fill="#9CA3AF" fontSize="10" textAnchor="middle">Step</text>
      </svg>
    </div>
  );

  const CumulativeChart = ({ data, animated = false }) => (
    <div className="relative">
      <svg width="100%" height="200" className="bg-gray-900 rounded-lg">
        <rect width="100%" height="100%" fill="url(#grid)" />
        
        {/* Y-axis labels */}
        <text x="10" y="25" fill="#9CA3AF" fontSize="10">300</text>
        <text x="10" y="58" fill="#9CA3AF" fontSize="10">200</text>
        <text x="10" y="92" fill="#9CA3AF" fontSize="10">100</text>
        <text x="10" y="125" fill="#9CA3AF" fontSize="10">0</text>
        
        {/* Legend */}
        <g transform="translate(80, 10)">
          <rect x="0" y="0" width="12" height="3" fill="#6B7280" opacity="0.8"/>
          <text x="18" y="8" fill="#9CA3AF" fontSize="10">Total Wait</text>
          
          <rect x="80" y="0" width="12" height="3" fill="#10B981" opacity="0.8"/>
          <text x="98" y="8" fill="#9CA3AF" fontSize="10">Passed</text>
        </g>
        
        {/* Cumulative curves */}
        <g className={animated ? "animate-pulse" : ""}>
          {/* Total Wait (increasing curve) */}
          <path
            d="M 30,140 Q 60,130 90,110 Q 120,90 150,70 Q 180,50 210,30"
            fill="none"
            stroke="#6B7280"
            strokeWidth="2"
            opacity="0.9"
          />
          
          {/* Passed (steady line) */}
          <path
            d="M 30,155 L 210,150"
            fill="none"
            stroke="#10B981"
            strokeWidth="2"
            opacity="0.9"
          />
        </g>
        
        <text x="130" y="190" fill="#9CA3AF" fontSize="10" textAnchor="middle">Step</text>
      </svg>
    </div>
  );

  const CongestedQueueChart = ({ data, animated = false }) => (
    <div className="relative">
      <svg width="100%" height="200" className="bg-gray-900 rounded-lg">
        <rect width="100%" height="100%" fill="url(#grid)" />
        
        {/* Y-axis labels */}
        <text x="10" y="25" fill="#9CA3AF" fontSize="10">15</text>
        <text x="10" y="58" fill="#9CA3AF" fontSize="10">10</text>
        <text x="10" y="92" fill="#9CA3AF" fontSize="10">5</text>
        <text x="10" y="125" fill="#9CA3AF" fontSize="10">0</text>
        
        {/* Legend */}
        <g transform="translate(100, 10)">
          <rect x="0" y="0" width="12" height="3" fill="#3B82F6" opacity="0.8"/>
          <text x="18" y="8" fill="#9CA3AF" fontSize="10">N</text>
          <rect x="35" y="0" width="12" height="3" fill="#10B981" opacity="0.8"/>
          <text x="53" y="8" fill="#9CA3AF" fontSize="10">S</text>
          <rect x="70" y="0" width="12" height="3" fill="#EC4899" opacity="0.8"/>
          <text x="88" y="8" fill="#9CA3AF" fontSize="10">E</text>
          <rect x="105" y="0" width="12" height="3" fill="#F59E0B" opacity="0.8"/>
          <text x="123" y="8" fill="#9CA3AF" fontSize="10">W</text>
        </g>
        
        {/* High congestion visualization */}
        <g className={animated ? "animate-pulse" : ""}>
          {/* West lane (Yellow) - highest congestion */}
          <polyline
            points="30,30 50,25 70,20 90,25 110,30 130,35 150,40 170,45 190,50 210,125"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="3"
            opacity="0.9"
          />
          
          {/* East lane (Pink) - high congestion */}
          <polyline
            points="30,120 50,110 70,90 90,70 110,50 130,40 150,45 170,50 190,55 210,125"
            fill="none"
            stroke="#EC4899"
            strokeWidth="3"
            opacity="0.9"
          />
          
          {/* South lane (Green) - moderate */}
          <polyline
            points="30,125 50,120 70,115 90,110 110,105 130,108 150,112 170,115 190,118 210,125"
            fill="none"
            stroke="#10B981"
            strokeWidth="2"
            opacity="0.9"
          />
          
          {/* North lane (Blue) - controlled */}
          <polyline
            points="30,125 50,120 70,118 90,115 110,112 130,115 150,118 170,120 190,122 210,125"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="2"
            opacity="0.9"
          />
        </g>
        
        <text x="130" y="190" fill="#9CA3AF" fontSize="10" textAnchor="middle">Step</text>
      </svg>
    </div>
  );

  const renderChart = () => {
    switch (currentChart.type) {
      case "Queues per Lane":
        return activeChart >= 3 ? 
          <CongestedQueueChart animated={isAnimating} /> : 
          <QueueChart animated={isAnimating} />;
      case "Wait and Passed per Step":
        return <WaitPassedChart animated={isAnimating} />;
      case "Wait and Passed per Step (Cumulative)":
        return <CumulativeChart animated={isAnimating} />;
      default:
        return <QueueChart animated={isAnimating} />;
    }
  };

  const getModelIcon = (model) => {
    if (model.includes("Reinforcement")) return Brain;
    if (model.includes("Markov")) return Network;
    return Activity;
  };

  const ModelIcon = getModelIcon(currentChart.model);

  return (
    <div className="space-y-6">
      {/* Chart Navigation */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {chartData.map((chart, index) => (
          <button
            key={chart.id}
            onClick={() => handleChartChange(index)}
            className={`p-3 rounded-xl text-sm font-medium transition-all duration-300 ${
              activeChart === index
                ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30 scale-105'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white hover:scale-102'
            }`}
          >
            <div className="text-xs opacity-75 mb-1">Scenario {chart.id}</div>
            <div className="font-semibold">{chart.title.split(' - ')[0]}</div>
          </button>
        ))}
      </div>

      {/* Main Chart Display */}
      <div ref={chartsRef} className="space-y-4">
        {/* Chart Header */}
        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-xl border border-indigo-500/20">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-500/20 rounded-lg">
              <ModelIcon className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">{currentChart.title}</h3>
              <p className="text-sm text-gray-400">{currentChart.model} • {currentChart.type}</p>
            </div>
          </div>
          
          {/* Animation Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleAnimation}
              className="flex items-center gap-2 px-3 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg transition-colors duration-300 text-sm"
            >
              {isAnimating ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {isAnimating ? 'Pause' : 'Animate'}
            </button>
            <button
              onClick={() => setIsAnimating(false)}
              className="p-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors duration-300"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Chart Container */}
        <div className="p-6 bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl border border-gray-700/50">
          {renderChart()}
          
          {/* Chart Description */}
          <div className="mt-4 p-3 bg-gray-800/50 rounded-lg">
            <p className="text-gray-300 text-sm">{currentChart.description}</p>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 bg-gradient-to-br from-red-500/10 to-orange-500/10 rounded-xl border border-red-500/20 text-center">
            <div className="text-2xl font-bold text-red-400">{currentChart.maxQueue}</div>
            <div className="text-xs text-gray-400">Max Queue Length</div>
          </div>
          
          <div className="p-4 bg-gradient-to-br from-yellow-500/10 to-amber-500/10 rounded-xl border border-yellow-500/20 text-center">
            <div className="text-2xl font-bold text-yellow-400">{currentChart.avgWait}s</div>
            <div className="text-xs text-gray-400">Avg Wait Time</div>
          </div>
          
          <div className="p-4 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-xl border border-emerald-500/20 text-center">
            <div className="text-2xl font-bold text-emerald-400">{currentChart.efficiency}%</div>
            <div className="text-xs text-gray-400">System Efficiency</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrafficSimulationCharts;