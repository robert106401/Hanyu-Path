import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK2_U5_WORDS } from '../../content/vocab/hsk2-u5';
import { COLORS, FONT } from '../../theme';
import { FamilyArt, FamilyMember, LiArt, RinaArt } from '../characters';
import { Bubble, Hand, INK, Place, Sparkle } from '../sceneKit';

const SKIN = '#E9B48C';

/** Pose sets the limb angles (degrees from straight down) of a SportsFigure. */
type Pose = { armL: number; armR: number; legL: number; legR: number };

const POSE = {
  run: { armL: -55, armR: 60, legL: -35, legR: 40 },
  kick: { armL: -60, armR: 45, legL: 0, legR: 80 },
  dance: { armL: -150, armR: 140, legL: -15, legR: 25 },
} as const satisfies Record<string, Pose>;

/** Limb draws one arm or leg as a rounded stroke swung by angle degrees. */
function Limb(props: { x: number; y: number; length: number; angle: number; color: string; width: number }) {
  const rad = (props.angle * Math.PI) / 180;
  const x2 = props.x + Math.sin(rad) * props.length;
  const y2 = props.y + Math.cos(rad) * props.length;
  return <Path d={`M${props.x} ${props.y} L${x2} ${y2}`} stroke={props.color} strokeWidth={props.width} strokeLinecap="round" />;
}

/** SportsFigure draws a small full-body person in a pose, so action words show movement, not just a face. */
function SportsFigure(props: { x: number; y: number; pose: Pose; shirt: string; hair?: string; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Limb x={-4} y={26} length={24} angle={props.pose.legL} color="#3B4A6B" width={7} />
      <Limb x={4} y={26} length={24} angle={props.pose.legR} color="#3B4A6B" width={7} />
      <Rect x={-9} y={0} width={18} height={28} rx={7} fill={props.shirt} stroke={INK} strokeWidth={1.6} />
      <Limb x={-8} y={4} length={18} angle={props.pose.armL} color={SKIN} width={5} />
      <Limb x={8} y={4} length={18} angle={props.pose.armR} color={SKIN} width={5} />
      <Circle cx={0} cy={-10} r={10} fill={SKIN} stroke={INK} strokeWidth={1.6} />
      <Path d="M-10 -12 Q-8 -22 0 -22 Q8 -22 10 -12 Q4 -17 -10 -12 Z" fill={props.hair ?? '#24212B'} />
      <Path d="M-3 -6 Q0 -3 3 -6" stroke={INK} strokeWidth={1.4} fill="none" strokeLinecap="round" />
    </G>
  );
}

/** Speed draws three motion lines trailing to the left of a moving thing. */
function Speed(props: { x: number; y: number; color?: string }) {
  return (
    <G stroke={props.color ?? COLORS.sky} strokeWidth={3} strokeLinecap="round">
      <Path d={`M${props.x} ${props.y} h-18`} />
      <Path d={`M${props.x - 4} ${props.y + 10} h-22`} />
      <Path d={`M${props.x} ${props.y + 20} h-16`} />
    </G>
  );
}

/** Football draws a black-and-white football. */
function Football(props: { x: number; y: number; r: number }) {
  const s = props.r / 20;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${s})`}>
      <Circle cx={0} cy={0} r={20} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M0 -7 L7 -2 L4 6 L-4 6 L-7 -2 Z" fill={INK} />
      <Path d="M0 -7 V-19 M7 -2 L18 -6 M4 6 L10 16 M-4 6 L-10 16 M-7 -2 L-18 -6" stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** Basketball draws an orange basketball with its seams. */
function Basketball(props: { x: number; y: number; r: number }) {
  const s = props.r / 20;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${s})`}>
      <Circle cx={0} cy={0} r={20} fill="#F28C28" stroke={INK} strokeWidth={2} />
      <Path d="M-20 0 H20 M0 -20 V20 M-14 -14 Q-4 0 -14 14 M14 -14 Q4 0 14 14" stroke={INK} strokeWidth={1.6} fill="none" />
    </G>
  );
}

/** Water draws a pool surface with waves across the bottom of the scene. */
function Water(props: { top: number }) {
  return (
    <G>
      <Rect x={0} y={props.top} width={160} height={120 - props.top} fill="#7CC7F2" />
      <Path
        d={`M0 ${props.top} q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0`}
        stroke="#fff"
        strokeWidth={3}
        fill="none"
      />
    </G>
  );
}

/** WeekTicks draws seven day boxes with the given days ticked, to show how often something happens. */
function WeekTicks(props: { ticked: readonly number[]; icon: (x: number, y: number) => ReactNode }) {
  return (
    <G>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const x = 12 + i * 20;
        const on = props.ticked.includes(i);
        return (
          <G key={i}>
            <Rect
              x={x}
              y={70}
              width={17}
              height={22}
              rx={4}
              fill={on ? COLORS.jadeSoft : '#fff'}
              stroke={INK}
              strokeWidth={1.4}
            />
            {on && (
              <Path d={`M${x + 4} ${81} l3 4 l6 -8`} stroke={COLORS.jade} strokeWidth={2.6} fill="none" strokeLinecap="round" />
            )}
          </G>
        );
      })}
      {props.icon(80, 34)}
    </G>
  );
}

