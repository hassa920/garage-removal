/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    extend: {
      colors: {
        navy: "#3b528c",
        green: "#3a7d44",
        "green-dark": "#2e6636",
        amber: "#f5a623",
      },

      fontFamily: {
        sans: ["Nunito Sans", "sans-serif"],
      },

      maxWidth: {
        site: "1280px",
      },
    },
  },

  plugins: [],
};