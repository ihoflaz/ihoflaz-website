import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        // Fosfor yeşili CRT paleti
        void: '#010401', // sayfa zemini
        surface: '#03140a', // panel zemini
        card: '#052012', // kart zemini
        line: 'rgba(0, 255, 65, 0.22)', // çerçeve çizgileri
        shell: {
          green: '#00ff41', // parlak fosfor
          bright: '#8affab', // açık vurgu
          soft: '#c8ffd4', // ana metin
          mid: '#5fdd80', // ikincil metin
          dim: '#31a457', // sönük metin
          dark: '#0b3d1c', // koyu dolgu
          amber: '#ffb000' // uyarı/yıldız vurgusu
        },
        // Eski tema alias'ları — admin bileşenleri kullanıyor; yeşile eşlendi
        aurora: {
          cyan: '#00ff41',
          violet: '#7dffa0',
          pink: '#ffb000',
          blue: '#3fcf62'
        }
      },
      fontFamily: {
        sans: ['var(--font-term)', 'ui-monospace', 'monospace'],
        display: ['var(--font-pixel)', 'ui-monospace', 'monospace'],
        mono: ['var(--font-term)', 'ui-monospace', 'monospace']
      },
      animation: {
        blink: 'blink 1.1s steps(1) infinite',
        flicker: 'flicker 4s linear infinite'
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' }
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '97%': { opacity: '1' },
          '98%': { opacity: '0.92' },
          '99%': { opacity: '0.98' }
        }
      }
    }
  },
  plugins: []
};

export default config;
