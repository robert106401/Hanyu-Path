import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import { COLORS, FONT } from '../../theme';
import { INK } from '../sceneKit';

/** Drawing pieces shared by the HSK 4 work-story units (33–36): office life, papers, moods and money. */

/** Backdrop fills the 160×120 picture box with a soft colour. */
export function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.skySoft} />;
}

/** Paper draws a sheet with text lines; tilt rotates it around its centre. */
export function Paper(props: { x: number; y: number; w?: number; h?: number; tilt?: number; color?: string }) {
  const w = props.w ?? 30;
  const h = props.h ?? 38;
  const lines = Math.max(2, Math.floor((h - 12) / 7));
  return (
    <G transform={`rotate(${props.tilt ?? 0} ${props.x + w / 2} ${props.y + h / 2})`}>
      <Rect x={props.x} y={props.y} width={w} height={h} rx={3} fill={props.color ?? '#fff'} stroke={INK} strokeWidth={1.6} />
      {Array.from({ length: lines }, (_, i) => (
        <Path
          key={i}
          d={`M${props.x + 5} ${props.y + 9 + i * 7} h${w - (i === lines - 1 ? 16 : 10)}`}
          stroke={COLORS.lineEdge}
          strokeWidth={2}
          strokeLinecap="round"
        />
      ))}
    </G>
  );
}

/** Arrow draws a thick arrow from (x1,y1) to (x2,y2). */
export function Arrow(props: { x1: number; y1: number; x2: number; y2: number; color?: string; width?: number }) {
  const { x1, y1, x2, y2 } = props;
  const a = Math.atan2(y2 - y1, x2 - x1);
  const head = 9;
  const p1 = `${x2 - head * Math.cos(a - 0.5)} ${y2 - head * Math.sin(a - 0.5)}`;
  const p2 = `${x2 - head * Math.cos(a + 0.5)} ${y2 - head * Math.sin(a + 0.5)}`;
  const color = props.color ?? COLORS.red;
  return (
    <G>
      <Path d={`M${x1} ${y1} L${x2} ${y2}`} stroke={color} strokeWidth={props.width ?? 4} strokeLinecap="round" />
      <Path d={`M${x2} ${y2} L${p1} L${p2} Z`} fill={color} stroke={color} strokeWidth={2} strokeLinejoin="round" />
    </G>
  );
}

/** Mark draws a round badge with a tick (ok) or a cross. */
export function Mark(props: { x: number; y: number; ok: boolean; r?: number }) {
  const r = props.r ?? 11;
  const k = r / 11;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${k})`}>
      <Circle cx={0} cy={0} r={11} fill={props.ok ? COLORS.jade : COLORS.bad} stroke={INK} strokeWidth={1.6} />
      {props.ok ? (
        <Path d="M-5 0 l3.5 4 l6.5 -8" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <Path d="M-4.5 -4.5 l9 9 M4.5 -4.5 l-9 9" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
      )}
    </G>
  );
}

/** Mood lists the faces MoodFace can draw. */
export const Mood = {
  Happy: 'happy',
  Sad: 'sad',
  Angry: 'angry',
  Worried: 'worried',
  Proud: 'proud',
} as const;
export type Mood = (typeof Mood)[keyof typeof Mood];

/** MoodFace draws a round emoji-style face showing one mood. */
export function MoodFace(props: { x: number; y: number; r?: number; mood: Mood }) {
  const r = props.r ?? 22;
  const k = r / 22;
  const fill = props.mood === Mood.Angry ? '#FF7A5C' : COLORS.gold;
  const eyes =
    props.mood === Mood.Proud ? (
      <Path d="M-11 -5 q4 -5 8 0 M3 -5 q4 -5 8 0" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    ) : (
      <G>
        <Circle cx={-7} cy={-4} r={2.6} fill={INK} />
        <Circle cx={7} cy={-4} r={2.6} fill={INK} />
      </G>
    );
  const brows =
    props.mood === Mood.Angry ? (
      <Path d="M-12 -12 l8 4 M12 -12 l-8 4" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
    ) : props.mood === Mood.Worried || props.mood === Mood.Sad ? (
      <Path d="M-12 -9 l7 -3 M12 -9 l-7 -3" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    ) : null;
  const mouth =
    props.mood === Mood.Happy || props.mood === Mood.Proud ? (
      <Path d="M-8 5 q8 9 16 0" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    ) : props.mood === Mood.Worried ? (
      <Path d="M-7 9 q3.5 -3 7 0 q3.5 3 7 0" stroke={INK} strokeWidth={2.2} fill="none" strokeLinecap="round" />
    ) : (
      <Path d="M-8 10 q8 -8 16 0" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    );
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${k})`}>
      <Circle cx={0} cy={0} r={22} fill={fill} stroke={INK} strokeWidth={2} />
      {brows}
      {eyes}
      {mouth}
    </G>
  );
}

/** Drop draws a sweat or rain drop. */
export function Drop(props: { x: number; y: number; color?: string; s?: number }) {
  const s = props.s ?? 1;
  return (
    <Path
      d={`M${props.x} ${props.y} q${-5 * s} ${7 * s} 0 ${10 * s} q${5 * s} ${-3 * s} 0 ${-10 * s} Z`}
      fill={props.color ?? COLORS.sky}
      stroke={INK}
      strokeWidth={1}
    />
  );
}

/** Cloud draws a puffy cloud; dark makes it a rain cloud. */
export function Cloud(props: { x: number; y: number; s?: number; dark?: boolean }) {
  const s = props.s ?? 1;
  return (
    <Path
      transform={`translate(${props.x} ${props.y}) scale(${s})`}
      d="M-22 8 a10 10 0 0 1 2 -19 a13 13 0 0 1 24 -4 a10 10 0 0 1 16 8 a8 8 0 0 1 2 15 Z"
      fill={props.dark ? '#9AA3B5' : '#fff'}
      stroke={INK}
      strokeWidth={1.6}
    />
  );
}

/** Label writes a short piece of text (hanzi or Latin) centred at x,y. */
export function Label(props: { x: number; y: number; text: string; size?: number; color?: string; hanzi?: boolean }) {
  return (
    <SvgText
      x={props.x}
      y={props.y}
      fontSize={props.size ?? 14}
      fontWeight="800"
      textAnchor="middle"
      fill={props.color ?? INK}
      fontFamily={props.hanzi ? FONT.hanzi : FONT.ui}
    >
      {props.text}
    </SvgText>
  );
}

/** Coin draws a gold coin with a ¥ sign. */
export function Coin(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 9;
  return (
    <G>
      <Circle cx={props.x} cy={props.y} r={r} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Label x={props.x} y={props.y + r * 0.45} text="¥" size={r * 1.2} />
    </G>
  );
}

/** Office draws a small office building with windows. */
export function Office(props: { x: number; y: number; s?: number }) {
  const s = props.s ?? 1;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${s})`}>
      <Rect x={0} y={0} width={40} height={60} rx={3} fill="#C9D6E8" stroke={INK} strokeWidth={1.8} />
      {[0, 1, 2, 3].map((row) =>
        [0, 1].map((col) => (
          <Rect
            key={`${row}-${col}`}
            x={7 + col * 16}
            y={7 + row * 12}
            width={10}
            height={7}
            rx={1}
            fill="#fff"
            stroke={INK}
            strokeWidth={1}
          />
        )),
      )}
      <Rect x={15} y={48} width={10} height={12} fill={COLORS.sky} stroke={INK} strokeWidth={1.4} />
    </G>
  );
}
