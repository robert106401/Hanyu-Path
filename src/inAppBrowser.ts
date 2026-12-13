/** inAppBrowserName is always null in the native app, which is never hosted inside another app's browser. */
export function inAppBrowserName(): string | null {
  return null;
}
