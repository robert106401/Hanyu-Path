import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import type { HSK4_U14_WORDS } from '../../content/vocab/hsk4-u14';
import { COLORS } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { INK, Place, Sparkle } from '../sceneKit';

const LEAF = '#4CAF50';
const LEAF_DARK = '#2E7D32';
const TRUNK = '#8B5A2B';
const NIGHT = '#1F2547';

/** Backdrop fills the 160×120 picture box with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.skySoft} />;
}

/** Tree draws a round leafy tree standing on y. */
function Tree(props: { x: number; y: number; scale?: number; color?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={-4} y={-26} width={8} height={26} fill={TRUNK} stroke={INK} strokeWidth={1.6} />
      <Circle cx={0} cy={-40} r={20} fill={props.color ?? LEAF} stroke={INK} strokeWidth={2} />
    </G>
  );
}

/** Pine draws a pointed evergreen tree standing on y. */
function Pine(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={-3} y={-12} width={6} height={12} fill={TRUNK} />
      <Path
        d="M0 -60 L18 -28 H8 L22 -10 H-22 L-8 -28 H-18 Z"
        fill={LEAF_DARK}
        stroke={INK}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
    </G>
  );
}

/** Mountains draws two hills along the bottom of the picture. */
function Mountains(props: { snow?: boolean }) {
  return (
    <G>
      <Path d="M0 100 L46 40 L92 100 Z" fill="#7FB77E" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M60 100 L112 30 L160 92 V100 Z" fill="#5E9E68" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      {props.snow && <Path d="M100 46 L112 30 L124 46 L116 42 L110 48 Z" fill="#fff" />}
    </G>
  );
}

/** Flower draws one bright flower on a stem. */
function Flower(props: { x: number; y: number; color: string; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M0 0 V28" stroke={LEAF_DARK} strokeWidth={2.4} />
      <Path d="M0 18 q8 -8 12 -2 q-6 6 -12 2" fill={LEAF} />
      {[0, 72, 144, 216, 288].map((a) => (
        <Circle
          key={a}
          cx={Math.cos((a * Math.PI) / 180) * 7}
          cy={Math.sin((a * Math.PI) / 180) * 7}
          r={6}
          fill={props.color}
          stroke={INK}
          strokeWidth={1.2}
        />
      ))}
      <Circle cx={0} cy={0} r={4} fill={COLORS.gold} stroke={INK} strokeWidth={1.2} />
    </G>
  );
}

/** Cloud draws a puffy cloud. */
function Cloud(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path
        d="M-26 8 a12 12 0 0 1 4 -22 a16 16 0 0 1 30 -4 a12 12 0 0 1 18 14 a10 10 0 0 1 -2 12 Z"
        fill="#fff"
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </G>
  );
}

/** Sun draws the sun with rays. */
function Sun(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 14;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      {Array.from({ length: 8 }, (_, i) => (
        <Path
          key={i}
          d={`M0 ${-r - 4} v-8`}
          stroke={COLORS.flame}
          strokeWidth={3}
          strokeLinecap="round"
          transform={`rotate(${i * 45})`}
        />
      ))}
      <Circle cx={0} cy={0} r={r} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
    </G>
  );
}

/** Star draws a five-pointed star. */
function Star(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 6;
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    const d = i % 2 === 0 ? r : r * 0.45;
    return `${props.x + Math.cos(a) * d} ${props.y + Math.sin(a) * d}`;
  });
  return <Path d={`M${pts.join(' L')} Z`} fill={COLORS.gold} />;
}

/** River draws a winding blue river across the picture. */
function River() {
  return (
    <Path d="M0 84 Q40 70 80 86 T160 80 V108 Q120 96 80 112 T0 104 Z" fill="#5BB6F0" stroke={INK} strokeWidth={1.8} />
  );
}

