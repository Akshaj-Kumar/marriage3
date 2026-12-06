/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        skyAzure: '#1D74C8',
        skyDeep: '#0D4A8A',
        sandstone: '#E5A952',
        saffron: '#FF6B00',
        marigold: '#F59E0B',
        parchment: '#FAF3E3',
        cream: '#FFFDF7',
        royalMaroon: '#5E0B15',
        deepCrimson: '#3B060D',
        antiqueGold: '#D4AF37',
        templeGold: '#C6922C',
        royalBlue: '#1B3B6F',
      },
      fontFamily: {
        cinzel: ['"Cinzel"', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
        playfair: ['"Playfair Display"', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        devanagari: ['"Tiro Devanagari Hindi"', '"Noto Serif Devanagari"', 'serif'],
        devanagariDisplay: ['"Rozha One"', '"Yatra One"', '"Noto Serif Devanagari"', 'serif'],
      },
    },
  },
  plugins: [],
};
