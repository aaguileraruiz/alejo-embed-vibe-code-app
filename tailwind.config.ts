import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Generic Brand Colors - Easy to swap for a prospect's colors
        brand: {
          primary: "#6366f1", // Indigo-500 (Neutral SaaS primary)
          secondary: "#4f46e5", // Indigo-600 (Hover states)
          accent: "#f59e0b", // Amber-500 (Highlights/CTAs)
          bg: "#f8fafc", // Slate-50 (Neutral background)
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'], 
      },
    },
  },
  plugins: [],
};
export default config;