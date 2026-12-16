import Constants from 'expo-constants';
import type { Locale } from './content/types';

type BuildInfo = { commit: string; builtAt: string };

const config = Constants.expoConfig;
const build = (config?.extra as { build?: BuildInfo } | undefined)?.build;

/** APP_VERSION is the version in app.json, such as "1.1.0"; the newest release note carries the same. */
export const APP_VERSION = config?.version ?? '–';

/**
 * shortDate writes a date the way the interface language does, such as "16 Dec 2026", for build
 * and release dates. It takes an ISO date or timestamp.
 */
export function shortDate(iso: string, locale: Locale): string {
  return new Date(iso).toLocaleDateString(locale === 'id' ? 'id-ID' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

/**
 * buildLine says which build of this version is running, such as "Build b16c15e · 15 Dec 2026",
 * so a tester can tell two builds of one version apart. It is empty when the build is unknown.
 */
export function buildLine(locale: Locale): string {
  if (!build) return '';
  return `Build ${build.commit} · ${shortDate(build.builtAt, locale)}`;
}
