import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import { useThemeStyle } from '../appearance/store';
import { COLORS, FONT, ThemeStyle } from '../theme';
import { INK } from './sceneKit';

/**
 * Drawing pieces for the HSK 4 people-and-feelings units (17–20: festivals,
 * friendship, family, education), where most pictures show people of
 * different ages and moods rather than objects.
 */

/** Backdrop fills the 160×120 picture box with a soft colour. */
export function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.goldSoft} />;
}

/** Hair names the hair styles a Person can have. */
export const Hair = {
  Short: 'short',
  Long: 'long',
  Bun: 'bun',
  Pigtails: 'pigtails',
  Hijab: 'hijab',
  Bald: 'bald',
} as const;
export type Hair = (typeof Hair)[keyof typeof Hair];

/** Mood names the facial expressions a Person can wear. */
export const Mood = { Smile: 'smile', Sad: 'sad', Angry: 'angry', Calm: 'calm', Laugh: 'laugh', Sleep: 'sleep' } as const;
export type Mood = (typeof Mood)[keyof typeof Mood];

const SKIN = '#EDBE98';

/**
 * Person draws a standing figure whose feet are at x,y and who is h units
 * tall; age-related looks (grey hair, glasses) come from hair colour and flags.
 */
export function Person(props: {
  x: number;
  y: number;
  h: number;
  shirt: string;
  hair?: Hair;
  hairColor?: string;
  mood?: Mood;
  glasses?: boolean;
  skin?: string;
}) {
  const s = props.h / 100;
  const hair = props.hair ?? Hair.Short;
  const hc = props.hairColor ?? '#2B2730';
  const mood = props.mood ?? Mood.Smile;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${s}) translate(-20 -100)`}>
      <Rect x={10} y={66} width={8} height={34} rx={3} fill="#4A4552" />
      <Rect x={22} y={66} width={8} height={34} rx={3} fill="#4A4552" />
      <Rect x={6} y={32} width={28} height={38} rx={10} fill={props.shirt} stroke={INK} strokeWidth={1.6} />
      {hair === Hair.Hijab && <Path d="M3 22 Q4 0 20 0 Q36 0 37 22 L38 40 Q20 46 2 40 Z" fill={hc} stroke={INK} strokeWidth={1.4} />}
      {hair === Hair.Long && <Path d="M5 16 Q6 1 20 2 Q34 1 35 16 L36 40 L4 40 Z" fill={hc} />}
      <Circle cx={20} cy={18} r={14} fill={props.skin ?? SKIN} stroke={INK} strokeWidth={1.6} />
      {(hair === Hair.Short || hair === Hair.Long || hair === Hair.Pigtails) && (
        <Path d="M6 16 Q8 2 20 3 Q32 2 34 16 Q26 9 20 10 Q12 9 6 16 Z" fill={hc} />
      )}
      {hair === Hair.Bun && (
        <G>
          <Circle cx={20} cy={2} r={6} fill={hc} />
          <Path d="M6 16 Q8 3 20 4 Q32 3 34 16 Q28 8 20 9 Q12 8 6 16 Z" fill={hc} />
        </G>
      )}
      {hair === Hair.Pigtails && (
        <G>
          <Circle cx={4} cy={20} r={5} fill={hc} />
          <Circle cx={36} cy={20} r={5} fill={hc} />
        </G>
      )}
      {hair === Hair.Bald && <Path d="M6 18 Q6 12 9 10 M34 18 Q34 12 31 10" stroke={hc} strokeWidth={3} fill="none" strokeLinecap="round" />}
      {hair === Hair.Hijab && <Path d="M7 14 Q20 4 33 14" stroke={hc} strokeWidth={4} fill="none" />}
      <Face mood={mood} />
      {props.glasses && (
        <G>
          <Circle cx={15} cy={19} r={4.2} fill="none" stroke={INK} strokeWidth={1.2} />
          <Circle cx={25} cy={19} r={4.2} fill="none" stroke={INK} strokeWidth={1.2} />
          <Path d="M19.2 19 h1.6" stroke={INK} strokeWidth={1.2} />
        </G>
      )}
    </G>
  );
}

function Face(props: { mood: Mood }) {
  const eyes =
    props.mood === Mood.Laugh || props.mood === Mood.Sleep ? (
      <Path d="M12.5 19 q2.5 -3 5 0 M22.5 19 q2.5 -3 5 0" stroke={INK} strokeWidth={1.4} fill="none" strokeLinecap="round" />
    ) : (
      <G>
        <Circle cx={15} cy={19} r={1.8} fill={INK} />
        <Circle cx={25} cy={19} r={1.8} fill={INK} />
      </G>
    );
  const mouth = {
    [Mood.Smile]: 'M16 25 Q20 28.5 24 25',
    [Mood.Laugh]: 'M15 24 h10 q0 6 -5 6 q-5 0 -5 -6 Z',
    [Mood.Sad]: 'M16 27.5 Q20 24 24 27.5',
    [Mood.Angry]: 'M16 27 h8',
    [Mood.Calm]: 'M17 26 h6',
    [Mood.Sleep]: 'M18 26 q2 1.5 4 0',
  }[props.mood];
  return (
    <G>
      {eyes}
      {props.mood === Mood.Angry && <Path d="M11.5 14 l6 2.5 M28.5 14 l-6 2.5" stroke={INK} strokeWidth={1.6} strokeLinecap="round" />}
      {props.mood === Mood.Sad && <Path d="M13 24 q-1 3 0 4" stroke={COLORS.sky} strokeWidth={1.8} fill="none" strokeLinecap="round" />}
      <Path
        d={mouth}
        stroke={INK}
        strokeWidth={1.4}
        fill={props.mood === Mood.Laugh ? '#7A2A20' : 'none'}
        strokeLinecap="round"
      />
    </G>
  );
}

/** Heart draws a heart centred at x,y. */
export function Heart(props: { x: number; y: number; size?: number; color?: string; broken?: boolean }) {
  const k = (props.size ?? 20) / 20;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${k})`}>
      <Path
        d="M0 8 C-14 -2 -10 -14 0 -7 C10 -14 14 -2 0 8 Z"
        fill={props.color ?? COLORS.red}
        stroke={INK}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      {props.broken && <Path d="M0 -7 l-3 5 l4 3 l-2 6" stroke="#fff" strokeWidth={1.8} fill="none" />}
    </G>
  );
}

