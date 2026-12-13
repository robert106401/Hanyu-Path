import type { ReactNode } from 'react';
import { Circle, G, Path, Rect } from 'react-native-svg';
import type { HSK4_U17_WORDS } from '../../content/vocab/hsk4-u17';
import { COLORS } from '../../theme';
import { Arrow, Backdrop, Calendar, Hair, HouseFront, Label, Mood, Moon, PaperLantern, Person, ThoughtBubble } from '../familyKit';
import { Hand, INK, Sparkle } from '../sceneKit';

const NIGHT = '#2E3A66';

/** Mooncake draws a round mooncake with a fluted edge and a stamped pattern. */
function Mooncake(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 24;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      {Array.from({ length: 12 }, (_, i) => (
        <Circle key={i} cx={Math.cos((i * Math.PI) / 6) * r} cy={Math.sin((i * Math.PI) / 6) * r} r={r * 0.22} fill="#D99A4E" stroke={INK} strokeWidth={1.2} />
      ))}
      <Circle r={r} fill="#E2AA5E" stroke={INK} strokeWidth={1.8} />
      <Circle r={r * 0.62} fill="none" stroke="#B87A34" strokeWidth={2} />
      <Path d={`M${-r * 0.3} 0 h${r * 0.6} M0 ${-r * 0.3} v${r * 0.6}`} stroke="#B87A34" strokeWidth={2.4} strokeLinecap="round" />
    </G>
  );
}

/** Envelope draws a red gift envelope with a gold coin mark. */
function Envelope(props: { x: number; y: number; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Rect x={-20} y={-30} width={40} height={60} rx={5} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Path d="M-20 -18 Q0 -4 20 -18" stroke={COLORS.redEdge} strokeWidth={2} fill="none" />
      <Circle cx={0} cy={6} r={9} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
      <Rect x={-3} y={3} width={6} height={6} fill={COLORS.red} />
    </G>
  );
}

/** Door draws a wooden door in a frame. */
function Door(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={56} height={96} fill="#B5773C" stroke={INK} strokeWidth={2.2} />
      <Rect x={8} y={10} width={40} height={34} rx={3} fill="none" stroke="#8C5627" strokeWidth={2} />
      <Rect x={8} y={52} width={40} height={34} rx={3} fill="none" stroke="#8C5627" strokeWidth={2} />
      <Circle cx={46} cy={50} r={3} fill={COLORS.gold} stroke={INK} strokeWidth={1.2} />
    </G>
  );
}

