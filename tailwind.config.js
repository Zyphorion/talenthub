/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        linen: "#f7f5f3",
        ink: "#0d0d0d",
        paper: "#ffffff",
        stone: "#6e6a69",
        pebble: "#9a9796",
      },
      fontFamily: {
        serif: ["Fraunces", "Georgia", "ui-serif", "serif"],
      },
      fontSize: {
        caption: ["15px", { lineHeight: "1.5" }],
        body: ["18px", { lineHeight: "1.55", letterSpacing: "-0.18px" }],
        subheading: ["20px", { lineHeight: "1.3", letterSpacing: "-0.2px" }],
        "heading-sm": ["24px", { lineHeight: "1.2", letterSpacing: "-0.48px" }],
        heading: ["33px", { lineHeight: "1.1", letterSpacing: "-1.32px" }],
        "heading-lg": ["38px", { lineHeight: "1.08", letterSpacing: "-1.52px" }],
        display: ["58px", { lineHeight: "1.06", letterSpacing: "-2.32px" }],
        "display-xl": ["74px", { lineHeight: "0.8", letterSpacing: "-3.7px" }],
      },
      borderRadius: {
        card: "16px",
        input: "16px",
        button: "16px",
        tile: "12px",
      },
      maxWidth: {
        page: "1280px",
      },
      spacing: {
        18: "72px",
        50: "200px",
      },
    },
  },
  plugins: [],
}
