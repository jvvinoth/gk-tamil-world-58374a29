/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1B5E20',
        secondary: '#F4F1EA',
        accent: '#FF6F00',
        background: '#FDFCFA',
        surface: '#FFFFFF',
        text: '#1A1A1A',
        'text-muted': '#5D5D5D',
        border: '#E0DDD5',
        success: '#2E7D32',
      },
      fontFamily: {
        display: ['Outfit', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      letterSpacing: {
        tight: '-0.02em',
        tighter: '-0.01em',
      },
      lineHeight: {
        tight: '1.05',
      },
    },
  },
  plugins: [],
}
