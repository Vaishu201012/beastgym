/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        beast: {
          black: "#0D0D0D",
          dark: "#1A1A1A",
          red: "#ED1C24",
          redDark: "#C8161D",
          gray: "#6B6B6B",
          light: "#F7F7F7",
        },
      },
      fontFamily: {
        heading: ["Anton", "Oswald", "sans-serif"],
        body: ["Poppins", "sans-serif"],
      },
    },
  },
  plugins: [],
};
