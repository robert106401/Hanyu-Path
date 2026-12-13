import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK1_U12_WORDS } from '../../content/vocab/hsk1-u12';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt, WangArt } from '../characters';
import { Bubble, Clock, Hand, INK, Place, School, Sparkle } from '../sceneKit';

/** Board draws a classroom chalkboard with a line of chalk text. */
function Board(props: { x: number; y: number; w: number; h: number; label: string; size?: number }) {
  return (
    <G>
      <Rect x={props.x} y={props.y} width={props.w} height={props.h} rx={4} fill="#2F6B4F" stroke="#8B5A2B" strokeWidth={4} />
      <SvgText
        x={props.x + props.w / 2}
        y={props.y + props.h / 2 + (props.size ?? 24) * 0.36}
        fontSize={props.size ?? 24}
        fontWeight="700"
        fill="#fff"
        textAnchor="middle"
        fontFamily={FONT.hanzi}
      >
        {props.label}
      </SvgText>
    </G>
  );
}

/** OpenBook draws an open book seen from above, with text lines and an optional page number. */
function OpenBook(props: { x: number; y: number; page?: string; title?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M0 6 Q24 -2 48 6 V62 Q24 54 0 62 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M48 6 Q72 -2 96 6 V62 Q72 54 48 62 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      {props.title && <Rect x={8} y={12} width={30} height={7} rx={3} fill={COLORS.red} />}
      {[22, 31, 40].map((y) => (
        <Path key={y} d={`M8 ${y} h32 M56 ${y - 9} h32`} stroke={COLORS.muted} strokeWidth={2.4} strokeLinecap="round" />
      ))}
      <Path d="M56 40 h32" stroke={COLORS.muted} strokeWidth={2.4} strokeLinecap="round" />
      {props.page && (
        <G>
          <Circle cx={80} cy={52} r={10} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
          <SvgText x={80} y={56.5} fontSize={12} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
            {props.page}
          </SvgText>
        </G>
      )}
    </G>
  );
}

/** Pencil draws a yellow pencil pointing down-left from x,y. */
function Pencil(props: { x: number; y: number; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 40})`}>
      <Rect x={-4} y={-44} width={8} height={38} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Rect x={-4} y={-50} width={8} height={6} fill="#F7A6B0" stroke={INK} strokeWidth={1.6} />
      <Path d="M-4 -6 L0 4 L4 -6 Z" fill="#F1C9A5" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
    </G>
  );
}

/** GridCell draws a 田字格 practice square, optionally with a character written inside. */
function GridCell(props: { x: number; y: number; size: number; char?: string; color?: string }) {
  const { x, y, size } = props;
  return (
    <G>
      <Rect x={x} y={y} width={size} height={size} fill="#fff" stroke={COLORS.red} strokeWidth={2} />
      <Path
        d={`M${x + size / 2} ${y} V${y + size} M${x} ${y + size / 2} H${x + size}`}
        stroke={COLORS.red}
        strokeWidth={1}
        strokeDasharray="3 3"
        opacity={0.7}
      />
      {props.char && (
        <SvgText
          x={x + size / 2}
          y={y + size * 0.8}
          fontSize={size * 0.78}
          fontWeight="700"
          fill={props.color ?? INK}
          textAnchor="middle"
          fontFamily={FONT.hanzi}
        >
          {props.char}
        </SvgText>
      )}
    </G>
  );
}

/** Podium draws a three-step winners' stand; the highlighted place glows gold. */
function Podium(props: { highlight: 1 | 2 }) {
  const steps = [
    { place: 2, x: 22, h: 40 },
    { place: 1, x: 62, h: 60 },
    { place: 3, x: 102, h: 28 },
  ];
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      {steps.map((s) => (
        <G key={s.place}>
          <Rect
            x={s.x}
            y={108 - s.h}
            width={36}
            height={s.h}
            fill={s.place === props.highlight ? COLORS.gold : '#fff'}
            stroke={INK}
            strokeWidth={2}
          />
          <SvgText
            x={s.x + 18}
            y={108 - s.h + 22}
            fontSize={18}
            fontWeight="900"
            fill={INK}
            textAnchor="middle"
            fontFamily={FONT.ui}
          >
            {s.place}
          </SvgText>
        </G>
      ))}
      <Path
        d={`M${props.highlight === 1 ? 80 : 40} ${props.highlight === 1 ? 26 : 46} l-7 -10 h14 Z`}
        fill={COLORS.red}
        stroke={INK}
        strokeWidth={1.4}
      />
      <Sparkle x={props.highlight === 1 ? 104 : 64} y={props.highlight === 1 ? 24 : 44} r={7} />
      <Path d="M0 108 h160" stroke={INK} strokeWidth={2} />
    </G>
  );
}

/** SoundWaves draws curved lines spreading to the right of x,y, for speaking and listening. */
function SoundWaves(props: { x: number; y: number; color?: string; flip?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y})${props.flip ? ' scale(-1 1)' : ''}`}>
      {[8, 16, 24].map((r) => (
        <Path
          key={r}
          d={`M${r * 0.5} ${-r * 0.8} Q${r * 1.1} 0 ${r * 0.5} ${r * 0.8}`}
          stroke={props.color ?? COLORS.sky}
          strokeWidth={3}
          fill="none"
          strokeLinecap="round"
        />
      ))}
    </G>
  );
}

