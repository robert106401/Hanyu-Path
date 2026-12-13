import type { ReactNode } from 'react';
import { Circle, G, Path, Rect } from 'react-native-svg';
import type { WordId } from '../../content/words';
import { COLORS } from '../../theme';
import { RinaArt } from '../characters';
import { Bubble, Hand, INK, Place, Sparkle } from '../sceneKit';
import { Arrow, Backdrop, Clipboard, Label, Person } from '../workKit';

/** Heart draws a small red heart centred at (x, y). */
function Heart(props: { x: number; y: number; r?: number; color?: string }) {
  const s = (props.r ?? 8) / 8;
  return (
    <Path
      d="M0 6 L-8 -2 Q-12 -8 -6 -10 Q-2 -11 0 -6 Q2 -11 6 -10 Q12 -8 8 -2 Z"
      transform={`translate(${props.x} ${props.y}) scale(${s})`}
      fill={props.color ?? COLORS.red}
      stroke={INK}
      strokeWidth={1.2}
    />
  );
}

/** Girl draws a young woman with long hair. */
function Girl(props: { x: number; y: number; scale?: number; shirt?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M-16 -2 Q-18 -18 0 -18 Q18 -18 16 -2 L18 24 H-18 Z" fill="#5A3A2A" />
      <Person x={0} y={0} shirt={props.shirt ?? COLORS.red} />
      <Path d="M-14 -2 Q-14 -14 0 -14 Q14 -14 14 -2 Q8 -10 0 -10 Q-8 -10 -14 -2 Z" fill="#5A3A2A" />
    </G>
  );
}

/** GenderSign draws the male (♂) or female (♀) symbol. */
function GenderSign(props: { x: number; y: number; female?: boolean }) {
  const color = props.female ? COLORS.red : COLORS.sky;
  return (
    <G transform={`translate(${props.x} ${props.y})`} stroke={color} strokeWidth={4} fill="none" strokeLinecap="round">
      <Circle cx={0} cy={0} r={12} />
      {props.female ? <Path d="M0 12 V30 M-8 22 H8" /> : <Path d="M9 -9 L22 -22 M12 -22 H22 V-12" />}
    </G>
  );
}

