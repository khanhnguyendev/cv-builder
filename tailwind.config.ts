import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
      },
      colors: {
        ink: {
          50: '#f7f7f8',
          100: '#eeeef1',
          200: '#d9d9df',
          300: '#b8b8c2',
          400: '#8f8fa0',
          500: '#6b6b7d',
          600: '#4d4d5e',
          700: '#3a3a48',
          800: '#252531',
          900: '#14141c',
        },
        accent: {
          DEFAULT: '#2f66e0',
          fg: '#ffffff',
        },
      },
    },
  },
  plugins: [],
};

export default config;
