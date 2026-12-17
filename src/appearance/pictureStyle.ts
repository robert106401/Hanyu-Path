import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';

/**
 * PictureStyle is which set of word pictures the learner sees. Drawings are the
 * SVG scenes drawn in code, which cover every taught word; Illustrations are the
 * painted image files in assets/art/words/, which are being added unit by unit.
 * Both sets stay in the app: a word without an illustration falls back to its drawing.
 */
export const PictureStyle = {
  Drawings: 'drawings',
  Illustrations: 'illustrations',
} as const;
export type PictureStyle = (typeof PictureStyle)[keyof typeof PictureStyle];

/** DEFAULT_PICTURE_STYLE keeps the original drawings until the learner opts in to illustrations. */
export const DEFAULT_PICTURE_STYLE: PictureStyle = PictureStyle.Drawings;

const KEY = 'hanyu.pictureStyle';

const isPictureStyle = (value: string | null): value is PictureStyle =>
  value !== null && (Object.values(PictureStyle) as readonly string[]).includes(value);

let current: PictureStyle = DEFAULT_PICTURE_STYLE;
const listeners = new Set<() => void>();
const notifyAll = () => listeners.forEach((notify) => notify());

// Storage is async on native, so the saved choice arrives just after the first render.
AsyncStorage.getItem(KEY)
  .then((saved) => {
    if (!isPictureStyle(saved) || saved === current) return;
    current = saved;
    notifyAll();
  })
  .catch(() => undefined);

/** setPictureStyle switches every word picture to the chosen set and remembers it on this device. */
export function setPictureStyle(style: PictureStyle): void {
  current = style;
  AsyncStorage.setItem(KEY, style).catch(() => undefined);
  notifyAll();
}

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

/** usePictureStyle returns the picture set in use, re-rendering when the learner picks another. */
export function usePictureStyle(): PictureStyle {
  return useSyncExternalStore(subscribe, () => current);
}
