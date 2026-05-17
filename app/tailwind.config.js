/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#5C15CC',
          'purple-deep': '#3A0B85',
          'purple-mid': '#4A11AB',
          'purple-soft': '#7634D9',
          orange: '#F15A24',
          'orange-deep': '#C73E0F',
          'orange-soft': '#FF7A48',
          teal: '#65C8D0',
          'teal-deep': '#3FA4AC',
          'teal-soft': '#8DDEE5',
          ink: '#0F0830',
          cream: '#FFF6EE',
          paper: '#FAF3FF',
        },
      },
      fontFamily: {
        display: ['Cairo', 'Tajawal', 'system-ui', 'sans-serif'],
        body: ['Tajawal', 'system-ui', 'sans-serif'],
        latin: ['"Archivo Black"', 'Cairo', 'sans-serif'],
        highlight: ['Rakkas', '"Reem Kufi Fun"', 'Cairo', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      fontSize: {
        'fs-eyebrow': '11.5px',
        'fs-small': '13.5px',
        'fs-body': '15.5px',
        'fs-lede': 'clamp(15px, 1.15vw, 17.5px)',
        'fs-h3': 'clamp(20px, 2.2vw, 26px)',
        'fs-h2': 'clamp(26px, 3.4vw, 48px)',
        'fs-h1-inner': 'clamp(30px, 4.0vw, 54px)',
        'fs-h1': 'clamp(34px, 4.6vw, 64px)',
      },
      borderRadius: {
        'brand-sm': '10px',
        brand: '16px',
        'brand-lg': '24px',
      },
      maxWidth: {
        container: '1240px',
      },
      boxShadow: {
        'brutal': '6px 6px 0 #0F0830',
        'brutal-sm': '4px 4px 0 #0F0830',
        'brutal-lg': '10px 10px 0 #0F0830',
        'brutal-orange': '6px 6px 0 #F15A24',
        'brutal-teal': '6px 6px 0 #65C8D0',
        'brutal-purple': '6px 6px 0 #5C15CC',
      },
      transitionTimingFunction: {
        'brand': 'cubic-bezier(.22,1,.36,1)',
        'brand-back': 'cubic-bezier(.34,1.56,.64,1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: {
          from: { opacity: 0, transform: 'translateY(20px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
