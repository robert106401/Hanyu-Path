import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK1_U6_WORDS } from '../../content/vocab/hsk1-u6';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { Hand, House, INK, MapBackdrop, MapPin, Place, School, Sparkle } from '../sceneKit';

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

/** Ticket draws a small travel ticket with a perforated stub. */
function Ticket(props: { x: number; y: number; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Path
        d="M0 0 h96 v18 a6 6 0 0 0 0 12 v18 h-96 v-18 a6 6 0 0 0 0 -12 Z"
        fill={COLORS.goldSoft}
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Path d="M70 4 v40" stroke={INK} strokeWidth={1.4} strokeDasharray="3 3" />
      <Train x={8} y={10} scale={0.4} />
      <Path d="M10 38 h46" stroke={COLORS.muted} strokeWidth={2.4} strokeLinecap="round" />
      <Circle cx={83} cy={24} r={8} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Path d="M79 24 l3 3 l5 -6" stroke="#fff" strokeWidth={2} fill="none" strokeLinecap="round" />
    </G>
  );
}

/** StopSign draws a round station sign on a pole, with a train or bus pictogram. */
function StopSign(props: { x: number; y: number; train?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={-2} y={14} width={4} height={60} fill={COLORS.muted} stroke={INK} strokeWidth={1.2} />
      <Circle cx={0} cy={12} r={15} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      {props.train ? (
        <G>
          <Rect x={-7} y={3} width={14} height={14} rx={4} fill="#fff" />
          <Rect x={-4} y={6} width={8} height={4} fill={COLORS.sky} />
          <Path d="M-6 21 l3 -4 M6 21 l-3 -4" stroke="#fff" strokeWidth={2} strokeLinecap="round" />
        </G>
      ) : (
        <G>
          <Rect x={-8} y={4} width={16} height={13} rx={3} fill="#fff" />
          <Rect x={-6} y={6} width={12} height={5} fill={COLORS.sky} />
          <Circle cx={-4} cy={19} r={2} fill="#fff" />
          <Circle cx={4} cy={19} r={2} fill="#fff" />
        </G>
      )}
    </G>
  );
}

/** Crossroads draws two roads crossing, seen from above. */
function Crossroads() {
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={GRASS} />
      <Rect x={58} y={0} width={44} height={120} fill={ROAD} />
      <Rect x={0} y={38} width={160} height={44} fill={ROAD} />
      <Path d="M80 4 v24 M80 92 v24 M4 60 h40 M116 60 h40" stroke="#fff" strokeWidth={3} strokeDasharray="8 6" />
      {[0, 1, 2, 3, 4].map((i) => (
        <G key={i}>
          <Rect x={62 + i * 8} y={30} width={5} height={6} fill="#fff" />
          <Rect x={62 + i * 8} y={84} width={5} height={6} fill="#fff" />
        </G>
      ))}
    </G>
  );
}

