/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      './pages/**/*.{js,ts,jsx,tsx,mdx}',
      './components/**/*.{js,ts,jsx,tsx,mdx}',
      './app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
      extend: {
        colors: {
          orange: {
            300: '#fdba74',
            400: '#fb923c', 
            500: '#f97316',
          },
          purple: {
            200: '#e9d5ff',
            300: '#c4b5fd',
            400: '#a78bfa',
            700: '#7c3aed',
            900: '#581c87',
          },
          slate: {
            900: '#0f172a',
          },
          blue: {
            950: '#172554',
          },
          indigo: {
            950: '#1e1b4b',
          },
        },
      },
    },
    plugins: [],
  }