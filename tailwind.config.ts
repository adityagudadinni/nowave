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
        "sage-grey": {
          DEFAULT: "#A5A79B",
          dark: "#6E7065",
          text: "#4A4C43",
          mist: "#ECECE8",
        },
        "cream-beige": {
          DEFAULT: "#E8D2B5",
          light: "#F4E9DA",
          elevated: "#DFC39F",
        },
        burgundy: {
          DEFAULT: "#590907",
          hover: "#420605",
          ink: "#230807",
          caption: "#5C4A3E",
          blush: "#F5E6E6",
        },
        "border-editorial": "#C9B8A3",
        nowave: {
          bg: "#F4E9DA",
          card: "#E8D2B5",
          surface: "#FFFFFF",
          border: "#C9B8A3",
          parchment: "#230807",
          parchmentMuted: "#5C4A3E",
          brass: "#590907",
          brassHover: "#420605",
          wood: "#590907",
          woodDark: "#420605",
          crimson: "#A61C1C",
          crimsonGlow: "rgba(89, 9, 7, 0.35)",
          ambientWarm: "#E8D2B5",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Cormorant Garamond", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glowBurgundy: "0 12px 30px -6px rgba(89, 9, 7, 0.25)",
        glowBrass: "0 12px 30px -6px rgba(89, 9, 7, 0.22)",
        glowCrimson: "0 0 36px 4px rgba(89, 9, 7, 0.38)",
        glowWarm: "0 0 40px -5px rgba(232, 210, 181, 0.55)",
        editorialCard: "0 12px 32px -12px rgba(35, 8, 7, 0.12)",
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
