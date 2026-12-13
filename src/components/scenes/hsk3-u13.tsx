import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import type { HSK3_U13_WORDS } from '../../content/vocab/hsk3-u13';
import { COLORS } from '../../theme';
import { FamilyArt, FamilyMember, LiArt, RinaArt, WangArt } from '../characters';
import { Bubble, Cup, Hand, INK, Place, Sparkle } from '../sceneKit';

/** Backdrop fills the 160×120 picture box with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.skySoft} />;
}

/** Note draws a single music note (a quaver) at x,y. */
function Note(props: { x: number; y: number; color?: string; scale?: number }) {
  const c = props.color ?? INK;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Ellipse cx={0} cy={0} rx={6} ry={4.5} fill={c} transform="rotate(-20)" />
      <Path d="M5 -1 V-24 q8 4 10 12" stroke={c} strokeWidth={2.6} fill="none" strokeLinecap="round" />
    </G>
  );
}

/** Headphones draws a pair of over-ear headphones centred at x,y. */
function Headphones(props: { x: number; y: number; scale?: number; color?: string }) {
  const c = props.color ?? COLORS.red;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M-26 6 q0 -34 26 -34 q26 0 26 34" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      <Path d="M-26 6 q0 -34 26 -34 q26 0 26 34" stroke={c} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Rect x={-34} y={0} width={14} height={24} rx={6} fill={c} stroke={INK} strokeWidth={2} />
      <Rect x={20} y={0} width={14} height={24} rx={6} fill={c} stroke={INK} strokeWidth={2} />
    </G>
  );
}

/** Easel draws a painting on a wooden stand; the canvas shows hills and a sun. */
function Easel(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M-18 70 L0 0 L18 70 M0 0 V74" stroke="#8B5A2B" strokeWidth={3.4} strokeLinecap="round" />
      <Rect x={-26} y={6} width={52} height={40} rx={2} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M-24 40 q12 -16 22 -4 q10 -12 24 4 v4 h-46 Z" fill={COLORS.jade} />
      <Circle cx={12} cy={18} r={6} fill={COLORS.gold} />
    </G>
  );
}

/** Gamepad draws a game controller with a cross pad and two buttons. */
function Gamepad(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path
        d="M-30 -14 h60 q16 0 18 22 q2 18 -10 18 q-8 0 -14 -10 h-48 q-6 10 -14 10 q-12 0 -10 -18 q2 -22 18 -22 Z"
        fill="#5B5F73"
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Path d="M-22 -2 h12 M-16 -8 v12" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      <Circle cx={16} cy={-4} r={4} fill={COLORS.red} />
      <Circle cx={25} cy={2} r={4} fill={COLORS.gold} />
    </G>
  );
}

/** Dog draws a small sitting dog seen from the side, facing right. */
function Dog(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Ellipse cx={0} cy={10} rx={18} ry={14} fill="#E8B46A" stroke={INK} strokeWidth={2} />
      <Circle cx={16} cy={-8} r={12} fill="#E8B46A" stroke={INK} strokeWidth={2} />
      <Path d="M8 -16 q-8 -4 -6 10" fill="#B9803C" stroke={INK} strokeWidth={1.6} />
      <Circle cx={20} cy={-10} r={2} fill={INK} />
      <Circle cx={28} cy={-5} r={2.4} fill={INK} />
      <Path d="M-16 6 q-10 -6 -8 -16" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  );
}

/** SoundLines draws three short curved lines spreading out from x,y to show a sound. */
function SoundLines(props: { x: number; y: number; color?: string }) {
  const c = props.color ?? INK;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      {[8, 16, 24].map((r) => (
        <Path
          key={r}
          d={`M${r * 0.5} ${-r * 0.8} a${r} ${r} 0 0 1 0 ${r * 1.6}`}
          stroke={c}
          strokeWidth={3}
          fill="none"
          strokeLinecap="round"
        />
      ))}
    </G>
  );
}

