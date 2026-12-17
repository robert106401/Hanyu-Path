import type { ViewStyle } from 'react-native';
import { CLASSIC_UI, cssVar, UiToken, type UiPalette } from './palette';

/** FONT is the playful type stack: Nunito for Latin and pinyin, Noto Sans SC for hanzi. */
export const FONT = {
  ui: 'Nunito, "Noto Sans SC", system-ui, sans-serif',
  hanzi: '"Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif',
} as const;

/**
 * FONT_SYSTEM is the Standard look's UI type: the phone's own sans serif (SF Pro,
 * Roboto, Segoe UI), which reads as a serious tool and costs no download.
 */
export const FONT_SYSTEM =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif';

/** UI_FONT is the font every Text uses; it follows the theme through a CSS variable. */
export const UI_FONT = `var(--hp-font, ${FONT.ui})`;

/**
 * UI holds the themed colours. Each one reads a CSS custom property, so switching
 * theme repaints instantly without re-creating any style sheet.
 */
export const UI: UiPalette = Object.fromEntries(
  Object.values(UiToken).map((token) => [token, `var(${cssVar(token)}, ${CLASSIC_UI[token]})`]),
) as Record<UiToken, string>;

/**
 * FROSTED blurs whatever scrolls behind a floating bar or sheet when a theme turns
 * blur on. React Native's style types do not list backdropFilter, though
 * react-native-web passes it through.
 */
export const FROSTED: ViewStyle = { backdropFilter: 'var(--hp-blur, none)' } as unknown as ViewStyle;

/** lineSoft is the pale colour of a learning line (by line id); a dark theme repaints it through a CSS variable. */
export const lineSoft = (id: string, soft: string): string => `var(--hp-line-soft-${id}, ${soft})`;

/** lineInk is a learning line's text colour (by line id): its dark edge colour, which a dark theme swaps for a light tint. */
export const lineInk = (id: string, edge: string): string => `var(--hp-line-ink-${id}, ${edge})`;

/** levelTint is the pale colour of HSK level section index (0-based); a theme can repaint it through a CSS variable. */
export const levelTint = (index: number, soft: string): string => `var(--hp-level-tint-${index + 1}, ${soft})`;
