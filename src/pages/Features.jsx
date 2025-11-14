import React, { useState } from 'react';
import {
  ChartBarIcon,
  CogIcon,
  LightBulbIcon,
  ShieldCheckIcon,
  RocketLaunchIcon,
  CloudArrowUpIcon,
  CpuChipIcon,
  CommandLineIcon,
} from '@heroicons/react/24/outline';

const Features = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      name: 'Neural Analytics Engine',
      description: 'Our proprietary neural network architecture processes complex data patterns with human-like intuition and machine precision.',
      icon: ChartBarIcon,
      color: 'from-cyan-400 to-blue-500',
      capabilities: [
        'Real-time pattern recognition',
        'Predictive behavioral modeling',
        'Anomaly detection algorithms',
        'Multi-dimensional data analysis'
      ],
      tech: ['Deep Learning', 'Neural Networks', 'Real-time Processing']
    },
    {
      name: 'Quantum Automation Core',
      description: 'Leverage quantum-inspired algorithms to automate complex decision trees and optimize business workflows autonomously.',
      icon: CogIcon,
      color: 'from-purple-400 to-pink-500',
      capabilities: [
        'Self-optimizing workflows',
        'Quantum decision matrices',
        'Automated resource allocation',
        'Intelligent process mining'
      ],
      tech: ['Quantum Computing', 'AI Optimization', 'Process Automation']
    },
    {
      name: 'Cognitive Insight Matrix',
      description: 'Advanced cognitive computing that transforms raw data into actionable strategic insights and opportunity forecasts.',
      icon: LightBulbIcon,
      color: 'from-green-400 to-cyan-500',
      capabilities: [
        'Strategic opportunity mapping',
        'Risk assessment engines',
        'Market trend prediction',
        'Competitive intelligence'
      ],
      tech: ['Cognitive Computing', 'Predictive Analytics', 'ML Algorithms']
    }
  ];

  const techStack = [
    { name: 'TensorFlow Quantum', category: 'Machine Learning' },
    { name: 'PyTorch Neural', category: 'Deep Learning' },
    { name: 'Quantum ML Lib', category: 'Quantum AI' },
    { name: 'Blockchain AI', category: 'Security' },
    { name: 'Edge Compute', category: 'Infrastructure' },
    { name: 'Federated Learning', category: 'Privacy' }
  ];

  const currentFeature = features[activeFeature];

  return (
    <div className="bg-black min-h-screen pt-16">
      {/* Background Effects */}
      <div className="fixed inset-0 matrix-bg opacity-30"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-black mb-6">
            <span className="cyber-text">TECHNOLOGY</span>
            <span className="text-white"> PLATFORM</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Built on cutting-edge AI research and quantum computing principles, 
            NexusAI delivers enterprise-grade intelligence solutions
          </p>
        </div>

        {/* Feature Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <div
              key={feature.name}
              className={`cyber-card p-6 cursor-pointer transition-all duration-500 ${
                activeFeature === index ? 'border-cyan-400 scale-105' : 'border-cyan-500/30'
              }`}
              onClick={() => setActiveFeature(index)}
              onMouseEnter={() => setActiveFeature(index)}
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${feature.color} flex items-center justify-center mb-4`}>
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.name}</h3>
              <p className="text-gray-400 text-sm">{feature.description}</p>
              <div className={`mt-4 h-0.5 bg-gradient-to-r ${feature.color} transition-all duration-300 ${
                activeFeature === index ? 'w-full' : 'w-0'
              }`}></div>
            </div>
          ))}
        </div>

        {/* Active Feature Detail */}
        <div className="cyber-card p-8 mb-20 border border-cyan-400/30">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center mb-6">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${currentFeature.color} flex items-center justify-center mr-4`}>
                  <currentFeature.icon className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-black text-white mb-2">
                    {currentFeature.name}
                  </h2>
                  <div className="flex space-x-2">
                    {currentFeature.tech.map((tech) => (
                      <span key={tech} className="px-3 py-1 bg-cyan-400/10 text-cyan-400 rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                {currentFeature.description}
              </p>

              <div className="space-y-4">
                {currentFeature.capabilities.map((capability, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mr-3"></div>
                    <span className="text-gray-300">{capability}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center">
              <div className="relative">
                <div className="w-64 h-64 cyber-gradient rounded-full flex items-center justify-center pulse-glow">
                  <CpuChipIcon className="h-16 w-16 text-black" />
                </div>
                <div className="absolute inset-0 cyber-gradient rounded-full opacity-0 hover:opacity-20 blur-xl transition-opacity duration-300"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black mb-4">
            <span className="text-white">BUILT ON </span>
            <span className="cyber-text">CUTTING-EDGE TECH</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Leveraging the latest advancements in AI and quantum computing
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-20">
          {techStack.map((tech, index) => (
            <div key={tech.name} className="cyber-card p-4 text-center group hover:scale-110 transition-transform duration-300">
              <CommandLineIcon className="h-8 w-8 text-cyan-400 mx-auto mb-2" />
              <h4 className="text-white font-semibold text-sm mb-1">{tech.name}</h4>
              <p className="text-cyan-400 text-xs">{tech.category}</p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="cyber-card p-12 border border-cyan-500/50">
            <h2 className="text-3xl md:text-4xl font-black mb-6">
              READY TO <span className="cyber-text">DEPLOY AI</span>?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Start your quantum AI journey today with our enterprise-ready platform
            </p>
            <button className="cyber-button text-lg px-12 py-4">
              Schedule Tech Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;