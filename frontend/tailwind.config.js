/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // ✅ ensures all components are scanned
  ],
  theme: {
    extend: {
      colors: {
        primary: '#5D5FEF', // optional
      },
    },
  },
  plugins: [],
}
