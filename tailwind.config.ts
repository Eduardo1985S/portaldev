import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Dracula Theme Palette Integration
        brand: {
          50: '#F2EAFF',
          100: '#E0D0FC',
          200: '#CEA6F9',
          300: '#BD93F9',
          400: '#BD93F9',
          500: '#BD93F9', // Dracula Purple (Primary)
          600: '#9571D1',
          700: '#795DA3',
          800: '#5D467A',
          900: '#46325C',
          950: '#2A1A5E',
        },
        surface: {
          dark: '#282A36', // Dracula Background
          card: '#1E1F29', // User Requested Card BG (Darker)
          border: '#44475A', // Dracula Selection/Comment
          hover: '#44475A'
        },
        accent: {
          blue: '#8BE9FD',   // Cyan
          green: '#50FA7B',  // Green
          purple: '#FF79C6', // Pink (Dracula Pink)
          red: '#FF5555',    // Red
          yellow: '#F1FA8C', // Yellow
          orange: '#FFB86C', // Orange
        },
        // Override standard Tailwind palettes to match Dracula
        slate: {
          50: '#F8F8F2', // Dracula Foreground
          100: '#F8F8F2',
          200: '#E2E4E9',
          300: '#D6D6D6',
          400: '#9EA6C0',
          500: '#6272A4', // Dracula Comment
          600: '#53608A',
          700: '#434D6F',
          800: '#2F364E',
          900: '#191A21',
          950: '#101116',
        },
        emerald: { 400: '#50FA7B', 500: '#50FA7B' }, // Success
        red: { 400: '#FF5555', 500: '#FF5555' },     // Error
        amber: { 400: '#FFB86C', 500: '#FFB86C' },   // Warning
        blue: { 400: '#8BE9FD', 500: '#8BE9FD' },    // Info
      },
      fontFamily: {
        display: ["Plus Jakarta Sans", "sans-serif"],
        sans: ["Plus Jakarta Sans", "sans-serif"],
        mono: ["Space Grotesk", "monospace"]
      }
    }
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries')
  ],
};
export default config;
