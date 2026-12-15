import Constants from 'expo-constants';
import type { Locale } from './content/types';

type BuildInfo = { commit: string; builtAt: string };

const config = Constants.expoConfig;
const build = (config?.extra as { build?: BuildInfo } | undefined)?.build;

/**
 * versionLine says which version and build of the app this is, such as
 * "Version 1.0.0 · b16c15e · 15 Dec 2026", so a tester can tell which release they are looking at.
 */
export function versionLine(locale: Locale): string {
  const parts = [`${locale === 'id' ? 'Versi' : 'Version'} ${config?.version ?? '–'}`];
  if (build) {
    parts.push(build.commit);
    parts.push(new Date(build.builtAt).toLocaleDateString(locale === 'id' ? 'id-ID' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }));
  }
  return parts.join(' · ');
}
