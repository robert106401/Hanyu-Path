import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK2_U1_WORDS } from '../../content/vocab/hsk2-u1';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt, WangArt } from '../characters';
import { Hand, INK, Place, Pointer, School, Sparkle } from '../sceneKit';

const SKIN = '#EDBE98';

/** HairStyle lists the hair shapes a Figure can have, so one drawing covers kids and grandparents. */
const HairStyle = { Short: 'short', Bun: 'bun', Pigtails: 'pigtails', Thin: 'thin' } as const;
type HairStyle = (typeof HairStyle)[keyof typeof HairStyle];

/**
 * Figure draws a standing person with feet at (x, y) and the given height,
 * so heights can be compared side by side.
 */
function Figure(props: { x: number; y: number; h: number; shirt: string; hair: string; style: HairStyle }) {
  const s = props.h / 100;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${s}) translate(-20 -100)`}>
      <Rect x={10} y={66} width={8} height={34} rx={3} fill="#4A4552" />
      <Rect x={22} y={66} width={8} height={34} rx={3} fill="#4A4552" />
      <Rect x={6} y={32} width={28} height={38} rx={10} fill={props.shirt} stroke={INK} strokeWidth={1.6} />
      <Circle cx={20} cy={18} r={14} fill={SKIN} stroke={INK} strokeWidth={1.6} />
      {props.style === HairStyle.Short && <Path d="M6 16 Q8 2 20 3 Q32 2 34 16 Q26 9 20 10 Q12 9 6 16 Z" fill={props.hair} />}
      {props.style === HairStyle.Thin && <Path d="M8 12 Q20 0 32 12 Q26 7 20 8 Q14 7 8 12 Z" fill={props.hair} />}
      {props.style === HairStyle.Bun && (
        <G>
          <Circle cx={20} cy={2} r={6} fill={props.hair} />
          <Path d="M6 16 Q8 3 20 4 Q32 3 34 16 Q28 8 20 9 Q12 8 6 16 Z" fill={props.hair} />
        </G>
      )}
      {props.style === HairStyle.Pigtails && (
        <G>
          <Path d="M6 16 Q8 2 20 3 Q32 2 34 16 Q26 9 20 10 Q12 9 6 16 Z" fill={props.hair} />
          <Circle cx={4} cy={20} r={5} fill={props.hair} />
          <Circle cx={36} cy={20} r={5} fill={props.hair} />
        </G>
      )}
      <Circle cx={15} cy={19} r={1.8} fill={INK} />
      <Circle cx={25} cy={19} r={1.8} fill={INK} />
      <Path d="M16 25 Q20 28 24 25" stroke={INK} strokeWidth={1.4} fill="none" strokeLinecap="round" />
    </G>
  );
}

/** Desk draws a small school desk seen from the front. */
function Desk(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={30} height={6} rx={1.5} fill="#C8955A" stroke={INK} strokeWidth={1.4} />
      <Path d="M4 6 v14 M26 6 v14" stroke={INK} strokeWidth={2} />
    </G>
  );
}

/** Blackboard draws the board at the front of a classroom with chalk marks. */
function Blackboard(props: { x: number; y: number; w: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={props.w} height={36} rx={3} fill="#2F5D50" stroke="#8B5A2B" strokeWidth={4} />
      <Path d="M10 12 h24 M10 22 h40 M60 12 h18" stroke="#fff" strokeWidth={2} strokeLinecap="round" opacity={0.8} />
    </G>
  );
}

/** NameCard draws a card with two character boxes; the surname box can be highlighted. */
function NameCard(props: { x: number; y: number; first: string; second: string; highlight: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={96} height={56} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect
        x={8}
        y={8}
        width={38}
        height={40}
        rx={6}
        fill={props.highlight ? COLORS.redSoft : COLORS.locked}
        stroke={props.highlight ? COLORS.red : INK}
        strokeWidth={props.highlight ? 3 : 1.4}
      />
      <Rect x={50} y={8} width={38} height={40} rx={6} fill={COLORS.locked} stroke={INK} strokeWidth={1.4} />
      <SvgText x={27} y={38} fontSize={26} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.hanzi}>
        {props.first}
      </SvgText>
      <SvgText x={69} y={38} fontSize={26} fontWeight="900" fill={COLORS.muted} textAnchor="middle" fontFamily={FONT.hanzi}>
        {props.second}
      </SvgText>
    </G>
  );
}

/** HSK2_U1_SCENES draws every word taught in HSK 2 unit 1 (new term & names). */
export const HSK2_U1_SCENES: Record<keyof typeof HSK2_U1_WORDS, () => ReactNode> = {
  开学: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Path d="M8 22 Q80 44 152 22" stroke={INK} strokeWidth={1.4} fill="none" />
      {[20, 44, 68, 92, 116, 140].map((x, i) => (
        <Path
          key={x}
          d={`M${x - 7} ${25 + Math.sin((x / 160) * Math.PI) * 12} l7 12 l7 -12 Z`}
          fill={[COLORS.red, COLORS.gold, COLORS.jade][i % 3]}
          stroke={INK}
          strokeWidth={1}
        />
      ))}
      <School x={38} y={36} />
      <Path d="M0 106 h160 v0 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#9BCB8B" />
      <Figure x={20} y={112} h={44} shirt={COLORS.sky} hair="#2B2730" style={HairStyle.Short} />
      <Figure x={140} y={112} h={42} shirt={COLORS.red} hair="#3A2A22" style={HairStyle.Pigtails} />
      <Sparkle x={140} y={52} />
    </G>
  ),
  教室: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#FFF3D6" />
      <Blackboard x={30} y={12} w={100} />
      {[0, 1].map((row) => [0, 1, 2].map((col) => <Desk key={`${row}-${col}`} x={20 + col * 44} y={66 + row * 26} />))}
    </G>
  ),
  班: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Rect x={58} y={8} width={44} height={26} rx={5} fill="#fff" stroke={INK} strokeWidth={2} />
      <SvgText x={80} y={28} fontSize={20} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        2
      </SvgText>
      <Rect
        x={12}
        y={44}
        width={136}
        height={68}
        rx={34}
        fill="#fff"
        stroke={COLORS.jade}
        strokeWidth={3}
        strokeDasharray="6 5"
      />
      <Figure x={40} y={104} h={52} shirt={COLORS.sky} hair="#2B2730" style={HairStyle.Short} />
      <Figure x={66} y={104} h={50} shirt={COLORS.red} hair="#3A2A22" style={HairStyle.Pigtails} />
      <Figure x={94} y={104} h={54} shirt={COLORS.gold} hair="#2B2730" style={HairStyle.Short} />
      <Figure x={120} y={104} h={50} shirt="#7A4FA3" hair="#3A2A22" style={HairStyle.Bun} />
    </G>
  ),
  间: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Rect x={14} y={24} width={132} height={76} fill="#fff" stroke={INK} strokeWidth={2.4} />
      <Path d="M58 24 v76 M102 24 v76" stroke={INK} strokeWidth={2.4} />
      <Rect x={60} y={26} width={40} height={72} fill={COLORS.redSoft} />
      <Path d="M70 100 v-12 a10 10 0 0 1 20 0 v12" fill="none" stroke={COLORS.red} strokeWidth={2} />
      <Circle cx={80} cy={56} r={14} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <SvgText x={80} y={62} fontSize={17} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.ui}>
        1
      </SvgText>
    </G>
  ),
  位: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.goldSoft} />
      <Place x={58} y={18} size={92}>
        <WangArt />
      </Place>
      <Place x={-4} y={36} size={76}>
        <RinaArt />
      </Place>
      <Pointer x={50} y={66} />
      <Sparkle x={140} y={22} />
      <Sparkle x={128} y={10} r={4} />
    </G>
  ),
  姓: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <NameCard x={32} y={20} first="李" second="明" highlight />
      <Path d="M51 84 v16" stroke={COLORS.red} strokeWidth={3} strokeLinecap="round" />
      <Path d="M44 94 l7 8 l7 -8" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Place x={96} y={60} size={56}>
        <LiArt />
      </Place>
    </G>
  ),
  高: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Path d="M10 110 h140" stroke={INK} strokeWidth={2} />
      <Figure x={56} y={110} h={100} shirt={COLORS.sky} hair="#2B2730" style={HairStyle.Short} />
      <Figure x={96} y={110} h={62} shirt={COLORS.gold} hair="#3A2A22" style={HairStyle.Short} />
      <Path
        d="M130 100 v-80 M120 32 l10 -12 l10 12"
        stroke={COLORS.red}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  ),
  王: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.redSoft} />
      <Place x={30} y={4} size={100}>
        <WangArt />
      </Place>
      <Path d="M44 90 h72 l8 22 h-88 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <SvgText x={80} y={110} fontSize={20} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.hanzi}>
        王
      </SvgText>
    </G>
  ),
  姓名: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Rect x={30} y={10} width={84} height={102} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={40} y={20} width={22} height={26} rx={3} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.4} />
      <Circle cx={51} cy={30} r={5} fill={COLORS.sky} />
      <Path d="M70 26 h34" stroke={COLORS.red} strokeWidth={4} strokeLinecap="round" />
      <Path d="M70 38 h28 M40 60 h64 M40 74 h64 M40 88 h48" stroke={COLORS.locked} strokeWidth={4} strokeLinecap="round" />
      <G transform="translate(118 30) rotate(35)">
        <Rect x={0} y={0} width={8} height={50} rx={2} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
        <Path d="M0 50 l4 10 l4 -10 Z" fill={INK} />
      </G>
    </G>
  ),
  名: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      {[0, 1, 2, 3, 4].map((i) => (
        <G key={i}>
          <Figure
            x={22 + i * 29}
            y={104}
            h={58}
            shirt={[COLORS.sky, COLORS.red, COLORS.gold, COLORS.jade, '#7A4FA3'][i]}
            hair={i % 2 ? '#3A2A22' : '#2B2730'}
            style={i % 2 ? HairStyle.Pigtails : HairStyle.Short}
          />
          <Circle cx={22 + i * 29} cy={28} r={9} fill="#fff" stroke={INK} strokeWidth={1.4} />
          <SvgText x={22 + i * 29} y={33} fontSize={12} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
            {i + 1}
          </SvgText>
        </G>
      ))}
    </G>
  ),
  介绍: () => (
    <G>
      <Circle cx={80} cy={60} r={54} fill={COLORS.jadeSoft} />
      <Place x={54} y={26} size={64}>
        <RinaArt />
      </Place>
      <Place x={-2} y={36} size={66}>
        <LiArt />
      </Place>
      <Place x={100} y={34} size={66} flip>
        <WangArt />
      </Place>
      <Hand x={66} y={102} rotate={-90} color="#E9B48C" />
      <Path d="M96 20 q10 -8 20 0" stroke={COLORS.jade} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  个子: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Rect x={96} y={8} width={22} height={104} fill="#fff" stroke={INK} strokeWidth={2} />
      {Array.from({ length: 10 }, (_, i) => (
        <Line key={i} x1={96} x2={i % 2 ? 104 : 110} y1={14 + i * 10} y2={14 + i * 10} stroke={INK} strokeWidth={1.4} />
      ))}
      <Figure x={66} y={112} h={84} shirt={COLORS.sky} hair="#2B2730" style={HairStyle.Short} />
      <Path d="M54 28 h70" stroke={COLORS.red} strokeWidth={2.4} strokeDasharray="5 4" />
    </G>
  ),
  长: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Rect x={14} y={30} width={132} height={20} rx={10} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Rect x={14} y={78} width={44} height={20} rx={10} fill={COLORS.locked} stroke={INK} strokeWidth={2} />
      <Path
        d="M18 18 h124 M18 18 l8 -6 M18 18 l8 6 M142 18 l-8 -6 M142 18 l-8 6"
        stroke={INK}
        strokeWidth={2.4}
        fill="none"
        strokeLinecap="round"
      />
    </G>
  ),
  眼睛: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Path d="M20 60 Q80 10 140 60 Q80 110 20 60 Z" fill="#fff" stroke={INK} strokeWidth={3} />
      <Circle cx={80} cy={60} r={22} fill="#6B4A2E" stroke={INK} strokeWidth={2} />
      <Circle cx={80} cy={60} r={10} fill={INK} />
      <Circle cx={74} cy={54} r={4} fill="#fff" />
      <Path
        d="M36 40 l-6 -8 M58 28 l-3 -10 M80 24 v-10 M102 28 l3 -10 M124 40 l6 -8"
        stroke={INK}
        strokeWidth={3}
        strokeLinecap="round"
      />
    </G>
  ),
  头: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Path d="M46 120 Q48 88 80 86 Q112 88 114 120 Z" fill={COLORS.sky} />
      <Circle cx={80} cy={54} r={36} fill={COLORS.redSoft} stroke={COLORS.red} strokeWidth={4} strokeDasharray="7 5" />
      <Circle cx={80} cy={54} r={28} fill={SKIN} stroke={INK} strokeWidth={2} />
      <Path d="M52 50 Q54 24 80 24 Q106 24 108 50 Q96 36 80 38 Q64 36 52 50 Z" fill="#2B2730" />
      <Circle cx={70} cy={56} r={3} fill={INK} />
      <Circle cx={90} cy={56} r={3} fill={INK} />
      <Path d="M72 68 Q80 74 88 68" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
    </G>
  ),
  爷爷: () => (
    <G>
      <Circle cx={80} cy={60} r={54} fill={COLORS.skySoft} />
      <Figure x={74} y={112} h={98} shirt="#8B5A2B" hair="#E5E0D8" style={HairStyle.Thin} />
      <Path d="M104 112 V64 q0 -8 -8 -8" stroke={INK} strokeWidth={3.4} fill="none" strokeLinecap="round" />
    </G>
  ),
  奶奶: () => (
    <G>
      <Circle cx={80} cy={60} r={54} fill={COLORS.redSoft} />
      <Figure x={80} y={112} h={96} shirt="#C2477A" hair="#E5E0D8" style={HairStyle.Bun} />
      <Path d="M100 76 q14 -2 16 10 q-2 10 -14 8" fill="none" stroke={INK} strokeWidth={2} />
      <Rect x={104} y={78} width={18} height={18} rx={4} fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  男孩儿: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.skySoft} />
      <Figure x={80} y={110} h={86} shirt={COLORS.sky} hair="#2B2730" style={HairStyle.Short} />
      <Circle cx={118} cy={98} r={12} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M108 92 l20 12 M118 86 v24" stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  女孩儿: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.redSoft} />
      <Figure x={80} y={110} h={86} shirt={COLORS.red} hair="#3A2A22" style={HairStyle.Pigtails} />
      <Path d="M114 30 c-5 -7 -14 -2 -9 5 l9 8 l9 -8 c5 -7 -4 -12 -9 -5 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  小孩儿: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Path d="M0 108 h160" stroke={INK} strokeWidth={2} />
      <Figure x={50} y={108} h={96} shirt="#3E7CC4" hair="#2B2730" style={HairStyle.Short} />
      <Figure x={96} y={108} h={46} shirt={COLORS.gold} hair="#3A2A22" style={HairStyle.Short} />
      <Circle cx={124} cy={100} r={8} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Ellipse cx={96} cy={110} rx={14} ry={2} fill={INK} opacity={0.15} />
    </G>
  ),
};
