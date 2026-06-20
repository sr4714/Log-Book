import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand palette
        primary:   '#15484C',
        secondary: '#F66483',
        tertiary:  '#C877BF',
        // System grays
        'sys-gray':  '#8E8E93',
        'sys-gray2': '#AEAEB2',
        'sys-gray3': '#C7C7CC',
        'sys-gray6': '#F2F2F7',
        // Kept for habit color options in ColorPicker
        'apple-red':    '#FF3B30',
        'apple-orange': '#FF9500',
        'apple-yellow': '#FFCC00',
        'apple-green':  '#34C759',
        'apple-teal':   '#5AC8FA',
        'apple-indigo': '#5856D6',
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          'SF Pro Text',
          'Segoe UI',
          'sans-serif',
        ],
      },
      borderRadius: {
        ios:      '12px',
        'ios-lg': '18px',
        'ios-xl': '24px',
      },
      boxShadow: {
        'ios-card':  '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)',
        'ios-sheet': '0 -2px 20px rgba(0,0,0,0.12)',
      },
    },
  },
  plugins: [],
} satisfies Config
