import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'Helvetica Neue', 'sans-serif'],
        display: ['Josefin Sans', 'sans-serif'],
      },
      colors: {
        brand: {
          black:     '#000000',
          dark:      '#1D1D1F',
          g1:        '#F5F5F7',
          g2:        '#E8E8ED',
          g3:        '#D2D2D7',
          g4:        '#86868B',
          g5:        '#6E6E73',
          g6:        '#3A3A3C',
          white:     '#FFFFFF',
        },
      },
      letterSpacing: {
        logo:    '0.28em',
        sublogo: '0.36em',
        caps:    '0.18em',
        wide:    '0.12em',
      },
      animation: {
        blink:  'blink 0.9s step-end infinite',
        scroll: 'scrollArrow 2s ease-in-out infinite',
      },
      keyframes: {
        blink: {
          '50%': { opacity: '0' },
        },
        scrollArrow: {
          '0%, 100%': { opacity: '0.3', transform: 'scaleY(0.6)' },
          '50%':      { opacity: '1',   transform: 'scaleY(1)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
