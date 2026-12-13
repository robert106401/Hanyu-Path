import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK3_U12_WORDS } from '../../content/vocab/hsk3-u12';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { Clock, INK, Place, Sparkle } from '../sceneKit';

/** Box fills the picture with one background colour. */
function Box(props: { fill: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.fill} />;
}

/** Person draws a simple office worker: head, hair and a shirt with a tie. */
function Person(props: { x: number; y: number; shirt: string; tie?: boolean; scale?: number; hair?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M-20 44 q0 -26 20 -26 q20 0 20 26 Z" fill={props.shirt} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      {props.tie && <Path d="M0 20 l-4 6 l4 16 l4 -16 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.2} />}
      <Circle cx={0} cy={4} r={12} fill="#F1C9A5" stroke={INK} strokeWidth={2} />
      <Path d="M-12 2 q2 -14 12 -14 q10 0 12 14 q-6 -6 -12 -6 q-6 0 -12 6 Z" fill={props.hair ?? INK} />
      <Circle cx={-4} cy={6} r={1.4} fill={INK} />
      <Circle cx={4} cy={6} r={1.4} fill={INK} />
      <Path d="M-3 11 q3 3 6 0" stroke={INK} strokeWidth={1.4} fill="none" strokeLinecap="round" />
    </G>
  );
}

/** Desk draws an office desk with a computer screen. */
function Desk(props: { x: number; y: number; screenOn?: boolean; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={0} y={30} width={80} height={8} rx={2} fill="#C9935B" stroke={INK} strokeWidth={2} />
      <Path d="M6 38 v24 M74 38 v24" stroke={INK} strokeWidth={3} />
      <Rect x={22} y={0} width={36} height={24} rx={3} fill={props.screenOn === false ? '#3B3F4A' : '#BFE4FF'} stroke={INK} strokeWidth={2} />
      <Path d="M40 24 v6 M32 30 h16" stroke={INK} strokeWidth={2} />
    </G>
  );
}

/** Envelope draws a letter envelope, the picture of an email. */
function Envelope(props: { x: number; y: number; scale?: number; color?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={0} y={0} width={60} height={40} rx={4} fill={props.color ?? '#fff'} stroke={INK} strokeWidth={2} />
      <Path d="M0 2 l30 22 l30 -22" stroke={INK} strokeWidth={2} fill="none" strokeLinejoin="round" />
    </G>
  );
}

/** Phone draws a mobile phone; the screen is lit unless off. */
function Phone(props: { x: number; y: number; on: boolean; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={0} y={0} width={40} height={72} rx={8} fill="#3B3F4A" stroke={INK} strokeWidth={2} />
      <Rect x={4} y={8} width={32} height={54} rx={3} fill={props.on ? '#BFE4FF' : '#1E2129'} />
      <Circle cx={20} cy={67} r={2.4} fill="#888" />
    </G>
  );
}

/** PowerIcon draws a round power symbol. */
function PowerIcon(props: { x: number; y: number; color: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Circle cx={0} cy={0} r={18} fill={props.color} stroke={INK} strokeWidth={2} />
      <Path d="M-7 -6 a9 9 0 1 0 14 0" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path d="M0 -11 v9" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
    </G>
  );
}

/** Label writes a short Latin or digit label. */
function Label(props: { x: number; y: number; text: string; size?: number; color?: string }) {
  return (
    <SvgText x={props.x} y={props.y} fontSize={props.size ?? 14} fontWeight="900" fill={props.color ?? INK} textAnchor="middle" fontFamily={FONT.ui}>
      {props.text}
    </SvgText>
  );
}