/** Bulb draws a light bulb, lit with rays when on. */
function Bulb(props: { x: number; y: number; on: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      {props.on && (
        <Path
          d="M0 -36 v-8 M24 -24 l6 -6 M-24 -24 l-6 -6 M32 0 h8 M-32 0 h-8"
          stroke={COLORS.goldEdge}
          strokeWidth={3}
          strokeLinecap="round"
        />
      )}
      <Path
        d="M-10 18 Q-22 6 -20 -8 Q-16 -26 0 -26 Q16 -26 20 -8 Q22 6 10 18 Z"
        fill={props.on ? COLORS.gold : '#fff'}
        stroke={INK}
        strokeWidth={2}
      />
      <Rect x={-10} y={18} width={20} height={12} rx={3} fill={COLORS.locked} stroke={INK} strokeWidth={2} />
      <Path d="M-6 6 Q0 -4 6 6" stroke={INK} strokeWidth={1.6} fill="none" />
    </G>
  );
}

/** Desk draws a classroom desk top in front of a seated figure. */
function Desk(props: { y: number }) {
  return (
    <G>
      <Rect x={10} y={props.y} width={140} height={10} rx={3} fill="#C98B4E" stroke={INK} strokeWidth={2} />
      <Path d={`M22 ${props.y + 10} V120 M138 ${props.y + 10} V120`} stroke={INK} strokeWidth={3} />
    </G>
  );
}