/** HSK3_U13_SCENES draws every word taught in HSK 3 unit 13 (hobbies & music). */
export const HSK3_U13_SCENES: Record<keyof typeof HSK3_U13_WORDS, () => ReactNode> = {
  兴趣: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={44} y={36} size={72}>
        <RinaArt />
      </Place>
      <Note x={26} y={40} color={COLORS.red} />
      <Gamepad x={132} y={34} scale={0.45} />
      <Easel x={24} y={74} scale={0.5} />
      <Circle cx={136} cy={86} r={12} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M126 82 q10 6 20 0 M136 74 v24" stroke={INK} strokeWidth={1.6} fill="none" />
    </G>
  ),
  感兴趣: () => (
    <G>
      <Backdrop />
      <Place x={6} y={40} size={72}>
        <RinaArt />
      </Place>
      <Easel x={116} y={22} scale={0.9} />
      <Sparkle x={70} y={30} r={7} />
      <Sparkle x={84} y={48} r={5} color={COLORS.red} />
      <Path d="M62 72 h24" stroke={INK} strokeWidth={2} strokeDasharray="3 3" />
    </G>
  ),
  音乐: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Note x={50} y={70} scale={1.6} color={COLORS.sky} />
      <Note x={90} y={56} scale={1.3} color={COLORS.red} />
      <Note x={122} y={78} scale={1.1} color={COLORS.jadeEdge} />
      <Path d="M20 96 q40 -14 70 0 t60 0" stroke={INK} strokeWidth={1.6} fill="none" strokeDasharray="4 4" />
    </G>
  ),
  耳机: () => (
    <G>
      <Backdrop />
      <Headphones x={80} y={62} scale={1.4} />
      <Note x={128} y={36} color={COLORS.sky} />
    </G>
  ),
  一边: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={40} y={26} size={80}>
        <WangArt />
      </Place>
      <Cup x={24} y={76} drink="tea" />
      <Rect x={112} y={78} width={34} height={26} rx={2} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M129 78 v26 M116 86 h9 M116 92 h9 M133 86 h9 M133 92 h9" stroke={INK} strokeWidth={1.4} />
      <Path d="M58 20 h44" stroke={COLORS.red} strokeWidth={3} strokeLinecap="round" />
      <Path d="M64 14 l-8 6 l8 6 M96 14 l8 6 l-8 6" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  段: () => (
    <G>
      <Backdrop />
      <Path d="M12 60 h136" stroke={INK} strokeWidth={2} />
      {[20, 36, 52, 68, 84, 100, 116, 132].map((x, i) => (
        <Rect
          key={x}
          x={x}
          y={60 - (8 + ((i * 7) % 20))}
          width={8}
          height={2 * (8 + ((i * 7) % 20))}
          rx={3}
          fill={COLORS.lineEdge}
        />
      ))}
      {[52, 68, 84].map((x, i) => (
        <Rect
          key={x}
          x={x}
          y={60 - (8 + (((i + 3) * 7) % 20))}
          width={8}
          height={2 * (8 + (((i + 3) * 7) % 20))}
          rx={3}
          fill={COLORS.sky}
        />
      ))}
      <Path d="M46 98 h50" stroke={COLORS.red} strokeWidth={3} strokeLinecap="round" />
      <Path d="M46 92 v12 M96 92 v12" stroke={COLORS.red} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  画家: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={6} y={36} size={76}>
        <LiArt />
      </Place>
      <Easel x={116} y={22} scale={0.95} />
      <Path d="M70 82 l22 -24" stroke="#8B5A2B" strokeWidth={4} strokeLinecap="round" />
      <Circle cx={93} cy={57} r={3.4} fill={COLORS.red} />
    </G>
  ),
  名人: () => (
    <G>
      <Backdrop color="#2B2A35" />
      <Path d="M40 0 L80 110 L120 0 Z" fill={COLORS.gold} opacity={0.25} />
      <Place x={46} y={28} size={70}>
        <LiArt />
      </Place>
      <Sparkle x={30} y={30} r={8} />
      <Sparkle x={132} y={24} r={6} />
      <Sparkle x={126} y={70} r={8} />
      <Rect x={40} y={96} width={80} height={14} rx={4} fill={COLORS.red} />
    </G>
  ),
  喜爱: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Easel x={80} y={30} scale={0.85} />
      <Path d="M30 30 c-6 -8 -18 -2 -12 8 l12 12 l12 -12 c6 -10 -6 -16 -12 -8 Z" fill={COLORS.red} />
      <Path d="M130 40 c-5 -7 -15 -2 -10 7 l10 10 l10 -10 c5 -9 -5 -14 -10 -7 Z" fill={COLORS.red} />
      <Path d="M126 92 c-4 -5 -11 -1 -7 5 l7 7 l7 -7 c4 -6 -3 -10 -7 -5 Z" fill={COLORS.red} />
    </G>
  ),
  受: () => (
    <G>
      <Backdrop />
      <Easel x={80} y={14} scale={0.75} />
      <Place x={0} y={70} size={50}>
        <RinaArt />
      </Place>
      <Place x={110} y={70} size={50}>
        <FamilyArt member={FamilyMember.Sister} />
      </Place>
      <Path d="M36 64 c-4 -6 -12 -1 -8 5 l8 8 l8 -8 c4 -6 -4 -11 -8 -5 Z" fill={COLORS.red} />
      <Path d="M132 64 c-4 -6 -12 -1 -8 5 l8 8 l8 -8 c4 -6 -4 -11 -8 -5 Z" fill={COLORS.red} />
    </G>
  ),
  身边: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={46} y={30} size={70}>
        <RinaArt />
      </Place>
      <Place x={2} y={52} size={54}>
        <LiArt />
      </Place>
      <Place x={106} y={52} size={54}>
        <FamilyArt member={FamilyMember.Sister} />
      </Place>
      <Path d="M20 50 q60 -50 120 0" stroke={COLORS.jadeEdge} strokeWidth={2} strokeDasharray="4 4" fill="none" />
    </G>
  ),
  面前: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={20} y={60} width={120} height={12} fill="#C9905A" stroke={INK} strokeWidth={1.6} />
      <Place x={52} y={4} size={60}>
        <RinaArt />
      </Place>
      <Note x={118} y={30} color={COLORS.red} />
      {[16, 48, 80, 112].map((x) => (
        <G key={x}>
          <Circle cx={x + 16} cy={92} r={9} fill="#3A2A22" />
          <Path d={`M${x + 2} 120 q14 -24 28 0`} fill="#7A7684" />
        </G>
      ))}
    </G>
  ),
  声音: () => (
    <G>
      <Backdrop />
      <Place x={4} y={34} size={74}>
        <RinaArt />
      </Place>
      <Path d="M70 60 q-4 -6 2 -10" stroke={INK} strokeWidth={2} fill="none" />
      <SoundLines x={96} y={60} color={COLORS.sky} />
      <Circle cx={92} cy={60} r={6} fill={COLORS.sky} />
    </G>
  ),
  声: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Dog x={56} y={72} scale={1.3} />
      <SoundLines x={104} y={56} />
      <Bubble x={112} y={14} w={40} label="1" />
    </G>
  ),
  难听: () => (
    <G>
      <Backdrop color={COLORS.badSoft} />
      <Place x={40} y={40} size={72}>
        <LiArt />
      </Place>
      <Hand x={44} y={76} rotate={-20} color="#F3CFAE" />
      <Hand x={108} y={76} rotate={20} color="#F3CFAE" />
      <Path
        d="M8 30 l10 6 l-6 6 l12 4 M136 28 l10 6 l-6 6 l12 4"
        stroke={COLORS.bad}
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Note x={22} y={70} color={COLORS.bad} />
      <Note x={136} y={76} color={COLORS.bad} />
    </G>
  ),
  开心: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={40} y={30} size={80}>
        <RinaArt />
      </Place>
      <Sparkle x={30} y={36} r={8} />
      <Sparkle x={130} y={30} r={8} />
      <Sparkle x={134} y={80} r={5} color={COLORS.red} />
      <Note x={24} y={86} color={COLORS.sky} />
    </G>
  ),
  游戏: () => (
    <G>
      <Backdrop />
      <Rect x={40} y={10} width={80} height={52} rx={4} fill={INK} />
      <Rect x={45} y={15} width={70} height={42} rx={2} fill={COLORS.jadeSoft} />
      <Rect x={58} y={40} width={10} height={10} fill={COLORS.red} />
      <Rect x={84} y={28} width={22} height={6} fill={COLORS.jadeEdge} />
      <Circle cx={94} cy={22} r={4} fill={COLORS.gold} />
      <Gamepad x={80} y={92} scale={0.8} />
    </G>
  ),
  除了: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Note x={30} y={60} scale={1.4} color={COLORS.red} />
      <Path d="M54 50 h16 M62 42 v16" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Gamepad x={104} y={52} scale={0.6} />
      <Path d="M20 86 h120" stroke={INK} strokeWidth={1.6} strokeDasharray="3 4" />
      <Easel x={140} y={64} scale={0.4} />
    </G>
  ),
  以外: () => (
    <G>
      <Backdrop />
      <Circle cx={80} cy={64} r={44} fill="#fff" stroke={INK} strokeWidth={2} strokeDasharray="5 4" />
      <Place x={50} y={30} size={60}>
        <FamilyArt member={FamilyMember.Sister} />
      </Place>
      <Place x={128} y={20} size={36}>
        <LiArt />
      </Place>
      <Path d="M124 52 l10 10 M134 52 l-10 10" stroke={COLORS.red} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  比如: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={16} y={20} width={128} height={80} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Circle cx={36} cy={44} r={9} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M28 40 q8 5 16 0 M36 35 v18" stroke={INK} strokeWidth={1.4} fill="none" />
      <Path d="M54 44 h70" stroke={COLORS.lineEdge} strokeWidth={5} strokeLinecap="round" />
      <Path d="M28 76 q8 -6 16 0 t16 0" stroke={COLORS.sky} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Path d="M70 76 h54" stroke={COLORS.lineEdge} strokeWidth={5} strokeLinecap="round" />
      <Path d="M130 58 l-14 -8 v16 Z" fill={COLORS.red} />
    </G>
  ),
  半天: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={6} y={44} size={66}>
        <FamilyArt member={FamilyMember.Brother} />
      </Place>
      <Gamepad x={44} y={104} scale={0.4} />
      <Circle cx={116} cy={52} r={34} fill="#fff" stroke={INK} strokeWidth={2.4} />
      <Path d="M116 52 L116 18 A34 34 0 1 1 84 64 Z" fill={COLORS.skySoft} />
      <Path d="M116 52 V28 M116 52 l16 10" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Path d="M76 20 a46 46 0 0 1 20 -12" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
};
