import React, { useState, useEffect } from 'react';

const Testimonials = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      name: 'Dr. Sarah Chen',
      position: 'Chief AI Officer, TechNova',
      company: 'TechNova',
      image: '👩‍💻',
      content: 'NexusAI Quantum transformed our data analytics pipeline. We achieved 47% faster insights and reduced operational costs by 35% within the first quarter.',
      stats: '47% faster insights, 35% cost reduction',
      gradient: 'from-cyan-400 to-blue-500'
    },
    {
      name: 'Marcus Rodriguez',
      position: 'VP Operations, GlobalFin',
      company: 'GlobalFin',
      image: '👨‍💼',
      content: 'The quantum automation features eliminated 200+ hours of manual work monthly. Our team now focuses on strategic initiatives instead of repetitive tasks.',
      stats: '200+ hours saved monthly',
      gradient: 'from-purple-400 to-pink-500'
    },
    {
      name: 'Dr. Elena Petrova',
      position: 'Head of Research, BioGen Labs',
      company: 'BioGen Labs',
      image: '👩‍🔬',
      content: 'As a research institution, NexusAI Quantum accelerated our drug discovery process by 60%. The neural analytics uncovered patterns we had missed for years.',
      stats: '60% faster research cycles',
      gradient: 'from-green-400 to-cyan-500'
    },
    {
      name: 'James Thompson',
      position: 'CTO, SecureBank',
      company: 'SecureBank',
      image: '👨‍🎓',
      content: 'The blockchain security and quantum encryption gave us the confidence to migrate our entire banking analytics to the cloud. Zero security incidents in 18 months.',
      stats: '100% security record',
      gradient: 'from-yellow-400 to-orange-500'
    }
  ];

  const caseStudies = [
    {
      title: 'Quantum Retail Transformation',
      company: 'Global Retail Chain - $50B Revenue',
      challenge: 'Legacy systems causing 40% inventory waste and poor customer insights across 500+ locations.',
      solution: 'Deployed NexusAI Quantum for real-time inventory optimization and customer behavior prediction.',
      results: [
        '62% reduction in inventory waste',
        '28% increase in customer satisfaction',
        '$45M annual cost savings',
        'Real-time supply chain visibility'
      ],
      gradient: 'from-cyan-400 to-blue-500'
    },
    {
      title: 'AI-Driven Healthcare Breakthrough',
      company: 'National Healthcare Provider',
      challenge: 'Manual patient data analysis causing 3-week delays in treatment recommendations and diagnosis.',
      solution: 'Implemented NexusAI neural analytics for instant patient pattern recognition and treatment optimization.',
      results: [
        '92% faster diagnosis',
        '45% improvement in treatment accuracy',
        '30% reduction in operational costs',
        'AI-assisted surgical planning'
      ],
      gradient: 'from-purple-400 to-pink-500'
    }
  ];

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <div className="bg-black min-h-screen pt-16">
      {/* Background Effects */}
      <div className="fixed inset-0 matrix-bg opacity-30"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-black mb-6">
            <span className="cyber-text">QUANTUM</span>
            <span className="text-white"> IMPACT</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            See how industry leaders are achieving breakthrough results with NexusAI Quantum technology
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="mb-20">
          <div className="cyber-card p-8 md:p-12 border border-cyan-400/30 relative overflow-hidden">
            {/* Animated Background */}
            <div className={`absolute inset-0 bg-gradient-to-br ${testimonials[activeTestimonial].gradient} opacity-5`}></div>
            
            <div className="relative z-10 text-center">
              <div className="text-6xl mb-6 transform hover:scale-110 transition-transform duration-300">
                {testimonials[activeTestimonial].image}
              </div>
              
              <div className="mb-6">
                <div className="text-2xl font-black text-white mb-2">
                  {testimonials[activeTestimonial].name}
                </div>
                <div className="text-cyan-400 mb-2">
                  {testimonials[activeTestimonial].position}
                </div>
                <div className="text-lg font-semibold cyber-text">
                  {testimonials[activeTestimonial].stats}
                </div>
              </div>
              
              <blockquote className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed italic">
                "{testimonials[activeTestimonial].content}"
              </blockquote>
            </div>

            {/* Carousel Controls */}
            <div className="flex justify-center mt-8 space-x-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === activeTestimonial
                      ? 'bg-cyan-400 w-8'
                      : 'bg-cyan-400/30 hover:bg-cyan-400/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Case Studies */}
        <div className="mb-20">
          <h2 className="text-4xl font-black text-center text-white mb-12">
            <span className="cyber-text">QUANTUM</span> CASE STUDIES
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {caseStudies.map((study, index) => (
              <div key={index} className="cyber-card overflow-hidden group hover:scale-105 transition-all duration-500">
                <div className={`bg-gradient-to-r ${study.gradient} p-6 text-white`}>
                  <h3 className="text-xl font-black mb-2">{study.title}</h3>
                  <p className="text-blue-100 font-semibold">{study.company}</p>
                </div>
                <div className="p-6">
                  <div className="mb-6">
                    <h4 className="font-bold text-cyan-400 mb-2 text-lg">CHALLENGE</h4>
                    <p className="text-gray-300">{study.challenge}</p>
                  </div>
                  <div className="mb-6">
                    <h4 className="font-bold text-cyan-400 mb-2 text-lg">QUANTUM SOLUTION</h4>
                    <p className="text-gray-300">{study.solution}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-cyan-400 mb-2 text-lg">BREAKTHROUGH RESULTS</h4>
                    <ul className="space-y-3">
                      {study.results.map((result, resultIndex) => (
                        <li key={resultIndex} className="flex items-center text-gray-300">
                          <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Metrics */}
        <div className="cyber-card p-12 text-center border border-cyan-500/50">
          <h2 className="text-3xl md:text-4xl font-black mb-8">
            TRUSTED BY <span className="cyber-text">QUANTUM</span> LEADERS
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '500+', label: 'Quantum Deployments', sub: 'Global enterprises' },
              { number: '99.99%', label: 'Platform Uptime', sub: 'Quantum SLA' },
              { number: '4.8/5', label: 'Customer Rating', sub: 'AI Excellence' },
              { number: '2.1x', label: 'Avg. ROI', sub: 'First year' }
            ].map((metric, index) => (
              <div key={index} className="text-center group hover:scale-110 transition-transform duration-300">
                <div className="text-3xl md:text-4xl font-black cyber-text mb-2">
                  {metric.number}
                </div>
                <div className="text-white font-semibold mb-1">{metric.label}</div>
                <div className="text-cyan-400 text-sm">{metric.sub}</div>
              </div>
            ))}
          </div>
          
          {/* CTA */}
          <div className="mt-12 pt-8 border-t border-cyan-500/30">
            <h3 className="text-2xl font-black text-white mb-4">
              READY TO JOIN THE <span className="cyber-text">QUANTUM REVOLUTION</span>?
            </h3>
            <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
              See what NexusAI Quantum can do for your organization. Schedule a personalized demo with our quantum specialists.
            </p>
            <button className="cyber-button text-lg px-12 py-4">
              Schedule Quantum Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;