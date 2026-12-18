import type { ScrollViewInstance } from 'react-native';

/** shown holds the main scroll view of every tab page on screen, so a tap on its tab can bring it back to the top. */
const shown = new Set<ScrollViewInstance>();

/**
 * tabScrollRef is the ref for a tab page's main scroll view. It keeps the view in the set the
 * tab bar scrolls when the learner taps the tab they are already on (Hui 12-18: long lists, such
 * as Learn's path, need a quick way back to their top).
 */
export function tabScrollRef(view: ScrollViewInstance | null): (() => void) | undefined {
  if (!view) return undefined;
  shown.add(view);
  return () => {
    shown.delete(view);
  };
}

/** scrollTabToTop brings every tab page on screen back to its top, smoothly. */
export function scrollTabToTop(): void {
  shown.forEach((view) => view.scrollTo({ y: 0, animated: true }));
}
