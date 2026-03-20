import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0D1118",
        foreground: "#E8EDF4",
        card: "#131A24",
        border: "#273142",
        accent: "#5FA8FF",
        copper: "#C08A5B"
      },
      boxShadow: {
        premium: "0 20px 45px rgba(5,10,18,.45)"
      }
    }
  },
  plugins: []
};

export default config;
