import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import type { HSK4_U37_WORDS } from '../../content/vocab/hsk4-u37';
import { COLORS } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { Hand, INK, Place, Pointer, Sparkle } from '../sceneKit';

/** Backdrop fills the 160×120 picture box with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.skySoft} />;
}

/** Glasses draws a pair of round glasses centred on x,y; scale 1 fits a 100-unit face. */
function Glasses(props: { x: number; y: number; scale?: number; color?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Circle cx={-9} cy={0} r={7} fill="#E8F4FF" fillOpacity={0.5} stroke={props.color ?? INK} strokeWidth={2.2} />
      <Circle cx={9} cy={0} r={7} fill="#E8F4FF" fillOpacity={0.5} stroke={props.color ?? INK} strokeWidth={2.2} />
      <Path d="M-2 0 h4 M-16 -1 l-6 -3 M16 -1 l6 -3" stroke={props.color ?? INK} strokeWidth={2.2} strokeLinecap="round" />
    </G>
  );
}

/** Beanie draws a knitted hat with a pompom, centred on x with its brim at y. */
function Beanie(props: { x: number; y: number; scale?: number; color?: string }) {
  const color = props.color ?? COLORS.red;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M-22 0 Q-22 -26 0 -26 Q22 -26 22 0 Z" fill={color} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={-24} y={-4} width={48} height={10} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Circle cx={0} cy={-28} r={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M-10 -18 v12 M0 -21 v15 M10 -18 v12" stroke={INK} strokeWidth={1.2} opacity={0.5} />
    </G>
  );
}

/** Sweater draws a knitted jumper with stripes at x,y (top-left of the body). */
function Sweater(props: { x: number; y: number; scale?: number; color?: string }) {
  const color = props.color ?? '#E7A23C';
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path
        d="M20 0 Q30 8 40 0 L58 6 L72 40 L60 46 L54 32 V72 H6 V32 L0 46 L-12 40 L2 6 Z"
        fill={color}
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Path d="M6 42 H54 M6 52 H54" stroke="#fff" strokeWidth={4} />
      <Path d="M6 66 H54" stroke={INK} strokeWidth={1.2} strokeDasharray="2 3" />
    </G>
  );
}

/** Coat draws a long buttoned coat at x,y (top-left of the shoulders). */
function Coat(props: { x: number; y: number; scale?: number; color?: string }) {
  const color = props.color ?? '#5B6B8C';
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path
        d="M18 0 L30 14 L42 0 L58 6 L68 60 L56 62 L52 30 V92 H8 V30 L4 62 L-8 60 L2 6 Z"
        fill={color}
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Path d="M30 14 V92" stroke={INK} strokeWidth={1.6} />
      <Path d="M18 0 L26 22 L30 14 M42 0 L34 22 L30 14" fill="none" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      {[34, 50, 66].map((y) => (
        <Circle key={y} cx={36} cy={y} r={2.4} fill={COLORS.gold} stroke={INK} strokeWidth={1} />
      ))}
    </G>
  );
}

/** Sock draws one sock with a striped top, toe pointing right. */
function Sock(props: { x: number; y: number; color: string; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Path
        d="M0 0 H18 V40 Q18 46 24 48 L38 52 Q46 56 42 64 Q40 68 32 66 L8 60 Q0 58 0 50 Z"
        fill={props.color}
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Path d="M0 6 H18 M0 12 H18" stroke="#fff" strokeWidth={3} />
    </G>
  );
}

/** Shoe draws a polished leather shoe, toe pointing right. */
function Shoe(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path
        d="M0 0 Q4 -14 18 -14 Q24 -6 34 -6 Q52 -6 60 2 Q64 8 60 12 H0 Z"
        fill="#3A2A22"
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Rect x={-1} y={10} width={63} height={5} rx={2} fill="#1E1612" />
      <Path d="M36 -2 Q44 -2 50 2" stroke="#fff" strokeWidth={2} opacity={0.6} fill="none" strokeLinecap="round" />
      <Path d="M20 -10 l6 4 M24 -12 l6 4" stroke="#C9A27A" strokeWidth={1.4} />
    </G>
  );
}

/** Trunk draws a tree with a trunk of the given width standing on y. */
function Trunk(props: { x: number; y: number; w: number; dim?: boolean }) {
  const leaf = props.dim ? COLORS.locked : '#6CC071';
  const bark = props.dim ? COLORS.lockedEdge : '#9A6A3D';
  return (
    <G>
      <Rect x={props.x - props.w / 2} y={props.y - 60} width={props.w} height={60} fill={bark} stroke={INK} strokeWidth={2} />
      <Circle cx={props.x} cy={props.y - 72} r={22 + props.w / 3} fill={leaf} stroke={INK} strokeWidth={2} />
    </G>
  );
}

