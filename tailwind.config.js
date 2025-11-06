/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        vib: {
          blue: {
            DEFAULT: '#0066CC',
            dark: '#004C99',
            light: '#CCE5FF',
            ultralight: '#E5F2FF',
          },
          orange: {
            DEFAULT: '#FF8C42',
            light: '#FFB74D',
            ultralight: '#FFE8CC',
            pale: '#FFF4E6',
          },
        },
        status: {
          completed: '#10B981',
          progress: '#FF8C42',
          overdue: '#EF4444',
          pending: '#94A3B8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', 'SF Pro', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
