import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#17231f",
        paper: "#f7f6f1",
        sage: "#dce8d5",
        moss: "#315c48",
        ember: "#e96f4c",
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"],
        display: ["Georgia", "Times New Roman", "serif"],
      },
      boxShadow: {
        soft: "0 24px 70px rgba(23, 35, 31, 0.10)",
      },
    },
  },
  plugins: [],
};

export default config;
