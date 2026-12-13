import type { ReactNode } from 'react';
import { Circle, G, Path, Rect } from 'react-native-svg';
import type { HSK4_U33_WORDS } from '../../content/vocab/hsk4-u33';
import { COLORS } from '../../theme';
import { LiArt, RinaArt, WangArt } from '../characters';
import { Hand, INK, Place, Sparkle } from '../sceneKit';
import { Arrow, Backdrop, Cloud, Drop, Label, Mark, Mood, MoodFace, Paper } from './hsk4-work-kit';

/** Weight draws a heavy block with a label, the kind that presses down on someone. */
function Weight(props: { x: number; y: number; w: number; label: string }) {
  return (
    <G>
      <Rect x={props.x} y={props.y} width={props.w} height={26} rx={4} fill="#5B5866" stroke={INK} strokeWidth={2} />
      <Label x={props.x + props.w / 2} y={props.y + 18} text={props.label} color="#fff" hanzi />
    </G>
  );
}

/** HSK4_U33_SCENES draws every word taught in HSK 4 unit 33 (pressure and setbacks). */
export const HSK4_U33_SCENES: Record<keyof typeof HSK4_U33_WORDS, () => ReactNode> = {
  压力: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Weight x={44} y={8} w={72} label="工作" />
      <Arrow x1={36} y1={14} x2={36} y2={40} />
      <Arrow x1={124} y1={14} x2={124} y2={40} />
      <Place x={45} y={46} size={70}>
        <RinaArt />
      </Place>
      <Drop x={112} y={58} />
      <Drop x={46} y={62} />
    </G>
  ),
  压: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={40} y={86} width={80} height={14} rx={3} fill="#C9D6E8" stroke={INK} strokeWidth={1.6} />
      <Paper x={50} y={70} w={60} h={16} />
      <Paper x={50} y={56} w={60} h={16} />
      <Hand x={80} y={40} rotate={180} />
      <Arrow x1={80} y1={6} x2={80} y2={22} />
      <Path d="M30 64 l8 4 M130 64 l-8 4" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    </G>
  ),
  受不了: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Paper x={8} y={58} w={34} h={14} />
      <Paper x={10} y={44} w={34} h={14} tilt={-6} />
      <Paper x={8} y={30} w={34} h={14} tilt={5} />
      <Paper x={12} y={16} w={34} h={14} tilt={-4} />
      <Place x={48} y={30} size={80}>
        <RinaArt />
      </Place>
      <Path d="M70 26 q6 -10 12 0 q6 10 12 0 q6 -10 12 0" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Circle cx={140} cy={30} r={14} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Path d="M140 30 V20 M140 30 h-8" stroke={INK} strokeWidth={2.2} strokeLinecap="round" />
      <Label x={140} y={58} text="22:00" size={11} />
    </G>
  ),
  气: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <MoodFace x={80} y={70} r={34} mood={Mood.Angry} />
      <Path
        d="M48 30 q-8 -8 0 -16 q8 -8 0 -16"
        stroke="#B9B4C2"
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
        transform="translate(0 16)"
      />
      <Path
        d="M112 30 q8 -8 0 -16 q-8 -8 0 -16"
        stroke="#B9B4C2"
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
        transform="translate(0 16)"
      />
    </G>
  ),
  不得不: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M10 80 H150" stroke="#B9B4C2" strokeWidth={22} />
      <Path d="M80 80 V14" stroke="#B9B4C2" strokeWidth={22} />
      <Rect x={118} y={62} width={10} height={36} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Path d="M114 68 h18 M114 80 h18 M114 92 h18" stroke="#fff" strokeWidth={3} />
      <Mark x={140} y={50} ok={false} />
      <Arrow x1={20} y1={80} x2={72} y2={80} color={COLORS.jade} />
      <Arrow x1={80} y1={74} x2={80} y2={24} color={COLORS.jade} />
    </G>
  ),
  困难: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M8 110 L74 14 L150 110 Z" fill="#9C8F80" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M60 34 L74 14 L88 34 L80 30 L74 36 L68 30 Z" fill="#fff" />
      <Place x={36} y={56} size={40}>
        <RinaArt />
      </Place>
      <Drop x={34} y={58} s={0.8} />
      <Path d="M26 100 l8 -8 M100 90 l8 6" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    </G>
  ),
  复杂: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path
        d="M14 60 C30 10 60 110 80 60 S120 10 100 50 S40 100 60 40 S140 100 146 60"
        stroke={COLORS.red}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
      />
      <Path d="M20 30 C60 90 90 0 130 90 S30 80 70 20" stroke={COLORS.sky} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Label x={146} y={30} text="?" size={22} color={INK} />
    </G>
  ),
  面对: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={98} y={14} width={54} height={96} rx={6} fill="#5B5866" stroke={INK} strokeWidth={2} />
      <Label x={125} y={68} text="?" size={36} color="#fff" />
      <Place x={8} y={40} size={76}>
        <RinaArt />
      </Place>
      <Arrow x1={76} y1={62} x2={94} y2={62} color={COLORS.jade} />
    </G>
  ),
  放弃: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Path d="M70 110 V16" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Path d="M70 18 q20 -8 40 0 t40 0 v34 q-20 -8 -40 0 t-40 0 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Place x={4} y={44} size={66}>
        <RinaArt />
      </Place>
      <Paper x={28} y={92} w={30} h={20} tilt={20} />
    </G>
  ),
  即使: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Cloud x={50} y={22} dark />
      <Drop x={34} y={40} s={0.8} />
      <Drop x={52} y={48} s={0.8} />
      <Drop x={70} y={40} s={0.8} />
      <Path d="M22 60 q24 -20 48 0 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      <Path d="M46 60 v14" stroke={INK} strokeWidth={2} />
      <Place x={22} y={58} size={50}>
        <RinaArt />
      </Place>
      <Arrow x1={80} y1={92} x2={112} y2={92} color={COLORS.jade} />
      <Rect x={118} y={58} width={34} height={48} rx={3} fill="#C9D6E8" stroke={INK} strokeWidth={1.8} />
      <Path d="M114 60 l21 -16 l21 16 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
    </G>
  ),
  失败: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Rect
        x={14}
        y={92}
        width={22}
        height={18}
        fill={COLORS.sky}
        stroke={INK}
        strokeWidth={1.6}
        transform="rotate(-12 25 101)"
      />
      <Rect
        x={40}
        y={94}
        width={22}
        height={18}
        fill={COLORS.gold}
        stroke={INK}
        strokeWidth={1.6}
        transform="rotate(18 51 103)"
      />
      <Rect x={24} y={74} width={22} height={18} fill={COLORS.jade} stroke={INK} strokeWidth={1.6} transform="rotate(30 35 83)" />
      <Rect x={60} y={86} width={22} height={18} fill={COLORS.red} stroke={INK} strokeWidth={1.6} transform="rotate(-25 71 95)" />
      <MoodFace x={118} y={56} r={26} mood={Mood.Sad} />
      <Mark x={50} y={34} ok={false} r={16} />
    </G>
  ),
  失去: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M112 36 q-10 30 -40 50" stroke={INK} strokeWidth={1.4} fill="none" strokeDasharray="4 4" />
      <Path
        d="M112 8 c-14 0 -16 16 -12 24 c3 6 12 10 12 10 c0 0 9 -4 12 -10 c4 -8 2 -24 -12 -24 Z"
        fill={COLORS.red}
        stroke={INK}
        strokeWidth={1.8}
      />
      <Place x={14} y={46} size={70}>
        <RinaArt />
      </Place>
      <Hand x={74} y={84} rotate={-20} />
      <Arrow x1={130} y1={40} x2={146} y2={14} color={COLORS.muted} width={3} />
    </G>
  ),
  积极: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={40} y={36} size={80}>
        <RinaArt />
      </Place>
      <Hand x={116} y={30} rotate={10} />
      <Path d="M112 42 L106 70" stroke="#F7A23B" strokeWidth={8} strokeLinecap="round" />
      <Sparkle x={30} y={30} r={8} />
      <Sparkle x={140} y={70} r={7} />
      <Arrow x1={20} y1={100} x2={20} y2={60} color={COLORS.jade} />
    </G>
  ),
  不断: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Rect
          key={i}
          x={12 + i * 28}
          y={92 - i * 16}
          width={28}
          height={16 + i * 16}
          fill={i % 2 ? '#BFE8CF' : '#9FDBB7'}
          stroke={INK}
          strokeWidth={1.4}
        />
      ))}
      <Place x={104} y={8} size={44}>
        <RinaArt />
      </Place>
      <Path
        d="M20 84 q14 -18 28 -16 q14 -16 28 -16 q14 -16 28 -16"
        stroke={COLORS.jade}
        strokeWidth={3}
        fill="none"
        strokeDasharray="5 5"
      />
    </G>
  ),
  千万: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M80 12 L134 104 H26 Z" fill={COLORS.gold} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <Path d="M80 44 V76" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <Circle cx={80} cy={90} r={5} fill={INK} />
    </G>
  ),
  到底: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Place x={10} y={40} size={78}>
        <LiArt />
      </Place>
      <Hand x={18} y={92} rotate={-60} />
      <Hand x={80} y={92} rotate={60} />
      <Label x={120} y={70} text="?!" size={52} color={COLORS.red} />
    </G>
  ),
  究竟: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Label x={70} y={84} text="?" size={70} color={COLORS.sky} />
      <Circle cx={74} cy={56} r={30} fill="#fff" fillOpacity={0.35} stroke={INK} strokeWidth={4} />
      <Path d="M96 78 L130 108" stroke={INK} strokeWidth={9} strokeLinecap="round" />
    </G>
  ),
  无论: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Circle cx={30} cy={30} r={12} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Cloud x={84} y={30} s={0.8} dark />
      <Drop x={78} y={40} s={0.7} />
      <Drop x={90} y={42} s={0.7} />
      <Path d="M134 22 v18 M126 26 l16 10 M142 26 l-16 10" stroke={COLORS.sky} strokeWidth={3} strokeLinecap="round" />
      {[0, 1, 2].map((i) => (
        <G key={i}>
          <Place x={12 + i * 50} y={56} size={40}>
            <RinaArt />
          </Place>
          <Mark x={44 + i * 50} y={102} ok r={9} />
        </G>
      ))}
    </G>
  ),
  不论: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={2} y={8} size={44}>
        <LiArt />
      </Place>
      <Place x={2} y={64} size={44}>
        <WangArt />
      </Place>
      <Label x={58} y={34} text="?" size={22} />
      <Label x={58} y={92} text="?" size={22} />
      <Place x={96} y={30} size={62}>
        <RinaArt />
      </Place>
      <Path d="M70 30 l20 18 M70 88 l20 -18" stroke={INK} strokeWidth={2} strokeDasharray="4 3" />
      <Mark x={140} y={24} ok r={10} />
    </G>
  ),
};
