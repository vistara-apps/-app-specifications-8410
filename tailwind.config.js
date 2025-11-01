/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "hsl(222, 47%, 11%)",
        surface: "hsl(217, 33%, 17%)",
        surfaceHover: "hsl(217, 33%, 22%)",
        text: "hsl(210, 40%, 98%)",
        textMuted: "hsl(217, 10%, 64%)",
        primary: "hsl(217, 91%, 60%)",
        accent: "hsl(142, 76%, 36%)",
        profit: "hsl(142, 76%, 36%)",
        loss: "hsl(0, 84%, 60%)",
        danger: "hsl(0, 84%, 60%)",
        border: "hsl(217, 20%, 28%)",
      },
      borderRadius: {
        'sm': '6px',
        'md': '12px',
        'lg': '16px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(217, 91%, 10%, 0.18)',
        'cardHover': '0 12px 32px hsla(217, 91%, 10%, 0.24)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
    },
  },
  plugins: [],
}