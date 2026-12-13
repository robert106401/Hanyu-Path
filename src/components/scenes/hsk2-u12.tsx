import type { ReactNode } from 'react';
import { Circle, G, Path, Rect } from 'react-native-svg';
import type { HSK2_U12_WORDS } from '../../content/vocab/hsk2-u12';
import { COLORS } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { INK, Place, Pointer, Sparkle } from '../sceneKit';

/** Backdrop fills the 160×120 picture box with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.skySoft} />;
}

/** Tower draws a tall block of flats with rows of windows. */
function Tower(props: { x: number; y: number; w: number; h: number; color: string }) {
  const rows = Math.floor((props.h - 10) / 14);
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={props.w} height={props.h} fill={props.color} stroke={INK} strokeWidth={2} />
      {Array.from({ length: rows }, (_, r) => (
        <G key={r}>
          <Rect x={props.w * 0.18} y={8 + r * 14} width={props.w * 0.24} height={7} fill="#fff" />
          <Rect x={props.w * 0.58} y={8 + r * 14} width={props.w * 0.24} height={7} fill="#fff" />
        </G>
      ))}
    </G>
  );
}

/** Flower draws one flower on a stem, with five round petals. */
function Flower(props: { x: number; y: number; color: string; r?: number }) {
  const r = props.r ?? 7;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d={`M0 ${r} v${r * 3}`} stroke={COLORS.jadeEdge} strokeWidth={2.4} />
      <Path d={`M0 ${r * 2.6} q${r} ${-r * 0.6} ${r * 1.4} ${-r * 1.4}`} stroke={COLORS.jadeEdge} strokeWidth={2} fill="none" />
      {[0, 72, 144, 216, 288].map((a) => (
        <Circle
          key={a}
          cx={Math.cos((a * Math.PI) / 180) * r}
          cy={Math.sin((a * Math.PI) / 180) * r}
          r={r * 0.75}
          fill={props.color}
          stroke={INK}
          strokeWidth={1.2}
        />
      ))}
      <Circle cx={0} cy={0} r={r * 0.55} fill={COLORS.gold} stroke={INK} strokeWidth={1.2} />
    </G>
  );
}

