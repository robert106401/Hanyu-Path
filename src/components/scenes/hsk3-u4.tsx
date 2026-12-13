import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK3_U4_WORDS } from '../../content/vocab/hsk3-u4';
import { COLORS, FONT } from '../../theme';
import { FamilyArt, FamilyMember, LiArt, RinaArt, WangArt } from '../characters';
import { Clock, INK, Place, Sparkle } from '../sceneKit';

const GRASS = '#7CCB7A';
const TRACK = '#E8735A';

/** Backdrop fills the 160×120 picture frame with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.goldSoft} />;
}

/** Label writes short Latin text or digits, used for scores and distances. */
function Label(props: { x: number; y: number; text: string; size?: number; color?: string }) {
  return (
    <SvgText
      x={props.x}
      y={props.y}
      fontSize={props.size ?? 16}
      fontWeight="900"
      fontFamily={FONT.ui}
      fill={props.color ?? INK}
      textAnchor="middle"
    >
      {props.text}
    </SvgText>
  );
}

/** Runner is a small full-body figure mid-stride; the shirt colour tells the characters apart. */
function Runner(props: { x: number; y: number; shirt: string; scale?: number; jump?: boolean; arms?: 'run' | 'up' }) {
  const arms =
    props.arms === 'up' ? 'M-2 -6 L-12 -24 M2 -6 L12 -24' : 'M0 -6 L-12 2 M0 -6 L11 -14';
  const legs = props.jump ? 'M0 12 L-10 18 L-14 10 M0 12 L10 18 L14 10' : 'M0 12 L-10 28 M0 12 L8 20 L16 26';
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d={legs} stroke={INK} strokeWidth={4.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Path d={arms} stroke="#E2AA80" strokeWidth={4.4} fill="none" strokeLinecap="round" />
      <Rect x={-7} y={-10} width={14} height={24} rx={6} fill={props.shirt} stroke={INK} strokeWidth={1.8} />
      <Circle cx={0} cy={-19} r={8} fill="#E2AA80" stroke={INK} strokeWidth={1.8} />
      <Path d="M-8 -21 q8 -10 16 0" fill="#2B2730" />
    </G>
  );
}

/** Racket draws a tennis or badminton racket held at an angle. */
function Racket(props: { x: number; y: number; rotate?: number; small?: boolean; color?: string }) {
  const r = props.small ? 12 : 17;
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Rect x={-3} y={r - 2} width={6} height={props.small ? 30 : 26} rx={3} fill="#5B4636" stroke={INK} strokeWidth={1.4} />
      <Ellipse cx={0} cy={0} rx={r * 0.8} ry={r} fill="#fff" stroke={props.color ?? COLORS.red} strokeWidth={4} />
      {[-2, -1, 0, 1, 2].map((i) => (
        <Line key={`v${i}`} x1={i * r * 0.26} y1={-r + 3} x2={i * r * 0.26} y2={r - 3} stroke={COLORS.lineEdge} strokeWidth={1} />
      ))}
      {[-2, -1, 0, 1, 2].map((i) => (
        <Line key={`h${i}`} x1={-r * 0.7} y1={i * r * 0.3} x2={r * 0.7} y2={i * r * 0.3} stroke={COLORS.lineEdge} strokeWidth={1} />
      ))}
    </G>
  );
}

/** TennisBall draws a yellow-green ball with its seam. */
function TennisBall(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 9;
  return (
    <G>
      <Circle cx={props.x} cy={props.y} r={r} fill="#D7E84A" stroke={INK} strokeWidth={1.6} />
      <Path
        d={`M${props.x - r * 0.8} ${props.y - r * 0.5} q${r * 0.8} ${r * 0.6} 0 ${r} M${props.x + r * 0.8} ${props.y - r * 0.5} q${-r * 0.8} ${r * 0.6} 0 ${r}`}
        stroke="#fff"
        strokeWidth={1.6}
        fill="none"
      />
    </G>
  );
}

