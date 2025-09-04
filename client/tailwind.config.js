// /** @type {import('tailwindcss').Config} */
// export default {
//   darkMode: ["class"],
//   content: ["./index.html", "./src/**/*.{ts,tsx}"],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }



// tailwind.config.js
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        border: "var(--border)",
        ring: "var(--ring)",
        accent: "var(--accent)",
        "muted-foreground": "var(--muted-foreground)",
      },
    },
  },
  plugins: [],
}
