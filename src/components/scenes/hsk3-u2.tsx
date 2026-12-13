import type { ReactNode } from 'react';
import { Circle, G, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK3_U2_WORDS } from '../../content/vocab/hsk3-u2';
import { COLORS, FONT } from '../../theme';
import { Hand, INK, Sparkle } from '../sceneKit';

const SKIN = '#EDBE98';

/** Book draws a closed book standing face-on, with a title written on its cover. */
function Book(props: { x: number; y: number; w?: number; h?: number; color: string; title: string }) {
  const w = props.w ?? 50;
  const h = props.h ?? 66;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={w} height={h} rx={4} fill={props.color} stroke={INK} strokeWidth={2} />
      <Rect x={4} y={0} width={4} height={h} fill="#000" opacity={0.15} />
      <Rect x={12} y={12} width={w - 20} height={22} rx={3} fill="#fff" />
      <SvgText
        x={w / 2 + 2}
        y={29}
        fontSize={15}
        fontWeight="900"
        fill={INK}
        textAnchor="middle"
        fontFamily={FONT.hanzi}
      >
        {props.title}
      </SvgText>
    </G>
  );
}

/** OpenBook draws an open book with text lines; one page can carry a page number. */
function OpenBook(props: { x: number; y: number; page?: string; lines?: number }) {
  const lines = props.lines ?? 5;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M0 6 Q30 -2 60 8 Q90 -2 120 6 V76 Q90 68 60 78 Q30 68 0 76 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Line x1={60} y1={8} x2={60} y2={78} stroke={INK} strokeWidth={1.4} />
      {Array.from({ length: lines }, (_, i) => (
        <G key={i}>
          <Line
            x1={10}
            y1={18 + i * 10}
            x2={50}
            y2={18 + i * 10}
            stroke={COLORS.muted}
            strokeWidth={2}
            strokeLinecap="round"
          />
          <Line
            x1={70}
            y1={18 + i * 10}
            x2={110}
            y2={18 + i * 10}
            stroke={COLORS.muted}
            strokeWidth={2}
            strokeLinecap="round"
          />
        </G>
      ))}
      {props.page ? (
        <G>
          <Circle cx={100} cy={66} r={10} fill={COLORS.redSoft} stroke={COLORS.red} strokeWidth={2} />
          <SvgText
            x={100}
            y={71}
            fontSize={12}
            fontWeight="900"
            fill={COLORS.red}
            textAnchor="middle"
            fontFamily={FONT.ui}
          >
            {props.page}
          </SvgText>
        </G>
      ) : null}
    </G>
  );
}

/** Student draws a seated or standing student from the waist up behind a desk. */
function Student(props: { x: number; y: number; standing?: boolean; shirt: string; scarf?: boolean; hand?: boolean }) {
  const lift = props.standing ? -22 : 0;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <G transform={`translate(0 ${lift})`}>
        <Rect x={-16} y={0} width={32} height={34} rx={10} fill={props.shirt} stroke={INK} strokeWidth={1.6} />
        {props.scarf ? (
          <Path
            d="M-15 -8 Q-15 -30 0 -30 Q15 -30 15 -8 L17 8 Q0 14 -17 8 Z"
            fill="#B983D9"
            stroke={INK}
            strokeWidth={1.4}
          />
        ) : null}
        <Circle cx={0} cy={-14} r={props.scarf ? 10 : 13} fill={SKIN} stroke={INK} strokeWidth={1.6} />
        {props.scarf ? null : (
          <Path d="M-13 -16 Q-11 -29 0 -28 Q11 -29 13 -16 Q6 -22 0 -21 Q-7 -22 -13 -16 Z" fill="#2B2730" />
        )}
        <Circle cx={-4} cy={-13} r={1.6} fill={INK} />
        <Circle cx={4} cy={-13} r={1.6} fill={INK} />
        <Path d="M-3 -8 Q0 -6 3 -8" stroke={INK} strokeWidth={1.3} fill="none" />
        {props.hand ? <Hand x={22} y={-26} color={SKIN} /> : null}
      </G>
      <Rect x={-28} y={22} width={56} height={8} rx={2} fill="#C8955A" stroke={INK} strokeWidth={1.4} />
      <Path d="M-22 30 v16 M22 30 v16" stroke={INK} strokeWidth={2} />
    </G>
  );
}

