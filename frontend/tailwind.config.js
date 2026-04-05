/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'surface': '#faf8ff',
        'surface-container-low': '#f2f3ff',
        'surface-container-lowest': '#ffffff',
        'surface-container-high': '#e2e7ff',
        'primary': '#003d9b',
        'primary-container': '#0052cc',
        'on-primary': '#ffffff',
        'on-surface': '#131b2e',
        'on-surface-variant': '#434654',
        'outline-variant': '#c3c6d6',
        'error-container': '#ffdad6',
        'on-error-container': '#93000a',
        'tertiary-container': '#00665d',
        'on-tertiary': '#ffffff',
      },
      fontFamily: {
        manrope: ['Manrope', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'xl': '0.75rem',
        'md': '0.375rem',
      },
      boxShadow: {
        'ambient': '0 24px 48px -12px rgba(19, 27, 46, 0.04)',
      }
    },
  },
  plugins: [],
}