/** ForkScene draws a road that splits in two, seen from above, with one branch lit up for 左边 or 右边. */
function ForkScene(props: { side: 'left' | 'right' }) {
  const left = props.side === 'left';
  const branch = (toLeft: boolean) =>
    toLeft
      ? 'M66 78 L66 62 Q66 40 40 40 L0 40 L0 66 L40 66 Q44 66 44 70 L44 78 Z'
      : 'M94 78 L94 62 Q94 40 120 40 L160 40 L160 66 L120 66 Q116 66 116 70 L116 78 Z';
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={GRASS} />
      <Path d={branch(true)} fill={left ? COLORS.gold : ROAD} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Path d={branch(false)} fill={left ? ROAD : COLORS.gold} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Path d="M44 120 V70 h72 V120 Z" fill={ROAD} />
      <Path d="M80 116 v-10 M80 98 v-10" stroke="#fff" strokeWidth={3} />
      <Arrow x1={80} y1={64} x2={left ? 12 : 148} y2={53} color={COLORS.red} width={7} />
      <G transform="translate(60 118) rotate(-90) scale(0.42)">
        <Car x={0} y={0} color={COLORS.sky} />
      </G>
      <Rect x={left ? 8 : 112} y={8} width={40} height={24} rx={6} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Arrow x1={left ? 40 : 120} y1={20} x2={left ? 16 : 144} y2={20} color={COLORS.red} width={4} />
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
  汽车: () => (
    <G>
      <StreetBackdrop />
      <Cloud x={14} y={14} />
      <Car x={22} y={36} scale={1.16} color={COLORS.red} />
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

  从: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Circle cx={36} cy={66} r={34} fill={COLORS.goldSoft} stroke={COLORS.gold} strokeWidth={4} />
      <House x={12} y={34} scale={0.6} />
      <Path d="M70 70 h50" stroke={COLORS.red} strokeWidth={5} strokeDasharray="2 9" strokeLinecap="round" />
      <Arrow x1={70} y1={70} x2={96} y2={70} />
      <G opacity={0.45} transform="translate(106 44) scale(0.6)">
        <School x={0} y={0} />
      </G>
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
  打车: () => (
    <G>
      <StreetBackdrop sky={COLORS.goldSoft} />
      <Car x={62} y={50} scale={0.94} color={TAXI} taxi />
      <Place x={-8} y={20} size={76}>
        <RinaArt />
      </Place>
      <Hand x={58} y={26} rotate={10} color="#E9B48C" />
    </G>
  ),
  机场: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Path d="M0 84 h160 v22 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill={ROAD} />
      <Path d="M10 102 h20 M44 102 h20 M78 102 h20 M112 102 h20" stroke="#fff" strokeWidth={3} />
      <Rect x={20} y={36} width={12} height={48} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M12 36 h28 l-4 -16 h-20 Z" fill={COLORS.skySoft} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M10 20 h32" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Rect x={44} y={58} width={50} height={26} fill="#FFF3D6" stroke={INK} strokeWidth={2} />
      <Path d="M48 66 h42" stroke={COLORS.sky} strokeWidth={6} />
      <Plane x={118} y={44} scale={0.72} rotate={-14} />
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
  走: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Footprints x1={20} y1={104} x2={150} y2={70} steps={7} color={COLORS.jade} />
      <Place x={30} y={4} size={80}>
        <LiArt />
      </Place>
      <Arrow x1={108} y1={40} x2={148} y2={40} />
      <Path d="M100 30 h-12 M100 50 h-12" stroke={INK} strokeWidth={2} strokeLinecap="round" opacity={0.4} />
    </G>
  ),
  走路: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Path d="M0 92 h160 v14 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill={GRASS} />
      <House x={4} y={40} scale={0.6} />
      <G transform="translate(104 38) scale(0.62)">
        <School x={0} y={0} />
      </G>
      <Footprints x1={58} y1={100} x2={108} y2={100} steps={6} color={INK} />
    </G>
  ),
  路: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={GRASS} />
      <Path d="M0 0 h160 v40 h-160 Z" fill={COLORS.skySoft} />
      <Path d="M0 40 h160" stroke={INK} strokeWidth={1.4} opacity={0.4} />
      <Path
        d="M40 120 C50 90 120 92 100 64 C88 48 70 46 78 40 L86 40 C84 46 100 50 112 62 C138 94 76 96 90 120 Z"
        fill="#D9CBB4"
        stroke={INK}
        strokeWidth={2}
      />
      <House x={64} y={8} scale={0.42} />
    </G>
  ),
  车站: () => (
    <G>
      <StreetBackdrop />
      <Path d="M30 30 h86 l6 -10 h-98 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={34} y={30} width={4} height={58} fill={COLORS.muted} stroke={INK} strokeWidth={1.2} />
      <Rect x={108} y={30} width={4} height={58} fill={COLORS.muted} stroke={INK} strokeWidth={1.2} />
      <Rect x={40} y={34} width={66} height={30} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.4} opacity={0.8} />
      <Rect x={46} y={72} width={54} height={6} rx={2} fill="#8B5A2B" stroke={INK} strokeWidth={1.4} />
      <Path d="M52 78 v10 M94 78 v10" stroke={INK} strokeWidth={2} />
      <StopSign x={138} y={16} />
    </G>
  ),
  站: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Path d="M8 24 h144 l-8 -14 h-128 Z" fill={COLORS.jade} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={14} y={24} width={4} height={50} fill={COLORS.muted} />
      <Rect x={142} y={24} width={4} height={50} fill={COLORS.muted} />
      <Train x={14} y={36} scale={0.92} door="open" />
      <Rect x={0} y={84} width={160} height={12} fill="#D9CBB4" stroke={INK} strokeWidth={1.6} />
      <Path d="M0 90 h160" stroke={COLORS.gold} strokeWidth={3} strokeDasharray="10 6" />
      <Path d="M0 96 h160 v10 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill={ROAD} />
      <StopSign x={140} y={30} train />
    </G>
  ),

  车票: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Ticket x={34} y={44} rotate={-8} />
      <Hand x={130} y={86} rotate={-60} />
      <Sparkle x={26} y={28} />
      <Sparkle x={140} y={22} r={4} color={COLORS.red} />
    </G>
  ),
  上车: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Rect x={70} y={10} width={84} height={96} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={92} y={22} width={40} height={84} fill="#FFF3D6" stroke={INK} strokeWidth={2} />
      <Path d="M70 76 h84" stroke={COLORS.red} strokeWidth={5} />
      <Rect x={0} y={106} width={160} height={14} rx={6} fill="#D9CBB4" />
      <Place x={4} y={34} size={70}>
        <RinaArt />
      </Place>
      <Arrow x1={62} y1={88} x2={104} y2={60} color={COLORS.jade} width={7} />
    </G>
  ),
  下车: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Rect x={6} y={10} width={84} height={96} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={28} y={22} width={40} height={84} fill="#FFF3D6" stroke={INK} strokeWidth={2} />
      <Path d="M6 76 h84" stroke={COLORS.red} strokeWidth={5} />
      <Rect x={0} y={106} width={160} height={14} rx={6} fill="#D9CBB4" />
      <Place x={90} y={34} size={70}>
        <LiArt />
      </Place>
      <Arrow x1={56} y1={60} x2={98} y2={88} color={COLORS.red} width={7} />
    </G>
  ),
  车上: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Rails y={104} />
      <Path d="M4 14 h132 q20 0 20 30 v54 h-152 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M4 84 h152" stroke={COLORS.red} strokeWidth={6} />
      <Rect x={20} y={24} width={100} height={54} rx={6} fill={COLORS.skySoft} stroke={INK} strokeWidth={2} />
      <Place x={22} y={26} size={52}>
        <RinaArt />
      </Place>
      <Place x={68} y={26} size={52}>
        <LiArt />
      </Place>
      {[30, 70, 130].map((cx) => (
        <Circle key={cx} cx={cx} cy={100} r={6} fill={INK} />
      ))}
    </G>
  ),
  路上: () => (
    <G>
      <StreetBackdrop />
      <House x={0} y={30} scale={0.66} />
      <G transform="translate(112 34) scale(0.56)">
        <School x={0} y={0} />
      </G>
      <Car x={52} y={62} scale={0.5} color={COLORS.red} />
      <Path d="M40 98 h24" stroke={COLORS.gold} strokeWidth={4} strokeDasharray="2 6" strokeLinecap="round" />
      <Path d="M108 98 h30" stroke="#fff" strokeWidth={4} strokeDasharray="2 6" strokeLinecap="round" opacity={0.6} />
    </G>
  ),

  地图: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <MapBackdrop />
      <House x={22} y={70} scale={0.3} />
      <Path d="M40 86 Q60 62 80 70 T118 52" stroke={COLORS.red} strokeWidth={3} strokeDasharray="5 5" fill="none" />
      <MapPin x={122} y={24} />
    </G>
  ),
  前边: () => (
    <G>
      <StreetBackdrop />
      <Car x={4} y={66} scale={0.46} dim />
      <Car x={56} y={66} scale={0.46} dim />
      <Car x={108} y={58} scale={0.5} color={COLORS.red} />
      <Arrow x1={14} y1={36} x2={146} y2={36} color={COLORS.jade} />
      <Sparkle x={134} y={50} r={5} />
    </G>
  ),
  后边: () => (
    <G>
      <StreetBackdrop />
      <Car x={4} y={58} scale={0.5} color={COLORS.red} />
      <Car x={58} y={66} scale={0.46} dim />
      <Car x={110} y={66} scale={0.46} dim />
      <Arrow x1={14} y1={36} x2={146} y2={36} color={COLORS.jade} />
      <Sparkle x={30} y={50} r={5} />
    </G>
  ),
  左边: () => <ForkScene side="left" />,
  右边: () => <ForkScene side="right" />,

  旁边: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Path d="M0 98 h160 v8 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill={GRASS} />
      <G transform="translate(8 26) scale(0.82)">
        <School x={0} y={0} />
      </G>
      <Circle cx={124} cy={74} r={30} fill={COLORS.goldSoft} stroke={COLORS.gold} strokeWidth={4} />
      <House x={100} y={50} scale={0.6} heart />
    </G>
  ),
  路口: () => (
    <G>
      <Crossroads />
      <Circle cx={80} cy={60} r={20} fill="none" stroke={COLORS.gold} strokeWidth={4} />
      <Rect x={110} y={6} width={14} height={30} rx={4} fill={INK} />
      <Circle cx={117} cy={14} r={4} fill={COLORS.red} />
      <Circle cx={117} cy={28} r={4} fill={COLORS.jade} />
    </G>
  ),
  马路: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Path d="M0 50 h160 v56 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill={ROAD} />
      <Path d="M0 50 h160" stroke={INK} strokeWidth={2} />
      <Path d="M6 82 h20 M40 82 h20 M74 82 h20 M108 82 h20 M142 82 h14" stroke="#fff" strokeWidth={3} />
      <Car x={14} y={46} scale={0.56} color={COLORS.red} />
      <Car x={90} y={82} scale={0.56} color={TAXI} taxi />
      <Rect x={20} y={14} width={20} height={36} fill="#FFF3D6" stroke={INK} strokeWidth={1.6} />
      <Rect x={44} y={24} width={26} height={26} fill="#FFE3C2" stroke={INK} strokeWidth={1.6} />
      <Rect x={104} y={8} width={22} height={42} fill="#E6F4FF" stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  远: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Path d="M0 60 h160 v46 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill={GRASS} />
      <Path d="M30 120 L76 60 h8 L130 120 Z" fill={ROAD} />
      <Path d="M80 114 v-10 M80 94 v-8 M80 78 v-6 M80 68 v-4" stroke="#fff" strokeWidth={3} />
      <House x={70} y={42} scale={0.24} />
      <Place x={-6} y={56} size={64}>
        <RinaArt />
      </Place>
      <Path d="M84 40 v-14 l10 4 l-10 4" fill={COLORS.red} stroke={INK} strokeWidth={1.2} strokeLinejoin="round" />
    </G>
  ),
};
