export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Inter Tight"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          DEFAULT: '#0b0b0f',
          soft: '#16161d',
          muted: '#5c5c6b',
          faint: '#8d8d9c',
        },
        frost: {
          50: '#fbfbfd',
          100: '#f5f5f7',
          200: '#ececf0',
          300: '#dedee5',
          400: '#c6c6d0',
        },
        electric: '#0a84ff',
        grape: '#7c5cff',
        aqua: '#22d3ee',
        emerald2: '#10b981',
      },
      borderRadius: {
        xl: '16px',
        '2xl': '20px',
        '3xl': '24px',
        '4xl': '28px',
        '5xl': '36px',
      },
      boxShadow: {
        glass: '0 1px 1px rgba(255,255,255,0.6) inset, 0 8px 32px rgba(15,16,32,0.08)',
        lift: '0 24px 60px -18px rgba(15,16,32,0.28)',
        soft: '0 2px 10px rgba(15,16,32,0.06)',
        glow: '0 0 0 1px rgba(10,132,255,0.25), 0 12px 40px -8px rgba(10,132,255,0.45)',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(1.5deg)' },
        },
        drift: {
          '0%,100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '33%': { transform: 'translate3d(6%,-8%,0) scale(1.08)' },
          '66%': { transform: 'translate3d(-7%,5%,0) scale(0.95)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        drift: 'drift 22s ease-in-out infinite',
        shimmer: 'shimmer 1.8s infinite',
        marquee: 'marquee 32s linear infinite',
      },
    },
  },
  plugins: [],
};
