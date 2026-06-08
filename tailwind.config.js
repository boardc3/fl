/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        foxlane: {
          orange: '#D65A3B',
          'orange-dark': '#bf4a2d',
          charcoal: '#35302D',
          ink: '#2C2825',
          cream: '#F3F0E9',
          linen: '#EEEDE6',
          suede: '#594339',
          taupe: '#BCB6AA',
          muted: '#8A847C',
          gray: '#4a443e',
          slate: '#4C4C52',
        },
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'Times New Roman', 'serif'],
        body: ['"Source Serif 4"', 'Georgia', 'serif'],
        sans: ['Montserrat', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        label: '0.2em',
        'label-wide': '0.28em',
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        30: '7.5rem',
      },
      maxWidth: {
        '7xl': '80rem',
        '8xl': '90rem',
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.16, 1, 0.3, 1)',
        'out-expo': 'cubic-bezier(0.19, 1, 0.22, 1)',
      },
      transitionDuration: {
        400: '400ms',
        600: '600ms',
        800: '800ms',
        900: '900ms',
      },
      boxShadow: {
        luxury: '0 24px 64px -16px rgba(53, 48, 45, 0.18)',
        'luxury-lg': '0 32px 80px -20px rgba(53, 48, 45, 0.22)',
        glow: '0 8px 32px -4px rgba(214, 90, 59, 0.4)',
        'glow-lg': '0 12px 48px -8px rgba(214, 90, 59, 0.5)',
      },
      keyframes: {
        'scroll-line': {
          '0%, 100%': { transform: 'scaleY(0)', transformOrigin: 'top' },
          '50%': { transform: 'scaleY(1)', transformOrigin: 'top' },
          '51%': { transformOrigin: 'bottom' },
          '100%': { transform: 'scaleY(0)', transformOrigin: 'bottom' },
        },
        'ken-burns': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        'scroll-line': 'scroll-line 2.2s ease-in-out infinite',
        'ken-burns': 'ken-burns 18s ease-out forwards',
        float: 'float 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
