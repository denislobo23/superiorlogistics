import type { Config } from "tailwindcss";

// Brand palette — same world as the photography: deep navy/slate + warm amber.
// (On Tailwind v4? Move these into an @theme block in globals.css instead.)
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#14233B",       // deepest navy — primary text / dark sections
        navy: "#1F3A5F",      // brand navy
        slate: "#4A5C72",     // muted text
        amber: "#C8861C",     // warm accent — CTAs, eyebrows
        "amber-soft": "#FBF4E8",
        paper: "#FBFBF9",     // page background (slightly warm white)
        line: "#E4E7EC",      // hairlines
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      maxWidth: { container: "1180px" },
      borderRadius: { xl2: "1.25rem" },
    },
  },
  plugins: [],
};
export default config;
