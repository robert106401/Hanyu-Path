import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK3_U5_WORDS } from '../../content/vocab/hsk3-u5';
import { COLORS, FONT } from '../../theme';
import { FamilyArt, FamilyMember, RinaArt } from '../characters';
import { Clock, INK, Place, Sparkle } from '../sceneKit';

const SKIN = '#E2AA80';
const DIRT = '#8B6B4A';

/** Backdrop fills the 160×120 picture frame with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.goldSoft} />;
}

/** Floor draws a wooden floor strip across the bottom. */
function Floor(props: { y?: number }) {
  const y = props.y ?? 96;
  return (
    <G>
      <Rect x={0} y={y} width={160} height={120 - y} fill="#E8C9A0" />
      <Line x1={0} y1={y} x2={160} y2={y} stroke={INK} strokeWidth={1.4} />
    </G>
  );
}

/** Broom draws a broom leaning at an angle, bristles at the bottom. */
function Broom(props: { x: number; y: number; rotate?: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0}) scale(${props.scale ?? 1})`}>
      <Rect x={-2.5} y={-60} width={5} height={60} rx={2} fill="#B07A45" stroke={INK} strokeWidth={1.4} />
      <Path d="M-6 0 h12 l8 22 h-28 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Path d="M-8 8 l-3 14 M0 8 v14 M8 8 l3 14" stroke={COLORS.goldEdge} strokeWidth={1.4} />
    </G>
  );
}

/** Washer draws a front-loading washing machine; spin adds clothes and suds in the window. */
function Washer(props: { x: number; y: number; scale?: number; spin?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={0} y={0} width={56} height={64} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Line x1={0} y1={14} x2={56} y2={14} stroke={INK} strokeWidth={1.4} />
      <Circle cx={10} cy={7} r={3} fill={COLORS.jade} />
      <Rect x={30} y={4} width={20} height={6} rx={2} fill={COLORS.skySoft} stroke={INK} strokeWidth={1} />
      <Circle cx={28} cy={40} r={18} fill={COLORS.lineEdge} stroke={INK} strokeWidth={2} />
      <Circle cx={28} cy={40} r={13} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.4} />
      {props.spin && (
        <G>
          <Path d="M18 44 q6 -8 12 -2 q6 6 10 -2" stroke={COLORS.red} strokeWidth={4} fill="none" strokeLinecap="round" />
          <Circle cx={22} cy={34} r={3} fill="#fff" stroke={COLORS.sky} strokeWidth={1} />
          <Circle cx={34} cy={33} r={2.4} fill="#fff" stroke={COLORS.sky} strokeWidth={1} />
        </G>
      )}
    </G>
  );
}

/** Shirt draws a T-shirt; dirty adds brown stains, clean adds sparkles. */
function Shirt(props: { x: number; y: number; color?: string; dirty?: boolean; clean?: boolean; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path
        d="M-12 -24 L-30 -14 L-22 0 L-16 -4 V26 H16 V-4 L22 0 L30 -14 L12 -24 Q0 -14 -12 -24 Z"
        fill={props.color ?? COLORS.sky}
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      {props.dirty && (
        <G>
          <Ellipse cx={-6} cy={4} rx={6} ry={4} fill={DIRT} />
          <Ellipse cx={8} cy={14} rx={4} ry={3} fill={DIRT} />
          <Circle cx={4} cy={-8} r={2.4} fill={DIRT} />
        </G>
      )}
      {props.clean && (
        <G>
          <Sparkle x={-30} y={-28} r={7} color="#fff" />
          <Sparkle x={28} y={-30} r={6} />
        </G>
      )}
    </G>
  );
}

/** Toothbrush draws a toothbrush lying flat with a dab of paste. */
function Toothbrush(props: { x: number; y: number; rotate?: number; color?: string; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0}) scale(${props.scale ?? 1})`}>
      <Rect x={-44} y={-5} width={70} height={10} rx={5} fill={props.color ?? COLORS.jade} stroke={INK} strokeWidth={1.6} />
      <Rect x={22} y={-16} width={22} height={11} rx={2} fill="#fff" stroke={INK} strokeWidth={1.4} />
      {[0, 1, 2, 3].map((i) => (
        <Line key={i} x1={26 + i * 5} y1={-15} x2={26 + i * 5} y2={-6} stroke={COLORS.sky} strokeWidth={1.6} />
      ))}
    </G>
  );
}

