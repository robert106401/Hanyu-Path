import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK3_U11_WORDS } from '../../content/vocab/hsk3-u11';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { INK, MapPin, Place, Sparkle } from '../sceneKit';

/** Box fills the picture with one background colour. */
function Box(props: { fill: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.fill} />;
}

/** Road draws a grey road band from y with a dashed centre line. */
function Road(props: { y: number; h?: number }) {
  const h = props.h ?? 28;
  return (
    <G>
      <Rect x={0} y={props.y} width={160} height={h} fill="#8A8F99" />
      <Path d={`M4 ${props.y + h / 2} h152`} stroke="#fff" strokeWidth={3} strokeDasharray="12 10" />
    </G>
  );
}

/** Bike draws a side-view bicycle whose rear wheel centre is at x,y. */
function Bike(props: { x: number; y: number; color: string; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Circle cx={0} cy={0} r={14} fill="none" stroke={INK} strokeWidth={3} />
      <Circle cx={50} cy={0} r={14} fill="none" stroke={INK} strokeWidth={3} />
      <Path d="M0 0 L18 -22 L42 -22 L50 0 M18 -22 L26 0 L0 0 M26 0 L42 -22" stroke={props.color} strokeWidth={4} fill="none" strokeLinejoin="round" />
      <Path d="M14 -28 h10 M42 -22 l-2 -10 h8" stroke={INK} strokeWidth={3} strokeLinecap="round" fill="none" />
    </G>
  );
}

/** Car draws a side-view car whose left edge is x and wheels sit on y. */
function Car(props: { x: number; y: number; color: string; scale?: number; taxi?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M0 -8 v-14 q0 -6 6 -6 h10 l12 -14 h28 l12 14 h10 q6 0 6 6 v14 Z" fill={props.color} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M30 -40 h10 v12 h-20 Z M46 -40 h8 l10 12 h-18 Z" fill="#CFEFFF" stroke={INK} strokeWidth={1.4} />
      {props.taxi && <Rect x={34} y={-50} width={16} height={8} rx={2} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />}
      <Circle cx={18} cy={-6} r={9} fill={INK} />
      <Circle cx={66} cy={-6} r={9} fill={INK} />
      <Circle cx={18} cy={-6} r={3.5} fill="#ccc" />
      <Circle cx={66} cy={-6} r={3.5} fill="#ccc" />
    </G>
  );
}

/** TrafficLight draws a three-lamp traffic light with the chosen lamp lit. */
function TrafficLight(props: { x: number; y: number; lit: 'red' | 'green'; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={-3} y={60} width={6} height={40} fill={INK} />
      <Rect x={-14} y={0} width={28} height={64} rx={8} fill="#3B3F4A" stroke={INK} strokeWidth={2} />
      <Circle cx={0} cy={13} r={7} fill={props.lit === 'red' ? COLORS.red : '#6B3A3A'} />
      <Circle cx={0} cy={32} r={7} fill="#6B5A2A" />
      <Circle cx={0} cy={51} r={7} fill={props.lit === 'green' ? COLORS.jade : '#2F5A3E'} />
    </G>
  );
}

/** Compass draws a compass rose with N/E/S/W and one direction highlighted. */
function Compass(props: { highlight?: 'N' | 'E' | 'S' | 'W' }) {
  const arms = [
    { d: 'N', x: 80, y: 18, path: 'M80 60 L72 60 L80 22 L88 60 Z' },
    { d: 'S', x: 80, y: 112, path: 'M80 60 L72 60 L80 98 L88 60 Z' },
    { d: 'E', x: 134, y: 65, path: 'M80 60 L80 52 L118 60 L80 68 Z' },
    { d: 'W', x: 26, y: 65, path: 'M80 60 L80 52 L42 60 L80 68 Z' },
  ] as const;
  return (
    <G>
      <Circle cx={80} cy={60} r={42} fill="#fff" stroke={INK} strokeWidth={2} />
      {arms.map((a) => (
        <G key={a.d}>
          <Path d={a.path} fill={props.highlight === a.d ? COLORS.red : '#C9CED6'} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
          <SvgText x={a.x} y={a.y} fontSize={14} fontWeight="900" fill={props.highlight === a.d ? COLORS.red : INK} textAnchor="middle" fontFamily={FONT.ui}>
            {a.d}
          </SvgText>
        </G>
      ))}
      <Circle cx={80} cy={60} r={4} fill={INK} />
    </G>
  );
}

