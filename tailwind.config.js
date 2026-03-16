/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#B10000", // Tibetan Red
        gold: "#D4AF37", // Gold
        background: "#F8FAFC",
        accent: {
          purple: "#6366F1",
          gold: "#D4AF37",
        }
      },
      boxShadow: {
        'glow-gold': '0 4px 20px rgba(212, 175, 55, 0.15)',
        'glow-red': '0 4px 20px rgba(177, 0, 0, 0.2)',
        'nav-glow': '0 10px 30px rgba(177, 0, 0, 0.15)',
      }
    },
  },
  plugins: [],
}
