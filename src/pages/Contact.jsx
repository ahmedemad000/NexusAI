import React, { useState } from 'react';
import { 
  EnvelopeIcon, 
  PhoneIcon, 
  MapPinIcon,
  ClockIcon,
  CpuChipIcon,
  CommandLineIcon
} from '@heroicons/react/24/outline';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Quantum message received! Our AI team will contact you within 24 hours.');
    setFormData({
      name: '',
      email: '',
      company: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  const contactInfo = [
    {
      icon: EnvelopeIcon,
      title: 'Quantum Communications',
      content: 'quantum@nexusai.com',
      description: 'Encrypted end-to-end messaging'
    },
    {
      icon: PhoneIcon,
      title: 'Neural Support',
      content: '+1 (555) 867-5309',
      description: '24/7 AI-powered assistance'
    },
    {
      icon: MapPinIcon,
      title: 'Quantum HQ',
      content: '1 Infinite Loop',
      description: 'Cupertino, CA 95014'
    },
    {
      icon: ClockIcon,
      title: 'Temporal Support',
      content: 'Always Available',
      description: 'Quantum timezone support'
    }
  ];

  const departments = [
    {
      name: 'Quantum Sales',
      description: 'AI solution consulting and deployment',
      icon: CpuChipIcon,
      response: '2 hours average response'
    },
    {
      name: 'Neural Support',
      description: 'Technical support and AI optimization',
      icon: CommandLineIcon,
      response: '15 minutes average response'
    },
    {
      name: 'Research Division',
      description: 'Custom AI model development',
      icon: CommandLineIcon,
      response: '24 hours for complex queries'
    }
  ];

  return (
    <div className="bg-black min-h-screen pt-16">
      {/* Background Effects */}
      <div className="fixed inset-0 matrix-bg opacity-30"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-black mb-6">
            <span className="cyber-text">QUANTUM</span>
            <span className="text-white"> CONNECT</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Ready to transform your business with AI? Our quantum team is standing by to architect your future.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Contact Information */}
          <div>
            <div className="cyber-card p-8 mb-8">
              <h2 className="text-3xl font-black text-white mb-6">
                Quantum <span className="cyber-text">Network</span>
              </h2>
              
              <div className="space-y-6 mb-8">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-start group hover:scale-105 transition-transform duration-300">
                    <div className="w-12 h-12 cyber-gradient rounded-lg flex items-center justify-center mr-4 flex-shrink-0 pulse-glow">
                      <item.icon className="h-6 w-6 text-black" />
                    </div>
                    <div>
                      <h3 className="font-black text-white text-lg mb-1">{item.title}</h3>
                      <p className="text-cyan-400 font-semibold">{item.content}</p>
                      <p className="text-gray-400 text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Trust Badges */}
              <div className="border-t border-cyan-500/30 pt-6">
                <h3 className="font-black text-white mb-4">Quantum Security</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  {[
                    'Quantum Encryption',
                    'Blockchain Verified',
                    'Zero Trust Architecture',
                    'SOC 2 Type II',
                    'GDPR Compliant',
                    'Military Grade'
                  ].map((badge, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                      <span className="text-gray-300">{badge}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Departments */}
            <div className="cyber-card p-6">
              <h3 className="text-xl font-black text-white mb-4">Quantum Departments</h3>
              <div className="space-y-4">
                {departments.map((dept, index) => (
                  <div key={index} className="flex items-center p-4 rounded-lg bg-cyan-400/5 border border-cyan-400/20 group hover:border-cyan-400/50 transition-all duration-300">
                    <dept.icon className="h-8 w-8 text-cyan-400 mr-4" />
                    <div className="flex-1">
                      <h4 className="font-semibold text-white">{dept.name}</h4>
                      <p className="text-gray-400 text-sm">{dept.description}</p>
                    </div>
                    <span className="text-cyan-400 text-sm font-semibold">{dept.response}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="cyber-card p-8 border border-cyan-400/30">
            <h2 className="text-3xl font-black text-white mb-2">
              Initiate <span className="cyber-text">Quantum Link</span>
            </h2>
            <p className="text-gray-400 mb-8">
              Our AI will route your message to the optimal quantum team member
            </p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-cyan-400 mb-2">
                    QUANTUM IDENTITY *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-black border border-cyan-400/30 rounded-lg focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-white placeholder-gray-500 transition-all duration-300"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-cyan-400 mb-2">
                    NEURAL ADDRESS *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-black border border-cyan-400/30 rounded-lg focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-white placeholder-gray-500 transition-all duration-300"
                    placeholder="your.email@quantum.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="company" className="block text-sm font-semibold text-cyan-400 mb-2">
                    QUANTUM ENTITY
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-black border border-cyan-400/30 rounded-lg focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-white placeholder-gray-500 transition-all duration-300"
                    placeholder="Your quantum organization"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-cyan-400 mb-2">
                    TEMPORAL LINK
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-black border border-cyan-400/30 rounded-lg focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-white placeholder-gray-500 transition-all duration-300"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-cyan-400 mb-2">
                  QUANTUM INQUIRY TYPE *
                </label>
                <select
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-black border border-cyan-400/30 rounded-lg focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-white transition-all duration-300"
                >
                  <option value="" className="bg-black">Select quantum path</option>
                  <option value="quantum-sales" className="bg-black">Quantum Sales</option>
                  <option value="neural-support" className="bg-black">Neural Support</option>
                  <option value="research-division" className="bg-black">Research Division</option>
                  <option value="custom-ai" className="bg-black">Custom AI Development</option>
                  <option value="partnership" className="bg-black">Quantum Partnership</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-cyan-400 mb-2">
                  QUANTUM MESSAGE *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-black border border-cyan-400/30 rounded-lg focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-white placeholder-gray-500 resize-vertical transition-all duration-300"
                  placeholder="Describe your quantum vision and AI requirements..."
                />
              </div>

              <button
                type="submit"
                className="w-full cyber-button py-4 px-6 text-lg font-black uppercase tracking-wider transform hover:scale-105 transition-transform duration-300"
              >
                Transmit Quantum Message
              </button>

              <p className="text-center text-cyan-400 text-sm font-semibold">
                🔒 Quantum encrypted • 24/7 AI monitoring • Instant neural routing
              </p>
            </form>
          </div>
        </div>

        {/* Global Presence */}
        <div className="cyber-card p-12 text-center border border-cyan-500/50">
          <h2 className="text-3xl md:text-4xl font-black mb-4">
            <span className="cyber-text">QUANTUM</span> GLOBAL NETWORK
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Operating across 15 quantum data centers worldwide with edge computing nodes in every major market
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { location: 'Silicon Valley', nodes: '15', status: 'Quantum Ready' },
              { location: 'London', nodes: '8', status: 'Neural Active' },
              { location: 'Tokyo', nodes: '12', status: 'AI Optimized' },
              { location: 'Singapore', nodes: '10', status: 'Edge Deployed' }
            ].map((hub, index) => (
              <div key={index} className="text-center group hover:scale-110 transition-transform duration-300">
                <div className="text-2xl font-black cyber-text mb-2">{hub.location}</div>
                <div className="text-white font-semibold">{hub.nodes} Quantum Nodes</div>
                <div className="text-green-400 text-sm font-semibold">{hub.status}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;