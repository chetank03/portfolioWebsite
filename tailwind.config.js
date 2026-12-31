/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accentSoft: "#8BA882",
        accent: "#9DBB93",
        page: "#1E211C",
        card: "#282C25",
        ink: "#EDE6D8",
        muted: "#B0A995",
        yellowColor: "#C9A15A",
      },
      fontFamily: {
        serif: ["'Noto Serif JP'", "serif"],
        sans: ["'Noto Sans JP'", "sans-serif"],
      },
    },
  },
  plugins: [require("tailwind-scrollbar")],
};
