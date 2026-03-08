import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-outfit)", "system-ui", "sans-serif"],
      },
      colors: {
        totonPink: {
          DEFAULT: "#F8C8DC",
          dark: "#E8B4BC",
          soft: "#FFB6C1",
        },
        totonGold: {
          DEFAULT: "#D4AF37",
          warm: "#B76E79",
          dark: "#C9A227",
        },
        totonMint: {
          DEFAULT: "#A8DADC",
          light: "#98FB98",
        },
        cream: "#F5F5DC",
        creamDark: "#F5F0E8",
        charcoal: "#333333",
        offwhite: "#FFFFFF",
      },
      boxShadow: {
        aesthetic: "0 4px 24px -4px rgba(248, 200, 220, 0.25), 0 8px 16px -6px rgba(212, 175, 55, 0.1)",
        soft: "0 2px 16px -4px rgba(0, 0, 0, 0.08)",
        card: "0 8px 32px -8px rgba(248, 200, 220, 0.25)",
        cardHover: "0 20px 48px -12px rgba(212, 175, 55, 0.2)",
        glow: "0 0 40px -8px rgba(248, 200, 220, 0.3)",
      },
      borderRadius: {
        aesthetic: "1.25rem",
        pill: "9999px",
      },
      backgroundImage: {
        "gradient-aesthetic": "linear-gradient(135deg, #FFFFFF 0%, #F8C8DC 30%, #F5F5DC 70%, #FFFFFF 100%)",
        "gradient-hero": "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(248,200,220,0.2) 50%, rgba(0,0,0,0.85) 100%)",
        "gradient-mesh": "linear-gradient(135deg, #F5F5DC 0%, #F8C8DC 25%, #A8DADC 50%, #F8C8DC 75%, #F5F5DC 100%)",
        "gradient-radial": "radial-gradient(ellipse at 50% 0%, rgba(248,200,220,0.2) 0%, transparent 55%)",
        "gradient-text": "linear-gradient(135deg, #B76E79 0%, #D4AF37 50%, #E8B4BC 100%)",
        "gradient-border": "linear-gradient(135deg, #F8C8DC, #D4AF37, #A8DADC)",
        "gradient-btn": "linear-gradient(135deg, #F8C8DC 0%, #E8B4BC 50%, #B76E79 100%)",
        "gradient-btn-hover": "linear-gradient(135deg, #E8B4BC 0%, #F8C8DC 50%, #B76E79 100%)",
      },
      backgroundSize: {
        "200": "200% 200%",
        "300": "300% 300%",
      },
      animation: {
        "fade-in": "fadeIn 0.7s ease-out forwards",
        "fade-in-up": "fadeInUp 0.6s ease-out forwards",
        "slide-up": "slideUp 0.6s ease-out forwards",
        "gradient-shift": "gradientShift 8s ease infinite",
        "float": "float 6s ease-in-out infinite",
        "pulse-soft": "pulseSoft 3s ease-in-out infinite",
        "shimmer": "shimmer 2s ease-in-out infinite",
        "scale-in": "scaleIn 0.5s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.85" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
