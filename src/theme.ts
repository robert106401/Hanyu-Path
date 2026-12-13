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

/** FONT is the type stack: Nunito for Latin and pinyin, Noto Sans SC for hanzi. */
export const FONT = {
  ui: 'Nunito, "Noto Sans SC", system-ui, sans-serif',
  hanzi: '"Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif',
} as const;
