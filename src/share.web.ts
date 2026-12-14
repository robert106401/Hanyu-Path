import { ShareOutcome } from './share.shared';

export { ShareOutcome } from './share.shared';

/** CARD_FILE is the file name a shared or saved card image gets. */
const CARD_FILE = 'mandarin-lines.png';

/** cancelled tells a share the learner closed apart from one that failed. */
const cancelled = (e: unknown) => e instanceof DOMException && e.name === 'AbortError';

/**
 * shareImage hands a card image and its caption to the phone's share sheet, so the
 * learner picks WhatsApp, Instagram, TikTok or anything else. The link is copied
 * first because stories and image posts drop it. Where the browser cannot share
 * files (most computers), the image is saved instead.
 */
export async function shareImage(image: Blob, caption: string, link: string): Promise<ShareOutcome> {
  await navigator.clipboard?.writeText(link).catch(() => undefined);
  const file = new File([image], CARD_FILE, { type: 'image/png' });
  if (!navigator.canShare?.({ files: [file] })) return saveImage(image);
  try {
    await navigator.share({ files: [file], text: `${caption}\n${link}` });
    return ShareOutcome.Shared;
  } catch (e) {
    return cancelled(e) ? ShareOutcome.Cancelled : ShareOutcome.Failed;
  }
}

/** saveImage downloads a card image so it can be posted by hand. */
export function saveImage(image: Blob): ShareOutcome {
  const url = URL.createObjectURL(image);
  const a = document.createElement('a');
  a.href = url;
  a.download = CARD_FILE;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
  return ShareOutcome.Saved;
}

/** copyLink puts a link on the clipboard. */
export async function copyLink(link: string): Promise<ShareOutcome> {
  try {
    await navigator.clipboard.writeText(link);
    return ShareOutcome.Copied;
  } catch {
    return ShareOutcome.Failed;
  }
}

/**
 * sendToWhatsApp opens WhatsApp with the caption and link typed in. Sending the
 * link as text lets WhatsApp show the site's preview picture.
 */
export function sendToWhatsApp(caption: string, link: string): ShareOutcome {
  window.open(`https://wa.me/?text=${encodeURIComponent(`${caption} ${link}`)}`, '_blank', 'noopener');
  return ShareOutcome.Shared;
}

/** canShareImages reports whether this browser can attach an image to the share sheet. */
export const canShareImages = (): boolean =>
  typeof navigator.canShare === 'function' && navigator.canShare({ files: [new File([], CARD_FILE, { type: 'image/png' })] });
