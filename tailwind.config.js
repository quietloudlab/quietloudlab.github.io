export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: {
    fontFamily: {
      sans: ['helvetica-neue-lt-pro', 'Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
      serif: ['helvetica-neue-lt-pro', 'Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
      mono: ['helvetica-neue-lt-pro', 'Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
    },
    colors: { 'lab-black': '#050505', 'lab-white': '#FDFDFD', 'lab-accent': '#333333', 'lab-concrete': '#F3F4F6' },
    spacing: { '128': '32rem' },
  } },
  plugins: [],
};
