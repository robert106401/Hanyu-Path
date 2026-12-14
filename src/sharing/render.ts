import type { Locale } from '../content/types';
import type { CardFormat, CardStyle, ShareCard } from './card';

/**
 * drawCard paints a share card as a PNG. The phone apps do not draw cards yet,
 * so they share the caption and link as text instead.
 */
export async function drawCard(_card: ShareCard, _format: CardFormat, _style: CardStyle, _locale: Locale, _name: string): Promise<Blob | null> {
  return null;
}
