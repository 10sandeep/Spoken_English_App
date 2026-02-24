import { Shadow } from '../types';

export const COLORS = {
  primary: '#FF6B35',
  primaryLight: '#FF8C5A',
  primaryDark: '#E85520',
  secondary: '#2D6A4F',
  secondaryLight: '#40916C',
  accent: '#FFD166',
  background: '#FFF8F3',
  card: '#FFFFFF',
  text: '#1A1A2E',
  textLight: '#6B7280',
  textMuted: '#9CA3AF',
  border: '#F0E6DC',
  success: '#06D6A0',
  error: '#EF476F',
  warning: '#FFD166',
  white: '#FFFFFF',
  shadow: 'rgba(255, 107, 53, 0.15)',
} as const;

export const SIZES = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  radius: 12,
  radiusLg: 20,
  radiusFull: 999,
} as const;

export const SHADOWS: Record<string, Shadow> = {
  card: {
    shadowColor: '#FF6B35',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 5,
  },
  button: {
    shadowColor: '#FF6B35',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 8,
  },
};
