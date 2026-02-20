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
        'frame-blue': '#4a9eff',
        'frame-dark': '#0d0d0d',
        'frame-darker': '#1a1a1a',
      },
    },
  },
  plugins: [],
}
