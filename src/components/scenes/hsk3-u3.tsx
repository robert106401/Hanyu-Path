import type { ReactNode } from 'react';
import { Circle, G, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK3_U3_WORDS } from '../../content/vocab/hsk3-u3';
import { COLORS, FONT } from '../../theme';
import { Clock, INK, School, Sparkle } from '../sceneKit';

const SKIN = '#EDBE98';

/** Txt writes a label in the scene; hanzi labels use the hanzi font. */
function Txt(props: { x: number; y: number; text: string; size?: number; color?: string; hanzi?: boolean }) {
  return (
    <SvgText
      x={props.x}
      y={props.y}
      fontSize={props.size ?? 16}
      fontWeight="900"
      fill={props.color ?? INK}
      textAnchor="middle"
      fontFamily={props.hanzi ? FONT.hanzi : FONT.ui}
    >
      {props.text}
    </SvgText>
  );
}

/** Kid draws a student from the waist up; mood changes the mouth and adds sweat. */
function Kid(props: {
  x: number;
  y: number;
  shirt: string;
  mood?: 'happy' | 'sad' | 'focus' | 'tired';
  glasses?: boolean;
  scale?: number;
}) {
  const mood = props.mood ?? 'happy';
  const mouth = {
    happy: 'M-5 7 Q0 11 5 7',
    sad: 'M-5 10 Q0 6 5 10',
    focus: 'M-4 8 H4',
    tired: 'M-4 9 Q0 6 4 9',
  }[mood];
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={-20} y={18} width={40} height={36} rx={12} fill={props.shirt} stroke={INK} strokeWidth={1.6} />
      <Circle cx={0} cy={0} r={18} fill={SKIN} stroke={INK} strokeWidth={1.6} />
      <Path d="M-18 -2 Q-16 -20 0 -19 Q16 -20 18 -2 Q9 -11 0 -10 Q-10 -11 -18 -2 Z" fill="#2B2730" />
      <Circle cx={-6} cy={1} r={2} fill={INK} />
      <Circle cx={6} cy={1} r={2} fill={INK} />
      {props.glasses ? (
        <G>
          <Circle cx={-6} cy={1} r={5} fill="none" stroke={INK} strokeWidth={1.4} />
          <Circle cx={6} cy={1} r={5} fill="none" stroke={INK} strokeWidth={1.4} />
          <Line x1={-1} y1={1} x2={1} y2={1} stroke={INK} strokeWidth={1.4} />
        </G>
      ) : null}
      <Path d={mouth} stroke={INK} strokeWidth={1.6} fill="none" strokeLinecap="round" />
      {mood === 'tired' || mood === 'sad' ? <Path d="M16 -14 q4 6 0 9 q-4 -3 0 -9 Z" fill={COLORS.sky} /> : null}
    </G>
  );
}

/** ScoreCard draws a marked test paper with a big score in a circle. */
function ScoreCard(props: { x: number; y: number; score: string; color: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={70} height={88} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      {[0, 1, 2, 3].map((i) => (
        <Line key={i} x1={10} y1={50 + i * 9} x2={60} y2={50 + i * 9} stroke={COLORS.lineEdge} strokeWidth={2} />
      ))}
      <Circle cx={35} cy={26} r={18} fill="none" stroke={props.color} strokeWidth={3} />
      <Txt x={35} y={33} text={props.score} size={18} color={props.color} />
    </G>
  );
}

/** Arrow draws a thick arrow from (x1, y1) to (x2, y2). */
function Arrow(props: { x1: number; y1: number; x2: number; y2: number; color: string }) {
  const a = Math.atan2(props.y2 - props.y1, props.x2 - props.x1);
  const head = (d: number) => `${props.x2 - 10 * Math.cos(a + d)} ${props.y2 - 10 * Math.sin(a + d)}`;
  return (
    <G>
      <Line
        x1={props.x1}
        y1={props.y1}
        x2={props.x2}
        y2={props.y2}
        stroke={props.color}
        strokeWidth={4}
        strokeLinecap="round"
      />
      <Path
        d={`M${head(0.5)} L${props.x2} ${props.y2} L${head(-0.5)}`}
        stroke={props.color}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
      />
    </G>
  );
}

