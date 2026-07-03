import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background:    "var(--clr-bg)",
        surface:       "var(--clr-surface)",
        "surface-up":  "var(--clr-surface-up)",
        border:        "var(--clr-border)",
        text:          "var(--clr-text)",
        muted:         "var(--clr-muted)",
        accent:        "var(--clr-accent)",
        "accent-hover":"var(--clr-accent-h)",
        highlight:     "var(--clr-highlight)",
      },
      fontFamily: {
        display: ["var(--font-display-var)", "sans-serif"],
        body:    ["var(--font-body-var)",    "sans-serif"],
        mono:    ["var(--font-mono-var)",    "monospace"],
      },
    },
  },
  plugins: [typography],
};

export default config;
