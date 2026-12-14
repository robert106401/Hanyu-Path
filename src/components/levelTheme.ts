import type { HskLevel } from '../content/types';
import { Platform } from 'react-native';
import { COLORS } from '../theme';

/** LevelTheme colours one HSK level wherever it appears, so each level reads as its own stage. */
export type LevelTheme = { bg: string; edge: string; soft: string };

const LEVEL_THEMES: readonly LevelTheme[] = [
  { bg: COLORS.red, edge: COLORS.redEdge, soft: '#FFE3DC' },
  { bg: COLORS.jade, edge: COLORS.jadeEdge, soft: '#DFF7E8' },
  { bg: COLORS.sky, edge: COLORS.skyEdge, soft: '#E2F2FD' },
  { bg: '#8B5CF6', edge: '#6D3FD4', soft: '#EEE6FF' },
  { bg: '#D97706', edge: '#A85A04', soft: '#FCEFD9' },
  { bg: '#0F766E', edge: '#0A5751', soft: '#D8F1EE' },
];

/** themeOf returns the colours of an HSK level. */
export const themeOf = (level: HskLevel): LevelTheme => LEVEL_THEMES[(level - 1) % LEVEL_THEMES.length];

/**
 * levelTint is the pale level colour behind a whole section (such as a level's mock papers).
 * On the web a theme can repaint it through a CSS variable, so dark themes get a dark tint.
 */
export const levelTint = (level: HskLevel): string => {
  const index = (level - 1) % LEVEL_THEMES.length;
  const soft = LEVEL_THEMES[index].soft;
  return Platform.OS === 'web' ? `var(--hp-level-tint-${index + 1}, ${soft})` : soft;
};
