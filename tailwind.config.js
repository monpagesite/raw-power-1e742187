/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        Primary: '#FF6B00',
        Secondary: '#1A1A1A',
        Accent: '#FF8C2E',
        Background: '#0D0D0D',
        Surface: '#1F1F1F',
        Text: '#F5F5F5',
        'Text-muted': '#9CA3AF',
        Border: 'rgba(255, 107, 0, 0.15)',
      },
      fontFamily: {
        heading: ['"Bebas Neue"', 'sans-serif'],
        body: ['"Work Sans"', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.02em',
        wide: '0.05em',
        wider: '0.15em',
      },
      maxWidth: {
        prose: '65ch',
      },
    },
  },
  plugins: [],
}
