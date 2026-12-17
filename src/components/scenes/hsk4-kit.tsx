import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import { COLORS, FONT } from '../../theme';
import { LiArt, LiuArt, RinaArt, WangArt } from '../characters';
import { INK, Place } from '../sceneKit';

/** Shared drawing pieces for HSK 4 word pictures (160×120 box); unit files compose these. */

/** Backdrop fills the picture box with a soft colour. */
export function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.goldSoft} />;
}

/** Who names a story character for Person. */
export type Who = 'rina' | 'li' | 'wang' | 'liu';

const ART: Record<Who, () => ReactNode> = { rina: RinaArt, li: LiArt, wang: WangArt, liu: LiuArt };

/** Person places a story character's bust at x,y with the given size. */
export function Person(props: { who: Who; x: number; y: number; size: number; flip?: boolean }) {
  const Art = ART[props.who];
  return (
    <Place x={props.x} y={props.y} size={props.size} flip={props.flip}>
      <Art />
    </Place>
  );
}

/** Label writes short centred text; hanzi switches to the Chinese font. */
export function Label(props: { x: number; y: number; text: string; size?: number; color?: string; hanzi?: boolean }) {
  return (
    <SvgText
      x={props.x}
      y={props.y}
      fontSize={props.size ?? 14}
      fontWeight="900"
      textAnchor="middle"
      fill={props.color ?? INK}
      fontFamily={props.hanzi ? FONT.hanzi : FONT.ui}
    >
      {props.text}
    </SvgText>
  );
}

/** Sheet draws a sheet of paper with ruled lines. */
export function Sheet(props: { x: number; y: number; w: number; h: number; lines?: number; tint?: string }) {
  const lines = props.lines ?? 4;
  const gap = (props.h - 16) / Math.max(lines, 1);
  return (
    <G>
      <Rect
        x={props.x}
        y={props.y}
        width={props.w}
        height={props.h}
        rx={5}
        fill={props.tint ?? '#fff'}
        stroke={INK}
        strokeWidth={1.8}
      />
      {Array.from({ length: lines }, (_, i) => (
        <Path
          key={i}
          d={`M${props.x + 8} ${props.y + 12 + i * gap} h${props.w - 16}`}
          stroke={COLORS.lineEdge}
          strokeWidth={2}
          strokeLinecap="round"
        />
      ))}
    </G>
  );
}

