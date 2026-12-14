import { useSyncExternalStore } from 'react';
import { cssVar, ThemeStyle, UiToken, type UiPalette } from '../theme';
import { DEFAULT_THEME, HomeLayout, ThemeId, THEMES, type Theme } from './themes';

const KEY = 'hanyu.theme';
const STYLE_ID = 'hanyu-theme';

/** THEMES_SUPPORTED says whether this build can switch themes (the web paints them through CSS variables). */
export const THEMES_SUPPORTED = true;

const isThemeId = (value: string | null): value is ThemeId =>
  value !== null && (Object.values(ThemeId) as readonly string[]).includes(value);

const readSaved = (): ThemeId => {
  try {
    const saved = localStorage.getItem(KEY);
    return isThemeId(saved) ? saved : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
};

/**
 * prefersSolidGlass reports when frosted glass would hurt: the browser cannot
 * blur, the learner asked for less transparency, or the phone is low on memory.
 * Glass then keeps its colours but uses near-opaque cards and no live blur.
 */
const prefersSolidGlass = (): boolean => {
  const canBlur = CSS.supports('backdrop-filter', 'blur(1px)') || CSS.supports('-webkit-backdrop-filter', 'blur(1px)');
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  return !canBlur || matchMedia('(prefers-reduced-transparency: reduce)').matches || (memory !== undefined && memory <= 2);
};

const SOLID_GLASS: Partial<UiPalette> = { surface: 'rgba(255,255,255,.9)', bar: 'rgba(255,255,255,.94)', locked: 'rgba(255,255,255,.75)' };

const css = (id: ThemeId): string => {
  const theme: Theme = THEMES[id];
  const solid = id === ThemeId.Glass && prefersSolidGlass();
  const palette: UiPalette = solid ? { ...theme.palette, ...SOLID_GLASS } : theme.palette;
  const blur = solid ? 'none' : theme.blur;
  const tints = (theme.levelTints ?? []).map((tint, i) => `--hp-level-tint-${i + 1}:${tint};`).join('');
  const vars = Object.values(UiToken).map((token) => `${cssVar(token)}:${palette[token]};`).join('') + tints;
  return (
    `:root{${vars}--hp-blur:${blur};--hp-font:${theme.font};color-scheme:${theme.dark ? 'dark' : 'light'};}` +
    `html,body{background:${theme.backdrop};}` +
    `#root{background:transparent;}`
  );
};

let current = readSaved();
/** lastColour is the Standard-style colour in use or last used, so Kids → Standard brings it back. */
let lastColour: ThemeId = THEMES[current].style === ThemeStyle.Refined ? current : DEFAULT_THEME;
const listeners = new Set<() => void>();

const paint = (id: ThemeId) => {
  const tag = document.getElementById(STYLE_ID) ?? document.head.appendChild(document.createElement('style'));
  tag.id = STYLE_ID;
  tag.textContent = css(id);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEMES[id].swatch[0]);
};

// Paint before the first render so a saved theme never flashes the classic look.
paint(current);

/** setTheme switches the whole app to a look at once and remembers it on this device. */
export function setTheme(id: ThemeId): void {
  if (THEMES[id].style === ThemeStyle.Refined) lastColour = id;
  current = id;
  paint(id);
  try {
    localStorage.setItem(KEY, id);
  } catch {
    // Private modes may block storage; the theme still applies for this visit.
  }
  listeners.forEach((notify) => notify());
}

/**
 * standardColour is the Standard-style colour to return to when the learner moves back
 * from Kids: the one they last used on this device, or the default.
 */
export function standardColour(): ThemeId {
  return lastColour;
}

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

/** useThemeId returns the look in use, re-rendering when the learner picks another. */
export function useThemeId(): ThemeId {
  return useSyncExternalStore(subscribe, () => current);
}

/**
 * useUiPalette returns the themed colours as plain values, for SVG fills and
 * strokes: SVG attributes cannot reliably read CSS variables in every browser.
 */
export function useUiPalette(): UiPalette {
  return THEMES[useThemeId()].palette;
}

/** useThemeStyle returns how the current look draws shapes, type and the mascot. */
export function useThemeStyle(): ThemeStyle {
  return THEMES[useThemeId()].style;
}

/** useHomeLayout returns the home screen's lesson layout, which follows the style: the map for Kids, the outline for Standard. */
export function useHomeLayout(): HomeLayout {
  return useThemeStyle() === ThemeStyle.Refined ? HomeLayout.List : HomeLayout.Map;
}