/** Stick draws a simple stick figure; arms and legs are given as end points relative to the hips. */
function Stick(props: { x: number; y: number; arms: readonly [number, number, number, number]; legs: readonly [number, number, number, number]; color?: string }) {
  const [ax1, ay1, ax2, ay2] = props.arms;
  const [lx1, ly1, lx2, ly2] = props.legs;
  const color = props.color ?? COLORS.red;
  return (
    <G transform={`translate(${props.x} ${props.y})`} stroke={color} strokeWidth={5} strokeLinecap="round" fill="none">
      <Circle cx={0} cy={-38} r={8} fill={color} />
      <Path d="M0 -28 V0" />
      <Path d={`M0 -22 L${ax1} ${ay1} M0 -22 L${ax2} ${ay2}`} />
      <Path d={`M0 0 L${lx1} ${ly1} M0 0 L${lx2} ${ly2}`} />
    </G>
  );
}

/** Arrow draws a short bold arrow from x1,y1 to x2,y2. */
function Arrow(props: { x1: number; y1: number; x2: number; y2: number; color?: string }) {
  const angle = Math.atan2(props.y2 - props.y1, props.x2 - props.x1);
  const head = (a: number) => `${props.x2 - 8 * Math.cos(angle + a)} ${props.y2 - 8 * Math.sin(angle + a)}`;
  const color = props.color ?? COLORS.red;
  return (
    <G stroke={color} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <Path d={`M${props.x1} ${props.y1} L${props.x2} ${props.y2}`} />
      <Path d={`M${head(0.5)} L${props.x2} ${props.y2} L${head(-0.5)}`} />
    </G>
  );
}

