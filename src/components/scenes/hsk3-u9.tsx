import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK3_U9_WORDS } from '../../content/vocab/hsk3-u9';
import { COLORS, FONT } from '../../theme';
import { FamilyArt, FamilyMember, LiArt, RinaArt } from '../characters';
import { Bubble, CalendarPage, Clock, Cup, INK, Place, Sparkle } from '../sceneKit';

/** Backdrop fills the 160×120 picture frame with a soft colour. */
function Backdrop(props: { fill: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.fill} />;
}

/** Thermometer draws a fever thermometer with the mercury up to `level` (0–1). */
function Thermometer(props: { x: number; y: number; level: number }) {
  const top = 60 - 50 * props.level;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={16} height={66} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Circle cx={8} cy={70} r={11} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Rect x={5} y={top} width={6} height={66 - top} fill={COLORS.red} />
      {[14, 26, 38, 50].map((y) => (
        <Path key={y} d={`M16 ${y} h5`} stroke={INK} strokeWidth={1.4} />
      ))}
    </G>
  );
}

/** HospitalBed draws a hospital bed seen from the side with a pillow and blanket. */
function HospitalBed(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={20} width={110} height={14} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M4 34 v20 M106 34 v20" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Path d="M0 0 v34 M110 10 v24" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Ellipse cx={18} cy={16} rx={14} ry={7} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Path d="M34 22 q10 -12 70 -6 v8 h-70 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.8} />
    </G>
  );
}

/** HospitalSign draws a small building with a red cross. */
function HospitalSign(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={0} y={10} width={60} height={60} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={22} y={20} width={16} height={36} fill={COLORS.red} />
      <Rect x={12} y={30} width={36} height={16} fill={COLORS.red} />
      <Rect x={22} y={56} width={16} height={14} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** Pill draws a two-colour capsule. */
function Pill(props: { x: number; y: number; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Path d="M10 0 h12 v20 h-12 a10 10 0 0 1 0 -20 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      <Path d="M22 0 h12 a10 10 0 0 1 0 20 h-12 Z" fill="#fff" stroke={INK} strokeWidth={1.8} />
    </G>
  );
}

/** Stethoscope draws a doctor's stethoscope. */
function Stethoscope(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M0 0 v18 q0 18 18 18 q18 0 18 -18 v-18" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path d="M18 36 v14 q0 12 14 12" stroke={INK} strokeWidth={3} fill="none" />
      <Circle cx={38} cy={62} r={8} fill="#C9CED6" stroke={INK} strokeWidth={2} />
    </G>
  );
}

/** Tooth draws one molar. */
function Tooth(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path
        d="M0 10 q0 -14 16 -10 q8 4 16 0 q16 -4 16 10 q0 18 -8 30 q-4 12 -8 10 q-4 -2 -4 -14 q0 -6 -4 -6 q-4 0 -4 6 q0 12 -4 14 q-4 2 -8 -10 q-8 -12 -8 -30 Z"
        fill="#fff"
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </G>
  );
}

