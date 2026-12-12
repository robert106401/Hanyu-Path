export { SoundEffect } from './sfx.shared';
import type { SoundEffect as Effect } from './sfx.shared';

/** playSound is silent on native for now; recorded sounds arrive with the app builds. */
export function playSound(_effect: Effect): void {}
