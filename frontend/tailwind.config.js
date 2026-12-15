/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        wave: {
          100: "rgb(var(--wave-100) / <alpha-value>)",
          200: "rgb(var(--wave-200) / <alpha-value>)",
          300: "rgb(var(--wave-300) / <alpha-value>)",
          400: "rgb(var(--wave-400) / <alpha-value>)",
          500: "rgb(var(--wave-500) / <alpha-value>)",
          600: "rgb(var(--wave-600) / <alpha-value>)",
          700: "rgb(var(--wave-700) / <alpha-value>)",
          800: "rgb(var(--wave-800) / <alpha-value>)",
          900: "rgb(var(--wave-900) / <alpha-value>)",
          tag: "rgb(var(--wave-tag) / <alpha-value>)",
          error: "rgb(var(--wave-error) / <alpha-value>)",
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
