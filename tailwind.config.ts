import type { Config } from 'tailwindcss';

// The app's own palette (FraudDetector frontend/index.html and reportes.html): the slate ground of the
// pages, the white cards, the navy sidebar and its two reds (#ef4444 for the logo and the active item,
// #dc2626 for the suspicious counts, dark enough for white text and for text on the light ground).
// Kept in sync by hand, since this is a separate Next.js project.
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        fondo: '#f1f5f9',
        tarjeta: '#ffffff',
        borde: '#e2e8f0',
        texto: '#0f172a',
        apagado: '#64748b',
        rojo: '#ef4444',
        acento: '#dc2626',
        barra: '#0f172a',
      },
      fontFamily: {
        sans: ['"Segoe UI"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