/** Bubbles scatters soap bubbles around a point. */
function Bubbles(props: { x: number; y: number }) {
  return (
    <G>
      {[
        [0, 0, 6],
        [12, -10, 4],
        [-12, -8, 5],
        [6, -20, 3],
      ].map(([dx, dy, r], i) => (
        <Circle key={i} cx={props.x + dx} cy={props.y + dy} r={r} fill="#fff" stroke={COLORS.sky} strokeWidth={1.4} />
      ))}
    </G>
  );
}

/** Heart draws a small red heart centred at x,y. */
function Heart(props: { x: number; y: number; s?: number }) {
  const s = props.s ?? 1;
  return (
    <Path
      d={`M${props.x} ${props.y + 8 * s} C${props.x - 16 * s} ${props.y - 2 * s} ${props.x - 8 * s} ${props.y - 14 * s} ${props.x} ${props.y - 5 * s} C${props.x + 8 * s} ${props.y - 14 * s} ${props.x + 16 * s} ${props.y - 2 * s} ${props.x} ${props.y + 8 * s} Z`}
      fill={COLORS.red}
      stroke={INK}
      strokeWidth={1.4}
    />
  );
}

/** Tears draws two tear drops under a face at x,y. */
function Tears(props: { x: number; y: number }) {
  return (
    <G>
      <Path d={`M${props.x - 8} ${props.y} q4 8 0 11 q-4 -3 0 -11 Z`} fill={COLORS.sky} stroke={INK} strokeWidth={1} />
      <Path d={`M${props.x + 8} ${props.y + 2} q4 8 0 11 q-4 -3 0 -11 Z`} fill={COLORS.sky} stroke={INK} strokeWidth={1} />
    </G>
  );
}

/** Ring draws a wedding ring with a small gem. */
function Ring(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 10;
  return (
    <G>
      <Circle cx={props.x} cy={props.y} r={r} fill="none" stroke={COLORS.gold} strokeWidth={4} />
      <Path d={`M${props.x - 5} ${props.y - r - 2} l5 -7 l5 7 l-5 4 Z`} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.2} />
    </G>
  );
}

/** Uncle draws Rina's uncle: like Dad but with a green shirt and a moustache. */
function Uncle() {
  return (
    <G>
      <Path d="M14 100 Q16 72 50 70 Q84 72 86 100 Z" fill={COLORS.jade} />
      <Path d="M42 70 L50 82 L58 70 Z" fill="#fff" />
      <Ellipse cx={50} cy={48} rx={20} ry={22} fill={SKIN} />
      <Path d="M30 44 Q28 22 50 22 Q72 22 70 44 Q64 32 50 32 Q38 32 30 44 Z" fill="#3A2A22" />
      <Circle cx={42} cy={48} r={2.6} fill={INK} />
      <Circle cx={58} cy={48} r={2.6} fill={INK} />
      <Path d="M40 58 Q50 54 60 58" stroke="#3A2A22" strokeWidth={3.4} fill="none" strokeLinecap="round" />
      <Path d="M44 63 Q50 66 56 63" stroke={INK} strokeWidth={1.6} fill="none" strokeLinecap="round" />
    </G>
  );
}

