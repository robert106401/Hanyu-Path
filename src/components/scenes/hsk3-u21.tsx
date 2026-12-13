import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK3_U21_WORDS } from '../../content/vocab/hsk3-u21';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt, WangArt } from '../characters';
import { INK, Place, Sparkle } from '../sceneKit';

/** Backdrop fills the 160×120 picture box with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.skySoft} />;
}

/** Firework draws a burst of rays around a point. */
function Firework(props: { x: number; y: number; r: number; color: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i * Math.PI) / 5;
        return (
          <Path
            key={i}
            d={`M${Math.cos(a) * props.r * 0.35} ${Math.sin(a) * props.r * 0.35} L${Math.cos(a) * props.r} ${Math.sin(a) * props.r}`}
            stroke={props.color}
            strokeWidth={3}
            strokeLinecap="round"
          />
        );
      })}
      <Circle cx={0} cy={0} r={3} fill={props.color} />
    </G>
  );
}

/** Stage draws a small stage with red curtains on each side. */
function Stage() {
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#3A2F55" />
      <Path d="M0 14 q20 50 6 106 h-6 Z M160 14 q-20 50 -6 106 h6 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Path d="M0 0 h160 v16 q-80 12 -160 0 Z" fill={COLORS.redEdge} />
      <Rect x={10} y={98} width={140} height={22} fill="#8B5A2B" stroke={INK} strokeWidth={1.6} />
      <Path d="M44 14 L28 98 M116 14 L132 98" stroke={COLORS.gold} strokeWidth={10} opacity={0.18} />
    </G>
  );
}

/** Gift draws a wrapped present with a ribbon and bow. */
function Gift(props: { x: number; y: number; size: number; color?: string }) {
  const s = props.size;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={s * 0.25} width={s} height={s * 0.75} rx={4} fill={props.color ?? COLORS.red} stroke={INK} strokeWidth={2} />
      <Rect x={-4} y={s * 0.12} width={s + 8} height={s * 0.2} rx={3} fill={props.color ?? COLORS.red} stroke={INK} strokeWidth={2} />
      <Path d={`M${s / 2} ${s * 0.12} V${s}`} stroke={COLORS.gold} strokeWidth={6} />
      <Path d={`M${s / 2} ${s * 0.12} q${-s * 0.3} ${-s * 0.3} ${-s * 0.3} 0 q0 ${s * 0.1} ${s * 0.3} 0 q${s * 0.3} ${-s * 0.3} ${s * 0.3} 0 q0 ${s * 0.1} ${-s * 0.3} 0`} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** Book draws an open book with lines of text. */
function OpenBook(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M0 0 q24 -8 44 4 v52 q-20 -12 -44 -4 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M88 0 q-24 -8 -44 4 v52 q20 -12 44 -4 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M8 12 h28 M8 20 h28 M8 28 h24 M52 12 h28 M52 20 h28 M52 28 h20" stroke={INK} strokeWidth={1.6} strokeLinecap="round" />
      <Circle cx={66} cy={40} r={6} fill={COLORS.gold} stroke={INK} strokeWidth={1.2} />
      <Path d="M14 44 l6 -8 l6 8 Z" fill={COLORS.jade} stroke={INK} strokeWidth={1.2} />
    </G>
  );
}

