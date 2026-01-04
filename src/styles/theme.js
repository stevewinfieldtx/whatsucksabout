import { config } from '../config/appConfig';

export const colors = {
  // Backgrounds
  bgDark: '#0d0d0c',
  bgCard: '#161614',
  bgElevated: '#1e1e1b',
  bgHover: '#222220',
  
  // Text
  textPrimary: '#f5f5f3',
  textSecondary: '#a3a299',
  textMuted: '#5c5c56',
  
  // App-specific (from config)
  primary: config.colors.primary,
  primaryLight: config.colors.primaryLight,
  primaryBg: config.colors.primaryBg,
  accent: config.colors.accent,
  
  // Semantic (always the same)
  success: '#4ade80',
  successBg: 'rgba(74, 222, 128, 0.15)',
  error: '#ef4444',
  errorBg: 'rgba(239, 68, 68, 0.15)',
  
  // UI
  border: '#2a2a26',
  borderLight: '#3a3a34',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: '700',
  },
  h2: {
    fontSize: 24,
    fontWeight: '600',
  },
  h3: {
    fontSize: 18,
    fontWeight: '600',
  },
  body: {
    fontSize: 16,
    fontWeight: '400',
  },
  caption: {
    fontSize: 14,
    fontWeight: '400',
  },
  small: {
    fontSize: 12,
    fontWeight: '400',
  },
};
