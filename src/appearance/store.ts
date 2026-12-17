import { STANDARD_UI, ThemeStyle, type UiPalette } from '../theme';
import { HomeLayout, ThemeId } from './themes';

/**
 * store.ts (phone apps) keeps the Standard look, the web's default: the phone apps paint
 * fixed colours, so they cannot switch themes yet and the picker stays hidden.
 */

/** THEMES_SUPPORTED is false in the phone apps, which keep the Standard look. */
export const THEMES_SUPPORTED = false;

/** setTheme does nothing in the phone apps. */
export function setTheme(_id: ThemeId): void {}

/** useThemeId is always Standard in the phone apps. */
export function useThemeId(): ThemeId {
  return ThemeId.Standard;
}

/** useUiPalette returns the Standard colours, for SVG fills and strokes. */
export function useUiPalette(): UiPalette {
  return STANDARD_UI;
}

/** useThemeStyle is always the refined Standard style in the phone apps. */
export function useThemeStyle(): ThemeStyle {
  return ThemeStyle.Refined;
}

/** standardColour is always Standard in the phone apps. */
export function standardColour(): ThemeId {
  return ThemeId.Standard;
}

/** useHomeLayout is always the course outline in the phone apps, matching the Standard look. */
export function useHomeLayout(): HomeLayout {
  return HomeLayout.List;
}
