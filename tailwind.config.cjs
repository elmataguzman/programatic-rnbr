/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./use-cases-support.html",
    "./src/**/*.{html,js,ts,tsx}",
    "./public/**/*.{html}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 20px 40px -5px rgba(0,0,0,0.08), 0 10px 20px -5px rgba(0,0,0,0.04)",
        ring: "0 0 0 1px rgba(24, 24, 27, 0.08), 0 1px 2px -1px rgba(24, 24, 27, 0.08)",
      },
    },
  },
  plugins: [],
};
