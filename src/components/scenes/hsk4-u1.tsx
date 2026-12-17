import type { ReactNode } from 'react';
import { Circle, G, Path, Rect } from 'react-native-svg';
import type { HSK4_U1_WORDS } from '../../content/vocab/hsk4-u1';
import { COLORS } from '../../theme';
import { Bubble, DayStrip, INK, Sparkle } from '../sceneKit';
import {
  Arrow,
  Backdrop,
  Board,
  Bulb,
  Cross,
  Label,
  Pencil,
  Person,
  Sheet,
  Snowflake,
  Star,
  Tick,
} from './hsk4-kit';

/** Moon draws a crescent moon for evening scenes. */
function Moon(props: { x: number; y: number }) {
  return (
    <Path
      d={`M${props.x} ${props.y - 12} a12 12 0 1 0 10 18 a10 10 0 1 1 -10 -18 Z`}
      fill={COLORS.gold}
      stroke={INK}
      strokeWidth={1.4}
    />
  );
}

/** ListCard draws a numbered list with one row highlighted. */
function ListCard(props: { active: number }) {
  return (
    <G>
      <Rect x={34} y={10} width={92} height={100} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      {[0, 1, 2].map((i) => {
        const on = i === props.active;
        return (
          <G key={i}>
            <Rect
              x={42}
              y={20 + i * 30}
              width={76}
              height={24}
              rx={6}
              fill={on ? COLORS.gold : COLORS.paper}
              stroke={on ? INK : COLORS.line}
              strokeWidth={on ? 1.8 : 1.2}
            />
            <Circle cx={54} cy={32 + i * 30} r={8} fill={on ? COLORS.red : COLORS.locked} />
            <Label x={54} y={37 + i * 30} text={String(i + 1)} size={12} color="#fff" />
            <Path
              d={`M68 ${32 + i * 30} h${on ? 42 : 34}`}
              stroke={on ? INK : COLORS.lineEdge}
              strokeWidth={3}
              strokeLinecap="round"
            />
          </G>
        );
      })}
      <Path d={`M22 ${32 + props.active * 30} l10 0`} stroke={COLORS.red} strokeWidth={4} strokeLinecap="round" />
      <Path
        d={`M28 ${26 + props.active * 30} l6 6 l-6 6`}
        stroke={COLORS.red}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  );
}

/** Block draws a building block with a character on it. */
function Block(props: { x: number; y: number; w: number; h: number; color: string; text?: string }) {
  return (
    <G>
      <Rect
        x={props.x}
        y={props.y}
        width={props.w}
        height={props.h}
        rx={4}
        fill={props.color}
        stroke={INK}
        strokeWidth={1.8}
      />
      {props.text && (
        <Label x={props.x + props.w / 2} y={props.y + props.h / 2 + 6} text={props.text} size={17} color="#fff" hanzi />
      )}
    </G>
  );
}

