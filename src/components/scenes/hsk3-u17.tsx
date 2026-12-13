import type { ReactNode } from 'react';
import { Circle, G, Path, Rect } from 'react-native-svg';
import type { HSK3_U17_WORDS } from '../../content/vocab/hsk3-u17';
import { COLORS } from '../../theme';
import { LiArt, RinaArt, WangArt } from '../characters';
import { Bowl, Cup, House, INK, Place, Sparkle } from '../sceneKit';

/** Backdrop fills the 160×120 picture box with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.skySoft} />;
}

/** Ground draws a strip along the bottom of the picture box. */
function Ground(props: { color?: string; y?: number }) {
  const y = props.y ?? 104;
  return <Path d={`M0 ${y} h160 v${106 - y} a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z`} fill={props.color ?? '#9BCB8B'} />;
}

/** Person draws a simple student figure; tint colours the shirt, faded greys them out. */
function Person(props: { x: number; y: number; tint: string; scale?: number; faded?: boolean; pack?: boolean }) {
  const skin = props.faded ? '#D8D3CB' : '#F1C9A5';
  const tint = props.faded ? '#C9C3BA' : props.tint;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      {props.pack && <Rect x={-15} y={14} width={8} height={16} rx={3} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />}
      <Path d="M-12 40 q0 -26 12 -26 q12 0 12 26 Z" fill={tint} stroke={INK} strokeWidth={1.6} />
      <Circle cx={0} cy={4} r={10} fill={skin} stroke={INK} strokeWidth={1.6} />
      <Path d="M-10 2 q2 -12 10 -12 q8 0 10 12 q-6 -6 -10 -6 q-4 0 -10 6 Z" fill={props.faded ? '#B5AFA6' : '#3B3542'} />
      {!props.faded && (
        <G>
          <Circle cx={-3.5} cy={5} r={1.4} fill={INK} />
          <Circle cx={3.5} cy={5} r={1.4} fill={INK} />
          <Path d="M-3 9 q3 2.5 6 0" stroke={INK} strokeWidth={1.2} fill="none" strokeLinecap="round" />
        </G>
      )}
    </G>
  );
}

/** Talk draws a speech bubble with three dots; tail sets which side the tail points to. */
function Talk(props: { x: number; y: number; w?: number; color?: string; tail?: 'left' | 'right' }) {
  const w = props.w ?? 40;
  const tail = props.tail === 'right' ? `M${w - 12} 22 l6 9 l-12 -9` : 'M12 22 l-6 9 l12 -9';
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={w} height={24} rx={12} fill={props.color ?? '#fff'} stroke={INK} strokeWidth={1.6} />
      <Path d={tail} fill={props.color ?? '#fff'} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      {[-8, 0, 8].map((dx) => (
        <Circle key={dx} cx={w / 2 + dx} cy={12} r={2.4} fill={INK} />
      ))}
    </G>
  );
}

/** CalendarGrid draws a month page; marked lists which of the 21 day squares carry a tick. */
function CalendarGrid(props: { x: number; y: number; marked: readonly number[]; color?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={84} height={76} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={0} y={0} width={84} height={16} rx={6} fill={props.color ?? COLORS.red} />
      {Array.from({ length: 21 }, (_, i) => {
        const cx = 9 + (i % 7) * 11 + 1;
        const cy = 24 + Math.floor(i / 7) * 16;
        return (
          <G key={i}>
            <Rect x={cx - 4} y={cy - 4} width={8} height={8} rx={2} fill={COLORS.line} />
            {props.marked.includes(i) && (
              <Path d={`M${cx - 4} ${cy} l3 3 l6 -7`} stroke={COLORS.jade} strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            )}
          </G>
        );
      })}
    </G>
  );
}

/** Arrow draws a thick arrow from x1,y1 to x2,y2. */
function Arrow(props: { x1: number; y1: number; x2: number; y2: number; color?: string }) {
  const a = Math.atan2(props.y2 - props.y1, props.x2 - props.x1);
  const head = (d: number) => `${props.x2 - Math.cos(a + d) * 9} ${props.y2 - Math.sin(a + d) * 9}`;
  const c = props.color ?? COLORS.red;
  return (
    <G>
      <Path d={`M${props.x1} ${props.y1} L${props.x2} ${props.y2}`} stroke={c} strokeWidth={4} strokeLinecap="round" />
      <Path d={`M${head(0.5)} L${props.x2} ${props.y2} L${head(-0.5)}`} stroke={c} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  );
}

/** Tree draws a round green tree. */
function Tree(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 14;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={-3} y={r * 0.6} width={6} height={r * 1.2} fill="#8B5A2B" />
      <Circle cx={0} cy={0} r={r} fill={COLORS.jade} stroke={INK} strokeWidth={1.8} />
    </G>
  );
}

