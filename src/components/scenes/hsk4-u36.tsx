import type { ReactNode } from 'react';
import { Circle, G, Path, Rect } from 'react-native-svg';
import type { HSK4_U36_WORDS } from '../../content/vocab/hsk4-u36';
import { COLORS } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { Hand, INK, Place, Sparkle } from '../sceneKit';
import { Arrow, Backdrop, Coin, Label, Mark, Office } from './hsk4-work-kit';

/** Scales draws the balance scales that stand for law. */
function Scales(props: { x: number; y: number; s?: number }) {
  const s = props.s ?? 1;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${s})`}>
      <Path d="M0 0 V56 M-16 58 h32" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Path d="M-30 8 H30" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Path d="M-30 8 l-10 22 M-30 8 l10 22 M30 8 l-10 22 M30 8 l10 22" stroke={INK} strokeWidth={1.4} />
      <Path d="M-42 30 q12 10 24 0 Z M18 30 q12 10 24 0 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Circle cx={0} cy={0} r={4} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
    </G>
  );
}

/** Briefcase draws a work bag. */
function Briefcase(props: { x: number; y: number; s?: number; color?: string }) {
  const s = props.s ?? 1;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${s})`}>
      <Path d="M-8 -4 v-6 h16 v6" stroke={INK} strokeWidth={2.4} fill="none" />
      <Rect x={-20} y={-4} width={40} height={28} rx={4} fill={props.color ?? '#8A5A3B'} stroke={INK} strokeWidth={2} />
      <Path d="M-20 8 h40" stroke={INK} strokeWidth={1.4} />
      <Rect x={-4} y={5} width={8} height={6} rx={1} fill={COLORS.gold} stroke={INK} strokeWidth={1} />
    </G>
  );
}

/** BarChart draws rising bars; arrow adds a trend arrow on top. */
function BarChart(props: { x: number; y: number; bars: readonly number[]; arrow?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M0 0 V-80 M0 0 H110" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      {props.bars.map((h, i) => (
        <Rect
          key={i}
          x={10 + i * 24}
          y={-h}
          width={16}
          height={h}
          fill={[COLORS.sky, COLORS.jade, COLORS.gold, COLORS.red][i % 4]}
          stroke={INK}
          strokeWidth={1.4}
        />
      ))}
      {props.arrow && <Arrow x1={14} y1={-30} x2={104} y2={-84} color={COLORS.red} />}
    </G>
  );
}

