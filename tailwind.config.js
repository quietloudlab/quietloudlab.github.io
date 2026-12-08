export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: {
    fontFamily: {
      sans: ['helvetica-lt-pro', 'Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
      serif: ['Newsreader', 'serif'],
      mono: ['helvetica-lt-pro', 'Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
    },
    colors: { 'lab-black': '#050505', 'lab-white': '#FDFDFD', 'lab-accent': '#333333', 'lab-concrete': '#F3F4F6' },
    spacing: { '128': '32rem' },
  } },
  plugins: [],
};
