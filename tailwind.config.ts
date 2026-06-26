import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "Hiragino Sans",
          "Yu Gothic",
          "Meiryo",
          "sans-serif",
        ],
        serif: ["var(--font-serif)", "Yu Mincho", "serif"],
      },
      colors: {
        ink: "#0b0b0b",
        stone: "#f4f4f1",
        mist: "#d8d8d2",
      },
      boxShadow: {
        soft: "0 24px 80px rgba(0, 0, 0, 0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
