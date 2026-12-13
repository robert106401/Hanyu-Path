import type { ReactNode } from 'react';
import { Circle, G, Path, Rect } from 'react-native-svg';
import type { HSK2_U13_WORDS } from '../../content/vocab/hsk2-u13';
import { COLORS } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { Cake, INK, Place, Sparkle } from '../sceneKit';

/** Backdrop fills the 160×120 picture box with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.goldSoft} />;
}

/** Balloon draws a party balloon on a string. */
function Balloon(props: { x: number; y: number; color: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M0 18 q-4 14 2 28" stroke={INK} strokeWidth={1.4} fill="none" />
      <Path
        d="M0 -14 c-12 0 -14 14 -10 22 c3 6 10 10 10 10 c0 0 7 -4 10 -10 c4 -8 2 -22 -10 -22 Z"
        fill={props.color}
        stroke={INK}
        strokeWidth={1.8}
      />
      <Path d="M-3 18 h6 l-3 -4 Z" fill={props.color} stroke={INK} strokeWidth={1.2} />
    </G>
  );
}

/** Confetti scatters small coloured bits over a scene. */
function Confetti() {
  const bits = [
    [18, 18, COLORS.red],
    [140, 22, COLORS.sky],
    [30, 96, COLORS.jade],
    [132, 94, COLORS.flame],
    [72, 12, COLORS.jade],
    [100, 104, COLORS.red],
  ] as const;
  return (
    <G>
      {bits.map(([x, y, c]) => (
        <Rect key={`${x}-${y}`} x={x} y={y} width={7} height={4} rx={1} fill={c} transform={`rotate(30 ${x} ${y})`} />
      ))}
    </G>
  );
}

/** BigFace draws a round face; laugh shows an open laughing mouth and closed eyes, otherwise a wide smile. */
function BigFace(props: { x: number; y: number; laugh?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Circle cx={0} cy={0} r={38} fill={COLORS.gold} stroke={INK} strokeWidth={2.4} />
      {props.laugh ? (
        <G>
          <Path d="M-20 -10 q6 -8 12 0 M8 -10 q6 -8 12 0" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
          <Path d="M-20 6 h40 q0 22 -20 22 q-20 0 -20 -22 Z" fill="#7A2A20" stroke={INK} strokeWidth={2.2} />
          <Path d="M-10 22 q10 -8 20 0" fill="#F08A7E" />
        </G>
      ) : (
        <G>
          <Circle cx={-13} cy={-8} r={4} fill={INK} />
          <Circle cx={13} cy={-8} r={4} fill={INK} />
          <Path d="M-18 8 q18 18 36 0" stroke={INK} strokeWidth={3.4} fill="none" strokeLinecap="round" />
        </G>
      )}
      <Circle cx={-24} cy={6} r={5} fill="#F08A7E" opacity={0.5} />
      <Circle cx={24} cy={6} r={5} fill="#F08A7E" opacity={0.5} />
    </G>
  );
}

/** Watch draws a wristwatch with a strap and hands. */
function Watch(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={-12} y={-46} width={24} height={92} rx={8} fill="#8B5A2B" stroke={INK} strokeWidth={2} />
      <Circle cx={0} cy={0} r={26} fill={COLORS.gold} stroke={INK} strokeWidth={2.4} />
      <Circle cx={0} cy={0} r={20} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Path d="M0 0 v-13 M0 0 l9 5" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
      {[0, 90, 180, 270].map((a) => (
        <Circle key={a} cx={Math.cos((a * Math.PI) / 180) * 16} cy={Math.sin((a * Math.PI) / 180) * 16} r={1.8} fill={INK} />
      ))}
      <Rect x={26} y={-4} width={5} height={8} rx={1} fill={COLORS.goldEdge} stroke={INK} strokeWidth={1.2} />
    </G>
  );
}

/** HSK2_U13_SCENES draws every word taught in HSK 2 unit 13 (Rina's birthday party). */
export const HSK2_U13_SCENES: Record<keyof typeof HSK2_U13_WORDS, () => ReactNode> = {
  生日: () => (
    <G>
      <Backdrop />
      <Balloon x={28} y={34} color={COLORS.red} />
      <Balloon x={132} y={30} color={COLORS.sky} />
      <Cake x={48} y={44} />
      <Path d="M30 104 h100" stroke={INK} strokeWidth={2} />
    </G>
  ),
  告诉: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Place x={6} y={34} size={76}>
        <LiArt />
      </Place>
      <Place x={80} y={34} size={76}>
        <RinaArt />
      </Place>
      <Path d="M66 52 q8 -6 14 0" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
      <Path d="M64 44 q12 -10 22 0" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
      <Rect x={46} y={6} width={48} height={22} rx={11} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Circle cx={60} cy={17} r={2.6} fill={INK} />
      <Circle cx={70} cy={17} r={2.6} fill={INK} />
      <Circle cx={80} cy={17} r={2.6} fill={INK} />
    </G>
  ),
  手表: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Watch x={80} y={60} />
      <Sparkle x={124} y={30} r={7} />
    </G>
  ),
  快乐: () => (
    <G>
      <Backdrop />
      <Confetti />
      <BigFace x={80} y={62} />
      <Sparkle x={34} y={40} r={8} />
      <Sparkle x={128} y={60} r={8} color={COLORS.flame} />
    </G>
  ),
  笑: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <BigFace x={80} y={62} laugh />
      <Path d="M28 40 l10 6 M24 56 h12 M132 40 l-10 6 M136 56 h-12" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
    </G>
  ),
  不好意思: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <G transform="rotate(-12 60 80)">
        <Place x={20} y={30} size={84}>
          <RinaArt />
        </Place>
      </G>
      <Path d="M102 34 q6 10 0 14 q-6 -4 0 -14 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.4} />
      <Circle cx={128} cy={78} r={20} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M128 78 v-12 M128 78 l9 4" stroke={COLORS.red} strokeWidth={2.6} strokeLinecap="round" />
    </G>
  ),
};
