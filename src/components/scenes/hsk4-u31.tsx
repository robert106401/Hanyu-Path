import type { ReactNode } from 'react';
import { Circle, G, Path, Rect } from 'react-native-svg';
import type { WordId } from '../../content/words';
import { COLORS } from '../../theme';
import { RinaArt } from '../characters';
import { Clock, INK, Place, Sparkle } from '../sceneKit';
import { Arrow, Backdrop, Clipboard, Desk, Factory, Label, Person, Tower } from '../workKit';

/** Train draws a white bullet train facing left, with a row of windows. */
function Train(props: { x: number; y: number; scale?: number; cars?: number }) {
  const cars = props.cars ?? 2;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M0 30 Q4 6 34 4 H50 V34 H0 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M8 18 Q14 10 30 10 V20 H8 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.4} />
      {Array.from({ length: cars }, (_, i) => (
        <G key={i}>
          <Rect x={52 + i * 50} y={4} width={48} height={30} rx={3} fill="#fff" stroke={INK} strokeWidth={2} />
          {[0, 1, 2].map((w) => (
            <Rect key={w} x={58 + i * 50 + w * 14} y={10} width={10} height={9} rx={1.5} fill={COLORS.skySoft} stroke={INK} strokeWidth={1} />
          ))}
        </G>
      ))}
      <Path d={`M0 26 H${52 + cars * 50}`} stroke={COLORS.red} strokeWidth={3} />
    </G>
  );
}

/** Suitcase draws a wheeled suitcase. */
function Suitcase(props: { x: number; y: number; color?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M12 0 V-10 H28 V0" stroke={INK} strokeWidth={2.4} fill="none" />
      <Rect x={0} y={0} width={40} height={50} rx={6} fill={props.color ?? COLORS.red} stroke={INK} strokeWidth={2} />
      <Path d="M10 6 V44 M30 6 V44" stroke={INK} strokeWidth={1.4} opacity={0.5} />
      <Circle cx={8} cy={54} r={4} fill={INK} />
      <Circle cx={32} cy={54} r={4} fill={INK} />
    </G>
  );
}

/** Towel draws a folded striped towel. */
function Towel(props: { x: number; y: number; color: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={48} height={22} rx={4} fill={props.color} stroke={INK} strokeWidth={2} />
      <Path d="M0 6 H48 M0 16 H48" stroke="#fff" strokeWidth={2} />
    </G>
  );
}

/** Seat draws a train seat seen from the side. */
function Seat(props: { x: number; y: number }) {
  return (
    <Path
      d={`M${props.x} ${props.y} v-34 q0 -6 6 -6 h4 q6 0 6 6 v24 h18 q6 0 6 6 v4 Z`}
      fill={COLORS.sky}
      stroke={INK}
      strokeWidth={2}
      strokeLinejoin="round"
    />
  );
}

