import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dual-world CSS variable tokens
        surface: "var(--bg-base)",
        "surface-elevated": "var(--bg-elevated)",
        "surface-card": "var(--bg-card)",
        accent: "var(--accent-primary)",
        "accent-secondary": "var(--accent-secondary)",
        // Direct brand tokens
        dev: {
          bg: "#050505",
          elevated: "#0B0D0E",
          lime: "#CCFF00",
          cyan: "#00E5FF",
        },
        creator: {
          bg: "#0A0A0A",
          elevated: "#130D11",
          magenta: "#FF2E88",
          sunset: "#FF6B35",
        },
      },
      fontFamily: {
        sans: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        display: ["var(--font-bebas-neue)", "Impact", "sans-serif"],
        editorial: ["var(--font-editorial)", "Georgia", "serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      animation: {
        "marquee-left": "marquee-left 36s linear infinite",
        "marquee-right": "marquee-right 36s linear infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "spin-slow": "spin 24s linear infinite",
        "spin-reverse-slow": "spin-reverse 30s linear infinite",
        spotlight: "spotlight 2s ease .45s 1 forwards",
        "border-spin": "border-spin 4s linear infinite",
      },
      keyframes: {
        "marquee-left": {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-right": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        "spin-reverse": {
          "0%": { transform: "rotate(360deg)" },
          "100%": { transform: "rotate(0deg)" },
        },
        spotlight: {
          "0%": {
            opacity: "0",
            transform: "translate(-72%, -62%) scale(0.5)",
          },
          "100%": {
            opacity: "1",
            transform: "translate(-50%,-40%) scale(1)",
          },
        },
        "border-spin": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      boxShadow: {
        "dev-glow": "0 0 40px -10px rgba(204, 255, 0, 0.35)",
        "cyan-glow": "0 0 40px -10px rgba(0, 229, 255, 0.35)",
        "creator-glow": "0 0 40px -10px rgba(255, 46, 136, 0.4)",
        "sunset-glow": "0 0 40px -10px rgba(255, 107, 53, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
