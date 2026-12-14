/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // Dark theme. The names describe roles, not colours: `paper` is the page, `ink` is the text.
      colors: {
        paper: {
          DEFAULT: '#0B0C10',
          deep: '#181B23',
          card: '#11131A',
        },
        ink: {
          DEFAULT: '#F3F1EA',
          soft: '#C2C1C8',
          muted: '#8D8C97',
          faint: '#5A5A66',
        },
        line: {
          DEFAULT: '#242732',
          strong: '#3A3E4D',
        },
        accent: {
          DEFAULT: '#7C96FF',
          hover: '#9DB1FF',
          soft: '#182048',
        },
      },
      fontFamily: {
        sans: ['Figtree', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        page: '78rem',
      },
      letterSpacing: {
        label: '0.14em',
      },
    },
  },
  plugins: [],
};
