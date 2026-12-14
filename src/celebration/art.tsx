import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Defs, Ellipse, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { Text } from '../components/Text';
import type { HskLevel } from '../content/types';
import { BadgeTone } from '../state/achievements';
import { useThemeStyle } from '../appearance/store';
import { COLORS, FONT, ThemeStyle } from '../theme';

/** Tone is a fill colour with its darker edge and pale wash, as the theme pairs them. */
export type Tone = { main: string; edge: string; soft: string };

/** BADGE_TONES maps a badge's rank to its colours. */
export const BADGE_TONES: Record<BadgeTone, Tone> = {
  jade: { main: COLORS.jade, edge: COLORS.jadeEdge, soft: COLORS.jadeSoft },
  sky: { main: COLORS.sky, edge: COLORS.skyEdge, soft: COLORS.skySoft },
  gold: { main: COLORS.gold, edge: COLORS.goldEdge, soft: COLORS.goldSoft },
  plum: { main: COLORS.plum, edge: COLORS.plumEdge, soft: COLORS.plumSoft },
};

const LEVEL_CYCLE: readonly Tone[] = [
  { main: COLORS.red, edge: COLORS.redEdge, soft: COLORS.redSoft },
  BADGE_TONES.sky,
  BADGE_TONES.jade,
  BADGE_TONES.plum,
];

/** levelTone gives each HSK level its own medal colour (red, sky, jade, plum, then round again). */
export const levelTone = (level: HskLevel): Tone => LEVEL_CYCLE[(level - 1) % LEVEL_CYCLE.length];

const LOCKED: Tone = { main: COLORS.locked, edge: COLORS.lockedEdge, soft: '#F4F1EC' };

/**
 * QUIET_TONES are the refined look's award colours: each playful tone with the
 * saturation taken down, so awards read as earned marks rather than stickers.
 */
const QUIET_TONES: Record<string, Tone> = {
  [COLORS.jade]: { main: '#3D8F68', edge: '#2E7152', soft: '#E7F1EB' },
  [COLORS.sky]: { main: '#3F78B3', edge: '#2F5F90', soft: '#E6EEF6' },
  [COLORS.gold]: { main: '#C29A3E', edge: '#9C7A2C', soft: '#F5EEDD' },
  [COLORS.plum]: { main: '#7558A8', edge: '#5C4487', soft: '#EEE9F5' },
  [COLORS.red]: { main: '#B9514A', edge: '#953F39', soft: '#F5E6E4' },
};

/** quiet maps a tone to its refined counterpart, leaving the locked grey as it is. */
const quiet = (tone: Tone): Tone => QUIET_TONES[tone.main] ?? tone;

/** useRefined reports whether awards should be drawn in the refined look. */
const useRefined = () => useThemeStyle() === ThemeStyle.Refined;

/** rosette draws a scalloped seal outline with the given number of bumps around a 50,50 centre. */
function rosette(bumps: number, outer: number, inner: number): string {
  const step = (Math.PI * 2) / bumps;
  const at = (a: number, r: number) => `${(50 + Math.cos(a) * r).toFixed(2)} ${(50 + Math.sin(a) * r).toFixed(2)}`;
  const parts = Array.from({ length: bumps }, (_, i) => {
    const a = i * step - Math.PI / 2;
    return `Q${at(a + step / 2, outer)} ${at(a + step, inner)}`;
  });
  return `M${at(-Math.PI / 2, inner)} ${parts.join(' ')} Z`;
}

/**
 * Medal is a unit's reward: a gold-rimmed medal on a ribbon, stamped with the
 * unit's emblem hanzi in its HSK level's colour. Locked medals are grey.
 */
export function Medal(props: { emblem: string; tone: Tone; size: number; locked?: boolean }) {
  if (useRefined()) return <FlatMedal {...props} />;
  const tone = props.locked ? LOCKED : props.tone;
  const rim = props.locked ? LOCKED : BADGE_TONES.gold;
  const { size } = props;
  const glyph = size * (props.emblem.length > 1 ? 0.2 : 0.3);
  return (
    <View style={{ width: size, height: size * 1.25 }}>
      <Svg width={size} height={size * 1.25} viewBox="0 0 100 125">
        <Path d="M30 0 H48 L40 46 H22 Z" fill={tone.edge} />
        <Path d="M70 0 H52 L60 46 H78 Z" fill={tone.main} />
        <Path d="M36 0 H42 L35 40 H29 Z" fill="#ffffff40" />
        <Path d={rosette(18, 47, 42)} fill={rim.edge} transform="translate(0 28)" />
        <Path d={rosette(18, 44, 39)} fill={rim.main} transform="translate(0 26)" />
        <Circle cx={50} cy={76} r={31} fill={tone.edge} />
        <Circle cx={50} cy={74} r={31} fill={tone.main} />
        <Circle cx={50} cy={74} r={25} fill="none" stroke="#ffffff55" strokeWidth={2} strokeDasharray="3 4" />
        <Ellipse cx={38} cy={60} rx={9} ry={5} fill="#ffffff40" transform="rotate(-30 38 60)" />
      </Svg>
      <View style={[styles.medalFace, { top: size * 0.43, width: size * 0.62, height: size * 0.62, marginLeft: -size * 0.31 }]}>
        <Text style={[styles.hanzi, { fontSize: glyph, lineHeight: glyph * 1.2, color: props.locked ? '#B7AFA3' : '#fff' }]}>
          {props.emblem}
        </Text>
      </View>
    </View>
  );
}