/** Junction draws two crossing roads seen from above. */
function Junction() {
  return (
    <G>
      <Rect x={0} y={44} width={160} height={32} fill="#8A8F99" />
      <Rect x={64} y={0} width={32} height={120} fill="#8A8F99" />
      <Path d="M4 60 h52 M104 60 h52 M80 4 v32 M80 84 v32" stroke="#fff" strokeWidth={2.4} strokeDasharray="8 6" />
    </G>
  );
}

/** ChinaShape draws a simple rounded outline used for the north/south region words. */
function ChinaShape(props: { half: 'north' | 'south' }) {
  return (
    <G>
      <Path d="M24 50 q6 -30 40 -34 q30 -10 56 6 q22 12 18 34 q-4 30 -30 42 q-30 14 -56 2 q-30 -14 -28 -50 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Path
        d={props.half === 'north' ? 'M24 50 q6 -30 40 -34 q30 -10 56 6 q22 12 18 34 L24 56 Z' : 'M138 56 q-4 30 -30 42 q-30 14 -56 2 q-30 -14 -28 -44 Z'}
        fill={props.half === 'north' ? '#9BD3F5' : '#FFC98A'}
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Path d="M24 56 h114" stroke={INK} strokeWidth={1.6} strokeDasharray="5 4" />
    </G>
  );
}

/** Arrow draws a bold arrow from (x1,y1) to (x2,y2). */
function Arrow(props: { x1: number; y1: number; x2: number; y2: number; color?: string }) {
  const a = Math.atan2(props.y2 - props.y1, props.x2 - props.x1);
  const head = (da: number) => `${props.x2 - Math.cos(a + da) * 12} ${props.y2 - Math.sin(a + da) * 12}`;
  return (
    <G>
      <Path d={`M${props.x1} ${props.y1} L${props.x2} ${props.y2}`} stroke={props.color ?? COLORS.red} strokeWidth={5} strokeLinecap="round" />
      <Path d={`M${head(0.5)} L${props.x2} ${props.y2} L${head(-0.5)}`} stroke={props.color ?? COLORS.red} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </G>
  );
}

