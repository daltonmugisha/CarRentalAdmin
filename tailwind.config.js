// tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        arimo: ['Arimo', 'sans-serif'],
        boogaloo: ['Boogaloo', 'cursive'],
        caveat: ['Caveat', 'cursive'],
        inder: ['Inder', 'sans-serif'],
        poetsen: ['Poetsen One', 'cursive'],
        raleway: ['Raleway', 'sans-serif'],
        robotoFlex: ['Roboto Flex', 'sans-serif'],
        roboto: ['Roboto', 'sans-serif'],
        sulphur: ['Sulphur Point', 'sans-serif'],
        lato: ['Lato', 'sans-serif']
      },
    },
  },
  plugins: [],
}
