import { Easing, FadeIn, FadeInDown, SlideInDown, ZoomIn } from 'react-native-reanimated';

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

/** riseIn fades a row in while it rises a little, for lists that arrive in turn. */
export const riseIn = (delay = 0) => FadeInDown.delay(delay).duration(240).easing(EASE_OUT);

/** FLIP is how long a changed number takes to turn over to its new value (FlipText). */
export const FLIP = { duration: 380, easing: EASE_OUT };

/** COLLAPSE fades and folds away a row that has just left a list, such as a cleared mistake. */
export const COLLAPSE = { duration: 320, easing: EASE_OUT };
