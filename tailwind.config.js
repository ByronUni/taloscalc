/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        talos: {
          bg: "#0b0d10",
          surface: "#12161c",
          card: "#181d26",
          border: "#27303f",
          accent: "#f5c518",
          cyan: "#38bdf8",
          muted: "#94a3b8",
        },
      },
    },
  },
  plugins: [],
};
