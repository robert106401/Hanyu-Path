import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import { useThemeStyle } from '../appearance/store';
import { Character } from '../content/types';
import { COLORS, FONT, ThemeStyle, UI, SPACE } from '../theme';
import { Text } from './Text';
import { SpeechBubble } from './ui';

const SKIN = { rina: '#E9B48C', wang: '#F1C9A5', li: '#F3CFAE', liu: '#EDC29E' } as const;

/** Portraited lists the characters drawn as cartoon busts in the playful look. */
type Portraited = typeof Character.Rina | typeof Character.Wang | typeof Character.Li | typeof Character.Liu;
const isPortraited = (who: Character): who is Portraited =>
  who === Character.Rina || who === Character.Wang || who === Character.Li || who === Character.Liu;

/** MONOGRAM_SCALE is how much of a portrait's box its monogram disc fills, so layouts keep their size. */
const MONOGRAM_SCALE = 0.62;

/** Monogram is a round badge carrying one hanzi, centred in a box the size of the portrait it replaces. */
function Monogram(props: { glyph: string; size: number; bg: string; ink: string }) {
  const d = Math.round(props.size * MONOGRAM_SCALE);
  return (
    <View style={[styles.box, { width: props.size, height: props.size }]}>
      <View style={[styles.disc, { width: d, height: d, borderRadius: d / 2, backgroundColor: props.bg }]}>
        <Text style={[styles.glyph, { color: props.ink, fontSize: d * 0.46, lineHeight: d * 0.6 }]}>{props.glyph}</Text>
      </View>
    </View>
  );
}

/** Mascot names An'an the panda as a speaker, beside the story characters. */
export const Mascot = 'mascot';

/**
 * Speaker frames a line said to the learner. In the playful look a cartoon speaks it
 * from a tailed bubble, Duolingo-style. Elsewhere there is no face to draw, so the bubble
 * stands alone, centred: a lone name glyph beside a word reads as noise, and the name can
 * be a character the learner hasn't met yet.
 */
export function Speaker(props: { who: Character | typeof Mascot; size: number; children: ReactNode }) {
  const refined = useThemeStyle() === ThemeStyle.Refined;
  const drawn = props.who === Mascot || isPortraited(props.who);
  if (refined || !drawn) {
    return (
      <View style={styles.alone}>
        <SpeechBubble tail={false}>{props.children}</SpeechBubble>
      </View>
    );
  }
  return (
    <View style={styles.speaker}>
      {props.who === Mascot ? (
        <Panda size={props.size} />
      ) : (
        <Svg width={props.size} height={props.size} viewBox="0 0 100 100">
          {props.who === Character.Rina && <RinaArt />}
          {props.who === Character.Wang && <WangArt />}
          {props.who === Character.Li && <LiArt />}
          {props.who === Character.Liu && <LiuArt />}
        </Svg>
      )}
      <SpeechBubble>{props.children}</SpeechBubble>
    </View>
  );
}

function Face(props: { skin: string; smile?: boolean }) {
  return (
    <G>
      <Circle cx={41} cy={50} r={3.2} fill={COLORS.ink} />
      <Circle cx={59} cy={50} r={3.2} fill={COLORS.ink} />
      <Circle cx={42} cy={49} r={1} fill="#fff" />
      <Circle cx={60} cy={49} r={1} fill="#fff" />
      <Circle cx={35} cy={58} r={4} fill="#F08A7E" opacity={0.45} />
      <Circle cx={65} cy={58} r={4} fill="#F08A7E" opacity={0.45} />
      <Path d="M44 60 Q50 66 56 60" stroke={COLORS.ink} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </G>
  );
}

