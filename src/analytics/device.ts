import { AppState, Platform } from 'react-native';

/**
 * device.ts is the phone app side of usage data: events go to the public site, the app store
 * is the arrival source, and queued events are sent when the app goes to the background.
 */

/** ENDPOINT receives events; the phone apps have no site of their own, so they use the public one. */
export const ENDPOINT = 'https://mandarinlines.com/api/events';

/** PLATFORM is reported with every event so the dashboard can split web and the phone apps. */
export const PLATFORM: string = Platform.OS;

/** reachable is always true in the phone apps; a failed send is simply retried later. */
export const reachable = (): boolean => true;

/** arrivalSource is "app" in the phone apps, which do not open campaign or invite links yet. */
export const arrivalSource = (): string => 'app';

/** browserOptsOut is false in the phone apps: there is no Global Privacy Control signal. */
export const browserOptsOut = (): boolean => false;

/** onVisibility calls back when the app goes to the background (false) and when it comes back (true). */
export function onVisibility(callback: (visible: boolean) => void): void {
  AppState.addEventListener('change', (state) => callback(state === 'active'));
}