/** HSK4_U36_SCENES draws every word taught in HSK 4 unit 36 (choosing a career). */
export const HSK4_U36_SCENES: Record<keyof typeof HSK4_U36_WORDS, () => ReactNode> = {
  职业: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Circle cx={34} cy={60} r={26} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Briefcase x={34} y={56} s={0.8} />
      <Circle cx={80} cy={60} r={26} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Scales x={80} y={42} s={0.5} />
      <Circle cx={126} cy={60} r={26} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Path d="M112 50 h28 v22 h-28 Z M126 50 v22" fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      <Label x={126} y={100} text="?" size={18} />
      <Label x={80} y={110} text="?" size={18} />
      <Label x={34} y={100} text="?" size={18} />
    </G>
  ),
  律师: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={4} y={34} size={80}>
        <LiArt />
      </Place>
      <Briefcase x={74} y={96} s={0.7} />
      <Scales x={124} y={30} s={0.7} />
    </G>
  ),
  法律: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Scales x={56} y={22} s={1} />
      <Rect x={104} y={58} width={42} height={48} rx={3} fill="#7A2A20" stroke={INK} strokeWidth={2} />
      <Path d="M110 58 v48" stroke={COLORS.gold} strokeWidth={2} />
      <Label x={128} y={90} text="§" size={22} color={COLORS.gold} />
    </G>
  ),
  尤其: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      {[0, 1, 2, 3].map((i) => (
        <Circle key={i} cx={26 + i * 36} cy={70} r={13} fill={i === 2 ? COLORS.red : '#C9C4D0'} stroke={INK} strokeWidth={1.8} />
      ))}
      <Circle cx={98} cy={70} r={22} fill="none" stroke={COLORS.gold} strokeWidth={4} />
      <Arrow x1={98} y1={14} x2={98} y2={40} color={COLORS.gold} />
      <Sparkle x={126} y={40} r={7} />
    </G>
  ),
  能力: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Place x={4} y={36} size={76}>
        <RinaArt />
      </Place>
      {[0, 1, 2, 3, 4].map((i) => (
        <Rect
          key={i}
          x={86 + i * 13}
          y={84 - i * 12}
          width={10}
          height={20 + i * 12}
          rx={2}
          fill={i < 4 ? COLORS.jade : '#fff'}
          stroke={INK}
          strokeWidth={1.4}
        />
      ))}
      <Sparkle x={148} y={30} r={7} />
    </G>
  ),
  适合: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Path d="M20 30 h40 v14 a8 8 0 1 0 0 16 v14 h-40 Z" fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Path d="M68 30 h40 v44 h-40 v-14 a8 8 0 1 1 0 -16 Z" fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Arrow x1={130} y1={52} x2={112} y2={52} color={COLORS.jade} />
      <Mark x={120} y={96} ok r={14} />
    </G>
  ),
  特点: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      {[
        [26, 40],
        [56, 86],
        [120, 92],
        [134, 36],
        [30, 96],
      ].map(([x, y]) => (
        <Circle key={`${x}-${y}`} cx={x} cy={y} r={10} fill="#C9C4D0" stroke={INK} strokeWidth={1.6} />
      ))}
      <Path
        d="M80 38 l6 13 l14 2 l-10 10 l2 14 l-12 -7 l-12 7 l2 -14 l-10 -10 l14 -2 Z"
        fill={COLORS.red}
        stroke={INK}
        strokeWidth={1.6}
      />
      <Circle cx={80} cy={58} r={28} fill="none" stroke={INK} strokeWidth={3} />
      <Path d="M100 78 L116 96" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    </G>
  ),
  区别: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Place x={4} y={30} size={62}>
        <RinaArt />
      </Place>
      <Place x={94} y={30} size={62}>
        <LiArt />
      </Place>
      <Label x={80} y={74} text="≠" size={34} color={COLORS.red} />
      <Path d="M20 104 h40 M100 104 h40" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    </G>
  ),
  生意: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path
        d="M40 70 q10 -10 26 -4 l14 6 l14 -6 q16 -6 26 4 l-20 18 q-6 4 -12 2 l-8 -4 l-8 4 q-6 2 -12 -2 Z"
        fill="#E9B48C"
        stroke={INK}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <Path d="M22 62 l18 8 v14 l-18 -4 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      <Path d="M138 62 l-18 8 v14 l18 -4 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Coin x={60} y={30} r={10} />
      <Coin x={84} y={22} r={10} />
      <Coin x={108} y={32} r={10} />
    </G>
  ),
  赚: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={50} y={60} width={70} height={46} rx={8} fill="#8A5A3B" stroke={INK} strokeWidth={2} />
      <Rect x={98} y={74} width={24} height={18} rx={4} fill="#A87150" stroke={INK} strokeWidth={1.6} />
      <Coin x={42} y={24} r={10} />
      <Coin x={72} y={16} r={10} />
      <Coin x={100} y={26} r={10} />
      <Arrow x1={72} y1={32} x2={80} y2={56} color={COLORS.jade} />
      <Label x={30} y={88} text="+" size={30} color={COLORS.jade} />
    </G>
  ),
  经济: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <BarChart x={22} y={104} bars={[30, 46, 40, 62]} />
      <Office x={120} y={30} s={0.6} />
      <Coin x={132} y={86} r={12} />
    </G>
  ),
  亚洲: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path
        d="M20 40 q20 -24 60 -20 q40 -8 64 14 q4 20 -14 28 q-10 14 -30 8 q-14 10 -22 -4 q-20 6 -30 -6 q-18 0 -28 -20 Z"
        fill={COLORS.jade}
        stroke={INK}
        strokeWidth={1.8}
      />
      <Path
        d="M70 94 q12 -6 24 0 q-12 6 -24 0 Z M100 96 q10 -5 20 2 q-10 5 -20 -2 Z M96 82 q8 -4 12 2 q-6 4 -12 -2 Z"
        fill={COLORS.jade}
        stroke={INK}
        strokeWidth={1.4}
      />
      <Circle cx={100} cy={40} r={4} fill={COLORS.red} stroke={INK} strokeWidth={1.2} />
      <Circle cx={84} cy={96} r={4} fill={COLORS.red} stroke={INK} strokeWidth={1.2} />
    </G>
  ),
  增长: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <BarChart x={24} y={106} bars={[20, 36, 54, 74]} arrow />
    </G>
  ),
  法: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={36} y={86} width={88} height={14} rx={3} fill="#8A5A3B" stroke={INK} strokeWidth={1.8} />
      <G transform="rotate(-30 80 50)">
        <Rect x={56} y={36} width={48} height={22} rx={5} fill="#A87150" stroke={INK} strokeWidth={2} />
        <Rect x={76} y={58} width={8} height={40} rx={3} fill="#A87150" stroke={INK} strokeWidth={1.8} />
      </G>
      <Path d="M30 70 l-8 -4 M28 80 h-10 M134 70 l8 -4 M136 80 h10" stroke={INK} strokeWidth={2} strokeLinecap="round" />
      <Hand x={110} y={96} rotate={-90} />
    </G>
  ),
};