/** Shuttlecock draws a badminton shuttle, cork down. */
function Shuttlecock(props: { x: number; y: number; rotate?: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0}) scale(${props.scale ?? 1})`}>
      <Path d="M-6 0 L-14 -26 L14 -26 L6 0 Z" fill="#fff" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Path d="M-3 0 L-6 -26 M3 0 L6 -26 M-10 -14 h20" stroke={COLORS.lineEdge} strokeWidth={1.2} />
      <Path d="M-7 0 h14 a7 7 0 0 1 -14 0 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** Medal draws a gold medal on a ribbon; place sets the number on it. */
function Medal(props: { x: number; y: number; place?: string; r?: number }) {
  const r = props.r ?? 12;
  return (
    <G>
      <Path
        d={`M${props.x - 10} ${props.y - r - 18} L${props.x - 3} ${props.y - r + 2} M${props.x + 10} ${props.y - r - 18} L${props.x + 3} ${props.y - r + 2}`}
        stroke={COLORS.red}
        strokeWidth={5}
        strokeLinecap="round"
      />
      <Circle cx={props.x} cy={props.y} r={r} fill={COLORS.gold} stroke={COLORS.goldEdge} strokeWidth={2.4} />
      <Label x={props.x} y={props.y + r * 0.42} text={props.place ?? '1'} size={r * 1.2} color={COLORS.goldEdge} />
    </G>
  );
}

/** Podium draws the three-step winners' stand. */
function Podium(props: { y: number }) {
  const y = props.y;
  return (
    <G>
      <Rect x={22} y={y + 14} width={38} height={36 - 14} fill="#C9D2DE" stroke={INK} strokeWidth={1.8} />
      <Rect x={60} y={y} width={40} height={36} fill={COLORS.gold} stroke={INK} strokeWidth={1.8} />
      <Rect x={100} y={y + 22} width={38} height={14} fill="#E3A46B" stroke={INK} strokeWidth={1.8} />
      <Label x={41} y={y + 30} text="2" size={13} />
      <Label x={80} y={y + 24} text="1" size={16} />
      <Label x={119} y={y + 33} text="3" size={11} />
    </G>
  );
}

/** Track draws running lanes across the bottom of a picture. */
function Track(props: { y: number }) {
  return (
    <G>
      <Rect x={0} y={props.y} width={160} height={120 - props.y} fill={TRACK} />
      {[1, 2].map((i) => (
        <Line key={i} x1={0} y1={props.y + i * ((120 - props.y) / 3)} x2={160} y2={props.y + i * ((120 - props.y) / 3)} stroke="#fff" strokeWidth={1.6} />
      ))}
    </G>
  );
}

/** Bunting hangs a string of little flags across the top. */
function Bunting() {
  const colors = [COLORS.red, COLORS.gold, COLORS.sky, COLORS.jade];
  return (
    <G>
      <Path d="M0 10 Q80 30 160 10" stroke={INK} strokeWidth={1.4} fill="none" />
      {Array.from({ length: 9 }, (_, i) => {
        const x = 8 + i * 18;
        const y = 10 + 20 * (1 - ((x - 80) / 80) ** 2) * 0.5;
        return <Path key={i} d={`M${x - 6} ${y} L${x + 6} ${y} L${x} ${y + 12} Z`} fill={colors[i % 4]} stroke={INK} strokeWidth={1} />;
      })}
    </G>
  );
}

/** Clipboard draws a sign-up sheet with numbered lines; mark highlights one row. */
function Clipboard(props: { x: number; y: number; rows?: number; mark?: number; checks?: boolean }) {
  const rows = props.rows ?? 4;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={58} height={20 + rows * 18} rx={6} fill="#C9915A" stroke={INK} strokeWidth={1.8} />
      <Rect x={5} y={10} width={48} height={6 + rows * 18} rx={2} fill="#fff" stroke={INK} strokeWidth={1.2} />
      <Rect x={18} y={-4} width={22} height={10} rx={3} fill={COLORS.lineEdge} stroke={INK} strokeWidth={1.4} />
      {Array.from({ length: rows }, (_, i) => (
        <G key={i}>
          {props.mark === i && <Rect x={7} y={14 + i * 18} width={44} height={15} rx={3} fill={COLORS.goldSoft} />}
          <Label x={14} y={26 + i * 18} text={String(i + 1)} size={10} />
          <Line x1={21} y1={22 + i * 18} x2={props.checks ? 38 : 46} y2={22 + i * 18} stroke={COLORS.muted} strokeWidth={2.4} strokeLinecap="round" />
          {props.checks && (
            <Path d={`M41 ${21 + i * 18} l3 3 l5 -6`} stroke={COLORS.jade} strokeWidth={2.2} fill="none" strokeLinecap="round" />
          )}
        </G>
      ))}
    </G>
  );
}

/** Court draws a tennis court from above with its net across the middle. */
function Court(props: { x: number; y: number; w: number; h: number }) {
  const { x, y, w, h } = props;
  return (
    <G>
      <Rect x={x} y={y} width={w} height={h} rx={4} fill="#3F9E6B" stroke={INK} strokeWidth={1.8} />
      <Rect x={x + 6} y={y + 6} width={w - 12} height={h - 12} fill="none" stroke="#fff" strokeWidth={1.8} />
      <Line x1={x + w / 2} y1={y + 2} x2={x + w / 2} y2={y + h - 2} stroke="#fff" strokeWidth={3.4} />
      <Line x1={x + w * 0.25} y1={y + h / 2} x2={x + w * 0.75} y2={y + h / 2} stroke="#fff" strokeWidth={1.6} />
      <Line x1={x + w * 0.25} y1={y + 6} x2={x + w * 0.25} y2={y + h - 6} stroke="#fff" strokeWidth={1.6} />
      <Line x1={x + w * 0.75} y1={y + 6} x2={x + w * 0.75} y2={y + h - 6} stroke="#fff" strokeWidth={1.6} />
    </G>
  );
}

/** Scoreboard shows two scores side by side. */
function Scoreboard(props: { x: number; y: number; left: string; right: string; flash?: 'left' | 'right' }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={56} height={28} rx={6} fill={INK} />
      <Rect x={4} y={4} width={22} height={20} rx={3} fill={props.flash === 'left' ? COLORS.flame : '#45434F'} />
      <Rect x={30} y={4} width={22} height={20} rx={3} fill={props.flash === 'right' ? COLORS.flame : '#45434F'} />
      <Label x={15} y={20} text={props.left} size={14} color="#fff" />
      <Label x={41} y={20} text={props.right} size={14} color="#fff" />
    </G>
  );
}

/** Motion adds short speed lines behind something moving right. */
function Motion(props: { x: number; y: number }) {
  return (
    <Path
      d={`M${props.x} ${props.y} h-14 M${props.x - 4} ${props.y + 8} h-16 M${props.x} ${props.y + 16} h-12`}
      stroke={INK}
      strokeWidth={2.2}
      strokeLinecap="round"
    />
  );
}

/** HSK3_U4_SCENES draws every word taught in HSK 3 unit 4 (sports day). */
export const HSK3_U4_SCENES: Record<keyof typeof HSK3_U4_WORDS, () => ReactNode> = {
  运动会: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Bunting />
      <Rect x={0} y={70} width={160} height={50} rx={0} fill={GRASS} />
      <Track y={86} />
      <Runner x={50} y={70} shirt="#1FA39A" />
      <Runner x={86} y={72} shirt={COLORS.sky} />
      <Runner x={122} y={74} shirt={COLORS.gold} />
      <Motion x={34} y={58} />
    </G>
  ),
  体育: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Circle cx={44} cy={70} r={24} fill={COLORS.flame} stroke={INK} strokeWidth={2} />
      <Path d="M20 70 h48 M44 46 v48 M28 52 q12 18 0 36 M60 52 q-12 18 0 36" stroke={INK} strokeWidth={1.6} fill="none" />
      <Racket x={102} y={50} rotate={20} />
      <TennisBall x={130} y={92} />
      <Circle cx={92} cy={96} r={13} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Path d="M86 90 l6 4 l6 -4 l-2 8 h-8 Z" fill={INK} />
    </G>
  ),
  参加: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Clipboard x={92} y={20} rows={4} mark={3} checks />
      <Place x={4} y={30} size={88}>
        <RinaArt />
      </Place>
      <Path d="M76 66 L84 30" stroke="#E2AA80" strokeWidth={8} strokeLinecap="round" />
      <Circle cx={84} cy={28} r={6} fill="#E2AA80" stroke={INK} strokeWidth={1.6} />
      <Circle cx={30} cy={22} r={11} fill={COLORS.jade} />
      <Path d="M30 15 v14 M23 22 h14" stroke="#fff" strokeWidth={3.4} strokeLinecap="round" />
    </G>
  ),
  比赛: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={0} y={84} width={160} height={36} fill="#3F9E6B" />
      <Rect x={78} y={56} width={4} height={40} fill={INK} />
      <Path d="M80 60 h0" />
      {[0, 1, 2, 3].map((i) => (
        <Line key={i} x1={66} y1={62 + i * 8} x2={94} y2={62 + i * 8} stroke="#fff" strokeWidth={1.2} />
      ))}
      <Rect x={64} y={58} width={32} height={30} fill="none" stroke={INK} strokeWidth={1.4} />
      <Runner x={34} y={72} shirt={COLORS.sky} arms="up" />
      <Runner x={126} y={72} shirt={COLORS.red} arms="up" />
      <Racket x={22} y={44} rotate={-30} small />
      <Racket x={138} y={44} rotate={30} small color={COLORS.sky} />
      <TennisBall x={98} y={36} r={6} />
      <Scoreboard x={52} y={6} left="2" right="1" />
    </G>
  ),
  校长: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Path d="M100 48 L130 30 L160 48 V100 H100 Z" fill="#fff" stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <Rect x={122} y={74} width={16} height={26} fill={COLORS.sky} stroke={INK} strokeWidth={1.4} />
      <Path d="M130 30 V12 l14 5 l-14 5" fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Place x={16} y={18} size={80}>
        <WangArt />
      </Place>
      <Path d="M18 120 V86 H96 V120 Z" fill="#9C6B3F" stroke={INK} strokeWidth={1.8} />
      <Circle cx={57} cy={100} r={8} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
      <Path d="M74 86 L82 64" stroke={INK} strokeWidth={2.4} />
      <Ellipse cx={83} cy={61} rx={5} ry={6} fill={INK} />
    </G>
  ),
  名单: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={34} y={10} width={92} height={102} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={34} y={10} width={92} height={18} rx={6} fill={COLORS.red} />
      {[0, 1, 2, 3].map((i) => (
        <G key={i}>
          <Circle cx={52} cy={42 + i * 20} r={7} fill={['#1FA39A', COLORS.sky, COLORS.gold, COLORS.flame][i]} stroke={INK} strokeWidth={1.4} />
          <Line x1={66} y1={42 + i * 20} x2={112} y2={42 + i * 20} stroke={COLORS.muted} strokeWidth={3} strokeLinecap="round" />
        </G>
      ))}
    </G>
  ),
  球场: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Court x={12} y={16} w={136} h={88} />
      <TennisBall x={44} y={40} r={5} />
    </G>
  ),
  网球: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Racket x={66} y={50} rotate={-25} />
      <TennisBall x={114} y={74} r={14} />
      <Sparkle x={128} y={34} r={7} />
    </G>
  ),
  羽毛球: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Racket x={56} y={52} rotate={-20} small color={COLORS.sky} />
      <Shuttlecock x={112} y={84} rotate={20} scale={1.3} />
      <Path d="M86 40 q14 -14 30 -4" stroke={INK} strokeWidth={2} fill="none" strokeDasharray="4 4" />
    </G>
  ),
  体育馆: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M14 100 V62 Q80 8 146 62 V100 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M14 62 Q80 30 146 62" stroke={COLORS.sky} strokeWidth={6} fill="none" />
      <Rect x={64} y={70} width={32} height={30} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      <Line x1={80} y1={70} x2={80} y2={100} stroke={INK} strokeWidth={1.4} />
      <Circle cx={36} cy={80} r={8} fill={COLORS.flame} stroke={INK} strokeWidth={1.4} />
      <Shuttlecock x={124} y={88} scale={0.7} />
      <Rect x={0} y={100} width={160} height={20} rx={0} fill={COLORS.lineEdge} />
    </G>
  ),
  练: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={124} y={10} width={24} height={100} fill="#D9A27A" stroke={INK} strokeWidth={1.8} />
      <Place x={6} y={36} size={76}>
        <LiArt />
      </Place>
      <Racket x={82} y={64} rotate={40} small />
      {[0, 1, 2].map((i) => (
        <Circle key={i} cx={100 + i * 8} cy={58 - i * 3} r={4} fill="#D7E84A" stroke={INK} strokeWidth={1} opacity={0.4 + i * 0.3} />
      ))}
      <Path d="M70 20 a14 14 0 1 1 -2 18" stroke={COLORS.jade} strokeWidth={3.4} fill="none" strokeLinecap="round" />
      <Path d="M62 34 l6 5 l3 -8" stroke={COLORS.jade} strokeWidth={3.4} fill="none" strokeLinecap="round" />
    </G>
  ),
  锻炼: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={34} y={26} size={92}>
        <FamilyArt member={FamilyMember.Dad} />
      </Place>
      <Rect x={16} y={18} width={128} height={6} rx={3} fill={INK} />
      <Rect x={10} y={8} width={12} height={26} rx={3} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Rect x={138} y={8} width={12} height={26} rx={3} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Path d="M48 82 L36 24 M112 82 L124 24" stroke="#E2AA80" strokeWidth={8} strokeLinecap="round" />
      <Path d="M126 52 q4 6 0 9 q-4 -3 0 -9 Z" fill={COLORS.sky} />
    </G>
  ),
  为了: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Runner x={34} y={84} shirt={COLORS.sky} />
      <Motion x={20} y={70} />
      <Path d="M56 88 H112" stroke={COLORS.jade} strokeWidth={5} strokeLinecap="round" strokeDasharray="2 9" />
      <Path d="M108 80 l10 8 l-10 8" stroke={COLORS.jade} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx={128} cy={44} r={26} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Circle cx={102} cy={72} r={4} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Path d="M116 30 h24 v8 q0 14 -12 16 q-12 -2 -12 -16 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Rect x={124} y={54} width={8} height={6} fill={COLORS.goldEdge} />
      <Rect x={118} y={60} width={20} height={5} rx={2} fill={COLORS.goldEdge} stroke={INK} strokeWidth={1.2} />
    </G>
  ),
  坚持: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <G key={i}>
          <Rect x={8 + i * 21} y={12} width={18} height={20} rx={4} fill="#fff" stroke={INK} strokeWidth={1.4} />
          <Path d={`M${12 + i * 21} 22 l4 4 l7 -8`} stroke={COLORS.jade} strokeWidth={2.4} fill="none" strokeLinecap="round" />
        </G>
      ))}
      <Track y={88} />
      <Runner x={80} y={72} shirt={COLORS.sky} />
      <Motion x={64} y={58} />
      <Path d="M96 46 q4 6 0 9 q-4 -3 0 -9 Z" fill={COLORS.sky} />
    </G>
  ),
  可是: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Rect x={6} y={10} width={64} height={100} rx={10} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Rect x={90} y={10} width={64} height={100} rx={10} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Place x={8} y={30} size={60}>
        <LiArt />
      </Place>
      <Path d="M56 36 q4 6 0 9 q-4 -3 0 -9 Z M20 40 q4 6 0 9 q-4 -3 0 -9 Z" fill={COLORS.sky} />
      <Path d="M24 22 q14 -8 28 0" stroke={COLORS.muted} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Runner x={118} y={76} shirt={COLORS.sky} arms="up" />
      <Racket x={132} y={40} rotate={20} small />
      <Path d="M68 60 h20" stroke={COLORS.red} strokeWidth={4} strokeLinecap="round" />
      <Path d="M82 52 l8 8 l-8 8" stroke={COLORS.red} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  可: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M18 30 a12 12 0 0 1 10 -16 a16 16 0 0 1 28 -2 a12 12 0 0 1 14 18 Z" fill="#B9C2CF" stroke={INK} strokeWidth={1.6} />
      {[24, 36, 48, 60].map((x, i) => (
        <Path key={x} d={`M${x} ${38 + (i % 2) * 8} l-4 12`} stroke={COLORS.sky} strokeWidth={3} strokeLinecap="round" />
      ))}
      <Path d="M76 64 h14" stroke={COLORS.red} strokeWidth={4} strokeLinecap="round" />
      <Path d="M86 57 l7 7 l-7 7" stroke={COLORS.red} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Runner x={124} y={76} shirt={COLORS.sky} arms="up" />
      <Racket x={138} y={40} rotate={20} small />
      <Rect x={0} y={104} width={160} height={16} fill="#3F9E6B" />
    </G>
  ),
  运动员: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={30} y={16} size={100}>
        <LiArt />
      </Place>
      <Rect x={62} y={92} width={36} height={22} rx={4} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Label x={80} y={109} text="8" size={16} color={COLORS.sky} />
      <Medal x={122} y={82} r={11} />
      <Racket x={26} y={60} rotate={-20} small />
    </G>
  ),
  结束: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={26} y={18} width={6} height={94} fill={INK} />
      <G>
        {Array.from({ length: 12 }, (_, i) => (
          <Rect
            key={i}
            x={32 + (i % 4) * 12}
            y={18 + Math.floor(i / 4) * 12}
            width={12}
            height={12}
            fill={(i + Math.floor(i / 4)) % 2 === 0 ? INK : '#fff'}
          />
        ))}
        <Rect x={32} y={18} width={48} height={36} fill="none" stroke={INK} strokeWidth={1.6} />
      </G>
      <Scoreboard x={92} y={20} left="3" right="2" />
      <Clock hour={5} minute={0} part="none" cx={120} cy={86} r={22} />
    </G>
  ),
  跳: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={0} y={100} width={160} height={20} fill={GRASS} />
      <Path d="M30 100 V64 M130 100 V64" stroke={INK} strokeWidth={3} />
      <Line x1={30} y1={66} x2={130} y2={66} stroke={COLORS.red} strokeWidth={3} />
      <Runner x={80} y={34} shirt={COLORS.gold} jump arms="up" />
      <Path d="M62 76 q18 -14 36 0" stroke={INK} strokeWidth={2} fill="none" strokeDasharray="3 4" />
    </G>
  ),
  米: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Track y={60} />
      <Path d="M12 60 V112 M148 60 V112" stroke="#fff" strokeWidth={4} />
      <Path d="M18 40 H142" stroke={INK} strokeWidth={2.4} />
      <Path d="M24 33 l-8 7 l8 7 M136 33 l8 7 l-8 7" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Rect x={50} y={22} width={60} height={30} rx={8} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Label x={80} y={44} text="100 m" size={17} />
    </G>
  ),
  加: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      {[0, 1].map((i) => (
        <TennisBall key={i} x={24 + i * 22} y={60} r={9} />
      ))}
      <Path d="M76 60 h20 M86 50 v20" stroke={COLORS.red} strokeWidth={6} strokeLinecap="round" />
      {[0, 1, 2].map((i) => (
        <TennisBall key={i} x={110 + i * 20} y={60} r={9} />
      ))}
      <Label x={36} y={98} text="2" size={20} />
      <Label x={130} y={98} text="3" size={20} />
    </G>
  ),
  得分: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Court x={10} y={56} w={140} h={56} />
      <Scoreboard x={52} y={8} left="5" right="3" flash="left" />
      <Label x={130} y={30} text="+1" size={20} color={COLORS.jade} />
      <TennisBall x={118} y={70} r={7} />
      <Path d="M44 90 Q80 50 112 68" stroke={INK} strokeWidth={2} fill="none" strokeDasharray="3 4" />
    </G>
  ),
  终于: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Clock hour={11} minute={50} part="none" cx={34} cy={40} r={22} />
      <Path d="M18 80 q16 -8 32 0 M22 92 q12 -6 24 0" stroke={COLORS.muted} strokeWidth={2.4} fill="none" strokeLinecap="round" strokeDasharray="2 5" />
      <Place x={64} y={24} size={90}>
        <LiArt />
      </Place>
      <Path d="M76 76 L64 40 M142 76 L150 40" stroke="#E2AA80" strokeWidth={7} strokeLinecap="round" />
      <Sparkle x={70} y={20} r={8} />
      <Sparkle x={146} y={22} r={7} color={COLORS.flame} />
      <TennisBall x={150} y={34} r={7} />
    </G>
  ),
  最后: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M14 66 H140" stroke={COLORS.lineEdge} strokeWidth={5} strokeLinecap="round" />
      {[0, 1, 2].map((i) => (
        <Circle key={i} cx={22 + i * 32} cy={66} r={11} fill={COLORS.locked} stroke={INK} strokeWidth={1.6} />
      ))}
      <Circle cx={124} cy={66} r={17} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Sparkle x={124} y={66} r={9} color="#fff" />
      <Path d="M124 40 V14" stroke={INK} strokeWidth={2.4} />
      {Array.from({ length: 6 }, (_, i) => (
        <Rect key={i} x={124 + (i % 3) * 8} y={14 + Math.floor(i / 3) * 8} width={8} height={8} fill={(i + Math.floor(i / 3)) % 2 ? '#fff' : INK} />
      ))}
      <Path d="M124 92 v14 M118 100 l6 6 l6 -6" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  得_get: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Podium y={80} />
      <Place x={50} y={8} size={60}>
        <RinaArt />
      </Place>
      <Medal x={80} y={64} r={9} />
      <Sparkle x={40} y={30} r={8} />
      <Sparkle x={124} y={26} r={8} color={COLORS.flame} />
    </G>
  ),
  得到: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={58} y={30} width={44} height={36} rx={4} fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      <Path d="M80 30 V66 M58 46 H102" stroke={COLORS.gold} strokeWidth={5} />
      <Path d="M80 30 q-14 -14 -16 0 M80 30 q14 -14 16 0" stroke={COLORS.gold} strokeWidth={4} fill="none" />
      <Path d="M30 96 Q50 70 66 74 L94 74 Q110 70 130 96" fill="#E2AA80" stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <Path d="M70 74 v-6 M90 74 v-6" stroke={INK} strokeWidth={1.6} />
      <Path d="M80 86 v22 M72 100 l8 8 l8 -8" stroke={COLORS.jade} strokeWidth={3.4} fill="none" strokeLinecap="round" />
    </G>
  ),
  不但: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={6} y={10} width={66} height={100} rx={10} fill="#fff" stroke={COLORS.gold} strokeWidth={4} />
      <Runner x={40} y={62} shirt="#1FA39A" />
      <Motion x={26} y={50} />
      <Label x={39} y={102} text="1" size={18} color={COLORS.goldEdge} />
      <Rect x={88} y={10} width={66} height={100} rx={10} fill="#fff" stroke={COLORS.lineEdge} strokeWidth={2} opacity={0.6} />
      <Runner x={121} y={52} shirt="#1FA39A" jump arms="up" />
      <Label x={80} y={66} text="+" size={22} color={COLORS.muted} />
    </G>
  ),
  而且: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={6} y={10} width={66} height={100} rx={10} fill="#fff" stroke={COLORS.lineEdge} strokeWidth={2} opacity={0.6} />
      <Runner x={40} y={62} shirt="#1FA39A" />
      <Rect x={88} y={10} width={66} height={100} rx={10} fill="#fff" stroke={COLORS.gold} strokeWidth={4} />
      <Runner x={121} y={52} shirt="#1FA39A" jump arms="up" />
      <Label x={121} y={102} text="2" size={18} color={COLORS.goldEdge} />
      <Label x={80} y={66} text="+" size={22} color={COLORS.red} />
    </G>
  ),
  极: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Path d="M28 96 A52 52 0 0 1 132 96" stroke={COLORS.lineEdge} strokeWidth={14} fill="none" strokeLinecap="round" />
      <Path d="M28 96 A52 52 0 0 1 132 96" stroke={COLORS.red} strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray="163 200" />
      <Path d="M80 96 L126 82" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Circle cx={80} cy={96} r={7} fill={INK} />
      <Sparkle x={138} y={56} r={9} />
      <Sparkle x={124} y={30} r={7} color={COLORS.flame} />
      <Sparkle x={148} y={84} r={6} />
    </G>
  ),
};
