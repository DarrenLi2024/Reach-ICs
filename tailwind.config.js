/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'marquee': 'marquee 30s linear infinite',
        'marquee-reverse': 'marquee 25s linear infinite reverse',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'map-ripple': 'mapRipple 2.8s ease-out infinite',
        'map-breathe': 'mapBreathe 2.8s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(72,191,228,0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(72,191,228,0.1)' },
        },
        mapRipple: {
          '0%': { transform: 'scale(0.65)', opacity: '0.75' },
          '85%, 100%': { transform: 'scale(1.8)', opacity: '0' },
        },
        mapBreathe: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(0.88)', opacity: '0.8' },
        },
      },
    },
  },
  plugins: [],
}
