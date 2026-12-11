/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/features/**/*.{js,ts,jsx,tsx,mdx}',
    './src/shared/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#2563eb',
        secondary: '#fbbf24',
        navy: '#0f172a',
        accent: '#f43f5e',
        success: '#16a34a',
        highlight: '#f97316',
        muted: '#64748b',
        'card-dark': '#2F2F2F',
        'bg-dark': '#212121',
        // Canonical theme tokens
        'bg-light': '#F7F7F8',
        surface: '#FFFFFF',
        content: '#1F1F1F',
        'muted-text': '#6B6B6B',
        'border-light': '#E5E5E5',
        'accent-light': '#111111',
        'surface-dark': '#2F2F2F',
        'text-dark': '#F5F5F5',
        'muted-dark': '#B4B4B4',
        'border-dark': '#424242',
        'accent-dark': '#FFFFFF',
      },
      fontFamily: {
        display: ['"Baloo 2"', 'cursive', 'sans-serif'],
        body: ['Nunito', 'sans-serif'],
        sans: ['Nunito', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['2.5rem', { lineHeight: '1.1', fontWeight: '700' }],
        'display-lg': ['2rem', { lineHeight: '1.2', fontWeight: '700' }],
        'display-md': ['1.5rem', { lineHeight: '1.3', fontWeight: '600' }],
      },
      borderRadius: {
        DEFAULT: '0.5rem',
        card: '0.75rem',
        modal: '1rem',
        pill: '9999px',
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.06), 0 2px 8px rgba(0,0,0,0.04)',
        'card-hover': '0 4px 16px rgba(0,0,0,0.10), 0 1px 4px rgba(0,0,0,0.06)',
        dropdown: '0 8px 32px rgba(0,0,0,0.10), 0 2px 8px rgba(0,0,0,0.05)',
        btn: '0 1px 3px rgba(0,0,0,0.12)',
        'btn-blue': '0 2px 8px rgba(37,99,235,0.30)',
        panel: '0 0 0 1px rgba(0,0,0,0.04), 0 4px 24px rgba(0,0,0,0.06)',
      },
    },
  },
  plugins: [],
};