/** Arrow draws a thick arrow from x1,y1 to x2,y2. */
export function Arrow(props: { x1: number; y1: number; x2: number; y2: number; color?: string }) {
  const angle = (Math.atan2(props.y2 - props.y1, props.x2 - props.x1) * 180) / Math.PI;
  const c = props.color ?? COLORS.jade;
  return (
    <G>
      <Path d={`M${props.x1} ${props.y1} L${props.x2} ${props.y2}`} stroke={c} strokeWidth={5} strokeLinecap="round" />
      <Path d="M0 0 l-11 -7 v14 Z" fill={c} transform={`translate(${props.x2} ${props.y2}) rotate(${angle})`} />
    </G>
  );
}

/** Mark draws a round badge with a tick (good) or a cross (bad). */
export function Mark(props: { x: number; y: number; good: boolean; r?: number }) {
  const r = props.r ?? 12;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Circle r={r} fill={props.good ? COLORS.jade : COLORS.bad} stroke={INK} strokeWidth={1.6} />
      <Path
        d={props.good ? `M${-r * 0.45} 0 l${r * 0.3} ${r * 0.35} l${r * 0.6} ${-r * 0.7}` : `M${-r * 0.4} ${-r * 0.4} l${r * 0.8} ${r * 0.8} M${r * 0.4} ${-r * 0.4} l${-r * 0.8} ${r * 0.8}`}
        stroke="#fff"
        strokeWidth={r * 0.28}
        fill="none"
        strokeLinecap="round"
      />
    </G>
  );
}

/** Label writes a short Latin label or numeral, never the word being taught. */
export function Label(props: { x: number; y: number; text: string; size?: number; color?: string }) {
  return (
    <SvgText x={props.x} y={props.y} fontSize={props.size ?? 14} fontWeight="900" textAnchor="middle" fill={props.color ?? INK} fontFamily={FONT.ui}>
      {props.text}
    </SvgText>
  );
}

/** Moon draws a full moon with a soft glow. */
export function Moon(props: { x: number; y: number; r?: number; glow?: boolean }) {
  const r = props.r ?? 18;
  return (
    <G>
      {props.glow && <Circle cx={props.x} cy={props.y} r={r * 1.6} fill={COLORS.gold} opacity={0.25} />}
      <Circle cx={props.x} cy={props.y} r={r} fill="#FFE9A8" stroke={INK} strokeWidth={1.6} />
      <Circle cx={props.x - r * 0.3} cy={props.y - r * 0.2} r={r * 0.18} fill="#F1D27A" />
      <Circle cx={props.x + r * 0.35} cy={props.y + r * 0.3} r={r * 0.12} fill="#F1D27A" />
    </G>
  );
}

