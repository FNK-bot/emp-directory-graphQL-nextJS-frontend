import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb", // Blue
        secondary: "#f3f4f6", // Light gray
      },
    },
  },
  plugins: [],
};

export default config;
