import type { Gloss } from '../content/types';
import { CLASSIC_UI, COLORS, FONT, FONT_SYSTEM, ThemeStyle, type UiPalette } from '../theme';

/** ThemeId names each look the learner can pick under Me → Appearance. */
export const ThemeId = {
  Standard: 'standard',
  Classic: 'classic',
  Glass: 'glass',
  Tropis: 'tropis',
  Batik: 'batik',
  Malam: 'malam',
} as const;
export type ThemeId = (typeof ThemeId)[keyof typeof ThemeId];

/**
 * HomeLayout is how the home screen lays out lessons: Map is the winding game-style
 * trail, List the structured course outline. Learners pick it apart from the theme.
 */
export const HomeLayout = { Map: 'map', List: 'list' } as const;
export type HomeLayout = (typeof HomeLayout)[keyof typeof HomeLayout];

/** DEFAULT_THEME is the look a new learner sees: the calm Standard look, not the playful kids' one. */
export const DEFAULT_THEME: ThemeId = ThemeId.Standard;

/**
 * Theme is one complete look: the themed UI colours, what paints behind every
 * screen, whether floating bars are frosted, and the three colours its picker
 * thumbnail shows. Illustrations and HSK level colours never change; the
 * panda mascot only appears in the playful style.
 */
export type Theme = {
  name: Gloss;
  palette: UiPalette;
  /** backdrop is the CSS background painted behind the app (screens with a transparent bg show it). */
  backdrop: string;
  /** blur is the backdrop-filter of floating bars and sheets, or none. */
  blur: string;
  dark: boolean;
  /** style says how shapes, type and the mascot are drawn, beyond colour. */
  style: ThemeStyle;
  /** font is the UI type stack. */
  font: string;
  /** levelTints repaints the pale HSK 1–4 section colours where the classic ones would clash. */
  levelTints?: readonly [string, string, string, string];
  swatch: readonly [string, string, string];
};

const GLASS_BACKDROP = [
  'radial-gradient(circle at 8% 6%, rgba(255,138,115,.55), transparent 42%)',
  'radial-gradient(circle at 96% 40%, rgba(255,194,61,.45), transparent 40%)',
  'radial-gradient(circle at 10% 92%, rgba(180,155,255,.5), transparent 45%)',
  'linear-gradient(160deg, #FFE1D6 0%, #FFF1D2 38%, #FDE3EA 70%, #E9E3FF 100%)',
].join(', ');

/** MEGA_MENDUNG is a faint Cirebon cloud motif, itself descended from the Chinese auspicious cloud. */
const MEGA_MENDUNG = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="70" viewBox="0 0 96 56"><g fill="none" stroke-linecap="round">' +
    '<path d="M8 44q0-12 12-12q3-11 16-9q9-9 20 0q13-2 13 12q8 1 8 9z" stroke="#23356B" stroke-opacity=".07" stroke-width="3"/>' +
    '<path d="M16 42q0-8 8-8q3-8 12-6q7-6 14 0q9-1 9 8q6 1 6 6z" stroke="#B5562B" stroke-opacity=".07" stroke-width="3"/>' +
    '<path d="M25 40q1-5 6-5q3-4 8-3q4-3 8 1q5 0 5 5z" stroke="#D9A441" stroke-opacity=".12" stroke-width="2.5"/></g></svg>',
)}")`;

/** STANDARD_UI is the default palette: warm paper, white cards, jade for actions and sky for the learner's pick. */
export const STANDARD_UI: UiPalette = {
  bg: '#FBFAF7',
  surface: '#FFFFFF',
  ink: '#22212A',
  muted: '#6C6875',
  line: '#E8E4DC',
  lineEdge: '#D9D4CA',
  locked: '#EFECE6',
  lockedEdge: '#D8D3C9',
  primary: '#25A866',
  primaryEdge: '#1C8A52',
  primarySoft: '#E4F4EA',
  primaryLine: '#B7E0C7',
  goodSoft: '#E4F4EA',
  badSoft: '#FCE8E6',
  goldSoft: '#FBF1DA',
  goldInk: '#94630A',
  skySoft: '#E6F1FB',
  plumSoft: '#F1EAFB',
  bar: '#FFFFFF',
};

