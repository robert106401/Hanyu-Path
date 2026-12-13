import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import { COLORS, FONT } from '../theme';
import { INK } from './sceneKit';

/** Shared drawings for the HSK 4 office-job units (29–36): buildings, staff, desks and paperwork. */

const SKIN = '#F1C9A5';

/** Backdrop fills the 160×120 picture box with a soft colour. */
export function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.skySoft} />;
}

/** Label writes a short hanzi or Latin caption centred at (x, y). */
export function Label(props: { x: number; y: number; text: string; size?: number; color?: string }) {
  return (
    <SvgText
      x={props.x}
      y={props.y}
      fontSize={props.size ?? 14}
      fontWeight="900"
      textAnchor="middle"
      fill={props.color ?? INK}
      fontFamily={FONT.hanzi}
    >
      {props.text}
    </SvgText>
  );
}

/** Tower draws an office block of the given size with a grid of windows; lit marks one window gold. */
export function Tower(props: { x: number; y: number; w: number; h: number; color?: string; lit?: number }) {
  const cols = Math.max(2, Math.floor(props.w / 14));
  const rows = Math.max(2, Math.floor((props.h - 16) / 14));
  const cellW = props.w / cols;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={props.w} height={props.h} rx={3} fill={props.color ?? '#CFE3F5'} stroke={INK} strokeWidth={2} />
      {Array.from({ length: rows * cols }, (_, i) => (
        <Rect
          key={i}
          x={(i % cols) * cellW + cellW / 2 - 4}
          y={6 + Math.floor(i / cols) * 14}
          width={8}
          height={8}
          rx={1.5}
          fill={i === props.lit ? COLORS.gold : '#fff'}
          stroke={INK}
          strokeWidth={1}
        />
      ))}
      <Rect x={props.w / 2 - 7} y={props.h - 14} width={14} height={14} fill="#8B5A2B" stroke={INK} strokeWidth={1.4} />
    </G>
  );
}

/** Factory draws a saw-tooth-roofed works with a chimney; smoke adds puffs. */
export function Factory(props: { x: number; y: number; scale?: number; smoke?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={62} y={0} width={12} height={40} fill="#B9B3C2" stroke={INK} strokeWidth={2} />
      {props.smoke && (
        <G fill="#E9E6EE" stroke={INK} strokeWidth={1.4}>
          <Circle cx={70} cy={-8} r={7} />
          <Circle cx={80} cy={-18} r={9} />
          <Circle cx={94} cy={-26} r={8} />
        </G>
      )}
      <Path d="M0 30 L18 18 V30 L36 18 V30 L54 18 V30 L80 30 V70 H0 Z" fill="#F4D9B0" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={8} y={42} width={14} height={12} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Rect x={30} y={42} width={14} height={12} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Rect x={54} y={46} width={18} height={24} fill="#8B5A2B" stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** Person draws a simple office worker; hat adds a safety helmet, tie a business tie, badge a name badge. */
export function Person(props: {
  x: number;
  y: number;
  scale?: number;
  shirt?: string;
  hat?: boolean;
  tie?: boolean;
  badge?: boolean;
  mood?: 'smile' | 'flat' | 'sad';
}) {
  const mouth = props.mood === 'sad' ? 'M-5 6 q5 -4 10 0' : props.mood === 'flat' ? 'M-5 5 h10' : 'M-5 4 q5 5 10 0';
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M-18 50 Q-18 22 0 20 Q18 22 18 50 Z" fill={props.shirt ?? COLORS.sky} stroke={INK} strokeWidth={2} />
      {props.tie && <Path d="M0 22 l-3 6 l3 14 l3 -14 Z" fill={COLORS.red} stroke={INK} strokeWidth={1} />}
      {props.badge && <Rect x={6} y={30} width={8} height={6} rx={1} fill="#fff" stroke={INK} strokeWidth={1} />}
      <Circle cx={0} cy={2} r={14} fill={SKIN} stroke={INK} strokeWidth={2} />
      <Circle cx={-5} cy={0} r={1.8} fill={INK} />
      <Circle cx={5} cy={0} r={1.8} fill={INK} />
      <Path d={mouth} stroke={INK} strokeWidth={1.8} fill="none" strokeLinecap="round" />
      {props.hat ? (
        <Path d="M-16 -4 Q-15 -18 0 -18 Q15 -18 16 -4 Z M-19 -4 h38" fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      ) : (
        <Path d="M-14 -2 Q-14 -14 0 -14 Q14 -14 14 -2 Q8 -9 0 -9 Q-8 -9 -14 -2 Z" fill="#3A3542" />
      )}
    </G>
  );
}

/** Desk draws a desk with a computer screen; screen sets what is shown on it. */
export function Desk(props: { x: number; y: number; screen?: ReactNode }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={14} y={0} width={44} height={30} rx={3} fill="#3A3542" stroke={INK} strokeWidth={2} />
      <Rect x={17} y={3} width={38} height={24} rx={2} fill={COLORS.skySoft} />
      {props.screen}
      <Rect x={32} y={30} width={8} height={6} fill="#3A3542" />
      <Rect x={0} y={36} width={72} height={8} rx={2} fill="#C98B4E" stroke={INK} strokeWidth={2} />
      <Path d="M6 44 V64 M66 44 V64" stroke={INK} strokeWidth={3} />
    </G>
  );
}

