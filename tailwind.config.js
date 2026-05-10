/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: '#8B61F6',
        secondary: '#F2CE3D',
        background: '#121212',
        surface: '#181818',
        'text-main': '#FFFFFF',
        'text-secondary': 'rgba(255, 255, 255, 0.7)',
        border: 'rgba(255, 255, 255, 0.1)',
      },
      spacing: {
        'base': '4px',
        'card': '16px',
        'section': '40px',
        'container': '24px',
      },
      borderRadius: {
        'pill': '999px',
        'card': '16px',
      },
      boxShadow: {
        'glow': '0 0 40px rgba(139, 97, 246, 0.15)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.3)',
        'hover': '0 8px 32px rgba(139, 97, 246, 0.2)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.5', boxShadow: '0 0 20px rgba(139, 97, 246, 0.3)' },
          '50%': { opacity: '1', boxShadow: '0 0 40px rgba(139, 97, 246, 0.6)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