/** HSK4_U31_SCENES draws every word taught in HSK 4 unit 31 (a business trip). */
export const HSK4_U31_SCENES = {
  出差: () => (
    <G>
      <Backdrop />
      <Person x={44} y={46} tie shirt="#3A3542" />
      <Suitcase x={66} y={60} color="#3A3542" />
      <Arrow x1={112} y1={70} x2={140} y2={70} />
      <Factory x={112} y={20} scale={0.45} />
    </G>
  ),
  外出: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={14} y={20} width={60} height={88} rx={4} fill="#F4D9B0" stroke={INK} strokeWidth={2} />
      <Rect x={30} y={50} width={28} height={58} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M58 50 L74 44 V114 L58 108 Z" fill="#8B5A2B" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Person x={110} y={52} tie shirt="#3A3542" />
      <Arrow x1={130} y1={104} x2={152} y2={104} color={COLORS.jade} />
    </G>
  ),
  趟: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Tower x={10} y={48} w={34} h={60} />
      <Factory x={104} y={52} scale={0.6} />
      <Path d="M48 64 Q80 30 108 60" stroke={COLORS.red} strokeWidth={3} fill="none" />
      <Path d="M100 54 l8 6 l-9 3" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path d="M108 92 Q80 118 48 96" stroke={COLORS.jade} strokeWidth={3} fill="none" />
      <Path d="M56 92 l-8 4 l7 6" stroke={COLORS.jade} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Label x={80} y={36} text="1" size={18} color={COLORS.red} />
    </G>
  ),
  此次: () => (
    <G>
      <Backdrop />
      {[0, 1, 2].map((i) => (
        <G key={i}>
          <Rect x={14 + i * 46} y={36} width={40} height={50} rx={6} fill={i === 2 ? COLORS.gold : '#fff'} stroke={INK} strokeWidth={2} />
          <Suitcase x={24 + i * 46} y={54} color={i === 2 ? COLORS.red : '#C9C4D0'} />
        </G>
      ))}
      <Arrow x1={126} y1={108} x2={126} y2={94} />
    </G>
  ),
  加班: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#2B3A5C" />
      <Circle cx={136} cy={22} r={10} fill={COLORS.gold} />
      <Circle cx={140} cy={18} r={9} fill="#2B3A5C" />
      <Person x={46} y={44} mood="flat" shirt={COLORS.sky} />
      <Desk x={72} y={50} />
      <Clock hour={9} minute={0} part="none" cx={30} cy={22} r={14} />
    </G>
  ),
  辛苦: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Person x={80} y={46} mood="sad" shirt={COLORS.sky} scale={1.2} />
      <Path d="M104 30 q4 8 0 12 q-4 -4 0 -12" fill={COLORS.sky} />
      <Path d="M56 26 q4 8 0 12 q-4 -4 0 -12" fill={COLORS.sky} />
      <Clipboard x={116} y={60} rows={3} done={1} scale={0.6} />
      <Clipboard x={10} y={60} rows={3} done={1} scale={0.6} />
    </G>
  ),
  毛巾: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Towel x={56} y={74} color={COLORS.sky} />
      <Towel x={56} y={50} color={COLORS.red} />
      <Path d="M30 30 H130" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Path d="M70 30 V46 H90 V30" fill={COLORS.jade} stroke={INK} strokeWidth={2} />
    </G>
  ),
  牙膏: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M24 48 H104 L118 56 V64 L104 72 H24 Q18 60 24 48 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={118} y={54} width={14} height={12} rx={2} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Path d="M40 54 H96 M40 66 H96" stroke={COLORS.red} strokeWidth={3} />
      <Path d="M134 60 q10 -6 14 4" stroke={COLORS.sky} strokeWidth={6} fill="none" strokeLinecap="round" />
    </G>
  ),
  纸巾: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={36} y={56} width={88} height={44} rx={6} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Rect x={60} y={52} width={40} height={8} rx={4} fill={INK} />
      <Path d="M66 56 Q60 30 78 22 Q96 30 92 56" fill="#fff" stroke={INK} strokeWidth={2} />
    </G>
  ),
  交: () => (
    <G>
      <Backdrop />
      <Place x={4} y={30} size={70}>
        <RinaArt />
      </Place>
      <Person x={124} y={50} tie shirt="#3A3542" />
      <Rect x={72} y={50} width={32} height={40} rx={3} fill="#fff" stroke={INK} strokeWidth={2} transform="rotate(-10 88 70)" />
      <Arrow x1={76} y1={100} x2={104} y2={100} />
    </G>
  ),
  至少: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Rect key={i} x={20 + i * 26} y={40} width={20} height={34} rx={4} fill={i < 3 ? COLORS.jade : '#fff'} stroke={INK} strokeWidth={2} strokeDasharray={i < 3 ? undefined : '4 3'} />
      ))}
      <Label x={46} y={100} text="≥ 3" size={18} color={COLORS.red} />
    </G>
  ),
  以内: () => (
    <G>
      <Backdrop />
      <Rect x={34} y={78} width={92} height={22} rx={5} fill="#E9E6EE" stroke={INK} strokeWidth={2} />
      <Suitcase x={60} y={22} color={COLORS.jade} />
      <Rect x={104} y={82} width={18} height={14} rx={3} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Path d="M108 92 l4 -6" stroke={COLORS.red} strokeWidth={2} />
      <Label x={136} y={48} text="≤20" size={13} color={COLORS.red} />
    </G>
  ),
  列: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Train x={6} y={46} cars={2} />
      <Path d="M4 86 H156 M4 92 H156" stroke={INK} strokeWidth={2} />
      <Label x={80} y={30} text="1" size={18} color={COLORS.red} />
    </G>
  ),
  换乘: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Train x={4} y={14} scale={0.55} cars={1} />
      <Train x={88} y={82} scale={0.55} cars={1} />
      <Person x={80} y={48} scale={0.6} shirt={COLORS.jade} />
      <Path d="M58 40 Q72 46 70 58 M90 70 Q96 80 104 82" stroke={COLORS.red} strokeWidth={3} fill="none" strokeDasharray="4 3" />
    </G>
  ),
  乘客: () => (
    <G>
      <Backdrop />
      <Rect x={8} y={14} width={144} height={60} rx={10} fill="#fff" stroke={INK} strokeWidth={2} />
      {[30, 80, 130].map((x) => (
        <Person key={x} x={x} y={40} scale={0.7} shirt={[COLORS.jade, COLORS.red, COLORS.sky][(x - 30) / 50]} />
      ))}
      <Seat x={14} y={104} />
      <Seat x={64} y={104} />
      <Seat x={114} y={104} />
    </G>
  ),
  售票员: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={20} y={14} width={120} height={92} rx={6} fill="#F4D9B0" stroke={INK} strokeWidth={2} />
      <Rect x={34} y={26} width={92} height={50} rx={4} fill={COLORS.skySoft} stroke={INK} strokeWidth={2} />
      <Person x={80} y={36} scale={0.8} badge shirt={COLORS.red} />
      <Rect x={20} y={76} width={120} height={10} fill="#C98B4E" stroke={INK} strokeWidth={2} />
      <Rect x={96} y={68} width={30} height={14} rx={2} fill="#fff" stroke={INK} strokeWidth={1.6} transform="rotate(-12 111 75)" />
    </G>
  ),
  顺利: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Path d="M10 92 Q60 80 150 90" stroke={INK} strokeWidth={2} fill="none" />
      <Train x={20} y={54} scale={0.7} cars={2} />
      <Circle cx={136} cy={30} r={14} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M129 30 l5 5 l9 -10" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  顺便: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M14 96 H146" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Tower x={14} y={54} w={28} h={42} />
      <Factory x={104} y={56} scale={0.5} />
      <Rect x={62} y={70} width={26} height={26} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M58 72 L75 58 L92 72" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M30 46 Q76 20 120 46" stroke={COLORS.red} strokeWidth={3} fill="none" strokeDasharray="5 4" />
      <Sparkle x={75} y={40} r={7} />
    </G>
  ),
  共: () => (
    <G>
      <Backdrop />
      {[0, 1, 2].map((i) => (
        <Rect key={i} x={14 + i * 30} y={44} width={24} height={30} rx={4} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      ))}
      <Label x={116} y={70} text="= 3" size={22} color={COLORS.red} />
      <Path d="M14 84 Q50 100 86 84" stroke={INK} strokeWidth={2} fill="none" />
    </G>
  ),
  仅: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={20} y={40} width={120} height={40} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Circle cx={40} cy={60} r={12} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      {[70, 96, 122].map((x) => (
        <Circle key={x} cx={x} cy={60} r={10} fill="none" stroke="#C9C4D0" strokeWidth={2} strokeDasharray="3 3" />
      ))}
    </G>
  ),
  仅仅: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Clock hour={1} minute={0} part="none" cx={50} cy={60} r={30} />
      <Clipboard x={98} y={30} rows={3} done={3} scale={0.9} />
      <Label x={50} y={110} text="1h" size={14} color={COLORS.red} />
    </G>
  ),
  光: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={18} y={40} width={60} height={34} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M18 52 H78" stroke={COLORS.red} strokeWidth={2} strokeDasharray="4 3" />
      <Circle cx={30} cy={64} r={4} fill={COLORS.sky} />
      <Circle cx={112} cy={58} r={22} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Label x={112} y={65} text="¥" size={20} />
      <Rect x={94} y={86} width={36} height={14} rx={3} fill="#E9E6EE" stroke={INK} strokeWidth={1.4} opacity={0.5} />
    </G>
  ),
  全: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Circle cx={80} cy={62} r={52} fill="none" stroke={COLORS.red} strokeWidth={3} />
      {[
        [50, 40],
        [80, 30],
        [110, 40],
        [50, 76],
        [80, 70],
        [110, 76],
      ].map(([x, y]) => (
        <Person key={`${x}-${y}`} x={x} y={y - 6} scale={0.5} shirt={COLORS.jade} />
      ))}
    </G>
  ),
  全都: () => (
    <G>
      <Backdrop />
      <Clipboard x={56} y={18} rows={4} done={4} scale={1.2} />
      <Sparkle x={130} y={30} r={8} />
      <Sparkle x={34} y={90} r={6} />
    </G>
  ),
} satisfies Partial<Record<WordId, () => ReactNode>>;