/** HSK4_U37_SCENES draws one picture per word of HSK 4 unit 37 (describing people). */
export const HSK4_U37_SCENES: Record<keyof typeof HSK4_U37_WORDS, () => ReactNode> = {
  样子: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={44} y={10} width={72} height={88} rx={6} fill="#fff" stroke={INK} strokeWidth={2.4} />
      <Rect x={50} y={16} width={60} height={64} rx={3} fill={COLORS.skySoft} />
      <Place x={50} y={20} size={60}>
        <LiArt />
      </Place>
      <Rect x={58} y={86} width={44} height={5} rx={2.5} fill={COLORS.line} />
      <Sparkle x={128} y={22} r={7} />
      <Sparkle x={32} y={84} r={5} />
    </G>
  ),
  戴: () => (
    <G>
      <Backdrop />
      <Place x={40} y={26} size={86}>
        <LiArt />
      </Place>
      <Glasses x={83} y={14} scale={1.2} />
      <Arrow x1={83} y1={24} x2={83} y2={42} />
      <Hand x={116} y={18} rotate={-20} color="#F3CFAE" />
    </G>
  ),
  眼镜: () => (
    <G>
      <Backdrop />
      <Glasses x={80} y={60} scale={3.2} />
      <Sparkle x={58} y={50} r={5} color="#fff" />
      <Sparkle x={116} y={50} r={5} color="#fff" />
    </G>
  ),
  帽子: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Beanie x={80} y={84} scale={2} />
    </G>
  ),
  镜子: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M80 104 V112 M60 114 H100" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Ellipse cx={80} cy={56} rx={36} ry={48} fill="#C9A27A" stroke={INK} strokeWidth={2.4} />
      <Ellipse cx={80} cy={56} rx={29} ry={41} fill="#DDF0FB" />
      <Place x={58} y={30} size={44}>
        <RinaArt />
      </Place>
      <Path d="M62 30 L72 20 M66 40 L80 26" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.8} />
    </G>
  ),
  毛衣: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Sweater x={50} y={18} scale={1.2} />
    </G>
  ),
  外套: () => (
    <G>
      <Backdrop />
      <Coat x={54} y={8} scale={1.1} />
      <Path d="M18 30 l4 4 M14 50 l4 4 M138 26 l4 4 M142 60 l4 4" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  袜子: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Sock x={42} y={22} color={COLORS.sky} />
      <Sock x={82} y={30} color={COLORS.sky} rotate={6} />
    </G>
  ),
  皮鞋: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Shoe x={24} y={70} />
      <Shoe x={78} y={88} />
      <Sparkle x={70} y={52} r={6} />
    </G>
  ),
  脱: () => (
    <G>
      <Backdrop />
      <Place x={8} y={30} size={80}>
        <RinaArt />
      </Place>
      <Coat x={104} y={22} scale={0.6} color="#5B6B8C" />
      <Arrow x1={78} y1={70} x2={100} y2={52} />
    </G>
  ),
  厚: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={22} y={34} width={64} height={60} rx={4} fill={COLORS.red} stroke={INK} strokeWidth={2.4} />
      <Path d="M26 44 H82 M26 54 H82 M26 64 H82 M26 74 H82 M26 84 H82" stroke="#fff" strokeWidth={1.6} opacity={0.8} />
      <Rect x={104} y={84} width={40} height={10} rx={2} fill={COLORS.locked} stroke={INK} strokeWidth={2} />
      <Path d="M8 94 H152" stroke={INK} strokeWidth={2} />
      <Path d="M12 34 V94 M8 38 l4 -4 l4 4 M8 90 l4 4 l4 -4" stroke={INK} strokeWidth={1.8} fill="none" />
    </G>
  ),
  轻: () => (
    <G>
      <Backdrop />
      <Path d="M80 100 Q72 70 92 30 Q110 40 104 64 Q98 86 80 100 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M80 100 Q90 70 98 36" stroke={INK} strokeWidth={1.6} fill="none" />
      <Path d="M88 70 l10 -4 M86 80 l10 -2 M90 58 l10 -6" stroke={INK} strokeWidth={1} opacity={0.5} />
      <Path d="M40 40 q6 -4 12 0 M50 30 q6 -4 12 0 M112 96 q6 -4 12 0" stroke={COLORS.skyEdge} strokeWidth={2} fill="none" strokeLinecap="round" />
    </G>
  ),
  深: () => (
    <G>
      <Backdrop color="#F4F1EC" />
      <Rect x={22} y={26} width={50} height={60} rx={8} fill="#BFE0F7" stroke={INK} strokeWidth={2} />
      <Rect x={88} y={26} width={50} height={60} rx={8} fill="#1F3F73" stroke={INK} strokeWidth={2.4} />
      <Path d="M86 22 h54 v68 h-54 Z" fill="none" stroke={COLORS.red} strokeWidth={3} strokeDasharray="5 4" />
      <Pointer x={98} y={96} />
    </G>
  ),
  粗: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Trunk x={56} y={110} w={34} />
      <Trunk x={128} y={110} w={8} dim />
    </G>
  ),
  细: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M20 40 Q50 20 80 40 T140 40" stroke={COLORS.lockedEdge} strokeWidth={16} fill="none" strokeLinecap="round" />
      <Path d="M20 82 Q50 62 80 82 T140 82" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Sparkle x={146} y={70} r={6} />
    </G>
  ),
  抬: () => (
    <G>
      <Backdrop />
      <Rect x={36} y={50} width={88} height={10} rx={3} fill="#C9884E" stroke={INK} strokeWidth={2} />
      <Path d="M44 60 V92 M116 60 V92" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <Hand x={40} y={66} color="#F3CFAE" />
      <Hand x={120} y={66} color="#E9B48C" />
      <Arrow x1={20} y1={86} x2={20} y2={40} />
      <Arrow x1={140} y1={86} x2={140} y2={40} />
    </G>
  ),
  抬头: () => (
    <G>
      <Backdrop color="#2B3A67" />
      <Circle cx={128} cy={22} r={4} fill={COLORS.gold} />
      <Sparkle x={102} y={16} r={7} />
      <Sparkle x={140} y={46} r={5} />
      <G transform="rotate(-18 60 80)">
        <Place x={20} y={40} size={80}>
          <RinaArt />
        </Place>
      </G>
      <Arrow x1={80} y1={44} x2={100} y2={24} color={COLORS.gold} />
    </G>
  ),
  点头: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <G transform="rotate(10 80 100)">
        <Place x={40} y={24} size={84}>
          <LiArt />
        </Place>
      </G>
      <Path d="M30 30 Q22 50 30 70" stroke={COLORS.jadeEdge} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path d="M132 30 Q140 50 132 70" stroke={COLORS.jadeEdge} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Arrow x1={136} y1={44} x2={134} y2={70} color={COLORS.jadeEdge} />
    </G>
  ),
  动作: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Stick x={40} y={84} arms={[-18, -40, 18, -10]} legs={[-14, 24, 14, 24]} />
      <Stick x={80} y={84} arms={[-20, -26, 20, -26]} legs={[-20, 20, 6, 26]} color={COLORS.sky} />
      <Stick x={120} y={84} arms={[-16, -8, 18, -40]} legs={[-6, 26, 22, 14]} color={COLORS.jade} />
      <Path d="M56 40 q4 -6 8 0 M96 36 q4 -6 8 0" stroke={INK} strokeWidth={1.6} fill="none" />
    </G>
  ),
  理发: () => (
    <G>
      <Backdrop />
      <G transform="translate(70 56) rotate(-30)">
        <Circle cx={-10} cy={22} r={8} fill="none" stroke={COLORS.red} strokeWidth={4} />
        <Circle cx={10} cy={22} r={8} fill="none" stroke={COLORS.red} strokeWidth={4} />
        <Path d="M-6 15 L8 -30 L2 -30 Z M6 15 L-8 -30 L-2 -30 Z" fill="#C9D3DE" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      </G>
      <Rect x={104} y={30} width={14} height={66} rx={3} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      {[38, 46, 54, 62, 70, 78, 86].map((y) => (
        <Path key={y} d={`M118 ${y} h12`} stroke={INK} strokeWidth={2} />
      ))}
      <Path d="M30 96 q4 -6 8 0 M40 102 q4 -6 8 0 M52 98 q4 -6 8 0" stroke="#24212B" strokeWidth={2} fill="none" />
    </G>
  ),
  著名: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M30 50 L80 26 L130 50 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={38} y={50} width={84} height={48} fill="#F7D9A8" stroke={INK} strokeWidth={2} />
      {[48, 66, 84, 102].map((x) => (
        <Rect key={x} x={x} y={58} width={8} height={40} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      ))}
      <Rect x={20} y={98} width={120} height={8} fill="#C9A27A" stroke={INK} strokeWidth={2} />
      <Sparkle x={20} y={24} r={8} />
      <Sparkle x={142} y={22} r={8} />
      <Sparkle x={80} y={12} r={6} />
    </G>
  ),
  有着: () => (
    <G>
      <Backdrop />
      <Rect x={30} y={30} width={100} height={60} fill="#F7E8C8" stroke={INK} strokeWidth={2} />
      <Rect x={22} y={26} width={10} height={68} rx={5} fill="#9A6A3D" stroke={INK} strokeWidth={2} />
      <Rect x={128} y={26} width={10} height={68} rx={5} fill="#9A6A3D" stroke={INK} strokeWidth={2} />
      <Path d="M44 50 H116 M44 62 H116 M44 74 H96" stroke={INK} strokeWidth={2.4} strokeLinecap="round" opacity={0.6} />
      <Circle cx={112} cy={76} r={9} fill={COLORS.red} />
    </G>
  ),
  熟: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={6} y={34} size={78}>
        <RinaArt />
      </Place>
      <Place x={76} y={34} size={78}>
        <LiArt />
      </Place>
      <Path d="M80 28 c-6 -10 -20 -2 -12 8 l12 12 l12 -12 c8 -10 -6 -18 -12 -8 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  强: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path
        d="M40 100 L40 70 Q40 58 52 56 L76 54 Q72 34 84 26 Q100 18 108 32 Q112 40 104 46 L96 50 Q112 52 116 66 Q118 86 98 92 Q80 96 64 94 L64 100 Z"
        fill="#E9B48C"
        stroke={INK}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      <Path d="M86 62 Q96 58 104 66" stroke={INK} strokeWidth={1.6} fill="none" />
      <Sparkle x={128} y={30} r={8} />
      <Sparkle x={30} y={40} r={6} />
    </G>
  ),
  尽管: () => (
    <G>
      <Backdrop color="#DDE6F0" />
      {[
        [20, 18],
        [52, 30],
        [130, 16],
        [146, 52],
        [24, 70],
        [110, 40],
      ].map(([x, y]) => (
        <Path key={`${x}-${y}`} d={`M${x - 5} ${y} h10 M${x} ${y - 5} v10 M${x - 4} ${y - 4} l8 8 M${x + 4} ${y - 4} l-8 8`} stroke="#fff" strokeWidth={2} />
      ))}
      <Stick x={82} y={82} arms={[-20, -8, 18, -34]} legs={[-20, 20, 16, 24]} color={COLORS.sky} />
      <Path d="M44 64 h16 M40 74 h16 M46 84 h14" stroke={INK} strokeWidth={2} strokeLinecap="round" opacity={0.5} />
      <Rect x={0} y={106} width={160} height={14} rx={0} fill="#fff" />
    </G>
  ),
};
