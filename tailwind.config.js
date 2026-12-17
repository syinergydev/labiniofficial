/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        labini: { DEFAULT: '#1F3A93', 600: '#2748B5', 700: '#1A3180', 800: '#122262' },
        navy: '#0A1B4D',
        aqua: { DEFAULT: '#2AB7F5', 200: '#BFE8FB', 100: '#DDF2FD' },
        mist: '#EEF5FC',
        fog: '#F6F8FB',
        line: '#DCE6F2',
        ink: '#0F1F3D',
        slate2: '#4A5B78',
      },
      fontFamily: { sans: ['"Plus Jakarta Sans Variable"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'] },
      maxWidth: { page: '1280px' },
      borderRadius: { xl2: '28px' },
    },
  },
  plugins: [],
};
