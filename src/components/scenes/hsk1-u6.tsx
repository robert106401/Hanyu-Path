import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK1_U6_WORDS } from '../../content/vocab/hsk1-u6';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { Hand, House, INK, Place, Pointer, School, Sparkle } from '../sceneKit';

const TAXI = '#FFC23D';
const ROAD = '#6E6A78';
const GRASS = '#9BCB8B';

/** Car draws a side-view car about 100×48, facing right. */
function Car(props: { x: number; y: number; scale?: number; color?: string; taxi?: boolean; dim?: boolean }) {
  const color = props.dim ? COLORS.locked : (props.color ?? COLORS.sky);
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      {props.taxi && (
        <G>
          <Rect x={42} y={0} width={20} height={9} rx={3} fill={TAXI} stroke={INK} strokeWidth={1.6} />
          <Rect x={46} y={3} width={12} height={3} rx={1.5} fill={INK} />
        </G>
      )}
      <Path
        d="M4 40 V30 q0 -8 8 -9 l14 -2 l12 -12 h30 l14 12 l10 2 q6 1 6 9 v10 Z"
        fill={color}
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Path d="M32 19 l9 -9 h11 v9 Z" fill={COLORS.skySoft} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Path d="M56 10 h11 l9 9 h-20 Z" fill={COLORS.skySoft} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      {props.taxi && <Path d="M6 30 h92" stroke={INK} strokeWidth={1.4} strokeDasharray="4 4" />}
      <Rect x={92} y={25} width={6} height={4} rx={1.5} fill={COLORS.gold} stroke={INK} strokeWidth={1} />
      {[24, 78].map((cx) => (
        <G key={cx}>
          <Circle cx={cx} cy={40} r={8.5} fill={INK} />
          <Circle cx={cx} cy={40} r={3.5} fill="#fff" />
        </G>
      ))}
    </G>
  );
}

/** Train draws a side-view commuter train car about 124×52, facing right. */
function Train(props: { x: number; y: number; scale?: number; door?: 'open' | 'closed' }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M0 4 h104 q20 0 20 22 v18 h-124 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M0 30 h124" stroke={COLORS.red} strokeWidth={6} />
      <Path d="M108 10 q12 2 13 16 h-13 Z" fill={COLORS.skySoft} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      {[8, 30, 74].map((x) => (
        <Rect key={x} x={x} y={10} width={16} height={12} rx={2} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.6} />
      ))}
      <Rect
        x={52}
        y={8}
        width={16}
        height={36}
        rx={2}
        fill={props.door === 'open' ? '#FFF3D6' : COLORS.skySoft}
        stroke={INK}
        strokeWidth={1.6}
      />
      {props.door !== 'open' && <Path d="M60 8 v36" stroke={INK} strokeWidth={1.4} />}
      {[14, 34, 90, 110].map((cx) => (
        <Circle key={cx} cx={cx} cy={46} r={5} fill={INK} />
      ))}
    </G>
  );
}

