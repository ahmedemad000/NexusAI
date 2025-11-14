/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        cyber: {
          cyan: '#00f3ff',
          purple: '#b967ff',
          blue: '#0066ff',
          green: '#00ff88',
          yellow: '#ffd700'
        }
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite alternate',
        'hologram': 'hologram 3s ease-in-out infinite',
        'scan': 'scan 2s linear infinite',
      },
      keyframes: {
        'pulse-glow': {
          'from': { 
            boxShadow: '0 0 20px rgba(0, 243, 255, 0.4)'
          },
          'to': { 
            boxShadow: '0 0 30px rgba(185, 103, 255, 0.6), 0 0 40px rgba(0, 243, 255, 0.4)'
          }
        },
        'hologram': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' }
        },
        'scan': {
          '0%': { top: '0%' },
          '100%': { top: '100%' }
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}