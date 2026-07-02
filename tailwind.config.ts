import type { Config } from 'tailwindcss';

export default {
  content: ['./src/app/**/*.{js,ts,jsx,tsx,mdx}', './src/components/**/*.{js,ts,jsx,tsx,mdx}', './src/data/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        background: '#030712',
        surface: '#111827',
        primary: '#3B82F6',
        secondary: '#8B5CF6',
        accent: '#06B6D4',
        success: '#10B981',
        text: '#F9FAFB',
        muted: '#9CA3AF',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Space Grotesk', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(255,255,255,0.08), 0 12px 40px rgba(59,130,246,0.18)',
      },
    },
  },
  plugins: [],
} satisfies Config;
