import type { ReactNode } from 'react';
import { Circle, G, Path, Rect } from 'react-native-svg';
import type { HSK4_U35_WORDS } from '../../content/vocab/hsk4-u35';
import { COLORS } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { Hand, INK, Place, Sparkle } from '../sceneKit';
import { Arrow, Backdrop, Coin, Label, Mark, Mood, MoodFace, Office } from './hsk4-work-kit';

/** Target draws a three-ring archery target with an optional arrow in the centre. */
function Target(props: { x: number; y: number; r: number; hit?: boolean }) {
  return (
    <G>
      <Circle cx={props.x} cy={props.y} r={props.r} fill="#fff" stroke={INK} strokeWidth={2} />
      <Circle cx={props.x} cy={props.y} r={props.r * 0.66} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Circle cx={props.x} cy={props.y} r={props.r * 0.33} fill="#fff" stroke={INK} strokeWidth={1.6} />
      {props.hit && (
        <G>
          <Path d={`M${props.x} ${props.y} l-40 -22`} stroke={INK} strokeWidth={3} strokeLinecap="round" />
          <Path
            d={`M${props.x - 40} ${props.y - 22} l-8 -2 l4 -6 Z M${props.x - 40} ${props.y - 22} l-2 8 l-6 -4 Z`}
            fill={COLORS.gold}
            stroke={INK}
            strokeWidth={1.2}
          />
        </G>
      )}
    </G>
  );
}

/** ThoughtCloud draws a thought bubble with its trailing dots starting at (fromX, fromY). */
function ThoughtCloud(props: { x: number; y: number; w: number; h: number; fromX: number; fromY: number }) {
  return (
    <G>
      <Circle cx={props.fromX} cy={props.fromY} r={3} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Circle cx={props.fromX + 8} cy={props.fromY - 10} r={5} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Rect
        x={props.x}
        y={props.y}
        width={props.w}
        height={props.h}
        rx={props.h / 2}
        fill="#fff"
        stroke={INK}
        strokeWidth={1.8}
      />
    </G>
  );
}

