import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        carbon: "#0B0B0B",
        obsidian: "#111111",
        ivory: "#FFFFFF",
        ash: "#C5C5C5",
        saffron: "#C8872B",
        gold: "#D4AF37",
        olive: "#596B2D",
        cream: "#F7F4EC"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "ui-sans-serif", "system-ui"],
        display: ["var(--font-playfair)", "Playfair Display", "serif"]
      },
      boxShadow: {
        glow: "0 0 48px rgba(200, 135, 43, 0.22)",
        gold: "0 20px 90px rgba(212, 175, 55, 0.18)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) rotate(-1deg)" },
          "50%": { transform: "translate3d(0, -18px, 0) rotate(1deg)" }
        },
        shimmer: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(120%)" }
        },
        drift: {
          "0%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(18px, -22px, 0)" },
          "100%": { transform: "translate3d(0, 0, 0)" }
        },
        grain: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "25%": { transform: "translate(-2%, 1%)" },
          "50%": { transform: "translate(1%, -2%)" },
          "75%": { transform: "translate(2%, 2%)" }
        },
        wave: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        }
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        shimmer: "shimmer 2.8s ease-in-out infinite",
        drift: "drift 10s ease-in-out infinite",
        grain: "grain 8s steps(8) infinite",
        wave: "wave 18s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
