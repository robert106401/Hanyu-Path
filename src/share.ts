import { Linking, Share } from 'react-native';
import { ShareOutcome } from './share.shared';

export { ShareOutcome } from './share.shared';

/** shareImage opens the system share sheet. The phone apps do not draw card images yet, so this shares the caption and link. */
export async function shareImage(_image: Blob, caption: string, link: string): Promise<ShareOutcome> {
  try {
    await Share.share({ message: `${caption}\n${link}` });
    return ShareOutcome.Shared;
  } catch {
    return ShareOutcome.Failed;
  }
}

/** saveImage is not available in the phone apps yet. */
export const saveImage = (_image: Blob): ShareOutcome => ShareOutcome.Failed;

/** copyLink shares the link through the system sheet, which offers Copy. */
export async function copyLink(link: string): Promise<ShareOutcome> {
  try {
    await Share.share({ message: link });
    return ShareOutcome.Shared;
  } catch {
    return ShareOutcome.Failed;
  }
}

/** sendToWhatsApp opens WhatsApp with the caption and link typed in. */
export function sendToWhatsApp(caption: string, link: string): ShareOutcome {
  void Linking.openURL(`whatsapp://send?text=${encodeURIComponent(`${caption} ${link}`)}`);
  return ShareOutcome.Shared;
}

/** canShareImages is false in the phone apps until they draw card images. */
export const canShareImages = (): boolean => false;
