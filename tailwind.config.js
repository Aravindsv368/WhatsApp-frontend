/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        whatsapp: {
          primary: '#25D366',
          secondary: '#128C7E',
          tertiary: '#075E54',
          light: '#DCF8C6',
          dark: '#1f2937',
          gray: '#f0f0f0'
        }
      },
      fontFamily: {
        sans: ['Segoe UI', 'Helvetica Neue', 'Arial', 'sans-serif']
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'pulse-slow': 'pulse 3s infinite'
      },
      backgroundImage: {
        'chat-pattern': "url('data:image/svg+xml,%3Csvg width=\"40\" height=\"40\" viewBox=\"0 0 40 40\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"%23f0f0f0\" fill-opacity=\"0.3\"%3E%3Cpath d=\"m0 40l0-40 40 0 0 40z\"/%3E%3C/g%3E%3C/svg%3E')"
      }
    },
  },
  plugins: [],
}