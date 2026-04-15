/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6366f1',
        secondary: '#ec4899',
        accent: '#10b981',
        background: '#0f172a',
        surface: '#1e293b',
        text: '#f8fafc',
        'text-dim': '#94a3b8',
      }
    },
  },
  plugins: [],
}
