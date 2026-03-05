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
        gold: {
          DEFAULT: "#FFD700",
          pharaoh: "#DAA520",
          warm: "#F4A460",
          dark: "#B8860B",
        },
        teal: {
          DEFAULT: "#008080",
          nile: "#20B2AA",
          light: "#48D1CC",
          dark: "#006666",
        },
        spice: "#FF4500",
        spiceSoft: "#CD5C5C",
        sand: "#F4A460",
        cream: "#FFFEF9",
        creamDark: "#F5F0E8",
        herb: "#228B22",
        charcoal: "#1a1a1a",
        offwhite: "#FFFEF9",
      },
      boxShadow: {
        aesthetic: "0 4px 24px -4px rgba(0, 128, 128, 0.15), 0 8px 16px -6px rgba(218, 165, 32, 0.1)",
        soft: "0 2px 16px -4px rgba(0, 0, 0, 0.08)",
        card: "0 8px 32px -8px rgba(0, 128, 128, 0.2)",
        cardHover: "0 20px 48px -12px rgba(255, 215, 0, 0.25)",
        glow: "0 0 40px -8px rgba(255, 215, 0, 0.3)",
      },
      borderRadius: {
        aesthetic: "1.25rem",
        pill: "9999px",
      },
      backgroundImage: {
        "gradient-aesthetic": "linear-gradient(135deg, #FFFEF9 0%, #F5F0E8 50%, rgba(32,178,170,0.08) 100%)",
        "gradient-hero": "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,128,128,0.25) 50%, rgba(0,0,0,0.85) 100%)",
        "gradient-mesh": "linear-gradient(135deg, #FFFEF9 0%, #F5F0E8 25%, rgba(255,215,0,0.06) 50%, #F5F0E8 75%, #FFFEF9 100%)",
        "gradient-radial": "radial-gradient(ellipse at 50% 0%, rgba(32,178,170,0.15) 0%, transparent 55%)",
        "gradient-text": "linear-gradient(135deg, #006666 0%, #FFD700 50%, #006666 100%)",
        "gradient-border": "linear-gradient(135deg, #008080, #FFD700, #DAA520)",
        "gradient-btn": "linear-gradient(135deg, #008080 0%, #20B2AA 50%, #006666 100%)",
        "gradient-btn-hover": "linear-gradient(135deg, #20B2AA 0%, #008080 50%, #006666 100%)",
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
