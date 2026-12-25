import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "var(--bg-primary)",
          secondary: "var(--bg-secondary)",
          card: "var(--bg-card)",
          button: "var(--bg-button)",
        },
        text: {
          primary: "var(--text-primary)",
          secondary: "var(--text-secondary)",
        },
        accent: {
          orange: "var(--accent-orange)",
          soft: "var(--accent-soft)",
          green: "var(--accent-green)",
        },
        border: {
          subtle: "var(--border-subtle)",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-merriweather-sans)", "system-ui", "sans-serif"],
        hand: ["var(--font-nanum-pen)", "cursive"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      boxShadow: {
        capsule: "0 12px 36px -8px rgba(20, 24, 25, 0.12), 0 2px 8px -2px rgba(20, 24, 25, 0.06)",
        card: "0 20px 50px -15px rgba(20, 24, 25, 0.08), 0 4px 16px -4px rgba(20, 24, 25, 0.04)",
        sticker: "4px 4px 0px #141819",
        "sticker-dark": "4px 4px 0px #000000",
      },
      borderRadius: {
        editorial: "28px",
      },
    },
  },
  plugins: [],
};

export default config;
