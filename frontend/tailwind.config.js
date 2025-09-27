/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'neutral-bg': 'var(--neutral-bg, #F5F5F5)',
        'panel': 'var(--panel, #FFFFFF)',
        'neutral-text': 'var(--neutral-text, #1F2A44)',
        'neutral-bg-dark': 'var(--neutral-bg-dark, #1F2A44)',
        'panel-dark': 'var(--panel-dark, #374151)',
        'neutral-text-dark': 'var(--neutral-text-dark, #E5E7EB)',
        'primary': {
          500: 'var(--primary-500, #0284C7)',
          600: 'var(--primary-600, #026AA7)',
          'dark-500': 'var(--primary-dark-500, #60A5FA)',
          'dark-600': 'var(--primary-dark-600, #3B82F6)',
        },
        'secondary': {
          500: 'var(--secondary-500, #F59E0B)',
          600: 'var(--secondary-600, #D97706)',
          'dark-500': 'var(--secondary-dark-500, #FBBF24)',
          'dark-600': 'var(--secondary-dark-600, #F59E0B)',
        },
        'success': {
          500: 'var(--success-500, #059669)',
          600: 'var(--success-600, #047857)',
          'dark-500': 'var(--success-dark-500, #34D399)',
          'dark-600': 'var(--success-dark-600, #10B981)',
        },
        'error': {
          500: 'var(--error-500, #6B7280)',
          600: 'var(--error-600, #4B5563)',
          'dark-500': 'var(--error-dark-500, #9CA3AF)',
          'dark-600': 'var(--error-dark-600, #6B7280)',
        },
      },
    },
  },
  plugins: [],
};