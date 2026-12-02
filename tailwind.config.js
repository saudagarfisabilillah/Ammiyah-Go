/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#172554',
          dark: '#0F172A',
          light: '#1E3A8A',
        },
        royal: {
          DEFAULT: '#2563EB',
          hover: '#1D4ED8',
        },
        skysoft: '#DBEAFE',
        gold: {
          DEFAULT: '#D6AD60',
          light: '#F3E5AB',
          dark: '#B58938',
        },
        surface: '#F8FAFC',
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        arabic: ['"Noto Naskh Arabic"', 'Amiri', 'serif'],
      },
      boxShadow: {
        'soft': '0 10px 30px -10px rgba(23, 37, 84, 0.08)',
        'gold-glow': '0 15px 40px -10px rgba(214, 173, 96, 0.35)',
      },
    },
  },
  plugins: [],
}
