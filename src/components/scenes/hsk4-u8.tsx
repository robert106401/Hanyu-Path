import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { WordId } from '../../content/words';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { Clock, INK, Place, Sparkle } from '../sceneKit';

/** Card fills a scene with a soft rounded background. */
function Card(props: { color: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color} />;
}

/** Word writes short bold text such as a number or symbol. */
function Word(props: { x: number; y: number; text: string; size?: number; color?: string }) {
  return (
    <SvgText x={props.x} y={props.y} fontSize={props.size ?? 16} fontWeight="900" fill={props.color ?? INK} textAnchor="middle" fontFamily={FONT.ui}>
      {props.text}
    </SvgText>
  );
}

const SKIN = '#F1C9A5';

/** Head draws a simple round face; mood sets the eyes and mouth. */
function Head(props: { x: number; y: number; r?: number; mood: 'ill' | 'sleepy' | 'ok' | 'asleep' | 'pain'; hair?: string }) {
  const r = props.r ?? 24;
  const eyes =
    props.mood === 'asleep' || props.mood === 'sleepy' ? (
      <Path d={`M-12 -4 q5 4 10 0 M2 -4 q5 4 10 0`} stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
    ) : props.mood === 'pain' ? (
      <Path d="M-12 -8 l7 4 l-7 4 M12 -8 l-7 4 l7 4" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    ) : (
      <G>
        <Circle cx={-7} cy={-4} r={2.6} fill={INK} />
        <Circle cx={7} cy={-4} r={2.6} fill={INK} />
      </G>
    );
  const mouth = props.mood === 'ok' ? 'M-7 8 q7 6 14 0' : props.mood === 'sleepy' ? 'M-3 9 a3 4 0 1 0 6 0 a3 4 0 1 0 -6 0' : 'M-7 11 q7 -6 14 0';
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Circle cx={0} cy={0} r={r} fill={props.mood === 'ill' ? '#F4C2B0' : SKIN} stroke={INK} strokeWidth={2} />
      <Path d={`M${-r} -2 q0 ${-r} ${r} ${-r} q${r} 0 ${r} ${r} q-10 -10 -${r} -8 q-${r - 10} -2 -${r} 8 Z`} fill={props.hair ?? '#3A2A20'} />
      {eyes}
      <Path d={mouth} stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
    </G>
  );
}

/** Bed draws a bed seen from the side, with a pillow and blanket. */
function Bed(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={20} width={130} height={20} rx={4} fill="#D9A867" stroke={INK} strokeWidth={2} />
      <Path d="M0 0 v52 M130 14 v38" stroke="#8B5A2B" strokeWidth={5} strokeLinecap="round" />
      <Ellipse cx={20} cy={14} rx={16} ry={8} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Path d="M34 10 h90 q6 0 6 6 v8 h-96 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.8} />
    </G>
  );
}

/** Thermometer draws a clinical thermometer with a red column. */
function Thermometer(props: { x: number; y: number; level: number; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Rect x={-6} y={-40} width={12} height={56} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={-2.5} y={12 - 48 * props.level} width={5} height={48 * props.level} fill={COLORS.red} />
      <Circle cx={0} cy={20} r={9} fill={COLORS.red} stroke={INK} strokeWidth={2} />
    </G>
  );
}

/** Syringe draws an injection syringe. */
function Syringe(props: { x: number; y: number; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Rect x={0} y={-8} width={50} height={16} rx={3} fill="#E2F2FD" stroke={INK} strokeWidth={2} />
      <Rect x={4} y={-5} width={26} height={10} fill={COLORS.sky} opacity={0.6} />
      <Path d="M50 0 h22" stroke={INK} strokeWidth={2} />
      <Path d="M0 0 h-14 M-14 -9 v18" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    </G>
  );
}

/** Cross draws a medical cross badge. */
function Cross(props: { x: number; y: number; s?: number; color?: string }) {
  const s = props.s ?? 8;
  return (
    <Path
      d={`M${props.x - s / 2} ${props.y - s * 1.5} h${s} v${s} h${s} v${s} h${-s} v${s} h${-s} v${-s} h${-s} v${-s} h${s} Z`}
      fill={props.color ?? COLORS.red}
      stroke={INK}
      strokeWidth={1.2}
    />
  );
}