/** Plane draws a side-on airliner pointing right. */
function Plane(props: { x: number; y: number; scale?: number; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0}) scale(${props.scale ?? 1})`}>
      <Path d="M-34 0 q0 -8 10 -8 h46 q14 0 18 8 q-4 8 -18 8 h-46 q-10 0 -10 -8 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M-4 -2 l-14 -22 h8 l20 22 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <Path d="M-4 4 l-10 16 h8 l16 -16 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <Path d="M-34 -2 l-4 -14 h7 l9 12 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      {[4, 12, 20].map((x) => (
        <Circle key={x} cx={x} cy={-2} r={2} fill={COLORS.skyEdge} />
      ))}
    </G>
  );
}

/** Laptop draws an open laptop whose screen shows the given content. */
function Laptop(props: { x: number; y: number; children?: ReactNode }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={80} height={52} rx={4} fill={INK} />
      <Rect x={5} y={5} width={70} height={42} rx={2} fill="#fff" />
      <G transform="translate(5 5)">{props.children}</G>
      <Path d="M-10 52 h100 l-6 10 h-88 Z" fill={COLORS.lineEdge} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
    </G>
  );
}

/** Wifi draws three signal arcs above a dot. */
function Wifi(props: { x: number; y: number; color?: string }) {
  const c = props.color ?? COLORS.sky;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Circle cx={0} cy={0} r={3} fill={c} />
      {[8, 15, 22].map((r) => (
        <Path
          key={r}
          d={`M${-r * 0.7} ${-r * 0.7} a${r} ${r} 0 0 1 ${r * 1.4} 0`}
          stroke={c}
          strokeWidth={3}
          fill="none"
          strokeLinecap="round"
        />
      ))}
    </G>
  );
}

/** Shirt draws a T-shirt in the given colour. */
function Shirt(props: { x: number; y: number; color: string; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path
        d="M-10 0 l-16 8 l6 12 l8 -4 v26 h24 v-26 l8 4 l6 -12 l-16 -8 q-10 8 -20 0 Z"
        fill={props.color}
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </G>
  );
}

/** Ticket draws a boarding pass with a plane mark and a tear-off stub. */
function Ticket(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={110} height={54} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={0} y={0} width={110} height={14} rx={7} fill={COLORS.sky} />
      <Path d="M80 4 v50" stroke={INK} strokeWidth={1.6} strokeDasharray="4 4" />
      <Plane x={40} y={34} scale={0.5} />
      <Path d="M88 26 h14 M88 34 h10 M88 42 h14" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    </G>
  );
}

/** Globe draws the earth with simple green land shapes. */
function Globe(props: { x: number; y: number; r: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Circle cx={0} cy={0} r={props.r} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Path
        d={`M${-props.r * 0.6} ${-props.r * 0.4} q${props.r * 0.3} ${-props.r * 0.3} ${props.r * 0.6} 0 q${props.r * 0.1} ${props.r * 0.4} ${-props.r * 0.3} ${props.r * 0.5} Z`}
        fill={COLORS.jade}
        stroke={INK}
        strokeWidth={1.4}
      />
      <Path
        d={`M${props.r * 0.1} ${props.r * 0.1} q${props.r * 0.5} ${-props.r * 0.2} ${props.r * 0.6} ${props.r * 0.2} q-${props.r * 0.2} ${props.r * 0.5} ${-props.r * 0.6} ${props.r * 0.4} Z`}
        fill={COLORS.jade}
        stroke={INK}
        strokeWidth={1.4}
      />
    </G>
  );
}

/** HSK2_U12_SCENES draws every word taught in HSK 2 unit 12 (city & dreams). */
export const HSK2_U12_SCENES: Record<keyof typeof HSK2_U12_WORDS, () => ReactNode> = {
  楼: () => (
    <G>
      <Backdrop />
      <Tower x={56} y={10} w={48} h={96} color="#F7D9A8" />
      <Rect x={72} y={86} width={16} height={20} fill="#8B5A2B" stroke={INK} strokeWidth={1.6} />
      <Path d="M0 106 h160 v0 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#9BCB8B" />
    </G>
  ),
  花: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Flower x={56} y={36} color={COLORS.red} r={10} />
      <Flower x={82} y={28} color="#F7A6C4" r={10} />
      <Flower x={106} y={40} color={COLORS.flame} r={10} />
      <Path d="M48 78 h68 l-8 32 h-52 Z" fill="#C46A3A" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
    </G>
  ),
  这么: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={2} y={34} size={70}>
        <RinaArt />
      </Place>
      <Pointer x={62} y={70} />
      <Tower x={94} y={6} w={52} h={100} color="#F7D9A8" />
      <Sparkle x={88} y={20} r={7} />
    </G>
  ),
  那么: () => (
    <G>
      <Backdrop />
      <Place x={2} y={44} size={64}>
        <LiArt />
      </Place>
      <Pointer x={58} y={74} />
      <Path d="M88 60 h60" stroke={INK} strokeWidth={1.4} strokeDasharray="3 4" />
      <Tower x={110} y={40} w={18} h={44} color="#C9D6E8" />
      <Tower x={132} y={30} w={16} h={54} color="#C9D6E8" />
      <Path d="M90 84 h66" stroke={INK} strokeWidth={2} />
    </G>
  ),
  上网: () => (
    <G>
      <Backdrop />
      <Laptop x={40} y={42}>
        <Wifi x={35} y={30} />
      </Laptop>
      <Wifi x={80} y={30} color={COLORS.jade} />
    </G>
  ),
  网上: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Laptop x={40} y={30}>
        <Rect x={8} y={6} width={54} height={30} rx={3} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.2} />
        <Path d="M30 13 l12 8 l-12 8 Z" fill={COLORS.red} />
      </Laptop>
      <Wifi x={136} y={34} />
    </G>
  ),
  外国: () => (
    <G>
      <Backdrop />
      <Globe x={80} y={64} r={42} />
      <Path d="M44 30 q36 -26 72 0" stroke={INK} strokeWidth={2} strokeDasharray="4 4" fill="none" />
      <Plane x={118} y={30} scale={0.4} rotate={30} />
      <Rect x={24} y={30} width={18} height={12} fill={COLORS.red} stroke={INK} strokeWidth={1.2} />
      <Rect x={24} y={36} width={18} height={6} fill="#fff" stroke={INK} strokeWidth={1.2} />
      <Path d="M24 30 v26" stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  这样: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={40} y={14} width={80} height={92} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M58 46 h44" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <Path d="M80 30 v52" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <Path d="M54 92 l22 0" stroke={COLORS.red} strokeWidth={3} strokeLinecap="round" />
      <Path d="M72 86 l6 6 l-6 6" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Place x={108} y={50} size={56}>
        <RinaArt />
      </Place>
    </G>
  ),
  那样: () => (
    <G>
      <Backdrop />
      <Place x={4} y={50} size={60}>
        <RinaArt />
      </Place>
      <Pointer x={58} y={78} />
      <Rect x={96} y={24} width={56} height={70} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Shirt x={124} y={40} color={COLORS.red} scale={0.9} />
      <Path d="M30 40 q10 -24 40 -24 h10" stroke={INK} strokeWidth={1.4} fill="none" strokeDasharray="3 3" />
    </G>
  ),
  飞: () => (
    <G>
      <Backdrop />
      <Circle cx={30} cy={90} r={14} fill="#fff" />
      <Circle cx={44} cy={92} r={10} fill="#fff" />
      <Plane x={92} y={52} scale={1} rotate={-15} />
      <Path d="M24 56 h24 M18 66 h26 M28 76 h18" stroke={COLORS.skyEdge} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  机票: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <G transform="rotate(-8 80 60)">
        <Ticket x={25} y={33} />
      </G>
    </G>
  ),
  酒店: () => (
    <G>
      <Backdrop />
      <Tower x={44} y={22} w={72} h={84} color="#E9D3F0" />
      <Rect x={50} y={8} width={60} height={18} rx={4} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Path d="M62 18 h8 v-4 h12 a4 4 0 0 1 4 4 h12" stroke="#fff" strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Rect x={68} y={84} width={24} height={22} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Path d="M0 106 h160 v0 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#B9B2A5" />
    </G>
  ),
  动: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <G transform="translate(84 70)">
        <Path d="M-26 20 q0 -30 26 -30 q26 0 26 30 Z" fill="#F2B45A" stroke={INK} strokeWidth={2} />
        <Circle cx={0} cy={-18} r={16} fill="#F2B45A" stroke={INK} strokeWidth={2} />
        <Path
          d="M-14 -28 l-2 -14 l10 8 M14 -28 l2 -14 l-10 8"
          fill="#F2B45A"
          stroke={INK}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <Circle cx={-6} cy={-20} r={2.4} fill={INK} />
        <Circle cx={6} cy={-20} r={2.4} fill={INK} />
        <Path d="M26 14 q16 -4 12 -22" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      </G>
      <Path d="M28 50 h20 M22 64 h24 M30 78 h18" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  希望: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={6} y={44} size={70}>
        <RinaArt />
      </Place>
      <Circle cx={66} cy={50} r={4} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Circle cx={76} cy={38} r={6} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Rect x={84} y={8} width={68} height={50} rx={22} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Plane x={118} y={34} scale={0.5} />
      <Sparkle x={96} y={20} r={5} />
      <Sparkle x={142} y={46} r={5} />
    </G>
  ),
  出国: () => (
    <G>
      <Backdrop />
      <Rect x={20} y={58} width={44} height={48} rx={6} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Path d="M34 58 v-8 h16 v8" stroke={INK} strokeWidth={2.4} fill="none" />
      <Path d="M20 74 h44" stroke="#fff" strokeWidth={2} opacity={0.6} />
      <Path d="M64 92 q40 -10 64 -60" stroke={INK} strokeWidth={2} strokeDasharray="4 4" fill="none" />
      <Plane x={126} y={30} scale={0.55} rotate={-45} />
    </G>
  ),
};
