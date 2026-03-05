/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Manrope", "sans-serif"]
      },
      colors: {
        slate: {
          950: "#020617"
        }
      },
      boxShadow: {
        glow: "0 20px 45px -22px rgba(59, 130, 246, 0.55)"
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(circle at 15% 10%, rgba(56, 189, 248, 0.18), transparent 32%), radial-gradient(circle at 85% 0%, rgba(59, 130, 246, 0.16), transparent 30%), radial-gradient(circle at 50% 100%, rgba(129, 140, 248, 0.14), transparent 40%)"
      }
    }
  },
  plugins: []
};
