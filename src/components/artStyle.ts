import { COLORS, FONT_SYSTEM } from '../theme';

/** ArtKind names the families of drawings the refined stylesheet restyles. */
export const ArtKind = { Word: 'word', Award: 'award' } as const;
export type ArtKind = (typeof ArtKind)[keyof typeof ArtKind];

/** LINE is the refined look's colour for line work: a soft slate instead of near-black ink. */
const LINE = '#454B59';

/** EDGE keeps white objects visible on pale tiles once their ink outline is gone. */
const EDGE = '#AEB6C2';

const scope = (sel: string) =>
  Object.values(ArtKind)
    .map((kind) => `[data-art=${kind}] ${sel}`)
    .join(',');

/**
 * REFINED_ART_CSS turns the playful drawings into flat illustrations without
 * redrawing each one: filled shapes lose their dark outlines (the strongest
 * cartoon cue; white ones keep a hairline so they still read), open line work turns slate and thinner, blush and sparkle
 * accents go, and lettering uses the system face. CSS beats SVG presentation
 * attributes in every browser, so this works on the attributes the drawings set.
 */
export const REFINED_ART_CSS = [
  `${scope(`[stroke="${COLORS.ink}"][fill]:not([fill="none"])`)}{stroke:none}`,
  `${scope(`[stroke="${COLORS.ink}"]`)}{stroke:${LINE}}`,
  `${scope(`[stroke="${COLORS.ink}"]:is([fill="#fff"],[fill="${COLORS.paper}"],[fill="${COLORS.card}"])`)}{stroke:${EDGE};stroke-width:1.4}`,
  `${scope(`[fill="${COLORS.ink}"]`)}{fill:${LINE}}`,
  `${scope('[fill="#F08A7E"][opacity]')}{display:none}`,
  `${scope('text')}{font-family:${FONT_SYSTEM};font-weight:700}`,
].join('');
