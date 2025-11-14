import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-cyan-500/20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-black to-gray-900 opacity-90"></div>
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl"></div>
      <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Quantum Logo */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4 group">
              <div className="w-10 h-10 cyber-gradient rounded-lg flex items-center justify-center pulse-glow">
                <span className="text-black font-black text-sm">N</span>
              </div>
              <div className="ml-3">
                <div className="text-xl font-black cyber-text">NEXUSAI</div>
                <div className="text-cyan-400 text-sm font-semibold">QUANTUM EDITION</div>
              </div>
            </div>
            <p className="text-gray-400 mb-4 text-sm leading-relaxed">
              Transforming enterprises with quantum-inspired AI. Building the future of intelligent business automation.
            </p>
            <div className="flex space-x-4">
              {['Twitter', 'GitHub', 'LinkedIn', 'Discord'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm font-semibold"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Quantum Products */}
          <div>
            <h3 className="text-lg font-black text-cyan-400 mb-4">QUANTUM PRODUCTS</h3>
            <ul className="space-y-2">
              {['Neural Analytics', 'Quantum Automation', 'AI Insights', 'Blockchain Security', 'Edge Computing'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors duration-300 text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quantum Resources */}
          <div>
            <h3 className="text-lg font-black text-cyan-400 mb-4">QUANTUM RESOURCES</h3>
            <ul className="space-y-2">
              {['Quantum Docs', 'AI Research', 'Case Studies', 'Neural Network', 'Developer API'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors duration-300 text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quantum Legal */}
          <div>
            <h3 className="text-lg font-black text-cyan-400 mb-4">QUANTUM COMPLIANCE</h3>
            <ul className="space-y-2">
              {['Quantum Security', 'Privacy Shield', 'AI Ethics', 'GDPR', 'Terms of Service'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors duration-300 text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-cyan-500/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-cyan-400 text-sm font-semibold mb-4 md:mb-0">
            © 2024 NEXUSAI QUANTUM. All systems operational.
          </p>
          <div className="flex space-x-6">
            <span className="text-green-400 text-sm font-semibold flex items-center">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
              Quantum Secure
            </span>
            <span className="text-cyan-400 text-sm font-semibold flex items-center">
              <div className="w-2 h-2 bg-cyan-400 rounded-full mr-2"></div>
              99.99% Uptime
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;