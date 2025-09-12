module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      "min": "370px"
    },
    extend: {
      fontFamily: {
        // 'inter' será a classe no seu código (ex: font-inter)
        // ['Inter'] é o nome da família da fonte que você importou
        'mea-culpa': ['Mea Culpa', 'cursive'],
        "mont-serrat": ["Montserrat", "sans-serif"]
      },
    },
  },
  plugins: [],
}