/** Trophy is the HSK level cup: a shining gold cup with the level on its plate. */
export function Trophy(props: { level: HskLevel; size: number; locked?: boolean }) {
  if (useRefined()) return <FlatTrophy {...props} />;
  const { size } = props;
  const gold = props.locked ? LOCKED : BADGE_TONES.gold;
  const plate = props.locked ? LOCKED : levelTone(props.level);
  const id = props.locked ? 'cupLocked' : 'cupGold';
  return (
    <View style={{ width: size, height: size * 1.1 }}>
      <Svg width={size} height={size * 1.1} viewBox="0 0 100 110">
        <Defs>
          <LinearGradient id={id} x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor={gold.edge} />
            <Stop offset="0.35" stopColor={gold.main} />
            <Stop offset="0.55" stopColor={props.locked ? gold.main : '#FFE08A'} />
            <Stop offset="1" stopColor={gold.edge} />
          </LinearGradient>
        </Defs>
        <Path d="M24 18 Q4 18 6 36 Q8 52 30 56" stroke={gold.edge} strokeWidth={7} fill="none" strokeLinecap="round" />
        <Path d="M76 18 Q96 18 94 36 Q92 52 70 56" stroke={gold.edge} strokeWidth={7} fill="none" strokeLinecap="round" />
        <Path d="M20 8 H80 V30 Q80 62 50 66 Q20 62 20 30 Z" fill={`url(#${id})`} />
        <Path d="M20 8 H80 V14 H20 Z" fill={gold.edge} opacity={0.5} />
        <Path d="M30 18 Q30 44 42 54" stroke="#ffffff70" strokeWidth={4} fill="none" strokeLinecap="round" />
        <Path d="M50 22 l3.5 7.2 7.9 1.1 -5.7 5.6 1.4 7.8 -7.1-3.7 -7.1 3.7 1.4-7.8 -5.7-5.6 7.9-1.1z" fill={props.locked ? '#fff' : '#FFF6D6'} />
        <Rect x={44} y={64} width={12} height={14} fill={gold.edge} />
        <Path d="M34 78 H66 L70 86 H30 Z" fill={`url(#${id})`} />
        <Rect x={22} y={86} width={56} height={20} rx={4} fill={plate.edge} />
        <Rect x={22} y={86} width={56} height={17} rx={4} fill={plate.main} />
      </Svg>
      <View style={[styles.plate, { top: size * 0.78, height: size * 0.2 }]}>
        <Text style={[styles.plateText, { fontSize: size * 0.11, color: props.locked ? '#B7AFA3' : '#fff' }]}>HSK {props.level}</Text>
      </View>
    </View>
  );
}

/** BadgeSeal draws a badge as a scalloped seal in its rank colour, stamped with its hanzi; locked seals are grey. */
export function BadgeSeal(props: { glyph: string; tone: BadgeTone; size: number; locked?: boolean }) {
  if (useRefined()) return <FlatSeal {...props} />;
  const tone = props.locked ? LOCKED : BADGE_TONES[props.tone];
  const { size } = props;
  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Path d={rosette(12, 50, 44)} fill={tone.edge} transform="translate(0 3)" />
        <Path d={rosette(12, 50, 44)} fill={tone.main} />
        <Circle cx={50} cy={50} r={33} fill={props.locked ? '#EFEBE5' : '#fff'} />
        <Circle cx={50} cy={50} r={28} fill={props.locked ? '#EFEBE5' : tone.soft} />
        <Ellipse cx={35} cy={26} rx={10} ry={5} fill="#ffffff55" transform="rotate(-35 35 26)" />
      </Svg>
      <View style={[StyleSheet.absoluteFill, styles.center]}>
        <Text
          style={[
            styles.hanzi,
            { fontSize: size * 0.34, lineHeight: size * 0.42, color: props.locked ? '#C9C1B5' : tone.edge },
          ]}
        >
          {props.glyph}
        </Text>
      </View>
    </View>
  );
}