/** Coat draws a white coat body under a head, for doctors and nurses. */
function Coat(props: { x: number; y: number; nurse?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M-30 70 q0 -40 30 -40 q30 0 30 40 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M0 32 v38 M-8 32 l8 14 l8 -14" stroke={INK} strokeWidth={1.6} fill="none" />
      {props.nurse ? (
        <G>
          <Path d="M-16 -16 h32 l-4 -12 h-24 Z" fill="#fff" stroke={INK} strokeWidth={1.6} />
          <Cross x={0} y={-19} s={4} />
        </G>
      ) : (
        <Path d="M-14 40 q-6 14 4 22 q8 4 10 -6" stroke={COLORS.muted} strokeWidth={2.4} fill="none" />
      )}
      <Head x={0} y={8} r={20} mood="ok" hair={props.nurse ? '#5A3A1E' : '#2B2A35'} />
    </G>
  );
}

/** Scale draws a bathroom scale. */
function BodyScale(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={70} height={20} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={22} y={4} width={26} height={11} rx={2} fill={COLORS.jadeSoft} stroke={INK} strokeWidth={1.2} />
      <Word x={35} y={13.5} text="50" size={9} />
    </G>
  );
}

/** Figure draws a simple standing body outline. */
function Figure(props: { x: number; y: number; highlight?: 'arm' | 'belly' | 'all'; color?: string }) {
  const hi = COLORS.red;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Circle cx={0} cy={0} r={12} fill={props.highlight === 'all' ? COLORS.redSoft : SKIN} stroke={props.highlight === 'all' ? hi : INK} strokeWidth={2} />
      <Rect x={-14} y={14} width={28} height={38} rx={8} fill={props.highlight === 'belly' || props.highlight === 'all' ? COLORS.redSoft : (props.color ?? COLORS.sky)} stroke={props.highlight === 'all' ? hi : INK} strokeWidth={2} />
      {props.highlight === 'belly' && <Circle cx={0} cy={38} r={8} fill="none" stroke={hi} strokeWidth={3} />}
      <Path d="M-14 20 l-12 26 M14 20 l12 26" stroke={props.highlight === 'arm' || props.highlight === 'all' ? hi : INK} strokeWidth={props.highlight === 'arm' ? 6 : 4} strokeLinecap="round" />
      <Path d="M-7 52 v22 M7 52 v22" stroke={props.highlight === 'all' ? hi : INK} strokeWidth={4} strokeLinecap="round" />
    </G>
  );
}

