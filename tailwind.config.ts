import type { Config } from 'tailwindcss';
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { 900:'#082B39', 700:'#0B3D4F', 500:'#1B6B87', 300:'#4FA3C7', 100:'#E3F1F6' },
        accent: { 500: '#FFB020' },
        success: { 500: '#2E9E6B' },
        warning: { 500: '#E8A33D' },
        danger:  { 500: '#D64545' },
        gray: { 900:'#1A2024', 600:'#5B6B73', 300:'#C9D3D8', 100:'#F2F5F7' },
        surface: 'var(--bg-surface)',
        app: 'var(--bg-app)',
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        'border-default': 'var(--border-default)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        display: ['40px', { lineHeight: '48px', fontWeight: '700' }],
        h1: ['32px', { lineHeight: '40px', fontWeight: '700' }],
        h2: ['24px', { lineHeight: '32px', fontWeight: '600' }],
        h3: ['20px', { lineHeight: '28px', fontWeight: '600' }],
        'body-l': ['16px', { lineHeight: '24px' }],
        'body-m': ['14px', { lineHeight: '20px' }],
        caption: ['12px', { lineHeight: '16px', fontWeight: '500' }],
      },
      borderRadius: { sm:'6px', md:'10px', lg:'14px', xl:'20px', pill:'999px' },
      boxShadow: {
        sm: '0 1px 2px rgba(8,43,57,.06)',
        md: '0 4px 12px rgba(8,43,57,.10)',
        lg: '0 12px 32px rgba(8,43,57,.16)',
        focus: '0 0 0 2px #1B6B87, 0 0 0 4px #E3F1F6',
      },
      transitionDuration: { fast:'120ms', base:'200ms', slow:'320ms' },
    },
  },
  plugins: [],
} satisfies Config;
