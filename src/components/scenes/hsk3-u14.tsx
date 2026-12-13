import type { ReactNode } from 'react';
import { Circle, G, Path, Rect } from 'react-native-svg';
import type { HSK3_U14_WORDS } from '../../content/vocab/hsk3-u14';
import { COLORS } from '../../theme';
import { FamilyArt, FamilyMember, LiArt, RinaArt, WangArt } from '../characters';
import { Bubble, Hand, INK, Place, Sparkle } from '../sceneKit';

/** Backdrop fills the 160×120 picture box with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.skySoft} />;
}

/** Phone draws an upright smartphone with its top-left corner at x,y. */
function Phone(props: { x: number; y: number; scale?: number; rotate?: number; color?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0}) scale(${props.scale ?? 1})`}>
      <Rect x={0} y={0} width={26} height={46} rx={5} fill={INK} />
      <Rect x={3} y={5} width={20} height={34} rx={2} fill={props.color ?? COLORS.skySoft} />
      <Circle cx={13} cy={42.5} r={1.8} fill="#fff" />
    </G>
  );
}

/** Envelope draws a closed letter envelope with its top-left corner at x,y. */
function Envelope(props: { x: number; y: number; scale?: number; open?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      {props.open && <Rect x={8} y={-22} width={48} height={36} rx={2} fill="#fff" stroke={INK} strokeWidth={1.6} />}
      {props.open && <Path d="M16 -12 h32 M16 -4 h24" stroke={COLORS.lineEdge} strokeWidth={3} strokeLinecap="round" />}
      <Rect x={0} y={0} width={64} height={42} rx={3} fill="#FCE7B8" stroke={INK} strokeWidth={2} />
      <Path
        d={props.open ? 'M0 0 l32 -18 l32 18' : 'M0 0 l32 24 l32 -24'}
        fill="none"
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Rect x={48} y={6} width={10} height={10} fill={COLORS.red} />
    </G>
  );
}

/** Bag draws a school bag with its top-left corner at x,y. */
function Bag(props: { x: number; y: number; scale?: number; color?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M14 6 q16 -18 32 0" stroke={INK} strokeWidth={3} fill="none" />
      <Rect x={0} y={4} width={60} height={50} rx={12} fill={props.color ?? COLORS.sky} stroke={INK} strokeWidth={2} />
      <Rect x={14} y={28} width={32} height={18} rx={4} fill="#fff" opacity={0.5} stroke={INK} strokeWidth={1.4} />
    </G>
  );
}

/** Question draws a big red question mark centred at x,y. */
function Question(props: { x: number; y: number; scale?: number; color?: string }) {
  const c = props.color ?? COLORS.red;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M-8 -10 q0 -12 10 -12 q10 0 10 10 q0 8 -9 11 v6" stroke={c} strokeWidth={5} fill="none" strokeLinecap="round" />
      <Circle cx={3} cy={16} r={3.4} fill={c} />
    </G>
  );
}

/** Sweat draws a blue drop of worry beside a face. */
function Sweat(props: { x: number; y: number }) {
  return <Path d={`M${props.x} ${props.y} q-6 9 0 12 q6 -3 0 -12 Z`} fill={COLORS.sky} stroke={INK} strokeWidth={1.2} />;
}

/** Heart draws a small red heart centred at x,y. */
function Heart(props: { x: number; y: number; scale?: number; color?: string }) {
  return (
    <Path
      d="M0 -4 c-4 -7 -14 -3 -10 5 l10 10 l10 -10 c4 -8 -6 -12 -10 -5 Z"
      transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}
      fill={props.color ?? COLORS.red}
      stroke={INK}
      strokeWidth={1.4}
    />
  );
}

/** Book draws a closed book lying flat with its top-left corner at x,y. */
function Book(props: { x: number; y: number; color?: string; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={0} y={0} width={44} height={56} rx={3} fill={props.color ?? COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M8 0 v56" stroke={INK} strokeWidth={1.6} />
      <Rect x={16} y={12} width={20} height={8} fill="#fff" />
    </G>
  );
}

/** Arrow draws a curved arrow from (x1,y1) to (x2,y2) bending upward. */
function Arrow(props: { x1: number; y1: number; x2: number; y2: number; color?: string }) {
  const c = props.color ?? COLORS.jadeEdge;
  const mx = (props.x1 + props.x2) / 2;
  const my = Math.min(props.y1, props.y2) - 24;
  const dir = props.x2 > props.x1 ? -1 : 1;
  return (
    <G>
      <Path
        d={`M${props.x1} ${props.y1} Q${mx} ${my} ${props.x2} ${props.y2}`}
        stroke={c}
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
      />
      <Path
        d={`M${props.x2 + dir * 9} ${props.y2 - 6} L${props.x2} ${props.y2} L${props.x2 + dir * 8} ${props.y2 + 6}`}
        stroke={c}
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  );
}

/** HSK3_U14_SCENES draws every word taught in HSK 3 unit 14 (lost & found). */
export const HSK3_U14_SCENES: Record<keyof typeof HSK3_U14_WORDS, () => ReactNode> = {
  不见: () => (
    <G>
      <Backdrop />
      <Rect x={44} y={70} width={72} height={10} fill="#C9905A" stroke={INK} strokeWidth={1.6} />
      <Rect x={66} y={24} width={26} height={46} rx={5} fill="none" stroke={INK} strokeWidth={2} strokeDasharray="4 4" />
      <Question x={79} y={46} scale={0.9} />
      <Path d="M52 80 v28 M108 80 v28" stroke={INK} strokeWidth={3} />
    </G>
  ),
  丢: () => (
    <G>
      <Backdrop color={COLORS.badSoft} />
      <Place x={6} y={38} size={72}>
        <RinaArt />
      </Place>
      <Phone x={108} y={60} rotate={30} />
      <Path d="M96 40 q14 -14 30 -4" stroke={INK} strokeWidth={1.6} strokeDasharray="3 3" fill="none" />
      <Path d="M108 104 h40" stroke={INK} strokeWidth={2} />
    </G>
  ),
  着急: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={40} y={30} size={80}>
        <RinaArt />
      </Place>
      <Sweat x={118} y={40} />
      <Sweat x={36} y={52} />
      <Path d="M20 24 l8 6 M140 24 l-8 6 M16 40 h10 M134 40 h10" stroke={COLORS.bad} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  急: () => (
    <G>
      <Backdrop />
      <Place x={30} y={34} size={74}>
        <LiArt />
      </Place>
      <Path d="M108 56 h30 M114 68 h30 M108 80 h30" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Sweat x={102} y={38} />
      <Circle cx={28} cy={24} r={12} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M28 24 V16 M28 24 l6 3" stroke={COLORS.red} strokeWidth={2.4} strokeLinecap="round" />
    </G>
  ),
  怎么办: () => (
    <G>
      <Backdrop color={COLORS.badSoft} />
      <Place x={40} y={40} size={72}>
        <RinaArt />
      </Place>
      <Hand x={40} y={60} rotate={-30} color="#E9B48C" />
      <Hand x={118} y={60} rotate={30} color="#E9B48C" />
      <Question x={26} y={30} scale={0.8} />
      <Question x={78} y={22} scale={1} />
      <Question x={132} y={30} scale={0.8} />
    </G>
  ),
  好像: () => (
    <G>
      <Backdrop />
      <Place x={4} y={44} size={66}>
        <RinaArt />
      </Place>
      <Circle cx={66} cy={46} r={4} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Circle cx={76} cy={34} r={6} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Rect x={84} y={6} width={70} height={56} rx={24} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Bag x={98} y={14} scale={0.6} />
      <Question x={140} y={34} scale={0.5} />
    </G>
  ),
  被: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={86} y={36} size={70}>
        <FamilyArt member={FamilyMember.Brother} />
      </Place>
      <Rect x={20} y={70} width={50} height={26} rx={12} fill="#E7B66C" stroke={INK} strokeWidth={2} />
      <Path d="M58 70 a10 10 0 0 0 12 14 v12 h-12 Z" fill={COLORS.goldSoft} />
      <Arrow x1={60} y1={64} x2={108} y2={70} color={COLORS.red} />
    </G>
  ),
  发生: () => (
    <G>
      <Backdrop />
      <Place x={4} y={46} size={62}>
        <LiArt />
      </Place>
      <Place x={96} y={46} size={62}>
        <RinaArt />
      </Place>
      <Path
        d="M80 12 l-10 22 h12 l-8 24 l20 -30 h-12 l8 -16 Z"
        fill={COLORS.gold}
        stroke={INK}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <Sparkle x={58} y={24} r={5} />
      <Sparkle x={106} y={22} r={5} />
    </G>
  ),
  奇怪: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={40} y={34} size={78}>
        <LiArt />
      </Place>
      <Path d="M52 58 q8 -6 14 0 M92 54 q8 4 14 0" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Question x={26} y={40} scale={0.9} />
      <Question x={134} y={34} scale={0.7} color={COLORS.sky} />
    </G>
  ),
  突然: () => (
    <G>
      <Backdrop color="#DCE6F0" />
      <Circle cx={60} cy={30} r={16} fill="#fff" />
      <Circle cx={80} cy={24} r={20} fill="#fff" />
      <Circle cx={102} cy={32} r={14} fill="#fff" />
      <Path d="M40 40 h76" stroke="#fff" strokeWidth={12} strokeLinecap="round" />
      {[44, 64, 84, 104].map((x) => (
        <Path key={x} d={`M${x} 56 l-6 14 M${x + 10} 72 l-6 14`} stroke={COLORS.sky} strokeWidth={3} strokeLinecap="round" />
      ))}
      <Place x={110} y={70} size={46}>
        <RinaArt />
      </Place>
      <Path d="M114 70 l-4 -8 M124 66 v-10 M134 70 l4 -8" stroke={COLORS.red} strokeWidth={2.4} strokeLinecap="round" />
    </G>
  ),
  心里: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Place x={30} y={20} size={100}>
        <RinaArt />
      </Place>
      <Heart x={80} y={98} scale={1.4} />
      <Sweat x={100} y={92} />
    </G>
  ),
  帮助: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={6} y={40} size={70}>
        <LiArt />
      </Place>
      <Place x={84} y={40} size={70}>
        <RinaArt />
      </Place>
      <Hand x={72} y={80} rotate={70} color="#F3CFAE" />
      <Hand x={90} y={84} rotate={-70} color="#E9B48C" />
      <Heart x={80} y={28} />
    </G>
  ),
  办法: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={6} y={44} size={70}>
        <LiArt />
      </Place>
      <G transform="translate(110 46)">
        <Circle cx={0} cy={0} r={22} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
        <Rect x={-9} y={20} width={18} height={14} rx={3} fill={COLORS.lineEdge} stroke={INK} strokeWidth={1.6} />
        <Path d="M-8 4 l8 -12 l8 12" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" />
      </G>
      <Path d="M80 18 l-6 -6 M110 8 v-6 M140 18 l6 -6" stroke={COLORS.goldEdge} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  解决: () => (
    <G>
      <Backdrop />
      <Rect x={22} y={42} width={40} height={36} rx={4} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Circle cx={66} cy={60} r={8} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Rect x={62} y={53} width={6} height={14} fill={COLORS.sky} />
      <Rect x={74} y={42} width={40} height={36} rx={4} fill={COLORS.flame} stroke={INK} strokeWidth={2} />
      <Circle cx={74} cy={60} r={8} fill={COLORS.skySoft} stroke={INK} strokeWidth={2} />
      <Circle cx={136} cy={60} r={16} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M128 60 l6 7 l10 -13" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  办: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={4} y={40} size={72}>
        <WangArt />
      </Place>
      <Rect x={92} y={24} width={52} height={68} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path
        d="M100 40 l4 4 l8 -8 M100 58 l4 4 l8 -8 M100 76 l4 4 l8 -8"
        stroke={COLORS.jade}
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
      />
      <Path d="M118 40 h18 M118 58 h18 M118 76 h18" stroke={COLORS.lineEdge} strokeWidth={4} strokeLinecap="round" />
    </G>
  ),
  不用: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={4} y={40} size={72}>
        <LiArt />
      </Place>
      <Hand x={76} y={70} rotate={10} color="#F3CFAE" />
      <Place x={96} y={46} size={60}>
        <RinaArt />
      </Place>
      <Bubble x={20} y={8} w={56} label="OK" />
    </G>
  ),
  信: () => (
    <G>
      <Backdrop />
      <Rect x={36} y={18} width={88} height={86} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      {[36, 50, 64, 78].map((y) => (
        <Path key={y} d={`M48 ${y} h${y === 78 ? 40 : 64}`} stroke={COLORS.lineEdge} strokeWidth={4} strokeLinecap="round" />
      ))}
      <Heart x={108} y={88} scale={0.7} />
    </G>
  ),
  封: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Envelope x={48} y={40} scale={1} />
      <Bubble x={112} y={10} w={36} label="1" />
    </G>
  ),
  收: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Bag x={84} y={48} scale={1} color={COLORS.red} />
      <Book x={20} y={22} scale={0.6} />
      <Arrow x1={40} y1={44} x2={100} y2={58} />
      <Hand x={30} y={70} rotate={-10} color="#E9B48C" />
    </G>
  ),
  收到: () => (
    <G>
      <Backdrop />
      <Place x={4} y={42} size={72}>
        <RinaArt />
      </Place>
      <Envelope x={84} y={50} scale={1} open />
      <Sparkle x={140} y={24} r={6} />
      <Hand x={76} y={92} rotate={60} color="#E9B48C" />
    </G>
  ),
  难过: () => (
    <G>
      <Backdrop color="#DCE6F0" />
      <Place x={40} y={30} size={80}>
        <RinaArt />
      </Place>
      <Rect x={64} y={60} width={32} height={12} fill="#E9B48C" />
      <Path d="M70 70 Q80 64 90 70" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Path d="M72 74 q-3 6 0 8 q3 -2 0 -8 Z" fill={COLORS.sky} />
      <Heart x={128} y={30} color={COLORS.lineEdge} />
      <Path d="M128 22 l-2 8 l4 4 l-2 6" stroke={INK} strokeWidth={1.6} fill="none" />
    </G>
  ),
  遇到: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M0 100 h160" stroke={COLORS.lineEdge} strokeWidth={14} />
      <Place x={4} y={38} size={66}>
        <RinaArt />
      </Place>
      <Place x={90} y={38} size={66} flip>
        <WangArt />
      </Place>
      <Sparkle x={80} y={30} r={8} />
      <Path d="M60 20 l6 6 M100 20 l-6 6" stroke={COLORS.red} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  借: () => (
    <G>
      <Backdrop />
      <Place x={2} y={46} size={60}>
        <WangArt />
      </Place>
      <Place x={98} y={46} size={60}>
        <RinaArt />
      </Place>
      <Book x={60} y={50} scale={0.7} color={COLORS.sky} />
      <Arrow x1={104} y1={40} x2={50} y2={40} />
    </G>
  ),
  还_huan: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={2} y={46} size={60}>
        <LiArt />
      </Place>
      <Place x={98} y={46} size={60}>
        <RinaArt />
      </Place>
      <Phone x={66} y={56} scale={0.9} />
      <Arrow x1={50} y1={40} x2={108} y2={40} />
    </G>
  ),
  发现: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Bag x={70} y={50} scale={1.2} />
      <Phone x={92} y={22} scale={0.8} rotate={10} />
      <Sparkle x={86} y={18} r={6} />
      <Sparkle x={130} y={30} r={7} />
      <Place x={0} y={40} size={66}>
        <RinaArt />
      </Place>
    </G>
  ),
  以为: () => (
    <G>
      <Backdrop />
      <Place x={4} y={46} size={64}>
        <RinaArt />
      </Place>
      <Circle cx={66} cy={46} r={4} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Circle cx={76} cy={34} r={6} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Rect x={84} y={6} width={70} height={56} rx={24} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Phone x={108} y={14} scale={0.8} />
      <Path d="M100 18 l40 36 M140 18 l-40 36" stroke={COLORS.bad} strokeWidth={3} strokeLinecap="round" />
      <Phone x={120} y={74} scale={0.8} color={COLORS.jadeSoft} />
    </G>
  ),
  忘记: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={30} y={30} size={80}>
        <LiArt />
      </Place>
      <Rect x={98} y={6} width={56} height={40} rx={18} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Path d="M112 26 h28" stroke={COLORS.lineEdge} strokeWidth={6} strokeLinecap="round" strokeDasharray="2 6" />
      <Question x={30} y={30} scale={0.7} color={COLORS.sky} />
    </G>
  ),
  请假: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={18} y={14} width={70} height={92} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M28 30 h50 M28 44 h44 M28 58 h50 M28 72 h30" stroke={COLORS.lineEdge} strokeWidth={4} strokeLinecap="round" />
      <Path d="M60 92 q6 -10 12 0 q6 10 12 -2" stroke={COLORS.sky} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Place x={92} y={46} size={64}>
        <WangArt />
      </Place>
    </G>
  ),
};