/** Bars draws a small bar chart; the highlighted bar is drawn in red. */
function Bars(props: { x: number; y: number; heights: readonly number[]; highlight?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Line x1={0} y1={0} x2={props.heights.length * 24 + 6} y2={0} stroke={INK} strokeWidth={2} />
      {props.heights.map((h, i) => (
        <Rect
          key={i}
          x={6 + i * 24}
          y={-h}
          width={18}
          height={h}
          rx={3}
          fill={i === props.highlight ? COLORS.red : COLORS.sky}
          stroke={INK}
          strokeWidth={1.4}
        />
      ))}
    </G>
  );
}

/** Shelf draws a bookshelf full of coloured books. */
function Shelf(props: { x: number; y: number; w: number; rows: number }) {
  const colors = [COLORS.red, COLORS.sky, COLORS.gold, COLORS.jade, COLORS.flame];
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={props.w} height={props.rows * 24 + 6} fill="#C8955A" stroke={INK} strokeWidth={1.6} />
      {Array.from({ length: props.rows }, (_, r) =>
        Array.from({ length: Math.floor((props.w - 6) / 9) }, (_, i) => (
          <Rect
            key={`${r}-${i}`}
            x={4 + i * 9}
            y={4 + r * 24 + (i % 3)}
            width={7}
            height={20 - (i % 3)}
            fill={colors[(i + r) % colors.length]}
          />
        )),
      )}
    </G>
  );
}

