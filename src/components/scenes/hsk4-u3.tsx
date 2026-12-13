import type { ReactNode } from 'react';
import { Circle, G, Path, Rect } from 'react-native-svg';
import type { HSK4_U3_WORDS } from '../../content/vocab/hsk4-u3';
import { COLORS } from '../../theme';
import { Bubble, Clock, INK, School, Sparkle } from '../sceneKit';
import { Arrow, Backdrop, Cross, Label, Pencil, Person, Sheet, Star, Tick } from './hsk4-kit';

/** TermBar draws a term as a bar from start to end with a flag at the given fraction. */
function TermBar(props: { at: number; tint: string }) {
  const x = 18 + props.at * 124;
  return (
    <G>
      <Backdrop color={props.tint} />
      <Rect x={18} y={70} width={124} height={18} rx={9} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={18} y={70} width={props.at * 124} height={18} rx={9} fill={COLORS.sky} />
      <Path d={`M${x} 88 V26`} stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Path
        d={`M${x} 26 h26 l-6 9 l6 9 h-26 Z`}
        fill={COLORS.red}
        stroke={INK}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <Sheet x={x - 14} y={92} w={28} h={22} lines={2} />
    </G>
  );
}

/** BigMark draws a big tick or cross inside a ring. */
function BigMark(props: { ok: boolean }) {
  return (
    <G>
      <Backdrop color={props.ok ? COLORS.jadeSoft : COLORS.badSoft} />
      <Circle cx={80} cy={60} r={40} fill="#fff" stroke={props.ok ? COLORS.jade : COLORS.bad} strokeWidth={6} />
      {props.ok ? <Tick x={80} y={64} size={40} /> : <Cross x={80} y={60} size={36} />}
    </G>
  );
}

/** Drop draws a sweat or tear drop. */
function Drop(props: { x: number; y: number }) {
  return (
    <Path d={`M${props.x} ${props.y} q7 10 0 14 q-7 -4 0 -14 Z`} fill={COLORS.sky} stroke={INK} strokeWidth={1.2} />
  );
}

