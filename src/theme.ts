import { Platform, type ViewStyle } from 'react-native';

/**
 * COLORS is the app palette. Lantern red leads; jade marks success; sky marks
 * the learner's current pick; gold is for rewards. Every pressable surface has
 * a darker "edge" colour for the chunky 3D look.
 */
export const COLORS = {
  red: '#F2483A',
  redEdge: '#C7362A',
  redSoft: '#FFE6E1',
  paper: '#FFFCF7',
  card: '#FFFFFF',
  ink: '#2B2A35',
  muted: '#7A7684',
  line: '#ECE6DD',
  lineEdge: '#DCD4C8',
  gold: '#FFC23D',
  goldEdge: '#E09C00',
  goldSoft: '#FFF3D1',
  jade: '#2DB36B',
  jadeEdge: '#1F8A50',
  jadeSoft: '#DFF7E8',
  bad: '#EE4B4B',
  badEdge: '#C23232',
  badSoft: '#FFE3E3',
  sky: '#2E9BEA',
  skyEdge: '#1F78BC',
  skySoft: '#E2F2FD',
  locked: '#E5E0D8',
  lockedEdge: '#CCC5BA',
  flame: '#FF8A1F',
  plum: '#9B5DE5',
  plumEdge: '#7440BF',
  plumSoft: '#F1E6FD',
} as const;

/** FONT is the playful type stack: Nunito for Latin and pinyin, Noto Sans SC for hanzi. */
export const FONT = {
  ui: 'Nunito, "Noto Sans SC", system-ui, sans-serif',
  hanzi: '"Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif',
} as const;

/**
 * FONT_SYSTEM is the Standard look's UI type: the phone's own sans serif (SF Pro,
 * Roboto, Segoe UI), which reads as a serious tool and costs no download.
 */
export const FONT_SYSTEM =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif';

/**
 * UI_FONT is the font every Text uses. On the web it follows the theme through a
 * CSS variable; native builds keep Nunito until they get theme support.
 */
export const UI_FONT = Platform.OS === 'web' ? `var(--hp-font, ${FONT.ui})` : FONT.ui;

/**
 * ThemeStyle is how a theme draws shapes beyond colour. Playful is the original
 * chunky look with the panda mascot, capitals and heavy type; Kids pushes it further
 * with rounder, thicker buttons for children; Refined has thin edges, sentence-case
 * labels, lighter weights and no mascot.
 */
export const ThemeStyle = { Playful: 'playful', Kids: 'kids', Refined: 'refined' } as const;
export type ThemeStyle = (typeof ThemeStyle)[keyof typeof ThemeStyle];

/**
 * UiToken names each colour that changes with the app theme. Illustrations keep
 * the fixed COLORS palette; screens, cards, buttons and bars use UI instead.
 */
export const UiToken = {
  bg: 'bg',
  surface: 'surface',
  ink: 'ink',
  muted: 'muted',
  line: 'line',
  lineEdge: 'lineEdge',
  locked: 'locked',
  lockedEdge: 'lockedEdge',
  primary: 'primary',
  primaryEdge: 'primaryEdge',
  primarySoft: 'primarySoft',
  primaryLine: 'primaryLine',
  goodSoft: 'goodSoft',
  badSoft: 'badSoft',
  goldSoft: 'goldSoft',
  goldInk: 'goldInk',
  skySoft: 'skySoft',
  plumSoft: 'plumSoft',
  bar: 'bar',
} as const;
export type UiToken = (typeof UiToken)[keyof typeof UiToken];

/** UiPalette is one value per themed colour. */
export type UiPalette = Readonly<Record<UiToken, string>>;

/** CLASSIC_UI is the original look; it is also the fallback wherever a theme cannot apply. */
export const CLASSIC_UI: UiPalette = {
  bg: COLORS.paper,
  surface: COLORS.card,
  ink: COLORS.ink,
  muted: COLORS.muted,
  line: COLORS.line,
  lineEdge: COLORS.lineEdge,
  locked: COLORS.locked,
  lockedEdge: COLORS.lockedEdge,
  primary: COLORS.red,
  primaryEdge: COLORS.redEdge,
  primarySoft: COLORS.redSoft,
  primaryLine: '#FFC9C0',
  goodSoft: COLORS.jadeSoft,
  badSoft: COLORS.badSoft,
  goldSoft: COLORS.goldSoft,
  /** goldInk is gold dark enough to read as text on paper and cards. */
  goldInk: '#A66E00',
  skySoft: COLORS.skySoft,
  plumSoft: COLORS.plumSoft,
  bar: COLORS.card,
};

/** cssVar is the custom property that carries a themed colour on the web. */
export const cssVar = (token: UiToken): string => `--hp-${token}`;

/**
 * UI holds the themed colours. On the web each one reads a CSS custom property,
 * so switching theme repaints instantly without re-creating any style sheet;
 * native builds show the classic look until they get theme support.
 */
export const UI: UiPalette = Object.fromEntries(
  Object.values(UiToken).map((token) => [
    token,
    Platform.OS === 'web' ? `var(${cssVar(token)}, ${CLASSIC_UI[token]})` : CLASSIC_UI[token],
  ]),
) as Record<UiToken, string>;

/**
 * FROSTED blurs whatever scrolls behind a floating bar or sheet when the Glass
 * theme is on; every other theme sets the blur to none. React Native's style
 * types do not list backdropFilter yet, though react-native-web passes it through.
 */
export const FROSTED: ViewStyle =
  Platform.OS === 'web' ? ({ backdropFilter: 'var(--hp-blur, none)' } as unknown as ViewStyle) : {};
