import type { ReactNode } from 'react';
import { Circle, G, Path, Rect } from 'react-native-svg';
import type { HSK3_U16_WORDS } from '../../content/vocab/hsk3-u16';
import { COLORS } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { Hand, INK, MapBackdrop, MapPin, Place, Sparkle } from '../sceneKit';

/** Backdrop fills the 160×120 picture box with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.skySoft} />;
}

/** Ground draws a strip along the bottom of the picture box. */
function Ground(props: { color?: string; y?: number }) {
  const y = props.y ?? 104;
  return <Path d={`M0 ${y} h160 v${106 - y} a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z`} fill={props.color ?? '#B9B2A5'} />;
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

/** Dial draws a round clock face; sweep shades the part of an hour that has passed, from twelve o'clock. */
function Dial(props: { x: number; y: number; r: number; sweep?: number; color?: string; hand?: number }) {
  const sweep = props.sweep ?? 0;
  const a = (sweep * 2 * Math.PI) - Math.PI / 2;
  const ex = Math.cos(a) * props.r * 0.86;
  const ey = Math.sin(a) * props.r * 0.86;
  const hand = ((props.hand ?? sweep) * 2 * Math.PI) - Math.PI / 2;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Circle cx={0} cy={0} r={props.r} fill="#fff" stroke={INK} strokeWidth={2.2} />
      {sweep > 0 && (
        <Path
          d={`M0 0 V${-props.r * 0.86} A${props.r * 0.86} ${props.r * 0.86} 0 ${sweep > 0.5 ? 1 : 0} 1 ${ex} ${ey} Z`}
          fill={props.color ?? COLORS.redSoft}
        />
      )}
      <Path d={`M0 0 L${Math.cos(hand) * props.r * 0.7} ${Math.sin(hand) * props.r * 0.7}`} stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <Path d={`M0 0 V${-props.r * 0.5}`} stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Circle cx={0} cy={0} r={2.4} fill={INK} />
    </G>
  );
}

/** Ticket draws a ticket with a tear-off stub. */
function Ticket(props: { x: number; y: number; rotate?: number; color?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Rect x={0} y={0} width={70} height={36} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={0} y={0} width={70} height={10} rx={5} fill={props.color ?? COLORS.sky} />
      <Path d="M50 3 v33" stroke={INK} strokeWidth={1.4} strokeDasharray="3 3" />
      <Path d="M8 20 h30 M8 28 h22" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    </G>
  );
}

/** Tower draws a block of flats with rows of windows. */
function Tower(props: { x: number; y: number; w: number; h: number; color: string }) {
  const rows = Math.floor((props.h - 8) / 12);
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={props.w} height={props.h} fill={props.color} stroke={INK} strokeWidth={1.8} />
      {Array.from({ length: rows }, (_, r) => (
        <G key={r}>
          <Rect x={props.w * 0.2} y={7 + r * 12} width={props.w * 0.22} height={6} fill="#fff" />
          <Rect x={props.w * 0.58} y={7 + r * 12} width={props.w * 0.22} height={6} fill="#fff" />
        </G>
      ))}
    </G>
  );
}

/** Gate draws a red gate tower with a golden double roof and an arched door. */
function Gate(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={-60} y={20} width={120} height={40} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Path d="M-14 60 v-18 a14 14 0 0 1 28 0 v18 Z" fill="#7A2A20" stroke={INK} strokeWidth={1.8} />
      <Path d="M-46 60 v-12 a8 8 0 0 1 16 0 v12 Z M30 60 v-12 a8 8 0 0 1 16 0 v12 Z" fill="#7A2A20" stroke={INK} strokeWidth={1.6} />
      <Rect x={-44} y={4} width={88} height={16} fill={COLORS.redEdge} stroke={INK} strokeWidth={1.8} />
      <Path d="M-56 4 q56 -10 112 0 l-8 -8 h-96 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <Path d="M-46 -12 q46 -9 92 0 l-8 -8 h-76 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <Path d="M-70 20 q70 -8 140 0" stroke={INK} strokeWidth={2} fill="none" />
    </G>
  );
}