/** RinaArt, WangArt and LiArt draw each character in a 100×100 box for reuse inside larger scenes. */
export function RinaArt() {
  return (
    <G>
      <Path d="M18 100 Q20 76 50 74 Q80 76 82 100 Z" fill="#F7A23B" />
      <Path d="M22 58 Q20 24 50 22 Q80 24 78 58 Q80 80 66 86 L34 86 Q20 80 22 58 Z" fill="#1FA39A" />
      <Ellipse cx={50} cy={53} rx={19} ry={21} fill={SKIN.rina} />
      <Path d="M31 46 Q34 30 50 30 Q66 30 69 46 Q60 38 50 38 Q40 38 31 46 Z" fill="#17867F" />
      <Face skin={SKIN.rina} />
      <Circle cx={70} cy={34} r={4} fill={COLORS.gold} />
    </G>
  );
}

export function WangArt() {
  return (
    <G>
      <Path d="M16 100 Q18 74 50 72 Q82 74 84 100 Z" fill={COLORS.red} />
      <Path d="M44 72 L50 84 L56 72 Z" fill="#fff" />
      <Rect x={44} y={66} width={12} height={10} fill={SKIN.wang} />
      <Ellipse cx={50} cy={50} rx={21} ry={23} fill={SKIN.wang} />
      <Path d="M28 46 Q28 22 50 22 Q72 22 72 46 Q70 34 58 32 Q46 36 30 40 Z" fill="#4A4552" />
      <Path d="M30 40 Q34 30 44 30" stroke="#9C97A6" strokeWidth={3} fill="none" strokeLinecap="round" />
      <Face skin={SKIN.wang} />
      <Circle cx={41} cy={50} r={7} stroke={COLORS.ink} strokeWidth={2} fill="none" />
      <Circle cx={59} cy={50} r={7} stroke={COLORS.ink} strokeWidth={2} fill="none" />
      <Path d="M48 50 L52 50" stroke={COLORS.ink} strokeWidth={2} />
    </G>
  );
}

/** LiuArt draws 刘老师, Rina's teacher in Beijing: younger than 王老师, dark hair, square glasses, a blue shirt. */
export function LiuArt() {
  return (
    <G>
      <Path d="M16 100 Q18 74 50 72 Q82 74 84 100 Z" fill="#3E6B8A" />
      <Path d="M44 72 L50 84 L56 72 Z" fill={COLORS.card} />
      <Rect x={44} y={66} width={12} height={10} fill={SKIN.liu} />
      <Ellipse cx={50} cy={50} rx={21} ry={23} fill={SKIN.liu} />
      <Path d="M29 44 Q27 22 50 21 Q73 22 71 44 Q66 32 50 31 Q38 31 29 44 Z" fill="#2B2730" />
      <Face skin={SKIN.liu} />
      <Rect x={34} y={44} width={14} height={11} rx={3} stroke={COLORS.ink} strokeWidth={2} fill="none" />
      <Rect x={52} y={44} width={14} height={11} rx={3} stroke={COLORS.ink} strokeWidth={2} fill="none" />
      <Path d="M48 49 L52 49" stroke={COLORS.ink} strokeWidth={2} />
    </G>
  );
}

export function LiArt() {
  return (
    <G>
      <Path d="M16 100 Q18 74 50 72 Q82 74 84 100 Z" fill={COLORS.sky} />
      <Path d="M36 76 Q50 86 64 76" stroke="#fff" strokeWidth={3} fill="none" />
      <Rect x={44} y={66} width={12} height={10} fill={SKIN.li} />
      <Ellipse cx={50} cy={50} rx={20} ry={22} fill={SKIN.li} />
      <Path
        d="M29 46 Q26 20 48 20 Q60 16 68 24 Q76 30 71 46 Q68 36 62 34 L60 38 L56 32 L50 37 L46 31 L40 37 L38 33 Q32 38 29 46 Z"
        fill="#24212B"
      />
      <Face skin={SKIN.li} />
    </G>
  );
}

/**
 * Panda is An'an, the course mascot, sitting and waving; mood changes the face.
 * The refined look has no mascot: where the panda only decorates (decorative) it is
 * left out, and elsewhere the same slot shows a quiet 学 badge instead.
 */