/** HSK4_U3_SCENES draws every word taught in HSK 4 unit 3 (exams & grades). */
export const HSK4_U3_SCENES: Record<keyof typeof HSK4_U3_WORDS, () => ReactNode> = {
  期中: () => <TermBar at={0.5} tint={COLORS.skySoft} />,
  期末: () => <TermBar at={1} tint={COLORS.goldSoft} />,
  笔试: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={30} y={12} width={80} height={98} rx={5} fill="#fff" stroke={INK} strokeWidth={2} />
      {[0, 1, 2].map((i) => (
        <G key={i}>
          <Rect x={40} y={26 + i * 26} width={12} height={12} rx={2} fill="#fff" stroke={INK} strokeWidth={1.6} />
          {i !== 1 && <Tick x={46} y={32 + i * 26} size={9} />}
          <Path d={`M58 ${32 + i * 26} h42`} stroke={COLORS.lineEdge} strokeWidth={3} strokeLinecap="round" />
        </G>
      ))}
      <Pencil x={104} y={96} rotate={-55} />
    </G>
  ),
  紧张: () => (
    <G>
      <Backdrop color={COLORS.badSoft} />
      <Person who="rina" x={30} y={22} size={92} />
      <Drop x={118} y={36} />
      <Drop x={128} y={58} />
      <Path
        d="M18 30 l8 6 l-6 4 l8 6 M140 84 l8 -4 l-4 8 l8 -4"
        stroke={COLORS.bad}
        strokeWidth={2.4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  ),
  放松: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Path d="M20 106 L44 66 H120 L140 106" fill="none" stroke="#8B5A2B" strokeWidth={4} strokeLinejoin="round" />
      <Path d="M40 72 L120 72" stroke={COLORS.sky} strokeWidth={14} strokeLinecap="round" />
      <Person who="rina" x={24} y={6} size={70} />
      <Path
        d="M104 30 q8 -10 16 0 M116 18 q8 -10 16 0"
        stroke={COLORS.jade}
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
      />
      <Label x={128} y={52} text="~" size={26} color={COLORS.jade} />
    </G>
  ),
  背: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={78} y={60} width={40} height={50} rx={10} fill={COLORS.flame} stroke={INK} strokeWidth={2} />
      <Rect x={84} y={80} width={28} height={18} rx={4} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Person who="rina" x={22} y={26} size={86} />
      <Path d="M80 72 q-8 4 -10 22" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Arrow x1={140} y1={40} x2={140} y2={70} color={COLORS.jade} />
    </G>
  ),
  试题: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Sheet x={26} y={12} w={84} h={98} lines={0} />
      <Label x={42} y={38} text="1." size={14} />
      <Path d="M54 34 h44" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <Label x={42} y={66} text="2." size={14} />
      <Path d="M54 62 h44" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <Label x={42} y={94} text="3." size={14} />
      <Path d="M54 90 h30" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <Circle cx={128} cy={40} r={18} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Label x={128} y={47} text="?" size={22} color="#fff" />
    </G>
  ),
  答: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Person who="rina" x={20} y={34} size={80} />
      <Path d="M88 84 q8 -24 4 -50" stroke="#E9B48C" strokeWidth={9} strokeLinecap="round" fill="none" />
      <Circle cx={92} cy={32} r={7} fill="#E9B48C" stroke={INK} strokeWidth={1.4} />
      <Bubble x={104} y={30} w={44} label="B" color={COLORS.jade} />
    </G>
  ),
  答案: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Sheet x={14} y={26} w={52} h={68} lines={0} />
      <Label x={40} y={70} text="?" size={36} color={COLORS.red} />
      <Arrow x1={72} y1={60} x2={92} y2={60} />
      <Sheet x={98} y={26} w={52} h={68} lines={0} />
      <Label x={124} y={72} text="B" size={34} color={COLORS.jadeEdge} />
      <Tick x={140} y={36} size={12} />
    </G>
  ),
  连: () => (
    <G>
      <Backdrop color="#E9E4F7" />
      <Person who="li" x={16} y={34} size={82} />
      <Star x={30} y={30} r={10} />
      <Label x={110} y={50} text="?" size={30} color={COLORS.red} />
      <Label x={128} y={34} text="?" size={22} color={COLORS.red} />
      <Label x={136} y={66} text="?" size={18} color={COLORS.red} />
      <Sheet x={98} y={74} w={48} h={36} lines={3} />
    </G>
  ),
  轻松: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M40 98 C60 60 100 30 130 18 C118 48 92 80 40 98 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M40 98 C70 70 100 44 130 18" stroke={INK} strokeWidth={1.6} fill="none" />
      <Path
        d="M60 70 l-10 -6 M76 58 l-10 -8 M92 46 l-8 -8 M74 76 l8 2 M90 64 l8 2"
        stroke={COLORS.lineEdge}
        strokeWidth={1.6}
      />
      <Path
        d="M20 40 q8 -6 16 0 M120 92 q8 -6 16 0"
        stroke={COLORS.sky}
        strokeWidth={2.4}
        fill="none"
        strokeLinecap="round"
      />
    </G>
  ),
  正确: () => <BigMark ok />,
  错误: () => <BigMark ok={false} />,
  判断: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M80 20 V100 M56 106 h48" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Path d="M30 34 L130 30" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Path d="M30 34 l-14 30 h28 Z M130 30 l-14 30 h28 Z" fill="none" stroke={INK} strokeWidth={1.6} />
      <Path d="M14 64 q16 12 32 0 Z M114 60 q16 12 32 0 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Tick x={30} y={54} size={12} />
      <Cross x={130} y={50} size={12} />
      <Circle cx={80} cy={22} r={5} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  准确: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Circle cx={70} cy={60} r={44} fill="#fff" stroke={INK} strokeWidth={2} />
      <Circle cx={70} cy={60} r={30} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Circle cx={70} cy={60} r={16} fill="#fff" stroke={INK} strokeWidth={2} />
      <Circle cx={70} cy={60} r={6} fill={COLORS.red} />
      <Path d="M70 60 L146 22" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
      <Path
        d="M138 16 l12 4 l-4 12 M132 20 l10 4 l-4 10"
        stroke={COLORS.jade}
        strokeWidth={3}
        fill="none"
        strokeLinejoin="round"
      />
    </G>
  ),
  标准: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={14} y={60} width={132} height={30} rx={4} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      {Array.from({ length: 13 }, (_, i) => (
        <Path key={i} d={`M${22 + i * 10} 60 v${i % 5 === 0 ? 16 : 9}`} stroke={INK} strokeWidth={1.6} />
      ))}
      <Path d="M70 20 h20 v20 h-20 Z" fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Path d="M70 44 v12 M90 44 v12" stroke={COLORS.red} strokeWidth={2} strokeDasharray="3 3" />
      <Tick x={120} y={34} size={16} />
    </G>
  ),
  分数: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Sheet x={24} y={14} w={80} h={96} lines={5} />
      <Circle cx={112} cy={44} r={30} fill="#fff" stroke={COLORS.red} strokeWidth={4} />
      <Label x={112} y={54} text="95" size={28} color={COLORS.red} />
      <Path d="M92 74 q20 12 40 0" stroke={COLORS.red} strokeWidth={3} fill="none" />
    </G>
  ),
  合格: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Sheet x={20} y={18} w={70} h={88} lines={5} />
      <G transform="rotate(-14 112 64)">
        <Circle cx={112} cy={64} r={32} fill="none" stroke={COLORS.jade} strokeWidth={5} />
        <Circle cx={112} cy={64} r={24} fill="none" stroke={COLORS.jade} strokeWidth={2} />
        <Label x={112} y={72} text="60+" size={18} color={COLORS.jadeEdge} />
      </G>
    </G>
  ),
  结果: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M20 100 H140 M20 100 V16" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <Rect x={34} y={64} width={20} height={36} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      <Rect x={66} y={44} width={20} height={56} fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
      <Rect x={98} y={26} width={20} height={74} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Star x={108} y={16} r={10} />
    </G>
  ),
  通过: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M100 10 V110 M150 10 V110" stroke={INK} strokeWidth={3} />
      <Path
        d="M100 56 q10 10 18 2 M150 56 q-10 10 -18 2"
        stroke={COLORS.red}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
      />
      <Person who="rina" x={50} y={30} size={74} />
      <Arrow x1={20} y1={104} x2={92} y2={104} color={COLORS.jade} />
      <Sparkle x={126} y={30} r={7} />
    </G>
  ),
  失望: () => (
    <G>
      <Backdrop color="#E4E7EC" />
      <Person who="li" x={30} y={36} size={86} />
      <Path
        d="M40 22 a14 14 0 0 1 26 -6 a16 16 0 0 1 30 4 a12 12 0 0 1 2 22 h-56 a10 10 0 0 1 -2 -20 Z"
        fill="#B8BEC8"
        stroke={INK}
        strokeWidth={1.8}
      />
      <Path d="M54 48 l-3 8 M72 48 l-3 8 M90 48 l-3 8" stroke={COLORS.sky} strokeWidth={2.4} strokeLinecap="round" />
      <Arrow x1={136} y1={30} x2={136} y2={90} color={COLORS.muted} />
    </G>
  ),
  高考: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Clock hour={9} minute={0} part="none" cx={132} cy={30} r={20} />
      {[0, 1].map((r) =>
        [0, 1, 2].map((c) => (
          <G key={`${r}-${c}`}>
            <Circle cx={22 + c * 36 + r * 8} cy={52 + r * 32} r={8} fill={INK} />
            <Rect
              x={10 + c * 36 + r * 8}
              y={60 + r * 32}
              width={26}
              height={8}
              rx={2}
              fill="#C98B4E"
              stroke={INK}
              strokeWidth={1.4}
            />
          </G>
        )),
      )}
      <Rect x={10} y={10} width={84} height={22} rx={4} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Path d="M20 21 h64" stroke="#fff" strokeWidth={3} strokeDasharray="8 5" />
    </G>
  ),
  考生: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Person who="li" x={16} y={20} size={88} />
      <Rect x={58} y={84} width={34} height={24} rx={3} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Rect x={62} y={88} width={10} height={12} fill={COLORS.sky} />
      <Path d="M76 92 h12 M76 98 h10" stroke={INK} strokeWidth={1.6} />
      <Path d="M66 84 L75 66 M84 84 L75 66" stroke={COLORS.red} strokeWidth={2} />
      <Pencil x={120} y={104} rotate={-70} />
    </G>
  ),
  报考: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Sheet x={14} y={20} w={64} h={88} lines={5} />
      <Pencil x={60} y={92} rotate={-50} />
      <School x={78} y={22} />
      <Arrow x1={76} y1={60} x2={96} y2={60} color={COLORS.red} />
    </G>
  ),
};
