// tailwind.config.js
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}", "./pages/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brown: {
          50:  "#f7f3f0",
          100: "#efe7df",
          200: "#dfcfc0",
          300: "#c8ad97",
          400: "#a9826a",
          500: "#8b614a",
          600: "#724d3b",
          700: "#5b3e30", // primary dark
          800: "#4c3429",
          900: "#38241c"
        }
      },
      boxShadow: {
        soft: "0 8px 24px rgba(0,0,0,0.15)"
      }
    }
  },
  plugins: []
}