/** Camera draws a compact camera with a big lens. */
function Camera(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={-30} y={-18} width={60} height={40} rx={7} fill="#4A4552" stroke={INK} strokeWidth={2} />
      <Rect x={-14} y={-25} width={20} height={9} rx={2} fill="#4A4552" stroke={INK} strokeWidth={2} />
      <Circle cx={0} cy={2} r={14} fill="#fff" stroke={INK} strokeWidth={2} />
      <Circle cx={0} cy={2} r={8} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      <Circle cx={-3} cy={-1} r={2.5} fill="#fff" />
      <Rect x={18} y={-13} width={7} height={5} rx={1} fill={COLORS.gold} />
    </G>
  );
}

/** Photo draws an instant photo of the gate, tilted by rotate degrees. */
function Photo(props: { x: number; y: number; rotate?: number; sky?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Rect x={-24} y={-28} width={48} height={56} rx={3} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={-19} y={-23} width={38} height={36} fill={props.sky ?? COLORS.skySoft} />
      <Gate x={0} y={-6} scale={0.24} />
    </G>
  );
}

/** Flash draws a camera flash burst. */
function Flash(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 10;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <Path
          key={a}
          d={`M${Math.cos((a * Math.PI) / 180) * r * 0.6} ${Math.sin((a * Math.PI) / 180) * r * 0.6} L${Math.cos((a * Math.PI) / 180) * r * 1.3} ${Math.sin((a * Math.PI) / 180) * r * 1.3}`}
          stroke={COLORS.gold}
          strokeWidth={3}
          strokeLinecap="round"
        />
      ))}
      <Circle cx={0} cy={0} r={r * 0.45} fill={COLORS.gold} />
    </G>
  );
}

/** Suitcase draws a wheeled suitcase. */
function Suitcase(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M8 0 v-10 h12 v10" stroke={INK} strokeWidth={2.4} fill="none" />
      <Rect x={0} y={0} width={28} height={34} rx={5} fill={COLORS.flame} stroke={INK} strokeWidth={2} />
      <Path d="M9 4 v26 M19 4 v26" stroke={INK} strokeWidth={1.4} opacity={0.5} />
      <Circle cx={6} cy={37} r={3} fill={INK} />
      <Circle cx={22} cy={37} r={3} fill={INK} />
    </G>
  );
}

/** Arrow draws a thick arrow from x1,y1 to x2,y2. */
function Arrow(props: { x1: number; y1: number; x2: number; y2: number; color?: string; dashed?: boolean }) {
  const a = Math.atan2(props.y2 - props.y1, props.x2 - props.x1);
  const head = (d: number) => `${props.x2 - Math.cos(a + d) * 10} ${props.y2 - Math.sin(a + d) * 10}`;
  const c = props.color ?? COLORS.red;
  return (
    <G>
      <Path
        d={`M${props.x1} ${props.y1} L${props.x2} ${props.y2}`}
        stroke={c}
        strokeWidth={4}
        strokeLinecap="round"
        strokeDasharray={props.dashed ? '6 6' : undefined}
      />
      <Path d={`M${head(0.5)} L${props.x2} ${props.y2} L${head(-0.5)}`} stroke={c} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  );
}

/** Tourist draws a small visitor in a sun hat; tint colours the shirt. */
function Tourist(props: { x: number; y: number; tint: string; flag?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M-10 30 q0 -18 10 -18 q10 0 10 18 Z" fill={props.tint} stroke={INK} strokeWidth={1.6} />
      <Circle cx={0} cy={4} r={8} fill="#F1C9A5" stroke={INK} strokeWidth={1.6} />
      <Path d="M-12 -1 h24 M-7 -1 q7 -10 14 0" stroke={INK} strokeWidth={1.6} fill={COLORS.gold} />
      {props.flag && (
        <G>
          <Path d="M10 18 V-22" stroke={INK} strokeWidth={1.8} />
          <Path d="M10 -22 l16 5 l-16 5 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
        </G>
      )}
    </G>
  );
}

