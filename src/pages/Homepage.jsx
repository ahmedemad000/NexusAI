import React from 'react';
import { Link } from 'react-router-dom';
import {
  ChartBarIcon,
  CogIcon,
  LightBulbIcon,
  ShieldCheckIcon,
  RocketLaunchIcon,
  CloudArrowUpIcon,
} from '@heroicons/react/24/outline';

const Homepage = () => {
  const features = [
    {
      name: 'Neural Analytics',
      description: 'Deep learning algorithms that evolve with your data patterns',
      icon: ChartBarIcon,
      color: 'from-cyan-400 to-blue-500'
    },
    {
      name: 'Quantum Automation',
      description: 'AI-driven workflow automation that learns and optimizes itself',
      icon: CogIcon,
      color: 'from-purple-400 to-pink-500'
    },
    {
      name: 'Cognitive Insights',
      description: 'Predictive analytics that anticipate market trends and opportunities',
      icon: LightBulbIcon,
      color: 'from-green-400 to-cyan-500'
    },
    {
      name: 'Blockchain Security',
      description: 'Decentralized security protocols with quantum-resistant encryption',
      icon: ShieldCheckIcon,
      color: 'from-yellow-400 to-orange-500'
    },
    {
      name: 'Hyper Deployment',
      description: 'Instant cloud deployment with auto-scaling infrastructure',
      icon: RocketLaunchIcon,
      color: 'from-red-400 to-pink-500'
    },
    {
      name: 'Edge Computing',
      description: 'Distributed AI processing for real-time decision making',
      icon: CloudArrowUpIcon,
      color: 'from-indigo-400 to-purple-500'
    },
  ];

  const trustBadges = [
    { name: 'Quantum Safe', icon: '🔐', desc: 'Quantum-resistant encryption' },
    { name: '99.99% Uptime', icon: '⚡', desc: 'Guaranteed reliability' },
    { name: 'Zero Trust', icon: '🛡️', desc: 'Military-grade security' },
    { name: 'AI Ethics', icon: '🧠', desc: 'Ethical AI framework' },
  ];

  return (
    <div className="bg-black min-h-screen">
      {/* Animated Background */}
      <div className="fixed inset-0 matrix-bg opacity-40"></div>
      <div className="fixed inset-0 grid-pattern opacity-20"></div>
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          {/* Animated Title */}
          <div className="mb-8">
            <div className="inline-block">
              <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
                <span className="cyber-text bg-clip-text text-transparent">
                  TRANSFORM
                </span>
                <br />
                <span className="text-white">YOUR BUSINESS</span>
                <br />
                <span className="cyber-text bg-clip-text text-transparent">
                  WITH QUANTUM AI
                </span>
              </h1>
            </div>
          </div>

          {/* Animated Subtitle */}
          <div className="hologram-effect rounded-2xl p-8 mb-8 border border-cyan-500/30">
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              <span className="text-cyan-400 font-semibold">NexusAI Quantum</span> leverages 
              cutting-edge artificial intelligence and quantum computing principles to deliver 
              unprecedented business intelligence and automation capabilities.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                to="/pricing"
                className="cyber-button text-lg px-12 py-4 relative group"
              >
                <span className="relative z-10">Launch Quantum Trial</span>
                <div className="absolute inset-0 cyber-gradient rounded-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </Link>
              <Link
                to="/features"
                className="cyber-border text-lg px-12 py-4 rounded-lg font-semibold text-cyan-400 hover:bg-cyan-400/10 transition-all duration-300 group"
              >
                <span className="relative z-10">Explore Technology</span>
              </Link>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <div className="w-6 h-10 border-2 border-cyan-400 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-cyan-400 rounded-full mt-2 animate-bounce"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {trustBadges.map((badge, index) => (
              <div 
                key={index} 
                className="cyber-card p-6 text-center group hover:scale-105 transition-transform duration-300"
              >
                <div className="text-3xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {badge.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{badge.name}</h3>
                <p className="text-cyan-400 text-sm">{badge.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              <span className="cyber-text">QUANTUM</span> 
              <span className="text-white"> CAPABILITIES</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Harness the power of next-generation AI technology designed for the enterprise of tomorrow
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={feature.name}
                className="cyber-card p-8 group hover:scale-105 transition-all duration-500 scan-line"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-6 transform group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors duration-300">
                  {feature.name}
                </h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                <div className="mt-4 w-0 group-hover:w-12 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="cyber-card p-12 border border-cyan-500/50 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl"></div>
            
            <h2 className="text-3xl md:text-4xl font-black mb-6">
              READY FOR <span className="cyber-text">QUANTUM LEAP</span>?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join the AI revolution and transform your business with technology that thinks ahead
            </p>
            <Link
              to="/pricing"
              className="cyber-button text-lg px-12 py-4 inline-block transform hover:scale-105 transition-transform duration-300"
            >
              Begin Transformation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Homepage;