/** FlatMedal is the refined unit medal: a plain disc with a fine inner ring on a two-band ribbon, no shine. */
function FlatMedal(props: { emblem: string; tone: Tone; size: number; locked?: boolean }) {
  const tone = props.locked ? LOCKED : quiet(props.tone);
  const { size } = props;
  const glyph = size * (props.emblem.length > 1 ? 0.2 : 0.3);
  return (
    <View style={{ width: size, height: size * 1.25 }}>
      <Svg width={size} height={size * 1.25} viewBox="0 0 100 125">
        <Path d="M31 0 H47 L42 50 H26 Z" fill={tone.edge} />
        <Path d="M69 0 H53 L58 50 H74 Z" fill={tone.main} />
        <Circle cx={50} cy={78} r={33} fill={tone.main} />
        <Circle cx={50} cy={78} r={27} fill="none" stroke={props.locked ? '#fff' : '#ffffff80'} strokeWidth={1.2} />
      </Svg>
      <View style={[styles.medalFace, { top: size * 0.47, width: size * 0.62, height: size * 0.62, marginLeft: -size * 0.31 }]}>
        <Text style={[styles.flatHanzi, { fontSize: glyph, lineHeight: glyph * 1.2, color: props.locked ? '#B7AFA3' : '#fff' }]}>
          {props.emblem}
        </Text>
      </View>
    </View>
  );
}

/** FlatTrophy is the refined HSK cup: a flat geometric cup in muted gold with the level on its plate. */
function FlatTrophy(props: { level: HskLevel; size: number; locked?: boolean }) {
  const { size } = props;
  const gold = props.locked ? LOCKED : quiet(BADGE_TONES.gold);
  const plate = props.locked ? LOCKED : quiet(levelTone(props.level));
  return (
    <View style={{ width: size, height: size * 1.1 }}>
      <Svg width={size} height={size * 1.1} viewBox="0 0 100 110">
        <Path d="M24 20 Q8 20 9 34 Q10 48 28 52" stroke={gold.edge} strokeWidth={5} fill="none" strokeLinecap="round" />
        <Path d="M76 20 Q92 20 91 34 Q90 48 72 52" stroke={gold.edge} strokeWidth={5} fill="none" strokeLinecap="round" />
        <Path d="M22 10 H78 V30 Q78 62 50 64 Q22 62 22 30 Z" fill={gold.main} />
        <Path d="M50 10 H78 V30 Q78 62 50 64 Z" fill={gold.edge} opacity={0.35} />
        <Rect x={45} y={63} width={10} height={15} fill={gold.edge} />
        <Rect x={33} y={78} width={34} height={8} rx={1.5} fill={gold.main} />
        <Rect x={22} y={86} width={56} height={18} rx={3} fill={plate.main} />
      </Svg>
      <View style={[styles.plate, { top: size * 0.86, height: size * 0.18 }]}>
        <Text style={[styles.flatPlate, { fontSize: size * 0.1, color: props.locked ? '#B7AFA3' : '#fff' }]}>HSK {props.level}</Text>
      </View>
    </View>
  );
}

/**
 * FlatSeal is the refined badge: a square name seal (印章) in its rank colour,
 * with a fine inner border around the hanzi, like a stamp in a certificate.
 */
function FlatSeal(props: { glyph: string; tone: BadgeTone; size: number; locked?: boolean }) {
  const tone = props.locked ? LOCKED : quiet(BADGE_TONES[props.tone]);
  const { size } = props;
  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Rect x={10} y={10} width={80} height={80} rx={14} fill={props.locked ? '#EFEBE5' : tone.soft} />
        <Rect x={18} y={18} width={64} height={64} rx={8} fill="none" stroke={props.locked ? '#D8D1C6' : tone.main} strokeWidth={2} />
      </Svg>
      <View style={[StyleSheet.absoluteFill, styles.center]}>
        <Text style={[styles.flatHanzi, { fontSize: size * 0.34, lineHeight: size * 0.42, color: props.locked ? '#C9C1B5' : tone.edge }]}>
          {props.glyph}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
  medalFace: { position: 'absolute', left: '50%', alignItems: 'center', justifyContent: 'center' },
  hanzi: { fontFamily: FONT.hanzi, fontWeight: '900', textAlign: 'center' },
  plate: { position: 'absolute', left: 0, right: 0, alignItems: 'center', justifyContent: 'center' },
  plateText: { fontWeight: '900', letterSpacing: 1 },
  flatHanzi: { fontFamily: FONT.hanzi, fontWeight: '600', textAlign: 'center' },
  flatPlate: { fontWeight: '600', letterSpacing: 0.5 },
});
