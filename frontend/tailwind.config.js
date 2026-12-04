/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        wave: {
          900: "#2B140B",
          800: "#4A2314",
          700: "#6B3324",
          600: "#9A5A33",
          500: "#B9864F",
          400: "#CFA474",
          300: "#E0BE98",
          200: "#F0D5BA",
          100: "#FBF1E7",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Sora", "Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
