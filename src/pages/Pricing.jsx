import React, { useState } from 'react';
import { CheckIcon, StarIcon } from '@heroicons/react/24/outline';

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      name: 'QUANTUM STARTER',
      description: 'Perfect for startups exploring AI capabilities',
      monthlyPrice: 49,
      annualPrice: 39,
      features: [
        'Up to 10 team members',
        'Basic neural analytics',
        'Standard automation workflows',
        'Email support',
        '50GB neural storage',
        'Basic quantum reports',
        'API access (limited)'
      ],
      cta: 'Start Quantum Trial',
      popular: false,
      gradient: 'from-gray-600 to-gray-400'
    },
    {
      name: 'QUANTUM PRO',
      description: 'Advanced AI for growing enterprises',
      monthlyPrice: 149,
      annualPrice: 119,
      features: [
        'Up to 50 team members',
        'Advanced neural analytics',
        'Quantum workflow automation',
        'Priority 24/7 support',
        '500GB quantum storage',
        'Advanced AI reports',
        'Full API access',
        'Custom neural dashboards',
        'Blockchain security',
        'Edge computing nodes'
      ],
      cta: 'Launch Pro Platform',
      popular: true,
      gradient: 'from-cyan-400 to-blue-500'
    },
    {
      name: 'QUANTUM ENTERPRISE',
      description: 'Full quantum AI suite for large organizations',
      monthlyPrice: 499,
      annualPrice: 399,
      features: [
        'Unlimited team members',
        'Enterprise neural analytics',
        'Quantum decision automation',
        'Dedicated AI engineer',
        'Unlimited quantum storage',
        'Custom AI models',
        'Quantum API access',
        'White-label solutions',
        'Advanced blockchain security',
        'Global edge network',
        'Custom AI training',
        'Quantum SLA guarantee'
      ],
      cta: 'Contact Quantum Team',
      popular: false,
      gradient: 'from-purple-400 to-pink-500'
    }
  ];

  return (
    <div className="bg-black min-h-screen pt-16">
      {/* Background Effects */}
      <div className="fixed inset-0 matrix-bg opacity-30"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-black mb-6">
            <span className="cyber-text">QUANTUM</span>
            <span className="text-white"> PRICING</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            Choose your path to AI transformation. All plans include a 30-day quantum trial.
          </p>
          
          {/* Toggle */}
          <div className="flex items-center justify-center space-x-6 mb-12">
            <span className={`text-xl font-semibold ${!isAnnual ? 'text-cyan-400' : 'text-gray-500'}`}>
              Monthly
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative inline-flex h-8 w-16 flex-shrink-0 cursor-pointer rounded-full border-2 border-cyan-500 bg-cyan-500/20 transition-colors duration-200 ease-in-out focus:outline-none"
              role="switch"
            >
              <span
                className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-cyan-400 shadow-lg transition duration-200 ease-in-out ${
                  isAnnual ? 'translate-x-8' : 'translate-x-0'
                }`}
              />
            </button>
            <div className="flex items-center space-x-2">
              <span className={`text-xl font-semibold ${isAnnual ? 'text-cyan-400' : 'text-gray-500'}`}>
                Annual
              </span>
              <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-bold">
                SAVE 20%
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-20">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`cyber-card p-8 relative transition-all duration-500 hover:scale-105 ${
                plan.popular ? 'border-cyan-400 shadow-2xl' : 'border-cyan-500/30'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="cyber-gradient text-black px-6 py-2 rounded-full text-sm font-black uppercase tracking-wider flex items-center">
                    <StarIcon className="w-4 h-4 mr-2" />
                    Most Advanced
                  </span>
                </div>
              )}
              
              {/* Plan Header */}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-black text-white mb-3">
                  {plan.name}
                </h3>
                <p className="text-gray-400 mb-6">{plan.description}</p>
                
                <div className="mb-4">
                  <span className="text-5xl font-black bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                    ${isAnnual ? plan.annualPrice : plan.monthlyPrice}
                  </span>
                  <span className="text-gray-400 text-lg">/month</span>
                </div>
                {isAnnual && (
                  <p className="text-green-400 text-sm font-semibold">
                    Billed annually (${plan.annualPrice * 12})
                  </p>
                )}
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <CheckIcon className="h-5 w-5 text-cyan-400 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                className={`w-full py-4 px-6 rounded-lg font-black text-lg uppercase tracking-wider transition-all duration-300 ${
                  plan.popular
                    ? 'cyber-button'
                    : 'cyber-border text-cyan-400 hover:bg-cyan-400/10'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Enterprise Section */}
        <div className="cyber-card p-12 text-center border border-purple-500/50 mb-20">
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            <span className="cyber-text">CUSTOM QUANTUM</span>
            <span className="text-white"> SOLUTIONS</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Need something beyond our standard plans? We build custom AI solutions for Fortune 500 companies and government agencies.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left max-w-4xl mx-auto">
            {[
              'Custom AI Model Development',
              'Quantum Computing Integration',
              'Blockchain Security Systems',
              'Edge Computing Networks',
              'Real-time Analytics Platforms',
              'AI Governance Frameworks'
            ].map((feature, index) => (
              <div key={index} className="flex items-center">
                <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                <span className="text-gray-300">{feature}</span>
              </div>
            ))}
          </div>
          <button className="cyber-button mt-8 px-12 py-4 text-lg">
            Request Custom Solution
          </button>
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-black text-center text-white mb-12">
            QUANTUM <span className="cyber-text">QUESTIONS</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                question: "How does the quantum trial work?",
                answer: "Get full platform access for 30 days. No credit card required. Experience all quantum features risk-free."
              },
              {
                question: "Can I upgrade or downgrade?",
                answer: "Yes, change plans instantly. Your data and configurations migrate seamlessly between quantum tiers."
              },
              {
                question: "What quantum security measures are in place?",
                answer: "Bank-level encryption, quantum-resistant algorithms, and blockchain-based data integrity verification."
              },
              {
                question: "Do you offer AI training?",
                answer: "Yes, all enterprise plans include comprehensive AI training and dedicated quantum support engineers."
              }
            ].map((faq, index) => (
              <div key={index} className="cyber-card p-6 group hover:border-cyan-400/50 transition-all duration-300">
                <h3 className="text-lg font-bold text-cyan-400 mb-3 group-hover:text-cyan-300 transition-colors">
                  {faq.question}
                </h3>
                <p className="text-gray-400">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;