/** Dumbbell draws a gym dumbbell. */
function Dumbbell(props: { x: number; y: number; s?: number }) {
  const s = props.s ?? 1;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${s})`}>
      <Rect x={-20} y={-3} width={40} height={6} rx={3} fill="#B9B4C2" stroke={INK} strokeWidth={1.4} />
      <Rect x={-28} y={-12} width={10} height={24} rx={3} fill="#5B5866" stroke={INK} strokeWidth={1.6} />
      <Rect x={18} y={-12} width={10} height={24} rx={3} fill="#5B5866" stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** HSK4_U35_SCENES draws every word taught in HSK 4 unit 35 (success and dreams). */
export const HSK4_U35_SCENES: Record<keyof typeof HSK4_U35_WORDS, () => ReactNode> = {
  梦想: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Place x={4} y={46} size={70}>
        <RinaArt />
      </Place>
      <ThoughtCloud x={70} y={8} w={84} h={62} fromX={64} fromY={52} />
      <Office x={90} y={16} s={0.72} />
      <Sparkle x={134} y={22} r={6} />
      <Sparkle x={82} y={56} r={4} />
    </G>
  ),
  理想: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path
        d="M20 108 L60 60 L90 84 L140 30"
        stroke={COLORS.jade}
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M140 30 V6 l14 6 l-14 6" fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Sparkle x={140} y={36} r={9} />
      <Place x={12} y={60} size={46}>
        <RinaArt />
      </Place>
    </G>
  ),
  目标: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Target x={104} y={62} r={42} hit />
    </G>
  ),
  将来: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M8 96 H152" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Circle cx={40} cy={96} r={5} fill={INK} />
      <Label x={40} y={114} text="2026" size={11} />
      <Arrow x1={50} y1={80} x2={110} y2={80} color={COLORS.sky} />
      <Place x={14} y={42} size={44}>
        <RinaArt />
      </Place>
      <Office x={118} y={30} s={0.8} />
      <Sparkle x={150} y={26} r={6} />
    </G>
  ),
  今后: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Path d="M8 100 H152" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Path d="M44 88 V112" stroke={COLORS.red} strokeWidth={4} strokeLinecap="round" />
      <Place x={22} y={36} size={46}>
        <RinaArt />
      </Place>
      {[0, 1, 2].map((i) => (
        <Path
          key={i}
          d={`M${74 + i * 26} 70 l12 10 l-12 10`}
          stroke={COLORS.jade}
          strokeWidth={5}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </G>
  ),
  达到: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M8 110 L84 30 L152 110 Z" fill="#9C8F80" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M84 30 V4 l18 7 l-18 7" fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Place x={60} y={4} size={44}>
        <RinaArt />
      </Place>
      <Sparkle x={124} y={28} r={8} />
      <Sparkle x={34} y={36} r={6} />
    </G>
  ),
  目的: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Place x={4} y={44} size={66}>
        <RinaArt />
      </Place>
      <Path
        d="M64 92 q30 -10 50 -46"
        stroke={COLORS.sky}
        strokeWidth={4}
        fill="none"
        strokeDasharray="6 6"
        strokeLinecap="round"
      />
      <Path
        d="M132 20 a14 14 0 0 1 14 14 c0 12 -14 26 -14 26 s-14 -14 -14 -26 a14 14 0 0 1 14 -14 Z"
        fill={COLORS.red}
        stroke={INK}
        strokeWidth={1.8}
      />
      <Circle cx={132} cy={34} r={5} fill="#fff" />
      <Label x={132} y={86} text="?" size={22} color={INK} />
    </G>
  ),
  最终: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Path d="M8 100 q30 -40 50 -10 t50 -20 t40 -30" stroke={INK} strokeWidth={3} fill="none" strokeDasharray="5 5" />
      <Rect x={130} y={14} width={6} height={60} fill={INK} />
      {[0, 1, 2].map((r) =>
        [0, 1].map((c) => (
          <Rect key={`${r}-${c}`} x={136 + c * 9} y={14 + r * 9} width={9} height={9} fill={(r + c) % 2 ? '#fff' : INK} />
        )),
      )}
      <Mark x={110} y={86} ok r={16} />
    </G>
  ),
  眼前: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={8} y={30} size={84}>
        <LiArt />
      </Place>
      <Rect x={96} y={42} width={50} height={36} rx={6} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Path d="M121 42 V78 M96 56 h50" stroke={COLORS.red} strokeWidth={4} />
      <Sparkle x={90} y={36} r={6} />
      <Sparkle x={150} y={86} r={6} />
    </G>
  ),
  加强: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={34} y={30} size={88}>
        <RinaArt />
      </Place>
      <Dumbbell x={32} y={30} s={0.9} />
      <Dumbbell x={128} y={30} s={0.9} />
      <Label x={80} y={22} text="+" size={28} color={COLORS.jade} />
    </G>
  ),
  减轻: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Place x={8} y={40} size={72}>
        <RinaArt />
      </Place>
      <Rect x={18} y={20} width={50} height={22} rx={4} fill="#5B5866" stroke={INK} strokeWidth={1.8} />
      <Arrow x1={78} y1={32} x2={104} y2={32} color={COLORS.jade} />
      <Place x={96} y={40} size={64}>
        <LiArt />
      </Place>
      <Rect x={110} y={24} width={26} height={14} rx={3} fill="#5B5866" stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  降低: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Rect x={20} y={30} width={50} height={32} rx={4} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Label x={45} y={52} text="¥99" size={15} color={COLORS.muted} />
      <Path d="M24 46 h42" stroke={COLORS.red} strokeWidth={3} />
      <Arrow x1={82} y1={36} x2={100} y2={70} color={COLORS.jade} />
      <Rect x={98} y={66} width={50} height={32} rx={4} fill={COLORS.gold} stroke={INK} strokeWidth={1.8} />
      <Label x={123} y={88} text="¥59" size={16} />
    </G>
  ),
  减: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Label x={80} y={72} text="10 − 3 = 7" size={30} />
      {[0, 1, 2].map((i) => (
        <Coin key={i} x={46 + i * 34} y={98} r={9} />
      ))}
    </G>
  ),
  值得: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M30 30 h46 v62 h-46 Z" fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Path d="M76 30 h46 v62 h-46 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M84 44 h30 M84 54 h30 M84 64 h22" stroke={COLORS.lineEdge} strokeWidth={3} strokeLinecap="round" />
      <Mark x={128} y={28} ok r={14} />
      <Sparkle x={24} y={100} r={7} />
      <Sparkle x={138} y={100} r={7} />
    </G>
  ),
  值: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={20} y={20} width={44} height={78} rx={8} fill="#3B3946" stroke={INK} strokeWidth={2} />
      <Rect x={26} y={30} width={32} height={56} rx={3} fill={COLORS.sky} />
      <Label x={84} y={66} text="=" size={30} />
      <Coin x={118} y={46} r={14} />
      <Coin x={130} y={74} r={14} />
      <Coin x={106} y={84} r={14} />
    </G>
  ),
  人生: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Path d="M8 100 Q40 60 80 80 T152 40" stroke="#C9B79C" strokeWidth={14} fill="none" strokeLinecap="round" />
      <Circle cx={26} cy={86} r={6} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
      <Circle cx={60} cy={72} r={8} fill={COLORS.sky} stroke={INK} strokeWidth={1.4} />
      <Circle cx={100} cy={76} r={10} fill={COLORS.jade} stroke={INK} strokeWidth={1.4} />
      <Circle cx={140} cy={46} r={12} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Sparkle x={140} y={20} r={7} />
    </G>
  ),
  骄傲: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <MoodFace x={60} y={62} r={36} mood={Mood.Proud} />
      <Hand x={110} y={60} rotate={-10} />
      <Path
        d="M118 36 l4 -12 l4 12 l12 0 l-10 7 l4 12 l-10 -7 l-10 7 l4 -12 l-10 -7 Z"
        fill={COLORS.gold}
        stroke={INK}
        strokeWidth={1.4}
        transform="translate(8 -4)"
      />
      <Sparkle x={20} y={20} r={7} />
    </G>
  ),
};
