import { getLocales } from 'expo-localization';
import { Locale } from '../content/types';
import type { Invite } from './card';

/** takeInvite reads a shared link's invite; the phone apps do not open shared links yet. */
export const takeInvite = (): Invite | null => null;

/** browserLocale is the app language closest to the phone's own language. */
export const browserLocale = (): Locale => (getLocales()[0]?.languageCode === 'id' ? Locale.Id : Locale.En);

/** InAppBrowser says which chat app's built-in browser shows the page and how to leave it for a real one. */
export type InAppBrowser = { app: string; chromeUrl: string | null } | null;

/** inAppBrowser is always null in the phone apps. */
export const inAppBrowser = (): InAppBrowser => null;