/** Aunt draws the uncle's new wife with a flower in her hair. */
function Aunt() {
  return (
    <G>
      <Path d="M18 100 Q20 74 50 72 Q80 74 82 100 Z" fill="#fff" stroke={COLORS.lineEdge} strokeWidth={1.4} />
      <Path d="M24 56 Q22 22 50 22 Q78 22 76 56 L78 80 L22 80 Z" fill="#2B2730" />
      <Ellipse cx={50} cy={52} rx={18} ry={20} fill={SKIN} />
      <Path d="M32 46 Q36 30 50 30 Q64 30 68 46 Q58 38 50 38 Q42 38 32 46 Z" fill="#2B2730" />
      <Circle cx={43} cy={52} r={2.4} fill={INK} />
      <Circle cx={57} cy={52} r={2.4} fill={INK} />
      <Path d="M44 61 Q50 65 56 61" stroke={INK} strokeWidth={1.8} fill="none" strokeLinecap="round" />
      <Circle cx={70} cy={30} r={6} fill={COLORS.red} stroke={INK} strokeWidth={1} />
      <Circle cx={70} cy={30} r={2} fill={COLORS.gold} />
    </G>
  );
}

/** Label writes short Latin text or digits. */
function Label(props: { x: number; y: number; text: string; size?: number; color?: string }) {
  return (
    <SvgText x={props.x} y={props.y} fontSize={props.size ?? 14} fontWeight="900" fontFamily={FONT.ui} fill={props.color ?? INK} textAnchor="middle">
      {props.text}
    </SvgText>
  );
}