/** HSK3_U3_SCENES draws every word taught in HSK 3 unit 3 (study habits & grades). */
export const HSK3_U3_SCENES: Record<keyof typeof HSK3_U3_WORDS, () => ReactNode> = {
  成绩: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <ScoreCard x={20} y={16} score="95" color={COLORS.red} />
      <ScoreCard x={70} y={20} score="88" color={COLORS.red} />
      <Sparkle x={140} y={24} r={8} />
    </G>
  ),
  数学: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Rect x={16} y={16} width={128} height={74} rx={4} fill="#2F5D50" stroke="#8B5A2B" strokeWidth={4} />
      <Txt x={80} y={50} text="1 + 2 = 3" size={20} color="#fff" />
      <Txt x={80} y={78} text="5 × 4 = 20" size={16} color="#fff" />
      <Rect x={50} y={90} width={60} height={6} rx={2} fill="#8B5A2B" />
    </G>
  ),
  差: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.redSoft} />
      <ScoreCard x={22} y={16} score="45" color={COLORS.red} />
      <Kid x={122} y={58} shirt={COLORS.locked} mood="sad" />
      <Arrow x1={104} y1={20} x2={104} y2={44} color={COLORS.red} />
    </G>
  ),
  难: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.redSoft} />
      <Path d="M10 110 L96 14 L150 110 Z" fill="#B7A99A" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M80 32 L96 14 L110 38 Z" fill="#fff" />
      <Circle cx={40} cy={86} r={7} fill={SKIN} stroke={INK} strokeWidth={1.6} />
      <Path d="M40 93 l-6 14 M40 93 l8 12 M40 96 l10 -6" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <Path d="M50 76 q4 6 0 9 q-4 -3 0 -9 Z" fill={COLORS.sky} />
    </G>
  ),
  容易: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Rect x={14} y={24} width={78} height={44} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Txt x={53} y={53} text="1 + 1" size={20} />
      <Kid x={122} y={58} shirt={COLORS.jade} mood="happy" />
      <Path d="M30 86 l8 8 l16 -16" stroke={COLORS.jade} strokeWidth={4} fill="none" strokeLinecap="round" />
    </G>
  ),
  只_zhi: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Rect
          key={i}
          x={14 + i * 28}
          y={48}
          width={22}
          height={30}
          rx={4}
          fill={i === 2 ? COLORS.red : '#fff'}
          stroke={INK}
          strokeWidth={1.6}
          opacity={i === 2 ? 1 : 0.35}
        />
      ))}
      <Circle cx={80} cy={63} r={24} fill="none" stroke={COLORS.red} strokeWidth={3} />
      <Txt x={80} y={34} text="1" size={20} color={COLORS.red} />
    </G>
  ),
  复习: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Path
        d="M30 40 Q30 90 80 90 Q130 90 130 40 Q130 16 80 16"
        stroke={COLORS.jade}
        strokeWidth={3.2}
        fill="none"
        strokeLinecap="round"
      />
      <Path d="M80 16 l10 -7 v14 Z" fill={COLORS.jade} />
      <Rect x={52} y={36} width={56} height={40} rx={4} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Rect x={60} y={44} width={40} height={12} rx={2} fill="#fff" />
    </G>
  ),
  认真: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Kid x={64} y={46} shirt={COLORS.sky} mood="focus" glasses />
      <Rect x={20} y={96} width={120} height={8} rx={2} fill="#C8955A" stroke={INK} strokeWidth={1.4} />
      <Rect x={84} y={84} width={40} height={12} rx={2} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Path d="M96 40 l10 -4 M98 50 l12 0" stroke={COLORS.gold} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  努力: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Kid x={80} y={58} shirt={COLORS.red} mood="tired" />
      <Path
        d="M58 80 Q44 70 46 54 M102 80 Q116 70 114 54"
        stroke={INK}
        strokeWidth={6}
        strokeLinecap="round"
        fill="none"
      />
      <Circle cx={46} cy={50} r={7} fill={SKIN} stroke={INK} strokeWidth={1.6} />
      <Circle cx={114} cy={50} r={7} fill={SKIN} stroke={INK} strokeWidth={1.6} />
      <Sparkle x={30} y={28} />
      <Sparkle x={132} y={26} />
    </G>
  ),
  简单: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Circle cx={50} cy={60} r={22} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Rect x={92} y={38} width={44} height={44} rx={4} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Path d="M60 100 l8 8 l16 -16" stroke={COLORS.jade} strokeWidth={4} fill="none" strokeLinecap="round" />
    </G>
  ),
  必须: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.redSoft} />
      <Path d="M80 14 L140 104 H20 Z" fill={COLORS.gold} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      <Txt x={80} y={92} text="!" size={52} />
    </G>
  ),
  一定: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Circle cx={80} cy={60} r={36} fill="#fff" stroke={COLORS.jade} strokeWidth={4} />
      <Path d="M62 60 l12 12 l24 -24" stroke={COLORS.jade} strokeWidth={6} fill="none" strokeLinecap="round" />
      <Txt x={80} y={112} text="100%" size={13} color={COLORS.jade} />
    </G>
  ),
  外语: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Kid x={42} y={66} shirt={COLORS.sky} />
      <Rect x={72} y={18} width={74} height={40} rx={14} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Path d="M80 57 l-8 10 l16 -10" fill="#fff" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Txt x={109} y={45} text="Hello" size={16} color={COLORS.sky} />
    </G>
  ),
  语言: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      {[
        { x: 14, y: 16, t: 'Halo', c: COLORS.red },
        { x: 86, y: 16, t: '你好', c: COLORS.jade },
        { x: 14, y: 66, t: 'Hello', c: COLORS.sky },
        { x: 86, y: 66, t: 'Hola', c: COLORS.flame },
      ].map((b) => (
        <G key={b.t}>
          <Rect x={b.x} y={b.y} width={60} height={34} rx={12} fill="#fff" stroke={INK} strokeWidth={1.6} />
          <Txt x={b.x + 30} y={b.y + 23} text={b.t} size={14} color={b.c} hanzi={b.t === '你好'} />
        </G>
      ))}
    </G>
  ),
  方法: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      {[0, 1, 2].map((i) => (
        <G key={i}>
          <Rect
            x={20 + i * 40}
            y={86 - i * 26}
            width={40}
            height={20 + i * 26}
            fill="#fff"
            stroke={INK}
            strokeWidth={1.6}
          />
          <Txt x={40 + i * 40} y={102 - i * 26} text={String(i + 1)} size={14} color={COLORS.jade} />
        </G>
      ))}
      <Circle cx={128} cy={30} r={12} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Rect x={123} y={41} width={10} height={7} rx={2} fill="#C9C4CC" stroke={INK} strokeWidth={1.2} />
    </G>
  ),
  才: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Rect x={18} y={20} width={48} height={86} rx={3} fill="#C8955A" stroke={INK} strokeWidth={2} />
      <Circle cx={58} cy={64} r={3} fill={INK} />
      <Kid x={98} y={58} shirt={COLORS.red} />
      <Path d="M126 30 h18 M130 40 h14 M134 50 h10" stroke={COLORS.muted} strokeWidth={2.4} strokeLinecap="round" />
    </G>
  ),
  只有: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Rect x={92} y={50} width={46} height={44} rx={6} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Path d="M100 50 V38 a15 15 0 0 1 30 0 V50" stroke={INK} strokeWidth={4} fill="none" />
      <Circle cx={115} cy={68} r={5} fill={INK} />
      <Circle cx={34} cy={70} r={12} fill="none" stroke={COLORS.red} strokeWidth={5} />
      <Path d="M46 70 H80 M70 70 v8 M76 70 v6" stroke={COLORS.red} strokeWidth={5} strokeLinecap="round" />
    </G>
  ),
  水平: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Rect x={60} y={10} width={40} height={100} rx={20} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={64} y={50} width={32} height={56} rx={16} fill={COLORS.sky} />
      <Path d="M48 50 h64" stroke={COLORS.red} strokeWidth={3} />
      {[30, 50, 70, 90].map((y) => (
        <Line key={y} x1={100} y1={y} x2={108} y2={y} stroke={INK} strokeWidth={1.6} />
      ))}
    </G>
  ),
  提高: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Bars x={24} y={104} heights={[20, 36, 52, 76]} highlight={3} />
      <Arrow x1={30} y1={70} x2={112} y2={20} color={COLORS.jade} />
    </G>
  ),
  越: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      {[0, 1, 2, 3].map((i) => (
        <Circle
          key={i}
          cx={28 + i * 34}
          cy={88 - i * 18}
          r={8 + i * 5}
          fill={COLORS.gold}
          stroke={INK}
          strokeWidth={1.6}
        />
      ))}
      <Path d="M20 106 Q90 100 146 30" stroke={COLORS.red} strokeWidth={2.4} strokeDasharray="5 4" fill="none" />
    </G>
  ),
  只要: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Circle cx={40} cy={60} r={22} fill="#fff" stroke={COLORS.jade} strokeWidth={3} />
      <Path d="M30 60 l7 7 l14 -14" stroke={COLORS.jade} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Arrow x1={70} y1={60} x2={96} y2={60} color={INK} />
      <Path
        d="M124 34 L131 52 L150 53 L135 65 L140 84 L124 73 L108 84 L113 65 L98 53 L117 52 Z"
        fill={COLORS.gold}
        stroke={INK}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
    </G>
  ),
  常用: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Rect x={44} y={20} width={72} height={86} rx={4} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      {[0, 1, 2, 3].map((i) => (
        <Rect
          key={i}
          x={56 + i * 14}
          y={10}
          width={8}
          height={18}
          fill={[COLORS.gold, COLORS.jade, COLORS.sky, COLORS.flame][i]}
          stroke={INK}
          strokeWidth={1}
        />
      ))}
      <Rect x={54} y={40} width={52} height={20} rx={3} fill="#fff" />
      <Txt x={80} y={55} text="★★★" size={13} color={COLORS.goldEdge} />
    </G>
  ),
  初中: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <School x={70} y={22} />
      <Rect x={0} y={104} width={160} height={16} fill="#9BCB8B" />
      <Kid x={38} y={66} shirt="#FFFFFF" />
      <Rect x={22} y={84} width={32} height={20} rx={3} fill="#4F6D8F" />
      <Rect x={52} y={86} width={14} height={20} rx={4} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  迟到: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.redSoft} />
      <Clock hour={8} minute={20} part="none" cx={118} cy={46} r={28} />
      <Circle cx={44} cy={52} r={12} fill={SKIN} stroke={INK} strokeWidth={1.6} />
      <Path
        d="M44 64 l-4 20 M40 84 l-12 14 M40 84 l12 12 M42 70 l-14 6 M42 70 l14 -4"
        stroke={INK}
        strokeWidth={3}
        strokeLinecap="round"
      />
      <Path d="M14 60 h12 M10 72 h14 M16 84 h8" stroke={COLORS.muted} strokeWidth={2.4} strokeLinecap="round" />
      <Path d="M56 40 q4 6 0 9 q-4 -3 0 -9 Z" fill={COLORS.sky} />
    </G>
  ),
  图书馆: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Shelf x={14} y={20} w={132} rows={3} />
      <Rect x={14} y={98} width={132} height={8} fill="#8B5A2B" />
    </G>
  ),
  用: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Rect x={24} y={70} width={112} height={38} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M40 92 q10 -12 20 0 t20 0 t20 0" stroke={COLORS.sky} strokeWidth={2.4} fill="none" />
      <G transform="rotate(-35 100 60)">
        <Rect x={96} y={18} width={10} height={64} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
        <Path d="M96 82 L101 94 L106 82 Z" fill="#F1D3A8" stroke={INK} strokeWidth={1.4} />
      </G>
      <Circle cx={112} cy={56} r={11} fill={SKIN} stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  有用: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Rect x={36} y={22} width={64} height={80} rx={4} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Rect x={46} y={34} width={44} height={16} rx={2} fill="#fff" />
      <Circle cx={112} cy={40} r={20} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Path d="M102 40 l7 7 l13 -13" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
    </G>
  ),
};
