import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        display: ['var(--font-fraunces)', 'Source Serif 4', 'Georgia', 'serif'],
        mono: ['var(--font-jetbrains-mono)', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      fontSize: {
        // DS scale — [size, lineHeight]
        'ds-xs': ['12px', '16px'],
        'ds-sm': ['14px', '20px'],
        'ds-base': ['15px', '24px'],
        'ds-lg': ['17px', '26px'],
        'ds-xl': ['20px', '28px'],
        'ds-2xl': ['24px', '32px'],
        'ds-3xl': ['30px', '38px'],
        'ds-4xl': ['40px', '44px'],
        'ds-5xl': ['56px', '60px'],
      },
      letterSpacing: {
        'ds-display': '-0.02em',
        'ds-wide': '0.08em',
      },
      colors: {
        // legacy — kept for the working MVP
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
        // DS palette — token-backed, dark-mode aware
        neutral: {
          0: 'var(--neutral-0)',
          50: 'var(--neutral-50)',
          100: 'var(--neutral-100)',
          200: 'var(--neutral-200)',
          300: 'var(--neutral-300)',
          400: 'var(--neutral-400)',
          500: 'var(--neutral-500)',
          600: 'var(--neutral-600)',
          700: 'var(--neutral-700)',
          800: 'var(--neutral-800)',
          900: 'var(--neutral-900)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          hover: 'var(--accent-hover)',
          fg: 'var(--accent-fg)',
          soft: 'var(--accent-soft)',
        },
        success: {
          DEFAULT: 'var(--success)',
          soft: 'var(--success-soft)',
          fg: 'var(--success-fg)',
        },
        warning: {
          DEFAULT: 'var(--warning)',
          soft: 'var(--warning-soft)',
          fg: 'var(--warning-fg)',
        },
        danger: {
          DEFAULT: 'var(--danger)',
          soft: 'var(--danger-soft)',
          fg: 'var(--danger-fg)',
        },
        info: {
          DEFAULT: 'var(--info)',
          soft: 'var(--info-soft)',
          fg: 'var(--info-fg)',
        },
        surface: {
          page: 'var(--surface-page)',
          raised: 'var(--surface-raised)',
          sunken: 'var(--surface-sunken)',
          overlay: 'var(--surface-overlay)',
        },
        content: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          tertiary: 'var(--text-tertiary)',
          'on-accent': 'var(--text-on-accent)',
        },
        stroke: {
          subtle: 'var(--border-subtle)',
          strong: 'var(--border-strong)',
        },
      },
      borderColor: {
        DEFAULT: 'var(--border-subtle)',
      },
      borderRadius: {
        'ds-sm': '4px',
        'ds-md': '8px',
        'ds-lg': '12px',
        'ds-xl': '16px',
        'ds-2xl': '24px',
      },
      boxShadow: {
        'ds-xs': 'var(--shadow-xs)',
        'ds-sm': 'var(--shadow-sm)',
        'ds-md': 'var(--shadow-md)',
        'ds-lg': 'var(--shadow-lg)',
        'ds-focus': 'var(--shadow-focus-ring)',
      },
      spacing: {
        '18': '72px',
      },
      transitionTimingFunction: {
        'ds-standard': 'cubic-bezier(0.2, 0, 0, 1)',
      },
      transitionDuration: {
        'ds-fast': '120ms',
        'ds-base': '160ms',
        'ds-slow': '200ms',
      },
      keyframes: {
        'ds-spin': { to: { transform: 'rotate(360deg)' } },
        'ds-shimmer': {
          '0%': { backgroundPosition: '-420px 0' },
          '100%': { backgroundPosition: '420px 0' },
        },
        'ds-toast-in': {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'ds-pulse': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.55' },
        },
      },
      animation: {
        'ds-spin': 'ds-spin 0.6s linear infinite',
        'ds-shimmer': 'ds-shimmer 1.4s linear infinite',
        'ds-toast-in': 'ds-toast-in 0.3s ease',
        'ds-pulse': 'ds-pulse 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
