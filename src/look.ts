import { Platform, type ViewStyle } from 'react-native';
import { STANDARD_LEVEL_TINTS, STANDARD_UI, type UiPalette } from './palette';

/**
 * look.ts (phone apps) gives the Standard look with fixed values: the phone apps
 * cannot repaint through CSS variables, so they show the web's default theme.
 */

/** SYSTEM_FONT is the phone's own sans serif, which is what the Standard look uses. */
const SYSTEM_FONT = Platform.select({ ios: 'System', default: 'sans-serif' });

/** FONT is the phone's type: the system font for Latin and pinyin, PingFang on iPhone for hanzi. */
export const FONT = {
  ui: SYSTEM_FONT,
  hanzi: Platform.select({ ios: 'PingFang SC', default: 'sans-serif' }),
} as const;

/** FONT_SYSTEM is the Standard look's UI type: the phone's own sans serif. */
export const FONT_SYSTEM = SYSTEM_FONT;

/** UI_FONT is the font every Text uses. */
export const UI_FONT = SYSTEM_FONT;

/** UI holds the Standard look's colours. */
export const UI: UiPalette = STANDARD_UI;

/** FROSTED is empty: no phone-app look blurs its bars. */
export const FROSTED: ViewStyle = {};

/** lineSoft is the pale colour of a learning line; native builds have only the light look, so it is the line's own. */
export const lineSoft = (_id: string, soft: string): string => soft;

/** lineInk is a learning line's text colour; native builds have only the light look, so it is the line's dark edge colour. */
export const lineInk = (_id: string, edge: string): string => edge;

/** levelTint is the Standard look's pale colour of HSK level section index (0-based). */
export const levelTint = (index: number, soft: string): string => STANDARD_LEVEL_TINTS[index] ?? soft;
