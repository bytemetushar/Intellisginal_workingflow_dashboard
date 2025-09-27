// src/utils/constants.js

// Color schemes for different components
export const COLOR_SCHEMES = {
  emerald: {
    active: "bg-emerald-500 text-white shadow-emerald-500/50 shadow-lg",
    inactive: "text-gray-300 hover:bg-emerald-500/20 hover:text-emerald-400 hover:shadow-md hover:shadow-emerald-500/20"
  },
  cyan: {
    active: "bg-cyan-500 text-white shadow-cyan-500/50 shadow-lg",
    inactive: "text-gray-300 hover:bg-cyan-500/20 hover:text-cyan-400 hover:shadow-md hover:shadow-cyan-500/20"
  },
  teal: {
    active: "bg-teal-500 text-white shadow-teal-500/50 shadow-lg",
    inactive: "text-gray-300 hover:bg-teal-500/20 hover:text-teal-400 hover:shadow-md hover:shadow-teal-500/20"
  },
  indigo: {
    active: "bg-indigo-500 text-white shadow-indigo-500/50 shadow-lg",
    inactive: "text-gray-300 hover:bg-indigo-500/20 hover:text-indigo-400 hover:shadow-md hover:shadow-indigo-500/20"
  },
  purple: {
    active: "bg-purple-500 text-white shadow-purple-500/50 shadow-lg",
    inactive: "text-gray-300 hover:bg-purple-500/20 hover:text-purple-400 hover:shadow-md hover:shadow-purple-500/20"
  }
};

// Navigation items configuration
export const NAVIGATION_ITEMS = [
  { label: "Project Overview", icon: "Eye", color: "emerald" },
  { label: "Architecture", icon: "Network", color: "cyan" },
  { label: "Configuration", icon: "Settings", color: "teal" },
  { label: "RL & Markov Models", icon: "Brain", color: "indigo" },
  { label: "System Analytics", icon: "Activity", color: "purple" },
];

// Vehicle types and weights
export const VEHICLE_TYPES = [
  { type: "Bus", weight: 0.9, icon: "Bus", color: "text-red-400" },
  { type: "Truck", weight: 0.8, icon: "Truck", color: "text-orange-400" },
  { type: "Car", weight: 0.5, icon: "Car", color: "text-cyan-400" },
  { type: "Auto", weight: 0.4, icon: "Car", color: "text-green-400" },
  { type: "Bike", weight: 0.2, icon: "Bike", color: "text-yellow-400" }
];

// Lane capacities configuration
export const LANE_CAPACITIES = [
  { direction: "North", capacity: 20, color: "text-blue-400" },
  { direction: "South", capacity: 20, color: "text-green-400" },
  { direction: "East", capacity: 15, color: "text-yellow-400" },
  { direction: "West", capacity: 15, color: "text-red-400" }
];

// RL Agent parameters
export const RL_PARAMETERS = {
  learningRate: 0.01,
  discountFactor: 0.95,
  explorationRate: 0.1,
  stateSize: 4,
  actionSize: 3
};

// Markov Model configuration
export const MARKOV_CONFIG = {
  varianceThreshold: 0.15,
  stableStepsRequired: 10,
  transitionMatrix: [
    [0.6, 0.3, 0.1],
    [0.2, 0.5, 0.3],
    [0.1, 0.4, 0.5]
  ]
};

// Junction settings
export const JUNCTION_SETTINGS = {
  junctionId: "junction_1",
  minGreenTime: 10,
  maxGreenTime: 60,
  maxCycleLength: 120,
  pedestrianClearance: 5
};

// MQTT Configuration
export const MQTT_CONFIG = {
  brokerHost: "localhost",
  brokerPort: 1883,
  topics: [
    "junction/junction_1/status",
    "junction/junction_1/green_increase",
    "junction/junction_1/downstream_alert",
    "junction/junction_1/emergency"
  ]
};

// Emergency settings
export const EMERGENCY_SETTINGS = {
  validationRequired: true,
  minETA: 30,
  maxPreemptionTime: 20
};

// Performance metrics
export const PERFORMANCE_METRICS = {
  congestionReduction: 87,
  avgWaitTime: 32,
  modelAccuracy: 94,
  responseTime: 0.8,
  systemUptime: "24/7",
  connectedNodes: 12,
  responseSuccessRate: 98.7
};

// Animation delays for staggered effects
export const ANIMATION_DELAYS = {
  card1: 0.1,
  card2: 0.2,
  card3: 0.3,
  card4: 0.4,
  card5: 0.5,
  card6: 0.6,
  card7: 0.7,
  card8: 0.8
};

// GSAP CDN URLs
export const GSAP_URLS = {
  main: 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js',
  scrollTrigger: 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js'
};