/** Board draws a classroom blackboard with optional chalk text. */
function Board(props: { x: number; y: number; w: number; h: number; text?: string; size?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={props.w} height={props.h} rx={3} fill="#2F5D50" stroke="#8B5A2B" strokeWidth={4} />
      {props.text ? (
        <SvgText
          x={props.w / 2}
          y={props.h / 2 + (props.size ?? 18) / 3}
          fontSize={props.size ?? 18}
          fontWeight="700"
          fill="#fff"
          textAnchor="middle"
          fontFamily={FONT.hanzi}
        >
          {props.text}
        </SvgText>
      ) : null}
    </G>
  );
}

/** Pencil draws a yellow pencil from (x, y) pointing down-left at the given angle. */
function Pencil(props: { x: number; y: number; rotate?: number; len?: number }) {
  const len = props.len ?? 70;
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Rect x={0} y={-6} width={len} height={12} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Rect x={len} y={-6} width={10} height={12} fill={COLORS.redSoft} stroke={INK} strokeWidth={1.6} />
      <Path d="M0 -6 L-14 0 L0 6 Z" fill="#F1D3A8" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Path d="M-14 0 L-9 -2 L-9 2 Z" fill={INK} />
    </G>
  );
}

/** Sheet draws a sheet of paper with ruled lines and optional marks. */
function Sheet(props: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  lines?: number;
  ticks?: boolean;
  rotate?: number;
}) {
  const w = props.w ?? 70;
  const h = props.h ?? 88;
  const lines = props.lines ?? 6;
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Rect x={0} y={0} width={w} height={h} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      {Array.from({ length: lines }, (_, i) => (
        <G key={i}>
          <Line
            x1={props.ticks ? 22 : 10}
            y1={14 + i * 12}
            x2={w - 10}
            y2={14 + i * 12}
            stroke={COLORS.lineEdge}
            strokeWidth={2}
            strokeLinecap="round"
          />
          {props.ticks ? (
            <Path
              d={`M8 ${12 + i * 12} l3 3 l6 -6`}
              stroke={i === 3 ? COLORS.red : COLORS.jade}
              strokeWidth={2.2}
              fill="none"
              strokeLinecap="round"
            />
          ) : null}
        </G>
      ))}
    </G>
  );
}

/** Speech draws a rounded speech bubble with a tail pointing down-left or down-right. */
function Speech(props: {
  x: number;
  y: number;
  w: number;
  h?: number;
  fill?: string;
  right?: boolean;
  children?: ReactNode;
}) {
  const h = props.h ?? 30;
  const tail = props.right ? `M${props.w - 16} ${h - 1} l6 10 l-14 -10` : `M16 ${h - 1} l-6 10 l14 -10`;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={props.w} height={h} rx={12} fill={props.fill ?? '#fff'} stroke={INK} strokeWidth={1.6} />
      <Path d={tail} fill={props.fill ?? '#fff'} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      {props.children}
    </G>
  );
}

/** Han writes a hanzi label in the scene. */
function Han(props: { x: number; y: number; text: string; size?: number; color?: string }) {
  return (
    <SvgText
      x={props.x}
      y={props.y}
      fontSize={props.size ?? 18}
      fontWeight="900"
      fill={props.color ?? INK}
      textAnchor="middle"
      fontFamily={FONT.hanzi}
    >
      {props.text}
    </SvgText>
  );
}

/** Bulb draws a lit light bulb, the sign of an idea or of understanding. */
function Bulb(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 16;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Circle cx={0} cy={0} r={r} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Rect
        x={-r * 0.45}
        y={r - 2}
        width={r * 0.9}
        height={r * 0.6}
        rx={2}
        fill="#C9C4CC"
        stroke={INK}
        strokeWidth={1.4}
      />
      <Path
        d={`M0 ${-r - 6} v-5 M${-r - 4} ${-r * 0.4} l-5 -3 M${r + 4} ${-r * 0.4} l5 -3`}
        stroke={COLORS.goldEdge}
        strokeWidth={2.4}
        strokeLinecap="round"
      />
    </G>
  );
}

