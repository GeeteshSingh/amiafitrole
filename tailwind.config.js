/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#4F46E5", // Indigo 600
        secondary: "#ec4899", // Pink 500
        dark: "#0f172a", // Slate 900
      },
      animation: {
        'scan': 'scan 2.5s ease-in-out infinite',
      },
      keyframes: {
        scan: {
          '0%, 100%': { transform: 'translateY(-10px)', opacity: '0.1' },
          '50%': { transform: 'translateY(100%)', opacity: '0.5' },
        }
      }
    },
  },
  plugins: [],
}
