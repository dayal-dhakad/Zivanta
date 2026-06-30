import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#2A1F1B",
        muted: "#6E625B",
        cream: "#F9F7F2",
        sand: "#F4EFE7",
        burgundy: "#7D1F2D",
        gold: "#D4AF37",
        olive: "#6B7A45",
        saffron: "#C9873B",
        carbon: "#2A1F1B",
        obsidian: "#352923",
        ivory: "#FFFFFF",
        ash: "#8A7D75"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "ui-sans-serif", "system-ui"],
        display: ["var(--font-playfair)", "Playfair Display", "Georgia", "serif"]
      },
      boxShadow: {
        glow: "0 0 48px rgba(125, 31, 45, 0.13)",
        gold: "0 24px 90px rgba(106, 74, 48, 0.13)",
        product: "0 40px 80px rgba(73, 40, 31, 0.22)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) rotate(-1deg)" },
          "50%": { transform: "translate3d(0, -16px, 0) rotate(1deg)" }
        },
        floatSoft: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) rotate(0deg)" },
          "50%": { transform: "translate3d(10px, -14px, 0) rotate(4deg)" }
        },
        shimmer: {
          "0%": { transform: "translateX(-130%)" },
          "100%": { transform: "translateX(130%)" }
        },
        drift: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(16px, -20px, 0)" }
        },
        grain: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "25%": { transform: "translate(-2%, 1%)" },
          "50%": { transform: "translate(1%, -2%)" },
          "75%": { transform: "translate(2%, 2%)" }
        },
        ray: {
          "0%, 100%": { opacity: "0.2", transform: "rotate(-14deg) translateX(-3%)" },
          "50%": { opacity: "0.48", transform: "rotate(-10deg) translateX(3%)" }
        },
        wave: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        }
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "float-soft": "floatSoft 9s ease-in-out infinite",
        shimmer: "shimmer 2.8s ease-in-out infinite",
        drift: "drift 11s ease-in-out infinite",
        grain: "grain 8s steps(8) infinite",
        ray: "ray 9s ease-in-out infinite",
        wave: "wave 18s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
