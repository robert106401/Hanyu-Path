import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK2_U3_WORDS } from '../../content/vocab/hsk2-u3';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { House, INK, MapBackdrop, MapPin, Place, Pointer, School, Sparkle } from '../sceneKit';

/** Backdrop fills the 160×120 scene with a soft colour and an optional ground line. */
function Backdrop(props: { fill: string; ground?: number }) {
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.fill} />
      {props.ground !== undefined && <Path d={`M0 ${props.ground} h160`} stroke={INK} strokeWidth={2} />}
    </G>
  );
}

/** Road draws a grey street running across the scene with dashed lane marks. */
function Road(props: { y: number; h?: number }) {
  const h = props.h ?? 26;
  return (
    <G>
      <Rect x={0} y={props.y} width={160} height={h} fill="#8E8A96" />
      <Path d={`M6 ${props.y + h / 2} h148`} stroke="#fff" strokeWidth={3} strokeDasharray="12 10" />
    </G>
  );
}

/** Walker draws a stick figure mid-stride, facing right. */
function Walker(props: { x: number; y: number; color?: string; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Circle cx={0} cy={-34} r={7} fill="#E9B48C" stroke={INK} strokeWidth={1.6} />
      <Path d="M0 -27 v18" stroke={props.color ?? COLORS.jade} strokeWidth={7} strokeLinecap="round" />
      <Path d="M0 -22 l-9 9 M0 -22 l9 6" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <Path d="M0 -9 l-8 12 M0 -9 l9 12" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
    </G>
  );
}

/** Bus draws a city bus seen from the side. */
function Bus(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={0} y={0} width={110} height={46} rx={8} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      {[8, 30, 52, 74].map((x) => (
        <Rect key={x} x={x} y={8} width={18} height={14} rx={2} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.4} />
      ))}
      <Rect x={94} y={8} width={12} height={30} rx={2} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.4} />
      <Circle cx={24} cy={46} r={8} fill={INK} />
      <Circle cx={86} cy={46} r={8} fill={INK} />
      <Circle cx={24} cy={46} r={3} fill="#fff" />
      <Circle cx={86} cy={46} r={3} fill="#fff" />
    </G>
  );
}

/** Train draws a metro carriage seen from the side. */
function Train(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M0 6 q0 -6 6 -6 h96 q16 0 22 22 v18 h-124 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={0} y={28} width={124} height={6} fill={COLORS.red} />
      {[8, 34, 60].map((x) => (
        <Rect key={x} x={x} y={8} width={20} height={14} rx={3} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.4} />
      ))}
      <Path d="M88 8 h14 q8 2 12 14 h-26 Z" fill={COLORS.skySoft} stroke={INK} strokeWidth={1.4} />
      <Circle cx={20} cy={42} r={5} fill={INK} />
      <Circle cx={100} cy={42} r={5} fill={INK} />
    </G>
  );
}

/** Taxi draws a small car with a taxi light on its roof. */
function Taxi(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={30} y={-8} width={20} height={8} rx={2} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
      <Path d="M14 18 l10 -18 h34 l12 18 Z" fill={COLORS.skySoft} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={0} y={18} width={84} height={22} rx={6} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Circle cx={20} cy={40} r={8} fill={INK} />
      <Circle cx={64} cy={40} r={8} fill={INK} />
    </G>
  );
}

/** Plane draws a passenger plane flying to the right. */
function Plane(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path
        d="M0 10 q0 -10 14 -10 h50 q14 0 18 10 q-4 10 -18 10 h-50 q-14 0 -14 -10 Z"
        fill="#fff"
        stroke={INK}
        strokeWidth={2}
      />
      <Path d="M30 10 l-12 22 h10 l20 -22 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Path d="M8 2 l-6 -14 h8 l12 12 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Path d="M64 6 h10" stroke={COLORS.sky} strokeWidth={4} strokeLinecap="round" />
    </G>
  );
}

/** Sign draws a station sign on a pole with a short label. */
function Sign(props: { x: number; y: number; label: string; color?: string; w?: number }) {
  const w = props.w ?? 56;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d={`M${w / 2} 22 v40`} stroke={INK} strokeWidth={3} />
      <Rect x={0} y={0} width={w} height={24} rx={5} fill={props.color ?? COLORS.sky} stroke={INK} strokeWidth={2} />
      <SvgText x={w / 2} y={17} fontSize={14} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.hanzi}>
        {props.label}
      </SvgText>
    </G>
  );
}

/** Arrow draws a thick direction arrow pointing right, rotated by the given angle. */
function Arrow(props: { x: number; y: number; rotate?: number; color?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Path
        d="M-22 -6 h24 v-10 l20 16 l-20 16 v-10 h-24 Z"
        fill={props.color ?? COLORS.red}
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </G>
  );
}

