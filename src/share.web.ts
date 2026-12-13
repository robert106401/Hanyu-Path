import { SHARE_URL, ShareOutcome } from './share.shared';

export { ShareOutcome } from './share.shared';

/**
 * shareText uses the browser's share sheet where there is one (phones), and
 * otherwise copies the message to the clipboard so it can be pasted anywhere.
 */
export async function shareText(message: string): Promise<ShareOutcome> {
  // Share the address the friend opened the app on, so a link from the
  // heygulu.com mirror stays on it instead of pointing at pages.dev.
  const origin = location.protocol.startsWith('http') ? location.origin : SHARE_URL;
  const text = `${message}\n${origin}`;
  try {
    if (typeof navigator.share === 'function') {
      await navigator.share({ text });
      return ShareOutcome.Shared;
    }
    await navigator.clipboard.writeText(text);
    return ShareOutcome.Copied;
  } catch {
    return ShareOutcome.Failed;
  }
}
