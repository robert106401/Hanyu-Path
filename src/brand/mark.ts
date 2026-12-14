/**
 * The brand mark is an interchange shaped like 中: the station is the box (口), and the red HSK
 * line runs straight down through it as the middle stroke. The daily-life, work and study lines
 * arrive from the left and leave in three directions. Everything is drawn on a 100-unit square so
 * the app (react-native-svg), the share cards (canvas), the web page's loading screen and the
 * icon files all use one set of numbers.
 */

/** BRAND_COLORS are the mark's fixed colours; the icon looks the same in every theme. */
export const BRAND_COLORS = {
  /** lines are HSK, daily life, work and study, as on the line map. */
  lines: ['#E5534B', '#14A08A', '#3D5A99', '#7B4FA6'],
  night: '#17161D',
  station: '#FFFFFF',
} as const;

/**
 * MarkPart is one drawn piece of the mark, back to front: a stroked line, or the station box,
 * which is filled with the background (hiding the lines inside it) and outlined.
 */
export type MarkPart =
  | { kind: 'line'; d: string; color: number; width: number }
  | { kind: 'station'; x: number; y: number; w: number; h: number; r: number; width: number };

/** BRANCH_WIDTH and TRUNK_WIDTH are the strokes of the three branch lines and the red HSK trunk. */
const BRANCH_WIDTH = 5.5;
const TRUNK_WIDTH = 7;

/**
 * ICON_LINES run past every edge so the icon's rounded square crops them, as if the lines carry
 * on beyond it. FRAME_LINES end inside the square, for the mark on its own (no background).
 */
const ICON_LINES = {
  branches: ['M-30 42 L68 42 Q76 42 81.66 36.34 L132 -14', 'M-30 50 L132 50', 'M-30 58 L68 58 Q76 58 81.66 63.66 L132 114'],
  trunk: 'M50 -40 V140',
} as const;
const FRAME_LINES = {
  branches: ['M4 42 L68 42 Q76 42 81.66 36.34 L96 22', 'M4 50 L96 50', 'M4 58 L68 58 Q76 58 81.66 63.66 L96 78'],
  trunk: 'M50 10 V90',
} as const;

/** STATION is the interchange box, the 口 of 中. */
const STATION = { kind: 'station', x: 27, y: 33, w: 46, h: 34, r: 9, width: 6 } as const;

/** markParts lists what to draw, back to front; bleed picks the icon's edge-to-edge lines. */
export const markParts = (bleed: boolean): readonly MarkPart[] => {
  const set = bleed ? ICON_LINES : FRAME_LINES;
  return [
    ...set.branches.map((d, i): MarkPart => ({ kind: 'line', d, color: i + 1, width: BRANCH_WIDTH })),
    STATION,
    { kind: 'line', d: set.trunk, color: 0, width: TRUNK_WIDTH },
  ];
};

/** ICON_RADIUS is the corner radius of the icon's rounded square on the 100-unit grid. */
export const ICON_RADIUS = 22.5;

/**
 * iconTransform places the mark inside the icon's square. Icons of 32px and below zoom in so the
 * lines stay at least a pixel apart in a browser tab; larger ones keep a calm margin.
 */
export const iconTransform = (size: number) =>
  size <= 32 ? { x: -6, y: -6, scale: 1.12 } : { x: 10, y: 10, scale: 0.8 };

/** MARK_VIEWBOX crops the mark on its own (FRAME_LINES), for use beside text. */
export const MARK_VIEWBOX = { x: 0, y: 6, w: 100, h: 88 } as const;