/** HSK3_U2_SCENES draws every word taught in HSK 3 unit 2 (class & homework). */
export const HSK3_U2_SCENES: Record<keyof typeof HSK3_U2_WORDS, () => ReactNode> = {
  课本: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Book x={38} y={22} w={58} h={78} color={COLORS.red} title="中文" />
      <Book x={86} y={34} w={44} h={66} color={COLORS.jade} title="1" />
    </G>
  ),
  课文: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <OpenBook x={20} y={22} lines={6} />
      <Rect x={26} y={26} width={48} height={10} rx={3} fill={COLORS.red} opacity={0.85} />
    </G>
  ),
  页: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <OpenBook x={20} y={22} page="10" />
    </G>
  ),
  节: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Rect x={22} y={14} width={116} height={92} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      {['8:00', '9:00', '10:00', '11:00'].map((t, i) => (
        <G key={t}>
          <SvgText x={34} y={36 + i * 20} fontSize={11} fontWeight="800" fill={COLORS.muted} fontFamily={FONT.ui}>
            {t}
          </SvgText>
          <Rect
            x={72}
            y={24 + i * 20}
            width={56}
            height={16}
            rx={4}
            fill={i < 2 ? COLORS.redSoft : COLORS.locked}
            stroke={i < 2 ? COLORS.red : COLORS.lockedEdge}
            strokeWidth={1.6}
          />
        </G>
      ))}
      <Han x={100} y={37} text="中文" size={11} color={COLORS.red} />
      <Han x={100} y={57} text="中文" size={11} color={COLORS.red} />
    </G>
  ),
  遍: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <OpenBook x={40} y={34} lines={4} page="1" />
      <Path
        d="M30 40 Q30 14 80 14 Q130 14 130 40"
        stroke={COLORS.jade}
        strokeWidth={3.2}
        fill="none"
        strokeLinecap="round"
      />
      <Path d="M130 44 l-7 -10 h14 Z" fill={COLORS.jade} />
      <SvgText x={80} y={30} fontSize={14} fontWeight="900" fill={COLORS.jade} textAnchor="middle" fontFamily={FONT.ui}>
        ×1
      </SvgText>
    </G>
  ),
  句子: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Rect x={14} y={42} width={132} height={36} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Han x={80} y={67} text="我是学生。" size={20} />
      <Path d="M22 86 H138" stroke={COLORS.sky} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  句: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Student x={34} y={74} shirt={COLORS.sky} />
      <Speech x={62} y={26} w={86} h={34}>
        <Han x={43} y={23} text="你好！" size={17} />
      </Speech>
      <SvgText
        x={105}
        y={84}
        fontSize={18}
        fontWeight="900"
        fill={COLORS.jade}
        textAnchor="middle"
        fontFamily={FONT.ui}
      >
        ×1
      </SvgText>
    </G>
  ),
  黑板: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#FFF3D6" />
      <Board x={20} y={16} w={120} h={70} text="汉字" size={26} />
      <Rect x={40} y={86} width={80} height={6} rx={2} fill="#8B5A2B" />
      <Rect x={96} y={80} width={12} height={5} rx={2} fill="#fff" />
    </G>
  ),
  站_stand: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Student x={42} y={68} shirt={COLORS.locked} />
      <Student x={112} y={68} standing shirt={COLORS.red} />
      <Path d="M140 70 v-30 m-7 7 l7 -7 l7 7" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  回答: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Student x={50} y={70} standing shirt={COLORS.red} scarf hand />
      <Speech x={84} y={18} w={64} h={34}>
        <Path d="M22 17 l7 7 l14 -14" stroke={COLORS.jade} strokeWidth={3.2} fill="none" strokeLinecap="round" />
      </Speech>
    </G>
  ),
  笔记: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Sheet x={30} y={14} w={90} h={94} lines={6} />
      <Han x={58} y={34} text="汉字" size={14} color={COLORS.sky} />
      <Path d="M44 52 h50 M44 64 h40 M44 76 h56" stroke={COLORS.sky} strokeWidth={2.4} strokeLinecap="round" />
      <Pencil x={118} y={88} rotate={-40} len={40} />
    </G>
  ),
  笔记本: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Rect x={46} y={14} width={72} height={92} rx={6} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Circle key={i} cx={46} cy={24 + i * 15} r={4} fill="#fff" stroke={INK} strokeWidth={1.6} />
      ))}
      <Rect x={60} y={30} width={46} height={18} rx={3} fill="#fff" />
    </G>
  ),
  记: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Speech x={14} y={12} w={70} h={30}>
        <SvgText x={35} y={20} fontSize={13} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
          123…
        </SvgText>
      </Speech>
      <Sheet x={66} y={40} w={74} h={68} lines={4} />
      <SvgText x={96} y={58} fontSize={13} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        123…
      </SvgText>
      <Pencil x={132} y={96} rotate={-40} len={36} />
    </G>
  ),
  铅笔: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Pencil x={34} y={70} rotate={-18} len={92} />
    </G>
  ),
  清楚: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Rect x={14} y={24} width={60} height={60} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Han x={44} y={66} text="字" size={34} color={COLORS.muted} />
      <Rect x={14} y={24} width={60} height={60} rx={8} fill="#fff" opacity={0.6} />
      <Rect x={86} y={24} width={60} height={60} rx={8} fill="#fff" stroke={COLORS.jade} strokeWidth={3} />
      <Han x={116} y={66} text="字" size={34} />
      <Path d="M108 96 l6 6 l12 -12" stroke={COLORS.jade} strokeWidth={3.2} fill="none" strokeLinecap="round" />
    </G>
  ),
  词典: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Book x={44} y={16} w={72} h={90} color={COLORS.sky} title="词典" />
      <Path d="M58 64 h44 M58 74 h44 M58 84 h30" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" opacity={0.7} />
    </G>
  ),
  字典: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Book x={44} y={16} w={72} h={90} color={COLORS.red} title="字典" />
      <Han x={82} y={84} text="字" size={26} color="#fff" />
    </G>
  ),
  查: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <OpenBook x={14} y={34} lines={5} />
      <Circle cx={100} cy={52} r={22} fill="#fff" fillOpacity={0.6} stroke={INK} strokeWidth={3} />
      <Han x={100} y={60} text="词" size={22} color={COLORS.red} />
      <Path d="M116 68 L140 94" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    </G>
  ),
  怎样: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Rect x={20} y={28} width={60} height={60} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Han x={50} y={70} text="字" size={34} />
      <Path d="M86 58 h18" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Path d="M104 58 l-7 -6 v12 Z" fill={INK} />
      <Circle cx={128} cy={58} r={20} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <SvgText x={128} y={68} fontSize={28} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.ui}>
        ?
      </SvgText>
    </G>
  ),
  明白: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Student x={60} y={78} shirt={COLORS.red} scarf />
      <Bulb x={112} y={38} />
      <Sparkle x={140} y={70} />
    </G>
  ),
  作业: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Sheet x={44} y={12} w={76} h={96} lines={6} ticks />
      <Pencil x={124} y={98} rotate={-50} len={36} />
    </G>
  ),
  练习: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Rect x={18} y={20} width={124} height={80} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <G key={i}>
          <Rect
            x={24 + (i % 4) * 30}
            y={28 + Math.floor(i / 4) * 34}
            width={26}
            height={28}
            fill="none"
            stroke={COLORS.redSoft}
            strokeWidth={1.6}
          />
          <Han
            x={37 + (i % 4) * 30}
            y={49 + Math.floor(i / 4) * 34}
            text="中"
            size={20}
            color={i < 6 ? INK : COLORS.lockedEdge}
          />
        </G>
      ))}
    </G>
  ),
  难题: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.redSoft} />
      <Sheet x={20} y={18} w={70} h={86} lines={2} />
      <SvgText x={55} y={92} fontSize={46} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        ?
      </SvgText>
      <Circle cx={120} cy={62} r={22} fill={SKIN} stroke={INK} strokeWidth={2} />
      <Path d="M110 58 l6 2 M130 58 l-6 2" stroke={INK} strokeWidth={2} strokeLinecap="round" />
      <Path d="M112 74 Q120 68 128 74" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
      <Path d="M138 44 q4 6 0 9 q-4 -3 0 -9 Z" fill={COLORS.sky} />
    </G>
  ),
  对话: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Student x={34} y={80} shirt={COLORS.red} scarf />
      <Student x={126} y={80} shirt={COLORS.sky} />
      <Speech x={14} y={10} w={64} h={28} fill={COLORS.redSoft}>
        <Han x={32} y={20} text="你好！" size={14} />
      </Speech>
      <Speech x={82} y={34} w={64} h={28} fill={COLORS.skySoft} right>
        <Han x={32} y={20} text="你好！" size={14} />
      </Speech>
    </G>
  ),
  纸: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Sheet x={38} y={22} w={70} h={86} lines={0} rotate={-8} />
      <Sheet x={54} y={14} w={70} h={86} lines={0} rotate={6} />
    </G>
  ),
};