/** HSK3_U11_SCENES draws every word taught in HSK 3 unit 11 (by bike & asking the way). */
export const HSK3_U11_SCENES: Record<keyof typeof HSK3_U11_WORDS, () => ReactNode> = {
  骑: () => (
    <G>
      <Box fill={COLORS.skySoft} />
      <Road y={96} h={24} />
      <Bike x={46} y={90} color={COLORS.red} />
      <Place x={34} y={14} size={60}>
        <RinaArt />
      </Place>
      <Path d="M8 60 h20 M4 72 h18" stroke={COLORS.muted} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  自行车: () => (
    <G>
      <Box fill={COLORS.goldSoft} />
      <Bike x={44} y={82} color={COLORS.sky} scale={1.3} />
    </G>
  ),
  辆: () => (
    <G>
      <Box fill={COLORS.paper} />
      <Car x={6} y={60} color={COLORS.red} scale={0.8} />
      <Car x={84} y={60} color={COLORS.sky} scale={0.8} />
      <Bike x={40} y={104} color={COLORS.jade} scale={0.7} />
      <Bike x={100} y={104} color={COLORS.flame} scale={0.7} />
    </G>
  ),
  汽车: () => (
    <G>
      <Box fill={COLORS.skySoft} />
      <Road y={92} />
      <Car x={34} y={100} color={COLORS.red} scale={1.1} />
    </G>
  ),
  司机: () => (
    <G>
      <Box fill={COLORS.skySoft} />
      <Road y={92} />
      <Car x={20} y={100} color={COLORS.gold} scale={1.4} taxi />
      <Circle cx={84} cy={60} r={8} fill="#F1C9A5" stroke={INK} strokeWidth={1.6} />
      <Path d="M76 56 q8 -8 16 0 Z" fill={INK} />
      <Circle cx={100} cy={70} r={7} fill="none" stroke={INK} strokeWidth={2} />
    </G>
  ),
  出发: () => (
    <G>
      <Box fill={COLORS.jadeSoft} />
      <Road y={92} />
      <Rect x={20} y={20} width={4} height={74} fill={INK} />
      <Path d="M24 22 h30 v20 h-30 Z" fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Path d="M24 22 h10 v10 h-10 Z M44 22 h10 v10 h-10 Z M34 32 h10 v10 h-10 Z" fill={INK} />
      <Bike x={70} y={88} color={COLORS.red} scale={0.9} />
      <Path d="M130 70 h20 M134 82 h16" stroke={COLORS.muted} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  地图: () => (
    <G>
      <Box fill={COLORS.paper} />
      <Path d="M20 22 l40 -10 l40 10 l40 -10 v86 l-40 10 l-40 -10 l-40 10 Z" fill="#EAF7E0" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M60 12 v86 M100 22 v86" stroke={INK} strokeWidth={1.4} />
      <Path d="M28 70 q30 -30 60 -10 t44 -20" stroke={COLORS.sky} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Path d="M36 40 h90" stroke="#C9A36B" strokeWidth={3} strokeDasharray="6 4" />
      <MapPin x={104} y={56} />
    </G>
  ),
  东: () => (
    <G>
      <Box fill={COLORS.goldSoft} />
      <Compass highlight="E" />
    </G>
  ),
  西: () => (
    <G>
      <Box fill={COLORS.goldSoft} />
      <Compass highlight="W" />
    </G>
  ),
  南: () => (
    <G>
      <Box fill={COLORS.goldSoft} />
      <Compass highlight="S" />
    </G>
  ),
  北: () => (
    <G>
      <Box fill={COLORS.goldSoft} />
      <Compass highlight="N" />
    </G>
  ),
  方向: () => (
    <G>
      <Box fill={COLORS.skySoft} />
      <Rect x={76} y={30} width={8} height={84} fill="#9A6B45" stroke={INK} strokeWidth={1.6} />
      <Path d="M84 22 h50 l12 12 l-12 12 h-50 Z" fill={COLORS.jade} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M76 52 h-50 l-12 12 l12 12 h50 Z" fill={COLORS.sky} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M100 34 h26 M30 64 h28" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
    </G>
  ),
  街: () => (
    <G>
      <Box fill={COLORS.skySoft} />
      <Rect x={6} y={30} width={34} height={60} fill="#FFB25B" stroke={INK} strokeWidth={2} />
      <Rect x={40} y={44} width={30} height={46} fill="#9BD3B0" stroke={INK} strokeWidth={2} />
      <Rect x={90} y={36} width={30} height={54} fill="#F7A8B8" stroke={INK} strokeWidth={2} />
      <Rect x={120} y={24} width={34} height={66} fill="#B9C6FF" stroke={INK} strokeWidth={2} />
      {[14, 26, 98, 108, 128, 142].map((x) => (
        <Rect key={x} x={x} y={52} width={8} height={10} fill="#fff" stroke={INK} strokeWidth={1} />
      ))}
      <Rect x={0} y={90} width={160} height={8} fill="#D9D3C7" />
      <Road y={98} h={22} />
    </G>
  ),
  马路: () => (
    <G>
      <Box fill="#A9DB8F" />
      <Path d="M56 0 h48 l40 120 h-128 Z" fill="#8A8F99" />
      <Path d="M80 6 v14 M80 34 v18 M80 66 v22 M80 102 v18" stroke="#fff" strokeWidth={4} />
      <Car x={88} y={96} color={COLORS.red} scale={0.5} />
    </G>
  ),
  路口: () => (
    <G>
      <Box fill="#A9DB8F" />
      <Junction />
      <Circle cx={80} cy={60} r={20} fill="none" stroke={COLORS.gold} strokeWidth={4} strokeDasharray="6 5" />
    </G>
  ),
  红绿灯: () => (
    <G>
      <Box fill={COLORS.skySoft} />
      <TrafficLight x={56} y={10} lit="red" />
      <TrafficLight x={106} y={10} lit="green" />
    </G>
  ),
  路边: () => (
    <G>
      <Box fill={COLORS.skySoft} />
      <Road y={64} h={30} />
      <Rect x={0} y={94} width={160} height={26} fill="#D9D3C7" />
      <Bike x={60} y={106} color={COLORS.red} scale={0.8} />
      <Path d="M0 94 h160" stroke={INK} strokeWidth={2} />
    </G>
  ),
  中间: () => (
    <G>
      <Box fill={COLORS.paper} />
      <Rect x={10} y={40} width={40} height={50} rx={4} fill="#B9C6FF" stroke={INK} strokeWidth={2} />
      <Rect x={110} y={40} width={40} height={50} rx={4} fill="#9BD3B0" stroke={INK} strokeWidth={2} />
      <Rect x={60} y={30} width={40} height={60} rx={4} fill={COLORS.gold} stroke={INK} strokeWidth={2.4} />
      <Path d="M80 10 v12 M74 16 l6 6 l6 -6" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Rect x={0} y={90} width={160} height={6} fill="#D9D3C7" />
    </G>
  ),
  向: () => (
    <G>
      <Box fill={COLORS.skySoft} />
      <Road y={76} h={44} />
      <Arrow x1={20} y1={98} x2={140} y2={98} color={COLORS.gold} />
      <Place x={26} y={10} size={64}>
        <LiArt />
      </Place>
      <Arrow x1={90} y1={40} x2={140} y2={40} />
    </G>
  ),
  经过: () => (
    <G>
      <Box fill={COLORS.jadeSoft} />
      <Road y={80} h={30} />
      <Rect x={62} y={30} width={36} height={50} fill="#FFB25B" stroke={INK} strokeWidth={2} />
      <Path d="M62 30 l18 -14 l18 14 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M10 66 q70 -10 140 0" stroke={COLORS.sky} strokeWidth={3} strokeDasharray="6 5" fill="none" />
      <Path d="M140 60 l10 6 l-10 6" stroke={COLORS.sky} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Bike x={14} y={100} color={COLORS.red} scale={0.55} />
    </G>
  ),
  大概: () => (
    <G>
      <Box fill={COLORS.goldSoft} />
      <Circle cx={60} cy={60} r={36} fill="#fff" stroke={INK} strokeWidth={2.4} />
      <Path d="M60 60 L60 24 A36 36 0 0 1 91 78 Z" fill="#FFE29A" />
      <Path d="M60 60 v-26 M60 60 l18 10" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <SvgText x={124} y={70} fontSize={34} fontWeight="900" fill={COLORS.sky} textAnchor="middle" fontFamily={FONT.ui}>
        ≈
      </SvgText>
    </G>
  ),
  地点: () => (
    <G>
      <Box fill="#EAF7E0" />
      <Path d="M0 70 h160 M54 0 v120" stroke="#C9CED6" strokeWidth={10} />
      <MapPin x={100} y={40} />
      <Circle cx={100} cy={82} r={16} fill="none" stroke={COLORS.red} strokeWidth={2.4} strokeDasharray="4 4" />
      <Sparkle x={130} y={30} r={6} />
    </G>
  ),
  北方: () => (
    <G>
      <Box fill={COLORS.skySoft} />
      <ChinaShape half="north" />
      <Path d="M76 30 l4 -10 l4 10" stroke={INK} strokeWidth={2} fill="none" />
    </G>
  ),
  南方: () => (
    <G>
      <Box fill={COLORS.goldSoft} />
      <ChinaShape half="south" />
      <Path d="M76 84 l4 10 l4 -10" stroke={INK} strokeWidth={2} fill="none" />
    </G>
  ),
};