/** HSK4_U32_SCENES draws every word taught in HSK 4 unit 32 (colleagues). */
export const HSK4_U32_SCENES = {
  友好: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Person x={50} y={44} shirt={COLORS.jade} />
      <Person x={110} y={44} shirt={COLORS.sky} />
      <Hand x={80} y={80} rotate={90} />
      <Heart x={80} y={22} />
    </G>
  ),
  幽默: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person x={44} y={48} tie shirt="#3A3542" />
      <Bubble x={64} y={12} w={60} label="哈哈" hanzi />
      <Person x={124} y={66} scale={0.7} shirt={COLORS.jade} />
      <Path d="M114 64 q10 8 20 0" stroke={INK} strokeWidth={2} fill="none" />
    </G>
  ),
  活泼: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Girl x={80} y={46} />
      <Path d="M58 72 L36 52 M102 72 L124 52" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Sparkle x={30} y={40} r={7} />
      <Sparkle x={132} y={40} r={7} />
      <Path d="M40 100 q8 -8 16 0 M104 100 q8 -8 16 0" stroke={COLORS.flame} strokeWidth={3} fill="none" />
    </G>
  ),
  害羞: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Person x={80} y={46} scale={1.3} mood="flat" shirt={COLORS.sky} />
      <Circle cx={68} cy={54} r={5} fill="#F08A7E" opacity={0.7} />
      <Circle cx={92} cy={54} r={5} fill="#F08A7E" opacity={0.7} />
      <Hand x={60} y={62} rotate={20} />
    </G>
  ),
  帅: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Person x={80} y={48} scale={1.3} tie shirt="#3A3542" />
      <Sparkle x={112} y={22} r={9} />
      <Sparkle x={44} y={34} r={6} />
    </G>
  ),
  姑娘: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Girl x={80} y={46} scale={1.3} />
    </G>
  ),
  小伙子: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Person x={80} y={46} scale={1.3} shirt={COLORS.jade} />
    </G>
  ),
  男士: () => (
    <G>
      <Backdrop />
      <Person x={70} y={44} scale={1.3} tie shirt="#3A3542" />
      <GenderSign x={128} y={56} />
    </G>
  ),
  男性: () => (
    <G>
      <Backdrop />
      <Rect x={50} y={20} width={60} height={80} rx={10} fill="#fff" stroke={INK} strokeWidth={2} />
      <GenderSign x={76} y={64} />
    </G>
  ),
  女性: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Rect x={50} y={16} width={60} height={88} rx={10} fill="#fff" stroke={INK} strokeWidth={2} />
      <GenderSign x={80} y={46} female />
    </G>
  ),
  性别: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={20} y={16} width={120} height={88} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={36} y={52} width={14} height={14} rx={2} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Path d="M38 58 l4 4 l7 -8" stroke={COLORS.jade} strokeWidth={2.4} fill="none" />
      <GenderSign x={66} y={60} />
      <Rect x={90} y={52} width={14} height={14} rx={2} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <GenderSign x={120} y={52} female />
      <Path d="M30 30 h60" stroke="#9C97A6" strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  性: () => (
    <G>
      <Backdrop />
      <GenderSign x={52} y={56} />
      <Label x={82} y={66} text="/" size={24} />
      <GenderSign x={112} y={50} female />
    </G>
  ),
  各位: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person x={80} y={24} scale={0.8} tie shirt="#3A3542" />
      <Hand x={106} y={30} />
      {[24, 56, 104, 136].map((x) => (
        <Person key={x} x={x} y={78} scale={0.6} shirt={COLORS.jade} />
      ))}
    </G>
  ),
  各: () => (
    <G>
      <Backdrop />
      {[0, 1, 2].map((i) => (
        <G key={i}>
          <Rect x={10 + i * 50} y={30} width={42} height={60} rx={6} fill={[COLORS.goldSoft, COLORS.jadeSoft, COLORS.redSoft][i]} stroke={INK} strokeWidth={2} />
          <Person x={31 + i * 50} y={50} scale={0.55} shirt={[COLORS.gold, COLORS.jade, COLORS.red][i]} />
          <Circle cx={31 + i * 50} cy={24} r={6} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
        </G>
      ))}
    </G>
  ),
  各个: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={14} y={14} width={132} height={92} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M80 14 V106 M14 60 H146" stroke={INK} strokeWidth={2} />
      {[
        [47, 46],
        [113, 46],
        [47, 92],
        [113, 92],
      ].map(([x, y]) => (
        <G key={`${x}-${y}`}>
          <Person x={x} y={y - 24} scale={0.5} shirt={COLORS.sky} />
          <Path d={`M${x + 16} ${y - 26} l4 4 l8 -8`} stroke={COLORS.jade} strokeWidth={2.4} fill="none" />
        </G>
      ))}
    </G>
  ),
  此: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Clipboard x={20} y={28} rows={3} done={0} />
      <Clipboard x={90} y={28} rows={3} done={0} />
      <Arrow x1={115} y1={112} x2={115} y2={96} />
      <Rect x={86} y={22} width={58} height={74} rx={6} fill="none" stroke={COLORS.red} strokeWidth={3} />
    </G>
  ),
  任何: () => (
    <G>
      <Backdrop />
      <Person x={40} y={46} tie shirt="#3A3542" />
      {[
        [96, 24],
        [124, 44],
        [96, 64],
        [128, 84],
      ].map(([x, y]) => (
        <G key={`${x}-${y}`}>
          <Circle cx={x} cy={y} r={11} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
          <Label x={x} y={y + 5} text="?" size={13} />
        </G>
      ))}
      <Path d="M62 70 h14" stroke={COLORS.jade} strokeWidth={3} />
    </G>
  ),
  印象: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Person x={124} y={50} scale={0.9} shirt={COLORS.sky} />
      <Circle cx={70} cy={40} r={30} fill="#fff" stroke={INK} strokeWidth={2} />
      <Circle cx={94} cy={68} r={5} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Circle cx={104} cy={76} r={3} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Place x={46} y={14} size={48}>
        <RinaArt />
      </Place>
      <Sparkle x={20} y={20} r={6} />
    </G>
  ),
  打招呼: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={6} y={26} size={76}>
        <RinaArt />
      </Place>
      <Hand x={80} y={40} rotate={-10} />
      <Person x={124} y={50} shirt={COLORS.jade} />
      <Bubble x={92} y={6} w={56} label="你好" hanzi />
    </G>
  ),
  好好: () => (
    <G>
      <Backdrop />
      <Person x={44} y={46} shirt={COLORS.sky} />
      <Clipboard x={80} y={30} rows={3} done={3} />
      <Circle cx={138} cy={30} r={12} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M132 30 l4 4 l8 -8" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  待: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Person x={36} y={50} shirt={COLORS.jade} />
      <Person x={124} y={50} shirt={COLORS.sky} />
      <Place x={48} y={26} size={64}>
        <RinaArt />
      </Place>
      <Heart x={30} y={18} />
      <Heart x={130} y={18} />
    </G>
  ),
  表示: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person x={50} y={46} tie shirt="#3A3542" />
      <Hand x={84} y={38} rotate={-30} />
      <Bubble x={92} y={12} w={52} label="满意" hanzi />
      <Path d="M100 70 h40 M100 82 h30" stroke="#9C97A6" strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  不满: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Person x={60} y={46} scale={1.2} mood="sad" shirt={COLORS.sky} />
      <Path d="M44 24 l10 4 M76 24 l-10 4" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <Clipboard x={102} y={44} rows={3} done={0} scale={0.8} />
      <Path d="M108 40 l30 40 M138 40 l-30 40" stroke={COLORS.red} strokeWidth={3} />
    </G>
  ),
  讨厌: () => (
    <G>
      <Backdrop />
      <Person x={50} y={46} mood="sad" shirt={COLORS.jade} />
      <Circle cx={118} cy={58} r={26} fill="#fff" stroke={COLORS.red} strokeWidth={4} />
      <Path d="M100 40 L136 76" stroke={COLORS.red} strokeWidth={4} />
      <Label x={118} y={64} text="迟到" size={12} />
    </G>
  ),
  烦: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Person x={60} y={50} mood="sad" shirt={COLORS.sky} />
      <Path d="M48 18 q4 -6 8 0 t8 0 t8 0" stroke={INK} strokeWidth={2} fill="none" />
      <Rect x={104} y={56} width={36} height={22} rx={5} fill="#3A3542" stroke={INK} strokeWidth={2} />
      <Path d="M100 50 l-6 -6 M122 46 v-8 M144 50 l6 -6" stroke={COLORS.red} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  烦恼: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Person x={80} y={54} scale={1.1} mood="sad" shirt={COLORS.sky} />
      <Path d="M58 22 q10 -16 22 -4 q12 -12 22 4 q8 12 -6 14 h-34 q-14 -2 -4 -14 Z" fill="#9C97A6" stroke={INK} strokeWidth={2} />
      <Path d="M68 40 l-2 8 M80 40 l-2 8 M92 40 l-2 8" stroke={COLORS.sky} strokeWidth={2.4} strokeLinecap="round" />
    </G>
  ),
} satisfies Partial<Record<WordId, () => ReactNode>>;
