import { CLASSIC_UI, type UiPalette } from '../theme';
import { ThemeId } from './themes';

/** THEMES_SUPPORTED is false on native builds, which keep the classic look until they get theme support. */
export const THEMES_SUPPORTED = false;

/** setTheme does nothing on native builds. */
export function setTheme(_id: ThemeId): void {}

/** useThemeId is always Classic on native builds. */
export function useThemeId(): ThemeId {
  return ThemeId.Classic;
}

/** useUiPalette returns the classic colours on native builds. */
export function useUiPalette(): UiPalette {
  return CLASSIC_UI;
}
