/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        background: '#0A0A0A',
        surface: {
          DEFAULT: '#171717',
          hover: '#262626',
        },
        border: '#404040',
        primary: {
          DEFAULT: '#6366f1', // Indigo 500
          hover: '#4f46e5',   // Indigo 600
          foreground: '#ffffff',
        },
        secondary: {
          DEFAULT: '#A1A1AA',
          foreground: '#ffffff',
        },
        accent: {
          DEFAULT: '#8b5cf6', // Violet 500
          hover: '#7c3aed',
        }
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(to right, #6366f1, #8b5cf6)',
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