/** HSK2_U5_SCENES draws every word taught in HSK 2 unit 5 (sports & hobbies). */
export const HSK2_U5_SCENES: Record<keyof typeof HSK2_U5_WORDS, () => ReactNode> = {
  爱好: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.redSoft} />
      <Path d="M80 104 C20 66 34 18 80 44 C126 18 140 66 80 104 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Basketball x={34} y={30} r={14} />
      <Football x={128} y={30} r={14} />
      <Path d="M70 54 v24 M70 54 l16 -4 v22" stroke="#fff" strokeWidth={3.4} fill="none" strokeLinecap="round" />
      <Circle cx={66} cy={78} r={5} fill="#fff" />
      <Circle cx={82} cy={72} r={5} fill="#fff" />
    </G>
  ),
  运动: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Path d="M0 100 h160 v6 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#9BCB8B" />
      <SportsFigure x={52} y={48} pose={POSE.run} shirt={COLORS.sky} />
      <Speed x={30} y={50} />
      <Basketball x={118} y={84} r={14} />
      <Football x={136} y={52} r={11} />
    </G>
  ),
  打: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Basketball x={80} y={84} r={22} />
      <Hand x={80} y={36} rotate={180} color={SKIN} />
      <Path d="M58 60 l-10 -6 M102 60 l10 -6 M80 58 v-2" stroke={COLORS.red} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  球: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Ellipse cx={80} cy={106} rx={34} ry={6} fill="#000" opacity={0.12} />
      <Circle cx={80} cy={60} r={40} fill="#fff" stroke={INK} strokeWidth={2.4} />
      <Path d="M80 20 Q50 60 80 100 L80 20 Z" fill={COLORS.red} />
      <Path d="M80 20 Q110 60 80 100 L80 20 Z" fill={COLORS.gold} />
      <Path d="M42 50 Q80 70 118 50 L120 64 Q80 84 40 64 Z" fill={COLORS.sky} opacity={0.85} />
      <Circle cx={80} cy={60} r={40} fill="none" stroke={INK} strokeWidth={2.4} />
    </G>
  ),
  篮球: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Rect x={96} y={12} width={50} height={36} rx={3} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={112} y={26} width={18} height={14} fill="none" stroke={COLORS.red} strokeWidth={2} />
      <Ellipse cx={121} cy={48} rx={16} ry={4} fill="none" stroke={COLORS.red} strokeWidth={3} />
      <Path d="M106 48 l6 18 h18 l6 -18 M113 48 l4 18 M129 48 l-4 18" stroke={INK} strokeWidth={1.2} fill="none" />
      <Basketball x={60} y={70} r={30} />
      <Path d="M88 40 q10 -10 18 -4" stroke={COLORS.muted} strokeWidth={2} strokeDasharray="4 4" fill="none" />
    </G>
  ),
  足球: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#9BCB8B" />
      <Path d="M80 0 V120" stroke="#fff" strokeWidth={3} opacity={0.7} />
      <Circle cx={80} cy={60} r={30} fill="none" stroke="#fff" strokeWidth={3} opacity={0.7} />
      <Football x={80} y={60} r={28} />
    </G>
  ),
  踢: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Path d="M0 100 h160 v6 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#9BCB8B" />
      <SportsFigure x={58} y={46} pose={POSE.kick} shirt={COLORS.sky} />
      <Football x={112} y={62} r={13} />
      <Path d="M92 66 l8 -2 M90 56 l8 2" stroke={COLORS.red} strokeWidth={3} strokeLinecap="round" />
      <Speed x={150} y={50} color={COLORS.jade} />
    </G>
  ),
  跑: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Path d="M0 100 h160 v6 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#E7C9A0" />
      <SportsFigure x={92} y={48} pose={POSE.run} shirt={COLORS.gold} scale={1.15} />
      <Speed x={66} y={46} color={COLORS.flame} />
    </G>
  ),
  跑步: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Circle cx={130} cy={26} r={14} fill={COLORS.gold} />
      <Path d="M0 92 h160 v28 h-160 Z" fill="#E3735E" />
      <Path d="M0 104 h160" stroke="#fff" strokeWidth={2} strokeDasharray="10 8" />
      <SportsFigure x={56} y={52} pose={POSE.run} shirt="#1FA39A" hair="#17867F" />
      <SportsFigure x={104} y={56} pose={POSE.run} shirt={COLORS.sky} scale={0.85} />
    </G>
  ),
  经常: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <WeekTicks ticked={[0, 1, 2, 3, 4, 5]} icon={(x, y) => <Football x={x} y={y} r={20} />} />
    </G>
  ),
  有时: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <WeekTicks ticked={[1, 5]} icon={(x, y) => <SportsFigure x={x} y={y - 10} pose={POSE.run} shirt="#1FA39A" scale={0.8} />} />
    </G>
  ),
  游: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Water top={62} />
      <Circle cx={76} cy={60} r={11} fill={SKIN} stroke={INK} strokeWidth={1.6} />
      <Path d="M65 58 Q66 46 76 46 Q86 46 87 58 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Path d="M88 62 Q104 36 118 54" stroke={SKIN} strokeWidth={6} fill="none" strokeLinecap="round" />
      <Path d="M40 72 q6 -4 12 0 M104 80 q6 -4 12 0" stroke="#fff" strokeWidth={2.4} fill="none" />
    </G>
  ),
  游泳: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#7CC7F2" />
      {[30, 60, 90].map((y) => (
        <Path key={y} d={`M0 ${y} H160`} stroke={COLORS.red} strokeWidth={3} strokeDasharray="6 6" />
      ))}
      <Circle cx={60} cy={45} r={9} fill={SKIN} stroke={INK} strokeWidth={1.4} />
      <Path d="M51 43 Q52 34 60 34 Q68 34 69 43 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.2} />
      <Path d="M70 46 Q82 26 94 42" stroke={SKIN} strokeWidth={5} fill="none" strokeLinecap="round" />
      <Circle cx={108} cy={76} r={9} fill={SKIN} stroke={INK} strokeWidth={1.4} />
      <Path d="M99 74 Q100 65 108 65 Q116 65 117 74 Z" fill="#1FA39A" stroke={INK} strokeWidth={1.2} />
      <Path d="M98 78 Q86 58 74 72" stroke={SKIN} strokeWidth={5} fill="none" strokeLinecap="round" />
    </G>
  ),
  跳舞: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#EFE3FA" />
      <Place x={36} y={18} size={90}>
        <FamilyArt member={FamilyMember.Sister} />
      </Place>
      <SportsFigure x={128} y={62} pose={POSE.dance} shirt="#2DB36B" hair="#3A2A22" scale={0.8} />
      <Path d="M18 30 v18 M18 30 l10 -3 v16" stroke="#7A4FA3" strokeWidth={2.6} fill="none" strokeLinecap="round" />
      <Circle cx={15} cy={48} r={4} fill="#7A4FA3" />
      <Circle cx={25} cy={44} r={4} fill="#7A4FA3" />
      <Sparkle x={140} y={20} r={7} />
    </G>
  ),
  得: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <SportsFigure x={52} y={62} pose={POSE.run} shirt={COLORS.sky} />
      <Speed x={30} y={62} />
      <Bubble x={74} y={16} w={80} label="跑得快" hanzi color={COLORS.jade} />
      <Path
        d="M100 80 l8 10 l20 -24"
        stroke={COLORS.jade}
        strokeWidth={6}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  ),
  快: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.redSoft} />
      <Path d="M24 92 A56 56 0 0 1 136 92" fill="#fff" stroke={INK} strokeWidth={2.4} />
      <Path d="M100 50 A56 56 0 0 1 136 92 H118 A38 38 0 0 0 92 64 Z" fill={COLORS.red} opacity={0.8} />
      <Path d="M80 92 L122 58" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Circle cx={80} cy={92} r={7} fill={INK} />
      <Speed x={34} y={20} color={COLORS.red} />
    </G>
  ),
  慢: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Path d="M0 96 h160 v10 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#9BCB8B" />
      <Path d="M34 96 h76 q14 0 16 -14 q-12 4 -18 -2" fill="#C9E39A" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M118 82 l4 -18 M126 82 l8 -16" stroke={INK} strokeWidth={2} strokeLinecap="round" />
      <Circle cx={122} cy={63} r={3} fill={INK} />
      <Circle cx={134} cy={65} r={3} fill={INK} />
      <Circle cx={74} cy={70} r={28} fill="#D9925B" stroke={INK} strokeWidth={2} />
      <Path d="M74 70 m0 -4 a4 4 0 1 1 -4 4 a10 10 0 1 1 10 10 a16 16 0 1 1 -16 -16" stroke={INK} strokeWidth={2} fill="none" />
    </G>
  ),
  比: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Path d="M0 100 h160 v6 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#E3735E" />
      <SportsFigure x={112} y={54} pose={POSE.run} shirt={COLORS.sky} />
      <SportsFigure x={46} y={58} pose={POSE.run} shirt="#1FA39A" hair="#17867F" scale={0.9} />
      <SvgText x={80} y={36} fontSize={30} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        {'>'}
      </SvgText>
      <Rect x={140} y={40} width={4} height={60} fill={INK} />
    </G>
  ),
  地: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Path d="M0 100 h160 v6 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#9BCB8B" />
      <Place x={6} y={30} size={62}>
        <LiArt />
      </Place>
      <Place x={58} y={30} size={62}>
        <RinaArt />
      </Place>
      <Football x={132} y={86} r={12} />
      <Bubble x={86} y={8} w={68} label="高兴地" hanzi color={COLORS.red} />
      <Sparkle x={124} y={58} r={6} />
    </G>
  ),
};
