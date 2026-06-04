module.exports = {
  content: ["./src/**/*.{html,js,scss}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        serif: ["Cormorant Garamond", "serif"],
      },
      colors: {
        artesania: {
          fondo: "#f6efe7",
          texto: "#332820",
          acento: "#8a5a3b",
          marron: "lab(43.3571% 34.566 32.8772)",
          verde: "lab(38.134% -14.1469 27.3853)",
        },
      },
    },
  },
  plugins: [],
};