/** HSK3_U5_SCENES draws every word taught in HSK 3 unit 5 (chores and family). */
export const HSK3_U5_SCENES: Record<keyof typeof HSK3_U5_WORDS, () => ReactNode> = {
  打扫: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Floor />
      <Place x={24} y={22} size={78}>
        <FamilyArt member={FamilyMember.Mum} />
      </Place>
      <Broom x={100} y={74} rotate={24} />
      <Path d="M88 84 L74 70" stroke={SKIN} strokeWidth={7} strokeLinecap="round" />
      <Sparkle x={128} y={40} r={8} />
      <Sparkle x={142} y={64} r={6} color="#fff" />
      <Path d="M118 104 q6 -6 12 0 M132 108 q6 -6 12 0" stroke={COLORS.muted} strokeWidth={1.6} fill="none" />
    </G>
  ),
  扫: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Floor y={92} />
      <Broom x={64} y={80} rotate={-30} scale={1.2} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Circle key={i} cx={96 + i * 8} cy={100 + (i % 2) * 4} r={2.6} fill={DIRT} />
      ))}
      <Path d="M84 92 q10 -8 24 -4" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" strokeDasharray="3 4" />
      <Path d="M120 72 q6 -6 12 0" stroke={COLORS.muted} strokeWidth={2} fill="none" />
    </G>
  ),
  干净: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Shirt x={80} y={64} color="#fff" clean scale={1.4} />
      <Sparkle x={130} y={86} r={8} />
      <Sparkle x={30} y={90} r={6} color={COLORS.sky} />
    </G>
  ),
  脏: () => (
    <G>
      <Backdrop color="#F2E6D6" />
      <Shirt x={80} y={64} color="#fff" dirty scale={1.4} />
      <Path d="M30 30 q4 -6 8 0 q4 6 8 0 M116 24 q4 -6 8 0 q4 6 8 0" stroke="#9AAA5A" strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </G>
  ),
  洗衣机: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Floor y={104} />
      <Washer x={52} y={34} scale={1.1} spin />
      <Bubbles x={124} y={44} />
    </G>
  ),
  放: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={20} y={80} width={120} height={8} rx={2} fill="#B07A45" stroke={INK} strokeWidth={1.6} />
      <Path d="M30 88 v26 M130 88 v26" stroke={INK} strokeWidth={4} />
      <Rect x={62} y={50} width={36} height={14} rx={2} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Rect x={60} y={64} width={40} height={14} rx={2} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      <Path d="M48 26 q-6 18 8 30" stroke={SKIN} strokeWidth={8} strokeLinecap="round" fill="none" />
      <Path d="M112 30 v28 M104 50 l8 8 l8 -8" stroke={COLORS.jade} strokeWidth={3.4} fill="none" strokeLinecap="round" />
    </G>
  ),
  把: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Floor y={104} />
      <Washer x={98} y={40} />
      <Shirt x={36} y={44} color={COLORS.red} dirty scale={0.8} />
      <Path d="M58 46 Q84 20 116 60" stroke={COLORS.jade} strokeWidth={3.4} fill="none" strokeLinecap="round" strokeDasharray="5 5" />
      <Path d="M108 58 l8 4 l2 -9" stroke={COLORS.jade} strokeWidth={3.4} fill="none" strokeLinecap="round" />
    </G>
  ),
  刷: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Path d="M58 46 h44 l-6 52 h-32 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M102 56 q18 0 14 18 q-2 10 -16 10" stroke={INK} strokeWidth={2} fill="none" />
      <Toothbrush x={74} y={40} rotate={-60} color={COLORS.flame} scale={0.9} />
      <Bubbles x={60} y={44} />
      <Path d="M40 70 h10 M38 80 h12" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    </G>
  ),
  牙刷: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Toothbrush x={86} y={70} rotate={-12} scale={1.3} />
      <Path d="M108 46 q8 -10 14 0 q6 -10 12 0" fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Sparkle x={34} y={34} r={7} />
    </G>
  ),
  洗澡: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Place x={46} y={24} size={64}>
        <FamilyArt member={FamilyMember.Brother} />
      </Place>
      <Path d="M18 72 h124 v8 q0 28 -30 28 h-64 q-30 0 -30 -28 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M18 72 h124" stroke={COLORS.sky} strokeWidth={5} />
      <Bubbles x={40} y={64} />
      <Bubbles x={122} y={62} />
      <Path d="M40 108 v8 M120 108 v8" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Path d="M132 20 v14 q0 4 -4 4 h-10" stroke={INK} strokeWidth={3} fill="none" />
      {[0, 1, 2].map((i) => (
        <Line key={i} x1={112 + i * 6} y1={42} x2={108 + i * 6} y2={52} stroke={COLORS.sky} strokeWidth={2} strokeLinecap="round" />
      ))}
    </G>
  ),
  大人: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={6} y={10} size={100}>
        <FamilyArt member={FamilyMember.Dad} />
      </Place>
      <Place x={96} y={58} size={56}>
        <FamilyArt member={FamilyMember.Brother} />
      </Place>
      <Path d="M100 18 v80 M94 24 h12 M94 92 h12" stroke={COLORS.jade} strokeWidth={2.6} strokeLinecap="round" />
    </G>
  ),
  平时: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      {['M', 'T', 'W', 'T', 'F'].map((d, i) => (
        <G key={i}>
          <Rect x={8 + i * 30} y={18} width={26} height={60} rx={6} fill="#fff" stroke={INK} strokeWidth={1.4} />
          <Label x={21 + i * 30} y={34} text={d} size={11} color={COLORS.muted} />
          <Circle cx={21 + i * 30} cy={56} r={9} fill={COLORS.gold} stroke={INK} strokeWidth={1.2} />
          <Path d={`M${21 + i * 30} 56 v-5 M${21 + i * 30} 56 l4 2`} stroke={INK} strokeWidth={1.6} strokeLinecap="round" />
        </G>
      ))}
      <Path d="M14 96 H146" stroke={COLORS.jade} strokeWidth={4} strokeLinecap="round" />
      <Path d="M138 88 l8 8 l-8 8" stroke={COLORS.jade} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  常常: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <G key={i}>
          <Rect x={8 + i * 21} y={30} width={18} height={30} rx={4} fill="#fff" stroke={INK} strokeWidth={1.4} />
          {i !== 2 && i !== 5 && <Rect x={12 + i * 21} y={38} width={10} height={16} rx={2} fill={COLORS.sky} stroke={INK} strokeWidth={1} />}
        </G>
      ))}
      <Place x={56} y={66} size={52}>
        <FamilyArt member={FamilyMember.Brother} />
      </Place>
      <Rect x={98} y={88} width={12} height={20} rx={2} fill={COLORS.sky} stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  总是: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <G key={i}>
          <Rect x={8 + i * 21} y={30} width={18} height={30} rx={4} fill="#fff" stroke={INK} strokeWidth={1.4} />
          <Rect x={12 + i * 21} y={38} width={10} height={16} rx={2} fill={COLORS.sky} stroke={INK} strokeWidth={1} />
        </G>
      ))}
      <Path d="M8 70 H154" stroke={COLORS.red} strokeWidth={4} strokeLinecap="round" />
      <Place x={56} y={70} size={48}>
        <FamilyArt member={FamilyMember.Brother} />
      </Place>
      <Rect x={96} y={90} width={12} height={20} rx={2} fill={COLORS.sky} stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  总: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M24 34 a20 20 0 1 1 6 30" stroke={COLORS.red} strokeWidth={5} fill="none" strokeLinecap="round" />
      <Path d="M18 58 l12 6 l2 -13" stroke={COLORS.red} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Rect x={74} y={22} width={74} height={76} rx={6} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Shirt x={98} y={64} color={COLORS.sky} dirty scale={0.6} />
      <Path d="M114 74 q10 -4 24 2 l-2 8 h-20 Z" fill={COLORS.flame} stroke={INK} strokeWidth={1.2} />
      <Circle cx={130} cy={46} r={8} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Path d="M86 92 h50" stroke={DIRT} strokeWidth={3} strokeLinecap="round" strokeDasharray="2 6" />
    </G>
  ),
  放学: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M8 58 L44 34 L80 58 V100 H8 Z" fill="#fff" stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <Rect x={34} y={72} width={20} height={28} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Clock hour={4} minute={0} part="hour" cx={44} cy={20} r={14} />
      <Rect x={0} y={100} width={160} height={20} fill={COLORS.lineEdge} />
      <Place x={92} y={46} size={58}>
        <FamilyArt member={FamilyMember.Brother} />
      </Place>
      <Rect x={130} y={80} width={16} height={20} rx={4} fill={COLORS.flame} stroke={INK} strokeWidth={1.4} />
      <Path d="M150 106 h-24 M144 100 l6 6 l-6 6" stroke={COLORS.jade} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  哭: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Circle cx={80} cy={62} r={40} fill={SKIN} stroke={INK} strokeWidth={2} />
      <Path d="M58 52 q8 6 14 0 M88 52 q8 6 14 0" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path d="M64 86 q16 -14 32 0" stroke={INK} strokeWidth={3.4} fill="none" strokeLinecap="round" />
      <Tears x={65} y={60} />
      <Tears x={95} y={60} />
    </G>
  ),
  叔叔: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={6} y={34} size={70}>
        <FamilyArt member={FamilyMember.Dad} />
      </Place>
      <Place x={74} y={14} size={86}>
        <Uncle />
      </Place>
      <Path d="M64 30 q12 -14 24 -2" stroke={COLORS.jade} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Path d="M84 22 l4 6 l-7 1" stroke={COLORS.jade} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </G>
  ),
  结婚: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Place x={8} y={30} size={80}>
        <Uncle />
      </Place>
      <Place x={72} y={30} size={80}>
        <Aunt />
      </Place>
      <Ring x={80} y={24} />
      <Heart x={40} y={18} s={0.7} />
      <Heart x={124} y={18} s={0.7} />
    </G>
  ),
  爱人: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={14} y={30} size={74}>
        <Uncle />
      </Place>
      <Place x={76} y={20} size={84}>
        <Aunt />
      </Place>
      <Path d="M66 70 q10 -8 20 0" stroke={COLORS.red} strokeWidth={2.4} fill="none" />
      <Heart x={76} y={52} s={0.8} />
    </G>
  ),
  夫妻: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M80 14 L140 54 V106 H20 V54 Z" fill="#fff" stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <Place x={30} y={50} size={56}>
        <FamilyArt member={FamilyMember.Dad} />
      </Place>
      <Place x={74} y={50} size={56}>
        <FamilyArt member={FamilyMember.Mum} />
      </Place>
      <Ring x={68} y={36} r={7} />
      <Ring x={88} y={36} r={7} />
    </G>
  ),
  姐妹: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={8} y={18} size={84}>
        <FamilyArt member={FamilyMember.Sister} />
      </Place>
      <Place x={72} y={26} size={80}>
        <RinaArt />
      </Place>
      <Heart x={80} y={18} s={0.7} />
    </G>
  ),
  关心: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Place x={6} y={20} size={86}>
        <FamilyArt member={FamilyMember.Mum} />
      </Place>
      <Place x={94} y={52} size={58}>
        <FamilyArt member={FamilyMember.Brother} />
      </Place>
      <Path d="M76 60 q20 -14 30 2" stroke={SKIN} strokeWidth={7} strokeLinecap="round" fill="none" />
      <Heart x={118} y={30} />
      <Heart x={96} y={18} s={0.6} />
    </G>
  ),
  照顾: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={60} y={74} width={94} height={24} rx={6} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.6} />
      <Place x={96} y={44} size={44}>
        <FamilyArt member={FamilyMember.Brother} />
      </Place>
      <Rect x={84} y={76} width={66} height={20} rx={6} fill={COLORS.sky} stroke={INK} strokeWidth={1.4} />
      <Place x={4} y={22} size={80}>
        <FamilyArt member={FamilyMember.Sister} />
      </Place>
      <Path d="M28 22 h20 v20 q0 8 -10 8 q-10 0 -10 -8 Z" fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Path d="M48 28 q6 0 6 6 q0 6 -6 6" stroke={INK} strokeWidth={1.4} fill="none" />
      <Path d="M34 18 q2 -4 0 -8 M42 18 q2 -4 0 -8" stroke={COLORS.muted} strokeWidth={1.4} fill="none" />
    </G>
  ),
  关系: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Circle cx={36} cy={60} r={24} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Circle cx={124} cy={60} r={24} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Place x={16} y={38} size={42}>
        <FamilyArt member={FamilyMember.Sister} />
      </Place>
      <Place x={104} y={38} size={42}>
        <RinaArt />
      </Place>
      <Path d="M60 60 H100" stroke={COLORS.red} strokeWidth={4} strokeLinecap="round" strokeDasharray="1 8" />
      <Heart x={80} y={60} />
    </G>
  ),
  生气: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Circle cx={80} cy={64} r={40} fill="#F08A6E" stroke={INK} strokeWidth={2} />
      <Path d="M56 46 l16 8 M104 46 l-16 8" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
      <Circle cx={66} cy={60} r={3.4} fill={INK} />
      <Circle cx={94} cy={60} r={3.4} fill={INK} />
      <Path d="M64 88 q16 -10 32 0" stroke={INK} strokeWidth={3.4} fill="none" strokeLinecap="round" />
      <Path d="M126 20 l6 10 l-10 -2 l8 10 M30 22 l-4 10 l8 -4 l-6 10" stroke={COLORS.red} strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  懂得: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={14} y={30} size={80}>
        <FamilyArt member={FamilyMember.Brother} />
      </Place>
      <Path d="M44 22 a10 10 0 1 1 14 9 v5 h-8 v-5" fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Path d="M80 40 l-6 -6 M86 32 l2 -8 M92 40 l6 -6" stroke={COLORS.goldEdge} strokeWidth={2.4} strokeLinecap="round" />
      <Path d="M86 100 h-6 l-10 -20 h56 l-10 20 Z" fill="#fff" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Path d="M70 80 q28 -12 56 0" stroke={COLORS.lineEdge} strokeWidth={2} fill="none" />
      <Path d="M78 74 l-6 -10" stroke={SKIN} strokeWidth={7} strokeLinecap="round" />
      <Bubbles x={110} y={70} />
    </G>
  ),
};

