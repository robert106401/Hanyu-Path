import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK1_U9_WORDS } from '../../content/vocab/hsk1-u9';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { Bubble, Hand, INK, Place, Sparkle } from '../sceneKit';

const RAIN_BG = '#DCE6F0';
const COLD_BG = '#E4F1FB';
const HOT_BG = '#FFE9CF';

/** Sun draws a sun with eight rays centred on cx,cy. */
function Sun(props: { cx: number; cy: number; r?: number }) {
  const r = props.r ?? 14;
  const rays = Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4);
  return (
    <G>
      {rays.map((a) => (
        <Path
          key={a}
          d={`M${props.cx + Math.cos(a) * (r + 5)} ${props.cy + Math.sin(a) * (r + 5)} L${props.cx + Math.cos(a) * (r + 11)} ${props.cy + Math.sin(a) * (r + 11)}`}
          stroke={COLORS.goldEdge}
          strokeWidth={3}
          strokeLinecap="round"
        />
      ))}
      <Circle cx={props.cx} cy={props.cy} r={r} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
    </G>
  );
}

/** Cloud draws a puffy cloud about 64×34 with its top-left at x,y; dark makes it a rain cloud. */
function Cloud(props: { x: number; y: number; scale?: number; dark?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path
        d="M12 34 a12 12 0 0 1 2 -23 a16 16 0 0 1 30 -4 a13 13 0 0 1 18 14 a7 7 0 0 1 -2 13 Z"
        fill={props.dark ? '#AEB9C7' : '#fff'}
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </G>
  );
}

/** Drop draws one raindrop with its tip at x,y. */
function Drop(props: { x: number; y: number }) {
  return (
    <Path
      d={`M${props.x} ${props.y} C${props.x - 4} ${props.y + 6} ${props.x - 5} ${props.y + 9} ${props.x - 5} ${props.y + 11} a5 5 0 0 0 10 0 C${props.x + 5} ${props.y + 9} ${props.x + 4} ${props.y + 6} ${props.x} ${props.y} Z`}
      fill={COLORS.sky}
      stroke={INK}
      strokeWidth={1.4}
    />
  );
}

/** Thermometer draws a thermometer with its bulb at x,y; level 0–1 sets how high the liquid rises. */
function Thermometer(props: { x: number; y: number; level: number; color: string }) {
  const top = props.y - 70;
  const fill = props.y - 8 - props.level * 58;
  return (
    <G>
      <Rect x={props.x - 7} y={top} width={14} height={70} rx={7} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={props.x - 3.5} y={fill} width={7} height={props.y - fill} rx={3.5} fill={props.color} />
      <Circle cx={props.x} cy={props.y + 4} r={11} fill={props.color} stroke={INK} strokeWidth={2} />
      {[0.25, 0.5, 0.75].map((t) => (
        <Path key={t} d={`M${props.x + 7} ${props.y - 8 - t * 58} h5`} stroke={INK} strokeWidth={1.6} />
      ))}
    </G>
  );
}

/** Shirt draws a T-shirt about 60×56 with its top-left at x,y. */
function Shirt(props: { x: number; y: number; color: string; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path
        d="M18 0 L0 10 L8 26 L14 22 V56 H46 V22 L52 26 L60 10 L42 0 Q30 10 18 0 Z"
        fill={props.color}
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Path d="M18 0 Q30 10 42 0" stroke={INK} strokeWidth={2} fill="none" />
    </G>
  );
}