/** HSK3_U17_SCENES draws every word taught in HSK 3 unit 17 (life as an international student). */
export const HSK3_U17_SCENES: Record<keyof typeof HSK3_U17_WORDS, () => ReactNode> = {
  校园: () => (
    <G>
      <Backdrop />
      <Rect x={44} y={24} width={72} height={58} fill="#F7D9A8" stroke={INK} strokeWidth={2} />
      <Path d="M36 26 L80 6 L124 26 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      {[54, 72, 90].map((x) => (
        <Rect key={x} x={x} y={36} width={12} height={14} fill="#fff" stroke={INK} strokeWidth={1.4} />
      ))}
      <Rect x={72} y={60} width={16} height={22} fill="#8B5A2B" stroke={INK} strokeWidth={1.6} />
      <Tree x={22} y={70} r={16} />
      <Tree x={138} y={72} r={14} />
      <Path d="M72 82 L60 120 M88 82 L100 120" stroke="#C9B79C" strokeWidth={2} />
      <Ground />
      <Path d="M70 104 h20 l8 16 h-36 Z" fill="#E6D8BE" />
    </G>
  ),
  留学生: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person x={40} y={56} tint={COLORS.sky} pack />
      <Person x={80} y={50} tint={COLORS.red} pack />
      <Person x={120} y={56} tint={COLORS.jade} pack />
      <Rect x={28} y={16} width={22} height={14} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Rect x={28} y={23} width={22} height={7} fill="#fff" />
      <Rect x={69} y={10} width={22} height={14} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
      <Circle cx={80} cy={17} r={4} fill={COLORS.red} />
      <Rect x={109} y={16} width={22} height={14} fill={COLORS.sky} stroke={INK} strokeWidth={1.4} />
      <Path d="M109 23 h22" stroke="#fff" strokeWidth={3} />
      <Path d="M0 104 h160 v2 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#E6D8BE" />
    </G>
  ),
  咱们: () => (
    <G>
      <Backdrop />
      <Path d="M18 60 q0 -50 62 -50 q62 0 62 50 q0 50 -62 50 q-62 0 -62 -50 Z" fill={COLORS.goldSoft} stroke={COLORS.gold} strokeWidth={3} strokeDasharray="6 4" />
      <Place x={28} y={34} size={58}>
        <RinaArt />
      </Place>
      <Place x={76} y={34} size={58}>
        <LiArt />
      </Place>
      <Sparkle x={80} y={22} r={6} />
    </G>
  ),
  别人: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={4} y={42} size={66}>
        <RinaArt />
      </Place>
      <Arrow x1={64} y1={66} x2={88} y2={66} />
      <Person x={106} y={50} tint="#C77DDB" scale={0.8} />
      <Person x={136} y={56} tint={COLORS.flame} scale={0.8} />
      <Person x={120} y={74} tint={COLORS.sky} scale={0.7} />
    </G>
  ),
  其他: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person x={30} y={50} tint={COLORS.red} />
      <Circle cx={30} cy={70} r={30} fill="none" stroke={COLORS.red} strokeWidth={2.4} />
      <Path d="M72 22 h-6 v80 h6 M150 22 h6 v80 h-6" stroke={INK} strokeWidth={2.4} fill="none" />
      <Person x={92} y={30} tint={COLORS.sky} scale={0.7} />
      <Person x={126} y={30} tint={COLORS.jade} scale={0.7} />
      <Person x={92} y={66} tint={COLORS.flame} scale={0.7} />
      <Person x={126} y={66} tint="#C77DDB" scale={0.7} />
    </G>
  ),
  生活: () => (
    <G>
      <Backdrop />
      <Place x={50} y={34} size={62}>
        <RinaArt />
      </Place>
      <House x={6} y={14} scale={0.55} />
      <Bowl x={22} y={92} rice chopsticks />
      <Rect x={118} y={20} width={30} height={22} rx={2} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      <Path d="M133 20 v22" stroke={INK} strokeWidth={1.4} />
      <Cup x={134} y={88} drink="tea" scale={0.8} />
    </G>
  ),
  习惯: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <CalendarGrid x={10} y={24} marked={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]} color={COLORS.jade} />
      <Place x={96} y={40} size={62}>
        <RinaArt />
      </Place>
      <Path d="M124 26 l6 6 l12 -14" stroke={COLORS.jade} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  感到: () => (
    <G>
      <Backdrop color="#FFE6EE" />
      <Place x={30} y={32} size={80}>
        <RinaArt />
      </Place>
      <Path d="M122 30 c-8 -12 -24 -2 -14 10 l14 14 l14 -14 c10 -12 -6 -22 -14 -10 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      <Path d="M24 40 q-8 10 0 20 M14 34 q-12 16 0 32" stroke={COLORS.red} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </G>
  ),
  其实: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={14} y={26} width={50} height={64} rx={8} fill="#C9C3BA" stroke={INK} strokeWidth={2} />
      <Path d="M30 46 q0 -10 9 -10 q9 0 9 9 q0 7 -9 9 v6" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
      <Circle cx={39} cy={72} r={2.8} fill="#fff" />
      <Arrow x1={70} y1={58} x2={90} y2={58} />
      <Rect x={96} y={26} width={50} height={64} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path
        d="M121 40 l5 11 l12 1 l-9 8 l3 12 l-11 -6 l-11 6 l3 -12 l-9 -8 l12 -1 Z"
        fill={COLORS.gold}
        stroke={INK}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
    </G>
  ),
  常: () => (
    <G>
      <Backdrop />
      <CalendarGrid x={38} y={22} marked={[0, 2, 3, 5, 7, 8, 10, 12, 13, 15, 17, 19, 20]} />
    </G>
  ),
  久: () => (
    <G>
      <Backdrop color="#E9E4F7" />
      <Circle cx={80} cy={60} r={42} fill="#fff" stroke={INK} strokeWidth={2.4} />
      <Path d="M80 60 V24 A36 36 0 1 1 49 78 Z" fill={COLORS.sky} opacity={0.35} />
      <Path d="M80 60 V30 M80 60 L104 72" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Circle cx={80} cy={60} r={3} fill={INK} />
    </G>
  ),
  好久: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      {[0, 1, 2].map((i) => (
        <G key={i} transform={`translate(${20 + i * 18} ${18 + i * 8}) rotate(${-12 + i * 8})`}>
          <Rect x={0} y={0} width={56} height={60} rx={5} fill="#fff" stroke={INK} strokeWidth={1.8} />
          <Rect x={0} y={0} width={56} height={13} rx={5} fill={COLORS.red} />
        </G>
      ))}
      <Circle cx={126} cy={78} r={24} fill="#fff" stroke={INK} strokeWidth={2.2} />
      <Path d="M126 78 V60 M126 78 L140 86" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
      <Path d="M100 50 a34 34 0 0 1 52 0" stroke={COLORS.sky} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  见面: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={6} y={38} size={70}>
        <RinaArt />
      </Place>
      <Place x={84} y={38} size={70} flip>
        <LiArt />
      </Place>
      <Path d="M80 30 c-6 -9 -18 -2 -10 8 l10 10 l10 -10 c8 -10 -4 -17 -10 -8 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Sparkle x={60} y={22} r={5} />
      <Sparkle x={102} y={22} r={5} />
    </G>
  ),
  遇见: () => (
    <G>
      <Backdrop />
      <Path d="M0 30 L160 100 M0 100 L160 30" stroke="#E6D8BE" strokeWidth={18} />
      <Person x={56} y={48} tint={COLORS.red} />
      <Person x={104} y={48} tint={COLORS.sky} />
      <Path d="M80 12 v18" stroke={COLORS.red} strokeWidth={5} strokeLinecap="round" />
      <Circle cx={80} cy={38} r={3} fill={COLORS.red} />
    </G>
  ),
  分开: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person x={60} y={46} tint={COLORS.red} />
      <Person x={100} y={46} tint={COLORS.sky} />
      <Arrow x1={44} y1={100} x2={10} y2={100} />
      <Arrow x1={116} y1={100} x2={150} y2={100} />
      <Path d="M80 18 v80" stroke={INK} strokeWidth={2} strokeDasharray="4 4" />
    </G>
  ),
  聊: () => (
    <G>
      <Backdrop />
      <Talk x={20} y={20} w={54} color={COLORS.skySoft} />
      <Talk x={86} y={44} w={54} color={COLORS.goldSoft} tail="right" />
      <Talk x={24} y={72} w={44} />
    </G>
  ),
  聊天儿: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={2} y={42} size={62}>
        <RinaArt />
      </Place>
      <Place x={96} y={42} size={62} flip>
        <LiArt />
      </Place>
      <Talk x={24} y={8} w={44} />
      <Talk x={92} y={18} w={44} tail="right" />
      <Rect x={44} y={92} width={72} height={10} rx={3} fill="#C46A3A" stroke={INK} strokeWidth={1.6} />
      <Cup x={70} y={84} drink="tea" scale={0.5} />
      <Cup x={92} y={84} drink="water" scale={0.5} />
    </G>
  ),
  认为: () => (
    <G>
      <Backdrop color="#E9E4F7" />
      <Place x={8} y={44} size={70}>
        <WangArt />
      </Place>
      <Circle cx={74} cy={62} r={4} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Circle cx={84} cy={50} r={6} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Rect x={90} y={10} width={62} height={44} rx={20} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Path d="M121 18 a10 10 0 0 1 6 18 v5 h-12 v-5 a10 10 0 0 1 6 -18 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Path d="M116 44 h10" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    </G>
  ),
  只是: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <G transform="translate(58 30)">
        <Path
          d="M10 76 V40 a6 6 0 0 1 0 -2 V8 a6 6 0 0 1 12 0 V40 h4 a6 6 0 0 1 12 0 v2 a6 6 0 0 1 12 0 v4 a6 6 0 0 1 10 4 v14 q0 18 -24 18 h-16 q-10 0 -10 -10 Z"
          fill="#F1C9A5"
          stroke={INK}
          strokeWidth={2}
          strokeLinejoin="round"
        />
      </G>
      <Circle cx={30} cy={36} r={12} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Circle cx={134} cy={40} r={6} fill="#C9C3BA" />
      <Circle cx={142} cy={58} r={6} fill="#C9C3BA" />
      <Circle cx={128} cy={70} r={6} fill="#C9C3BA" />
    </G>
  ),
};
