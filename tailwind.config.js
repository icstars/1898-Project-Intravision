// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html", //
  ],
    theme: {
    extend: {
      colors: {
        primary: "#1e3a8a",
        secondary: "#9333ea",
        brand: {
          light: "#3b82f6",
          DEFAULT: "#1d4ed8",
          dark: "#1e40af",
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['"Playfair Display"', 'serif'],
      },
      spacing: {
        72: "18rem",
        84: "21rem",
        96: "24rem",
      },
      screens: {
        'xs': '480px',
      },
    },
  },
  plugins: [],
};


