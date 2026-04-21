/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#facc15',
        secondary: '#1e293b',
        dark: '#0f172a',
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}