/** HSK2_U3_SCENES draws every word taught in HSK 2 unit 3 (getting around). */
export const HSK2_U3_SCENES: Record<keyof typeof HSK2_U3_WORDS, () => ReactNode> = {
  出门: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} ground={104} />
      <House x={14} y={20} scale={1} />
      <Walker x={118} y={102} color={COLORS.flame} />
      <Arrow x={130} y={40} />
    </G>
  ),
  走: () => (
    <G>
      <Backdrop fill={COLORS.jadeSoft} ground={100} />
      <Walker x={70} y={98} scale={1.4} />
      <Path d="M30 104 h18 M96 104 h18" stroke={INK} strokeWidth={2} strokeLinecap="round" opacity={0.4} />
      <Arrow x={124} y={50} />
    </G>
  ),
  走路: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Road y={88} h={20} />
      <Walker x={40} y={86} color={COLORS.jade} />
      <Walker x={70} y={86} color={COLORS.sky} />
      <Place x={96} y={14} size={70}>
        <School x={6} y={12} />
      </Place>
    </G>
  ),
  远: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} ground={100} />
      <Walker x={20} y={98} />
      <Path d="M36 90 h70" stroke={COLORS.red} strokeWidth={3} strokeDasharray="6 6" />
      <Place x={112} y={68} size={36}>
        <School x={8} y={10} />
      </Place>
    </G>
  ),
  近: () => (
    <G>
      <Backdrop fill={COLORS.jadeSoft} ground={104} />
      <Walker x={36} y={102} />
      <Path d="M48 92 h14" stroke={COLORS.jade} strokeWidth={3} />
      <Place x={64} y={16} size={92}>
        <School x={8} y={10} />
      </Place>
    </G>
  ),
  离: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} ground={100} />
      <House x={6} y={44} scale={0.68} />
      <Place x={98} y={30} size={62}>
        <School x={6} y={12} />
      </Place>
      <Path d="M62 70 h34" stroke={INK} strokeWidth={2.4} />
      <Path d="M62 64 v12 M96 64 v12" stroke={INK} strokeWidth={2.4} />
      <Rect x={60} y={40} width={38} height={20} rx={6} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <SvgText x={79} y={55} fontSize={13} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        1 km
      </SvgText>
    </G>
  ),
  地铁: () => (
    <G>
      <Backdrop fill="#DCD8E6" />
      <Path d="M0 30 q80 -34 160 0 v90 h-160 Z" fill="#B8B3C6" />
      <Train x={18} y={54} />
      <Path d="M0 100 h160" stroke={INK} strokeWidth={3} />
      <Path d="M10 106 h140" stroke={INK} strokeWidth={2} strokeDasharray="4 6" />
    </G>
  ),
  公交车: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Road y={94} h={26} />
      <Bus x={24} y={46} />
    </G>
  ),
  车站: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} ground={104} />
      <Rect x={12} y={30} width={86} height={8} fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
      <Path d="M18 38 v66 M92 38 v66" stroke={INK} strokeWidth={3} />
      <Rect x={30} y={78} width={50} height={8} rx={2} fill="#8B5A2B" stroke={INK} strokeWidth={1.4} />
      <Walker x={52} y={102} color={COLORS.red} scale={0.8} />
      <Sign x={108} y={42} label="车站" color={COLORS.jade} w={44} />
    </G>
  ),
  站: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} ground={108} />
      <Sign x={40} y={20} label="地铁站" color={COLORS.red} w={80} />
      <Path d="M60 88 l20 -20 l20 20" stroke={INK} strokeWidth={2} fill="none" opacity={0.3} />
      <Rect x={58} y={84} width={44} height={24} fill="#5B5766" stroke={INK} strokeWidth={2} />
      <Path d="M62 92 h36 M64 100 h32" stroke="#fff" strokeWidth={2} />
    </G>
  ),
  打车: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Road y={92} h={28} />
      <Taxi x={66} y={58} />
      <Walker x={30} y={92} color={COLORS.flame} />
      <Path d="M36 64 l10 -14" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <Sparkle x={52} y={44} r={6} />
    </G>
  ),
  路: () => (
    <G>
      <Backdrop fill={COLORS.jadeSoft} />
      <Path d="M58 120 L76 10 h8 L102 120 Z" fill="#8E8A96" />
      <Path d="M80 112 v-14 M80 86 v-12 M80 64 v-10 M80 46 v-8 M80 30 v-6" stroke="#fff" strokeWidth={3} />
      <Circle cx={30} cy={70} r={16} fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
      <Path d="M30 86 v14" stroke="#8B5A2B" strokeWidth={4} />
      <Circle cx={130} cy={56} r={14} fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
      <Path d="M130 70 v14" stroke="#8B5A2B" strokeWidth={4} />
    </G>
  ),
  往: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} ground={106} />
      <Place x={14} y={30} size={70}>
        <LiArt />
      </Place>
      <Pointer x={84} y={60} />
      <Arrow x={130} y={64} />
    </G>
  ),
  从: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <MapBackdrop />
      <MapPin x={40} y={34} />
      <Path d="M48 66 q30 20 62 0" stroke={COLORS.red} strokeWidth={3} strokeDasharray="5 5" fill="none" />
      <Path d="M104 58 l8 8 l-10 4" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinejoin="round" />
      <Circle cx={118} cy={56} r={7} fill={COLORS.locked} stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  机场: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} ground={100} />
      <Plane x={70} y={18} scale={0.9} />
      <Rect x={10} y={64} width={110} height={36} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M10 64 q55 -20 110 0" fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      {[20, 44, 68, 92].map((x) => (
        <Rect key={x} x={x} y={74} width={16} height={16} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.4} />
      ))}
      <Path d="M136 100 v-40 M130 60 h12" stroke={INK} strokeWidth={2.4} />
    </G>
  ),
  路上: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Road y={70} h={34} />
      <Taxi x={10} y={52} scale={0.6} />
      <Bus x={70} y={52} scale={0.6} />
      <Place x={118} y={18} size={40}>
        <RinaArt />
      </Place>
    </G>
  ),
};
