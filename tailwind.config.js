/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Khushi Hearing Aid – calm medical palette
        khushi: {
          background: '#F7F3EC', // warm ivory base
          surface: '#FFFFFF', // clean cards
          glass: 'rgba(255,255,255,0.7)',
          outline: 'rgba(204, 193, 173, 0.5)', // soft warm border
          text: '#272727', // soft charcoal
          mute: '#5F6368',
          teal: '#2A9CA9', // medical-tech accent
          tealSoft: '#D2EEF1',
          indigo: '#4B63B5', // subtle depth accent
          gold: '#D8B77A', // pale trust highlight
          danger: '#B25757',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        hindi: ['Noto Sans Devanagari', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        glass: '22px',
      },
      boxShadow: {
        'glass-soft': '0 18px 45px rgba(15, 23, 42, 0.08)',
        'glass-inner': 'inset 0 0 0 1px rgba(255,255,255,0.45)',
      },
      backdropBlur: {
        glass: '24px',
      },
      transitionTimingFunction: {
        calm: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'),
  ],
}
