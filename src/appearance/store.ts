import { CLASSIC_UI, ThemeStyle, type UiPalette } from '../theme';
import { HomeLayout, ThemeId } from './themes';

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

/** useThemeStyle is always the playful classic style on native builds. */
export function useThemeStyle(): ThemeStyle {
  return ThemeStyle.Playful;
}

/** standardColour is always Classic on native builds, which cannot switch themes yet. */
export function standardColour(): ThemeId {
  return ThemeId.Classic;
}

/** useHomeLayout is always the trail map on native builds, matching their classic look. */
export function useHomeLayout(): HomeLayout {
  return HomeLayout.Map;
}
