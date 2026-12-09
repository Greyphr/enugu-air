/**
 * Enugu Air Design Tokens
 *
 * PROVISIONAL COLORS — Not official Enugu Air brand colors.
 * Replace with official brand guidelines when provided.
 *
 * Design direction: Modern, Clean, Minimalist, Professional, Premium
 * Inspired by: Air Peace, United Airlines, Ibom Air
 */

export const designTokens = {
  // Brand Colors — Provisional (deep teal/green inspired by Nigerian aviation)
  brand: {
    50: '#f0f7f6',
    100: '#dcefec',
    200: '#bcdfda',
    300: '#8ccbbf',
    400: '#5ab3a0',
    500: '#389984', // Primary brand
    600: '#2d7d6b',
    700: '#266356',
    800: '#224f46',
    900: '#1f413a',
    950: '#10241f',
  },

  // Surface Colors — Neutral grays with subtle warmth
  surface: {
    50: '#fafafa',
    100: '#f5f5f5',
    200: '#e5e5e5',
    300: '#d4d4d4',
    400: '#a3a3a3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
    950: '#0a0a0a',
  },

  // Accent Colors — Warm gold/amber for CTAs and highlights
  accent: {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b', // Primary accent
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
    900: '#78350f',
    950: '#451a03',
  },

  // Status Colors
  status: {
    success: '#16a34a',
    warning: '#f59e0b',
    error: '#dc2626',
    info: '#2563eb',
  },

  // Typography
  fontFamily: {
    sans: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    display: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },

  fontSize: {
    xs: ['0.75rem', { lineHeight: '1.5' }],
    sm: ['0.875rem', { lineHeight: '1.5' }],
    base: ['1rem', { lineHeight: '1.6' }],
    lg: ['1.125rem', { lineHeight: '1.6' }],
    xl: ['1.25rem', { lineHeight: '1.5' }],
    '2xl': ['1.5rem', { lineHeight: '1.4' }],
    '3xl': ['1.875rem', { lineHeight: '1.3' }],
    '4xl': ['2.25rem', { lineHeight: '1.2' }],
    '5xl': ['3rem', { lineHeight: '1.1' }],
  },

  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },

  // Spacing Scale
  spacing: {
    0: '0',
    1: '0.25rem',
    2: '0.5rem',
    3: '0.75rem',
    4: '1rem',
    5: '1.25rem',
    6: '1.5rem',
    7: '1.75rem',
    8: '2rem',
    10: '2.5rem',
    12: '3rem',
    16: '4rem',
    20: '5rem',
    24: '6rem',
  },

  // Border Radius
  borderRadius: {
    none: '0',
    sm: '0.25rem',
    DEFAULT: '0.5rem',
    md: '0.75rem',
    lg: '1rem',
    xl: '1.5rem',
    '2xl': '2rem',
    full: '9999px',
  },

  // Shadows
  boxShadow: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    DEFAULT: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
    xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  },

  // Transitions
  transitionDuration: {
    fast: '150ms',
    DEFAULT: '250ms',
    slow: '350ms',
  },

  transitionTiming: {
    DEFAULT: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },

  // Breakpoints (mobile-first)
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },

  // Z-Index Scale
  zIndex: {
    hide: '-1',
    base: '0',
    dropdown: '100',
    sticky: '200',
    fixed: '300',
    modalBackdrop: '400',
    modal: '500',
    popover: '600',
    tooltip: '700',
    toast: '800',
  },
} as const;

export type DesignTokens = typeof designTokens;

// CSS Custom Properties Generator
export function generateCSSVariables(): string {
  const tokens = designTokens;
  let css = ':root {\n';

  // Brand colors
  Object.entries(tokens.brand).forEach(([key, value]) => {
    css += `  --color-brand-${key}: ${value};\n`;
  });

  // Surface colors
  Object.entries(tokens.surface).forEach(([key, value]) => {
    css += `  --color-surface-${key}: ${value};\n`;
  });

  // Accent colors
  Object.entries(tokens.accent).forEach(([key, value]) => {
    css += `  --color-accent-${key}: ${value};\n`;
  });

  // Status colors
  Object.entries(tokens.status).forEach(([key, value]) => {
    css += `  --color-status-${key}: ${value};\n`;
  });

  // Font families
  css += `  --font-sans: ${tokens.fontFamily.sans};\n`;
  css += `  --font-display: ${tokens.fontFamily.display};\n`;

  css += '}\n\n';

  // Dark mode overrides
  css += '@media (prefers-color-scheme: dark) {\n';
  css += '  :root {\n';
  css += '    --color-surface-50: #0a0a0a;\n';
  css += '    --color-surface-100: #171717;\n';
  css += '    --color-surface-200: #262626;\n';
  css += '    --color-surface-300: #404040;\n';
  css += '    --color-surface-400: #525252;\n';
  css += '    --color-surface-500: #737373;\n';
  css += '    --color-surface-600: #a3a3a3;\n';
  css += '    --color-surface-700: #d4d4d4;\n';
  css += '    --color-surface-800: #e5e5e5;\n';
  css += '    --color-surface-900: #f5f5f5;\n';
  css += '    --color-surface-950: #fafafa;\n';
  css += '  }\n';
  css += '}\n';

  return css;
}