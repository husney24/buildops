/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        heading: ['"Outfit"', '"Plus Jakarta Sans"', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Fira Code', 'Courier New', 'monospace'],
      },
      borderRadius: {
        DEFAULT: '4px',
        sm: '2px',
        md: '5px',
        lg: '6px',
        xl: '6px',
        '2xl': '6px',
        '3xl': '6px',
      },
      colors: {
        brand: {
          50: '#FFF7ED',
          100: '#FFEDD5',
          200: '#FED7AA',
          300: '#FDBA74',
          400: '#FB923C',
          500: '#FF5E2B',
          600: '#EA4C15',
          700: '#C2370A',
          800: '#9A2B09',
          900: '#7C240A',
          amber: '#FFA03A',
        },
        ops: {
          bg: '#07080B',
          surface: '#0D0F16',
          card: '#11151F',
          cardHover: '#161B26',
          border: 'rgba(255, 255, 255, 0.08)',
          borderBright: 'rgba(255, 94, 43, 0.4)',
          orange: '#FF5E2B',
          amber: '#F59E0B',
          muted: '#94A3B8',
          white: '#FFFFFF',
        }
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
