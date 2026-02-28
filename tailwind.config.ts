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
        blush: {
          DEFAULT: "#FFB6C1",
          light: "#FFD1DC",
          soft: "#FFE4EC",
          muted: "#FFF0F4",
        },
        champagne: "#E8C39E",
        gold: "#F5E050",
        aqua: "#A7D8DE",
        rosegold: "#B76E79",
        navy: "#4A4A4A",
        navyDark: "#1e293b",
        charcoal: "#4A4A4A",
        offwhite: "#FDFDFD",
        sage: "#8FBC8F",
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
        "gradient-aesthetic": "linear-gradient(135deg, #FFF0F4 0%, #FAF9F6 50%, #E6E6FA 100%)",
        "gradient-hero": "linear-gradient(180deg, rgba(0,31,63,0.4) 0%, rgba(183,110,121,0.25) 50%, rgba(0,31,63,0.75) 100%)",
        "gradient-mesh": "linear-gradient(135deg, #FFE4EC 0%, #FFF0F4 25%, #E6E6FA 50%, #FFF0F4 75%, #FFE4EC 100%)",
        "gradient-radial": "radial-gradient(ellipse at 50% 0%, rgba(255,182,193,0.25) 0%, transparent 60%)",
        "gradient-text": "linear-gradient(135deg, #B76E79 0%, #001F3F 50%, #B76E79 100%)",
        "gradient-border": "linear-gradient(135deg, #FFB6C1, #E6E6FA, #B76E79, #FFC0CB)",
        "gradient-btn": "linear-gradient(135deg, #FFB6C1 0%, #FFC0CB 50%, #B76E79 100%)",
        "gradient-btn-hover": "linear-gradient(135deg, #FFC0CB 0%, #FFB6C1 50%, #B76E79 100%)",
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
