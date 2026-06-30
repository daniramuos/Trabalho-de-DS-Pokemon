/** @type {import('tailwindcss').Config} */
export default {
  // Habilita o dark mode via classe no elemento raiz (estratégia 'class').
  // Isso nos dá controle total para alternar o tema via JavaScript.
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      // Paleta customizada inspirada no universo Pokémon:
      // cores primárias neon sobre fundos profundos de carbono.
      colors: {
        pokemon: {
          red:    '#FF3B3B',
          yellow: '#FFD700',
          blue:   '#4A90E2',
          dark:   '#1A1A2E',
          card:   '#16213E',
          border: '#0F3460',
          muted:  '#A0AEC0',
        },
      },
      fontFamily: {
        // Fonte display de alto impacto para títulos (carregada via @import no CSS).
        display: ['"Press Start 2P"', 'monospace'],
        // Fonte utilitária limpa para corpo e labels.
        body:    ['"Inter"', 'sans-serif'],
      },
      // Animações customizadas para o estado de loading e hover nos cards.
      keyframes: {
        'fade-in-up': {
          '0%':   { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 8px 2px rgba(74,144,226,0.3)' },
          '50%':       { boxShadow: '0 0 20px 6px rgba(74,144,226,0.7)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.35s ease-out both',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
