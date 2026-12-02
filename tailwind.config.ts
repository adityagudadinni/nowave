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
        sage: {
          DEFAULT: "#87A96B",
          dark: "#6C8B53",
          text: "#496335",
          tint: "#EEF3E8",
        },
        walnut: {
          DEFAULT: "#5A3E2B",
          deep: "#2E1E14",
          rich: "#3B271A",
          muted: "#7A5A43",
        },
        "amber-glow": {
          DEFAULT: "#D5851F",
          hover: "#B86F16",
          tint: "#FDF3E4",
        },
        cream: "#F7F3EC",
        canvas: "#F7F3EC",
        "canvas-alt": "#EFE8DC",
        "border-warm": "#DDD2C2",
        nowave: {
          bg: "#F7F3EC",
          card: "#EFE8DC",
          surface: "#FFFFFF",
          border: "#DDD2C2",
          parchment: "#2E1E14",
          parchmentMuted: "#7A5A43",
          brass: "#D5851F",
          brassHover: "#B86F16",
          wood: "#5A3E2B",
          woodDark: "#3B271A",
          crimson: "#C62828",
          crimsonGlow: "rgba(198, 40, 40, 0.35)",
          ambientWarm: "#D5851F",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Cormorant Garamond", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glowBrass: "0 10px 30px -5px rgba(213, 133, 31, 0.25)",
        glowAmber: "0 10px 30px -5px rgba(213, 133, 31, 0.25)",
        glowCrimson: "0 0 35px 4px rgba(198, 40, 40, 0.38)",
        glowWarm: "0 0 40px -5px rgba(213, 133, 31, 0.25)",
        warmCard: "0 12px 32px -12px rgba(46, 30, 20, 0.12)",
      },
      animation: {
        "pulse-subtle": "pulseSubtle 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        pulseSubtle: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.85" },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
