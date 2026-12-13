import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK2_U6_WORDS } from '../../content/vocab/hsk2-u6';
import { COLORS, FONT } from '../../theme';
import { Bubble, Hand, INK, Sparkle } from '../sceneKit';

/** SWATCH is the fill used for each colour word, so pictures and their colour always match. */
const SWATCH = { red: '#E53935', white: '#FFFFFF', black: '#2B2A35', green: '#2DB36B' } as const;

/** Trousers draws a pair of trousers in the given colour. */
function Trousers(props: { x: number; y: number; color: string; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path
        d="M0 0 h48 l4 78 h-20 l-8 -52 l-8 52 h-20 Z"
        fill={props.color}
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Path d="M0 8 h48" stroke={INK} strokeWidth={1.6} />
      <Path d="M24 8 v16" stroke={INK} strokeWidth={1.4} />
    </G>
  );
}

/** Shirt draws a T-shirt in the given colour; used for the colour words. */
function Shirt(props: { x: number; y: number; color: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path
        d="M18 0 q12 10 24 0 l18 8 l-8 18 l-8 -4 v44 h-36 v-44 l-8 4 l-8 -18 Z"
        fill={props.color}
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </G>
  );
}

/** ColourScene shows a colour word: a big paint blob and a T-shirt in that colour. */
function ColourScene(props: { color: string; backdrop: string }) {
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.backdrop} />
      <Path
        d="M44 24 q20 -14 30 6 q18 -6 16 16 q16 14 -2 26 q4 22 -20 18 q-14 16 -28 -2 q-22 4 -18 -20 q-16 -14 4 -26 q-4 -20 18 -18 Z"
        fill={props.color}
        stroke={INK}
        strokeWidth={2}
      />
      <Shirt x={92} y={30} color={props.color} />
    </G>
  );
}

/** Handbag draws a bag with a strap. */
function Handbag(props: { x: number; y: number; color: string; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M14 6 q16 -30 32 0" stroke={INK} strokeWidth={3.4} fill="none" />
      <Path d="M0 8 h60 l-6 44 h-48 Z" fill={props.color} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      <Rect x={24} y={18} width={12} height={8} rx={2} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
    </G>
  );
}

/** HSK2_U6_SCENES draws every word taught in HSK 2 unit 6 (colours & shopping). */
export const HSK2_U6_SCENES: Record<keyof typeof HSK2_U6_WORDS, () => ReactNode> = {
  商场: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Rect x={26} y={20} width={108} height={86} fill="#C9D6E8" stroke={INK} strokeWidth={2} />
      {[34, 54, 74].map((y) => (
        <G key={y}>
          {[36, 60, 84, 108].map((x) => (
            <Rect key={x} x={x} y={y} width={16} height={12} fill="#fff" stroke={INK} strokeWidth={1.2} />
          ))}
        </G>
      ))}
      <Rect x={66} y={88} width={28} height={18} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      <Handbag x={4} y={80} color={COLORS.red} scale={0.5} />
      <Handbag x={128} y={80} color={COLORS.gold} scale={0.5} />
    </G>
  ),
  颜色: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Path
        d="M80 14 C130 14 150 50 136 76 C126 94 104 82 98 96 C92 110 70 108 52 102 C20 92 14 60 30 38 C42 22 60 14 80 14 Z"
        fill="#F3E2C4"
        stroke={INK}
        strokeWidth={2}
      />
      <Circle cx={56} cy={42} r={10} fill={SWATCH.red} stroke={INK} strokeWidth={1.4} />
      <Circle cx={86} cy={34} r={10} fill={SWATCH.green} stroke={INK} strokeWidth={1.4} />
      <Circle cx={114} cy={48} r={10} fill={COLORS.sky} stroke={INK} strokeWidth={1.4} />
      <Circle cx={44} cy={70} r={10} fill={SWATCH.black} stroke={INK} strokeWidth={1.4} />
      <Circle cx={118} cy={74} r={10} fill={SWATCH.white} stroke={INK} strokeWidth={1.4} />
      <Circle cx={80} cy={82} r={8} fill={COLORS.paper} stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  红色: () => <ColourScene color={SWATCH.red} backdrop={COLORS.redSoft} />,
  白色: () => <ColourScene color={SWATCH.white} backdrop="#C9D6E8" />,
  黑色: () => <ColourScene color={SWATCH.black} backdrop={COLORS.locked} />,
  绿色: () => <ColourScene color={SWATCH.green} backdrop={COLORS.jadeSoft} />,
  裤子: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Trousers x={54} y={18} color="#3E6FB0" scale={1.05} />
    </G>
  ),
  条: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Trousers x={24} y={34} color={SWATCH.green} scale={0.95} />
      <Bubble x={86} y={22} w={64} label="一条" hanzi color={COLORS.red} />
      <Path d="M100 70 h40 M100 82 h30" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    </G>
  ),
  最: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Rect x={28} y={72} width={28} height={36} rx={3} fill={COLORS.locked} stroke={INK} strokeWidth={1.8} />
      <Rect x={66} y={54} width={28} height={54} rx={3} fill={COLORS.locked} stroke={INK} strokeWidth={1.8} />
      <Rect x={104} y={30} width={28} height={78} rx={3} fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      <Path d="M106 22 l6 -12 l6 8 l6 -8 l6 12 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Sparkle x={146} y={24} r={6} />
    </G>
  ),
  不错: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Trousers x={20} y={22} color="#3E6FB0" scale={0.95} />
      <Path
        d="M98 64 h10 v34 h-10 Z M110 98 v-34 l12 -24 q8 0 6 12 l-2 10 h16 q6 0 5 7 l-5 22 q-2 7 -9 7 Z"
        fill="#F1C9A5"
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Sparkle x={140} y={26} r={7} />
    </G>
  ),
  还是: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Trousers x={14} y={22} color={SWATCH.red} scale={0.9} />
      <Trousers x={100} y={22} color={SWATCH.green} scale={0.9} />
      <Circle cx={80} cy={58} r={16} fill="#fff" stroke={INK} strokeWidth={2} />
      <SvgText x={80} y={66} fontSize={22} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        ?
      </SvgText>
    </G>
  ),
  包: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.redSoft} />
      <Handbag x={40} y={40} color={SWATCH.black} scale={1.3} />
    </G>
  ),
  万: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Rect x={20} y={30} width={120} height={60} rx={6} fill="#C7A0E0" stroke={INK} strokeWidth={2} />
      <Circle cx={50} cy={60} r={16} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <SvgText x={50} y={66} fontSize={16} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.hanzi}>
        万
      </SvgText>
      <SvgText x={104} y={66} fontSize={18} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        10.000
      </SvgText>
    </G>
  ),
  送: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <G transform="translate(52 40)">
        <Rect x={0} y={10} width={50} height={40} rx={3} fill={COLORS.red} stroke={INK} strokeWidth={2} />
        <Rect x={-4} y={2} width={58} height={12} rx={2} fill={COLORS.red} stroke={INK} strokeWidth={2} />
        <Path d="M25 2 v48" stroke={COLORS.gold} strokeWidth={6} />
        <Path d="M25 2 q-14 -16 -18 -4 q4 6 18 4 q14 -16 18 -4 q-4 6 -18 4" fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
      </G>
      <Hand x={40} y={92} rotate={-70} color="#E9B48C" />
      <Hand x={122} y={92} rotate={70} color="#E2AA80" />
      <Path d="M30 30 q-10 10 0 20 M130 30 q10 10 0 20" stroke={COLORS.gold} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
};
