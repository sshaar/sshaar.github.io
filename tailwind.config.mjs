import colors from 'tailwindcss/colors';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Ocean blue, sampled from the sea behind the portrait.
        accent: {
          50: '#eef6fd',
          100: '#d9eafa',
          200: '#b3d5f4',
          300: '#86bdee',
          400: '#4f9ade',
          500: '#2b7cc7',
          600: '#1b62a6',
          700: '#174f87',
          800: '#143f6d',
          900: '#12314f',
        },
        // Dry-grass gold from the same photo; for small details only.
        coast: {
          DEFAULT: '#f0ae2e',
          soft: '#fdefcf',
          deep: '#7a4d00',
        },
        // Follow light/dark mode through the variables in global.css.
        sky: {
          ...colors.sky,
          band: 'rgb(var(--sky-band) / <alpha-value>)',
          surf: 'rgb(var(--sky-surf) / <alpha-value>)',
        },
        ink: {
          DEFAULT: '#1a2129',
          muted: '#4a5460',
          subtle: '#626d7a',
        },
        paper: {
          DEFAULT: '#fffefb',
          raised: '#ffffff',
        },
        // 300 and below are light-mode lines and fills; 400 and up are the
        // dark-mode text and navy surfaces.
        zinc: {
          50: '#f7f9fb',
          100: '#eef2f6',
          200: '#dfe6ed',
          300: '#c5d0db',
          400: '#aab5c2',
          500: '#8b97a6',
          600: '#566373',
          700: '#36465a',
          800: '#22303f',
          900: '#152130',
          950: '#0c1520',
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            maxWidth: '68ch',
            color: theme('colors.ink.DEFAULT'),
            a: {
              color: theme('colors.accent.700'),
              textDecoration: 'underline',
              textUnderlineOffset: '2px',
              '&:hover': { color: theme('colors.accent.900') },
            },
            'h1,h2,h3,h4': {
              fontFamily: theme('fontFamily.sans').join(', '),
              fontWeight: '600',
              letterSpacing: '-0.02em',
            },
          },
        },
        invert: {
          css: {
            color: '#e4e4e7',
            a: {
              color: theme('colors.accent.400'),
              '&:hover': { color: theme('colors.accent.300') },
            },
            'h1,h2,h3,h4,strong': { color: '#fafafa' },
          },
        },
      }),
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