/** Umbrella draws an open umbrella with its canopy centre at x,y. */
function Umbrella(props: { x: number; y: number; tilt?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.tilt ?? 0})`}>
      <Path d="M0 0 V34 q0 6 -6 6 q-5 0 -5 -5" stroke={INK} strokeWidth={2.6} fill="none" strokeLinecap="round" />
      <Path
        d="M-34 0 A34 30 0 0 1 34 0 Q26 -6 17 0 Q8 -6 0 0 Q-8 -6 -17 0 Q-26 -6 -34 0 Z"
        fill={COLORS.red}
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Path d="M0 -30 Q-8 -14 -17 0 M0 -30 Q8 -14 17 0" stroke={COLORS.redEdge} strokeWidth={1.6} fill="none" />
    </G>
  );
}

/** Snowflake draws a six-armed flake centred on x,y, to show cold. */
function Snowflake(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 8;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      {[0, 60, 120].map((a) => (
        <Path
          key={a}
          d={`M0 ${-r} V${r}`}
          stroke={COLORS.sky}
          strokeWidth={2.4}
          strokeLinecap="round"
          transform={`rotate(${a})`}
        />
      ))}
    </G>
  );
}

/** Mark draws a big symbol such as =, > or ! in the scene's own font. */
function Mark(props: { x: number; y: number; label: string; color?: string; size?: number }) {
  return (
    <SvgText
      x={props.x}
      y={props.y}
      fontSize={props.size ?? 34}
      fontWeight="900"
      textAnchor="middle"
      fill={props.color ?? COLORS.red}
      fontFamily={FONT.ui}
    >
      {props.label}
    </SvgText>
  );
}

/** Backdrop fills the 160×120 scene with a rounded tint. */
function Backdrop(props: { color: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color} />;
}

/** HSK1_U9_SCENES draws every word taught in HSK 1 unit 9. */
export const HSK1_U9_SCENES: Record<keyof typeof HSK1_U9_WORDS, () => ReactNode> = {
  天气: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Sun cx={52} cy={44} r={16} />
      <Cloud x={62} y={40} scale={1.2} />
      <Drop x={84} y={90} />
      <Drop x={104} y={96} />
      <Snowflake x={130} y={30} />
      <Path d="M18 96 q10 -8 20 0 t20 0" stroke={COLORS.muted} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </G>
  ),
  热: () => (
    <G>
      <Backdrop color={HOT_BG} />
      <Sun cx={48} cy={50} r={22} />
      <Thermometer x={118} y={92} level={0.95} color={COLORS.red} />
      <Path
        d="M28 96 q4 -6 0 -12 q-4 -6 0 -12 M48 100 q4 -6 0 -12 q-4 -6 0 -12"
        stroke={COLORS.flame}
        strokeWidth={2.6}
        fill="none"
        strokeLinecap="round"
      />
    </G>
  ),
  冷: () => (
    <G>
      <Backdrop color={COLD_BG} />
      <Snowflake x={36} y={30} r={11} />
      <Snowflake x={64} y={64} r={8} />
      <Snowflake x={28} y={88} r={7} />
      <Thermometer x={118} y={92} level={0.12} color={COLORS.sky} />
      <Path
        d="M0 100 q40 -8 80 0 t80 0 v6 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z"
        fill="#fff"
        stroke={INK}
        strokeWidth={2}
      />
    </G>
  ),
  雨: () => (
    <G>
      <Backdrop color={RAIN_BG} />
      <Cloud x={40} y={14} scale={1.3} dark />
      {[52, 74, 96, 118].map((x, i) => (
        <Drop key={x} x={x} y={66 + (i % 2) * 14} />
      ))}
    </G>
  ),
  下雨: () => (
    <G>
      <Backdrop color={RAIN_BG} />
      {[14, 34, 128, 148, 22, 140].map((x, i) => (
        <Drop key={i} x={x} y={14 + (i % 3) * 30} />
      ))}
      <Place x={40} y={44} size={78}>
        <RinaArt />
      </Place>
      <Umbrella x={94} y={36} tilt={-12} />
    </G>
  ),

  风: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path
        d="M14 40 h70 a12 12 0 1 0 -12 -12 M14 62 h96 a14 14 0 1 1 -14 14 M14 84 h50"
        stroke={COLORS.sky}
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
      />
      <Path d="M122 30 q14 -4 18 10 q-14 4 -18 -10 Z" fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
      <Path d="M132 88 q12 2 12 14 q-12 -2 -12 -14 Z" fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  天: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M30 64 A50 50 0 0 1 130 64 Z" fill={COLORS.skySoft} stroke={INK} strokeWidth={2} />
      <Path d="M30 64 A50 50 0 0 0 130 64 Z" fill="#3B3F6B" stroke={INK} strokeWidth={2} />
      <Sun cx={80} cy={38} r={10} />
      <Path d="M86 82 a10 10 0 1 1 -2 18 a8 8 0 1 0 2 -18 Z" fill={COLORS.gold} />
      <Sparkle x={56} y={88} r={4} color="#fff" />
      <Sparkle x={106} y={98} r={3} color="#fff" />
    </G>
  ),
  白天: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Sun cx={80} cy={28} r={14} />
      <Rect x={18} y={56} width={26} height={50} fill="#FFF3D6" stroke={INK} strokeWidth={2} />
      <Rect x={50} y={44} width={30} height={62} fill="#FFE6E1" stroke={INK} strokeWidth={2} />
      <Rect x={86} y={62} width={24} height={44} fill="#DFF7E8" stroke={INK} strokeWidth={2} />
      <Rect x={116} y={50} width={28} height={56} fill="#FFF3D6" stroke={INK} strokeWidth={2} />
      {[24, 34, 56, 68, 92, 122, 132].map((x) => (
        <Rect key={x} x={x} y={70} width={6} height={8} fill={COLORS.sky} />
      ))}
      <Path d="M0 106 h160 v0 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#9BCB8B" />
      <Path d="M0 106 h160" stroke={INK} strokeWidth={2} />
    </G>
  ),
  比: () => (
    <G>
      <Backdrop color={HOT_BG} />
      <Thermometer x={46} y={92} level={0.9} color={COLORS.red} />
      <Thermometer x={114} y={92} level={0.45} color={COLORS.flame} />
      <Mark x={80} y={72} label=">" />
    </G>
  ),

  衣服: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M10 22 h140" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <Shirt x={18} y={30} color={COLORS.sky} scale={0.9} />
      <Shirt x={88} y={30} color="#1FA39A" scale={0.9} />
      <Path d="M45 30 v-8 M115 30 v-8" stroke={INK} strokeWidth={2} />
    </G>
  ),
  白: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Shirt x={40} y={24} color="#fff" scale={1.3} />
      <Sparkle x={130} y={32} color="#fff" />
      <Sparkle x={26} y={86} r={5} color="#fff" />
    </G>
  ),
  新: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Shirt x={34} y={26} color={COLORS.red} scale={1.2} />
      <Path
        d="M102 46 l22 -4 l10 10 l-18 18 l-14 -6 Z"
        fill={COLORS.gold}
        stroke={INK}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <Circle cx={120} cy={50} r={2.4} fill={INK} />
      <Path d="M100 46 q-8 -6 -10 -2" stroke={INK} strokeWidth={1.6} fill="none" />
      <Sparkle x={30} y={22} />
      <Sparkle x={128} y={92} r={5} />
      <Sparkle x={22} y={92} r={4} color={COLORS.jade} />
    </G>
  ),
  穿: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={8} y={22} size={96}>
        <LiArt />
      </Place>
      <Shirt x={104} y={50} color={COLORS.gold} scale={0.75} />
      <Path d="M112 42 Q104 24 86 30" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path d="M92 24 l-7 6 l8 4" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  好看: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.redSoft} />
      <Place x={30} y={18} size={100}>
        <RinaArt />
      </Place>
      <Sparkle x={30} y={30} />
      <Sparkle x={134} y={40} r={5} />
      <Path d="M132 82 c-5 -7 -14 -2 -9 5 l9 8 l9 -8 c5 -7 -4 -12 -9 -5 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  最: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={22} y={78} width={34} height={28} fill={COLORS.locked} stroke={INK} strokeWidth={2} />
      <Rect x={63} y={46} width={34} height={60} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Rect x={104} y={64} width={34} height={42} fill={COLORS.locked} stroke={INK} strokeWidth={2} />
      <Path d="M66 38 l6 -16 l8 10 l8 -10 l6 16 Z" fill={COLORS.gold} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Sparkle x={52} y={26} r={5} />
      <Sparkle x={112} y={30} r={5} />
    </G>
  ),

  一样: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Shirt x={10} y={32} color={COLORS.sky} scale={0.85} />
      <Shirt x={99} y={32} color={COLORS.sky} scale={0.85} />
      <Mark x={80} y={76} label="=" color={COLORS.jade} size={40} />
    </G>
  ),
  非常: () => (
    <G>
      <Backdrop color={HOT_BG} />
      <Path d="M24 96 A56 56 0 0 1 136 96" stroke={COLORS.locked} strokeWidth={16} fill="none" strokeLinecap="round" />
      <Path d="M24 96 A56 56 0 0 1 136 96" stroke={COLORS.red} strokeWidth={16} fill="none" strokeLinecap="round" />
      <Path d="M80 96 L132 86" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <Circle cx={80} cy={96} r={8} fill={INK} />
      <Mark x={146} y={56} label="!" size={30} />
      <Sparkle x={140} y={22} />
      <Sparkle x={20} y={30} r={5} />
    </G>
  ),
  真: () => (
    <G>
      <Circle cx={80} cy={64} r={50} fill={COLORS.goldSoft} />
      <Place x={22} y={20} size={100}>
        <LiArt />
      </Place>
      <Hand x={130} y={78} rotate={-10} color="#F3CFAE" />
      <Bubble x={104} y={8} w={46} label="!!" color={COLORS.red} />
    </G>
  ),
  真的: () => (
    <G>
      <Place x={0} y={36} size={80}>
        <RinaArt />
      </Place>
      <Place x={80} y={36} size={80}>
        <LiArt />
      </Place>
      <Bubble x={18} y={4} w={36} label="?" color={COLORS.sky} />
      <Bubble x={100} y={4} w={40} label="✓" color={COLORS.jade} />
    </G>
  ),
};
