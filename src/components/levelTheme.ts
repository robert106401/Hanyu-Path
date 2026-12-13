import type { HskLevel } from '../content/types';
import { COLORS } from '../theme';

/** LevelTheme colours one HSK level wherever it appears, so each level reads as its own stage. */
export type LevelTheme = { bg: string; edge: string; soft: string };

const LEVEL_THEMES: readonly LevelTheme[] = [
  { bg: COLORS.red, edge: COLORS.redEdge, soft: '#FFE3DC' },
  { bg: COLORS.jade, edge: COLORS.jadeEdge, soft: '#DFF7E8' },
  { bg: COLORS.sky, edge: COLORS.skyEdge, soft: '#E2F2FD' },
  { bg: '#8B5CF6', edge: '#6D3FD4', soft: '#EEE6FF' },
];

/** themeOf returns the colours of an HSK level. */
export const themeOf = (level: HskLevel): LevelTheme => LEVEL_THEMES[(level - 1) % LEVEL_THEMES.length];