/** Leaf draws a single leaf, optionally autumn coloured. */
function Leaf(props: { x: number; y: number; rotate?: number; color?: string; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0}) scale(${props.scale ?? 1})`}>
      <Path d="M0 -20 Q16 -4 0 20 Q-16 -4 0 -20 Z" fill={props.color ?? LEAF} stroke={INK} strokeWidth={1.8} />
      <Path d="M0 -16 V20" stroke={INK} strokeWidth={1.2} />
    </G>
  );
}

/** Camera draws a small camera. */
function Camera(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={-26} y={-16} width={52} height={34} rx={6} fill="#444A57" stroke={INK} strokeWidth={2} />
      <Rect x={-10} y={-22} width={18} height={8} rx={2} fill="#444A57" stroke={INK} strokeWidth={1.6} />
      <Circle cx={0} cy={2} r={11} fill="#9BD1F5" stroke={INK} strokeWidth={2} />
      <Circle cx={0} cy={2} r={5} fill={INK} />
      <Circle cx={18} cy={-9} r={2.4} fill={COLORS.gold} />
    </G>
  );
}

/** Walker draws a small figure walking to the right. */
function Walker(props: { x: number; y: number; color: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Circle cx={0} cy={-34} r={7} fill="#F1C9A5" stroke={INK} strokeWidth={1.8} />
      <Rect x={-6} y={-27} width={12} height={18} rx={5} fill={props.color} stroke={INK} strokeWidth={1.4} />
      <Path d="M-3 -9 l-5 12 M3 -9 l6 12" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
    </G>
  );
}

/** HSK4_U14_SCENES draws every word taught in HSK 4 unit 14 (scenery and nature). */
export const HSK4_U14_SCENES: Record<keyof typeof HSK4_U14_WORDS, () => ReactNode> = {
  云南: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Path
        d="M34 24 l30 -8 l30 6 l26 -4 l10 20 l-8 22 l12 18 l-20 22 l-28 -4 l-24 10 l-18 -18 l-16 -6 l4 -26 Z"
        fill={COLORS.gold}
        stroke={INK}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      <Mountains snow />
      <Cloud x={120} y={26} scale={0.6} />
    </G>
  ),
  美: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Flower x={80} y={46} color={COLORS.red} scale={2.2} />
      <Sparkle x={34} y={30} r={9} />
      <Sparkle x={128} y={34} r={7} color={COLORS.flame} />
      <Sparkle x={124} y={90} r={6} />
    </G>
  ),
  风景: () => (
    <G>
      <Backdrop />
      <Sun x={128} y={26} r={10} />
      <Mountains />
      <River />
      <Tree x={24} y={90} scale={0.6} />
    </G>
  ),
  景色: () => (
    <G>
      <Backdrop color="#FDE7C8" />
      <Sun x={80} y={70} r={18} />
      <Mountains snow />
      <Cloud x={40} y={28} scale={0.6} />
    </G>
  ),
  美景: () => (
    <G>
      <Backdrop />
      <Rect x={22} y={14} width={116} height={90} rx={6} fill="#fff" stroke={INK} strokeWidth={2.4} />
      <G transform="translate(28 20) scale(0.65)">
        <Mountains snow />
        <River />
      </G>
      <Sparkle x={140} y={14} r={9} />
    </G>
  ),
  美丽: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Flower x={36} y={70} color={COLORS.red} />
      <Flower x={64} y={58} color={COLORS.gold} />
      <Flower x={96} y={66} color={COLORS.sky} />
      <Flower x={124} y={56} color="#C77DFF" />
      <Path d="M8 100 h144" stroke={LEAF_DARK} strokeWidth={4} />
      <Sparkle x={80} y={22} r={8} />
    </G>
  ),
  大自然: () => (
    <G>
      <Backdrop />
      <Sun x={30} y={26} r={10} />
      <Mountains />
      <Tree x={130} y={100} scale={0.7} />
      <Path d="M58 30 q4 -4 8 0 q4 -4 8 0" stroke={INK} strokeWidth={1.8} fill="none" />
      <Flower x={40} y={92} color={COLORS.red} scale={0.6} />
    </G>
  ),
  森林: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      {[16, 44, 72, 100, 128, 150].map((x, i) => (
        <Pine key={x} x={x} y={i % 2 ? 108 : 100} scale={i % 2 ? 1.2 : 1} />
      ))}
    </G>
  ),
  树林: () => (
    <G>
      <Backdrop />
      <Tree x={44} y={100} scale={0.9} />
      <Tree x={80} y={104} scale={1.1} color={LEAF_DARK} />
      <Tree x={116} y={100} scale={0.9} />
      <Path d="M0 102 h160" stroke={LEAF_DARK} strokeWidth={4} />
    </G>
  ),
  植物: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M58 80 h44 l-6 28 h-32 Z" fill="#C9763A" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      <Path d="M80 80 V36" stroke={LEAF_DARK} strokeWidth={3} />
      <Leaf x={66} y={54} rotate={-50} />
      <Leaf x={94} y={46} rotate={45} />
      <Leaf x={80} y={28} />
    </G>
  ),
  叶子: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Leaf x={64} y={60} rotate={-20} scale={1.8} />
      <Leaf x={114} y={66} rotate={30} scale={1.2} color={COLORS.gold} />
    </G>
  ),
  老虎: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Circle cx={60} cy={34} r={10} fill={COLORS.flame} stroke={INK} strokeWidth={2} />
      <Circle cx={100} cy={34} r={10} fill={COLORS.flame} stroke={INK} strokeWidth={2} />
      <Circle cx={80} cy={62} r={38} fill={COLORS.flame} stroke={INK} strokeWidth={2.4} />
      <Path
        d="M80 26 v12 M68 28 l4 10 M92 28 l-4 10 M44 56 h12 M44 66 h12 M104 56 h12 M104 66 h12"
        stroke={INK}
        strokeWidth={3}
        strokeLinecap="round"
      />
      <Ellipse cx={80} cy={78} rx={20} ry={14} fill="#fff" />
      <Circle cx={66} cy={56} r={4} fill={INK} />
      <Circle cx={94} cy={56} r={4} fill={INK} />
      <Path d="M76 72 h8 l-4 5 Z" fill={INK} />
      <Path d="M80 77 v4 q-6 6 -10 0 M80 81 q6 6 10 0" stroke={INK} strokeWidth={1.8} fill="none" />
    </G>
  ),
  熊: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Circle cx={54} cy={30} r={12} fill="#8B5A2B" stroke={INK} strokeWidth={2} />
      <Circle cx={106} cy={30} r={12} fill="#8B5A2B" stroke={INK} strokeWidth={2} />
      <Circle cx={80} cy={62} r={38} fill="#8B5A2B" stroke={INK} strokeWidth={2.4} />
      <Ellipse cx={80} cy={76} rx={18} ry={13} fill="#D9A877" />
      <Circle cx={66} cy={56} r={4} fill={INK} />
      <Circle cx={94} cy={56} r={4} fill={INK} />
      <Ellipse cx={80} cy={70} rx={6} ry={4} fill={INK} />
      <Path d="M80 74 v4 q-5 5 -9 1 M80 78 q5 5 9 1" stroke={INK} strokeWidth={1.8} fill="none" />
    </G>
  ),
  鲜花: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Flower x={60} y={46} color={COLORS.red} scale={1.3} />
      <Flower x={84} y={36} color="#FF80AB" scale={1.3} />
      <Flower x={106} y={50} color={COLORS.gold} scale={1.3} />
      <Path d="M56 84 L80 112 L108 84 Z" fill={COLORS.sky} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M70 6 q2 6 0 10 M100 10 q2 6 0 10" stroke={COLORS.sky} strokeWidth={2} fill="none" />
    </G>
  ),
  棵: () => (
    <G>
      <Backdrop />
      <Tree x={80} y={108} scale={1.5} />
      <Path d="M20 108 h120" stroke={LEAF_DARK} strokeWidth={4} />
      <Circle cx={36} cy={30} r={12} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M36 24 v12" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  种_zhong4: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M10 98 h140 v14 h-140 Z" fill="#A0703F" />
      <Path d="M100 98 V70" stroke={LEAF_DARK} strokeWidth={3} />
      <Leaf x={92} y={72} rotate={-50} scale={0.7} />
      <Leaf x={108} y={68} rotate={50} scale={0.7} />
      <Place x={16} y={34} size={66}>
        <LiArt />
      </Place>
      <Path d="M76 66 L96 96" stroke={INK} strokeWidth={3} />
      <Path d="M90 90 l10 10 l-12 2 Z" fill="#9AA3AE" stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  云: () => (
    <G>
      <Backdrop />
      <Cloud x={70} y={56} scale={1.6} />
      <Cloud x={130} y={30} scale={0.7} />
    </G>
  ),
  阳光: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Sun x={44} y={40} r={20} />
      <Path
        d="M70 60 L130 110 M60 72 L100 112 M80 50 L150 96"
        stroke={COLORS.gold}
        strokeWidth={6}
        strokeLinecap="round"
        opacity={0.6}
      />
      <Flower x={130} y={84} color={COLORS.red} scale={0.8} />
    </G>
  ),
  片: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Path d="M8 100 Q80 40 152 100 Z" fill={LEAF} stroke={INK} strokeWidth={2} />
      {[30, 52, 74, 96, 118, 138].map((x, i) => (
        <Pine key={x} x={x} y={98 - (i === 0 || i === 5 ? 0 : 14)} scale={0.6} />
      ))}
      <Leaf x={140} y={26} rotate={30} scale={0.8} />
    </G>
  ),
  江: () => (
    <G>
      <Backdrop />
      <Path d="M70 0 Q40 40 80 60 T60 120 H110 Q90 90 120 60 T100 0 Z" fill="#5BB6F0" stroke={INK} strokeWidth={2} />
      <Pine x={30} y={60} scale={0.7} />
      <Pine x={140} y={90} scale={0.7} />
      <Path d="M84 30 q6 -3 12 0 M76 84 q6 -3 12 0" stroke="#fff" strokeWidth={2} fill="none" />
    </G>
  ),
  海洋: () => (
    <G>
      <Backdrop />
      <Rect x={0} y={50} width={160} height={70} fill="#2E86DE" />
      <Path d="M0 50 q20 -10 40 0 t40 0 t40 0 t40 0" fill="#5BB6F0" stroke={INK} strokeWidth={2} />
      <Path
        d="M50 84 q12 -10 24 0 q-12 10 -24 0 Z M74 84 l8 -6 v12 Z"
        fill={COLORS.flame}
        stroke={INK}
        strokeWidth={1.4}
      />
      <Path
        d="M104 102 q8 -7 16 0 q-8 7 -16 0 Z M120 102 l6 -5 v10 Z"
        fill={COLORS.gold}
        stroke={INK}
        strokeWidth={1.4}
      />
    </G>
  ),
  星星: () => (
    <G>
      <Backdrop color={NIGHT} />
      <Star x={40} y={34} r={10} />
      <Star x={98} y={22} r={7} />
      <Star x={124} y={64} r={12} />
      <Star x={64} y={84} r={6} />
      <Star x={20} y={96} r={4} />
    </G>
  ),
  夜: () => (
    <G>
      <Backdrop color={NIGHT} />
      <Path d="M58 22 a26 26 0 1 0 26 34 a20 20 0 1 1 -26 -34 Z" fill={COLORS.gold} />
      <Star x={120} y={30} r={5} />
      <Star x={140} y={60} r={4} />
      <Path d="M0 120 V96 l30 -10 l30 8 l40 -14 l60 14 V120 Z" fill="#141833" />
    </G>
  ),
  夜晚: () => (
    <G>
      <Backdrop color={NIGHT} />
      <Path d="M126 18 a16 16 0 1 0 16 22 a12 12 0 1 1 -16 -22 Z" fill={COLORS.gold} />
      <Rect x={20} y={56} width={50} height={52} fill="#3A4170" stroke="#0E1230" strokeWidth={2} />
      <Rect x={84} y={40} width={44} height={68} fill="#3A4170" stroke="#0E1230" strokeWidth={2} />
      {[
        [30, 66],
        [50, 66],
        [30, 86],
        [94, 52],
        [112, 52],
        [94, 72],
        [112, 90],
      ].map(([x, y]) => (
        <Rect key={`${x}-${y}`} x={x} y={y} width={10} height={10} fill={COLORS.gold} />
      ))}
    </G>
  ),
  多么: () => (
    <G>
      <Backdrop color={NIGHT} />
      <Star x={30} y={24} r={7} />
      <Star x={130} y={20} r={8} />
      <Star x={80} y={14} r={5} />
      <Place x={40} y={36} size={80}>
        <RinaArt />
      </Place>
      <Path d="M122 50 v22" stroke={COLORS.gold} strokeWidth={6} strokeLinecap="round" />
      <Circle cx={122} cy={84} r={4} fill={COLORS.gold} />
    </G>
  ),
  散步: () => (
    <G>
      <Backdrop color="#FDE7C8" />
      <River />
      <Walker x={58} y={80} color={COLORS.red} />
      <Walker x={84} y={80} color={COLORS.sky} />
      <Path d="M0 80 h160" stroke={TRUNK} strokeWidth={3} opacity={0.4} />
      <Sun x={132} y={30} r={10} />
    </G>
  ),
  拍: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Camera x={80} y={62} scale={1.6} />
      <Path d="M30 22 l10 10 M130 22 l-10 10 M80 10 v12" stroke={COLORS.gold} strokeWidth={3.4} strokeLinecap="round" />
    </G>
  ),
  吸引: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Flower x={110} y={50} color={COLORS.red} scale={1.6} />
      <G transform="translate(42 54)">
        <Ellipse cx={0} cy={0} rx={10} ry={7} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
        <Path d="M-4 -6 v12 M2 -6 v12" stroke={INK} strokeWidth={1.6} />
        <Ellipse cx={-2} cy={-10} rx={7} ry={5} fill="#fff" stroke={INK} strokeWidth={1.2} opacity={0.9} />
      </G>
      <Path
        d="M56 54 h24 m-6 -6 l6 6 l-6 6"
        stroke={INK}
        strokeWidth={2.2}
        fill="none"
        strokeDasharray="4 3"
        strokeLinecap="round"
      />
      <Walker x={20} y={110} color={COLORS.sky} />
    </G>
  ),
  落: () => (
    <G>
      <Backdrop color="#FDE7C8" />
      <Tree x={44} y={106} scale={1.2} color={COLORS.flame} />
      <Leaf x={96} y={40} rotate={40} scale={0.6} color={COLORS.flame} />
      <Leaf x={116} y={70} rotate={-30} scale={0.6} color={COLORS.gold} />
      <Leaf x={100} y={100} rotate={80} scale={0.6} color={COLORS.flame} />
      <Path
        d="M96 52 q10 6 18 14 M114 82 q-6 8 -12 14"
        stroke={INK}
        strokeWidth={1.6}
        fill="none"
        strokeDasharray="3 3"
      />
    </G>
  ),
  使: () => (
    <G>
      <Backdrop />
      <Mountains />
      <Path d="M60 40 h14 m-5 -5 l5 5 l-5 5" stroke={INK} strokeWidth={2.4} fill="none" />
      <Circle cx={112} cy={30} r={20} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Path
        d="M102 26 q3 -4 6 0 M116 26 q3 -4 6 0 M102 34 q10 10 20 0"
        stroke={INK}
        strokeWidth={2.4}
        fill="none"
        strokeLinecap="round"
      />
      <Sun x={28} y={26} r={9} />
    </G>
  ),
  自然: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={30} y={12} width={100} height={96} rx={6} fill="#fff" stroke={INK} strokeWidth={2.4} />
      <Place x={40} y={20} size={80}>
        <RinaArt />
      </Place>
      <Leaf x={122} y={98} rotate={30} scale={0.6} />
      <Flower x={42} y={94} color={COLORS.red} scale={0.5} />
    </G>
  ),
};
