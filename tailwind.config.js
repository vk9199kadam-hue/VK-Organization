/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        vk: {
          bg: '#F5F6FA',
          card: '#FFFFFF',
          yellow: '#FFE500',
          yellowSoft: '#FFF9D6',
          ink: '#171923',
          muted: '#687080',
          border: '#E1E5EC',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
