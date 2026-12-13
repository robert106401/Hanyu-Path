import type { ReactNode } from 'react';
import { Circle, G, Path, Rect } from 'react-native-svg';
import type { HSK4_U39_WORDS } from '../../content/vocab/hsk4-u39';
import { COLORS } from '../../theme';
import { Hand, INK, Sparkle } from '../sceneKit';
import { Arrow, Backdrop, Label, Person, Snowflake, Star, Tick } from './hsk4-kit';

/** Heart draws a red heart centred on x,y. */
function Heart(props: { x: number; y: number; s?: number; color?: string }) {
  return (
    <Path
      d="M0 -4 c-4 -8 -14 -4 -10 4 l10 9 l10 -9 c4 -8 -6 -12 -10 -4 Z"
      transform={`translate(${props.x} ${props.y}) scale(${props.s ?? 1})`}
      fill={props.color ?? COLORS.red}
      stroke={INK}
      strokeWidth={1.4 / (props.s ?? 1)}
    />
  );
}

/** Suitcase draws a rolling suitcase standing on y. */
function Suitcase(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M8 -52 v-10 h16 v10" fill="none" stroke={INK} strokeWidth={2.4} />
      <Rect x={0} y={-52} width={32} height={46} rx={5} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Path d="M10 -46 v34 M22 -46 v34" stroke={COLORS.skyEdge} strokeWidth={2} />
      <Circle cx={7} cy={-3} r={3} fill={INK} />
      <Circle cx={25} cy={-3} r={3} fill={INK} />
    </G>
  );
}

/** Photo draws a small framed picture with a mini scene drawn by children (in a 30×22 box). */
function Photo(props: { x: number; y: number; rotate?: number; children?: ReactNode }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Rect x={-19} y={-15} width={38} height={32} rx={2} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <G transform="translate(-15 -11)">{props.children}</G>
    </G>
  );
}

/** Confetti scatters small coloured bits over the picture. */
function Confetti() {
  const bits: readonly (readonly [number, number, string])[] = [
    [20, 20, COLORS.red],
    [40, 12, COLORS.sky],
    [118, 14, COLORS.jade],
    [140, 30, COLORS.gold],
    [28, 46, COLORS.gold],
    [132, 56, COLORS.red],
    [62, 22, COLORS.jade],
    [100, 28, COLORS.flame],
  ];
  return (
    <G>
      {bits.map(([x, y, c]) => (
        <Rect key={`${x}-${y}`} x={x} y={y} width={6} height={10} rx={1} fill={c} transform={`rotate(${(x * 7) % 60 - 30} ${x} ${y})`} />
      ))}
    </G>
  );
}

