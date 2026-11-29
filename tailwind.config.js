/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'deep-green': '#087B50',
        'forest-green': '#064E3B',
        'emerald': '#10A66A',
        'soft-mint': '#DDF3E5',
        'mint-canvas': '#F7FAF8',
        'vibrant-red': '#C62828',
        'soft-rose': '#FCE8E8',
        'main-text': '#24352D',
        'secondary-text': '#4F6B5D',
      },
      fontFamily: {
        'telugu': ['"Noto Sans Telugu"', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
