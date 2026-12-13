import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK2_U8_WORDS } from '../../content/vocab/hsk2-u8';
import { COLORS, FONT } from '../../theme';
import { FamilyArt, FamilyMember, RinaArt } from '../characters';
import { Apple, Clock, Hand, House, INK, Place, Sparkle } from '../sceneKit';

/** Sun draws a round sun with short rays. */
function Sun(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 18;
  return (
    <G>
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return (
          <Path
            key={i}
            d={`M${props.x + Math.cos(a) * (r + 5)} ${props.y + Math.sin(a) * (r + 5)} L${props.x + Math.cos(a) * (r + 13)} ${props.y + Math.sin(a) * (r + 13)}`}
            stroke={COLORS.flame}
            strokeWidth={3.4}
            strokeLinecap="round"
          />
        );
      })}
      <Circle cx={props.x} cy={props.y} r={r} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
    </G>
  );
}

/** Cloud draws a puffy cloud whose left edge starts at x; grey clouds read as overcast. */
function Cloud(props: { x: number; y: number; scale?: number; color?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path
        d="M10 30 a14 14 0 0 1 6 -26 a18 18 0 0 1 32 -4 a14 14 0 0 1 22 12 a10 10 0 0 1 0 18 Z"
        fill={props.color ?? '#fff'}
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </G>
  );
}

/** Drops draws slanted raindrops starting at each given x under a cloud. */
function Drops(props: { xs: readonly number[]; y: number; length?: number }) {
  const length = props.length ?? 12;
  return (
    <G>
      {props.xs.map((x, i) => (
        <Path
          key={i}
          d={`M${x} ${props.y + (i % 2) * 10} l-4 ${length}`}
          stroke={COLORS.sky}
          strokeWidth={3.4}
          strokeLinecap="round"
        />
      ))}
    </G>
  );
}

/** PillBottle draws a medicine bottle with a cross on its label. */
function PillBottle(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={4} y={0} width={36} height={12} rx={3} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Rect x={0} y={12} width={44} height={56} rx={8} fill="#FFB25B" stroke={INK} strokeWidth={2} />
      <Rect x={6} y={26} width={32} height={28} rx={4} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Path d="M22 31 v18 M13 40 h18" stroke={COLORS.jade} strokeWidth={5} strokeLinecap="round" />
    </G>
  );
}

/** Pill draws one two-tone capsule. */
function Pill(props: { x: number; y: number; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Path d="M0 0 h10 v12 h-10 a6 6 0 0 1 0 -12 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Path d="M10 0 h10 a6 6 0 0 1 0 12 h-10 Z" fill="#fff" stroke={INK} strokeWidth={1.4} />
    </G>
  );
}

/** ReasonResult shows rain leading to staying at home, lighting up the reason or the result. */
function ReasonResult(props: { lit: 'reason' | 'result' }) {
  const reason = props.lit === 'reason';
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Rect
        x={8}
        y={18}
        width={62}
        height={84}
        rx={12}
        fill={reason ? COLORS.goldSoft : '#fff'}
        stroke={reason ? COLORS.gold : COLORS.line}
        strokeWidth={reason ? 4 : 2}
      />
      <Cloud x={14} y={34} scale={0.72} color="#C9CED6" />
      <Drops xs={[26, 38, 50]} y={62} />
      <Path
        d="M76 60 h12 M84 52 l8 8 l-8 8"
        stroke={INK}
        strokeWidth={3.4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Rect
        x={94}
        y={18}
        width={58}
        height={84}
        rx={12}
        fill={reason ? '#fff' : COLORS.goldSoft}
        stroke={reason ? COLORS.line : COLORS.gold}
        strokeWidth={reason ? 2 : 4}
      />
      <House x={102} y={40} scale={0.5} heart />
    </G>
  );
}

