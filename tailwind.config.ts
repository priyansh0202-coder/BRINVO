import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        lavender: "var(--color-lavender)",
        "on-lavender": "var(--color-on-lavender)",
        indigo: "var(--color-indigo)",
        "on-indigo": "var(--color-on-indigo)",
        yellow: "var(--color-yellow)",
        "on-yellow": "var(--color-on-yellow)",
        terracotta: "var(--color-terracotta)",
        "on-terracotta": "var(--color-on-terracotta)",
        "accent-orange": "var(--color-accent-orange)",
        "on-accent-orange": "var(--color-on-accent-orange)",

        "light-surface": "var(--color-light-surface)",
        "light-surface-container-lowest":
          "var(--color-light-surface-container-lowest)",
        "light-surface-container-low":
          "var(--color-light-surface-container-low)",
        "light-surface-container": "var(--color-light-surface-container)",
        "light-on-surface": "var(--color-light-on-surface)",
        "light-on-surface-variant": "var(--color-light-on-surface-variant)",
        "light-outline-variant": "var(--color-light-outline-variant)",

        "dark-surface": "var(--color-dark-surface)",
        "dark-surface-container-low": "var(--color-dark-surface-container-low)",
        "dark-surface-container": "var(--color-dark-surface-container)",
        "dark-on-surface": "var(--color-dark-on-surface)",
        "dark-on-surface-variant": "var(--color-dark-on-surface-variant)",
        "dark-outline-variant": "var(--color-dark-outline-variant)",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        headline: ["var(--font-headline)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        label: ["var(--font-label)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        sm: "8px",
        DEFAULT: "12px",
        md: "16px",
        lg: "20px",
        xl: "24px",
        "2xl": "32px",
        full: "9999px",
      },
    },
  },
  plugins: [],
};

export default config;
