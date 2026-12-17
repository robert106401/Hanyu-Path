/**
 * device.web.ts is the browser side of usage data: where the visitor arrived from, when the page
 * is being left (the last moment to send what is queued), and whether the browser asks not to be tracked.
 */

/** ENDPOINT receives events on the same site that served the page. */
export const ENDPOINT = '/api/events';

/** PLATFORM is reported with every event so the dashboard can split web and the phone apps. */
export const PLATFORM = 'web';

/** reachable is false for the offline single-file build, which opens from file:// and has no server. */
export const reachable = (): boolean => typeof location !== 'undefined' && location.protocol.startsWith('http');

/**
 * ARRIVAL is read when this module loads, before the app clears an invite from the address:
 * utm_source when a campaign link set it, "invite" for a friend's shared link, otherwise the
 * referring site's host, or "direct".
 */
const ARRIVAL = ((): string => {
  if (typeof location === 'undefined') return 'direct';
  const q = new URLSearchParams(location.search);
  const utm = q.get('utm_source');
  if (utm) return utm.toLowerCase().slice(0, 40);
  if (q.has('s')) return 'invite';
  try {
    const host = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : '';
    return host && host !== location.hostname.replace(/^www\./, '') ? host : 'direct';
  } catch {
    return 'direct';
  }
})();

/** arrivalSource is where this visit came from, recorded once with a device's first visit. */
export const arrivalSource = (): string => ARRIVAL;

/** browserOptsOut honours Global Privacy Control: such browsers start with usage data off. */
export const browserOptsOut = (): boolean =>
  typeof navigator !== 'undefined' && (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;

/**
 * onVisibility calls back when the tab is hidden or closed (false: on phones perhaps the last chance
 * to send anything) and when it is shown again (true), so time on a screen counts only while it is seen.
 */
export function onVisibility(callback: (visible: boolean) => void): void {
  if (typeof document === 'undefined') return;
  document.addEventListener('visibilitychange', () => callback(document.visibilityState === 'visible'));
}