/** Plane draws a side-view passenger plane centred on x,y, nose to the right. */
function Plane(props: { x: number; y: number; scale?: number; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0}) scale(${props.scale ?? 1})`}>
      <Path d="M-40 -6 l-8 -18 h10 l14 16 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <Path d="M-4 -4 l-12 -16 h9 l20 16 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <Path
        d="M-46 0 q0 -8 10 -8 h58 q16 0 24 8 q-8 8 -24 8 h-58 q-10 0 -10 -8 Z"
        fill="#fff"
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Path d="M-4 3 l-16 22 h11 l24 -22 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <Path d="M30 -5 q8 1 12 5 h-12 Z" fill={COLORS.skySoft} stroke={INK} strokeWidth={1.2} />
      {[-30, -20, -10, 0, 10, 20].map((cx) => (
        <Circle key={cx} cx={cx} cy={-1} r={2} fill={COLORS.sky} />
      ))}
    </G>
  );
}

/** Cloud draws a small white cloud. */
function Cloud(props: { x: number; y: number; scale?: number }) {
  return (
    <Path
      transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}
      d="M0 12 q0 -10 10 -10 q4 -10 16 -8 q10 -4 16 6 q10 0 10 12 Z"
      fill="#fff"
      stroke={INK}
      strokeWidth={1.4}
      strokeLinejoin="round"
    />
  );
}

/** Ground draws a sky backdrop with a road band along the bottom, for street scenes. */
function StreetBackdrop(props: { sky?: string }) {
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.sky ?? COLORS.skySoft} />
      <Path d="M0 88 h160 v18 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill={ROAD} />
      <Path d="M0 88 h160" stroke={INK} strokeWidth={2} />
      <Path d="M8 104 h18 M42 104 h18 M76 104 h18 M110 104 h18 M144 104 h12" stroke="#fff" strokeWidth={3} />
    </G>
  );
}

/** Rails draws a railway track along y. */
function Rails(props: { y: number }) {
  return (
    <G>
      <Path d={`M0 ${props.y} h160`} stroke={INK} strokeWidth={2.4} />
      {Array.from({ length: 11 }, (_, i) => (
        <Rect key={i} x={4 + i * 15} y={props.y + 1} width={8} height={4} fill="#8B5A2B" />
      ))}
    </G>
  );
}

/** Arrow draws a thick arrow from x1,y1 to x2,y2. */
function Arrow(props: { x1: number; y1: number; x2: number; y2: number; color?: string; width?: number }) {
  const a = Math.atan2(props.y2 - props.y1, props.x2 - props.x1);
  const head = (turn: number) => `${props.x2 - Math.cos(a + turn) * 10} ${props.y2 - Math.sin(a + turn) * 10}`;
  return (
    <Path
      d={`M${props.x1} ${props.y1} L${props.x2} ${props.y2} M${head(0.6)} L${props.x2} ${props.y2} L${head(-0.6)}`}
      stroke={props.color ?? COLORS.red}
      strokeWidth={props.width ?? 5}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

/** Footprints draws a trail of alternating shoe prints along a straight line. */
function Footprints(props: { x1: number; y1: number; x2: number; y2: number; steps: number; color?: string }) {
  const a = (Math.atan2(props.y2 - props.y1, props.x2 - props.x1) * 180) / Math.PI;
  return (
    <G>
      {Array.from({ length: props.steps }, (_, i) => {
        const t = i / Math.max(props.steps - 1, 1);
        const side = i % 2 ? 4 : -4;
        const x = props.x1 + (props.x2 - props.x1) * t;
        const y = props.y1 + (props.y2 - props.y1) * t;
        return (
          <G key={i} transform={`translate(${x} ${y}) rotate(${a + 90}) translate(${side} 0)`}>
            <Path d="M0 -6 q4 0 4 5 q0 5 -4 5 q-4 0 -4 -5 q0 -5 4 -5 Z" fill={props.color ?? INK} />
            <Circle cx={0} cy={7} r={2.4} fill={props.color ?? INK} />
          </G>
        );
      })}
    </G>
  );
}

/** HSK1_U6_SCENES draws every word taught in HSK 1 unit 6. */
export const HSK1_U6_SCENES: Record<keyof typeof HSK1_U6_WORDS, () => ReactNode> = {
  车: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <House x={2} y={14} scale={0.9} />
      <Path d="M0 96 h160 v10 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill={GRASS} />
      <Car x={64} y={50} scale={0.92} color="#3E7CC4" />
      <Sparkle x={148} y={36} />
    </G>
  ),
  火车: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Path d="M0 92 h160 v14 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill={GRASS} />
      <Cloud x={100} y={12} />
      <Rails y={92} />
      <Train x={14} y={36} scale={1.06} />
    </G>
  ),
  飞机: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Cloud x={10} y={80} />
      <Cloud x={108} y={20} scale={0.8} />
      <Plane x={82} y={62} scale={1.3} rotate={-12} />
    </G>
  ),
  坐: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Path
        d="M44 34 h70 a10 10 0 0 1 10 10 v48 h-90 v-48 a10 10 0 0 1 10 -10 Z"
        fill={COLORS.sky}
        stroke={INK}
        strokeWidth={2}
      />
      <Path d="M28 82 h104 a6 6 0 0 1 6 6 v10 h-116 v-10 a6 6 0 0 1 6 -6 Z" fill={COLORS.skyEdge} stroke={INK} strokeWidth={2} />
      <Path d="M36 98 v14 M124 98 v14" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Place x={34} y={8} size={92}>
        <RinaArt />
      </Place>
    </G>
  ),

  到: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <G opacity={0.45}>
        <House x={0} y={52} scale={0.5} />
      </G>
      <Path d="M44 84 h48" stroke={COLORS.red} strokeWidth={5} strokeDasharray="2 9" strokeLinecap="round" />
      <Arrow x1={60} y1={84} x2={94} y2={84} />
      <Circle cx={124} cy={68} r={34} fill={COLORS.goldSoft} stroke={COLORS.gold} strokeWidth={4} />
      <G transform="translate(98 40) scale(0.62)">
        <School x={0} y={0} />
      </G>
      <Path d="M140 30 v-20 l14 6 l-14 6" fill={COLORS.jade} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
    </G>
  ),
  来: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Place x={84} y={26} size={86}>
        <RinaArt />
      </Place>
      <Hand x={88} y={60} rotate={-20} color="#E9B48C" />
      <Place x={-6} y={34} size={78}>
        <LiArt />
      </Place>
      <Arrow x1={60} y1={82} x2={84} y2={82} />
      <Path d="M58 72 h-8 M58 92 h-8" stroke={INK} strokeWidth={2} strokeLinecap="round" opacity={0.4} />
    </G>
  ),
  开车: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Path d="M0 0 h160 v40 h-160 Z" fill={COLORS.skySoft} />
      <Path d="M10 46 q70 -18 140 0 v74 h-140 Z" fill="#4A4552" />
      <Circle cx={80} cy={84} r={36} fill="none" stroke={INK} strokeWidth={9} />
      <Circle cx={80} cy={84} r={36} fill="none" stroke={COLORS.muted} strokeWidth={5} />
      <Circle cx={80} cy={84} r={10} fill={COLORS.muted} stroke={INK} strokeWidth={2} />
      <Path d="M48 84 h22 M90 84 h22 M80 94 v24" stroke={COLORS.muted} strokeWidth={6} />
      <Hand x={46} y={66} rotate={-30} />
      <Hand x={114} y={66} rotate={30} />
      <Path d="M70 20 h20 M60 30 h40" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  出租车: () => (
    <G>
      <StreetBackdrop sky={COLORS.goldSoft} />
      <Car x={62} y={50} scale={0.94} color={TAXI} taxi />
      <Place x={-8} y={20} size={76}>
        <RinaArt />
      </Place>
      <Hand x={58} y={26} rotate={10} color="#E9B48C" />
    </G>
  ),
  怎么: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Place x={-6} y={32} size={86}>
        <RinaArt />
      </Place>
      <Rect x={76} y={8} width={78} height={86} rx={14} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M80 80 l-10 12 l16 -6" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Car x={84} y={14} scale={0.34} color={COLORS.red} />
      <Train x={84} y={40} scale={0.3} />
      <Footprints x1={88} y1={78} x2={118} y2={78} steps={4} color={COLORS.muted} />
      <SvgText x={136} y={66} fontSize={34} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        ?
      </SvgText>
    </G>
  ),
  前: () => (
    <G>
      <StreetBackdrop />
      <Car x={4} y={66} scale={0.46} dim />
      <Car x={56} y={66} scale={0.46} dim />
      <Car x={108} y={58} scale={0.5} color={COLORS.red} />
      <Arrow x1={14} y1={36} x2={146} y2={36} color={COLORS.jade} />
      <Sparkle x={134} y={50} r={5} />
    </G>
  ),
  后: () => (
    <G>
      <StreetBackdrop />
      <Car x={4} y={58} scale={0.5} color={COLORS.red} />
      <Car x={58} y={66} scale={0.46} dim />
      <Car x={110} y={66} scale={0.46} dim />
      <Arrow x1={14} y1={36} x2={146} y2={36} color={COLORS.jade} />
      <Sparkle x={30} y={50} r={5} />
    </G>
  ),
  这边: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Path d="M0 92 h160 v14 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill={GRASS} />
      <Path d="M68 104 q42 -14 84 0 q-42 14 -84 0 Z" fill={COLORS.gold} opacity={0.7} />
      <Car x={70} y={58} scale={0.8} color={TAXI} taxi />
      <Place x={-8} y={30} size={80}>
        <RinaArt />
      </Place>
      <Pointer x={56} y={66} />
    </G>
  ),
  那边: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Path d="M0 70 h160 v36 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill={GRASS} />
      <Path d="M0 70 h160" stroke={INK} strokeWidth={1.4} opacity={0.4} />
      <Circle cx={130} cy={56} r={22} fill={COLORS.goldSoft} stroke={COLORS.gold} strokeWidth={4} />
      <House x={116} y={38} scale={0.34} />
      <Path
        d="M76 70 q24 -18 40 -14"
        stroke={COLORS.red}
        strokeWidth={3}
        strokeDasharray="4 5"
        fill="none"
        strokeLinecap="round"
      />
      <Place x={-6} y={34} size={80}>
        <RinaArt />
      </Place>
      <Pointer x={62} y={66} />
    </G>
  ),
  外: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Path d="M0 98 h160 v8 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill={GRASS} />
      <G transform="translate(4 18) scale(0.86)">
        <School x={0} y={0} />
      </G>
      <Path d="M2 100 h84" stroke={INK} strokeWidth={2} />
      <Path
        d="M0 98 v-14 M12 98 v-14 M24 98 v-14 M60 98 v-14 M72 98 v-14 M84 98 v-14 M-2 88 h88"
        stroke="#8B5A2B"
        strokeWidth={2.4}
      />
      <Circle cx={124} cy={78} r={30} fill="#fff" stroke={COLORS.gold} strokeWidth={4} />
      <Car x={98} y={70} scale={0.52} color={TAXI} taxi />
      <Arrow x1={88} y1={40} x2={118} y2={40} color={COLORS.jade} />
    </G>
  ),
  边: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Rect x={40} y={22} width={80} height={76} rx={6} fill="#fff" stroke={COLORS.lineEdge} strokeWidth={3} />
      <Path d="M120 22 v76" stroke={COLORS.red} strokeWidth={8} strokeLinecap="round" />
      <Path
        d="M136 34 v52 M130 42 l6 -8 l6 8 M130 78 l6 8 l6 -8"
        stroke={INK}
        strokeWidth={2.4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Sparkle x={128} y={14} r={5} />
      <Circle cx={80} cy={60} r={6} fill={COLORS.locked} />
    </G>
  ),
};
