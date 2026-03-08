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
        boneTeal: {
          DEFAULT: "#008080",
          light: "#20B2AA",
          soft: "#2DBDBD",
        },
        boneGreen: {
          DEFAULT: "#006400",
          light: "#228B22",
        },
        boneWarm: {
          DEFAULT: "#FF8C00",
          soft: "#E07B00",
        },
        boneGold: {
          DEFAULT: "#D4AF37",
          dark: "#C9A227",
        },
        cream: "#F5F5F5",
        creamDark: "#E0E0E0",
        charcoal: "#333333",
        offwhite: "#FFFFFF",
      },
      boxShadow: {
        aesthetic: "0 4px 24px -4px rgba(0, 128, 128, 0.2), 0 8px 16px -6px rgba(0, 100, 100, 0.08)",
        soft: "0 2px 16px -4px rgba(0, 0, 0, 0.08)",
        card: "0 8px 32px -8px rgba(0, 128, 128, 0.2)",
        cardHover: "0 20px 48px -12px rgba(32, 178, 170, 0.25)",
        glow: "0 0 40px -8px rgba(0, 128, 128, 0.2)",
      },
      borderRadius: {
        aesthetic: "1.25rem",
        pill: "9999px",
      },
      backgroundImage: {
        "gradient-aesthetic": "linear-gradient(135deg, #FFFFFF 0%, #F5F5F5 30%, rgba(0,128,128,0.06) 70%, #FFFFFF 100%)",
        "gradient-hero": "linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(0,128,128,0.25) 50%, rgba(0,0,0,0.88) 100%)",
        "gradient-mesh": "linear-gradient(135deg, #F5F5F5 0%, rgba(32,178,170,0.08) 50%, #E0E0E0 100%)",
        "gradient-radial": "radial-gradient(ellipse at 50% 0%, rgba(0,128,128,0.12) 0%, transparent 55%)",
        "gradient-text": "linear-gradient(135deg, #006400 0%, #008080 50%, #20B2AA 100%)",
        "gradient-border": "linear-gradient(135deg, #008080, #D4AF37, #006400)",
        "gradient-btn": "linear-gradient(135deg, #008080 0%, #006400 50%, #20B2AA 100%)",
        "gradient-btn-hover": "linear-gradient(135deg, #20B2AA 0%, #008080 50%, #006400 100%)",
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
