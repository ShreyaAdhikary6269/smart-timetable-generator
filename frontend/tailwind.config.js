/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2563EB',
        secondary: '#EC4899',
        accent: '#06B6D4',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #2563EB, #EC4899)',
        'gradient-secondary': 'linear-gradient(135deg, #EC4899, #06B6D4)',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
      },
      backdropBlur: {
        'md': '12px',
      },
    },
  },
  darkMode: 'class',
  plugins: [],
}
