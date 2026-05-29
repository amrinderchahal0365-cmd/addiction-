import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#050505",
          soft: "#0D0D0D",
          card: "rgba(255,255,255,0.04)",
        },
        gold: {
          DEFAULT: "#D4AF37",
          soft: "#E7C66A",
          deep: "#A8862A",
        },
        amber: {
          luxe: "#FFB347",
        },
        accent: {
          orange: "#FF6B00",
        },
        ink: {
          DEFAULT: "#FFFFFF",
          muted: "#A1A1AA",
          dim: "#71717A",
        },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "sans-serif"],
      },
      fontSize: {
        hero: ["clamp(3rem, 9vw, 7.5rem)", { lineHeight: "0.92", letterSpacing: "-0.04em" }],
        display: ["clamp(2.25rem, 6vw, 5rem)", { lineHeight: "0.95", letterSpacing: "-0.03em" }],
      },
      backgroundImage: {
        "gold-radial":
          "radial-gradient(60% 60% at 50% 40%, rgba(212,175,55,0.25) 0%, rgba(255,107,0,0.10) 35%, rgba(0,0,0,0) 70%)",
        "gold-line":
          "linear-gradient(90deg, transparent 0%, rgba(212,175,55,0.6) 50%, transparent 100%)",
        "noise":
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.06 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
      },
      boxShadow: {
        "gold-glow": "0 0 0 1px rgba(212,175,55,0.15), 0 20px 60px -20px rgba(212,175,55,0.35)",
        "card-glow": "0 30px 80px -30px rgba(255,107,0,0.18), inset 0 0 0 1px rgba(255,255,255,0.06)",
      },
      keyframes: {
        floaty: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        shimmer: "shimmer 3.5s linear infinite",
        marquee: "marquee 40s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
