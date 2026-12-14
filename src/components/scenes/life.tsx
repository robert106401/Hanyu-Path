import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { LIFE_WORDS } from '../../content/vocab/life';
import { COLORS, FONT } from '../../theme';
import { INK, Sparkle } from '../sceneKit';
import { Box, Worker } from './tracks';

/** Label writes a short line of hanzi or digits inside a picture. */
function Label(props: { x: number; y: number; text: string; size?: number; fill?: string }) {
  return (
    <SvgText
      x={props.x}
      y={props.y}
      fontSize={props.size ?? 14}
      fontWeight="900"
      fill={props.fill ?? INK}
      textAnchor="middle"
      fontFamily={FONT.hanzi}
    >
      {props.text}
    </SvgText>
  );
}

/** Phone draws a phone held upright; its screen is left for the caller to fill. */
function Phone(props: { x: number; y: number; children?: ReactNode }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={58} height={96} rx={10} fill="#1E2430" stroke={INK} strokeWidth={2} />
      <Rect x={5} y={10} width={48} height={76} rx={4} fill="#F4F6F9" />
      <Rect x={22} y={4} width={14} height={3} rx={1.5} fill="#4A5366" />
      {props.children}
    </G>
  );
}

/** QrCode draws a small square code of the given size at its top-left corner. */
function QrCode(props: { x: number; y: number; size: number; fill?: string }) {
  const s = props.size;
  const c = s / 7;
  const fill = props.fill ?? INK;
  const dots = [
    [3, 0],
    [4, 1],
    [3, 2],
    [0, 3],
    [2, 3],
    [4, 3],
    [6, 3],
    [3, 4],
    [5, 5],
    [4, 6],
    [6, 6],
    [3, 6],
  ];
  const finder = (x: number, y: number) => (
    <G key={`${x}-${y}`}>
      <Rect x={props.x + x * c} y={props.y + y * c} width={c * 3} height={c * 3} fill={fill} />
      <Rect x={props.x + x * c + c * 0.6} y={props.y + y * c + c * 0.6} width={c * 1.8} height={c * 1.8} fill="#fff" />
      <Rect x={props.x + x * c + c} y={props.y + y * c + c} width={c} height={c} fill={fill} />
    </G>
  );
  return (
    <G>
      <Rect x={props.x - 3} y={props.y - 3} width={s + 6} height={s + 6} rx={3} fill="#fff" />
      {finder(0, 0)}
      {finder(4, 0)}
      {finder(0, 4)}
      {dots.map(([x, y]) => (
        <Rect key={`d${x}-${y}`} x={props.x + x * c} y={props.y + y * c} width={c} height={c} fill={fill} />
      ))}
    </G>
  );
}