/** KIDS_UI is the children's palette: white cards and coral actions over a sky backdrop, with soft blue lines. */
const KIDS_UI: UiPalette = {
  bg: 'transparent',
  surface: '#FFFFFF',
  ink: '#2A2D4A',
  muted: '#62698F',
  line: '#D5E5F5',
  lineEdge: '#B4CBE4',
  locked: '#E4EDF6',
  lockedEdge: '#C0D2E6',
  primary: '#FF6A47',
  primaryEdge: '#D9482A',
  primarySoft: '#FFE8E1',
  primaryLine: '#FFC6B6',
  goodSoft: COLORS.jadeSoft,
  badSoft: COLORS.badSoft,
  goldSoft: COLORS.goldSoft,
  goldInk: '#A66E00',
  skySoft: COLORS.skySoft,
  plumSoft: COLORS.plumSoft,
  bar: '#FFFFFF',
};

/** CLOUDS is the Kids backdrop: soft white clouds drifting over a morning sky. */
const CLOUDS = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="260" height="220" viewBox="0 0 260 220"><g fill="#fff">' +
    '<path d="M24 58a16 16 0 0 1 22-15a22 22 0 0 1 40 6a14 14 0 0 1 4 27H30a12 12 0 0 1-6-18z" opacity=".75"/>' +
    '<path d="M150 150a12 12 0 0 1 17-11a17 17 0 0 1 31 5a11 11 0 0 1 3 21h-46a9 9 0 0 1-5-15z" opacity=".6"/>' +
    '<circle cx="214" cy="40" r="3" opacity=".8"/><circle cx="96" cy="190" r="2.5" opacity=".8"/></g></svg>',
)}")`;

/** KIDS_BACKDROP layers the clouds over a sky that warms toward the bottom. */
const KIDS_BACKDROP = `${CLOUDS}, linear-gradient(180deg, #CDEBFF 0%, #E6F5FF 45%, #FFF6E6 100%) fixed`;

