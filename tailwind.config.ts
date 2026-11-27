import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#101a2b",
        "ink-soft": "#1d2b42",
        sand: "#f4efe6",
        brass: "#b98a4a",
        clay: "#a9613f",
        mist: "#e6ded0",
      },
      fontFamily: {
        display: ["Iowan Old Style", "Palatino Linotype", "Georgia", "serif"],
        sans: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
      boxShadow: {
        card: "0 18px 40px -24px rgba(16, 26, 43, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