/** PaperLantern draws a small red lantern hanging from its string top at x,y. */
export function PaperLantern(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M0 0 V8" stroke={INK} strokeWidth={1.4} />
      <Rect x={-7} y={7} width={14} height={4} rx={1.5} fill={COLORS.goldEdge} />
      <Path d="M0 11 C-20 12 -20 38 0 39 C20 38 20 12 0 11 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Path d="M0 11 Q-8 25 0 39 M0 11 Q8 25 0 39" stroke={COLORS.redEdge} strokeWidth={1.2} fill="none" />
      <Rect x={-7} y={38} width={14} height={4} rx={1.5} fill={COLORS.goldEdge} />
      <Path d="M-3 42 V52 M0 42 V54 M3 42 V52" stroke={COLORS.gold} strokeWidth={1.4} strokeLinecap="round" />
    </G>
  );
}

/** Calendar draws a wall calendar page with a grid of days; marked days are filled. */
export function Calendar(props: { x: number; y: number; marked: readonly number[]; color?: string; cols?: number; rows?: number }) {
  const cols = props.cols ?? 7;
  const rows = props.rows ?? 5;
  const w = cols * 12 + 8;
  const h = rows * 11 + 26;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={w} height={h} rx={6} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Rect x={0} y={0} width={w} height={16} rx={6} fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      {Array.from({ length: cols * rows }, (_, i) => (
        <Rect
          key={i}
          x={5 + (i % cols) * 12}
          y={21 + Math.floor(i / cols) * 11}
          width={9}
          height={8}
          rx={2}
          fill={props.marked.includes(i) ? (props.color ?? COLORS.red) : COLORS.line}
        />
      ))}
    </G>
  );
}

/** ThoughtBubble draws a round thought or speech bubble with a few symbols inside. */
export function ThoughtBubble(props: { x: number; y: number; w: number; h: number; children?: ReactNode }) {
  return (
    <G>
      <Rect x={props.x} y={props.y} width={props.w} height={props.h} rx={props.h / 2} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Circle cx={props.x + 10} cy={props.y + props.h + 6} r={4} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Circle cx={props.x + 4} cy={props.y + props.h + 14} r={2.5} fill="#fff" stroke={INK} strokeWidth={1.2} />
      {props.children}
    </G>
  );
}

/** HouseFront draws a simple house front with a door; old adds a tiled roof like a courtyard home. */
export function HouseFront(props: { x: number; y: number; old?: boolean; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={0} y={20} width={70} height={46} fill={props.old ? '#D9B48A' : '#fff'} stroke={INK} strokeWidth={2} />
      <Path
        d={props.old ? 'M-8 22 Q35 4 78 22 L70 26 H0 Z' : 'M-6 22 L35 0 L76 22 Z'}
        fill={props.old ? '#5E5A66' : COLORS.red}
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Rect x={26} y={36} width={18} height={30} fill={props.old ? COLORS.red : COLORS.sky} stroke={INK} strokeWidth={1.8} />
      <Circle cx={40} cy={52} r={1.6} fill={COLORS.gold} />
      <Rect x={6} y={32} width={14} height={12} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.4} />
      <Rect x={50} y={32} width={14} height={12} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.4} />
    </G>
  );
}

/** MoodFace draws a round face on its own, for words about feelings. */
export function MoodFace(props: { x: number; y: number; r: number; mood: Mood; color?: string }) {
  if (useThemeStyle() === ThemeStyle.Refined) {
    // The refined look shows the feeling on a person's head instead of an emoji disc.
    return (
      <G transform={`translate(${props.x} ${props.y}) scale(${props.r / 14}) translate(-20 -18)`}>
        <Circle cx={20} cy={18} r={14} fill={SKIN} />
        <Path d="M6 16 Q8 2 20 3 Q32 2 34 16 Q26 9 20 10 Q12 9 6 16 Z" fill="#2B2730" />
        <Face mood={props.mood} />
      </G>
    );
  }
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.r / 14}) translate(-20 -18)`}>
      <Circle cx={20} cy={18} r={14} fill={props.color ?? COLORS.gold} stroke={INK} strokeWidth={1.4} />
      <Face mood={props.mood} />
    </G>
  );
}
