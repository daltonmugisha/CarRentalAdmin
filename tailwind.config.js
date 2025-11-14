// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      fontFamily: {
        boogaloo: ['"Boogaloo"', 'sans-serif'], 
        inder: ['"Inder"', 'sans-serif'], 
        poetsen: ['"Poetsen One"', 'sans-serif'], 
        sulphur: ['"Sulphur Point"', 'sans-serif'],
      },
      keyframes: {
        typewriter: {
          "0%": { width: "0%" },
          "100%": { width: "100%" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        bubble: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-30px)" },
        },
        gradientMove: {
          "0%": { "background-position": "0% 50%" },
          "100%": { "background-position": "100% 50%" },
        },
        slideArrow: {
          "0%": { transform: "translateX(0)", opacity: "1" },
          "40%": { transform: "translateX(12px)", opacity: "0" },
          "60%": { transform: "translateX(-12px)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
      },
      animation: {
        typewriter: "typewriter 3s steps(30, end) forwards",
        bubble: "bubble 6s ease-in-out infinite",
        "bubble-slow": "bubble 10s ease-in-out infinite",
        gradientMove: "gradientMove 3s linear infinite",
        slideArrow: "slideArrow 1.8s infinite ease-in-out",
      },
    },
  },
  plugins: [],
};
