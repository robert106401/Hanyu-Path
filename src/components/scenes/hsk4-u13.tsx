import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK4_U13_WORDS } from '../../content/vocab/hsk4-u13';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { Clock, INK, Place, Sparkle } from '../sceneKit';

/** Backdrop fills the 160×120 picture box with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.skySoft} />;
}

/** Label writes short Latin text or numbers inside a picture. */
function Label(props: { x: number; y: number; text: string; size?: number; color?: string }) {
  return (
    <SvgText
      x={props.x}
      y={props.y}
      fontSize={props.size ?? 14}
      fontWeight="900"
      textAnchor="middle"
      fill={props.color ?? INK}
      fontFamily={FONT.ui}
    >
      {props.text}
    </SvgText>
  );
}

/** Plane draws a side-on passenger plane facing right, optionally tilted. */
function Plane(props: { x: number; y: number; scale?: number; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0}) scale(${props.scale ?? 1})`}>
      <Path
        d="M-6 -2 L-22 -26 L-12 -26 L12 -2 Z"
        fill={COLORS.sky}
        stroke={INK}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <Path
        d="M-44 -6 L-50 -24 L-42 -24 L-30 -6 Z"
        fill={COLORS.red}
        stroke={INK}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <Path d="M-48 -8 H30 Q50 -8 52 2 Q50 10 30 10 H-40 Q-50 10 -48 -8 Z" fill="#fff" stroke={INK} strokeWidth={2.2} />
      {[-30, -20, -10, 0, 10, 20].map((x) => (
        <Circle key={x} cx={x} cy={-1} r={2.4} fill={COLORS.sky} />
      ))}
      <Path d="M38 -4 h8 q3 2 2 4 h-10 Z" fill={COLORS.sky} />
      <Path d="M-6 4 L-18 22 L-8 22 L12 4 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
    </G>
  );
}

/** Suitcase draws a wheeled suitcase standing on the ground. */
function Suitcase(props: { x: number; y: number; color?: string; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M-8 -34 v-10 h16 v10" stroke={INK} strokeWidth={2.4} fill="none" />
      <Rect
        x={-18}
        y={-34}
        width={36}
        height={48}
        rx={6}
        fill={props.color ?? COLORS.red}
        stroke={INK}
        strokeWidth={2.2}
      />
      <Path d="M-8 -28 v36 M8 -28 v36" stroke={INK} strokeWidth={1.4} opacity={0.5} />
      <Circle cx={-11} cy={18} r={3.5} fill={INK} />
      <Circle cx={11} cy={18} r={3.5} fill={INK} />
    </G>
  );
}

/** Backpack draws a rucksack with a front pocket. */
function Backpack(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M-10 -30 q10 -14 20 0" stroke={INK} strokeWidth={3} fill="none" />
      <Rect x={-24} y={-30} width={48} height={58} rx={16} fill={COLORS.jade} stroke={INK} strokeWidth={2.4} />
      <Rect x={-16} y={2} width={32} height={20} rx={7} fill={COLORS.jadeEdge} stroke={INK} strokeWidth={2} />
      <Path d="M-10 8 h20" stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** Door draws a gate or doorway with a green (entrance) or red (exit) arrow sign above it. */
function Door(props: { x: number; y: number; exit?: boolean }) {
  const tint = props.exit ? COLORS.red : COLORS.jade;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={-26} y={-38} width={52} height={20} rx={4} fill={tint} stroke={INK} strokeWidth={1.8} />
      <Path
        d={props.exit ? 'M-14 -28 h22 m-7 -6 l7 6 l-7 6' : 'M14 -28 h-22 m7 -6 l-7 6 l7 6'}
        stroke="#fff"
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Rect x={-22} y={-12} width={44} height={56} rx={3} fill="#fff" stroke={INK} strokeWidth={2.2} />
      <Path d="M0 -12 v56" stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** Speaker draws a loudspeaker horn sending out sound waves to the right. */
function Speaker(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path
        d="M-20 -8 h10 l18 -14 v44 l-18 -14 h-10 Z"
        fill={COLORS.gold}
        stroke={INK}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      <Path
        d="M16 -10 q8 10 0 20 M24 -18 q14 18 0 36 M32 -26 q20 26 0 52"
        stroke={COLORS.sky}
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
      />
    </G>
  );
}

/** Scale draws a luggage scale with a reading on its display. */
function Scale(props: { x: number; y: number; reading: string; warn?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={-36} y={0} width={72} height={14} rx={4} fill="#9AA3AE" stroke={INK} strokeWidth={2} />
      <Rect
        x={-24}
        y={18}
        width={48}
        height={22}
        rx={5}
        fill={props.warn ? COLORS.badSoft : '#fff'}
        stroke={INK}
        strokeWidth={2}
      />
      <Label x={0} y={34} text={props.reading} size={13} color={props.warn ? COLORS.bad : INK} />
    </G>
  );
}

/** Runner draws a figure running to the right, with speed lines. */
function Runner(props: { x: number; y: number; color?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Circle cx={6} cy={-30} r={8} fill="#F1C9A5" stroke={INK} strokeWidth={2} />
      <Path d="M4 -22 L-2 2" stroke={props.color ?? COLORS.red} strokeWidth={9} strokeLinecap="round" />
      <Path
        d="M2 -16 l14 6 M2 -16 l-14 4 M-2 2 l14 10 l2 12 M-2 2 l-12 10 l-8 0"
        stroke={INK}
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M-30 -20 h12 M-34 -10 h14 M-30 0 h10" stroke={INK} strokeWidth={2} strokeLinecap="round" opacity={0.5} />
    </G>
  );
}

/** Seats draws a row of plane seats; the highlighted one is coloured. */
function Seats(props: { highlight: number }) {
  return (
    <G>
      {[0, 1, 2].map((i) => (
        <G key={i} transform={`translate(${24 + i * 42} 30)`}>
          <Rect
            x={0}
            y={0}
            width={36}
            height={52}
            rx={10}
            fill={i === props.highlight ? COLORS.red : COLORS.locked}
            stroke={INK}
            strokeWidth={2.2}
          />
          <Rect
            x={-2}
            y={44}
            width={40}
            height={24}
            rx={6}
            fill={i === props.highlight ? COLORS.redEdge : COLORS.lockedEdge}
            stroke={INK}
            strokeWidth={2.2}
          />
          <Rect x={5} y={4} width={20} height={10} rx={4} fill="#fff" opacity={0.7} />
        </G>
      ))}
    </G>
  );
}

/** Ground draws a runway strip along the bottom. */
function Runway() {
  return (
    <G>
      <Rect x={0} y={96} width={160} height={24} fill="#8C929B" />
      <Path d="M8 108 h20 M44 108 h20 M80 108 h20 M116 108 h20" stroke="#fff" strokeWidth={3} />
    </G>
  );
}

/** HSK4_U13_SCENES draws every word taught in HSK 4 unit 13 (setting off on the trip). */
export const HSK4_U13_SCENES: Record<keyof typeof HSK4_U13_WORDS, () => ReactNode> = {
  航班: () => (
    <G>
      <Backdrop color={INK} />
      <Rect x={14} y={14} width={132} height={92} rx={8} fill="#1D1C26" stroke={COLORS.gold} strokeWidth={2} />
      {['CA 816  10:00', 'MU 223  10:30', 'HU 507  11:15'].map((row, i) => (
        <Label key={row} x={80} y={40 + i * 26} text={row} size={14} color={i === 0 ? COLORS.gold : '#fff'} />
      ))}
      <Plane x={128} y={22} scale={0.3} />
    </G>
  ),
  旅客: () => (
    <G>
      <Backdrop />
      <Place x={4} y={22} size={74}>
        <RinaArt />
      </Place>
      <Place x={70} y={22} size={74}>
        <LiArt />
      </Place>
      <Suitcase x={70} y={92} scale={0.6} />
      <Suitcase x={146} y={92} scale={0.6} color={COLORS.sky} />
    </G>
  ),
  大厅: () => (
    <G>
      <Backdrop color="#EEF6FC" />
      <Path d="M6 40 Q80 -6 154 40" fill="none" stroke={INK} strokeWidth={2.6} />
      {[20, 50, 80, 110, 140].map((x) => (
        <Path key={x} d={`M${x} ${34 - Math.abs(80 - x) * -0.0} v66`} stroke={COLORS.lineEdge} strokeWidth={4} />
      ))}
      <Rect x={10} y={100} width={140} height={8} fill={COLORS.lineEdge} />
      <Rect x={50} y={46} width={60} height={20} rx={3} fill={INK} />
      <Label x={80} y={61} text="✈ 10:00" size={12} color={COLORS.gold} />
      {[34, 70, 102, 128].map((x, i) => (
        <G key={x}>
          <Circle cx={x} cy={78} r={5} fill="#F1C9A5" stroke={INK} strokeWidth={1.4} />
          <Rect
            x={x - 5}
            y={83}
            width={10}
            height={16}
            rx={4}
            fill={[COLORS.red, COLORS.jade, COLORS.sky, COLORS.flame][i]}
          />
        </G>
      ))}
    </G>
  ),
  广播: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Speaker x={50} y={60} />
      <Sparkle x={130} y={24} r={7} />
    </G>
  ),
  登机: () => (
    <G>
      <Backdrop />
      <Plane x={110} y={50} scale={0.9} />
      <Path d="M20 106 L66 62" stroke={INK} strokeWidth={3} />
      <Path d="M30 108 L76 64" stroke={INK} strokeWidth={3} />
      {[0, 1, 2, 3].map((i) => (
        <Path key={i} d={`M${28 + i * 11} ${98 - i * 10} l10 2`} stroke={INK} strokeWidth={2} />
      ))}
      <Circle cx={56} cy={56} r={5} fill="#F1C9A5" stroke={INK} strokeWidth={1.6} />
      <Rect x={51} y={61} width={10} height={14} rx={3} fill={COLORS.red} />
    </G>
  ),
  入口: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Door x={80} y={66} />
      <Runner x={36} y={96} color={COLORS.sky} />
    </G>
  ),
  安检: () => (
    <G>
      <Backdrop />
      <Path d="M40 104 V26 H96 V104" stroke={INK} strokeWidth={6} fill="none" strokeLinejoin="round" />
      <Rect x={44} y={30} width={48} height={8} fill={COLORS.jade} />
      <Circle cx={68} cy={58} r={7} fill="#F1C9A5" stroke={INK} strokeWidth={1.8} />
      <Rect x={61} y={65} width={14} height={26} rx={5} fill={COLORS.red} />
      <Rect x={104} y={84} width={50} height={8} rx={3} fill="#9AA3AE" stroke={INK} strokeWidth={1.6} />
      <Backpack x={128} y={70} scale={0.4} />
      <Path d="M12 50 l10 6 M10 66 h12" stroke={COLORS.jade} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  背包: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Backpack x={80} y={64} scale={1.2} />
    </G>
  ),
  重: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Suitcase x={80} y={86} scale={1.2} />
      <Path
        d="M80 22 v24 m-10 -10 l10 10 l10 -10"
        stroke={INK}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M36 108 q44 -8 88 0" stroke={INK} strokeWidth={2} fill="none" />
      <Path d="M44 100 l-6 6 M116 100 l6 6" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
    </G>
  ),
  千克: () => (
    <G>
      <Backdrop />
      <Suitcase x={80} y={44} scale={0.9} />
      <Scale x={80} y={62} reading="20 kg" />
    </G>
  ),
  克: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M58 46 q22 -24 44 0 v10 h-44 Z" fill="#E7A95A" stroke={INK} strokeWidth={2} />
      <Path d="M66 40 l6 -4 M80 36 l4 -4 M92 40 l4 -4" stroke={INK} strokeWidth={1.6} />
      <Scale x={80} y={58} reading="100 g" />
    </G>
  ),
  超过: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Suitcase x={80} y={44} scale={0.9} color={COLORS.flame} />
      <Scale x={80} y={62} reading="25 kg" warn />
      <Path
        d="M132 18 v30 m-8 -22 l8 -8 l8 8"
        stroke={COLORS.bad}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  ),
  赶: () => (
    <G>
      <Backdrop />
      <Plane x={118} y={34} scale={0.6} rotate={-8} />
      <Runner x={56} y={96} />
      <Suitcase x={22} y={92} scale={0.5} />
    </G>
  ),
  赶紧: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Clock hour={9} minute={55} part="minute" cx={118} cy={46} r={30} />
      <Runner x={50} y={96} color={COLORS.jade} />
      <Path d="M100 92 h40" stroke={COLORS.red} strokeWidth={4} strokeLinecap="round" />
    </G>
  ),
  赶快: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Runner x={44} y={96} color={COLORS.sky} />
      <Runner x={104} y={96} color={COLORS.red} />
      <Sparkle x={140} y={30} r={7} color={COLORS.flame} />
    </G>
  ),
  来得及: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Clock hour={9} minute={20} part="minute" cx={58} cy={60} r={36} />
      <Circle cx={124} cy={60} r={22} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path
        d="M113 60 l8 8 l14 -16"
        stroke="#fff"
        strokeWidth={4.4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  ),
  来不及: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Clock hour={9} minute={58} part="minute" cx={58} cy={60} r={36} />
      <Circle cx={124} cy={60} r={22} fill={COLORS.bad} stroke={INK} strokeWidth={2} />
      <Path d="M115 51 l18 18 M133 51 l-18 18" stroke="#fff" strokeWidth={4.4} strokeLinecap="round" />
    </G>
  ),
  否则: () => (
    <G>
      <Backdrop />
      <Rect x={10} y={30} width={60} height={60} rx={10} fill={COLORS.jadeSoft} stroke={INK} strokeWidth={2} />
      <Runner x={44} y={82} color={COLORS.jade} />
      <Path d="M76 60 h12 m-5 -5 l5 5 l-5 5" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Rect x={92} y={30} width={60} height={60} rx={10} fill={COLORS.redSoft} stroke={INK} strokeWidth={2} />
      <Plane x={126} y={52} scale={0.42} rotate={-18} />
      <Path d="M104 80 h36" stroke={COLORS.bad} strokeWidth={3} strokeDasharray="4 4" />
    </G>
  ),
  错过: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Plane x={116} y={30} scale={0.55} rotate={-14} />
      <Runway />
      <Place x={6} y={30} size={70}>
        <RinaArt />
      </Place>
      <Path d="M70 50 q6 8 0 12 q-6 -4 0 -12 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.2} />
    </G>
  ),
  赶上: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Plane x={104} y={56} scale={0.8} />
      <Runway />
      <Runner x={30} y={94} color={COLORS.sky} />
      <Sparkle x={58} y={22} r={8} />
    </G>
  ),
  准时: () => (
    <G>
      <Backdrop />
      <Clock hour={10} minute={0} part="hour" cx={50} cy={58} r={34} />
      <Plane x={118} y={46} scale={0.5} rotate={-16} />
      <Circle cx={124} cy={92} r={12} fill={COLORS.jade} />
      <Path d="M118 92 l4 4 l8 -8" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  按时: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Clock hour={8} minute={30} part="half" cx={52} cy={60} r={36} />
      <Rect x={98} y={28} width={46} height={62} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Label x={121} y={50} text="8:30" size={13} />
      <Path d="M108 64 h26 M108 76 h20" stroke={COLORS.lineEdge} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  迟: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Clock hour={10} minute={25} part="minute" cx={112} cy={52} r={32} />
      <Place x={4} y={34} size={74}>
        <LiArt />
      </Place>
      <Path d="M70 36 q6 8 0 12 q-6 -4 0 -12 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.2} />
    </G>
  ),
  秒: () => (
    <G>
      <Backdrop />
      <Circle cx={80} cy={64} r={40} fill="#fff" stroke={INK} strokeWidth={3} />
      <Rect x={74} y={14} width={12} height={10} rx={2} fill={INK} />
      <Path d="M80 64 L104 40" stroke={COLORS.red} strokeWidth={3} strokeLinecap="round" />
      <Path d="M80 28 A36 36 0 0 1 106 39" stroke={COLORS.red} strokeWidth={5} fill="none" opacity={0.4} />
      <Circle cx={80} cy={64} r={4} fill={INK} />
      <Label x={80} y={92} text="60 s" size={13} />
    </G>
  ),
  转机: () => (
    <G>
      <Backdrop />
      <Plane x={40} y={36} scale={0.4} />
      <Plane x={120} y={84} scale={0.4} />
      <Path d="M64 44 Q100 44 96 72" stroke={COLORS.flame} strokeWidth={3} fill="none" strokeDasharray="5 4" />
      <Path d="M90 66 l6 8 l6 -8" stroke={COLORS.flame} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Circle cx={80} cy={58} r={6} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  降落: () => (
    <G>
      <Backdrop />
      <Runway />
      <Plane x={86} y={66} scale={0.7} rotate={10} />
      <Path d="M30 20 L60 48" stroke={COLORS.sky} strokeWidth={2.4} strokeDasharray="5 4" />
    </G>
  ),
  座位: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Seats highlight={1} />
    </G>
  ),
  出口: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Door x={64} y={66} exit />
      <Runner x={118} y={96} color={COLORS.jade} />
    </G>
  ),
  正好: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Door x={110} y={66} />
      <Runner x={64} y={96} color={COLORS.sky} />
      <Clock hour={10} minute={0} part="none" cx={30} cy={34} r={20} />
      <Sparkle x={140} y={18} r={7} />
    </G>
  ),
  重_chong2: () => (
    <G>
      <Backdrop />
      <Rect x={18} y={24} width={56} height={72} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M28 44 h36 M28 58 h30" stroke={COLORS.lineEdge} strokeWidth={4} strokeLinecap="round" />
      <Path d="M26 70 l38 16 M64 70 l-38 16" stroke={COLORS.bad} strokeWidth={3} strokeLinecap="round" />
      <Path d="M80 60 h10 m-4 -5 l4 5 l-4 5" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Rect x={94} y={24} width={56} height={72} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M104 44 h36 M104 58 h30 M104 72 h34" stroke={COLORS.sky} strokeWidth={4} strokeLinecap="round" />
      <Path d="M130 26 l14 -14 l6 6 l-14 14 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
    </G>
  ),
};
