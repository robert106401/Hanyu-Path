import type { ReactNode } from 'react';
import { Circle, G, Path, Rect } from 'react-native-svg';
import type { HSK4_U38_WORDS } from '../../content/vocab/hsk4-u38';
import { COLORS } from '../../theme';
import { INK, Sparkle } from '../sceneKit';
import { Arrow, Backdrop, Book, Cross, Person, Snowflake, Star, Tick } from './hsk4-kit';

/** Cloud draws a thought cloud at x,y (top-left) with small trailing puffs toward the bottom-left. */
function Cloud(props: { x: number; y: number; w: number; h: number; children?: ReactNode }) {
  const { x, y, w, h } = props;
  return (
    <G>
      <Circle cx={x - 6} cy={y + h + 10} r={3} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Circle cx={x + 2} cy={y + h + 3} r={4.5} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Rect x={x} y={y} width={w} height={h} rx={h / 2.4} fill="#fff" stroke={INK} strokeWidth={1.8} />
      {props.children}
    </G>
  );
}

/** Stick draws a simple stick figure; arms and legs are end points relative to the hips. */
function Stick(props: { x: number; y: number; arms: readonly [number, number, number, number]; legs: readonly [number, number, number, number]; color?: string }) {
  const [ax1, ay1, ax2, ay2] = props.arms;
  const [lx1, ly1, lx2, ly2] = props.legs;
  const color = props.color ?? COLORS.sky;
  return (
    <G transform={`translate(${props.x} ${props.y})`} stroke={color} strokeWidth={5} strokeLinecap="round" fill="none">
      <Circle cx={0} cy={-38} r={8} fill={color} />
      <Path d="M0 -28 V0" />
      <Path d={`M0 -22 L${ax1} ${ay1} M0 -22 L${ax2} ${ay2}`} />
      <Path d={`M0 0 L${lx1} ${ly1} M0 0 L${lx2} ${ly2}`} />
    </G>
  );
}

/** Calendar draws a month page with a 7×4 grid; marks maps cell index to what is drawn in it. */
function Calendar(props: { x: number; y: number; mark: (i: number, cx: number, cy: number) => ReactNode }) {
  return (
    <G>
      <Rect x={props.x} y={props.y} width={112} height={84} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={props.x} y={props.y} width={112} height={16} rx={6} fill={COLORS.red} />
      <Rect x={props.x} y={props.y + 10} width={112} height={6} fill={COLORS.red} />
      {Array.from({ length: 28 }, (_, i) => {
        const cx = props.x + 10 + (i % 7) * 15.3;
        const cy = props.y + 26 + Math.floor(i / 7) * 16;
        return <G key={i}>{props.mark(i, cx, cy)}</G>;
      })}
    </G>
  );
}

/** Cup draws a mug with steam; coffee is brown, tea is green. */
function Mug(props: { x: number; y: number; drink: 'coffee' | 'tea'; dim?: boolean }) {
  const fill = props.dim ? COLORS.locked : props.drink === 'coffee' ? '#7A4A2A' : '#9CCB6B';
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M0 0 h22 v20 q0 8 -8 8 h-6 q-8 0 -8 -8 Z" fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Rect x={2} y={3} width={18} height={6} fill={fill} />
      <Path d="M22 6 q8 0 8 7 q0 7 -8 7" fill="none" stroke={INK} strokeWidth={1.8} />
      {!props.dim && <Path d="M7 -4 q-3 -5 0 -9 M15 -4 q-3 -5 0 -9" stroke={COLORS.muted} strokeWidth={1.6} fill="none" />}
    </G>
  );
}

/** Tear draws a single teardrop. */
function Tear(props: { x: number; y: number }) {
  return <Path d={`M${props.x} ${props.y} q-4 7 0 9 q4 -2 0 -9 Z`} fill={COLORS.sky} stroke={INK} strokeWidth={1} />;
}

/** Heart draws a small red heart centred on x,y. */
function Heart(props: { x: number; y: number; s?: number }) {
  return (
    <Path
      d="M0 -4 c-4 -8 -14 -4 -10 4 l10 9 l10 -9 c4 -8 -6 -12 -10 -4 Z"
      transform={`translate(${props.x} ${props.y}) scale(${props.s ?? 1})`}
      fill={COLORS.red}
      stroke={INK}
      strokeWidth={1.4}
    />
  );
}