/** HSK4_U8_SCENES draws every word taught in HSK 4 unit 8 (seeing a doctor). */
export const HSK4_U8_SCENES: Partial<Record<WordId, () => ReactNode>> = {
  难受: () => (
    <G>
      <Card color={COLORS.badSoft} />
      <Place x={30} y={18} size={92}>
        <RinaArt />
      </Place>
      <Path d="M118 30 q8 -8 16 0 q-8 8 -16 0 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.2} />
      <Path d="M24 40 q6 -10 0 -18 M136 70 q6 -10 0 -18" stroke={COLORS.bad} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  咳嗽: () => (
    <G>
      <Card color={COLORS.skySoft} />
      <Head x={56} y={60} r={30} mood="pain" />
      <Path d="M92 56 q10 -6 18 -2 M94 66 q14 0 22 6 M92 76 q10 6 16 14" stroke={COLORS.muted} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Word x={132} y={44} text="!" size={22} color={COLORS.red} />
    </G>
  ),
  咳: () => (
    <G>
      <Card color={COLORS.jadeSoft} />
      <Head x={60} y={62} r={26} mood="pain" />
      <Path d="M92 60 q12 -4 20 0" stroke={COLORS.muted} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Circle cx={124} cy={60} r={4} fill={COLORS.muted} opacity={0.6} />
    </G>
  ),
  头痛: () => (
    <G>
      <Card color={COLORS.redSoft} />
      <Head x={80} y={66} r={32} mood="pain" />
      {[
        [40, 30], [120, 30], [80, 18],
      ].map(([x, y]) => (
        <Path key={`${x}-${y}`} d={`M${x - 6} ${y} l4 -8 l4 8 l4 -8`} stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </G>
  ),
  痛: () => (
    <G>
      <Card color={COLORS.badSoft} />
      <Path d="M40 76 q20 -30 44 -14 q20 -14 40 10 l-4 28 h-80 Z" fill={SKIN} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M84 40 l6 14 l12 -6 l-4 14 l14 4 l-14 6" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinejoin="round" />
      <Circle cx={84} cy={70} r={10} fill={COLORS.red} opacity={0.5} />
    </G>
  ),
  躺: () => (
    <G>
      <Card color={COLORS.skySoft} />
      <Bed x={14} y={50} />
      <Head x={36} y={56} r={14} mood="ok" />
    </G>
  ),
  着_zhao2: () => (
    <G>
      <Card color="#E6E1F5" />
      <Path d="M128 18 a12 12 0 1 0 10 18 a10 10 0 1 1 -10 -18 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
      <Bed x={14} y={56} />
      <Circle cx={36} cy={58} r={14} fill={SKIN} stroke={INK} strokeWidth={2} />
      <Circle cx={31} cy={56} r={3} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Circle cx={41} cy={56} r={3} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Word x={86} y={44} text="zZ" size={18} color={COLORS.muted} />
      <Path d="M72 46 l30 -18" stroke={COLORS.red} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  醒: () => (
    <G>
      <Card color={COLORS.goldSoft} />
      <Circle cx={130} cy={28} r={14} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Bed x={8} y={60} />
      <Head x={40} y={46} r={16} mood="ok" />
      <Path d="M20 30 l-6 -6 M40 24 v-8 M60 30 l6 -6" stroke={COLORS.goldEdge} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  困: () => (
    <G>
      <Card color="#E6E1F5" />
      <Head x={64} y={64} r={32} mood="sleepy" />
      <Word x={112} y={40} text="z" size={16} color={COLORS.sky} />
      <Word x={126} y={28} text="z" size={20} color={COLORS.sky} />
      <Word x={142} y={16} text="z" size={24} color={COLORS.sky} />
    </G>
  ),
  死: () => (
    <G>
      <Card color={COLORS.skySoft} />
      <Path d="M30 60 q30 -26 66 0 q-36 26 -66 0 Z" fill={COLORS.muted} stroke={INK} strokeWidth={2} transform="rotate(180 63 60)" />
      <Path d="M30 60 l-16 -14 v28 Z" fill={COLORS.muted} stroke={INK} strokeWidth={2} strokeLinejoin="round" transform="rotate(180 63 60)" />
      <Path d="M100 54 l8 8 M108 54 l-8 8" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
    </G>
  ),
  大夫: () => (
    <G>
      <Card color={COLORS.jadeSoft} />
      <Coat x={80} y={30} />
      <Cross x={130} y={36} s={8} />
    </G>
  ),
  护士: () => (
    <G>
      <Card color={COLORS.redSoft} />
      <Coat x={80} y={36} nurse />
    </G>
  ),
  体温: () => (
    <G>
      <Card color={COLORS.goldSoft} />
      <Thermometer x={60} y={64} level={0.8} />
      <Word x={112} y={70} text="38°" size={28} color={COLORS.red} />
    </G>
  ),
  打针: () => (
    <G>
      <Card color={COLORS.skySoft} />
      <Path d="M20 100 q10 -40 50 -44 h60 v26 h-60 q-20 4 -26 18 Z" fill={SKIN} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Syringe x={70} y={36} rotate={35} />
    </G>
  ),
  厉害: () => (
    <G>
      <Card color={COLORS.badSoft} />
      <Head x={56} y={62} r={30} mood="pain" />
      <Rect x={106} y={30} width={14} height={60} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Rect key={i} x={108} y={78 - i * 11} width={10} height={9} rx={2} fill={i < 4 ? COLORS.red : COLORS.redSoft} />
      ))}
    </G>
  ),
  体检: () => (
    <G>
      <Card color={COLORS.jadeSoft} />
      <Rect x={24} y={18} width={64} height={86} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Cross x={56} y={40} s={8} />
      {[62, 76, 90].map((y) => (
        <G key={y}>
          <Path d={`M34 ${y} l3 3 l6 -6`} stroke={COLORS.jade} strokeWidth={2.4} fill="none" />
          <Path d={`M48 ${y} h30`} stroke={COLORS.lineEdge} strokeWidth={4} strokeLinecap="round" />
        </G>
      ))}
      <Thermometer x={124} y={62} level={0.5} rotate={20} />
    </G>
  ),
  体重: () => (
    <G>
      <Card color={COLORS.skySoft} />
      <Figure x={80} y={22} color={COLORS.jade} />
      <BodyScale x={45} y={96} />
    </G>
  ),
  全身: () => (
    <G>
      <Card color={COLORS.badSoft} />
      <Figure x={80} y={24} highlight="all" />
      <Path d="M40 30 q-6 8 0 16 M120 30 q6 8 0 16 M36 70 q-6 8 0 16 M124 70 q6 8 0 16" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  身: () => (
    <G>
      <Card color={COLORS.goldSoft} />
      <Figure x={80} y={22} color={COLORS.red} />
      <Sparkle x={112} y={40} r={7} />
      <Sparkle x={46} y={70} r={6} />
    </G>
  ),
  正常: () => (
    <G>
      <Card color={COLORS.jadeSoft} />
      <Thermometer x={46} y={64} level={0.45} />
      <Circle cx={112} cy={60} r={26} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M100 60 l8 8 l16 -16" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  受伤: () => (
    <G>
      <Card color={COLORS.skySoft} />
      <Place x={20} y={20} size={88}>
        <LiArt />
      </Place>
      <Rect x={96} y={74} width={30} height={12} rx={6} fill="#F7D9B5" stroke={INK} strokeWidth={1.6} transform="rotate(-20 111 80)" />
      <Path d="M108 76 v8 M114 74 v8" stroke={COLORS.muted} strokeWidth={1.2} transform="rotate(-20 111 80)" />
      <Circle cx={134} cy={36} r={14} fill={COLORS.gold} stroke={INK} strokeWidth={1.8} />
    </G>
  ),
  胳膊: () => (
    <G>
      <Card color={COLORS.goldSoft} />
      <Figure x={80} y={22} highlight="arm" />
      <Path d="M120 50 l12 -12 M116 64 h16" stroke={COLORS.red} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  肚子: () => (
    <G>
      <Card color={COLORS.redSoft} />
      <Figure x={80} y={22} highlight="belly" />
    </G>
  ),
  鼻子: () => (
    <G>
      <Card color={COLORS.skySoft} />
      <Circle cx={80} cy={62} r={40} fill={SKIN} stroke={INK} strokeWidth={2} />
      <Circle cx={64} cy={50} r={3.4} fill={INK} />
      <Circle cx={96} cy={50} r={3.4} fill={INK} />
      <Path d="M80 52 q-10 20 -2 24 q8 2 12 -2" fill="none" stroke={COLORS.red} strokeWidth={3.4} strokeLinecap="round" />
      <Path d="M68 86 q12 6 24 0" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
    </G>
  ),
  皮肤: () => (
    <G>
      <Card color={COLORS.goldSoft} />
      <Path d="M24 100 q10 -50 56 -60 q46 10 56 60 Z" fill={SKIN} stroke={INK} strokeWidth={2} />
      <Circle cx={60} cy={74} r={10} fill="none" stroke={COLORS.sky} strokeWidth={2.4} />
      <Path d="M67 81 l12 12" stroke={COLORS.sky} strokeWidth={3} strokeLinecap="round" />
      <Sparkle x={102} y={64} r={7} color="#fff" />
    </G>
  ),
  血: () => (
    <G>
      <Card color={COLORS.redSoft} />
      <Path d="M80 22 q-30 40 -30 58 a30 30 0 0 0 60 0 q0 -18 -30 -58 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Path d="M66 80 q0 12 10 16" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
    </G>
  ),
  流: () => (
    <G>
      <Card color={COLORS.skySoft} />
      <Path d="M10 40 q30 -16 60 0 t60 0 t40 0" stroke={COLORS.sky} strokeWidth={10} fill="none" strokeLinecap="round" />
      <Path d="M10 72 q30 -16 60 0 t60 0 t40 0" stroke={COLORS.skyEdge} strokeWidth={10} fill="none" strokeLinecap="round" />
      <Path d="M120 96 h20 l-6 -6 M140 96 l-6 6" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  严重: () => (
    <G>
      <Card color={COLORS.badSoft} />
      <Path d="M80 18 l52 90 h-104 Z" fill={COLORS.gold} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      <Path d="M80 46 v32" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <Circle cx={80} cy={92} r={5} fill={INK} />
    </G>
  ),
  及时: () => (
    <G>
      <Card color={COLORS.jadeSoft} />
      <Clock hour={9} minute={0} part="none" cx={52} cy={60} r={30} />
      <Path d="M92 60 h30" stroke={COLORS.jade} strokeWidth={5} strokeLinecap="round" />
      <Path d="M114 50 l12 10 l-12 10" stroke={COLORS.jade} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Cross x={142} y={64} s={7} />
    </G>
  ),
  卫生: () => (
    <G>
      <Card color={COLORS.skySoft} />
      <Path d="M40 80 q0 -20 18 -22 l30 -2 q14 0 14 12 v16 h-62 Z" fill={SKIN} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      {[
        [56, 46], [76, 40], [96, 48], [110, 34], [44, 34],
      ].map(([x, y]) => (
        <Circle key={`${x}-${y}`} cx={x} cy={y} r={6} fill="#fff" stroke={COLORS.sky} strokeWidth={2} />
      ))}
      <Sparkle x={124} y={76} r={8} color={COLORS.sky} />
    </G>
  ),
};
