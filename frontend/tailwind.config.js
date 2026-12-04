/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        wave: {
          100: "#f0f4f8",
          300: "#a8b8cc",
          400: "#7a9ab8",
          500: "#4a7aa0",
          600: "#3a6a90",
          700: "#2a5a80",
          800: "#1a4a70",
          900: "#0a2a4a",
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Sora", "sans-serif"],
      },
    },
  },
  plugins: [],
}
