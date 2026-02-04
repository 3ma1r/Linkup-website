import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#4C6FFF",
          dark: "#3B57F2",
          soft: "#9FB4FF"
        }
      },
      boxShadow: {
        glow: "0 0 40px rgba(76, 111, 255, 0.35)",
        soft: "0 20px 60px rgba(15, 23, 42, 0.35)"
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(60% 60% at 70% 40%, rgba(76,111,255,0.25), transparent 60%)",
        "ring-glow":
          "radial-gradient(circle at center, rgba(255,255,255,0.08), transparent 60%)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(-0.6deg)" },
          "50%": { transform: "translateY(-6px) rotate(0.6deg)" }
        },
        ring: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" }
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "0.85" }
        }
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        ring: "ring 26s linear infinite",
        pulseGlow: "pulseGlow 5s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
