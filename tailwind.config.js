/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          900: "#050505", // Deep matte black
          800: "#0a0a0a", // Matte black
          700: "#121212", // Charcoal black
          600: "#1a1a1a", // Card background
          500: "#262626", // Borders & details
        },
        neon: {
          cyan: "#06b6d4",
          violet: "#8b5cf6",
          blue: "#3b82f6",
        },
        cream: {
          50: "#FCFAF2", // Base background cream
          100: "#F7F4EB", // Subdued section cream
          200: "#EFECE1", // Slightly darker warm cream
        },
        warm: {
          yellow: "#FFFBEB",
        },
        brand: {
          black: "#111111",      // Elegant matte black
          charcoal: "#222222",   // Secondary text/button state
          gold: "#C5A880",       // Faint gold accent
          gray: "#71717A",       // Slate text descriptions
          "light-gray": "#E4E4E7", // Borders
          "soft-gray": "#F4F4F5",  // Background cards hover
        }
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        heading: ["Outfit", "sans-serif"],
      },
      animation: {
        'pulse-slow': 'pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-cyan': 'glowCyan 2s ease-in-out infinite alternate',
        'glow-violet': 'glowViolet 2s ease-in-out infinite alternate',
        'fadeIn': 'fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        glowCyan: {
          '0%': { boxShadow: '0 0 5px rgba(6, 182, 212, 0.2), 0 0 10px rgba(6, 182, 212, 0.2)' },
          '100%': { boxShadow: '0 0 15px rgba(6, 182, 212, 0.6), 0 0 25px rgba(6, 182, 212, 0.4)' },
        },
        glowViolet: {
          '0%': { boxShadow: '0 0 5px rgba(139, 92, 246, 0.2), 0 0 10px rgba(139, 92, 246, 0.2)' },
          '100%': { boxShadow: '0 0 15px rgba(139, 92, 246, 0.6), 0 0 25px rgba(139, 92, 246, 0.4)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
