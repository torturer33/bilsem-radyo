/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#0f172a',  // slate-900
          secondary: '#1e293b', // slate-800
        },
        accent: {
          DEFAULT: '#ef4444',   // red-500
          glow: '#dc2626',      // red-600
          light: '#fca5a5',     // red-300
        },
        text: {
          primary: '#f8fafc',   // slate-50
          secondary: '#94a3b8', // slate-400
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
      }
    },
  },
  plugins: [],
}
