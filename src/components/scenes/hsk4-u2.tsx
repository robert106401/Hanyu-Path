import type { ReactNode } from 'react';
import { Circle, G, Path, Rect } from 'react-native-svg';
import type { HSK4_U2_WORDS } from '../../content/vocab/hsk4-u2';
import { COLORS } from '../../theme';
import { Banknote, Bubble, INK, School, Sparkle } from '../sceneKit';
import { Arrow, Backdrop, Board, Book, Bulb, Label, Monitor, OpenBook, Pencil, Person, Sheet, Star } from './hsk4-kit';

/** Cap draws a graduation cap centred at x,y. */
function Cap(props: { x: number; y: number; s?: number }) {
  const s = props.s ?? 1;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${s})`}>
      <Path d="M-22 6 v10 q22 10 44 0 v-10" fill={INK} />
      <Path d="M-40 0 L0 -16 L40 0 L0 16 Z" fill={INK} stroke="#555" strokeWidth={1.2} />
      <Path d="M30 4 v18" stroke={COLORS.gold} strokeWidth={3} />
      <Circle cx={30} cy={24} r={4} fill={COLORS.gold} />
    </G>
  );
}

/** Degree draws a cap with a number of stars under it, for undergraduate/master/doctor. */
function Degree(props: { stars: number; tint: string }) {
  return (
    <G>
      <Backdrop color={props.tint} />
      <Cap x={80} y={42} s={1.2} />
      {Array.from({ length: props.stars }, (_, i) => (
        <Star key={i} x={80 + (i - (props.stars - 1) / 2) * 30} y={96} r={12} />
      ))}
    </G>
  );
}

/** Desk draws a small school desk seen from the front. */
function Desk(props: { x: number; y: number; w?: number }) {
  const w = props.w ?? 40;
  return (
    <G>
      <Rect x={props.x} y={props.y} width={w} height={8} rx={2} fill="#C98B4E" stroke={INK} strokeWidth={1.6} />
      <Path
        d={`M${props.x + 4} ${props.y + 8} v16 M${props.x + w - 4} ${props.y + 8} v16`}
        stroke={INK}
        strokeWidth={2}
      />
    </G>
  );
}

/** Ear draws a simple ear with sound waves coming in. */
function Ear(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path
        d="M0 -26 c20 0 26 18 18 30 c-6 8 -10 10 -10 20 c0 8 -10 10 -14 4"
        fill="#F1C9A5"
        stroke={INK}
        strokeWidth={2.2}
        strokeLinecap="round"
      />
      <Path d="M4 -12 c10 0 12 10 6 16" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
    </G>
  );
}

/** HSK4_U2_SCENES draws every word taught in HSK 4 unit 2 (choosing courses). */
export const HSK4_U2_SCENES: Record<keyof typeof HSK4_U2_WORDS, () => ReactNode> = {
  课程: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={16} y={14} width={128} height={92} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      {[0, 1, 2, 3].map((c) =>
        [0, 1, 2].map((r) => {
          const tint = [COLORS.red, COLORS.sky, COLORS.jade, COLORS.gold][(c + r) % 4];
          return (
            <Rect
              key={`${c}-${r}`}
              x={24 + c * 30}
              y={34 + r * 22}
              width={24}
              height={16}
              rx={4}
              fill={(c * 3 + r) % 5 === 2 ? COLORS.paper : tint}
            />
          );
        }),
      )}
      <Path d="M24 26 h112" stroke={INK} strokeWidth={2} />
    </G>
  ),
  口语: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Person who="rina" x={6} y={34} size={82} />
      <Bubble x={78} y={16} w={70} label="你好！" hanzi color={COLORS.red} />
      <Path
        d="M86 70 q10 -8 20 0 M84 84 q14 -12 28 0 M82 98 q18 -16 36 0"
        stroke={COLORS.red}
        strokeWidth={2.6}
        fill="none"
        strokeLinecap="round"
      />
    </G>
  ),
  听力: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Ear x={96} y={56} />
      <Path
        d="M66 44 q-8 12 0 24 M54 36 q-14 20 0 40 M42 28 q-20 28 0 56"
        stroke={COLORS.sky}
        strokeWidth={3.4}
        fill="none"
        strokeLinecap="round"
      />
      <Rect x={14} y={46} width={18} height={22} rx={4} fill={INK} />
      <Path d="M32 46 l12 -10 v42 l-12 -10 Z" fill={INK} />
    </G>
  ),
  阅读: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <OpenBook x={30} y={56} w={100} />
      <Circle cx={64} cy={30} r={10} fill="#fff" stroke={INK} strokeWidth={2} />
      <Circle cx={96} cy={30} r={10} fill="#fff" stroke={INK} strokeWidth={2} />
      <Circle cx={66} cy={34} r={4} fill={INK} />
      <Circle cx={98} cy={34} r={4} fill={INK} />
    </G>
  ),
  语法: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={10} y={44} width={40} height={32} rx={6} fill={COLORS.sky} stroke={INK} strokeWidth={1.8} />
      <Label x={30} y={66} text="我" size={18} hanzi color="#fff" />
      <Rect x={60} y={44} width={40} height={32} rx={6} fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      <Label x={80} y={66} text="学" size={18} hanzi color="#fff" />
      <Rect x={110} y={44} width={40} height={32} rx={6} fill={COLORS.jade} stroke={INK} strokeWidth={1.8} />
      <Label x={130} y={66} text="中文" size={15} hanzi color="#fff" />
      <Path d="M30 84 v10 h100 v-10 M80 84 v10" stroke={INK} strokeWidth={2} fill="none" />
      <Path
        d="M30 36 q25 -18 50 0 M80 36 q25 -18 50 0"
        stroke={COLORS.muted}
        strokeWidth={2}
        fill="none"
        strokeDasharray="4 4"
      />
    </G>
  ),
  预习: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Person who="rina" x={8} y={28} size={70} />
      <Book x={30} y={80} w={44} h={30} color={COLORS.red} />
      <Rect x={96} y={20} width={50} height={52} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={96} y={20} width={50} height={14} rx={6} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Label x={121} y={62} text="明天" size={14} hanzi />
      <Arrow x1={80} y1={96} x2={120} y2={80} color={COLORS.jade} />
    </G>
  ),
  自习: () => (
    <G>
      <Backdrop color="#E9E4F7" />
      {[0, 1, 2, 3].map((i) => (
        <Rect
          key={i}
          x={112}
          y={16 + i * 22}
          width={36}
          height={18}
          fill={[COLORS.red, COLORS.sky, COLORS.jade, COLORS.gold][i]}
          stroke={INK}
          strokeWidth={1.4}
        />
      ))}
      <Person who="rina" x={20} y={26} size={72} />
      <Rect x={10} y={94} width={96} height={8} rx={2} fill="#C98B4E" stroke={INK} strokeWidth={1.6} />
      <OpenBook x={40} y={78} w={36} />
      <Path d="M96 94 v-30 h-12" stroke={INK} strokeWidth={2} fill="none" />
      <Path d="M76 64 h16 l-4 -10 h-8 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  自学: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person who="li" x={4} y={34} size={78} />
      <Monitor x={80} y={30} w={70} h={48}>
        <Label x={115} y={60} text="A 字" size={14} hanzi />
      </Monitor>
      <Bulb x={50} y={20} r={11} />
    </G>
  ),
  功课: () => (
    <G>
      <Backdrop />
      <Sheet x={44} y={34} w={74} h={74} lines={4} />
      <Sheet x={38} y={24} w={74} h={74} lines={4} />
      <Sheet x={32} y={14} w={74} h={74} lines={4} />
      <Pencil x={110} y={92} rotate={-60} />
    </G>
  ),
  词语: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <G transform="rotate(-12 50 70)">
        <Rect x={20} y={36} width={56} height={40} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
        <Label x={48} y={63} text="你好" size={17} hanzi />
      </G>
      <G transform="rotate(10 110 70)">
        <Rect x={84} y={36} width={56} height={40} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
        <Label x={112} y={63} text="谢谢" size={17} hanzi />
      </G>
      <Rect x={52} y={64} width={56} height={40} rx={6} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Label x={80} y={91} text="再见" size={17} hanzi />
    </G>
  ),
  作文: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={22} y={12} width={96} height={96} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      {Array.from({ length: 6 }, (_, r) =>
        Array.from({ length: 6 }, (_, c) => (
          <Rect
            key={`${r}-${c}`}
            x={28 + c * 14.5}
            y={18 + r * 14.5}
            width={12}
            height={12}
            fill="none"
            stroke={COLORS.jade}
            strokeWidth={1}
          />
        )),
      )}
      <Label x={35} y={29} text="我" size={10} hanzi />
      <Label x={49} y={29} text="的" size={10} hanzi />
      <Label x={64} y={29} text="家" size={10} hanzi />
      <Pencil x={118} y={98} rotate={-55} />
    </G>
  ),
  课堂: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Board x={30} y={10} w={100} h={44} text="课" />
      <Desk x={14} y={76} />
      <Desk x={60} y={76} />
      <Desk x={106} y={76} />
      <Circle cx={34} cy={68} r={8} fill={INK} />
      <Circle cx={80} cy={68} r={8} fill="#7A4A2A" />
      <Circle cx={126} cy={68} r={8} fill={INK} />
    </G>
  ),
  教学: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Board x={50} y={10} w={100} h={56} text="一 二 三" size={16} />
      <Person who="wang" x={0} y={30} size={76} />
      <Path d="M62 66 L84 44" stroke="#8B5A2B" strokeWidth={4} strokeLinecap="round" />
      <Person who="rina" x={92} y={70} size={50} />
    </G>
  ),
  教师: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Person who="wang" x={30} y={20} size={92} />
      <Book x={110} y={70} w={30} h={38} color={COLORS.jade} />
      <Sparkle x={24} y={30} r={7} />
    </G>
  ),
  师生: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Person who="li" x={0} y={50} size={62} />
      <Person who="wang" x={46} y={28} size={70} />
      <Person who="rina" x={98} y={50} size={62} />
    </G>
  ),
  点名: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Person who="wang" x={0} y={36} size={72} />
      <Rect x={58} y={60} width={34} height={44} rx={4} fill="#fff" stroke={INK} strokeWidth={1.8} />
      {[0, 1, 2].map((i) => (
        <Path key={i} d={`M64 ${72 + i * 10} h22`} stroke={COLORS.lineEdge} strokeWidth={2.4} />
      ))}
      <Person who="rina" x={98} y={48} size={60} />
      <Path d="M144 70 q6 -20 2 -40" stroke="#E9B48C" strokeWidth={8} strokeLinecap="round" fill="none" />
      <Circle cx={146} cy={28} r={6} fill="#E9B48C" stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  小组: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Circle cx={80} cy={70} r={30} fill="#C98B4E" stroke={INK} strokeWidth={2} />
      <Person who="li" x={6} y={30} size={50} />
      <Person who="rina" x={104} y={30} size={50} />
      <Person who="li" x={30} y={76} size={44} flip />
      <Person who="rina" x={86} y={76} size={44} flip />
    </G>
  ),
  教授: () => (
    <G>
      <Backdrop color="#E9E4F7" />
      <Person who="wang" x={30} y={30} size={90} />
      <Cap x={75} y={30} s={0.8} />
      <Book x={120} y={66} w={28} h={40} color={COLORS.red} />
    </G>
  ),
  学院: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M20 40 L80 12 L140 40 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={26} y={40} width={108} height={8} fill="#fff" stroke={INK} strokeWidth={1.8} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Rect key={i} x={34 + i * 21} y={48} width={10} height={46} fill="#fff" stroke={INK} strokeWidth={1.6} />
      ))}
      <Rect x={18} y={94} width={124} height={12} fill="#fff" stroke={INK} strokeWidth={2} />
    </G>
  ),
  院长: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person who="wang" x={36} y={16} size={88} />
      <Rect x={14} y={84} width={132} height={26} rx={4} fill="#8B5A2B" stroke={INK} strokeWidth={2} />
      <Rect x={56} y={76} width={48} height={14} rx={3} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Path d="M64 83 h32" stroke={INK} strokeWidth={2} />
    </G>
  ),
  专业: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Book x={34} y={22} w={58} h={78} color={COLORS.sky} title="中文" />
      <Circle cx={112} cy={46} r={22} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Star x={112} y={46} r={12} color={COLORS.red} />
      <Path
        d="M100 66 l-6 30 l18 -10 l18 10 l-6 -30"
        fill={COLORS.red}
        stroke={INK}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
    </G>
  ),
  讨论: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Person who="li" x={0} y={44} size={70} />
      <Person who="rina" x={90} y={44} size={70} />
      <Bubble x={12} y={8} w={50} label="?" color={COLORS.sky} />
      <Bubble x={96} y={8} w={50} label="!" color={COLORS.red} />
      <Path
        d="M70 70 h20 M84 64 l6 6 l-6 6 M76 84 l-6 6 l6 6 M70 90 h20"
        stroke={INK}
        strokeWidth={2.4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  ),
  分为: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M80 60 L80 18 A42 42 0 0 1 116 81 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Path
        d="M80 60 L116 81 A42 42 0 0 1 44 81 Z"
        fill={COLORS.jade}
        stroke={INK}
        strokeWidth={2}
        transform="translate(0 6)"
      />
      <Path
        d="M80 60 L44 81 A42 42 0 0 1 80 18 Z"
        fill={COLORS.gold}
        stroke={INK}
        strokeWidth={2}
        transform="translate(-6 -2)"
      />
    </G>
  ),
  本科: () => <Degree stars={1} tint={COLORS.skySoft} />,
  硕士: () => <Degree stars={2} tint={COLORS.jadeSoft} />,
  博士: () => <Degree stars={3} tint={COLORS.goldSoft} />,
  研究生: () => (
    <G>
      <Backdrop color="#E9E4F7" />
      <Person who="li" x={4} y={34} size={78} />
      <Path
        d="M108 20 h16 M112 20 v34 l-18 40 h44 l-18 -40 v-34"
        fill="#fff"
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Path d="M100 82 h40 l6 12 h-52 Z" fill={COLORS.jade} />
      <Circle cx={116} cy={74} r={3} fill="#fff" />
      <Book x={64} y={84} w={30} h={24} color={COLORS.red} />
    </G>
  ),
  学费: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <School x={10} y={18} />
      <Banknote x={104} y={60} label="¥" rotate={-10} />
      <Arrow x1={110} y1={92} x2={70} y2={92} color={COLORS.jade} />
    </G>
  ),
  奖学金: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M62 12 l10 34 M98 12 l-10 34" stroke={COLORS.red} strokeWidth={8} />
      <Circle cx={80} cy={66} r={28} fill={COLORS.gold} stroke={INK} strokeWidth={2.4} />
      <Star x={80} y={66} r={14} color="#fff" />
      <Banknote x={120} y={88} label="¥" rotate={12} />
      <Sparkle x={26} y={40} r={8} />
    </G>
  ),
  入学: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={74} y={20} width={8} height={88} fill={INK} />
      <Rect x={140} y={20} width={8} height={88} fill={INK} />
      <Rect x={74} y={14} width={74} height={16} rx={3} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Person who="rina" x={20} y={44} size={64} />
      <Rect x={16} y={70} width={14} height={24} rx={4} fill={COLORS.flame} stroke={INK} strokeWidth={1.6} />
      <Arrow x1={88} y1={96} x2={130} y2={96} color={COLORS.jade} />
    </G>
  ),
};
