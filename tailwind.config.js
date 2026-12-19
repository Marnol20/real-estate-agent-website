/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: '#171B1A',
        'charcoal-light': '#232826',
        gold: '#C5A875',
        'gold-dark': '#A88C5A',
        'gold-light': '#D9C39B',
        ivory: '#F5F3EE',
        'ivory-dark': '#EAE6DC',
        muted: '#777777',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        'luxury': '0.18em',
        'editorial': '0.08em',
      },
      transitionTimingFunction: {
        'luxury': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
