import type { ReactNode } from 'react';
import { Circle, G, Path, Rect } from 'react-native-svg';
import type { HSK4_U34_WORDS } from '../../content/vocab/hsk4-u34';
import { COLORS } from '../../theme';
import { LiArt, RinaArt, WangArt } from '../characters';
import { Hand, INK, Place } from '../sceneKit';
import { Arrow, Backdrop, Cloud, Drop, Label, Mark, Mood, MoodFace } from './hsk4-work-kit';

/** IdCard draws a plastic card with a photo square and text lines; tint colours the header strip. */
function IdCard(props: { x: number; y: number; w?: number; tint?: string; tilt?: number }) {
  const w = props.w ?? 80;
  const h = w * 0.62;
  return (
    <G transform={`rotate(${props.tilt ?? 0} ${props.x + w / 2} ${props.y + h / 2})`}>
      <Rect x={props.x} y={props.y} width={w} height={h} rx={6} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Rect x={props.x} y={props.y} width={w} height={h * 0.22} rx={6} fill={props.tint ?? COLORS.sky} />
      <Rect
        x={props.x + w * 0.08}
        y={props.y + h * 0.32}
        width={w * 0.26}
        height={h * 0.56}
        rx={3}
        fill={COLORS.skySoft}
        stroke={INK}
        strokeWidth={1.2}
      />
      <Circle cx={props.x + w * 0.21} cy={props.y + h * 0.52} r={w * 0.06} fill="#E9B48C" />
      <Path d={`M${props.x + w * 0.11} ${props.y + h * 0.86} q${w * 0.1} ${-h * 0.22} ${w * 0.2} 0`} fill="#1FA39A" />
      {[0, 1, 2].map((i) => (
        <Path
          key={i}
          d={`M${props.x + w * 0.42} ${props.y + h * (0.42 + i * 0.16)} h${w * (i === 2 ? 0.3 : 0.48)}`}
          stroke={COLORS.lineEdge}
          strokeWidth={3}
          strokeLinecap="round"
        />
      ))}
    </G>
  );
}

/** Passport draws a closed passport booklet. */
function Passport(props: { x: number; y: number; s?: number }) {
  const s = props.s ?? 1;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${s})`}>
      <Rect x={0} y={0} width={40} height={54} rx={4} fill="#7A2A20" stroke={INK} strokeWidth={1.8} />
      <Circle cx={20} cy={22} r={9} fill="none" stroke={COLORS.gold} strokeWidth={2} />
      <Path d="M10 40 h20 M13 46 h14" stroke={COLORS.gold} strokeWidth={2} strokeLinecap="round" />
    </G>
  );
}

/** IndonesiaFlag draws the red-and-white flag on a pole. */
function IndonesiaFlag(props: { x: number; y: number; s?: number }) {
  const s = props.s ?? 1;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${s})`}>
      <Path d="M0 0 V50" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <Rect x={1} y={1} width={30} height={10} fill={COLORS.red} stroke={INK} strokeWidth={1.2} />
      <Rect x={1} y={11} width={30} height={10} fill="#fff" stroke={INK} strokeWidth={1.2} />
    </G>
  );
}

/** Laptop draws an open laptop; broken adds a crack and a red screen. */
function Laptop(props: { x: number; y: number; broken?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect
        x={0}
        y={0}
        width={60}
        height={40}
        rx={4}
        fill={props.broken ? '#3B3946' : COLORS.sky}
        stroke={INK}
        strokeWidth={1.8}
      />
      {props.broken && <Path d="M18 4 l8 12 l-6 8 l10 14" stroke="#fff" strokeWidth={2} fill="none" />}
      <Path d="M-8 40 h76 l-6 8 h-64 Z" fill="#C9C4D0" stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
    </G>
  );
}

