import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Paleta de colores de Color Hunt
        // https://colorhunt.co/palette/f9f8f6efe9e3d9cfc7c9b59c
        palette: {
          lightest: '#F9F8F6',  // Beige muy claro
          light: '#EFE9E3',     // Beige claro
          medium: '#D9CFC7',    // Beige medio
          dark: '#C9B59C',      // Beige/marrón claro
        },
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'pulse-slow': 'pulse 3s infinite',
        'spin-slow': 'spin 3s linear infinite',
        'float': 'float 3s ease-in-out infinite',
        'scale-in': 'scaleIn 0.5s ease-out',
        'confetti': 'confetti 0.6s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '50%': { transform: 'scale(1.2)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        confetti: {
          '0%': { 
            transform: 'translate(0, 0) rotate(0deg) scale(1)', 
            opacity: '1' 
          },
          '100%': { 
            transform: 'translate(var(--end-x, -100px), var(--end-y, -100px)) rotate(720deg) scale(0)', 
            opacity: '0' 
          },
        },
      },
    },
  },
  plugins: [],
}
export default config

