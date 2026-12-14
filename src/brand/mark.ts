/**
 * The brand mark is an interchange: the four learning lines arrive side by side, pass one
 * station, and leave in four directions. Same start, your own way. Everything is drawn on a
 * 100-unit square so the app (react-native-svg), the share cards (canvas), the web page's
 * loading screen and the icon files all use one set of numbers.
 */

/** BRAND_COLORS are the mark's fixed colours; the icon looks the same in every theme. */
export const BRAND_COLORS = {
  /** lines are HSK, daily life, work and study, top to bottom, as on the line map. */
  lines: ['#E5534B', '#14A08A', '#3D5A99', '#7B4FA6'],
  night: '#17161D',
  station: '#FFFFFF',
} as const;

/** MarkPart is one drawn piece of the mark: a line (stroked path) or the station (rounded box). */
export type MarkPart =
  | { kind: 'line'; d: string; color: number }
  | { kind: 'station'; x: number; y: number; w: number; h: number; r: number };

/** LINE_WIDTH is the stroke of each line on the 100-unit grid. */
export const LINE_WIDTH = 6.5;

/**
 * ICON_LINES run past every edge so the icon's rounded square crops them, as if the lines carry
 * on beyond it. FRAME_LINES end inside the square, for the mark on its own (no background).
 */
const ICON_LINES = [
  'M-30 33 L49 33 Q58 33 58 24 L58 -32',
  'M-30 43 L53 43 Q62 43 68.36 36.64 L132 -27',
  'M-30 53 L132 53',
  'M-30 63 L53 63 Q62 63 68.36 69.36 L132 133',
] as const;
const FRAME_LINES = [
  'M-6 33 L49 33 Q58 33 58 24 L58 8',
  'M-6 43 L53 43 Q62 43 68.36 36.64 L92 13',
  'M-6 53 L92 53',
  'M-6 63 L53 63 Q62 63 68.36 69.36 L92 93',
] as const;

/** STATION is the interchange, a white pill across all four lines. */
const STATION: MarkPart = { kind: 'station', x: 27, y: 22, w: 20, h: 52, r: 10 };

/** markParts lists what to draw, back to front; bleed picks the icon's edge-to-edge lines. */
export const markParts = (bleed: boolean): readonly MarkPart[] => [
  ...(bleed ? ICON_LINES : FRAME_LINES).map((d, color): MarkPart => ({ kind: 'line', d, color })),
  STATION,
];

/** ICON_RADIUS is the corner radius of the icon's rounded square on the 100-unit grid. */
export const ICON_RADIUS = 22.5;

/**
 * iconTransform places the mark inside the icon's square. Icons of 32px and below zoom in so the
 * lines stay at least a pixel apart in a browser tab; larger ones keep a calm margin.
 */
export const iconTransform = (size: number) =>
  size <= 32 ? { x: -6, y: -6, scale: 1.12 } : { x: 10, y: 10, scale: 0.8 };

/** MARK_VIEWBOX crops the mark on its own (FRAME_LINES), for one-colour use beside text. */
export const MARK_VIEWBOX = { x: -10, y: 4, w: 106, h: 92 } as const;