/** LIFE_SCENES draws every scene word of the life line's first six scenes. */
export const LIFE_SCENES: Record<keyof typeof LIFE_WORDS, () => ReactNode> = {
  炒饭: () => (
    <G>
      <Box fill="#FFF3D6" />
      <Path d="M30 70 q50 -50 100 0 Z" fill="#F4C95D" stroke={INK} strokeWidth={2} />
      <Circle cx={60} cy={58} r={4} fill="#5BB85B" />
      <Circle cx={82} cy={50} r={4} fill="#E5534B" />
      <Circle cx={100} cy={60} r={4} fill="#5BB85B" />
      <Path d="M70 62 q6 -6 12 0" stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" />
      <Path d="M24 70 h112 q-6 34 -56 34 q-50 0 -56 -34 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M36 82 h88" stroke={COLORS.sky} strokeWidth={4} opacity={0.6} />
      <Path d="M118 22 l24 30" stroke="#8B5A2B" strokeWidth={5} strokeLinecap="round" />
    </G>
  ),
  可乐: () => (
    <G>
      <Box fill="#FDE4E1" />
      <Path d="M58 20 h44 l-6 86 h-32 Z" fill="#E6F4FF" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M60 40 h40 l-4.6 64 h-30.8 Z" fill="#5A2A1C" />
      <Circle cx={72} cy={60} r={2.4} fill="#fff" opacity={0.7} />
      <Circle cx={86} cy={74} r={2} fill="#fff" opacity={0.7} />
      <Circle cx={76} cy={88} r={2.6} fill="#fff" opacity={0.7} />
      <Rect x={64} y={28} width={30} height={14} rx={3} fill="#C9E7F7" stroke={INK} strokeWidth={1.4} />
      <Path d="M88 6 l-6 40" stroke={COLORS.red} strokeWidth={5} strokeLinecap="round" />
    </G>
  ),
  买单: () => (
    <G>
      <Box fill="#EDF2F7" />
      <Rect x={40} y={14} width={66} height={92} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M50 32 h46 M50 46 h46 M50 60 h30" stroke={COLORS.muted} strokeWidth={3} strokeLinecap="round" />
      <Path d="M50 80 h46" stroke={INK} strokeWidth={2} strokeDasharray="4 3" />
      <Label x={73} y={98} text="¥46" size={15} />
      <Path d="M112 72 q8 -24 22 -30 l6 8 q-14 10 -16 30 Z" fill="#E2A97E" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Sparkle x={128} y={30} r={7} />
    </G>
  ),
  号线: () => (
    <G>
      <Box fill="#E8EEF6" />
      <Path d="M18 60 h124" stroke="#2E6DB4" strokeWidth={10} strokeLinecap="round" />
      <Circle cx={40} cy={60} r={8} fill="#fff" stroke={INK} strokeWidth={2.4} />
      <Circle cx={80} cy={60} r={8} fill="#fff" stroke={INK} strokeWidth={2.4} />
      <Circle cx={120} cy={60} r={8} fill="#fff" stroke={INK} strokeWidth={2.4} />
      <Rect x={58} y={14} width={44} height={30} rx={8} fill="#2E6DB4" stroke={INK} strokeWidth={2} />
      <Label x={80} y={36} text="2" size={20} fill="#fff" />
    </G>
  ),
  终点站: () => (
    <G>
      <Box fill="#E8EEF6" />
      <Path d="M18 64 h106" stroke="#2E6DB4" strokeWidth={10} strokeLinecap="round" />
      <Circle cx={40} cy={64} r={7} fill="#fff" stroke={INK} strokeWidth={2.2} />
      <Circle cx={76} cy={64} r={7} fill="#fff" stroke={INK} strokeWidth={2.2} />
      <Rect x={112} y={50} width={28} height={28} rx={6} fill={COLORS.red} stroke={INK} strokeWidth={2.4} />
      <Path d="M126 46 v-30" stroke={INK} strokeWidth={2.4} />
      <Path d="M126 16 h22 l-6 7 l6 7 h-22 Z" fill={COLORS.gold} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
    </G>
  ),
  房卡: () => (
    <G>
      <Box fill="#EEF0F6" />
      <Rect x={26} y={28} width={58} height={74} rx={6} fill="#C9A86A" stroke={INK} strokeWidth={2} />
      <Circle cx={55} cy={56} r={8} fill={INK} />
      <Rect x={52} y={60} width={6} height={18} rx={2} fill={INK} />
      <Rect x={84} y={40} width={58} height={38} rx={6} fill="#2E6DB4" stroke={INK} strokeWidth={2} transform="rotate(-12 113 59)" />
      <Path d="M92 52 q8 -8 16 0 q8 8 16 0" stroke="#fff" strokeWidth={2.4} fill="none" transform="rotate(-12 113 59)" />
      <Label x={114} y={78} text="808" size={12} fill="#fff" />
    </G>
  ),
  押金: () => (
    <G>
      <Box fill="#EAF6EE" />
      <Rect x={22} y={44} width={74} height={42} rx={4} fill="#E86A5A" stroke={INK} strokeWidth={2} transform="rotate(-8 59 65)" />
      <Rect x={34} y={52} width={74} height={42} rx={4} fill="#E86A5A" stroke={INK} strokeWidth={2} />
      <Label x={71} y={79} text="¥100" size={14} fill="#fff" />
      <Path d="M116 36 a16 16 0 1 1 0 32 a16 16 0 1 1 0 -32" fill="none" stroke="#1E9E5A" strokeWidth={4} />
      <Path d="M108 52 l6 6 l12 -12" stroke="#1E9E5A" strokeWidth={4} fill="none" strokeLinecap="round" />
      <Path d="M112 82 q14 6 20 -6 l-6 -2" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </G>
  ),
  退房: () => (
    <G>
      <Box fill="#F3EEE6" />
      <Rect x={22} y={14} width={50} height={92} rx={3} fill="#9A6B3F" stroke={INK} strokeWidth={2} />
      <Circle cx={62} cy={62} r={3} fill={COLORS.gold} />
      <Rect x={92} y={52} width={40} height={48} rx={6} fill="#4A6FA5" stroke={INK} strokeWidth={2} />
      <Path d="M104 52 v-10 h16 v10" stroke={INK} strokeWidth={2.4} fill="none" />
      <Path d="M100 108 h4 M120 108 h4" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Path d="M78 40 h22 l-6 -6 M100 40 l-6 6" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  嗓子: () => (
    <G>
      <Box fill="#FDECEA" />
      <Worker x={80} y={52} shirt="#6C8EBF" />
      <Path d="M70 74 q10 8 20 0" stroke={COLORS.red} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Path d="M100 70 l8 -4 M102 78 l10 0 M100 86 l8 4" stroke={COLORS.red} strokeWidth={2.6} strokeLinecap="round" />
      <Path d="M60 70 l-8 -4 M58 78 l-10 0 M60 86 l-8 4" stroke={COLORS.red} strokeWidth={2.6} strokeLinecap="round" />
    </G>
  ),
  过敏: () => (
    <G>
      <Box fill="#FFF2E0" />
      <Path d="M30 96 q0 -40 30 -40 q30 0 30 40 Z" fill="#E2A97E" stroke={INK} strokeWidth={2} />
      {[
        [48, 74],
        [60, 84],
        [70, 70],
        [56, 66],
        [76, 86],
      ].map(([x, y]) => (
        <Circle key={`${x}-${y}`} cx={x} cy={y} r={3.6} fill={COLORS.red} opacity={0.8} />
      ))}
      <Circle cx={118} cy={50} r={22} fill="#fff" stroke={COLORS.red} strokeWidth={4} />
      <Path d="M102 66 L134 34" stroke={COLORS.red} strokeWidth={4} />
      <Rect x={108} y={42} width={20} height={14} rx={7} fill="#F4C95D" stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  粒: () => (
    <G>
      <Box fill="#EAF2FB" />
      <Rect x={26} y={46} width={44} height={20} rx={10} fill="#E5534B" stroke={INK} strokeWidth={2} transform="rotate(-20 48 56)" />
      <Path d="M48 46 v20" stroke={INK} strokeWidth={2} transform="rotate(-20 48 56)" />
      <Rect x={70} y={62} width={44} height={20} rx={10} fill="#fff" stroke={INK} strokeWidth={2} transform="rotate(14 92 72)" />
      <Path d="M92 62 v20" stroke={INK} strokeWidth={2} transform="rotate(14 92 72)" />
      <Circle cx={124} cy={42} r={12} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M114 42 h20" stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  微信: () => (
    <G>
      <Box fill="#E7F6EC" />
      <Phone x={51} y={12}>
        <Rect x={10} y={22} width={30} height={14} rx={7} fill="#fff" stroke="#BCC6D2" strokeWidth={1.2} />
        <Rect x={18} y={42} width={30} height={14} rx={7} fill="#95EC69" />
        <Rect x={10} y={62} width={24} height={14} rx={7} fill="#fff" stroke="#BCC6D2" strokeWidth={1.2} />
      </Phone>
      <Sparkle x={124} y={26} r={7} />
    </G>
  ),
  二维码: () => (
    <G>
      <Box fill="#EEF1F6" />
      <QrCode x={50} y={22} size={60} />
      <Path d="M40 22 v-8 h8 M120 22 v-8 h-8 M40 86 v8 h8 M120 86 v8 h-8" stroke="#1E9E5A" strokeWidth={3} fill="none" />
    </G>
  ),
  语音: () => (
    <G>
      <Box fill="#E7F6EC" />
      <Rect x={24} y={42} width={96} height={34} rx={17} fill="#fff" stroke={INK} strokeWidth={2} />
      {[8, 16, 24, 14, 20, 10].map((h, i) => (
        <Rect key={i} x={52 + i * 9} y={59 - h / 2} width={4} height={h} rx={2} fill="#1E9E5A" />
      ))}
      <Path d="M34 52 l10 7 l-10 7 Z" fill={INK} />
      <Label x={136} y={64} text="15″" size={13} />
    </G>
  ),
  付款码: () => (
    <G>
      <Box fill="#E6F0FA" />
      <Phone x={51} y={12}>
        <Rect x={5} y={10} width={48} height={14} fill="#2E6DB4" />
        <QrCode x={13} y={34} size={32} />
      </Phone>
      <Path d="M124 50 q8 10 0 20 M132 44 q14 16 0 32" stroke="#2E6DB4" strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  收款码: () => (
    <G>
      <Box fill="#FFF4E0" />
      <Path d="M44 104 l16 -18 h40 l16 18 Z" fill="#B7791F" stroke={INK} strokeWidth={2} />
      <Rect x={50} y={12} width={60} height={76} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <QrCode x={60} y={24} size={40} />
      <Path d="M58 78 h44" stroke={COLORS.muted} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  余额: () => (
    <G>
      <Box fill="#EAF6EE" />
      <Phone x={51} y={12}>
        <Label x={29} y={40} text="¥" size={14} fill={COLORS.muted} />
        <Label x={29} y={60} text="12.50" size={13} />
        <Rect x={12} y={70} width={34} height={6} rx={3} fill="#1E9E5A" />
      </Phone>
    </G>
  ),
};
