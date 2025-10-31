/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{vue,js,ts}"],
  theme: {
    extend: {
      fontFamily: {
        roboto: ["Roboto Variable", "sans"],
        lilita: ["'Lilita One'", "sans"]
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" }
        }
      },
      animation: {
        float: "float 1.5s ease-in-out infinite"
      }
    }
  },
  plugins: []
};
