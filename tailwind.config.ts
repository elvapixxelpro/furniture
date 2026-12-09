import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        espresso: {
          700: "#755A49",
          800: "#654d3e",
          900: "#4c392d",
        },
        olive: {
          600: "#8d9059",
          700: "#717444",
          800: "#575933",
        },
        sage: {
          300: "#d6d6b3",
          400: "#c5c598",
          500: "#b1b180",
        },
        cream: {
          50: "#fcfaf2",
          100: "#f5eecd",
          200: "#ebe1b4",
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "Inter", "Segoe UI", "system-ui", "-apple-system", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
