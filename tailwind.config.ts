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
        // Paleta estilo Rocketseat (só cores, sem marca/logo)
        brand: {
          50: '#F4EFFF',
          100: '#E9DEFF',
          200: '#D3BEFF',
          300: '#B794FF',
          400: '#996DFF', // roxo claro: texto/destaque sobre fundo escuro e hover
          500: '#8257E5', // roxo primário
          600: '#7C4DDB', // primário escuro (botões)
          700: '#6F3FD4',
          800: '#5B2CB4',
          900: '#3D1E7A',
          950: '#241047',
        },
        surface: {
          dark: '#121214', // fundo da página
          card: '#202024', // cards/superfícies
          border: '#29292E', // bordas
          hover: '#29292E'
        },
        accent: {
          blue: '#996DFF',
          green: '#04D361', // sucesso/destaque
          purple: '#8257E5',
          red: '#E83F5B',   // erro
          yellow: '#FBA94C',
          orange: '#FD951F',
        },
        // Cinzas neutros da paleta (texto #E1E1E6 / secundário #A8A8B3)
        slate: {
          50: '#F5F5F7',
          100: '#E1E1E6',
          200: '#C4C4CC',
          300: '#A8A8B3',
          400: '#A8A8B3',
          500: '#8D8D99',
          600: '#7C7C8A',
          700: '#323238',
          800: '#29292E',
          900: '#202024',
          950: '#121214',
        },
        emerald: { 400: '#04D361', 500: '#04D361' }, // Success
        red: { 400: '#E83F5B', 500: '#E83F5B' },     // Error
        amber: { 400: '#FBA94C', 500: '#FBA94C' },   // Warning
        blue: { 400: '#996DFF', 500: '#8257E5' },    // Info/destaque
        purple: { 400: '#996DFF', 500: '#8257E5' },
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
