import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ink: "#171717", sand: "#E9DFD0", cream: "#F7F5F1" }, fontFamily: { sans: ["var(--font-vazirmatn)", "Tahoma", "sans-serif"] }, boxShadow: { soft: "0 12px 40px rgba(0,0,0,.06)" } } },
  plugins: []
};
export default config;