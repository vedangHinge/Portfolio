import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0B1020",
        panel: "#11172A",
        panelSoft: "#141C31",
        accent: "#4F7CFF",
        accentSoft: "#7FA0FF",
        borderSoft: "#25304A"
      }
    }
  },
  plugins: []
} satisfies Config;
