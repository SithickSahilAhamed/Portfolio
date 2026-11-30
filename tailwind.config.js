/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#f6f3ee',
        ink: '#1a1916',
        muted: '#5c574e',
        line: '#e3dcd2',
        accent: '#1c3d6e',
      },
      fontFamily: {
        sans: ['"Source Sans 3"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        page: '68rem',
      },
    },
  },
  plugins: [],
};
