import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK4_U22_WORDS } from '../../content/vocab/hsk4-u22';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt, WangArt } from '../characters';
import { Banknote, Bubble, INK, Place, Sparkle } from '../sceneKit';

/** Backdrop fills the 160×120 picture box with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.skySoft} />;
}

/** Label writes short Latin text, numbers or marks inside a scene. */
function Label(props: { x: number; y: number; text: string; size?: number; color?: string }) {
  return (
    <SvgText x={props.x} y={props.y} fontSize={props.size ?? 14} fontWeight="900" fill={props.color ?? INK} textAnchor="middle" fontFamily={FONT.ui}>
      {props.text}
    </SvgText>
  );
}

/** Purse draws a small red wallet; torn adds a rip down its middle. */
function Purse(props: { x: number; y: number; scale?: number; rotate?: number; torn?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0}) scale(${props.scale ?? 1})`}>
      <Rect x={0} y={0} width={48} height={32} rx={6} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Path d="M0 10 h48" stroke={COLORS.redEdge} strokeWidth={2} />
      <Circle cx={38} cy={18} r={4} fill={COLORS.gold} stroke={INK} strokeWidth={1.2} />
      {props.torn && <Path d="M20 0 l6 8 l-6 8 l6 8 l-4 8" stroke="#fff" strokeWidth={3} fill="none" strokeLinejoin="round" />}
    </G>
  );
}

/** Bus draws a side-on city bus. */
function Bus(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={0} y={0} width={110} height={50} rx={8} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      {[8, 34, 60].map((x) => (
        <Rect key={x} x={x} y={8} width={20} height={16} rx={2} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.4} />
      ))}
      <Rect x={88} y={8} width={14} height={34} rx={2} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.4} />
      <Circle cx={24} cy={50} r={8} fill={INK} />
      <Circle cx={86} cy={50} r={8} fill={INK} />
    </G>
  );
}

/** Car draws a small side-on car in the given colour. */
function Car(props: { x: number; y: number; color?: string; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M0 30 v-12 q0 -4 4 -4 h12 l10 -12 h30 l12 12 h10 q4 0 4 4 v12 Z" fill={props.color ?? COLORS.sky} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M30 6 h12 v10 h-20 Z M46 6 h8 l8 10 h-16 Z" fill={COLORS.skySoft} stroke={INK} strokeWidth={1.2} />
      <Circle cx={18} cy={30} r={7} fill={INK} />
      <Circle cx={66} cy={30} r={7} fill={INK} />
    </G>
  );
}

/** Flame draws a fire flame. */
function Flame(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M0 0 q-18 -14 -6 -36 q2 12 10 14 q-2 -16 10 -28 q-2 18 10 26 q10 14 -4 24 Z" fill={COLORS.flame} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <Path d="M4 -2 q-8 -8 0 -18 q4 8 8 8 q4 6 -2 10 Z" fill={COLORS.gold} />
    </G>
  );
}

/** OfficerArt draws a police officer in a peaked cap, 100×100 like the main characters. */
function OfficerArt(props: { vest?: boolean }) {
  return (
    <G>
      <Path d="M16 100 Q18 74 50 72 Q82 74 84 100 Z" fill={props.vest ? '#D7F25A' : '#26408B'} stroke={INK} strokeWidth={1.4} />
      {props.vest && <Path d="M24 88 h52" stroke="#fff" strokeWidth={4} />}
      <Circle cx={50} cy={50} r={20} fill="#E2AA80" />
      <Path d="M28 38 h44 l-4 -14 q-18 -8 -36 0 Z" fill="#26408B" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Rect x={26} y={36} width={48} height={6} rx={3} fill={INK} />
      <Circle cx={50} cy={28} r={4} fill={COLORS.gold} />
      <Circle cx={43} cy={52} r={2.4} fill={INK} />
      <Circle cx={57} cy={52} r={2.4} fill={INK} />
      <Path d="M44 60 h12" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    </G>
  );
}

/** Face draws a big round emoji-style face with the given mouth and eyes. */
function Face(props: { x: number; y: number; r: number; mouth: string; eyes?: 'dot' | 'wide' | 'shut'; tear?: boolean; color?: string }) {
  const e = props.r * 0.35;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Circle cx={0} cy={0} r={props.r} fill={props.color ?? COLORS.gold} stroke={INK} strokeWidth={2} />
      {props.eyes === 'wide' ? (
        <G>
          <Circle cx={-e} cy={-e * 0.6} r={props.r * 0.16} fill="#fff" stroke={INK} strokeWidth={1.6} />
          <Circle cx={e} cy={-e * 0.6} r={props.r * 0.16} fill="#fff" stroke={INK} strokeWidth={1.6} />
          <Circle cx={-e} cy={-e * 0.6} r={props.r * 0.06} fill={INK} />
          <Circle cx={e} cy={-e * 0.6} r={props.r * 0.06} fill={INK} />
        </G>
      ) : props.eyes === 'shut' ? (
        <Path d={`M${-e - 5} ${-e * 0.6} h10 M${e - 5} ${-e * 0.6} h10`} stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      ) : (
        <G>
          <Circle cx={-e} cy={-e * 0.6} r={props.r * 0.08} fill={INK} />
          <Circle cx={e} cy={-e * 0.6} r={props.r * 0.08} fill={INK} />
        </G>
      )}
      <Path d={props.mouth} stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      {props.tear && <Path d={`M${e} ${-e * 0.2} q-4 8 0 10 q4 -2 0 -10`} fill={COLORS.sky} />}
    </G>
  );
}

/** Speedometer draws a car speed dial with its needle near the top of the scale. */
function Speedometer(props: { x: number; y: number; r: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d={`M${-props.r} 0 a${props.r} ${props.r} 0 0 1 ${props.r * 2} 0 Z`} fill="#fff" stroke={INK} strokeWidth={2.4} />
      <Path d={`M${props.r * 0.5} ${-props.r * 0.85} a${props.r} ${props.r} 0 0 1 ${props.r * 0.5} ${props.r * 0.85}`} stroke={COLORS.red} strokeWidth={6} fill="none" />
      <Path d={`M0 0 L${props.r * 0.7} ${-props.r * 0.5}`} stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Circle cx={0} cy={0} r={4} fill={INK} />
    </G>
  );
}

/** HSK4_U22_SCENES draws every word taught in HSK 4 unit 22 (mishaps & asking for help). */
export const HSK4_U22_SCENES: Record<keyof typeof HSK4_U22_WORDS, () => ReactNode> = {
  掉: () => (
    <G>
      <Backdrop />
      <Rect x={50} y={14} width={30} height={52} rx={5} fill={INK} transform="rotate(20 65 40)" />
      <Path d="M100 40 v30 l-6 -6 M100 70 l6 -6" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path d="M10 104 h140" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Path d="M40 96 l-6 -6 M90 96 l6 -6" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    </G>
  ),
  弄: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={4} y={34} size={80}>
        <RinaArt />
      </Place>
      <Path d="M100 30 h40 v34 h-40 Z" fill="none" stroke={INK} strokeWidth={2} strokeDasharray="5 4" />
      <Label x={120} y={56} text="?" size={26} color={COLORS.red} />
      <Purse x={96} y={80} scale={0.7} rotate={-20} />
    </G>
  ),
  忽然: () => (
    <G>
      <Backdrop />
      <Place x={30} y={30} size={84}>
        <RinaArt />
      </Place>
      <Label x={124} y={44} text="!" size={40} color={COLORS.red} />
      <Path d="M20 30 l10 8 M16 52 h12 M132 74 h14" stroke={COLORS.flame} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  原来: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={20} y={56} width={90} height={14} rx={3} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Path d="M30 70 v30 M100 70 v30" stroke={INK} strokeWidth={3} />
      <Purse x={50} y={80} scale={0.7} />
      <Place x={104} y={34} size={56}>
        <LiArt />
      </Place>
      <Sparkle x={86} y={84} r={7} />
    </G>
  ),
  竟然: () => (
    <G>
      <Backdrop />
      <Purse x={24} y={40} scale={1.3} />
      <Face x={124} y={54} r={26} mouth="M-6 12 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0" eyes="wide" />
      <Label x={58} y={34} text="0" size={18} color={COLORS.red} />
    </G>
  ),
  吃惊: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Face x={80} y={60} r={40} mouth="M-8 18 a8 9 0 1 0 16 0 a8 9 0 1 0 -16 0" eyes="wide" />
      <Path d="M28 22 l8 10 M132 22 l-8 10 M20 50 h12 M128 50 h12" stroke={COLORS.flame} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  警察: () => (
    <G>
      <Backdrop />
      <Place x={30} y={18} size={100}>
        <OfficerArt />
      </Place>
    </G>
  ),
  喊: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Place x={4} y={30} size={84}>
        <RinaArt />
      </Place>
      <Path d="M92 50 l20 -10 M92 62 h26 M92 74 l20 10" stroke={COLORS.red} strokeWidth={4} strokeLinecap="round" />
      <Label x={136} y={72} text="!!" size={26} color={COLORS.red} />
    </G>
  ),
  冷静: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Face x={80} y={60} r={36} mouth="M-10 14 q10 6 20 0" eyes="shut" color="#BFE6F7" />
      <Path d="M18 40 q10 -8 20 0 q10 8 20 0 M102 90 q10 -8 20 0 q10 8 20 0" stroke={COLORS.sky} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  情况: () => (
    <G>
      <Backdrop />
      <Place x={4} y={36} size={70}>
        <OfficerArt />
      </Place>
      <Place x={86} y={36} size={70} flip>
        <RinaArt />
      </Place>
      <Rect x={48} y={8} width={64} height={30} rx={6} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Path d="M56 18 l8 0 l6 -4 M74 22 h30 M56 30 h40" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    </G>
  ),
  只好: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={14} y={24} width={36} height={64} rx={6} fill={INK} />
      <Rect x={18} y={32} width={28} height={46} fill="#5B5866" />
      <Rect x={24} y={46} width={16} height={8} fill="none" stroke={COLORS.red} strokeWidth={2} />
      <Path d="M62 56 h22 l-6 -6 M84 56 l-6 6" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Place x={90} y={30} size={70}>
        <OfficerArt />
      </Place>
    </G>
  ),
  也许: () => (
    <G>
      <Backdrop />
      <Place x={4} y={36} size={76}>
        <LiArt />
      </Place>
      <Rect x={84} y={14} width={68} height={44} rx={20} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Circle cx={88} cy={66} r={4} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Circle cx={82} cy={76} r={3} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Bus x={92} y={24} scale={0.42} />
      <Label x={142} y={30} text="?" size={14} />
    </G>
  ),
  恐怕: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Face x={52} y={60} r={32} mouth="M-10 16 q10 -8 20 0" />
      <Path d="M30 44 l12 4 M74 44 l-12 4" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <Purse x={100} y={48} scale={0.8} />
      <Label x={120} y={40} text="?" size={20} color={COLORS.red} />
    </G>
  ),
  怀疑: () => (
    <G>
      <Backdrop />
      <Place x={4} y={36} size={76}>
        <RinaArt />
      </Place>
      <Path d="M80 54 h16" stroke={INK} strokeWidth={2} strokeDasharray="3 3" />
      <Circle cx={124} cy={60} r={22} fill="#7A7684" stroke={INK} strokeWidth={2} />
      <Label x={124} y={68} text="?" size={24} color="#fff" />
      <Circle cx={100} cy={24} r={11} fill="none" stroke={INK} strokeWidth={3} />
      <Path d="M108 32 l10 10" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    </G>
  ),
  无法: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={30} y={20} width={60} height={86} rx={6} fill="#C9D6E8" stroke={INK} strokeWidth={2} />
      <Rect x={38} y={30} width={44} height={26} rx={3} fill={COLORS.sky} stroke={INK} strokeWidth={1.4} />
      <Rect x={36} y={74} width={48} height={6} rx={3} fill={INK} />
      <Circle cx={118} cy={58} r={24} fill="#fff" stroke={COLORS.red} strokeWidth={5} />
      <Path d="M101 41 l34 34" stroke={COLORS.red} strokeWidth={5} />
    </G>
  ),
  差点儿: () => (
    <G>
      <Backdrop />
      <Place x={30} y={26} size={90}>
        <RinaArt />
      </Place>
      <Path d="M89 62 q-3 8 0 10 q3 -2 0 -10" fill={COLORS.sky} />
      <Bubble x={100} y={8} w={48} label="..." />
    </G>
  ),
  却: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Purse x={14} y={44} scale={1.1} />
      <Path d="M76 60 h16" stroke={INK} strokeWidth={3} />
      <Banknote x={88} y={22} label="¥" />
      <Path d="M88 22 l70 38 M158 22 l-70 38" stroke={COLORS.red} strokeWidth={4} />
      <Label x={124} y={92} text="– ¥" size={20} color={COLORS.red} />
    </G>
  ),
  可惜: () => (
    <G>
      <Backdrop />
      <Face x={52} y={60} r={34} mouth="M-12 16 q12 -10 24 0" eyes="dot" color="#BFE6F7" />
      <Rect x={98} y={34} width={46} height={52} rx={4} fill="#fff" stroke={INK} strokeWidth={2} transform="rotate(10 121 60)" />
      <Path d="M104 60 l30 20" stroke={COLORS.red} strokeWidth={3} />
    </G>
  ),
  后悔: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={20} y={26} size={86}>
        <RinaArt />
      </Place>
      <Path d="M30 30 q-10 -14 6 -18" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Rect x={108} y={60} width={40} height={30} rx={6} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Path d="M108 66 h40" stroke={INK} strokeWidth={2} />
      <Path d="M118 60 l10 -12 l10 12" fill="none" stroke={INK} strokeWidth={2} />
      <Label x={128} y={44} text="✗" size={16} color={COLORS.red} />
    </G>
  ),
  巧: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={4} y={34} size={72}>
        <RinaArt />
      </Place>
      <Place x={84} y={34} size={72} flip>
        <LiArt />
      </Place>
      <Sparkle x={80} y={30} r={10} />
      <Sparkle x={62} y={16} r={5} />
      <Sparkle x={100} y={18} r={5} />
    </G>
  ),
  破: () => (
    <G>
      <Backdrop />
      <Purse x={30} y={36} scale={2} torn />
    </G>
  ),
  车速: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Speedometer x={80} y={84} r={50} />
      <Label x={36} y={78} text="0" size={11} />
      <Label x={126} y={78} text="120" size={11} color={COLORS.red} />
    </G>
  ),
  交警: () => (
    <G>
      <Backdrop />
      <Place x={40} y={18} size={98}>
        <OfficerArt vest />
      </Place>
      <Rect x={14} y={40} width={22} height={52} rx={6} fill={INK} />
      <Circle cx={25} cy={52} r={6} fill={COLORS.red} />
      <Circle cx={25} cy={66} r={6} fill={COLORS.gold} />
      <Circle cx={25} cy={80} r={6} fill={COLORS.jade} />
    </G>
  ),
  危险: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M80 14 L134 104 H26 Z" fill={COLORS.gold} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <Path d="M80 44 v30" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <Circle cx={80} cy={90} r={5} fill={INK} />
    </G>
  ),
  火: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Flame x={74} y={96} scale={1.6} />
      <Path d="M44 100 h72" stroke="#8B5A2B" strokeWidth={8} strokeLinecap="round" />
    </G>
  ),
  着火: () => (
    <G>
      <Backdrop />
      <Car x={30} y={66} color={COLORS.sky} scale={1.2} />
      <Flame x={70} y={70} scale={0.9} />
      <Flame x={96} y={72} scale={0.7} />
      <Path d="M80 30 q-8 -10 0 -20 M100 34 q-8 -10 0 -20" stroke="#7A7684" strokeWidth={4} fill="none" strokeLinecap="round" />
      <Place x={118} y={10} size={40}>
        <WangArt />
      </Place>
    </G>
  ),
};