/** HSK3_U9_SCENES draws every word taught in HSK 3 unit 9 (seeing a doctor). */
export const HSK3_U9_SCENES: Record<keyof typeof HSK3_U9_WORDS, () => ReactNode> = {
  感冒: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Place x={22} y={20} size={90}>
        <RinaArt />
      </Place>
      <Path d="M100 60 q10 -4 14 4 q8 -4 12 4 q-8 6 -26 -8 Z" fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Bubble x={98} y={12} w={52} label="！" />
    </G>
  ),
  发烧: () => (
    <G>
      <Backdrop fill={COLORS.redSoft} />
      <Place x={6} y={20} size={90}>
        <LiArt />
      </Place>
      <Thermometer x={110} y={18} level={0.9} />
      <Path d="M136 26 q6 -8 0 -14 M146 34 q6 -8 0 -14" stroke={COLORS.flame} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  最近: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Path d="M14 90 h132" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      {[24, 44, 64, 84, 104, 124].map((x, i) => (
        <Circle key={x} cx={x} cy={90} r={6} fill={i >= 3 ? COLORS.red : '#fff'} stroke={INK} strokeWidth={1.8} />
      ))}
      <Path d="M136 82 v16" stroke={INK} strokeWidth={3} />
      <Rect x={70} y={28} width={70} height={30} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M80 58 l-6 18 l18 -18" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M80 44 h50" stroke={COLORS.red} strokeWidth={4} strokeLinecap="round" />
    </G>
  ),
  前天: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Place x={8} y={14} size={70}>
        <CalendarPage month="" day="11" highlight="day" />
      </Place>
      <Place x={60} y={24} size={50}>
        <CalendarPage month="" day="12" highlight="none" />
      </Place>
      <Place x={106} y={24} size={50}>
        <CalendarPage month="" day="13" highlight="none" />
      </Place>
      <Path d="M30 100 q60 20 110 -6" stroke={INK} strokeWidth={2.4} fill="none" strokeDasharray="5 4" />
    </G>
  ),
  刚才: () => (
    <G>
      <Backdrop fill={COLORS.jadeSoft} />
      <Clock hour={3} minute={0} part="minute" cx={70} cy={60} r={40} />
      <Path d="M126 60 a20 20 0 1 0 -6 14" stroke={COLORS.jade} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Path d="M120 74 l-8 0 l6 -8" stroke={COLORS.jade} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  检查: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Place x={4} y={18} size={92}>
        <FamilyArt member={FamilyMember.Mum} />
      </Place>
      <Stethoscope x={96} y={20} />
      <Sparkle x={146} y={84} r={6} />
    </G>
  ),
  病人: () => (
    <G>
      <Backdrop fill={COLORS.jadeSoft} />
      <HospitalBed x={24} y={50} />
      <Circle cx={40} cy={58} r={10} fill="#F1C9A5" stroke={INK} strokeWidth={1.8} />
      <Path d="M36 56 h3 M43 56 h3" stroke={INK} strokeWidth={1.6} />
      <Path d="M122 20 h12 v12 h12 v12 h-12 v12 h-12 v-12 h-12 v-12 h12 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  腿: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Path d="M60 10 h40 v20 h-40 Z" fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M62 30 h14 v66 h-14 Z M84 30 h14 v66 h-14 Z" fill="#F1C9A5" stroke={INK} strokeWidth={2} />
      <Path d="M58 96 h20 v10 h-24 Z M82 96 h20 v10 h-16 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M108 50 l12 -6 M110 62 h14 M108 74 l12 6" stroke={COLORS.red} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  牙: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Tooth x={52} y={26} scale={1.2} />
      <Sparkle x={112} y={30} r={8} color="#fff" />
      <Sparkle x={46} y={24} r={6} color="#fff" />
    </G>
  ),
  常见: () => (
    <G>
      <Backdrop fill={COLORS.redSoft} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <G key={i}>
          <Circle cx={22 + (i % 3) * 30} cy={i < 3 ? 40 : 82} r={11} fill="#F1C9A5" stroke={INK} strokeWidth={1.6} />
          <Ellipse cx={30 + (i % 3) * 30} cy={i < 3 ? 46 : 88} rx={5} ry={3} fill="#fff" stroke={INK} strokeWidth={1.2} />
        </G>
      ))}
      <Thermometer x={124} y={20} level={0.7} />
    </G>
  ),
  需要: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Place x={6} y={20} size={90}>
        <RinaArt />
      </Place>
      <Bubble x={92} y={14} w={56} label="" />
      <Pill x={102} y={18} rotate={-10} />
      <Cup x={110} y={64} drink="water" />
    </G>
  ),
  应该: () => (
    <G>
      <Backdrop fill={COLORS.jadeSoft} />
      <Cup x={30} y={36} drink="water" scale={1.2} />
      <Cup x={78} y={42} drink="water" />
      <Circle cx={132} cy={40} r={16} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M124 40 l6 6 l10 -12" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  得_dei: () => (
    <G>
      <Backdrop fill={COLORS.redSoft} />
      <Place x={4} y={18} size={92}>
        <FamilyArt member={FamilyMember.Mum} />
      </Place>
      <Path d="M108 24 v30" stroke={COLORS.red} strokeWidth={9} strokeLinecap="round" />
      <Circle cx={108} cy={70} r={5} fill={COLORS.red} />
      <HospitalSign x={118} y={46} scale={0.6} />
    </G>
  ),
  该: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Clock hour={10} minute={0} part="hour" cx={50} cy={60} r={36} />
      <Pill x={100} y={44} rotate={-20} />
      <Path d="M108 82 h30" stroke={COLORS.red} strokeWidth={3} strokeLinecap="round" />
      <Bubble x={92} y={10} w={56} label="！" />
    </G>
  ),
  最好: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Path d="M20 86 h120" stroke={INK} strokeWidth={2} />
      <Path d="M24 86 v-40 h60 v40" fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M18 48 l36 -26 l36 26 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={44} y={62} width={20} height={24} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Path d="M108 50 l6 -12 l6 12 l13 1 l-10 8 l4 13 l-13 -7 l-11 7 l3 -13 l-10 -8 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
    </G>
  ),
  住院: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <HospitalBed x={36} y={54} />
      <Place x={14} y={20} size={58}>
        <FamilyArt member={FamilyMember.Dad} />
      </Place>
      <HospitalSign x={110} y={2} scale={0.6} />
    </G>
  ),
  出院: () => (
    <G>
      <Backdrop fill={COLORS.jadeSoft} />
      <HospitalSign x={10} y={20} scale={1.2} />
      <Path d="M88 70 h40 l-10 -10 M128 70 l-10 10" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Sparkle x={140} y={36} r={8} />
    </G>
  ),
  只能: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Path d="M30 30 h40 v70 h-40 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M90 30 h40 v70 h-40 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M100 40 l20 20 M120 40 l-20 20" stroke={COLORS.red} strokeWidth={4} strokeLinecap="round" />
      <Path d="M40 52 l8 8 l14 -16" stroke={COLORS.jade} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M100 76 h20 M40 76 h20" stroke={COLORS.muted} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  不行: () => (
    <G>
      <Backdrop fill={COLORS.redSoft} />
      <Circle cx={80} cy={60} r={38} fill="#fff" stroke={COLORS.red} strokeWidth={8} />
      <Path d="M54 86 l52 -52" stroke={COLORS.red} strokeWidth={8} />
      <Place x={52} y={30} size={56}>
        <RinaArt />
      </Place>
    </G>
  ),
  差不多: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Rect x={20} y={50} width={120} height={20} rx={10} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={20} y={50} width={106} height={20} rx={10} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <SvgText x={80} y={36} fontSize={20} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        ≈ 90%
      </SvgText>
    </G>
  ),
  健康: () => (
    <G>
      <Backdrop fill={COLORS.jadeSoft} />
      <Place x={30} y={18} size={92}>
        <LiArt />
      </Place>
      <Path d="M18 60 h14 M130 60 h14" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Rect x={10} y={50} width={8} height={20} rx={2} fill={COLORS.muted} stroke={INK} strokeWidth={1.6} />
      <Rect x={144} y={50} width={8} height={20} rx={2} fill={COLORS.muted} stroke={INK} strokeWidth={1.6} />
      <Path d="M126 24 q6 -8 12 0 q6 -8 12 0 q0 8 -12 16 q-12 -8 -12 -16 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  注意: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Path d="M80 14 l52 90 h-104 Z" fill={COLORS.gold} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <Path d="M80 46 v30" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <Circle cx={80} cy={90} r={5} fill={INK} />
    </G>
  ),
  小心: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Path d="M0 94 h160" stroke={COLORS.lineEdge} strokeWidth={3} />
      <Rect x={0} y={96} width={160} height={24} fill="#C9CED6" />
      <Path d="M10 108 h20 M50 108 h20 M90 108 h20 M130 108 h20" stroke="#fff" strokeWidth={3} />
      <Place x={6} y={20} size={76}>
        <RinaArt />
      </Place>
      <Path d="M96 70 h48 l-6 -16 h-30 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={90} y={68} width={60} height={18} rx={6} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Circle cx={104} cy={88} r={7} fill={INK} />
      <Circle cx={136} cy={88} r={7} fill={INK} />
      <Path d="M82 30 v16" stroke={COLORS.red} strokeWidth={5} strokeLinecap="round" />
      <Circle cx={82} cy={54} r={3} fill={COLORS.red} />
    </G>
  ),
  安全: () => (
    <G>
      <Backdrop fill={COLORS.jadeSoft} />
      <Path d="M80 14 l40 14 v28 q0 34 -40 50 q-40 -16 -40 -50 v-28 Z" fill={COLORS.jade} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      <Path d="M64 58 l12 12 l22 -24" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
};
