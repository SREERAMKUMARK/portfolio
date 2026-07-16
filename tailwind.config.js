/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2563EB",
          50: "#EFF4FF",
          100: "#DCE6FE",
          200: "#BCD0FD",
          300: "#8FB1FB",
          400: "#5C8CF7",
          500: "#2563EB",
          600: "#1D4FC4",
          700: "#193F9C",
          800: "#17357D",
          900: "#172E67",
        },
        secondary: {
          DEFAULT: "#0F172A",
          50: "#F4F6F9",
          100: "#E4E9F0",
          200: "#C4CEDD",
          300: "#96A5BF",
          400: "#63769B",
          500: "#3D4E70",
          600: "#293755",
          700: "#1C2740",
          800: "#131C30",
          900: "#0F172A",
          950: "#080D18",
        },
        accent: {
          DEFAULT: "#38BDF8",
          400: "#38BDF8",
          500: "#0EA5E9",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          dark: "#0B1220",
        },
      },
      fontFamily: {
        heading: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
      backgroundImage: {
        "grid-light":
          "linear-gradient(to right, rgba(15,23,42,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.04) 1px, transparent 1px)",
        "grid-dark":
          "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "44px 44px",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(15, 23, 42, 0.08)",
        "glass-dark": "0 8px 32px rgba(0, 0, 0, 0.45)",
        glow: "0 0 60px rgba(37, 99, 235, 0.25)",
      },
      keyframes: {
        blob: {
          "0%, 100%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(30px, -40px) scale(1.08)" },
          "66%": { transform: "translate(-24px, 24px) scale(0.94)" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        blob: "blob 14s ease-in-out infinite",
        "fade-in-up": "fade-in-up 0.7s ease forwards",
        blink: "blink 1s step-start infinite",
        shimmer: "shimmer 2.5s linear infinite",
      },
    },
  },
  plugins: [],
};
