import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: "#fffdf0",
          100: "#fff9d6",
          200: "#ffefad",
          300: "#ffde75",
          400: "#ffc83d",
          500: "#f9a61a",
          600: "#e28413",
          700: "#bc6112",
          800: "#984c15",
          900: "#7d3f16",
          DEFAULT: "#D4AF37", // Classic Gold
        },
        emerald: {
          950: "#022c22",
          DEFAULT: "#064e3b",
        },
      },
      backgroundImage: {
        'aurora-gold': 'radial-gradient(circle at 50% -20%, rgba(212, 175, 55, 0.15), transparent 80%)',
        'aurora-green': 'radial-gradient(circle at 50% -20%, rgba(16, 185, 129, 0.1), transparent 80%)',
      },
    },
  },
  plugins: [],
};
export default config;
