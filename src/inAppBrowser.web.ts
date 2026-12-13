/** In-app browsers that block the microphone or speech recognition, matched by their user-agent marker. */
const IN_APP_BROWSERS = [
  { name: 'WeChat', marker: /MicroMessenger/i },
  { name: 'WhatsApp', marker: /WhatsApp/i },
  { name: 'Instagram', marker: /Instagram/i },
  { name: 'Facebook', marker: /FBAN|FBAV|FB_IAB/i },
  { name: 'LINE', marker: /\bLine\//i },
  { name: 'TikTok', marker: /TikTok|musical_ly|BytedanceWebview/i },
] as const;

/**
 * inAppBrowserName names the chat or social app whose built-in browser is
 * showing this page, or null in a real browser. Speaking practice uses it to
 * tell learners to open the page in their browser instead of failing silently.
 */
export function inAppBrowserName(): string | null {
  return IN_APP_BROWSERS.find((b) => b.marker.test(navigator.userAgent))?.name ?? null;
}
