import { Share } from 'react-native';
import { SHARE_URL, ShareOutcome } from './share.shared';

export { ShareOutcome } from './share.shared';

/** shareText opens the system share sheet with a short brag message and the app link. */
export async function shareText(message: string): Promise<ShareOutcome> {
  try {
    await Share.share({ message: `${message}\n${SHARE_URL}` });
    return ShareOutcome.Shared;
  } catch {
    return ShareOutcome.Failed;
  }
}