/** Wrench draws a spanner, rotated by angle. */
function Wrench(props: { x: number; y: number; angle?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.angle ?? 0})`}>
      <Rect x={-4} y={0} width={8} height={40} rx={4} fill="#B9B4C2" stroke={INK} strokeWidth={1.6} />
      <Path
        d="M-10 2 a12 12 0 1 1 20 0 l-5 -2 v-8 h-10 v8 Z"
        fill="#B9B4C2"
        stroke={INK}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
    </G>
  );
}

/** HSK4_U34_SCENES draws every word taught in HSK 4 unit 34 (visas and customer service). */
export const HSK4_U34_SCENES: Record<keyof typeof HSK4_U34_WORDS, () => ReactNode> = {
  签证: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={24} y={14} width={112} height={92} rx={6} fill="#FFFDF5" stroke={INK} strokeWidth={2} />
      <Path d="M80 14 V106" stroke={COLORS.lineEdge} strokeWidth={2} />
      <Rect x={30} y={22} width={44} height={50} rx={3} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.2} />
      <Circle cx={52} cy={42} r={8} fill="#E9B48C" />
      <Path d="M38 70 q14 -18 28 0" fill="#1FA39A" />
      <G transform="rotate(-14 108 58)">
        <Rect x={86} y={38} width={44} height={36} rx={6} fill="none" stroke={COLORS.red} strokeWidth={3} />
        <Label x={108} y={62} text="VISA" size={13} color={COLORS.red} />
      </G>
      <Path d="M34 84 h38 M34 94 h28 M88 88 h38" stroke={COLORS.lineEdge} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  使馆: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M24 44 L80 18 L136 44 Z" fill="#F3EEE6" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={28} y={44} width={104} height={8} fill="#F3EEE6" stroke={INK} strokeWidth={1.8} />
      {[0, 1, 2, 3].map((i) => (
        <Rect key={i} x={38 + i * 24} y={52} width={10} height={42} fill="#fff" stroke={INK} strokeWidth={1.6} />
      ))}
      <Rect x={22} y={94} width={116} height={12} fill="#E5DED3" stroke={INK} strokeWidth={1.8} />
      <IndonesiaFlag x={78} y={-2} s={0.5} />
      <Place x={128} y={70} size={34}>
        <RinaArt />
      </Place>
    </G>
  ),
  证件: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Passport x={22} y={30} s={1.2} />
      <IdCard x={66} y={24} w={76} tilt={8} />
      <IdCard x={60} y={66} w={70} tint={COLORS.jade} tilt={-6} />
    </G>
  ),
  由于: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Cloud x={34} y={36} dark />
      <Drop x={24} y={52} s={0.8} />
      <Drop x={38} y={58} s={0.8} />
      <Drop x={50} y={50} s={0.8} />
      <Arrow x1={64} y1={60} x2={88} y2={60} />
      {[0, 1, 2].map((i) => (
        <G key={i} transform={`translate(${96 + (i % 2) * 26} ${30 + i * 24})`}>
          <Rect
            x={0}
            y={0}
            width={30}
            height={14}
            rx={4}
            fill={[COLORS.red, COLORS.sky, COLORS.gold][i]}
            stroke={INK}
            strokeWidth={1.4}
          />
          <Circle cx={7} cy={15} r={3.5} fill={INK} />
          <Circle cx={23} cy={15} r={3.5} fill={INK} />
        </G>
      ))}
    </G>
  ),
  原因: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={4} y={40} size={72}>
        <LiArt />
      </Place>
      <Rect x={68} y={14} width={46} height={30} rx={14} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Label x={91} y={36} text="?" size={22} color={COLORS.red} />
      <Path
        d="M104 62 a18 18 0 1 1 30 14 q-6 6 -6 12 h-18 q0 -6 -6 -12 a18 18 0 0 1 0 -14 Z"
        fill={COLORS.gold}
        stroke={INK}
        strokeWidth={2}
      />
      <Rect x={110} y={88} width={18} height={8} rx={2} fill="#B9B4C2" stroke={INK} strokeWidth={1.4} />
      <Path d="M150 46 l6 -4 M150 66 h7 M140 34 l3 -6" stroke={COLORS.goldEdge} strokeWidth={2.4} strokeLinecap="round" />
    </G>
  ),
  身份证: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <IdCard x={24} y={22} w={112} />
    </G>
  ),
  证: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <IdCard x={30} y={26} w={100} tint={COLORS.jade} />
      <Path d="M68 18 l12 -10 l12 10 l-12 6 Z" fill={INK} />
      <Path d="M80 24 v6" stroke={INK} strokeWidth={2} />
    </G>
  ),
  国籍: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Circle cx={62} cy={62} r={44} fill="#9FD3F5" stroke={INK} strokeWidth={2} />
      <Path
        d="M30 40 q12 -10 24 -2 q6 12 -6 18 q-14 2 -18 -16 Z M64 70 q14 -6 26 2 q4 12 -10 16 q-14 -2 -16 -18 Z M44 82 q8 -2 10 6"
        fill={COLORS.jade}
        stroke={INK}
        strokeWidth={1.4}
      />
      <IndonesiaFlag x={112} y={34} s={1.1} />
    </G>
  ),
  因此: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Cloud x={34} y={40} dark />
      <Drop x={26} y={56} s={0.8} />
      <Drop x={42} y={60} s={0.8} />
      <Arrow x1={64} y1={62} x2={90} y2={62} color={COLORS.jade} />
      <Path d="M100 60 q24 -26 48 0 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      <Path d="M124 60 v30 q0 6 -6 6" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Mark x={140} y={98} ok r={10} />
    </G>
  ),
  修: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Laptop x={22} y={46} broken />
      <Wrench x={124} y={30} angle={30} />
      <Hand x={118} y={78} rotate={-30} />
    </G>
  ),
  修理: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={74} y={16} width={74} height={26} rx={5} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Path d="M80 34 h62" stroke={COLORS.lineEdge} strokeWidth={2} />
      <Path d="M88 46 q4 6 0 12 M110 46 q4 6 0 12 M132 46 q4 6 0 12" stroke={COLORS.sky} strokeWidth={2} fill="none" />
      <Place x={10} y={36} size={76}>
        <LiArt />
      </Place>
      <Wrench x={86} y={50} angle={-40} />
      <Rect x={98} y={88} width={44} height={22} rx={3} fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      <Path d="M112 88 v-6 h16 v6" stroke={INK} strokeWidth={1.8} fill="none" />
    </G>
  ),
  不便: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Rect x={14} y={16} width={52} height={92} rx={3} fill="#C9C4D0" stroke={INK} strokeWidth={2} />
      <Path d="M40 16 V108" stroke={INK} strokeWidth={1.6} />
      <Rect x={18} y={48} width={44} height={20} rx={3} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Mark x={40} y={58} ok={false} r={8} />
      <Path d="M76 108 h16 v-16 h16 v-16 h16 v-16 h16 v-16 h12" stroke={INK} strokeWidth={2.4} fill="none" />
      <Place x={96} y={30} size={40}>
        <RinaArt />
      </Place>
      <Rect x={116} y={56} width={18} height={14} fill="#D9A066" stroke={INK} strokeWidth={1.4} />
      <Rect x={118} y={44} width={16} height={12} fill="#D9A066" stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  解释: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={50} y={10} width={64} height={44} rx={4} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Path d="M58 40 l12 -10 l10 6 l14 -14" stroke={COLORS.sky} strokeWidth={3} fill="none" />
      <Arrow x1={96} y1={22} x2={104} y2={16} color={COLORS.sky} width={3} />
      <Place x={2} y={44} size={70}>
        <RinaArt />
      </Place>
      <Path d="M62 76 L74 46" stroke="#F7A23B" strokeWidth={7} strokeLinecap="round" />
      <Place x={96} y={54} size={62} flip>
        <WangArt />
      </Place>
    </G>
  ),
  保证: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={6} y={36} size={76}>
        <RinaArt />
      </Place>
      <Path d="M78 70 q6 -4 12 0 l10 -4 q8 0 8 8 l-10 10 q-8 4 -14 0 Z" fill="#E9B48C" stroke={INK} strokeWidth={1.6} />
      <Hand x={60} y={24} rotate={0} />
      <Mark x={128} y={50} ok r={20} />
    </G>
  ),
  加上: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Cloud x={26} y={44} s={0.8} dark />
      <Drop x={20} y={58} s={0.7} />
      <Drop x={32} y={60} s={0.7} />
      <Label x={58} y={56} text="+" size={30} color={COLORS.red} />
      <G transform="translate(70 40)">
        <Rect x={0} y={0} width={22} height={11} rx={3} fill={COLORS.red} stroke={INK} strokeWidth={1.2} />
        <Rect x={10} y={16} width={22} height={11} rx={3} fill={COLORS.gold} stroke={INK} strokeWidth={1.2} />
      </G>
      <Label x={114} y={56} text="=" size={30} color={INK} />
      <MoodFace x={140} y={48} r={14} mood={Mood.Worried} />
      <Circle cx={140} cy={92} r={14} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Path d="M140 92 V82 M140 92 h8" stroke={COLORS.red} strokeWidth={2.2} strokeLinecap="round" />
    </G>
  ),
};