/** HSK4_U39_SCENES draws one picture per word of HSK 4 unit 39 (farewell). */
export const HSK4_U39_SCENES: Record<keyof typeof HSK4_U39_WORDS, () => ReactNode> = {
  留: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Person who="li" x={2} y={40} size={72} />
      <Person who="rina" x={70} y={40} size={72} />
      <Suitcase x={124} y={112} />
      <Hand x={64} y={84} rotate={70} color="#F3CFAE" />
      <Path d="M100 26 q-20 -18 -40 0" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path d="M56 20 l4 8 l7 -5" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  留下: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Heart x={80} y={58} s={5} color="#FFD3CC" />
      <Photo x={58} y={46} rotate={-10}>
        <Snowflake x={10} y={10} r={6} />
        <Snowflake x={22} y={14} r={4} />
      </Photo>
      <Photo x={102} y={46} rotate={8}>
        <Rect x={6} y={6} width={8} height={16} fill="#F7D9A8" stroke={INK} strokeWidth={1} />
        <Rect x={16} y={2} width={8} height={20} fill="#C9D6E8" stroke={INK} strokeWidth={1} />
      </Photo>
      <Photo x={80} y={80} rotate={-2}>
        <Circle cx={15} cy={11} r={7} fill={COLORS.gold} />
      </Photo>
    </G>
  ),
  再说: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={10} y={26} width={60} height={34} rx={17} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Path d="M24 59 l-4 10 l12 -10" fill="#fff" stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      {[28, 40, 52].map((x) => (
        <Circle key={x} cx={x} cy={43} r={3.4} fill={INK} />
      ))}
      <Arrow x1={76} y1={50} x2={98} y2={50} />
      <Rect x={104} y={26} width={46} height={52} rx={5} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={104} y={26} width={46} height={14} rx={5} fill={COLORS.red} />
      <Rect x={104} y={34} width={46} height={6} fill={COLORS.red} />
      <Label x={127} y={68} text="+1" size={18} />
    </G>
  ),
  感谢: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <G transform="rotate(12 60 110)">
        <Person who="rina" x={14} y={36} size={80} />
      </G>
      <Heart x={118} y={40} s={1.4} />
      <Heart x={138} y={70} s={0.9} />
      <Sparkle x={104} y={78} r={6} />
    </G>
  ),
  友谊: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person who="rina" x={8} y={34} size={78} />
      <Person who="li" x={74} y={34} size={78} />
      <Heart x={80} y={24} s={1.2} />
      <Sparkle x={24} y={22} r={6} />
      <Sparkle x={140} y={22} r={6} />
    </G>
  ),
  一切: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Circle cx={80} cy={60} r={50} fill="#fff" stroke={INK} strokeWidth={2} strokeDasharray="6 5" />
      <Rect x={50} y={30} width={16} height={26} fill="#F7D9A8" stroke={INK} strokeWidth={1.4} />
      <Snowflake x={98} y={38} r={9} />
      <Path d="M48 78 q12 12 24 0 Z" fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Heart x={104} y={74} />
      <Star x={80} y={56} r={8} />
      <Tick x={136} y={104} size={18} />
    </G>
  ),
  祝: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Rect x={40} y={18} width={80} height={86} rx={6} fill={COLORS.red} stroke={INK} strokeWidth={2.4} />
      <Rect x={48} y={26} width={64} height={70} rx={4} fill="none" stroke={COLORS.gold} strokeWidth={2} />
      <Star x={80} y={50} r={14} />
      <Sparkle x={62} y={78} r={5} color="#fff" />
      <Sparkle x={98} y={78} r={5} color="#fff" />
      <Sparkle x={28} y={30} r={7} />
      <Sparkle x={134} y={90} r={7} />
    </G>
  ),
  祝贺: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Confetti />
      <Path d="M40 104 L64 50 L94 80 Z" fill={COLORS.sky} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M52 78 l20 18 M58 64 l26 22" stroke="#fff" strokeWidth={3} />
      <Path d="M80 62 q16 -26 40 -30 M86 70 q22 -10 46 2 M76 56 q2 -22 16 -36" stroke={COLORS.red} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Star x={128} y={24} r={9} />
    </G>
  ),
  愉快: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Person who="rina" x={34} y={26} size={92} />
      <Path d="M24 30 v-14 l10 -3 v14" stroke={INK} strokeWidth={2} fill="none" />
      <Circle cx={21} cy={31} r={4} fill={INK} />
      <Circle cx={31} cy={28} r={4} fill={INK} />
      <Path d="M134 44 v-16" stroke={INK} strokeWidth={2} />
      <Circle cx={131} cy={45} r={4} fill={INK} />
      <Sparkle x={130} y={84} r={7} />
    </G>
  ),
  美好: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      {[COLORS.red, COLORS.flame, COLORS.gold, COLORS.jade, COLORS.sky].map((c, i) => (
        <Path key={c} d={`M${16 + i * 6} 100 A${64 - i * 6} ${64 - i * 6} 0 0 1 ${144 - i * 6} 100`} stroke={c} strokeWidth={6} fill="none" />
      ))}
      <Circle cx={30} cy={98} r={12} fill="#fff" />
      <Circle cx={44} cy={100} r={10} fill="#fff" />
      <Circle cx={130} cy={98} r={12} fill="#fff" />
      <Circle cx={116} cy={100} r={10} fill="#fff" />
      <Sparkle x={80} y={20} r={7} color={COLORS.gold} />
    </G>
  ),
  难忘: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={30} y={18} width={100} height={80} rx={4} fill="#fff" stroke={INK} strokeWidth={2.4} />
      <Rect x={38} y={26} width={84} height={56} fill="#DDE6F0" />
      <Snowflake x={56} y={40} r={7} />
      <Snowflake x={108} y={36} r={6} />
      <Person who="rina" x={58} y={38} size={44} />
      <Circle cx={80} cy={18} r={5} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Star x={132} y={96} r={12} />
      <Heart x={30} y={98} s={1.1} />
    </G>
  ),
  晚安: () => (
    <G>
      <Backdrop color="#2B3A67" />
      <Path d="M112 18 a20 20 0 1 0 18 30 a16 16 0 1 1 -18 -30 Z" fill={COLORS.gold} />
      <Sparkle x={30} y={22} r={6} />
      <Sparkle x={70} y={14} r={4} />
      <Sparkle x={146} y={66} r={5} />
      <Rect x={18} y={70} width={124} height={26} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={18} y={60} width={34} height={20} rx={8} fill="#F7E8C8" stroke={INK} strokeWidth={2} />
      <Path d="M18 96 v12 M142 96 v12" stroke="#fff" strokeWidth={4} />
      <Label x={96} y={56} text="z z z" size={14} color="#fff" />
    </G>
  ),
};
