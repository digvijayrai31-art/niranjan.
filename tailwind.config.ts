import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Libre Baskerville', 'Georgia', 'serif'],
      },
      colors: {
        // Vintage color palette
        parchment: {
          50: '#faf8f5',
          100: '#f4efe8',
          200: '#e8dfcf',
          300: '#d9cbb5',
          400: '#c5ae8f',
          500: '#b19975',
          600: '#9a8060',
          700: '#7d674f',
          800: '#554537',
          900: '#2d2420',
        },
        sepia: {
          50: '#fcf8f3',
          100: '#f5ebe0',
          200: '#e9d5c3',
          300: '#d9b896',
          400: '#c49a6c',
          500: '#a67c52',
          600: '#8b5e34',
          700: '#6d4625',
          800: '#4a2f18',
          900: '#2d1a0d',
        },
        leather: {
          50: '#f8f6f4',
          100: '#ebe5de',
          200: '#d4ccc2',
          300: '#b8a89a',
          400: '#9a8370',
          500: '#7d6a59',
          600: '#5e4d3f',
          700: '#3d3128',
          800: '#261e19',
          900: '#1a1410',
        },
        gold: {
          50: '#fefbf2',
          100: '#fdf2d9',
          200: '#f9e0a8',
          300: '#f4c76e',
          400: '#d4a03a',
          500: '#b8860b',
          600: '#96650a',
          700: '#6d4808',
          800: '#493006',
          900: '#2d1d03',
        },
        ink: {
          50: '#f4f3f0',
          100: '#e5e3dd',
          200: '#ccc9c0',
          300: '#aba69a',
          400: '#7f7868',
          500: '#5f574a',
          600: '#4a4339',
          700: '#3d3730',
          800: '#2a2622',
          900: '#1a1815',
          950: '#0d0c0a',
        },
        ember: '#c41e3a',
        forest: '#2d4a3e',
        navy: '#1a2744',
        wine: '#722f37',
        // CSS variable colors
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'paper-texture':
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4' viewBox='0 0 4 4'%3E%3Cpath fill='%23d9cbb5' fill-opacity='0.05' d='M1 3h1v1H1V3zm2-2h1v1H3V1z'%3E%3C/path%3E%3C/svg%3E\")",
        'dust-overlay': 'linear-gradient(rgba(26,24,21,0.7), rgba(26,24,21,0.9))',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'float-dust': {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)', opacity: '0' },
          '10%': { opacity: '0.6' },
          '50%': { transform: 'translateY(-100px) translateX(20px)', opacity: '0.4' },
          '90%': { opacity: '0.2' },
        },
        'float-dust-slow': {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)', opacity: '0' },
          '10%': { opacity: '0.4' },
          '50%': { transform: 'translateY(-150px) translateX(-30px)', opacity: '0.3' },
          '90%': { opacity: '0.1' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(184, 134, 11, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(184, 134, 11, 0.5)' },
        },
        'page-turn': {
          '0%': { transform: 'rotateY(0deg)' },
          '100%': { transform: 'rotateY(-180deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadein: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'float-dust': 'float-dust 15s ease-in-out infinite',
        'float-dust-slow': 'float-dust-slow 20s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
        fadein: 'fadein 1s ease-out forwards',
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: '65ch',
            color: 'hsl(var(--foreground))',
            lineHeight: '1.8',
          },
        },
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
export default config;
