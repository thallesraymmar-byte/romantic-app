/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        romantic: {
          rose: '#D29197',       // Rosa queimado
          wine: '#803445',       // Vinho
          nude: '#E6D3C8',       // Nude
          cream: '#F4EFEA',      // Creme
          white: '#FAFAFA',      // Branco quente
          gold: '#C5A880',       // Dourado suave
          dark: '#2A1B1D',       // Fundo escuro premium (constelação)
        },
        theme: {
          bg: 'var(--bg-main)',
          card: 'var(--bg-card)',
          text: 'var(--text-main)',
          muted: 'var(--text-muted)',
          heading: 'var(--text-heading)',
          border: 'var(--border-color)',
          accent: 'var(--accent-color)',
          primary: 'var(--primary-color)',
          secondary: 'var(--secondary-color)',
          button_bg: 'var(--button-bg)',
          button_text: 'var(--button-text)'
        }
      },
      fontFamily: {
        serif: ['var(--heading-font, "Playfair Display")', 'serif'],
        sans: ['var(--body-font, "Inter")', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(128, 52, 69, 0.1)',
        'card': '0 4px 20px 0 rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
}