/** HSK3_U21_SCENES draws every word taught in HSK 3 unit 21 (New Year party). */
export const HSK3_U21_SCENES: Record<keyof typeof HSK3_U21_WORDS, () => ReactNode> = {
  新年: () => (
    <G>
      <Backdrop color="#2F3A66" />
      <Firework x={40} y={34} r={22} color={COLORS.gold} />
      <Firework x={120} y={30} r={18} color={COLORS.red} />
      <Firework x={86} y={52} r={14} color={COLORS.sky} />
      <SvgText x={80} y={104} fontSize={22} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.ui}>
        12.31 → 1.1
      </SvgText>
    </G>
  ),
  晚会: () => (
    <G>
      <Backdrop color="#2F3A66" />
      <Path d="M8 22 q72 26 144 0" stroke="#fff" strokeWidth={1.4} fill="none" />
      {[24, 52, 80, 108, 136].map((x, i) => (
        <Circle key={x} cx={x} cy={22 + Math.sin((i / 4) * Math.PI) * 12} r={5} fill={[COLORS.gold, COLORS.red, COLORS.sky, COLORS.jade, COLORS.flame][i]} />
      ))}
      <Place x={8} y={44} size={66}>
        <RinaArt />
      </Place>
      <Place x={86} y={44} size={66}>
        <LiArt />
      </Place>
      <Sparkle x={80} y={58} r={8} />
    </G>
  ),
  欢迎: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={20} y={10} width={120} height={28} rx={6} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <SvgText x={80} y={30} fontSize={17} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.ui}>
        WELCOME
      </SvgText>
      <Place x={40} y={44} size={74}>
        <LiArt />
      </Place>
      <Path d="M104 70 q14 -16 22 -30" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Path d="M24 70 q-8 -16 -6 -30" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </G>
  ),
  热情: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Place x={6} y={40} size={72}>
        <LiArt />
      </Place>
      <Place x={82} y={40} size={72}>
        <RinaArt />
      </Place>
      <Path d="M80 22 c-6 -10 -20 -4 -14 6 l14 14 l14 -14 c6 -10 -8 -16 -14 -6 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Sparkle x={52} y={24} r={6} />
      <Sparkle x={110} y={24} r={6} />
    </G>
  ),
  表演: () => (
    <G>
      <Stage />
      <Place x={46} y={30} size={70}>
        <RinaArt />
      </Place>
      <Path d="M58 40 l-14 -18 M100 40 l14 -18" stroke={COLORS.gold} strokeWidth={2.4} strokeLinecap="round" />
      <Sparkle x={36} y={30} r={6} />
      <Sparkle x={124} y={30} r={6} />
    </G>
  ),
  节目: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={36} y={12} width={88} height={96} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={36} y={12} width={88} height={20} rx={6} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      {[44, 62, 80].map((y, i) => (
        <G key={y}>
          <SvgText x={50} y={y + 4} fontSize={12} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
            {i + 1}
          </SvgText>
          <Path d={`M60 ${y} h52`} stroke={INK} strokeWidth={2} strokeLinecap="round" />
        </G>
      ))}
      <Path d="M48 96 h64" stroke={COLORS.lineEdge} strokeWidth={2} strokeLinecap="round" />
    </G>
  ),
  故事: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <OpenBook x={36} y={48} />
      <Path d="M80 40 q-10 -14 -2 -24 q10 -8 16 2 q10 -6 14 6 q6 12 -8 14" stroke={INK} strokeWidth={1.6} fill="#fff" />
      <Path d="M88 22 l6 6 l-4 6" stroke={COLORS.red} strokeWidth={2} fill="none" />
      <Sparkle x={36} y={30} r={6} />
    </G>
  ),
  讲: () => (
    <G>
      <Backdrop />
      <Place x={6} y={40} size={72}>
        <LiArt />
      </Place>
      <Rect x={74} y={18} width={78} height={46} rx={12} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Path d="M84 62 l-10 12 l18 -10" fill="#fff" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Path d="M86 32 h54 M86 42 h54 M86 52 h36" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    </G>
  ),
  礼物: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Gift x={50} y={30} size={60} />
      <Sparkle x={34} y={34} r={7} />
      <Sparkle x={128} y={44} r={6} color={COLORS.flame} />
    </G>
  ),
  为: () => (
    <G>
      <Backdrop />
      <Place x={2} y={40} size={66}>
        <RinaArt />
      </Place>
      <Gift x={64} y={56} size={30} />
      <Path d="M68 50 h24" stroke={COLORS.jade} strokeWidth={3} strokeLinecap="round" />
      <Path d="M86 44 l6 6 l-6 6" stroke={COLORS.jade} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Place x={96} y={40} size={66}>
        <WangArt />
      </Place>
    </G>
  ),
};