/** HSK2_U8_SCENES draws every word taught in HSK 2 unit 8 (weather & health). */
export const HSK2_U8_SCENES: Record<keyof typeof HSK2_U8_WORDS, () => ReactNode> = {
  晴: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#BFE4FF" />
      <Sun x={80} y={54} r={24} />
      <Path d="M0 96 h160 v10 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#9BCB8B" />
    </G>
  ),
  阴: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#DDE2E8" />
      <Cloud x={14} y={22} scale={1.1} color="#B4BBC6" />
      <Cloud x={66} y={44} scale={1.2} color="#9AA2AE" />
      <Path d="M0 100 h160 v6 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#8DA58A" />
    </G>
  ),
  可能: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Sun x={44} y={44} r={16} />
      <Cloud x={52} y={34} scale={1.1} color="#C9CED6" />
      <Drops xs={[74, 92]} y={76} />
      <Circle cx={128} cy={30} r={16} fill="#fff" stroke={INK} strokeWidth={2} />
      <SvgText x={128} y={37} fontSize={20} fontWeight="900" fill={COLORS.sky} textAnchor="middle" fontFamily={FONT.ui}>
        ?
      </SvgText>
    </G>
  ),
  快要: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#DDE2E8" />
      <Cloud x={8} y={22} scale={1.1} color="#8E96A3" />
      <Path d="M44 72 q-5 8 0 12 q5 -4 0 -12 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.2} />
      <Clock hour={7} minute={55} part="minute" cx={118} cy={74} r={30} />
    </G>
  ),
  已经: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#DDE2E8" />
      <Cloud x={12} y={16} scale={1.1} color="#8E96A3" />
      <Drops xs={[28, 44, 60, 76]} y={56} length={16} />
      <Drops xs={[34, 52, 70]} y={84} length={14} />
      <Circle cx={128} cy={70} r={20} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M118 70 l7 7 l13 -14" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  身体: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Circle cx={80} cy={24} r={12} fill="#F1C9A5" stroke={INK} strokeWidth={2} />
      <Rect x={66} y={38} width={28} height={40} rx={10} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Path d="M66 44 l-16 22 M94 44 l16 22" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <Path d="M74 78 l-4 30 M86 78 l4 30" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <Path d="M80 52 c-4 -6 -12 -1 -6 5 l6 6 l6 -6 c6 -6 -2 -11 -6 -5 Z" fill={COLORS.red} />
      <Sparkle x={36} y={30} r={7} />
      <Sparkle x={126} y={36} r={6} />
    </G>
  ),
  舒服: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Rect x={14} y={70} width={132} height={30} rx={10} fill="#9BD3B0" stroke={INK} strokeWidth={2} />
      <Rect x={18} y={52} width={44} height={26} rx={10} fill="#fff" stroke={INK} strokeWidth={2} />
      <Place x={24} y={20} size={70}>
        <RinaArt />
      </Place>
      <SvgText x={120} y={44} fontSize={18} fontWeight="900" fill={COLORS.muted} fontFamily={FONT.ui}>
        ~
      </SvgText>
      <Sparkle x={108} y={30} r={7} />
    </G>
  ),
  手: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.goldSoft} />
      <G transform="translate(80 60) scale(3)">
        <Hand x={0} y={0} />
      </G>
    </G>
  ),
  疼: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.redSoft} />
      <G transform="translate(80 60) scale(3)">
        <Hand x={0} y={0} />
      </G>
      <Rect
        x={60}
        y={66}
        width={40}
        height={14}
        rx={4}
        fill="#fff"
        stroke={INK}
        strokeWidth={1.6}
        transform="rotate(-12 80 73)"
      />
      <Path
        d="M30 30 l10 6 M26 52 l12 0 M126 28 l-10 8 M132 50 l-12 2"
        stroke={COLORS.red}
        strokeWidth={3.4}
        strokeLinecap="round"
      />
    </G>
  ),
  累: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#E4E1F2" />
      <G transform="rotate(10 60 70)">
        <Place x={14} y={26} size={86}>
          <FamilyArt member={FamilyMember.Sister} />
        </Place>
      </G>
      <SvgText x={108} y={46} fontSize={22} fontWeight="900" fill={COLORS.sky} fontFamily={FONT.ui}>
        Z
      </SvgText>
      <SvgText x={124} y={30} fontSize={16} fontWeight="900" fill={COLORS.sky} fontFamily={FONT.ui}>
        z
      </SvgText>
      <Rect x={112} y={66} width={30} height={24} rx={3} fill="none" stroke={INK} strokeWidth={2} />
      <Rect x={115} y={80} width={6} height={7} fill={COLORS.bad} />
      <Rect x={142} y={73} width={4} height={10} fill={INK} />
    </G>
  ),
  药: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.jadeSoft} />
      <PillBottle x={44} y={22} scale={1.1} />
      <Pill x={100} y={70} rotate={-20} />
      <Pill x={106} y={92} rotate={10} />
      <Circle cx={128} cy={60} r={7} fill="#fff" stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  药店: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Rect x={26} y={40} width={108} height={70} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={20} y={26} width={120} height={16} rx={4} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Rect x={68} y={6} width={24} height={24} rx={4} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Path d="M80 10 v16 M72 18 h16" stroke={COLORS.jade} strokeWidth={5} strokeLinecap="round" />
      <Rect x={36} y={54} width={40} height={30} fill={COLORS.jadeSoft} stroke={INK} strokeWidth={1.6} />
      <PillBottle x={46} y={58} scale={0.36} />
      <Rect x={92} y={60} width={28} height={50} fill={COLORS.sky} stroke={INK} strokeWidth={1.8} />
      <Circle cx={114} cy={86} r={2} fill={INK} />
    </G>
  ),
  因为: () => <ReasonResult lit="reason" />,
  所以: () => <ReasonResult lit="result" />,
  一会儿: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Clock hour={3} minute={0} part="none" cx={80} cy={62} r={46} />
      <Path d="M80 26 A36 36 0 0 1 98 31 L80 62 Z" fill={COLORS.sky} opacity={0.5} />
    </G>
  ),
  坏: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill="#EFE6D8" />
      <Apple x={80} y={68} r={34} />
      <Circle cx={66} cy={66} r={9} fill="#7A5230" />
      <Circle cx={92} cy={80} r={7} fill="#7A5230" />
      <Circle cx={88} cy={56} r={5} fill="#7A5230" />
      <Path d="M118 30 q6 -6 10 0 M124 20 q4 -4 8 0" stroke={INK} strokeWidth={1.6} fill="none" />
      <Ellipse cx={122} cy={34} rx={3} ry={2} fill={INK} />
    </G>
  ),
};
