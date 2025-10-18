/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      variants: {
        extend: {
          backgroundColor: ["active"],
        },
      },
    },
  },
  plugins: [],
};
