import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        campus: "#1E3A8A",
        soft: "#EFF6FF"
      }
    }
  },
  plugins: []
};

export default config;
