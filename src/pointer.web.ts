/**
 * tracesWithFinger tells whether the page is used with a finger rather than a
 * mouse or trackpad, so instructions such as "trace with your finger" match
 * what the learner is actually holding.
 */
export function tracesWithFinger(): boolean {
  return typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
}
