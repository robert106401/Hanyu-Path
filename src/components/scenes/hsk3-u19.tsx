import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK3_U19_WORDS } from '../../content/vocab/hsk3-u19';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { Bowl, Cup, INK, Place, Pointer, Sparkle } from '../sceneKit';

/** Backdrop fills the 160×120 picture box with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.skySoft} />;
}

/** Chopsticks draws a pair of wooden chopsticks lying at an angle. */
function Chopsticks(props: { x: number; y: number; rotate?: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0}) scale(${props.scale ?? 1})`}>
      <Path d="M0 0 L90 -6" stroke="#8B5A2B" strokeWidth={5} strokeLinecap="round" />
      <Path d="M0 10 L90 2" stroke="#A86F3C" strokeWidth={5} strokeLinecap="round" />
      <Path d="M0 0 L14 -1 M0 10 L14 9" stroke={COLORS.red} strokeWidth={6} strokeLinecap="round" />
    </G>
  );
}

/** Spoon draws a Chinese soup spoon seen from the side. */
function Spoon(props: { x: number; y: number; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Path d="M-30 0 q0 -16 22 -16 q18 0 22 12 l40 -6 l2 8 l-40 8 q-8 14 -24 14 q-22 0 -22 -20 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M-22 0 q4 -8 14 -8" stroke={COLORS.sky} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </G>
  );
}

/** Plate draws a round plate seen from slightly above, with optional dumplings on it. */
function Plate(props: { x: number; y: number; rx?: number; dumplings?: number }) {
  const rx = props.rx ?? 46;
  const count = props.dumplings ?? 0;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Ellipse cx={0} cy={0} rx={rx} ry={rx * 0.36} fill="#fff" stroke={INK} strokeWidth={2} />
      <Ellipse cx={0} cy={0} rx={rx * 0.72} ry={rx * 0.24} fill="none" stroke={COLORS.sky} strokeWidth={1.6} />
      {Array.from({ length: count }, (_, i) => (
        <Dumpling key={i} x={(i - (count - 1) / 2) * 20} y={-6} />
      ))}
    </G>
  );
}

/** Dumpling draws one crescent-shaped dumpling with pleats. */
function Dumpling(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M-10 4 q0 -14 10 -14 q10 0 10 14 Z" fill="#FFF6E6" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Path d="M-4 -6 l1 4 M0 -9 v4 M4 -6 l-1 4" stroke={INK} strokeWidth={1.2} strokeLinecap="round" />
    </G>
  );
}

/** Moon draws a full moon with soft craters. */
function Moon(props: { x: number; y: number; r: number }) {
  return (
    <G>
      <Circle cx={props.x} cy={props.y} r={props.r + 6} fill={COLORS.gold} opacity={0.25} />
      <Circle cx={props.x} cy={props.y} r={props.r} fill="#FFE9A8" stroke={COLORS.goldEdge} strokeWidth={1.6} />
      <Circle cx={props.x - props.r * 0.3} cy={props.y - props.r * 0.2} r={props.r * 0.18} fill={COLORS.gold} opacity={0.5} />
      <Circle cx={props.x + props.r * 0.35} cy={props.y + props.r * 0.25} r={props.r * 0.12} fill={COLORS.gold} opacity={0.5} />
    </G>
  );
}

/** Lamp draws a hanging round red lantern. */
function Lamp(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 12;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d={`M0 ${-r - 10} v10`} stroke={INK} strokeWidth={1.4} />
      <Ellipse cx={0} cy={0} rx={r} ry={r * 0.85} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Path d={`M0 ${-r * 0.85} q${-r * 0.7} ${r * 0.85} 0 ${r * 1.7} M0 ${-r * 0.85} q${r * 0.7} ${r * 0.85} 0 ${r * 1.7}`} stroke={COLORS.redEdge} strokeWidth={1.2} fill="none" />
      <Rect x={-r * 0.4} y={r * 0.8} width={r * 0.8} height={3} fill={COLORS.goldEdge} />
      <Path d={`M0 ${r * 0.8 + 3} v8`} stroke={COLORS.gold} strokeWidth={2} strokeLinecap="round" />
    </G>
  );
}

/** Bottle draws a glass bottle with a label; beer is amber with foam. */
function Bottle(props: { x: number; y: number; color: string; label?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M-6 0 h12 v14 q12 6 12 20 v40 a4 4 0 0 1 -4 4 h-28 a4 4 0 0 1 -4 -4 v-40 q0 -14 12 -20 Z" fill={props.color} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={-7} y={-4} width={14} height={6} rx={2} fill={COLORS.goldEdge} stroke={INK} strokeWidth={1.4} />
      <Rect x={-14} y={42} width={28} height={20} rx={3} fill="#fff" stroke={INK} strokeWidth={1.4} />
      {props.label && (
        <SvgText x={0} y={57} fontSize={12} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.hanzi}>
          {props.label}
        </SvgText>
      )}
    </G>
  );
}

/** BeerGlass draws a glass mug of beer with a foam head. */
function BeerGlass(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M30 14 h8 a8 8 0 0 1 0 22 h-8" stroke={INK} strokeWidth={3} fill="none" />
      <Rect x={0} y={6} width={32} height={48} rx={4} fill="#F6B73C" stroke={INK} strokeWidth={2} />
      <Path d="M-2 8 q4 -10 10 -6 q4 -8 10 -2 q6 -8 12 0 q6 -2 6 8 Z" fill="#fff" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Path d="M8 20 v26" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.6} />
    </G>
  );
}

/** Compass draws a compass rose and points an arrow at one of its diagonal directions. */
function Compass(props: { angle: number; color: string }) {
  const rad = ((props.angle - 90) * Math.PI) / 180;
  const tipX = 80 + Math.cos(rad) * 40;
  const tipY = 62 + Math.sin(rad) * 40;
  return (
    <G>
      <Circle cx={80} cy={62} r={46} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M80 22 v80 M40 62 h80" stroke={COLORS.lineEdge} strokeWidth={2} />
      <Path d="M52 34 L108 90 M108 34 L52 90" stroke={COLORS.line} strokeWidth={1.6} strokeDasharray="3 4" />
      {[
        ['北', 80, 14],
        ['南', 80, 118],
        ['西', 26, 67],
        ['东', 134, 67],
      ].map(([label, x, y]) => (
        <SvgText key={label as string} x={x as number} y={y as number} fontSize={13} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.hanzi}>
          {label as string}
        </SvgText>
      ))}
      <Path d={`M80 62 L${tipX} ${tipY}`} stroke={props.color} strokeWidth={6} strokeLinecap="round" />
      <Circle cx={tipX} cy={tipY} r={8} fill={props.color} stroke={INK} strokeWidth={1.6} />
      <Circle cx={80} cy={62} r={5} fill={INK} />
    </G>
  );
}

/** Globe draws the earth split into an eastern and a western half, one of them highlighted. */
function HalfGlobe(props: { side: 'east' | 'west' }) {
  const east = props.side === 'east';
  return (
    <G>
      <Circle cx={80} cy={62} r={44} fill={COLORS.skySoft} stroke={INK} strokeWidth={2} />
      <Path d={east ? 'M80 18 a44 44 0 0 1 0 88 Z' : 'M80 18 a44 44 0 0 0 0 88 Z'} fill={COLORS.sky} />
      <Path d="M52 40 q14 -10 22 4 q-4 14 -18 12 Z" fill={east ? COLORS.jadeSoft : COLORS.jade} stroke={INK} strokeWidth={1.4} />
      <Path d="M90 46 q22 -10 30 8 q-6 22 -26 18 q-10 -12 -4 -26 Z" fill={east ? COLORS.jade : COLORS.jadeSoft} stroke={INK} strokeWidth={1.4} />
      <Path d="M80 18 v88" stroke={INK} strokeWidth={2} strokeDasharray="4 4" />
      <Circle cx={80} cy={62} r={44} fill="none" stroke={INK} strokeWidth={2} />
      <Path d={east ? 'M128 62 l14 0 m-6 -6 l6 6 l-6 6' : 'M32 62 l-14 0 m6 -6 l-6 6 l6 6'} stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  );
}

/** HSK3_U19_SCENES draws every word taught in HSK 3 unit 19 (Mid-Autumn & Chinese food). */
export const HSK3_U19_SCENES: Record<keyof typeof HSK3_U19_WORDS, () => ReactNode> = {
  筷子: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Chopsticks x={30} y={56} rotate={-14} scale={1.1} />
      <Sparkle x={132} y={30} r={7} />
    </G>
  ),
  勺子: () => (
    <G>
      <Backdrop />
      <Spoon x={64} y={62} rotate={-10} />
    </G>
  ),
  碗: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Bowl x={48} y={40} />
      <Path d="M30 96 h100" stroke={INK} strokeWidth={2} />
    </G>
  ),
  盘子: () => (
    <G>
      <Backdrop />
      <Plate x={80} y={66} rx={56} />
    </G>
  ),
  盘: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Plate x={80} y={74} rx={56} dumplings={4} />
      <SvgText x={80} y={34} fontSize={20} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.hanzi}>
        一盘
      </SvgText>
    </G>
  ),
  中秋节: () => (
    <G>
      <Backdrop color="#2F3A66" />
      <Moon x={108} y={44} r={26} />
      <Lamp x={34} y={44} r={13} />
      <Lamp x={62} y={30} r={10} />
      <Sparkle x={20} y={90} r={5} color="#fff" />
      <Sparkle x={146} y={92} r={4} color="#fff" />
      <Plate x={80} y={100} rx={36} dumplings={2} />
    </G>
  ),
  节日: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Path d="M10 22 q70 24 140 0" stroke={INK} strokeWidth={1.6} fill="none" />
      <Lamp x={40} y={42} r={12} />
      <Lamp x={80} y={48} r={14} />
      <Lamp x={120} y={42} r={12} />
      <Sparkle x={24} y={86} r={7} />
      <Sparkle x={136} y={88} r={7} color={COLORS.flame} />
      <Rect x={50} y={84} width={60} height={24} rx={6} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Path d="M62 96 h36" stroke={COLORS.gold} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  过节: () => (
    <G>
      <Backdrop color="#2F3A66" />
      <Moon x={128} y={28} r={16} />
      <Place x={4} y={34} size={70}>
        <RinaArt />
      </Place>
      <Place x={86} y={34} size={70}>
        <LiArt />
      </Place>
      <Rect x={40} y={98} width={80} height={10} rx={3} fill="#8B5A2B" stroke={INK} strokeWidth={1.4} />
      <Plate x={80} y={96} rx={22} dumplings={2} />
    </G>
  ),
  酒: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Bottle x={64} y={20} color="#C9E7D6" label="酒" />
      <Path d="M94 72 h24 l-4 22 h-16 Z" fill="#fff" stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <Path d="M98 80 h16" stroke="#C9E7D6" strokeWidth={6} />
    </G>
  ),
  啤酒: () => (
    <G>
      <Backdrop />
      <Bottle x={50} y={24} color="#B5651D" />
      <BeerGlass x={88} y={44} />
    </G>
  ),
  种: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Cup x={18} y={46} drink="tea" scale={0.8} />
      <Cup x={64} y={46} drink="tea" scale={0.8} />
      <Cup x={110} y={46} drink="tea" scale={0.8} />
      <Path d="M22 58 h28" stroke={COLORS.jadeEdge} strokeWidth={6} />
      <Path d="M114 58 h28" stroke="#8B2F1A" strokeWidth={6} />
      <SvgText x={34} y={104} fontSize={14} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>1</SvgText>
      <SvgText x={80} y={104} fontSize={14} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>2</SvgText>
      <SvgText x={126} y={104} fontSize={14} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>3</SvgText>
    </G>
  ),
  东北: () => (
    <G>
      <Backdrop />
      <Compass angle={45} color={COLORS.sky} />
    </G>
  ),
  西北: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Compass angle={315} color={COLORS.flame} />
    </G>
  ),
  东南: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Compass angle={135} color={COLORS.jade} />
    </G>
  ),
  西南: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Compass angle={225} color={COLORS.red} />
    </G>
  ),
  不同: () => (
    <G>
      <Backdrop />
      <Bowl x={14} y={40} rice />
      <Plate x={118} y={72} rx={30} dumplings={2} />
      <Path d="M78 46 l8 16 l-8 16" stroke={INK} strokeWidth={2} fill="none" />
      <Path d="M70 54 l18 20 M88 54 l-18 20" stroke={COLORS.red} strokeWidth={4} strokeLinecap="round" />
    </G>
  ),
  东方: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <HalfGlobe side="east" />
    </G>
  ),
  西方: () => (
    <G>
      <Backdrop />
      <HalfGlobe side="west" />
    </G>
  ),
  文化: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Rect x={24} y={20} width={42} height={80} rx={4} fill="#FFF6E6" stroke={INK} strokeWidth={2} />
      <SvgText x={45} y={56} fontSize={22} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.hanzi}>文</SvgText>
      <SvgText x={45} y={86} fontSize={22} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.hanzi}>化</SvgText>
      <Lamp x={104} y={40} r={14} />
      <Cup x={92} y={74} drink="tea" scale={0.7} />
    </G>
  ),
  历史: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M30 30 h100 v64 h-100 Z" fill="#F3E2C0" stroke={INK} strokeWidth={2} />
      <Rect x={22} y={24} width={10} height={76} rx={5} fill="#8B5A2B" stroke={INK} strokeWidth={1.6} />
      <Rect x={128} y={24} width={10} height={76} rx={5} fill="#8B5A2B" stroke={INK} strokeWidth={1.6} />
      <Path d="M44 80 l18 -24 l14 14 l12 -20 l22 30" stroke={INK} strokeWidth={2} fill="none" strokeLinejoin="round" />
      <Path d="M48 44 h20 M48 52 h14" stroke={INK} strokeWidth={2} strokeLinecap="round" />
      <Circle cx={112} cy={46} r={6} fill={COLORS.red} />
    </G>
  ),
  了解: () => (
    <G>
      <Backdrop />
      <Place x={6} y={36} size={76}>
        <RinaArt />
      </Place>
      <Rect x={88} y={30} width={56} height={44} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M116 30 v44" stroke={INK} strokeWidth={1.6} />
      <Path d="M94 42 h16 M94 50 h16 M94 58 h12 M122 42 h16 M122 50 h16" stroke={INK} strokeWidth={1.6} strokeLinecap="round" />
      <Circle cx={70} cy={28} r={10} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Path d="M66 38 h8" stroke={INK} strokeWidth={2} />
      <Sparkle x={86} y={18} r={6} />
    </G>
  ),
  中: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      {[30, 55, 105, 130].map((x) => (
        <Circle key={x} cx={x} cy={64} r={13} fill="#fff" stroke={INK} strokeWidth={1.6} />
      ))}
      <Circle cx={80} cy={64} r={17} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Path d="M12 40 h136 v48 h-136 Z" fill="none" stroke={COLORS.jadeEdge} strokeWidth={2.4} strokeDasharray="5 5" />
      <Pointer x={70} y={100} />
    </G>
  ),
};
