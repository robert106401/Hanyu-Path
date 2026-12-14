import { Locale } from '../content/types';
import { inAppBrowserName } from '../inAppBrowser';
import { parseInvite, type Invite } from './card';

/**
 * takeInvite reads the invite a shared link carried in the address and then
 * clears it, so a reload or a later visit opens the app normally.
 */
export function takeInvite(): Invite | null {
  const invite = parseInvite(window.location.search);
  if (invite) window.history.replaceState(null, '', window.location.pathname);
  return invite;
}

/** browserLocale is the app language closest to the browser's, for a friend who has never opened the app. */
export const browserLocale = (): Locale => (navigator.language.toLowerCase().startsWith('id') ? Locale.Id : Locale.En);

/** InAppBrowser says which chat app's built-in browser shows the page and how to leave it for a real one. */
export type InAppBrowser = { app: string; chromeUrl: string | null } | null;

/**
 * inAppBrowser reports a chat app's built-in browser, where progress is kept
 * apart from the phone's own browser. On Android it also gives a link that
 * reopens the page in Chrome; iPhones have no such link.
 */
export function inAppBrowser(): InAppBrowser {
  const app = inAppBrowserName();
  if (!app) return null;
  const android = /Android/i.test(navigator.userAgent);
  const { host, pathname, search } = window.location;
  return { app, chromeUrl: android ? `intent://${host}${pathname}${search}#Intent;scheme=https;package=com.android.chrome;end` : null };
}
