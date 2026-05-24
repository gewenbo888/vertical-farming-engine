import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // biological void — the dark, humid substrate every grow-room is sealed against
        ink: {
          950: "#04080a",
          900: "#070d0f",
          800: "#0c161a",
          700: "#142228",
          600: "#1d3138",
          500: "#2b4750",
        },
        // chlorophyll leaf-green — life, growth, the primary signal of a living system
        leaf: {
          600: "#15a866",
          500: "#37e08a",
          400: "#6cf0ad",
          300: "#a6f8cf",
        },
        // LED grow-light spectrum — the violet-magenta of an indoor farm's photon engine
        spectrum: {
          600: "#9a3fe0",
          500: "#c46bff",
          400: "#d9a0ff",
          300: "#ecceff",
        },
        // nutrient water — the cyan of circulating hydroponic solution
        aqua: {
          600: "#1397b0",
          500: "#2ad2dd",
          400: "#5fe6ee",
          300: "#a3f2f6",
        },
        // solar / harvest — the gold of energy, sun, and yield
        solar: {
          600: "#c8870c",
          500: "#f5b329",
          400: "#ffcf5e",
          300: "#ffe49a",
        },
        // cool botanical neutrals — text on biological ink
        ghost: {
          50: "#f3f9f6",
          100: "#e4efe9",
          200: "#bdccc4",
          300: "#889990",
          500: "#586b62",
          700: "#2a3a33",
        },
      },
      fontFamily: {
        display: ['"Sora"', "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ['"Manrope"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
        zh: ['"Noto Sans SC"', "sans-serif"],
      },
      boxShadow: {
        panel: "inset 0 1px 0 rgba(166,248,207,0.06), 0 24px 60px -28px rgba(0,0,0,0.94)",
        glow: "0 0 40px -8px rgba(55,224,138,0.55)",
        glowspectrum: "0 0 36px -8px rgba(196,107,255,0.5)",
        glowaqua: "0 0 36px -8px rgba(42,210,221,0.5)",
        glowsolar: "0 0 36px -8px rgba(245,179,41,0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