/** MeetingTable draws people sitting round a table seen from the front. */
function MeetingTable(props: { y?: number }) {
  const y = props.y ?? 60;
  return (
    <G>
      <Person x={36} y={y - 4} shirt={COLORS.sky} scale={0.8} />
      <Person x={80} y={y - 10} shirt={COLORS.jade} tie scale={0.8} />
      <Person x={124} y={y - 4} shirt="#B98CF0" scale={0.8} hair="#7A4A2A" />
      <Rect x={14} y={y + 26} width={132} height={14} rx={6} fill="#C9935B" stroke={INK} strokeWidth={2} />
    </G>
  );
}

/** HSK3_U12_SCENES draws every word taught in HSK 3 unit 12 (at the office). */
export const HSK3_U12_SCENES: Record<keyof typeof HSK3_U12_WORDS, () => ReactNode> = {
  办公室: () => (
    <G>
      <Box fill="#EEF1F6" />
      <Rect x={12} y={12} width={50} height={36} rx={4} fill="#BFE4FF" stroke={INK} strokeWidth={2} />
      <Path d="M37 12 v36 M12 30 h50" stroke={INK} strokeWidth={1.6} />
      <Rect x={118} y={20} width={26} height={60} rx={3} fill="#C9935B" stroke={INK} strokeWidth={2} />
      <Path d="M118 40 h26 M118 60 h26" stroke={INK} strokeWidth={1.6} />
      <Desk x={36} y={54} />
      <Path d="M140 92 q-6 -16 0 -24 q6 8 0 24 Z" fill={COLORS.jade} stroke={INK} strokeWidth={1.4} />
      <Rect x={134} y={92} width={12} height={14} rx={2} fill="#E0662F" stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  经理: () => (
    <G>
      <Box fill={COLORS.goldSoft} />
      <Person x={80} y={46} shirt="#2F3A56" tie scale={1.5} />
      <Rect x={44} y={96} width={72} height={18} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M54 105 h52" stroke={COLORS.muted} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  同事: () => (
    <G>
      <Box fill={COLORS.jadeSoft} />
      <Person x={50} y={50} shirt={COLORS.sky} scale={1.2} />
      <Person x={110} y={50} shirt="#B98CF0" scale={1.2} hair="#7A4A2A" />
      <Path d="M68 92 h24" stroke={INK} strokeWidth={2} />
      <Rect x={20} y={100} width={120} height={8} rx={2} fill="#C9935B" stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  员: () => (
    <G>
      <Box fill={COLORS.skySoft} />
      <Person x={30} y={54} shirt={COLORS.jade} scale={0.9} />
      <Person x={65} y={54} shirt="#B98CF0" scale={0.9} hair="#7A4A2A" />
      <Person x={100} y={54} shirt="#2F3A56" tie scale={0.9} />
      <G transform="translate(134 54) scale(0.9)">
        <Path d="M-20 44 q0 -26 20 -26 q20 0 20 26 Z" fill={COLORS.red} stroke={INK} strokeWidth={2.6} />
        <Circle cx={0} cy={4} r={12} fill="#F1C9A5" stroke={INK} strokeWidth={2.6} />
        <Path d="M-13 0 q0 -16 13 -16 q13 0 13 16 q-13 -6 -26 0 Z" fill={COLORS.jade} />
      </G>
      <Sparkle x={150} y={20} r={7} />
    </G>
  ),
  工作日: () => (
    <G>
      <Box fill={COLORS.paper} />
      {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
        <G key={i}>
          <Rect x={8 + i * 21} y={36} width={18} height={48} rx={5} fill={i < 5 ? COLORS.sky : COLORS.locked} stroke={INK} strokeWidth={1.6} />
          <Label x={17 + i * 21} y={66} text={d} size={12} color={i < 5 ? '#fff' : COLORS.muted} />
        </G>
      ))}
      <Path d="M8 96 h102" stroke={COLORS.sky} strokeWidth={4} strokeLinecap="round" />
    </G>
  ),
  干: () => (
    <G>
      <Box fill={COLORS.goldSoft} />
      <Desk x={30} y={50} />
      <Place x={84} y={20} size={66}>
        <RinaArt />
      </Place>
      <Path d="M22 20 l8 6 M30 14 l2 10 M40 18 l-4 8" stroke={COLORS.flame} strokeWidth={2.4} strokeLinecap="round" />
    </G>
  ),
  会议: () => (
    <G>
      <Box fill="#EEF1F6" />
      <Rect x={44} y={6} width={72} height={30} rx={3} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M54 28 v-8 M66 28 v-14 M78 28 v-10 M90 28 v-18 M102 28 v-12" stroke={COLORS.sky} strokeWidth={5} />
      <MeetingTable y={66} />
    </G>
  ),
  开会: () => (
    <G>
      <Box fill={COLORS.skySoft} />
      <MeetingTable y={58} />
      <Path d="M70 22 h20 a6 6 0 0 1 6 6 v6 a6 6 0 0 1 -6 6 h-12 l-6 6 v-6 a6 6 0 0 1 -8 -6 v-6 a6 6 0 0 1 6 -6 Z" fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Circle cx={74} cy={31} r={2} fill={INK} />
      <Circle cx={80} cy={31} r={2} fill={INK} />
      <Circle cx={86} cy={31} r={2} fill={INK} />
    </G>
  ),
  会_meeting: () => (
    <G>
      <Box fill={COLORS.jadeSoft} />
      <Circle cx={80} cy={70} r={30} fill="#C9935B" stroke={INK} strokeWidth={2} />
      {[0, 1, 2, 3, 4].map((i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
        return <Circle key={i} cx={80 + Math.cos(a) * 46} cy={70 + Math.sin(a) * 40} r={10} fill={[COLORS.sky, COLORS.red, COLORS.gold, COLORS.jade, '#B98CF0'][i]} stroke={INK} strokeWidth={2} />;
      })}
    </G>
  ),
  刻: () => (
    <G>
      <Box fill={COLORS.goldSoft} />
      <Clock hour={3} minute={15} part="minute" cx={80} cy={60} r={44} />
      <Path d="M80 60 L80 16 A44 44 0 0 1 124 60 Z" fill={COLORS.gold} opacity={0.35} />
    </G>
  ),
  要求: () => (
    <G>
      <Box fill={COLORS.redSoft} />
      <Person x={46} y={50} shirt="#2F3A56" tie scale={1.2} />
      <Path d="M70 70 l14 -12" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <Rect x={92} y={22} width={52} height={64} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M100 36 h36 M100 48 h36 M100 60 h24" stroke={COLORS.muted} strokeWidth={3} strokeLinecap="round" />
      <Label x={130} y={80} text="!" size={20} color={COLORS.red} />
    </G>
  ),
  以上: () => (
    <G>
      <Box fill={COLORS.skySoft} />
      <Path d="M10 70 h140" stroke={INK} strokeWidth={2.4} strokeDasharray="6 5" />
      {[30, 60, 90, 120].map((x, i) => (
        <Rect key={x} x={x - 10} y={104 - (44 + i * 8)} width={20} height={44 + i * 8} rx={3} fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
      ))}
      <Path d="M150 56 v-30 M144 32 l6 -6 l6 6" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  以下: () => (
    <G>
      <Box fill={COLORS.skySoft} />
      <Path d="M10 40 h140" stroke={INK} strokeWidth={2.4} strokeDasharray="6 5" />
      {[30, 60, 90, 120].map((x, i) => (
        <Rect key={x} x={x - 10} y={100 - (20 + i * 12)} width={20} height={20 + i * 12} rx={3} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      ))}
      <Path d="M150 64 v30 M144 88 l6 6 l6 -6" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  邮件: () => (
    <G>
      <Box fill={COLORS.goldSoft} />
      <Envelope x={40} y={36} scale={1.3} />
      <Circle cx={118} cy={36} r={10} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Label x={118} y={41} text="1" size={13} color="#fff" />
    </G>
  ),
  邮箱: () => (
    <G>
      <Box fill={COLORS.skySoft} />
      <Rect x={30} y={18} width={100} height={84} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={30} y={18} width={100} height={18} rx={8} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      {[44, 64, 84].map((y) => (
        <G key={y}>
          <Envelope x={38} y={y - 6} scale={0.28} />
          <Path d={`M60 ${y} h60`} stroke={COLORS.muted} strokeWidth={3} strokeLinecap="round" />
        </G>
      ))}
    </G>
  ),
  发: () => (
    <G>
      <Box fill={COLORS.jadeSoft} />
      <Envelope x={60} y={40} scale={0.9} />
      <Path d="M10 52 h36 M18 64 h30 M24 76 h22" stroke={COLORS.muted} strokeWidth={3} strokeLinecap="round" />
      <Path d="M118 58 l26 -12 l-8 28 l-6 -10 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
    </G>
  ),
  号码: () => (
    <G>
      <Box fill={COLORS.paper} />
      <Phone x={20} y={24} on />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <G key={i}>
          <Rect x={76 + (i % 3) * 24} y={18 + Math.floor(i / 3) * 28} width={20} height={22} rx={5} fill="#fff" stroke={INK} strokeWidth={1.6} />
          <Label x={86 + (i % 3) * 24} y={34 + Math.floor(i / 3) * 28} text={String(i + 1)} size={13} />
        </G>
      ))}
    </G>
  ),
  开机: () => (
    <G>
      <Box fill={COLORS.jadeSoft} />
      <Desk x={14} y={44} scale={1.1} />
      <PowerIcon x={126} y={56} color={COLORS.jade} />
      <Sparkle x={58} y={36} r={6} />
    </G>
  ),
  关机: () => (
    <G>
      <Box fill="#E5E0D8" />
      <Phone x={40} y={24} on={false} />
      <PowerIcon x={118} y={56} color={COLORS.red} />
      <Path d="M100 38 l36 36" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  完成: () => (
    <G>
      <Box fill={COLORS.jadeSoft} />
      <Rect x={30} y={14} width={70} height={92} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      {[34, 56, 78].map((y) => (
        <G key={y}>
          <Rect x={38} y={y} width={12} height={12} rx={2} fill={COLORS.jade} stroke={INK} strokeWidth={1.4} />
          <Path d={`M40 ${y + 6} l3 3 l6 -7`} stroke="#fff" strokeWidth={2} fill="none" strokeLinecap="round" />
          <Path d={`M56 ${y + 6} h36`} stroke={COLORS.muted} strokeWidth={3} strokeLinecap="round" />
        </G>
      ))}
      <Circle cx={124} cy={70} r={20} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M114 70 l7 7 l13 -14" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  行: () => (
    <G>
      <Box fill={COLORS.goldSoft} />
      <Place x={14} y={22} size={80}>
        <LiArt />
      </Place>
      <Circle cx={118} cy={50} r={26} fill="#fff" stroke={INK} strokeWidth={2} />
      <Label x={118} y={58} text="OK" size={22} color={COLORS.jade} />
    </G>
  ),
  休假: () => (
    <G>
      <Box fill="#BFE4FF" />
      <Path d="M0 84 h160 v22 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#F7DE9E" />
      <Path d="M0 70 h160 v14 h-160 Z" fill="#4FB3E8" />
      <Path d="M100 84 q4 -30 -6 -50" stroke="#9A6B45" strokeWidth={5} fill="none" strokeLinecap="round" />
      <Path d="M94 34 q-20 -6 -30 6 M94 34 q4 -18 22 -16 M94 34 q20 -4 26 10" stroke={COLORS.jade} strokeWidth={6} fill="none" strokeLinecap="round" />
      <Rect x={18} y={20} width={44} height={36} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={18} y={20} width={44} height={10} rx={4} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Path d="M28 38 l20 12 M48 38 l-20 12" stroke={COLORS.red} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
};
