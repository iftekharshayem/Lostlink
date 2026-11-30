/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { navy: '#102b46', teal: '#13a89e', mist: '#f3f7fa', ink: '#172b3a' },
    fontFamily: { sans: ['DM Sans', 'sans-serif'], display: ['Manrope', 'sans-serif'] },
    boxShadow: { soft: '0 12px 40px rgba(16,43,70,.08)' }
  }},
  plugins: []
}