/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./apps/web/**/*.{js,ts,jsx,tsx}",
    "./packages/ui/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: "#121212",
        "cyber-blue": "#00F0FF",
        "warning-orange": "#FF6B00",
        brutal: {
          white: "#FFFFFF",
          black: "#000000",
        },
      },
      boxShadow: {
        brutal: "4px 4px 0px 0px rgba(0,0,0,1)",
        "brutal-blue": "4px 4px 0px 0px #00F0FF",
        "brutal-orange": "4px 4px 0px 0px #FF6B00",
      },
      borderWidth: {
        3: "3px",
      },
    },
  },
  plugins: [],
};
