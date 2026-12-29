/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#000000',
        'near-black': '#080808',
        charcoal: '#111111',
        'blood-dark': '#380000',
        crimson: '#8B0000',
        'neon-red': '#FF1010',
        'glow-red': '#FF2020',
        muted: '#A0A0A0',
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Barlow Condensed"', 'sans-serif'],
        condensed: ['"Barlow Condensed"', '"Space Grotesk"', 'sans-serif'],
        heading: ['"Space Grotesk"', '"Inter"', 'sans-serif'],
        tech: ['"Rajdhani"', '"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulseSlow 4s ease-in-out infinite',
        'float-slow': 'floatSlow 8s ease-in-out infinite',
      },
      keyframes: {
        pulseSlow: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.04)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
