/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      colors: {
        ink: '#111111',
        navy: '#000042',
        charcoal: '#4B5563',
        muted: '#9CA3AF',
        line: '#E5E7EB',
        hairline: '#ECECEC',
        studio: '#F7F7F7',
        goldbg: '#FEF6DA',
        goldborder: '#EBD58D',
        mint: '#00B386',
      },
    },
  },
  plugins: [],
};
