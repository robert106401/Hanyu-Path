import { SHARE_URL, ShareOutcome } from './share.shared';

export { ShareOutcome } from './share.shared';

/**
 * shareText uses the browser's share sheet where there is one (phones), and
 * otherwise copies the message to the clipboard so it can be pasted anywhere.
 */
export async function shareText(message: string): Promise<ShareOutcome> {
  const text = `${message}\n${SHARE_URL}`;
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
