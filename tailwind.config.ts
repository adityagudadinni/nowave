import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        nowave: {
          bg: "#0A0A0A", // Obsidian matte dark
          card: "#141414", // Deep charcoal
          surface: "#1C1B1A", // Warm charcoal
          border: "#2A2928", // Subtle border
          parchment: "#FAF7F2", // Ivory warm
          parchmentMuted: "#C8C4BC",
          brass: "#C59B43", // Brushed antique brass/gold
          brassHover: "#D8AD55",
          wood: "#3E2723", // Channapatna walnut wood
          woodDark: "#261714",
          crimson: "#DC2626", // Service alert crimson
          crimsonGlow: "rgba(220, 38, 38, 0.45)",
          ambientWarm: "#FFB067", // Cozy ambient candlelight
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Cormorant Garamond", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glowBrass: "0 0 35px -5px rgba(197, 155, 67, 0.3)",
        glowCrimson: "0 0 45px 5px rgba(220, 38, 38, 0.55)",
        glowWarm: "0 0 40px -5px rgba(255, 176, 103, 0.45)",
      },
      animation: {
        'pulse-subtle': 'pulseSubtle 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.85' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
