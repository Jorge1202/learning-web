import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Paleta inspirada en la referencia visual "Neural OS" del DM v6.0.
        background: "rgb(var(--background) / <alpha-value>)",
        foreground: "rgb(var(--foreground) / <alpha-value>)",
        amber: {
          legacy: "#f59e0b", // tono ámbar para nodos legacy
        },
        sky: {
          vanguardia: "#38bdf8", // destello azul para nodos vanguardia
        },
      },
      fontFamily: {
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