/** HSK4_U1_SCENES draws every word taught in HSK 4 unit 1 (new semester & study habits). */
export const HSK4_U1_SCENES: Record<keyof typeof HSK4_U1_WORDS, () => ReactNode> = {
  刘: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Board x={86} y={18} w={62} h={46} text="刘" size={24} />
      <Person who="liu" x={8} y={30} size={80} />
    </G>
  ),
  寒假: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M0 96 Q40 86 80 94 T160 92 V106 a14 14 0 0 1 -14 14 H14 a14 14 0 0 1 -14 -14 Z" fill="#fff" />
      {[
        [20, 20],
        [48, 36],
        [128, 18],
        [142, 50],
        [24, 62],
        [112, 40],
      ].map(([x, y]) => (
        <Snowflake key={`${x}-${y}`} x={x} y={y} r={7} />
      ))}
      <Person who="rina" x={44} y={30} size={72} />
      <Path d="M62 92 q18 8 36 0 v8 q-18 8 -36 0 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Rect x={112} y={70} width={30} height={30} rx={4} fill={COLORS.flame} stroke={INK} strokeWidth={1.8} />
      <Path d="M120 70 v-6 h14 v6" stroke={INK} strokeWidth={2} fill="none" />
    </G>
  ),
  日记: () => (
    <G>
      <Backdrop color="#E9E4F7" />
      <Moon x={134} y={24} />
      <Sparkle x={112} y={16} r={4} />
      <Rect x={30} y={22} width={74} height={88} rx={6} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Sheet x={38} y={28} w={62} h={76} lines={5} />
      <Path d="M44 46 q6 -6 10 0 t10 0 t10 0" stroke={COLORS.sky} strokeWidth={2} fill="none" />
      <Pencil x={98} y={96} rotate={-50} />
    </G>
  ),
  继续: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Path d="M10 92 H150" stroke={COLORS.lineEdge} strokeWidth={10} strokeLinecap="round" />
      <Path d="M10 92 H70" stroke={COLORS.jade} strokeWidth={10} strokeLinecap="round" />
      <Person who="rina" x={36} y={22} size={62} />
      <Arrow x1={96} y1={60} x2={146} y2={60} color={COLORS.jade} />
      <Arrow x1={96} y1={92} x2={146} y2={92} color={COLORS.jade} dashed />
    </G>
  ),
  重新: () => (
    <G>
      <Backdrop />
      <Sheet x={14} y={22} w={56} h={76} lines={0} />
      <Label x={42} y={72} text="字" size={34} hanzi color={COLORS.muted} />
      <Cross x={42} y={60} size={34} />
      <Path d="M80 46 a16 16 0 1 1 0 28" stroke={COLORS.red} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Path
        d="M74 40 l6 6 l-8 4"
        stroke={COLORS.red}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Sheet x={100} y={22} w={50} h={76} lines={0} />
      <Label x={125} y={72} text="字" size={34} hanzi />
      <Tick x={140} y={34} size={12} />
    </G>
  ),
  再次: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Person who="li" x={8} y={34} size={74} />
      <Person who="rina" x={78} y={34} size={74} />
      <Rect x={58} y={8} width={44} height={26} rx={13} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Label x={80} y={26} text="×2" size={16} color="#fff" />
      <Sparkle x={30} y={20} r={6} />
      <Sparkle x={134} y={22} r={6} />
    </G>
  ),
  计划: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={40} y={14} width={80} height={98} rx={8} fill="#8B5A2B" stroke={INK} strokeWidth={2} />
      <Rect x={47} y={22} width={66} height={84} rx={3} fill="#fff" />
      <Rect x={64} y={8} width={32} height={12} rx={4} fill={COLORS.muted} stroke={INK} strokeWidth={1.6} />
      {[0, 1, 2].map((i) => (
        <G key={i}>
          <Rect x={54} y={32 + i * 24} width={14} height={14} rx={3} fill="#fff" stroke={INK} strokeWidth={1.6} />
          {i < 2 && <Tick x={61} y={40 + i * 24} size={10} />}
          <Path d={`M74 ${39 + i * 24} h30`} stroke={COLORS.lineEdge} strokeWidth={3} strokeLinecap="round" />
        </G>
      ))}
    </G>
  ),
  将要: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={18} y={30} width={56} height={62} rx={6} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Rect x={18} y={30} width={56} height={16} rx={6} fill={COLORS.muted} stroke={INK} strokeWidth={1.8} />
      <Rect x={90} y={22} width={56} height={70} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={90} y={22} width={56} height={18} rx={6} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Label x={118} y={76} text="1" size={30} />
      <Arrow x1={60} y1={104} x2={112} y2={104} />
      <Sparkle x={150} y={16} r={6} />
    </G>
  ),
  将: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M14 80 H146" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Circle cx={40} cy={80} r={8} fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      <Person who="rina" x={18} y={22} size={46} />
      <Arrow x1={52} y1={80} x2={110} y2={80} dashed />
      <Star x={128} y={60} r={18} />
      <Path d="M128 80 v18" stroke={INK} strokeWidth={2} />
    </G>
  ),
  改变: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={16} y={36} width={44} height={44} rx={4} fill={COLORS.muted} stroke={INK} strokeWidth={2} />
      <Arrow x1={68} y1={58} x2={96} y2={58} />
      <Star x={124} y={58} r={26} />
      <Sparkle x={150} y={26} r={6} />
      <Sparkle x={100} y={96} r={5} color={COLORS.red} />
    </G>
  ),
  养成: () => (
    <G>
      <DayStrip count={7} active={null} tint={COLORS.jade} />
      {Array.from({ length: 7 }, (_, i) => (
        <Tick key={i} x={22 + i * 21} y={64} size={10} />
      ))}
      <Label x={80} y={104} text="7 / 7" size={16} color={COLORS.jadeEdge} />
      <Star x={80} y={20} r={12} />
    </G>
  ),
  信心: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Person who="rina" x={34} y={24} size={92} />
      <Path
        d="M30 22 c-6 -10 -20 -2 -12 8 l12 10 l12 -10 c8 -10 -6 -18 -12 -8 Z"
        fill={COLORS.red}
        stroke={INK}
        strokeWidth={1.6}
      />
      <Star x={132} y={26} r={14} />
      <Sparkle x={140} y={70} r={7} />
    </G>
  ),
  首先: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <ListCard active={0} />
    </G>
  ),
  其次: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <ListCard active={1} />
    </G>
  ),
  积累: () => (
    <G>
      <Backdrop />
      {[0, 1, 2, 3].map((i) => (
        <G key={i}>
          {Array.from({ length: i + 1 }, (_, j) => (
            <Rect
              key={j}
              x={22 + i * 32}
              y={98 - (j + 1) * 16}
              width={26}
              height={14}
              rx={3}
              fill={j % 2 ? COLORS.sky : COLORS.gold}
              stroke={INK}
              strokeWidth={1.6}
            />
          ))}
        </G>
      ))}
      <Arrow x1={26} y1={44} x2={96} y2={14} color={COLORS.jade} />
      <Path d="M14 100 H150" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
    </G>
  ),
  基础: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M52 30 L80 10 L108 30 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <Rect x={56} y={30} width={48} height={38} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Rect x={74} y={48} width={12} height={20} fill={COLORS.sky} stroke={INK} strokeWidth={1.4} />
      <Rect x={26} y={70} width={108} height={16} fill="#B9A58C" stroke={INK} strokeWidth={2} />
      <Rect x={18} y={86} width={124} height={20} fill="#9C8466" stroke={INK} strokeWidth={2} />
      <Path d="M40 70 v16 M70 70 v16 M100 70 v16 M50 86 v20 M90 86 v20 M124 86 v20" stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  基本: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Block x={18} y={68} w={38} h={38} color={COLORS.red} text="一" />
      <Block x={61} y={68} w={38} h={38} color={COLORS.sky} text="二" />
      <Block x={104} y={68} w={38} h={38} color={COLORS.jade} text="三" />
      <Block x={40} y={28} w={38} h={38} color={COLORS.flame} text="人" />
      <Block x={82} y={28} w={38} h={38} color={COLORS.gold} text="大" />
    </G>
  ),
  基本上: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={18} y={48} width={124} height={24} rx={12} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={22} y={52} width={104} height={16} rx={8} fill={COLORS.jade} />
      <Label x={80} y={100} text="90%" size={22} color={COLORS.jadeEdge} />
      <Tick x={138} y={28} size={18} />
    </G>
  ),
  例子: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Board x={12} y={14} w={136} h={80} />
      <Label x={46} y={56} text="水果" size={20} hanzi color="#fff" />
      <Arrow x1={72} y1={50} x2={94} y2={50} color={COLORS.gold} />
      <Circle cx={118} cy={52} r={16} fill={COLORS.red} stroke="#fff" strokeWidth={2} />
      <Path d="M118 36 q2 -8 8 -10" stroke="#fff" strokeWidth={2.4} fill="none" />
      <Rect x={60} y={98} width={40} height={8} rx={3} fill="#8B5A2B" />
    </G>
  ),
  举例: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Board x={64} y={12} w={86} h={62} />
      <Circle cx={96} cy={42} r={12} fill={COLORS.red} stroke="#fff" strokeWidth={2} />
      <Circle cx={126} cy={42} r={10} fill={COLORS.gold} stroke="#fff" strokeWidth={2} />
      <Person who="liu" x={2} y={34} size={80} />
      <Path d="M66 74 L86 48" stroke="#8B5A2B" strokeWidth={4} strokeLinecap="round" />
    </G>
  ),
  例如: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Path d="M14 70 q22 -40 44 0 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M22 62 q4 -8 8 0 M32 58 q4 -8 8 0 M42 62 q4 -8 8 0" stroke={INK} strokeWidth={1.4} fill="none" />
      <Circle cx={88} cy={56} r={20} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M80 50 q8 6 16 0" stroke={INK} strokeWidth={1.6} fill="none" />
      <Circle cx={126} cy={58} r={3.5} fill={INK} />
      <Circle cx={138} cy={58} r={3.5} fill={INK} />
      <Circle cx={150} cy={58} r={3.5} fill={INK} />
      <Path d="M10 92 H150" stroke={COLORS.lineEdge} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  知识: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={34} y={92} width={92} height={14} rx={3} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Rect x={40} y={78} width={82} height={14} rx={3} fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
      <Rect x={36} y={64} width={86} height={14} rx={3} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      <Bulb x={80} y={30} r={15} />
    </G>
  ),
  做法: () => (
    <G>
      <Backdrop />
      <Rect x={12} y={12} width={76} height={96} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      {[0, 1, 2].map((i) => (
        <G key={i}>
          <Circle cx={26} cy={32 + i * 28} r={8} fill={COLORS.red} />
          <Label x={26} y={37 + i * 28} text={String(i + 1)} size={12} color="#fff" />
          <Path d={`M40 ${32 + i * 28} h38`} stroke={COLORS.lineEdge} strokeWidth={3} strokeLinecap="round" />
        </G>
      ))}
      <Path
        d="M98 70 h52 v18 a16 16 0 0 1 -16 16 h-20 a16 16 0 0 1 -16 -16 Z"
        fill={COLORS.muted}
        stroke={INK}
        strokeWidth={2}
      />
      <Path d="M92 70 h64" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Path
        d="M112 60 q4 -8 0 -16 M124 60 q4 -8 0 -16 M136 60 q4 -8 0 -16"
        stroke={COLORS.muted}
        strokeWidth={2.4}
        fill="none"
        strokeLinecap="round"
      />
    </G>
  ),
  普通话: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Person who="li" x={8} y={36} size={80} />
      <Bubble x={74} y={20} w={76} label="nǐ hǎo" color={COLORS.red} />
      <Path
        d="M92 76 q8 -6 16 0 M90 88 q12 -10 24 0"
        stroke={COLORS.red}
        strokeWidth={2.6}
        fill="none"
        strokeLinecap="round"
      />
    </G>
  ),
  流利: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Person who="rina" x={4} y={34} size={80} />
      <Path d="M80 46 q10 -10 20 0 t20 0 t20 0" stroke={COLORS.sky} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Path
        d="M80 62 q10 -10 20 0 t20 0 t20 0"
        stroke={COLORS.jade}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
      />
      <Path d="M80 78 q10 -10 20 0 t20 0 t20 0" stroke={COLORS.sky} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Arrow x1={130} y1={98} x2={152} y2={98} />
    </G>
  ),
  自信: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M44 112 L58 92 H102 L116 112 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      <Person who="rina" x={36} y={10} size={88} />
      <Sparkle x={28} y={30} r={8} />
      <Sparkle x={134} y={36} r={8} />
      <Sparkle x={122} y={14} r={5} color={COLORS.red} />
    </G>
  ),
  加油: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Person who="li" x={36} y={30} size={88} />
      <Path d="M30 70 q-8 -20 2 -38" stroke="#F3CFAE" strokeWidth={10} strokeLinecap="round" fill="none" />
      <Path d="M130 70 q8 -20 -2 -38" stroke="#F3CFAE" strokeWidth={10} strokeLinecap="round" fill="none" />
      <Circle cx={32} cy={28} r={8} fill="#F3CFAE" stroke={INK} strokeWidth={1.6} />
      <Circle cx={128} cy={28} r={8} fill="#F3CFAE" stroke={INK} strokeWidth={1.6} />
      <Path
        d="M14 18 l-6 -6 M10 34 h-8 M146 18 l6 -6 M150 34 h8"
        stroke={INK}
        strokeWidth={2.4}
        strokeLinecap="round"
      />
    </G>
  ),
};
