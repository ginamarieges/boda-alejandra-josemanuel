/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,vue,svelte,md,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        bodoni: ['Bodoni Moda', 'sans-serif'],
        montserrat: ['Montserrat', 'sans-serif'],
      },
      colors: {
        // primary: '#0000FF',
        primary: '#000000',
      },
      maxWidth: {
        weddingContainer: '900px',
      },
    },
  },
  plugins: [],
};
