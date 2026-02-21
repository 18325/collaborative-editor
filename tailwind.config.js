/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // toutes les pages et composants React
  ],
  darkMode: 'class', // permet d’activer le mode sombre avec une classe
  theme: {
    extend: {}, // ajouter mes personnalisations
  },
  plugins: [],
}
