import { useCallback, useRef, useState } from 'react';
import { Easing, FadeIn, FadeInDown, FadeInRight, SlideInDown, ZoomIn } from 'react-native-reanimated';

/**
 * motion.ts holds the app's few entrance motions, so every screen moves the same calm way.
 * The rule (docs/design-system.md): panels, pages and buttons appear quickly and steadily, never
 * with a spring or a bounce; only things that report a state move, and even they settle without overshoot.
 */

/** EASE_OUT starts fast and slows to a stop, with no overshoot. */
export const EASE_OUT = Easing.out(Easing.cubic);

/** SETTLE is a timing config for values that glide to a new state: a progress bar, a sheet dropped back in place. */
export const SETTLE = { duration: 200, easing: EASE_OUT };

/** SHEET_IN raises a bottom sheet or the answer card once, in 200 ms, with no bounce. */
export const SHEET_IN = SlideInDown.duration(200).easing(EASE_OUT);

/** popIn grows a mark (a star, a medal, a stat) into place after delay ms, without the springy wobble. */
export const popIn = (delay = 0) => ZoomIn.delay(delay).duration(240).easing(EASE_OUT);

/** fadeIn shows a hint or label after delay ms. */
export const fadeIn = (delay = 0) => FadeIn.delay(delay).duration(200);

/** turnIn brings in the next page of a paper when the recording moves on: a short slide from the right, so the turn is noticed. */
export const turnIn = FadeInRight.duration(260).easing(EASE_OUT);

/** riseIn fades a row in while it rises a little, for lists that arrive in turn. */
export const riseIn = (delay = 0) => FadeInDown.delay(delay).duration(240).easing(EASE_OUT);

/** GLIDE is how long a dragged or tapped tile takes to slide into its slot. */
export const GLIDE_MS = 220;

/** easeOut is EASE_OUT for plain JS tweens: fast start, gentle stop, no overshoot. */
export const easeOut = (t: number) => 1 - (1 - t) ** 3;

/** span maps t onto the window [from, to] of a tween, clamped to 0–1, so one tween can stage several steps. */
export const span = (t: number, from: number, to: number) => Math.min(Math.max((t - from) / (to - from), 0), 1);

/**
 * useTween drives a 0→1 progress on the JS thread, for shapes reanimated cannot animate on every
 * platform (SVG paths on the web). start(ms) restarts it from 0; when idle the progress rests at 1.
 * It is started from event handlers, so no effect is needed.
 */
export function useTween(): [number, (ms: number) => void] {
  const [progress, setProgress] = useState(1);
  const frame = useRef(0);
  const start = useCallback((ms: number) => {
    cancelAnimationFrame(frame.current);
    const t0 = performance.now();
    const tick = () => {
      const p = Math.min((performance.now() - t0) / ms, 1);
      setProgress(p);
      if (p < 1) frame.current = requestAnimationFrame(tick);
    };
    setProgress(0);
    frame.current = requestAnimationFrame(tick);
  }, []);
  return [progress, start];
}

/** FLIP is how long a changed number takes to turn over to its new value (FlipText). */
export const FLIP = { duration: 380, easing: EASE_OUT };

/** COLLAPSE fades and folds away a row that has just left a list, such as a cleared mistake. */
export const COLLAPSE = { duration: 320, easing: EASE_OUT };
