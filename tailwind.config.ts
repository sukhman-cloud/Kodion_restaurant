import type { Config } from 'tailwindcss';

// Import theme configuration
// Note: Tailwind processes this at build time, not runtime
const colors = {
  primary: {
    50: '#fff7ed',
    100: '#ffedd5',
    200: '#fed7aa',
    300: '#fdba74',
    400: '#fb923c',
    500: '#f97316',
    600: '#ea580c',
    700: '#c2410c',
    800: '#9a3412',
    900: '#7c2d12',
    950: '#431407',
  },
  secondary: {
    50: '#fef2f2',
    100: '#fee2e2',
    200: '#fecaca',
    300: '#fca5a5',
    400: '#f87171',
    500: '#ef4444',
    600: '#dc2626',
    700: '#b91c1c',
    800: '#991b1b',
    900: '#7f1d1d',
    950: '#450a0a',
  },
  accent: {
    50: '#fefce8',
    100: '#fef9c3',
    200: '#fef08a',
    300: '#fde047',
    400: '#facc15',
    500: '#eab308',
    600: '#ca8a04',
    700: '#a16207',
    800: '#854d0e',
    900: '#713f12',
    950: '#422006',
  },
  dark: {
    50: '#f7f7f7',
    100: '#e3e3e3',
    200: '#c8c8c8',
    300: '#a4a4a4',
    400: '#818181',
    500: '#666666',
    600: '#515151',
    700: '#434343',
    800: '#383838',
    900: '#1a1a1a',
    950: '#0a0a0a',
  },
  glass: {
    light: 'rgba(255, 255, 255, 0.1)',
    lighter: 'rgba(255, 255, 255, 0.05)',
    dark: 'rgba(0, 0, 0, 0.3)',
    darker: 'rgba(0, 0, 0, 0.5)',
  },
  success: {
    light: '#86efac',
    DEFAULT: '#22c55e',
    dark: '#166534',
  },
  warning: {
    light: '#fcd34d',
    DEFAULT: '#f59e0b',
    dark: '#b45309',
  },
  error: {
    light: '#fca5a5',
    DEFAULT: '#ef4444',
    dark: '#991b1b',
  },
  info: {
    light: '#93c5fd',
    DEFAULT: '#3b82f6',
    dark: '#1e40af',
  },
  background: {
    light: '#ffffff',
    dark: '#0a0a0a',
  },
  text: {
    light: '#1a1a1a',
    dark: '#ffffff',
  },
};

const gradients = {
  primary: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
  secondary: 'linear-gradient(135deg, #fb923c 0%, #ef4444 100%)',
  accent: 'linear-gradient(135deg, #facc15 0%, #f97316 100%)',
  rainbow: 'linear-gradient(135deg, #f97316 0%, #ef4444 50%, #facc15 100%)',
  radial: 'radial-gradient(circle, #f97316 0%, #ea580c 100%)',
  conic: 'conic-gradient(from 180deg at 50% 50%, #f97316, #ef4444, #facc15, #f97316)',
  animated: 'linear-gradient(270deg, #f97316, #ef4444, #facc15)',
};

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      // Colors from centralized theme
      colors,

      // Typography
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'Consolas', 'Monaco', 'Courier New', 'monospace'],
        heading: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        body: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
      },

      fontSize: {
        'display-1': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-2': ['3.75rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-3': ['3rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'heading-1': ['2.5rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'heading-2': ['2rem', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
        'heading-3': ['1.75rem', { lineHeight: '1.3' }],
        'heading-4': ['1.5rem', { lineHeight: '1.4' }],
        'heading-5': ['1.25rem', { lineHeight: '1.4' }],
        'heading-6': ['1.125rem', { lineHeight: '1.5' }],
        'body-lg': ['1.125rem', { lineHeight: '1.75' }],
        'body': ['1rem', { lineHeight: '1.625' }],
        'body-sm': ['0.875rem', { lineHeight: '1.5' }],
        'caption': ['0.875rem', { lineHeight: '1.25' }],
      },

      // Container configuration
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '2rem',
          lg: '4rem',
          xl: '5rem',
          '2xl': '6rem',
        },
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
          '2xl': '1400px',
        },
      },

      // Backdrop blur
      backdropBlur: {
        xs: '2px',
      },

      // Box shadow with glow effects
      boxShadow: {
        'glow-sm': '0 0 10px rgba(249, 115, 22, 0.3)',
        'glow-md': '0 0 20px rgba(249, 115, 22, 0.5)',
        'glow-lg': '0 0 30px rgba(249, 115, 22, 0.6)',
        'glow-primary': '0 0 20px rgba(249, 115, 22, 0.5)',
        'glow-secondary': '0 0 20px rgba(239, 68, 68, 0.5)',
        'glow-accent': '0 0 20px rgba(234, 179, 8, 0.5)',
      },

      // Background images with gradients
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'gradient-primary': gradients.primary,
        'gradient-secondary': gradients.secondary,
        'gradient-accent': gradients.accent,
        'gradient-rainbow': gradients.rainbow,
        'gradient-animated': gradients.animated,
      },

      // Animations
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 20s ease-in-out infinite',
        'float-slow-reverse': 'float-slow-reverse 25s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'pulse-very-slow': 'pulse-very-slow 8s ease-in-out infinite',
        'gradient': 'gradient 8s ease infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-in': 'slide-in 0.3s ease-out',
        'slide-out': 'slide-out 0.3s ease-in',
        'fade-in': 'fade-in 0.3s ease-in',
        'fade-out': 'fade-out 0.3s ease-out',
        'bounce-slow': 'bounce 3s infinite',
      },

      // Keyframes
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px) scale(1)', opacity: '0.6' },
          '50%': { transform: 'translateY(-30px) scale(1.1)', opacity: '0.8' },
        },
        'float-slow-reverse': {
          '0%, 100%': { transform: 'translateY(0px) scale(1.1)', opacity: '0.5' },
          '50%': { transform: 'translateY(30px) scale(0.9)', opacity: '0.7' },
        },
        'pulse-very-slow': {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '0.6' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(249, 115, 22, 0.5), 0 0 10px rgba(249, 115, 22, 0.3)' },
          '100%': { boxShadow: '0 0 20px rgba(249, 115, 22, 0.8), 0 0 30px rgba(249, 115, 22, 0.4)' },
        },
        'slide-in': {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        'slide-out': {
          '0%': { transform: 'translateX(0)', opacity: '1' },
          '100%': { transform: 'translateX(100%)', opacity: '0' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-out': {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