/** THEMES lists every look; Standard is the default and Classic is the original playful look, kept for children. */
export const THEMES: Readonly<Record<ThemeId, Theme>> = {
  standard: {
    name: { en: 'Standard', id: 'Standar' },
    palette: STANDARD_UI,
    backdrop: STANDARD_UI.bg,
    blur: 'none',
    dark: false,
    style: ThemeStyle.Refined,
    font: FONT_SYSTEM,
    levelTints: ['#FBEEEC', '#E9F5EE', '#E8F1FA', '#F1ECFA'],
    swatch: [STANDARD_UI.bg, STANDARD_UI.primary, COLORS.sky],
  },
  classic: {
    name: { en: 'Kids', id: 'Anak' },
    palette: KIDS_UI,
    backdrop: KIDS_BACKDROP,
    blur: 'none',
    dark: false,
    style: ThemeStyle.Kids,
    font: FONT.ui,
    swatch: ['#CDEBFF', KIDS_UI.primary, COLORS.gold],
  },
  glass: {
    name: { en: 'Glass', id: 'Kaca' },
    palette: {
      bg: 'transparent',
      surface: 'rgba(255,255,255,.62)',
      ink: '#1D1B26',
      muted: '#605C6C',
      line: 'rgba(255,255,255,.8)',
      lineEdge: 'rgba(110,90,140,.16)',
      locked: 'rgba(255,255,255,.5)',
      lockedEdge: 'rgba(96,80,130,.36)',
      primary: COLORS.red,
      primaryEdge: COLORS.redEdge,
      primarySoft: 'rgba(255,230,225,.72)',
      primaryLine: 'rgba(255,201,192,.85)',
      goodSoft: 'rgba(223,247,232,.78)',
      badSoft: 'rgba(255,227,227,.78)',
      goldSoft: 'rgba(255,243,209,.78)',
      goldInk: '#9A6500',
      skySoft: 'rgba(226,242,253,.78)',
      plumSoft: 'rgba(241,230,253,.78)',
      bar: 'rgba(255,255,255,.55)',
    },
    backdrop: `${GLASS_BACKDROP} fixed`,
    blur: 'blur(24px) saturate(180%)',
    dark: false,
    style: ThemeStyle.Playful,
    font: FONT.ui,
    levelTints: ['rgba(255,227,220,.6)', 'rgba(223,247,232,.6)', 'rgba(226,242,253,.6)', 'rgba(238,230,255,.6)'],
    swatch: ['#FFE1D6', '#E9E3FF', COLORS.red],
  },
  tropis: {
    name: { en: 'Tropical', id: 'Tropis' },
    palette: {
      ...CLASSIC_UI,
      bg: '#F3FBF6',
      ink: '#10331F',
      muted: '#56675E',
      line: '#E1EEE6',
      lineEdge: '#C6DACE',
      locked: '#E1EEE6',
      lockedEdge: '#C6DACE',
      primary: '#14B86A',
      primaryEdge: '#0E8A4F',
      primarySoft: '#E3F6EC',
      primaryLine: '#B9E6CE',
    },
    backdrop: '#F3FBF6',
    blur: 'none',
    dark: false,
    style: ThemeStyle.Playful,
    font: FONT.ui,
    swatch: ['#F3FBF6', '#14B86A', '#FFB800'],
  },
  batik: {
    name: { en: 'Batik', id: 'Batik' },
    palette: {
      ...CLASSIC_UI,
      bg: 'transparent',
      surface: '#FFFDF8',
      ink: '#1F2A4D',
      muted: '#6B5E4B',
      line: '#E8DCC5',
      lineEdge: '#D6C6A6',
      locked: '#EFE5D3',
      lockedEdge: '#DCCDB2',
      primary: '#23356B',
      primaryEdge: '#16224A',
      primarySoft: '#E5E8F2',
      primaryLine: '#C3CAE2',
      goldSoft: '#F8EBCB',
      bar: '#FFFDF8',
    },
    backdrop: `${MEGA_MENDUNG}, #FBF5EA`,
    blur: 'none',
    dark: false,
    style: ThemeStyle.Playful,
    font: FONT.ui,
    swatch: ['#FBF5EA', '#23356B', '#B5562B'],
  },
  malam: {
    name: { en: 'Night', id: 'Malam' },
    palette: {
      bg: '#12142A',
      surface: '#1E2244',
      ink: '#ECEEFF',
      muted: '#A3A8D6',
      line: '#2E3360',
      lineEdge: '#0C0E22',
      locked: '#262A4D',
      lockedEdge: '#4F5590',
      primary: '#FF4D6D',
      primaryEdge: '#C02F4D',
      primarySoft: '#3A2140',
      primaryLine: '#6A2B48',
      goodSoft: '#163A2E',
      badSoft: '#41202A',
      goldSoft: '#3A3120',
      goldInk: '#FFC23D',
      skySoft: '#182F4A',
      plumSoft: '#2C2148',
      bar: '#171A36',
    },
    backdrop: '#12142A',
    blur: 'none',
    dark: true,
    style: ThemeStyle.Playful,
    font: FONT.ui,
    levelTints: ['#2E1D33', '#15302A', '#172A44', '#261E44'],
    swatch: ['#12142A', '#FF4D6D', '#3DDCFF'],
  },
};

/** APPEARANCE_STRINGS is the copy of the theme picker. */
export const APPEARANCE_STRINGS = {
  title: { en: 'Appearance', id: 'Tampilan' },
  style: { en: 'Style', id: 'Gaya' },
  standardHint: { en: 'Clean and calm, for everyone', id: 'Rapi dan tenang, untuk semua' },
  kidsHint: { en: 'Bright, with the panda', id: 'Ceria, bersama panda' },
  colours: { en: 'More colours', id: 'Warna lain' },
  homeLayout: { en: 'Home screen', id: 'Layar beranda' },
  map: { en: 'Trail map', id: 'Peta jalur' },
  mapHint: { en: 'Game-style winding path', id: 'Jalur berliku ala gim' },
  list: { en: 'Course outline', id: 'Daftar materi' },
  listHint: { en: 'Lessons and words at a glance', id: 'Pelajaran dan kata sekilas' },
} as const satisfies Record<string, Gloss>;