/** Fist draws a closed hand seen from the side, knocking. */
function Fist(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={-11} width={22} height={22} rx={8} fill="#EDBE98" stroke={INK} strokeWidth={1.8} />
      <Path d="M0 -4 h8 M0 3 h8" stroke={INK} strokeWidth={1.2} />
      <Rect x={20} y={-7} width={22} height={14} rx={4} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** HSK4_U17_SCENES draws every word taught in HSK 4 unit 17 (Mid-Autumn & festivals). */
export const HSK4_U17_SCENES: Record<keyof typeof HSK4_U17_WORDS, () => ReactNode> = {
  月饼: () => (
    <G>
      <Backdrop color={NIGHT} />
      <Moon x={124} y={30} r={16} glow />
      <Rect x={30} y={86} width={100} height={10} rx={5} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Mooncake x={80} y={66} r={24} />
    </G>
  ),
  庆祝: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <PaperLantern x={22} y={0} scale={0.8} />
      <PaperLantern x={138} y={0} scale={0.8} />
      <Person x={58} y={114} h={78} shirt={COLORS.flame} hair={Hair.Hijab} hairColor="#1FA39A" mood={Mood.Laugh} />
      <Person x={102} y={114} h={82} shirt={COLORS.sky} mood={Mood.Laugh} />
      <Path d="M46 72 l-12 -20 M70 72 l10 -20 M90 72 l-10 -20 M114 72 l12 -20" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Sparkle x={80} y={22} r={8} />
      <Sparkle x={52} y={30} r={5} color={COLORS.jade} />
      <Sparkle x={108} y={28} r={5} color={COLORS.sky} />
    </G>
  ),
  亮: () => (
    <G>
      <Backdrop color={NIGHT} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6;
        return <Path key={i} d={`M${80 + Math.cos(a) * 36} ${60 + Math.sin(a) * 36} L${80 + Math.cos(a) * 52} ${60 + Math.sin(a) * 52}`} stroke={COLORS.gold} strokeWidth={4} strokeLinecap="round" />;
      })}
      <Moon x={80} y={60} r={28} glow />
    </G>
  ),
  挂: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M10 18 H150" stroke="#8B5A2B" strokeWidth={6} strokeLinecap="round" />
      <PaperLantern x={50} y={18} />
      <PaperLantern x={110} y={18} scale={1} />
      <Arrow x1={110} y1={100} x2={110} y2={78} />
      <Hand x={84} y={96} rotate={-10} />
    </G>
  ),
  猜: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person x={46} y={116} h={86} shirt={COLORS.jade} />
      <Rect x={92} y={64} width={44} height={40} rx={4} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Rect x={110} y={64} width={8} height={40} fill={COLORS.gold} />
      <ThoughtBubble x={58} y={8} w={60} h={34}>
        <Label x={76} y={32} text="?" size={22} color={COLORS.sky} />
        <Label x={100} y={32} text="?" size={22} color={COLORS.red} />
      </ThoughtBubble>
    </G>
  ),
  敲: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Door x={30} y={14} />
      <Fist x={90} y={60} />
      <Path d="M100 40 q-8 -6 -14 0 M108 34 q-14 -12 -26 0" stroke={COLORS.flame} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path d="M100 80 q-8 6 -14 0 M108 86 q-14 12 -26 0" stroke={COLORS.flame} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  亲戚: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Person x={22} y={114} h={70} shirt="#8B5A2B" hair={Hair.Bald} hairColor="#CCC5BA" />
      <Person x={46} y={114} h={72} shirt="#C2477A" hair={Hair.Bun} hairColor="#CCC5BA" />
      <Person x={72} y={114} h={84} shirt={COLORS.sky} />
      <Person x={98} y={114} h={82} shirt={COLORS.flame} hair={Hair.Long} hairColor="#3A2A22" />
      <Person x={120} y={114} h={56} shirt={COLORS.gold} hair={Hair.Pigtails} />
      <Person x={142} y={114} h={52} shirt={COLORS.jade} />
      <PaperLantern x={80} y={0} scale={0.6} />
    </G>
  ),
  老家: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M0 96 H160 V106 a14 14 0 0 1 -14 14 H14 a14 14 0 0 1 -14 -14 Z" fill="#CDE7B0" />
      <HouseFront x={14} y={36} old scale={0.95} />
      <Person x={110} y={110} h={64} shirt="#8B5A2B" hair={Hair.Bald} hairColor="#CCC5BA" />
      <Person x={134} y={110} h={62} shirt="#C2477A" hair={Hair.Bun} hairColor="#CCC5BA" />
      <Path d="M138 20 c-8 -10 -22 2 -10 12 c4 4 10 6 10 6 c0 0 6 -2 10 -6 c12 -10 -2 -22 -10 -12 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  孙子: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Person x={56} y={114} h={92} shirt="#8B5A2B" hair={Hair.Bald} hairColor="#CCC5BA" />
      <Person x={108} y={114} h={54} shirt={COLORS.sky} />
      <Arrow x1={70} y1={26} x2={104} y2={50} color={COLORS.flame} />
    </G>
  ),
  孙女: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Person x={56} y={114} h={90} shirt="#C2477A" hair={Hair.Bun} hairColor="#CCC5BA" />
      <Person x={108} y={114} h={54} shirt={COLORS.gold} hair={Hair.Pigtails} hairColor="#3A2A22" />
      <Arrow x1={70} y1={26} x2={104} y2={50} color={COLORS.flame} />
    </G>
  ),
  兄弟: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Person x={40} y={114} h={94} shirt={COLORS.sky} />
      <Person x={80} y={114} h={84} shirt={COLORS.sky} />
      <Person x={120} y={114} h={72} shirt={COLORS.sky} />
      <Path d="M54 74 h14 M94 76 h14" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  家乡: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Path d="M8 70 q30 -20 60 -6 q30 12 84 -8 v54 h-144 Z" fill="#9BD3A6" />
      <HouseFront x={44} y={30} scale={0.8} />
      <Path d="M118 26 c0 -12 18 -12 18 0 c0 10 -9 22 -9 22 c0 0 -9 -12 -9 -22 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Circle cx={127} cy={26} r={4} fill="#fff" />
      <Path d="M20 96 v-26 M20 70 q-10 -4 -12 4 M20 70 q10 -4 12 4 M20 70 q-6 -10 -12 -8 M20 70 q6 -10 12 -8" stroke="#2B7A3F" strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  民族: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person x={22} y={114} h={84} shirt={COLORS.red} hair={Hair.Hijab} hairColor={COLORS.jade} skin="#C98B62" />
      <Person x={50} y={114} h={86} shirt="#7A4FA3" hair={Hair.Short} skin="#E2AA80" />
      <Person x={80} y={114} h={84} shirt={COLORS.gold} hair={Hair.Long} skin="#F3CFAE" />
      <Person x={108} y={114} h={88} shirt={COLORS.sky} hair={Hair.Short} skin="#A86E4A" />
      <Person x={136} y={114} h={84} shirt={COLORS.jade} hair={Hair.Bun} skin="#EDBE98" />
      <Path d="M44 22 l12 -8 l12 8 M100 16 h18 l-9 -8 Z" stroke={INK} strokeWidth={1.6} fill={COLORS.flame} />
    </G>
  ),
  节假日: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Calendar x={18} y={22} marked={[0, 6, 7, 13, 14, 20, 21, 27, 16, 17, 18]} />
      <Path d="M122 104 V30" stroke={INK} strokeWidth={3} />
      <Rect x={122} y={30} width={30} height={10} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Rect x={122} y={40} width={30} height={10} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <PaperLantern x={136} y={60} scale={0.7} />
    </G>
  ),
  假日: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Circle cx={128} cy={28} r={14} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Path d="M0 84 H160 V106 a14 14 0 0 1 -14 14 H14 a14 14 0 0 1 -14 -14 Z" fill="#F5DFA8" />
      <Path d="M40 84 l20 -26 h40 l-10 26 Z" fill={COLORS.flame} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <Path d="M58 84 l4 14 M92 84 l4 14" stroke={INK} strokeWidth={2.4} />
      <Path d="M30 90 V30 M30 30 q-22 4 -24 16 h48 q-2 -12 -24 -16 Z" stroke={INK} strokeWidth={2} fill={COLORS.red} />
    </G>
  ),
  红包: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Envelope x={64} y={62} rotate={-10} />
      <Envelope x={100} y={60} rotate={8} />
      <Sparkle x={30} y={30} r={7} />
      <Sparkle x={132} y={24} r={6} />
    </G>
  ),
  年底: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Calendar x={26} y={14} marked={[34]} cols={7} rows={5} />
      <Label x={58} y={28} text="12" size={12} color="#fff" />
      <Circle cx={113} cy={81} r={9} fill="none" stroke={COLORS.gold} strokeWidth={3} />
      <Sparkle x={128} y={24} r={8} />
      <Sparkle x={142} y={44} r={5} color={COLORS.red} />
    </G>
  ),
  月份: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      {Array.from({ length: 12 }, (_, i) => (
        <G key={i}>
          <Rect x={18 + (i % 4) * 32} y={14 + Math.floor(i / 4) * 32} width={26} height={26} rx={5} fill={i === 7 ? COLORS.red : '#fff'} stroke={INK} strokeWidth={1.6} />
          <Label x={31 + (i % 4) * 32} y={32 + Math.floor(i / 4) * 32} text={String(i + 1)} size={12} color={i === 7 ? '#fff' : INK} />
        </G>
      ))}
    </G>
  ),
  末: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={14} y={52} width={132} height={16} rx={8} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Rect x={14} y={52} width={118} height={16} rx={8} fill={COLORS.sky} />
      <Rect x={124} y={48} width={22} height={24} rx={6} fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      <Path d="M135 30 v14" stroke={INK} strokeWidth={2.4} />
      <Path d="M135 26 l-6 -8 h12 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Label x={24} y={92} text="1" />
      <Label x={135} y={92} text="31" />
    </G>
  ),
  到来: () => (
    <G>
      <Backdrop color={NIGHT} />
      <Sparkle x={30} y={26} r={9} />
      <Sparkle x={130} y={22} r={10} color={COLORS.red} />
      <Sparkle x={110} y={44} r={6} color={COLORS.jade} />
      <Path d="M80 30 l-14 -14 M80 30 l14 -14 M80 30 v-18 M80 30 l-18 0 M80 30 l18 0" stroke={COLORS.gold} strokeWidth={2.4} strokeLinecap="round" />
      <Arrow x1={20} y1={86} x2={74} y2={86} color={COLORS.gold} />
      <Rect x={84} y={64} width={50} height={46} rx={6} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Rect x={84} y={64} width={50} height={14} rx={6} fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      <Label x={109} y={102} text="1" size={22} />
    </G>
  ),
};