/** Clipboard draws a list with ticked and open lines; done says how many of the rows are ticked. */
export function Clipboard(props: { x: number; y: number; rows?: number; done?: number; scale?: number }) {
  const rows = props.rows ?? 3;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={0} y={0} width={50} height={64} rx={5} fill="#C98B4E" stroke={INK} strokeWidth={2} />
      <Rect x={5} y={8} width={40} height={52} rx={2} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Rect x={15} y={-4} width={20} height={9} rx={3} fill="#9C97A6" stroke={INK} strokeWidth={1.6} />
      {Array.from({ length: rows }, (_, i) => (
        <G key={i}>
          <Rect x={10} y={16 + i * 14} width={8} height={8} rx={1.5} fill="#fff" stroke={INK} strokeWidth={1.2} />
          {i < (props.done ?? 0) && (
            <Path d={`M11 ${20 + i * 14} l3 3 l5 -6`} stroke={COLORS.jade} strokeWidth={2.2} fill="none" strokeLinecap="round" />
          )}
          <Path d={`M22 ${20 + i * 14} h18`} stroke="#9C97A6" strokeWidth={2.4} strokeLinecap="round" />
        </G>
      ))}
    </G>
  );
}

/** Arrow draws a thick arrow from (x1, y1) to (x2, y2). */
export function Arrow(props: { x1: number; y1: number; x2: number; y2: number; color?: string }) {
  const a = Math.atan2(props.y2 - props.y1, props.x2 - props.x1);
  const head = (turn: number) => `${props.x2 - Math.cos(a + turn) * 9} ${props.y2 - Math.sin(a + turn) * 9}`;
  const color = props.color ?? COLORS.red;
  return (
    <G>
      <Path d={`M${props.x1} ${props.y1} L${props.x2} ${props.y2}`} stroke={color} strokeWidth={4} strokeLinecap="round" />
      <Path d={`M${head(0.5)} L${props.x2} ${props.y2} L${head(-0.5)}`} stroke={color} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  );
}

/** Timeline draws a horizontal time line with an event box in the middle and a marker at markX. */
export function Timeline(props: { markX: number; event: string }) {
  return (
    <G>
      <Path d="M14 74 H146" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Path d="M140 68 L148 74 L140 80" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Rect x={60} y={44} width={40} height={24} rx={6} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Label x={80} y={61} text={props.event} />
      <Circle cx={props.markX} cy={74} r={8} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Path d={`M${props.markX} 60 V48`} stroke={COLORS.red} strokeWidth={3} strokeLinecap="round" />
    </G>
  );
}