export function Panda(props: { size?: number; mood?: 'happy' | 'sad' | 'cheer'; decorative?: boolean }) {
  const size = props.size ?? 120;
  if (useThemeStyle() === ThemeStyle.Refined) {
    if (props.decorative) return null;
    return <Monogram glyph="学" size={size} bg={UI.primarySoft} ink={UI.primaryInk} />;
  }
  const mood = props.mood ?? 'happy';
  const ink = COLORS.ink;
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Ellipse cx={60} cy={112} rx={34} ry={5} fill="#000" opacity={0.08} />
      <Ellipse cx={60} cy={86} rx={32} ry={26} fill="#fff" stroke={ink} strokeWidth={3} />
      <Ellipse cx={40} cy={106} rx={11} ry={8} fill={ink} />
      <Ellipse cx={80} cy={106} rx={11} ry={8} fill={ink} />
      <Ellipse cx={60} cy={92} rx={15} ry={13} fill={COLORS.redSoft} />
      {mood === 'cheer' ? (
        <G>
          <Path d="M30 78 Q18 60 22 44" stroke={ink} strokeWidth={12} strokeLinecap="round" fill="none" />
          <Path d="M90 78 Q102 60 98 44" stroke={ink} strokeWidth={12} strokeLinecap="round" fill="none" />
        </G>
      ) : (
        <G>
          <Path d="M32 80 Q26 92 36 98" stroke={ink} strokeWidth={12} strokeLinecap="round" fill="none" />
          <Path d="M88 78 Q104 66 100 50" stroke={ink} strokeWidth={12} strokeLinecap="round" fill="none" />
        </G>
      )}
      <Circle cx={34} cy={22} r={11} fill={ink} />
      <Circle cx={86} cy={22} r={11} fill={ink} />
      <Circle cx={60} cy={44} r={30} fill="#fff" stroke={ink} strokeWidth={3} />
      <Ellipse cx={47} cy={42} rx={7.5} ry={10} fill={ink} transform="rotate(-25 47 42)" />
      <Ellipse cx={73} cy={42} rx={7.5} ry={10} fill={ink} transform="rotate(25 73 42)" />
      {mood === 'sad' ? (
        <G>
          <Path d="M44 42 Q48 39 51 42" stroke="#fff" strokeWidth={2.4} fill="none" strokeLinecap="round" />
          <Path d="M69 42 Q72 39 76 42" stroke="#fff" strokeWidth={2.4} fill="none" strokeLinecap="round" />
        </G>
      ) : (
        <G>
          <Circle cx={48} cy={41} r={3} fill="#fff" />
          <Circle cx={72} cy={41} r={3} fill="#fff" />
        </G>
      )}
      <Ellipse cx={60} cy={52} rx={4.5} ry={3} fill={ink} />
      <Path
        d={mood === 'sad' ? 'M53 62 Q60 57 67 62' : 'M52 57 Q60 66 68 57'}
        stroke={ink}
        strokeWidth={2.6}
        fill={mood === 'cheer' ? COLORS.red : 'none'}
        strokeLinecap="round"
      />
      <Circle cx={39} cy={54} r={5} fill={COLORS.red} opacity={0.3} />
      <Circle cx={81} cy={54} r={5} fill={COLORS.red} opacity={0.3} />
    </Svg>
  );
}

/** Lantern is the red paper lantern that decorates the path. */
export function Lantern(props: { size?: number }) {
  const size = props.size ?? 56;
  return (
    <Svg width={size} height={size * 1.5} viewBox="0 0 40 60">
      <Path d="M20 0 V8" stroke={COLORS.ink} strokeWidth={1.5} />
      <Rect x={13} y={7} width={14} height={4} rx={1.5} fill={COLORS.goldEdge} />
      <Ellipse cx={20} cy={26} rx={16} ry={15} fill={COLORS.red} />
      <Path d="M20 11 Q10 26 20 41 M20 11 Q30 26 20 41" stroke={COLORS.redEdge} strokeWidth={1.5} fill="none" />
      <Ellipse cx={14} cy={21} rx={3} ry={5} fill="#fff" opacity={0.25} />
      <Rect x={13} y={40} width={14} height={4} rx={1.5} fill={COLORS.goldEdge} />
      <Path d="M17 44 V56 M20 44 V58 M23 44 V56" stroke={COLORS.gold} strokeWidth={1.6} strokeLinecap="round" />
    </Svg>
  );
}