/** Pencil draws a pencil lying at an angle with its tip at x,y. */
export function Pencil(props: { x: number; y: number; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? -40})`}>
      <Rect x={8} y={-4} width={40} height={8} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
      <Rect x={48} y={-4} width={7} height={8} rx={2} fill="#F08A7E" stroke={INK} strokeWidth={1.4} />
      <Path d="M8 -4 L0 0 L8 4 Z" fill="#F1C9A5" stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
    </G>
  );
}

/** Book draws a closed book standing face-on. */
export function Book(props: { x: number; y: number; w?: number; h?: number; color?: string; title?: string }) {
  const w = props.w ?? 34;
  const h = props.h ?? 44;
  return (
    <G>
      <Rect
        x={props.x}
        y={props.y}
        width={w}
        height={h}
        rx={3}
        fill={props.color ?? COLORS.sky}
        stroke={INK}
        strokeWidth={1.8}
      />
      <Rect x={props.x + 4} y={props.y} width={3} height={h} fill="#fff" opacity={0.5} />
      {props.title && (
        <Label x={props.x + w / 2 + 2} y={props.y + h / 2 + 5} text={props.title} size={13} color="#fff" hanzi />
      )}
    </G>
  );
}

/** OpenBook draws an open book seen from above. */
export function OpenBook(props: { x: number; y: number; w?: number }) {
  const w = props.w ?? 80;
  const h = w * 0.55;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path
        d={`M0 6 Q${w / 4} 0 ${w / 2} 8 V${h + 8} Q${w / 4} ${h} 0 ${h + 6} Z`}
        fill="#fff"
        stroke={INK}
        strokeWidth={1.8}
      />
      <Path
        d={`M${w} 6 Q${(w * 3) / 4} 0 ${w / 2} 8 V${h + 8} Q${(w * 3) / 4} ${h} ${w} ${h + 6} Z`}
        fill="#fff"
        stroke={INK}
        strokeWidth={1.8}
      />
      {[0, 1, 2].map((i) => (
        <G key={i}>
          <Path
            d={`M8 ${18 + i * 9} q${w / 6} -3 ${w / 2 - 14} 2`}
            stroke={COLORS.lineEdge}
            strokeWidth={2}
            fill="none"
          />
          <Path
            d={`M${w / 2 + 6} ${20 + i * 9} q${w / 6} -5 ${w / 2 - 14} -2`}
            stroke={COLORS.lineEdge}
            strokeWidth={2}
            fill="none"
          />
        </G>
      ))}
    </G>
  );
}

/** Arrow draws a thick arrow from x1,y1 to x2,y2. */
export function Arrow(props: { x1: number; y1: number; x2: number; y2: number; color?: string; dashed?: boolean }) {
  const a = Math.atan2(props.y2 - props.y1, props.x2 - props.x1);
  const head = (t: number) => `${props.x2 - 10 * Math.cos(a + t)} ${props.y2 - 10 * Math.sin(a + t)}`;
  const color = props.color ?? COLORS.red;
  return (
    <G>
      <Path
        d={`M${props.x1} ${props.y1} L${props.x2} ${props.y2}`}
        stroke={color}
        strokeWidth={4}
        strokeLinecap="round"
        strokeDasharray={props.dashed ? '6 6' : undefined}
      />
      <Path
        d={`M${head(0.5)} L${props.x2} ${props.y2} L${head(-0.5)}`}
        stroke={color}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  );
}

/** Tick draws a green check mark; Cross draws a red cross. */
export function Tick(props: { x: number; y: number; size?: number }) {
  const s = (props.size ?? 16) / 16;
  return (
    <Path
      d={`M${props.x - 8 * s} ${props.y} l${6 * s} ${6 * s} l${10 * s} ${-12 * s}`}
      stroke={COLORS.jade}
      strokeWidth={4}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

export function Cross(props: { x: number; y: number; size?: number }) {
  const s = (props.size ?? 14) / 2;
  return (
    <Path
      d={`M${props.x - s} ${props.y - s} l${2 * s} ${2 * s} M${props.x + s} ${props.y - s} l${-2 * s} ${2 * s}`}
      stroke={COLORS.bad}
      strokeWidth={4}
      strokeLinecap="round"
    />
  );
}

/** Snowflake draws a six-armed snowflake. */
export function Snowflake(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 8;
  return (
    <G stroke={COLORS.sky} strokeWidth={2.2} strokeLinecap="round">
      {[0, 60, 120].map((d) => (
        <Path key={d} d={`M${props.x - r} ${props.y} h${2 * r}`} transform={`rotate(${d} ${props.x} ${props.y})`} />
      ))}
    </G>
  );
}

/** Bulb draws a glowing light bulb, for ideas and knowledge. */
export function Bulb(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 16;
  return (
    <G>
      {[0, 45, 90, 135, 180].map((d) => (
        <Path
          key={d}
          d={`M${props.x - r - 10} ${props.y} h6`}
          stroke={COLORS.goldEdge}
          strokeWidth={2.4}
          strokeLinecap="round"
          transform={`rotate(${d} ${props.x} ${props.y})`}
        />
      ))}
      <Circle cx={props.x} cy={props.y} r={r} fill={COLORS.gold} stroke={INK} strokeWidth={1.8} />
      <Rect
        x={props.x - r / 2}
        y={props.y + r - 2}
        width={r}
        height={r / 2 + 2}
        rx={2}
        fill={COLORS.muted}
        stroke={INK}
        strokeWidth={1.4}
      />
    </G>
  );
}

/** Screen draws a phone (portrait) or laptop-style monitor with whatever children are drawn on it. */
export function Phone(props: { x: number; y: number; w?: number; h?: number; children?: ReactNode }) {
  const w = props.w ?? 44;
  const h = props.h ?? 78;
  return (
    <G>
      <Rect x={props.x} y={props.y} width={w} height={h} rx={8} fill={INK} />
      <Rect x={props.x + 4} y={props.y + 8} width={w - 8} height={h - 16} rx={3} fill="#fff" />
      <Circle cx={props.x + w / 2} cy={props.y + h - 4} r={1.8} fill="#fff" />
      {props.children}
    </G>
  );
}

/** Monitor draws a computer screen on a stand; children are drawn on the screen. */
export function Monitor(props: { x: number; y: number; w?: number; h?: number; children?: ReactNode }) {
  const w = props.w ?? 96;
  const h = props.h ?? 64;
  return (
    <G>
      <Rect x={props.x + w / 2 - 6} y={props.y + h} width={12} height={10} fill={COLORS.muted} />
      <Rect
        x={props.x + w / 2 - 22}
        y={props.y + h + 8}
        width={44}
        height={6}
        rx={3}
        fill={COLORS.muted}
        stroke={INK}
        strokeWidth={1.2}
      />
      <Rect x={props.x} y={props.y} width={w} height={h} rx={6} fill={INK} />
      <Rect x={props.x + 5} y={props.y + 5} width={w - 10} height={h - 10} rx={2} fill="#fff" />
      {props.children}
    </G>
  );
}

/** Board draws a classroom blackboard with optional chalk text. */
export function Board(props: { x: number; y: number; w: number; h: number; text?: string; size?: number }) {
  return (
    <G>
      <Rect
        x={props.x}
        y={props.y}
        width={props.w}
        height={props.h}
        rx={4}
        fill="#2F5D50"
        stroke="#8B5A2B"
        strokeWidth={4}
      />
      {props.text && (
        <Label
          x={props.x + props.w / 2}
          y={props.y + props.h / 2 + (props.size ?? 18) / 3}
          text={props.text}
          size={props.size ?? 18}
          color="#fff"
          hanzi
        />
      )}
    </G>
  );
}

/** Star draws a five-pointed star. */
export function Star(props: { x: number; y: number; r?: number; color?: string }) {
  const r = props.r ?? 10;
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    const rr = i % 2 ? r * 0.45 : r;
    return `${props.x + Math.cos(a) * rr} ${props.y + Math.sin(a) * rr}`;
  });
  return (
    <Path
      d={`M${pts.join(' L')} Z`}
      fill={props.color ?? COLORS.gold}
      stroke={INK}
      strokeWidth={1.4}
      strokeLinejoin="round"
    />
  );
}
