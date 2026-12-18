/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FFF6EC", ink: "#1A1530", pink: "#F73F7E",
        teal: "#1FB5D1", sun: "#FFC83D", leaf: "#7DB92E", peach: "#FF8F6B",
        "pink-soft": "#FFDDE8", "sun-soft": "#FFF0CC", "teal-soft": "#D9F6FB", "leaf-soft": "#EEFAC9",
      },
      fontFamily: {
        sans: ["Nunito", "sans-serif"],
        hand: ["Fredoka", "Nunito", "sans-serif"],
      },
      borderRadius: { pill: "999px", card: "28px" },
      maxWidth: { page: "1200px" },
    },
  },
  plugins: [],
};