/** FamilyMember names the people in Rina's family, drawn for the family unit. */
export const FamilyMember = { Dad: 'dad', Mum: 'mum', Sister: 'sister', Brother: 'brother' } as const;
export type FamilyMember = (typeof FamilyMember)[keyof typeof FamilyMember];

const FAMILY_SKIN = '#E2AA80';

/** FamilyArt draws one of Rina's family in the same 100×100 style as the main characters. */
export function FamilyArt(props: { member: FamilyMember }) {
  switch (props.member) {
    case FamilyMember.Dad:
      return (
        <G>
          <Path d="M14 100 Q16 72 50 70 Q84 72 86 100 Z" fill="#3E7CC4" />
          <Path d="M42 70 L50 82 L58 70 Z" fill="#fff" />
          <Ellipse cx={50} cy={48} rx={21} ry={23} fill={FAMILY_SKIN} />
          <Path d="M28 44 Q28 20 50 20 Q72 20 72 44 Q66 30 50 30 Q36 30 28 44 Z" fill="#2B2730" />
          <Face skin={FAMILY_SKIN} />
          <Path d="M42 58 Q50 54 58 58" stroke="#2B2730" strokeWidth={3} fill="none" strokeLinecap="round" />
        </G>
      );
    case FamilyMember.Mum:
      return (
        <G>
          <Path d="M16 100 Q18 74 50 72 Q82 74 84 100 Z" fill="#C2477A" />
          <Path d="M22 58 Q20 22 50 20 Q80 22 78 58 Q80 82 64 88 L36 88 Q20 82 22 58 Z" fill="#7A4FA3" />
          <Ellipse cx={50} cy={52} rx={19} ry={21} fill={FAMILY_SKIN} />
          <Path d="M31 45 Q34 28 50 28 Q66 28 69 45 Q60 36 50 36 Q40 36 31 45 Z" fill="#5F3C82" />
          <Face skin={FAMILY_SKIN} />
        </G>
      );
    case FamilyMember.Sister:
      return (
        <G>
          <Path d="M20 100 Q22 76 50 74 Q78 76 80 100 Z" fill="#2DB36B" />
          <Path d="M28 50 Q26 22 50 22 Q74 22 72 50 L76 84 Q66 88 62 76 L38 76 Q34 88 24 84 Z" fill="#3A2A22" />
          <Ellipse cx={50} cy={52} rx={18} ry={20} fill={FAMILY_SKIN} />
          <Path d="M32 46 Q36 30 50 30 Q62 30 68 44 Q56 40 46 34 Q40 42 32 46 Z" fill="#3A2A22" />
          <Face skin={FAMILY_SKIN} />
        </G>
      );
    case FamilyMember.Brother:
      return (
        <G>
          <Path d="M28 100 Q30 82 50 80 Q70 82 72 100 Z" fill={COLORS.gold} />
          <Ellipse cx={50} cy={62} rx={16} ry={17} fill={FAMILY_SKIN} />
          <Path d="M34 58 Q34 42 50 42 Q66 42 66 58 Q60 48 50 50 Q42 48 34 58 Z" fill="#2B2730" />
          <G transform="translate(50 62) scale(0.8) translate(-50 -52)">
            <Face skin={FAMILY_SKIN} />
          </G>
        </G>
      );
  }
}

const styles = StyleSheet.create({
  speaker: { flexDirection: 'row', alignItems: 'flex-end', gap: SPACE.xs },
  alone: { alignItems: 'center' },
  box: { alignItems: 'center', justifyContent: 'center' },
  disc: { alignItems: 'center', justifyContent: 'center' },
  glyph: { fontFamily: FONT.hanzi, fontWeight: '700' },
});
