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
        nude: {
          DEFAULT: "#F5E1DA",
          light: "#FFE4E1",
          soft: "#FFF0EB",
          muted: "#FFF5F2",
        },
        blush: {
          DEFAULT: "#E9967A",
          light: "#F08080",
          soft: "#FFE4EC",
          muted: "#FFF0F4",
        },
        champagne: "#E8C39E",
        gold: "#D4AF37",
        aqua: "#A8DADC",
        rosegold: "#B76E79",
        navy: "#333333",
        navyDark: "#1a1a1a",
        charcoal: "#333333",
        offwhite: "#FFFFFF",
        sage: "#A8DADC",
        lavender: "#E6E6FA",
        cream: "#FFFBF7",
      },
      boxShadow: {
        aesthetic: "0 4px 24px -4px rgba(183, 110, 121, 0.12), 0 8px 16px -6px rgba(0, 31, 63, 0.06)",
        soft: "0 2px 16px -4px rgba(0, 0, 0, 0.06)",
        card: "0 8px 32px -8px rgba(183, 110, 121, 0.15)",
        cardHover: "0 20px 48px -12px rgba(183, 110, 121, 0.2)",
        glow: "0 0 40px -10px rgba(255, 182, 193, 0.4)",
      },
      borderRadius: {
        aesthetic: "1.25rem",
        pill: "9999px",
      },
      backgroundImage: {
        "gradient-aesthetic": "linear-gradient(135deg, #FFF5F2 0%, #FFF0EB 50%, #F5E1DA 100%)",
        "gradient-hero": "linear-gradient(180deg, rgba(51,51,51,0.4) 0%, rgba(245,225,218,0.3) 50%, rgba(51,51,51,0.75) 100%)",
        "gradient-mesh": "linear-gradient(135deg, #FFE4E1 0%, #FFF0EB 25%, #F5E1DA 50%, #FFF0EB 75%, #FFE4E1 100%)",
        "gradient-radial": "radial-gradient(ellipse at 50% 0%, rgba(245,225,218,0.35) 0%, transparent 60%)",
        "gradient-text": "linear-gradient(135deg, #333 0%, #E8C39E 50%, #333 100%)",
        "gradient-border": "linear-gradient(135deg, #F5E1DA, #E8C39E, #E9967A)",
        "gradient-btn": "linear-gradient(135deg, #F5E1DA 0%, #E8C39E 50%, #E9967A 100%)",
        "gradient-btn-hover": "linear-gradient(135deg, #FFE4E1 0%, #F5E1DA 50%, #E9967A 100%)",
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