/** HSK4_U38_SCENES draws one picture per word of HSK 4 unit 38 (looking back). */
export const HSK4_U38_SCENES: Record<keyof typeof HSK4_U38_WORDS, () => ReactNode> = {
  回忆: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Person who="rina" x={4} y={44} size={74} />
      <Cloud x={70} y={10} w={82} h={56}>
        <Rect x={84} y={30} width={16} height={28} fill="#F7D9A8" stroke={INK} strokeWidth={1.4} />
        <Rect x={102} y={22} width={14} height={36} fill="#C9D6E8" stroke={INK} strokeWidth={1.4} />
        <Snowflake x={128} y={30} r={7} />
        <Snowflake x={138} y={48} r={5} />
      </Cloud>
    </G>
  ),
  感觉: () => (
    <G>
      <Backdrop color="#DDE6F0" />
      <Person who="rina" x={36} y={30} size={88} />
      <Snowflake x={20} y={24} r={8} />
      <Snowflake x={140} y={20} r={7} />
      <Snowflake x={24} y={80} r={6} />
      <Snowflake x={142} y={70} r={8} />
      <Path d="M30 50 l-6 4 l6 4 l-6 4 M130 50 l6 4 l-6 4 l6 4" stroke={INK} strokeWidth={2} fill="none" strokeLinejoin="round" />
    </G>
  ),
  感受: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Person who="rina" x={4} y={44} size={74} />
      <Cloud x={72} y={12} w={78} h={52}>
        <Heart x={96} y={36} />
        <Star x={124} y={30} r={9} />
        <Sparkle x={136} y={50} r={5} />
        <Sparkle x={86} y={54} r={4} />
      </Cloud>
    </G>
  ),
  感: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person who="rina" x={6} y={30} size={84} />
      <Book x={100} y={44} w={44} h={58} color={COLORS.red} title="中国" />
      <Star x={98} y={24} r={8} />
      <Star x={146} y={30} r={6} />
      <Path d="M86 60 l10 -4 M86 72 h10" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    </G>
  ),
  感动: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Person who="rina" x={30} y={28} size={90} />
      <Tear x={58} y={78} />
      <Heart x={128} y={30} s={1.3} />
      <Heart x={26} y={36} s={0.9} />
      <Sparkle x={140} y={70} r={6} />
    </G>
  ),
  从来: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Calendar x={24} y={18} mark={(i, cx, cy) => (i < 27 ? <Path d={`M${cx - 3} ${cy - 3} l6 6 M${cx + 3} ${cy - 3} l-6 6`} stroke={COLORS.lockedEdge} strokeWidth={1.6} /> : <Snowflake x={cx} y={cy} r={6} />)} />
      <Sparkle x={140} y={102} r={7} />
    </G>
  ),
  本来: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={10} y={30} width={56} height={60} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M24 46 l26 30 M30 42 l20 36" stroke="#C9884E" strokeWidth={4} strokeLinecap="round" />
      <Cross x={38} y={60} size={18} />
      <Arrow x1={70} y1={60} x2={90} y2={60} />
      <Rect x={94} y={30} width={56} height={60} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M108 74 l30 -26 M110 80 l30 -24" stroke="#C9884E" strokeWidth={4} strokeLinecap="round" />
      <Tick x={136} y={76} size={14} />
    </G>
  ),
  已: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Circle cx={80} cy={60} r={38} fill="#fff" stroke={COLORS.jadeEdge} strokeWidth={5} />
      <Tick x={80} y={62} size={30} />
    </G>
  ),
  仍: () => (
    <G>
      <Backdrop color="#DDE6F0" />
      <Snowflake x={22} y={22} r={7} />
      <Snowflake x={60} y={14} r={6} />
      <Snowflake x={132} y={20} r={8} />
      <Snowflake x={146} y={58} r={6} />
      <Stick x={82} y={86} arms={[-20, -8, 18, -34]} legs={[-20, 20, 16, 24]} />
      <Path d="M42 66 h16 M38 76 h16 M44 86 h14" stroke={INK} strokeWidth={2} strokeLinecap="round" opacity={0.5} />
      <Rect x={0} y={106} width={160} height={14} fill="#fff" />
    </G>
  ),
  仍然: () => (
    <G>
      <Backdrop color="#DDE6F0" />
      {[18, 40, 120, 142, 60, 100].map((x, i) => (
        <Path key={x} d={`M${x} ${10 + (i % 3) * 14} l-4 10`} stroke={COLORS.sky} strokeWidth={2.4} strokeLinecap="round" />
      ))}
      <Path d="M44 46 Q80 14 116 46 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M80 46 V96 q0 6 -6 6" stroke={INK} strokeWidth={2.4} fill="none" />
      <Stick x={96} y={98} arms={[-14, -14, 12, -6]} legs={[-12, 18, 12, 18]} color={COLORS.jade} />
      <Rect x={0} y={110} width={160} height={10} fill="#9BB4CF" />
    </G>
  ),
  往往: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={18} y={30} width={124} height={74} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M12 32 L80 8 L148 32 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Person who="li" x={22} y={56} size={42} />
      <Person who="rina" x={58} y={52} size={46} />
      <Person who="wang" x={98} y={56} size={42} />
      <Rect x={18} y={92} width={124} height={12} fill="#C9884E" stroke={INK} strokeWidth={2} />
    </G>
  ),
  偶尔: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Mug x={14} y={66} drink="tea" />
      <Mug x={52} y={66} drink="tea" />
      <Mug x={90} y={46} drink="coffee" />
      <Mug x={124} y={66} drink="tea" />
      <Sparkle x={104} y={30} r={7} />
      <Path d="M8 100 H152" stroke={INK} strokeWidth={2} />
    </G>
  ),
  老是: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Person who="rina" x={2} y={44} size={72} />
      {[
        [96, 22],
        [128, 46],
        [96, 74],
      ].map(([x, y]) => (
        <G key={`${x}-${y}`}>
          <Rect x={x - 22} y={y - 12} width={44} height={24} rx={12} fill="#fff" stroke={INK} strokeWidth={1.6} />
          <Cross x={x} y={y} size={10} />
        </G>
      ))}
    </G>
  ),
  早晨: () => (
    <G>
      <Backdrop color="#FFE9C7" />
      <Circle cx={80} cy={84} r={30} fill={COLORS.gold} stroke={COLORS.goldEdge} strokeWidth={2} />
      {[-60, -30, 0, 30, 60].map((a) => (
        <Path key={a} d="M80 40 v-14" stroke={COLORS.goldEdge} strokeWidth={3} strokeLinecap="round" transform={`rotate(${a} 80 84)`} />
      ))}
      <Rect x={0} y={84} width={160} height={36} fill="#9BB4CF" />
      <Rect x={14} y={62} width={18} height={30} fill="#C9D6E8" stroke={INK} strokeWidth={1.4} />
      <Rect x={124} y={56} width={22} height={36} fill="#C9D6E8" stroke={INK} strokeWidth={1.4} />
      <Path d="M0 106 h160 v0 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#7F9CBF" />
    </G>
  ),
  整: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Circle cx={80} cy={60} r={42} fill={COLORS.sky} stroke={INK} strokeWidth={2.4} />
      <Circle cx={80} cy={60} r={30} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Path d="M80 60 V38 M80 60 L96 66" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Arrow x1={130} y1={30} x2={126} y2={46} />
    </G>
  ),
  整个: () => (
    <G>
      <Backdrop color="#DDE6F0" />
      <Calendar x={24} y={18} mark={(_, cx, cy) => <Snowflake x={cx} y={cy} r={5} />} />
    </G>
  ),
  随着: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Path d="M20 100 H144 M20 100 V16" stroke={INK} strokeWidth={2} />
      <Path d="M24 92 L54 80 L84 62 L114 44 L140 22" stroke={COLORS.jadeEdge} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {[54, 84, 114].map((x, i) => (
        <Circle key={x} cx={x} cy={[80, 62, 44][i]} r={4} fill="#fff" stroke={COLORS.jadeEdge} strokeWidth={2.4} />
      ))}
      <Star x={140} y={22} r={9} />
      <Arrow x1={40} y1={110} x2={130} y2={110} color={COLORS.muted} />
    </G>
  ),
  当: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Person who="rina" x={44} y={36} size={72} />
      <Tear x={66} y={80} />
      <Person who="li" x={-2} y={50} size={56} />
      <Person who="wang" x={106} y={50} size={56} />
      <Heart x={80} y={24} />
    </G>
  ),
  等到: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={10} y={30} width={56} height={60} rx={8} fill="#DDE6F0" stroke={INK} strokeWidth={2} />
      <Snowflake x={28} y={50} r={8} />
      <Snowflake x={48} y={70} r={8} />
      <Arrow x1={70} y1={60} x2={90} y2={60} />
      <Rect x={94} y={30} width={56} height={60} rx={8} fill={COLORS.jadeSoft} stroke={INK} strokeWidth={2} />
      <Path d="M122 84 V62" stroke={COLORS.jadeEdge} strokeWidth={3} />
      {[0, 72, 144, 216, 288].map((a) => (
        <Circle key={a} cx={122 + Math.cos((a * Math.PI) / 180) * 8} cy={52 + Math.sin((a * Math.PI) / 180) * 8} r={6} fill="#F7A6C4" stroke={INK} strokeWidth={1.2} />
      ))}
      <Circle cx={122} cy={52} r={4} fill={COLORS.gold} />
    </G>
  ),
  自: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M58 98 V58 L80 44 L102 58 V98 Z" fill="#F7D9A8" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={74} y={78} width={12} height={20} fill="#8B5A2B" />
      <Circle cx={20} cy={24} r={11} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Circle cx={140} cy={24} r={11} fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
      <Circle cx={20} cy={92} r={11} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Circle cx={140} cy={92} r={11} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      <Arrow x1={32} y1={30} x2={56} y2={52} />
      <Arrow x1={128} y1={30} x2={104} y2={52} />
      <Arrow x1={32} y1={90} x2={54} y2={84} />
      <Arrow x1={128} y1={90} x2={106} y2={84} />
    </G>
  ),
  前后: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Calendar
        x={24}
        y={18}
        mark={(i, cx, cy) =>
          i >= 15 && i <= 19 ? (
            <Circle cx={cx} cy={cy} r={6} fill={i === 17 ? COLORS.red : COLORS.redSoft} stroke={i === 17 ? INK : 'none'} strokeWidth={1.2} />
          ) : (
            <Circle cx={cx} cy={cy} r={2} fill={COLORS.lockedEdge} />
          )
        }
      />
    </G>
  ),
};