/** HSK1_U12_SCENES draws every word taught in HSK 1 unit 12 (in class). */
export const HSK1_U12_SCENES: Record<keyof typeof HSK1_U12_WORDS, () => ReactNode> = {
  汉语: () => (
    <G>
      <Place x={6} y={22} size={98}>
        <LiArt />
      </Place>
      <SoundWaves x={88} y={70} />
      <Bubble x={92} y={14} w={60} label="你好！" color={COLORS.red} hanzi />
    </G>
  ),
  学: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Place x={30} y={0} size={96}>
        <RinaArt />
      </Place>
      <Desk y={96} />
      <G transform="translate(40 76) scale(0.84)">
        <OpenBook x={0} y={0} />
      </G>
      <Sparkle x={26} y={26} r={8} />
      <Sparkle x={134} y={34} r={6} color={COLORS.sky} />
    </G>
  ),
  中文: () => (
    <G>
      <Board x={14} y={14} w={132} h={78} label="中文" size={40} />
      <Rect x={14} y={92} width={132} height={6} fill="#B98A57" />
      <Rect x={110} y={84} width={14} height={6} rx={2} fill="#fff" stroke={INK} strokeWidth={1.2} />
    </G>
  ),
  学习: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Place x={24} y={0} size={96}>
        <RinaArt />
      </Place>
      <Desk y={96} />
      <G transform="translate(30 76) scale(0.84)">
        <OpenBook x={0} y={0} />
      </G>
      <Pencil x={128} y={84} rotate={30} />
      <Clock hour={9} minute={0} part="none" cx={138} cy={26} r={16} />
    </G>
  ),
  同学: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Place x={2} y={22} size={92}>
        <RinaArt />
      </Place>
      <Place x={66} y={22} size={92}>
        <LiArt />
      </Place>
      <Rect x={60} y={86} width={22} height={28} rx={3} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Rect x={84} y={86} width={22} height={28} rx={3} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
    </G>
  ),

  课: () => (
    <G>
      <Board x={46} y={12} w={106} h={64} label="第一课" size={22} />
      <Place x={-4} y={30} size={86}>
        <WangArt />
      </Place>
      <Rect x={46} y={76} width={106} height={5} fill="#B98A57" />
    </G>
  ),
  第: () => <Podium highlight={1} />,
  第二: () => <Podium highlight={2} />,
  页: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <G transform="translate(32 26)">
        <OpenBook x={0} y={0} page="10" />
      </G>
      <Hand x={130} y={86} rotate={-30} />
    </G>
  ),
  课本: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.redSoft} />
      <G transform="translate(80 60) rotate(-8)">
        <Rect x={-30} y={-42} width={64} height={84} rx={4} fill="#B32D22" />
        <Rect x={-34} y={-44} width={64} height={84} rx={4} fill={COLORS.red} stroke={INK} strokeWidth={2} />
        <Rect x={-26} y={-44} width={4} height={84} fill={COLORS.redEdge} />
        <Rect x={-16} y={-28} width={40} height={30} rx={3} fill="#fff" stroke={INK} strokeWidth={1.6} />
        <SvgText x={4} y={-7} fontSize={15} fontWeight="700" fill={INK} textAnchor="middle" fontFamily={FONT.hanzi}>
          中文
        </SvgText>
        <SvgText x={4} y={26} fontSize={16} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.ui}>
          HSK 1
        </SvgText>
      </G>
    </G>
  ),

  课文: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <G transform="translate(32 22) scale(1)">
        <OpenBook x={0} y={0} title />
      </G>
      <Rect x={36} y={94} width={88} height={8} rx={4} fill={COLORS.gold} opacity={0.7} />
    </G>
  ),
  读: () => (
    <G>
      <Place x={4} y={14} size={96}>
        <RinaArt />
      </Place>
      <G transform="translate(18 76) scale(0.7)">
        <OpenBook x={0} y={0} />
      </G>
      <SoundWaves x={86} y={56} color={COLORS.red} />
      <Bubble x={104} y={10} w={48} label="♪" color={COLORS.sky} />
    </G>
  ),
  字: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <GridCell x={42} y={22} size={76} char="字" color={COLORS.red} />
    </G>
  ),
  汉字: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <GridCell x={10} y={36} size={44} char="中" />
      <GridCell x={58} y={36} size={44} char="人" color={COLORS.red} />
      <GridCell x={106} y={36} size={44} char="好" />
    </G>
  ),
  写: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <GridCell x={22} y={24} size={70} char="大" />
      <Path d="M100 92 q10 -8 20 0 t20 0" stroke={COLORS.muted} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Pencil x={86} y={78} rotate={35} />
      <Hand x={100} y={64} rotate={20} />
    </G>
  ),

  说: () => (
    <G>
      <Place x={8} y={22} size={98}>
        <LiArt />
      </Place>
      <SoundWaves x={90} y={70} color={COLORS.red} />
      <Bubble x={98} y={14} w={52} label="…" color={COLORS.sky} />
    </G>
  ),
  听: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Place x={54} y={22} size={98}>
        <RinaArt />
      </Place>
      <Hand x={70} y={68} rotate={-10} color="#E9B48C" />
      <SoundWaves x={44} y={66} flip />
      <Path d="M8 40 h10 l10 -10 v40 l-10 -10 h-10 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
    </G>
  ),
  问: () => (
    <G>
      <Place x={14} y={24} size={96}>
        <RinaArt />
      </Place>
      <Hand x={104} y={46} rotate={-8} color="#E9B48C" />
      <Path d="M100 64 L94 92" stroke="#1FA39A" strokeWidth={8} strokeLinecap="round" />
      <Bubble x={112} y={6} w={40} label="?" color={COLORS.red} />
    </G>
  ),
  回答: () => (
    <G>
      <Place x={-2} y={30} size={78}>
        <WangArt />
      </Place>
      <Bubble x={8} y={4} w={36} label="?" color={COLORS.sky} />
      <Place x={80} y={30} size={78}>
        <RinaArt />
      </Place>
      <Bubble x={110} y={4} w={40} label="!" color={COLORS.jade} />
    </G>
  ),
  听写: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Path d="M8 34 h10 l10 -10 v40 l-10 -10 h-10 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <SoundWaves x={30} y={44} />
      <Rect x={64} y={10} width={80} height={100} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      {['1', '2', '3'].map((n, i) => (
        <G key={n}>
          <SvgText x={74} y={38 + i * 26} fontSize={12} fontWeight="900" fill={COLORS.muted} fontFamily={FONT.ui}>
            {n}
          </SvgText>
          <Path d={`M84 ${40 + i * 26} h50`} stroke={COLORS.line} strokeWidth={2} />
        </G>
      ))}
      <SvgText x={100} y={37} fontSize={18} fontWeight="700" fill={INK} textAnchor="middle" fontFamily={FONT.hanzi}>
        人
      </SvgText>
      <Pencil x={128} y={68} rotate={30} />
    </G>
  ),

  难: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Path d="M10 108 L70 16 L94 52 L108 34 L150 108 Z" fill="#9C97A6" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M58 34 L70 16 L82 34 L76 30 L70 36 L64 30 Z" fill="#fff" stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
      <Path d="M70 16 v-12" stroke={INK} strokeWidth={2} />
      <Path d="M70 4 h12 v8 h-12 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.2} />
      <Circle cx={30} cy={90} r={6} fill="#E9B48C" stroke={INK} strokeWidth={1.4} />
      <Path d="M30 96 v10 M30 100 l8 -6" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <Path d="M40 80 q3 4 0 6 q-3 -2 0 -6" fill={COLORS.sky} stroke={INK} strokeWidth={1} />
    </G>
  ),
  明白: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Place x={4} y={28} size={92}>
        <RinaArt />
      </Place>
      <Bulb x={116} y={56} on />
      <Circle cx={140} cy={98} r={11} fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
      <Path d="M135 98 l4 4 l7 -8" stroke="#fff" strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  认真: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Place x={28} y={0} size={96}>
        <RinaArt />
      </Place>
      <Desk y={96} />
      <G transform="translate(26 78) scale(0.8)">
        <OpenBook x={0} y={0} />
      </G>
      <Pencil x={124} y={86} rotate={25} />
      <Rect x={124} y={10} width={30} height={36} rx={3} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <SvgText x={139} y={34} fontSize={13} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        100
      </SvgText>
      <Sparkle x={118} y={10} r={6} />
    </G>
  ),
  班: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Board x={40} y={8} w={80} h={30} label="三班" size={18} />
      {[0, 1, 2, 3].map((col) =>
        [0, 1].map((row) => (
          <G key={`${col}-${row}`}>
            <Circle
              cx={26 + col * 36}
              cy={62 + row * 30}
              r={9}
              fill={['#E9B48C', '#F3CFAE', '#E2AA80', '#F1C9A5'][(col + row) % 4]}
              stroke={INK}
              strokeWidth={1.6}
            />
            <Rect
              x={12 + col * 36}
              y={72 + row * 30}
              width={28}
              height={8}
              rx={2}
              fill="#C98B4E"
              stroke={INK}
              strokeWidth={1.4}
            />
          </G>
        )),
      )}
    </G>
  ),
  下课: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <School x={10} y={30} />
      <Clock hour={12} minute={0} part="hour" cx={128} cy={34} r={22} />
      <Path
        d="M108 92 h36 m-10 -10 l10 10 l-10 10"
        stroke={COLORS.jade}
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M106 64 q-6 -4 -4 -10 M150 64 q6 -4 4 -10"
        stroke={COLORS.red}
        strokeWidth={2.4}
        fill="none"
        strokeLinecap="round"
      />
    </G>
  ),
};
