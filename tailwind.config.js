/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {},
    screens: {
      // 500px and 876px; em so layouts adapt to the reader's font size.
      sm: '31.25em',
      md: '54.75em'
    }
  },
  plugins: []
};
