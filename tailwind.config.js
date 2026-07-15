/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: "#111111",
          soft: "#1B1B1B",
        },
        warmwhite: {
          DEFAULT: "#F8F7F3",
          dim: "#F0EEE7",
        },
        gold: {
          DEFAULT: "#C8A96A",
          light: "#DCC48F",
          dark: "#A6863F",
        },
        forest: {
          DEFAULT: "#1F3A2E",
          dark: "#152820",
          light: "#2C4F3D",
        },
        stone: {
          DEFAULT: "#D9D5CF",
          dark: "#C7C2B8",
        },
        onDark: {
          heading: "#FFFFFF",
          body: "#EAEAEA",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      borderRadius: {
        card: "2px",
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      keyframes: {
        kenburns: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.08)" },
        },
        pulseSoft: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(200,169,106,0.45)" },
          "50%": { boxShadow: "0 0 0 10px rgba(200,169,106,0)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        bounce2: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(8px)" },
        },
      },
      animation: {
        kenburns: "kenburns 20s ease-out forwards",
        pulseSoft: "pulseSoft 2.6s ease-in-out infinite",
        fadeUp: "fadeUp 0.7s ease-out forwards",
        bounce2: "bounce2 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
