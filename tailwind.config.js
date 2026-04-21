/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Cabinet Grotesk"', '"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        brand: {
          50:  '#fdf8f3',
          100: '#faf0e4',
          200: '#f4dfc4',
          300: '#eac99a',
          400: '#dea96b',
          500: '#c8833a',
          600: '#b3692a',
          700: '#945221',
          800: '#78421e',
          900: '#62371d',
          950: '#341a0c',
        },
        sage: {
          50:  '#f4f7f4',
          100: '#e5ede6',
          200: '#ccdace',
          300: '#a5bfa9',
          400: '#759e7b',
          500: '#527e59',
          600: '#3f6346',
          700: '#334f39',
          800: '#2b3f30',
          900: '#243529',
          950: '#121d15',
        },
        stone: {
          25:  '#fdfcfb',
        },
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'card':    '0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.06)',
        'card-hover': '0 8px 30px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.08)',
        'brand':   '0 4px 24px rgba(200,131,58,0.30)',
        'brand-lg':'0 8px 40px rgba(200,131,58,0.35)',
        'inner-sm':'inset 0 1px 3px rgba(0,0,0,0.08)',
        'glow':    '0 0 0 3px rgba(200,131,58,0.20)',
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition:  '200% 0' },
        },
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%':   { opacity: '0', transform: 'scale(0.92)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideRight: {
          '0%':   { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        pulse: {
          '0%,100%': { opacity: '1' },
          '50%':     { opacity: '0.5' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'shimmer':    'shimmer 1.8s linear infinite',
        'fade-up':    'fadeUp 0.5s ease forwards',
        'scale-in':   'scaleIn 0.4s ease forwards',
        'slide-right':'slideRight 0.3s ease forwards',
        'float':      'float 4s ease-in-out infinite',
        'pulse-slow': 'pulse 2.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
