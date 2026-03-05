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
        flame: {
          DEFAULT: "#FF4500",
          light: "#FF6B35",
          soft: "#E85D04",
        },
        spice: "#D2691E",
        brown: {
          DEFAULT: "#8B4513",
          dark: "#5C3317",
          light: "#A0522D",
        },
        gold: {
          DEFAULT: "#FFD700",
          warm: "#F4A460",
          dark: "#B8860B",
        },
        cream: "#F5F5DC",
        creamDark: "#E8E4D9",
        herb: "#228B22",
        herbLight: "#556B2F",
        charcoal: "#2C2C2C",
        offwhite: "#FFFEF9",
      },
      boxShadow: {
        aesthetic: "0 4px 24px -4px rgba(139, 69, 19, 0.2), 0 8px 16px -6px rgba(0,0,0,0.08)",
        soft: "0 2px 16px -4px rgba(0, 0, 0, 0.08)",
        card: "0 8px 32px -8px rgba(139, 69, 19, 0.25)",
        cardHover: "0 20px 48px -12px rgba(255, 69, 0, 0.2)",
        glow: "0 0 40px -8px rgba(255, 215, 0, 0.35)",
      },
      borderRadius: {
        aesthetic: "1.25rem",
        pill: "9999px",
      },
      backgroundImage: {
        "gradient-aesthetic": "linear-gradient(135deg, #F5F5DC 0%, #FFFEF9 50%, #F4A46020 100%)",
        "gradient-hero": "linear-gradient(180deg, rgba(44,44,44,0.4) 0%, rgba(139,69,19,0.3) 50%, rgba(44,44,44,0.9) 100%)",
        "gradient-mesh": "linear-gradient(135deg, #F5F5DC 0%, #FFF8F0 25%, #F5F5DC 50%, #FFF8F0 75%, #F5F5DC 100%)",
        "gradient-radial": "radial-gradient(ellipse at 50% 0%, rgba(255,69,0,0.12) 0%, transparent 55%)",
        "gradient-text": "linear-gradient(135deg, #8B4513 0%, #FFD700 50%, #8B4513 100%)",
        "gradient-border": "linear-gradient(135deg, #FF4500, #D2691E, #FFD700)",
        "gradient-btn": "linear-gradient(135deg, #FF4500 0%, #D2691E 50%, #8B4513 100%)",
        "gradient-btn-hover": "linear-gradient(135deg, #FF6B35 0%, #FF4500 50%, #8B4513 100%)",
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