/** HSK3_U16_SCENES draws every word taught in HSK 3 unit 16 (arriving in Beijing). */
export const HSK3_U16_SCENES: Record<keyof typeof HSK3_U16_WORDS, () => ReactNode> = {
  检票: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={90} y={40} width={50} height={64} rx={4} fill="#C9D6E8" stroke={INK} strokeWidth={2} />
      <Rect x={98} y={48} width={34} height={18} rx={2} fill={COLORS.jadeSoft} stroke={INK} strokeWidth={1.6} />
      <Path d="M107 57 l5 5 l10 -10" stroke={COLORS.jade} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Ticket x={22} y={46} rotate={-10} />
      <Hand x={84} y={78} rotate={-90} />
      <Ground />
    </G>
  ),
  晚点: () => (
    <G>
      <Backdrop />
      <Rect x={12} y={18} width={92} height={60} rx={6} fill={INK} />
      <Plane x={44} y={40} scale={0.38} />
      <Rect x={70} y={34} width={26} height={12} rx={3} fill={COLORS.bad} />
      <Path d="M22 58 h70 M22 68 h50" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.6} />
      <Dial x={122} y={66} r={26} sweep={0.6} color={COLORS.badSoft} />
      <Path d="M100 98 q22 14 44 -2" stroke={COLORS.bad} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  起飞: () => (
    <G>
      <Backdrop />
      <Ground color="#9A9A9A" y={98} />
      <Path d="M10 108 h28 M54 108 h28 M98 108 h28" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
      <Plane x={96} y={50} scale={0.9} rotate={-24} />
      <Path d="M22 92 q20 -6 34 -16" stroke={COLORS.skyEdge} strokeWidth={3} fill="none" strokeLinecap="round" strokeDasharray="5 5" />
    </G>
  ),
  马上: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Dial x={48} y={58} r={32} sweep={0.94} color={COLORS.jadeSoft} />
      <Rect x={42} y={18} width={12} height={8} rx={2} fill={INK} />
      <Plane x={120} y={70} scale={0.6} />
      <Path d="M70 64 h-0 M78 58 h16 M76 70 h12 M80 82 h14" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Sparkle x={140} y={36} r={8} />
    </G>
  ),
  一直: () => (
    <G>
      <Backdrop />
      <Place x={6} y={36} size={72}>
        <RinaArt />
      </Place>
      <Dial x={116} y={56} r={28} sweep={0.98} color={COLORS.skySoft} hand={0.25} />
      <Path d="M116 18 a38 38 0 1 1 -36 26" stroke={COLORS.sky} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path d="M76 38 l4 8 l7 -6" stroke={COLORS.sky} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  离开: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Path d="M14 66 l26 -22 l26 22 v38 h-52 Z" fill="#F7D9A8" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={33} y={80} width={14} height={24} fill="#8B5A2B" stroke={INK} strokeWidth={1.6} />
      <Place x={84} y={46} size={58} flip>
        <RinaArt />
      </Place>
      <Suitcase x={128} y={66} />
      <Arrow x1={70} y1={30} x2={140} y2={30} />
      <Ground color="#9BCB8B" />
    </G>
  ),
  刚: () => (
    <G>
      <Backdrop />
      <Ground color="#9A9A9A" y={92} />
      <Plane x={66} y={78} scale={0.8} />
      <Circle cx={40} cy={94} r={6} fill="#fff" opacity={0.9} />
      <Circle cx={30} cy={92} r={4} fill="#fff" opacity={0.8} />
      <Dial x={130} y={34} r={20} sweep={0.06} color={COLORS.jadeSoft} />
      <Sparkle x={104} y={24} r={6} />
    </G>
  ),
  刚刚: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Dial x={80} y={62} r={42} sweep={0.04} color={COLORS.red} />
      <Path d="M80 14 v-6" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Path d="M126 36 l6 6 l12 -14" stroke={COLORS.jade} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  直到: () => (
    <G>
      <Backdrop color="#E9E4F7" />
      <Circle cx={24} cy={42} r={12} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Path d="M138 30 a14 14 0 1 0 8 26 a11 11 0 1 1 -8 -26 Z" fill="#FFE9A8" stroke={INK} strokeWidth={2} />
      <Path d="M24 80 H128" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Path d="M136 66 v28" stroke={COLORS.red} strokeWidth={5} strokeLinecap="round" />
      <Path d="M118 70 l10 10 l-10 10" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {[40, 64, 88].map((x) => (
        <Circle key={x} cx={x} cy={80} r={4} fill={COLORS.sky} />
      ))}
    </G>
  ),
  外地: () => (
    <G>
      <MapBackdrop />
      <Circle cx={36} cy={88} r={8} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M44 82 Q80 20 112 40" stroke={INK} strokeWidth={2.4} strokeDasharray="5 5" fill="none" />
      <MapPin x={120} y={22} />
    </G>
  ),
  接: () => (
    <G>
      <Backdrop />
      <Place x={4} y={40} size={66}>
        <LiArt />
      </Place>
      <Rect x={44} y={24} width={38} height={24} rx={3} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M52 32 h22 M52 40 h16" stroke={COLORS.red} strokeWidth={3} strokeLinecap="round" />
      <Path d="M62 48 v14" stroke={INK} strokeWidth={2} />
      <Place x={94} y={44} size={60} flip>
        <RinaArt />
      </Place>
      <Suitcase x={128} y={74} />
      <Sparkle x={86} y={18} r={6} />
    </G>
  ),
  宾馆: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Tower x={36} y={26} w={88} h={80} color="#CFE6D8" />
      <Rect x={50} y={8} width={60} height={20} rx={4} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M60 22 v-8 M60 18 h28 a4 4 0 0 1 4 4 M64 16 h10 v4" stroke="#fff" strokeWidth={2.2} fill="none" strokeLinecap="round" />
      <Rect x={68} y={84} width={24} height={22} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Ground />
    </G>
  ),
  城市: () => (
    <G>
      <Backdrop />
      <Tower x={10} y={50} w={26} h={56} color="#C9D6E8" />
      <Tower x={38} y={26} w={30} h={80} color="#F7D9A8" />
      <Tower x={70} y={40} w={24} h={66} color="#E9D3F0" />
      <Tower x={96} y={18} w={30} h={88} color="#CFE6D8" />
      <Tower x={128} y={56} w={24} h={50} color="#FFE1C2" />
      <Ground color="#9A9A9A" />
    </G>
  ),
  市: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Path d="M20 60 q4 -40 50 -44 q46 -2 70 24 q12 30 -10 56 q-40 22 -86 4 q-26 -14 -24 -40 Z" fill="#fff" stroke={COLORS.red} strokeWidth={3} strokeDasharray="7 5" />
      <Tower x={50} y={46} w={18} h={40} color="#C9D6E8" />
      <Tower x={70} y={34} w={20} h={52} color="#F7D9A8" />
      <Tower x={92} y={50} w={18} h={36} color="#E9D3F0" />
      <Path d="M40 86 h82" stroke={INK} strokeWidth={2} />
    </G>
  ),
  地方: () => (
    <G>
      <MapBackdrop />
      <MapPin x={80} y={30} />
      <Path d="M64 92 q16 8 32 0" stroke={INK} strokeWidth={2} fill="none" opacity={0.4} />
    </G>
  ),
  不久: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <G transform="translate(80 60)">
        <Path d="M-26 -42 h52 M-26 42 h52" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        <Path d="M-22 -40 q0 26 18 38 q-18 12 -18 38 h44 q0 -26 -18 -38 q18 -12 18 -38 Z" fill="#fff" stroke={INK} strokeWidth={2.2} />
        <Path d="M-18 -36 h36 q-2 18 -18 30 q-16 -12 -18 -30 Z" fill={COLORS.gold} />
        <Path d="M0 -6 v36" stroke={COLORS.gold} strokeWidth={2} />
        <Path d="M-10 36 q10 -8 20 0 Z" fill={COLORS.gold} />
      </G>
      <Path d="M124 40 l8 -8 M130 52 h12 M124 64 l8 8" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  天安门: () => (
    <G>
      <Backdrop />
      <Gate x={80} y={46} scale={1} />
      <Ground color="#D9D2C5" y={106} />
    </G>
  ),
  听说: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={4} y={40} size={72}>
        <RinaArt />
      </Place>
      <Path d="M70 54 q6 6 0 12 M76 50 q10 10 0 20" stroke={COLORS.sky} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Rect x={86} y={14} width={66} height={52} rx={24} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Gate x={119} y={34} scale={0.36} />
      <Circle cx={82} cy={68} r={4} fill="#fff" stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  有名: () => (
    <G>
      <Backdrop color="#2B2A35" />
      <Path d="M80 0 L36 112 h88 Z" fill={COLORS.gold} opacity={0.25} />
      <Path
        d="M80 26 l9 20 l22 2 l-17 14 l6 22 l-20 -12 l-20 12 l6 -22 l-17 -14 l22 -2 Z"
        fill={COLORS.gold}
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Sparkle x={36} y={30} r={7} />
      <Sparkle x={128} y={40} r={8} />
      <Sparkle x={118} y={92} r={5} />
    </G>
  ),
  游客: () => (
    <G>
      <Backdrop />
      <Gate x={80} y={24} scale={0.5} />
      <Tourist x={36} y={70} tint={COLORS.flame} flag />
      <Tourist x={66} y={76} tint={COLORS.sky} />
      <Tourist x={94} y={72} tint={COLORS.jade} />
      <Tourist x={124} y={78} tint="#C77DDB" />
      <Ground color="#D9D2C5" y={108} />
    </G>
  ),
  后来: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={10} y={24} width={56} height={72} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Plane x={38} y={60} scale={0.5} />
      <Arrow x1={72} y1={60} x2={90} y2={60} />
      <Rect x={96} y={24} width={56} height={72} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Gate x={124} y={52} scale={0.36} />
      <Path d="M100 86 h48" stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  相机: () => (
    <G>
      <Backdrop />
      <Camera x={80} y={62} scale={1.4} />
    </G>
  ),
  照相: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={14} y={38} size={74}>
        <RinaArt />
      </Place>
      <Camera x={92} y={72} scale={0.7} />
      <Flash x={118} y={40} r={12} />
    </G>
  ),
  照: () => (
    <G>
      <Backdrop />
      <Camera x={34} y={58} scale={0.8} />
      <Path d="M58 44 L112 22 M58 72 L112 100" stroke={COLORS.gold} strokeWidth={3} strokeDasharray="5 4" />
      <Path d="M58 44 L112 22 L112 100 L58 72 Z" fill={COLORS.gold} opacity={0.18} />
      <Place x={96} y={32} size={60}>
        <LiArt />
      </Place>
    </G>
  ),
  照片: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Photo x={80} y={60} rotate={-6} />
      <Sparkle x={122} y={28} r={7} />
    </G>
  ),
  张: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Photo x={46} y={62} rotate={-14} />
      <Photo x={80} y={58} rotate={0} sky="#FFE1C2" />
      <Photo x={114} y={62} rotate={14} sky={COLORS.jadeSoft} />
    </G>
  ),
};
