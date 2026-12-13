import type { ReactNode } from 'react';
import { Circle, G, Path, Rect } from 'react-native-svg';
import type { HSK4_U18_WORDS } from '../../content/vocab/hsk4-u18';
import { COLORS } from '../../theme';
import { Arrow, Backdrop, Hair, Heart, Label, Mood, MoodFace, Moon, Person, ThoughtBubble } from '../familyKit';
import { INK, Sparkle } from '../sceneKit';

const RINA = { hair: Hair.Hijab, hairColor: '#1FA39A', shirt: '#F7A23B' } as const;
const LI = { shirt: COLORS.sky } as const;

/** Arm draws a simple arm as a thick rounded line from shoulder to hand. */
function Arm(props: { d: string; color?: string }) {
  return <Path d={props.d} stroke={props.color ?? '#EDBE98'} strokeWidth={5} strokeLinecap="round" fill="none" />;
}

/** Cake draws a small round cake with a candle. */
function Cake(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={-22} y={-10} width={44} height={22} rx={5} fill="#F7C6D0" stroke={INK} strokeWidth={1.8} />
      <Path d="M-22 -2 q5.5 6 11 0 t11 0 t11 0 t11 0" stroke="#fff" strokeWidth={3} fill="none" />
      <Rect x={-2} y={-22} width={4} height={12} fill={COLORS.sky} stroke={INK} strokeWidth={1} />
      <Path d="M0 -30 q4 5 0 8 q-4 -3 0 -8" fill={COLORS.flame} />
    </G>
  );
}

/** Bulb draws a glowing light bulb. */
function Bulb(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Circle cx={0} cy={0} r={22} fill={COLORS.gold} opacity={0.3} />
      <Path d="M-11 4 a13 13 0 1 1 22 0 q-4 5 -4 10 h-14 q0 -5 -4 -10 Z" fill="#FFE27A" stroke={INK} strokeWidth={1.8} />
      <Rect x={-7} y={14} width={14} height={8} rx={2} fill="#B9B4C0" stroke={INK} strokeWidth={1.4} />
    </G>
  );
}

/** Target draws a bullseye with an arrow stuck in the centre. */
function Target(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Circle r={30} fill="#fff" stroke={INK} strokeWidth={2} />
      <Circle r={20} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Circle r={10} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Circle r={4} fill={COLORS.red} />
      <Path d="M0 0 L-44 -26" stroke={INK} strokeWidth={3} />
      <Path d="M-44 -26 l-4 -8 M-44 -26 l-9 1" stroke={COLORS.jade} strokeWidth={3} strokeLinecap="round" />
    </G>
  );
}

/** HSK4_U18_SCENES draws every word taught in HSK 4 unit 18 (Friendship & love). */
export const HSK4_U18_SCENES: Record<keyof typeof HSK4_U18_WORDS, () => ReactNode> = {
  爱情: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Person x={56} y={114} h={86} shirt="#5A6ACF" />
      <Person x={104} y={114} h={82} shirt="#E86A92" hair={Hair.Long} hairColor="#3A2A22" />
      <Heart x={80} y={28} size={34} />
      <Heart x={50} y={18} size={14} color="#F08A7E" />
      <Heart x={114} y={16} size={12} color="#F08A7E" />
    </G>
  ),
  浪漫: () => (
    <G>
      <Backdrop color="#2E3A66" />
      <Moon x={130} y={26} r={14} glow />
      <Rect x={30} y={78} width={100} height={8} rx={3} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Path d="M44 86 v26 M116 86 v26" stroke="#fff" strokeWidth={3} />
      {[60, 100].map((x) => (
        <G key={x}>
          <Rect x={x - 3} y={54} width={6} height={24} fill="#fff" stroke={INK} strokeWidth={1.2} />
          <Path d={`M${x} 42 q6 7 0 12 q-6 -5 0 -12`} fill={COLORS.flame} />
        </G>
      ))}
      <Path d="M80 78 v-22" stroke={COLORS.jadeEdge} strokeWidth={2.4} />
      <Circle cx={80} cy={50} r={8} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Heart x={34} y={30} size={14} color="#F08A7E" />
      <Sparkle x={58} y={20} r={4} />
    </G>
  ),
  约会: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person x={36} y={114} h={80} shirt="#5A6ACF" />
      <Person x={124} y={114} h={76} shirt="#E86A92" hair={Hair.Long} hairColor="#3A2A22" />
      <Rect x={58} y={80} width={44} height={6} rx={2} fill="#C8955A" stroke={INK} strokeWidth={1.4} />
      <Path d="M80 86 v24" stroke={INK} strokeWidth={3} />
      <Rect x={66} y={66} width={10} height={14} rx={2} fill="#fff" stroke={INK} strokeWidth={1.2} />
      <Rect x={84} y={66} width={10} height={14} rx={2} fill="#fff" stroke={INK} strokeWidth={1.2} />
      <Circle cx={80} cy={30} r={16} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Path d="M80 30 v-10 M80 30 l7 4" stroke={INK} strokeWidth={2} strokeLinecap="round" />
      <Heart x={108} y={20} size={14} />
    </G>
  ),
  幸福: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Circle cx={80} cy={52} r={44} fill={COLORS.gold} opacity={0.25} />
      <Person x={46} y={114} h={88} shirt="#5A6ACF" mood={Mood.Laugh} />
      <Person x={114} y={114} h={84} shirt="#E86A92" hair={Hair.Long} hairColor="#3A2A22" mood={Mood.Laugh} />
      <Person x={80} y={114} h={52} shirt={COLORS.gold} hair={Hair.Pigtails} mood={Mood.Laugh} />
      <Sparkle x={24} y={24} r={6} />
      <Sparkle x={136} y={22} r={7} />
      <Heart x={80} y={22} size={18} />
    </G>
  ),
  一生: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M10 112 H150" stroke={INK} strokeWidth={2} />
      <Person x={22} y={112} h={34} shirt={COLORS.gold} />
      <Person x={52} y={112} h={60} shirt={COLORS.jade} />
      <Person x={84} y={112} h={84} shirt={COLORS.sky} />
      <Person x={114} y={112} h={84} shirt="#7A4FA3" />
      <Person x={142} y={112} h={78} shirt="#8B5A2B" hair={Hair.Bald} hairColor="#CCC5BA" />
      <Arrow x1={14} y1={16} x2={146} y2={16} color={COLORS.flame} />
    </G>
  ),
  永远: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Path
        d="M80 60 C64 36 30 36 30 60 C30 84 64 84 80 60 C96 36 130 36 130 60 C130 84 96 84 80 60 Z"
        fill="none"
        stroke={COLORS.red}
        strokeWidth={9}
        strokeLinejoin="round"
      />
      <Heart x={80} y={60} size={20} color={COLORS.gold} />
      <Sparkle x={28} y={24} r={6} />
      <Sparkle x={134} y={98} r={6} />
    </G>
  ),
  友情: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person x={52} y={114} h={84} {...RINA} mood={Mood.Laugh} />
      <Person x={108} y={114} h={88} {...LI} mood={Mood.Laugh} />
      <Arm d="M62 60 L80 34" color="#E9B48C" />
      <Arm d="M98 60 L80 34" />
      <Sparkle x={80} y={24} r={9} />
      <Sparkle x={60} y={18} r={4} color={COLORS.jade} />
      <Sparkle x={102} y={18} r={4} color={COLORS.sky} />
    </G>
  ),
  感情: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Person x={36} y={114} h={84} shirt={COLORS.jade} />
      <Person x={124} y={114} h={84} shirt={COLORS.flame} hair={Hair.Long} hairColor="#3A2A22" />
      <Path d="M50 54 Q80 30 110 54" stroke={COLORS.red} strokeWidth={3} fill="none" strokeDasharray="5 4" />
      <Heart x={80} y={42} size={24} />
      <Heart x={80} y={82} size={14} color="#F08A7E" />
    </G>
  ),
  心: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Heart x={80} y={62} size={78} />
      <Path d="M56 46 q4 -10 14 -10" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />
    </G>
  ),
  内心: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M48 112 Q50 66 80 64 Q110 66 112 112 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeDasharray="5 4" />
      <Circle cx={80} cy={40} r={22} fill="#fff" stroke={INK} strokeWidth={2} strokeDasharray="5 4" />
      <Circle cx={80} cy={88} r={16} fill={COLORS.gold} opacity={0.3} />
      <Heart x={80} y={88} size={24} />
    </G>
  ),
  心情: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      {[
        { x: 32, mood: Mood.Sad, c: '#9FC7EE' },
        { x: 80, mood: Mood.Calm, c: '#E5E0D8' },
        { x: 128, mood: Mood.Laugh, c: COLORS.gold },
      ].map((f) => (
        <MoodFace key={f.x} x={f.x} y={52} r={20} mood={f.mood} color={f.c} />
      ))}
      <Rect x={22} y={92} width={116} height={8} rx={4} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Circle cx={128} cy={96} r={8} fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  爱心: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Person x={46} y={114} h={88} shirt={COLORS.jade} hair={Hair.Bun} />
      <Person x={118} y={114} h={52} shirt={COLORS.gold} />
      <Arm d="M58 62 L84 66" />
      <Heart x={92} y={64} size={22} />
      <Heart x={104} y={38} size={10} color="#F08A7E" />
    </G>
  ),
  误会: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Person x={36} y={114} h={76} {...LI} mood={Mood.Angry} />
      <Person x={124} y={114} h={72} {...RINA} mood={Mood.Sad} />
      <ThoughtBubble x={8} y={6} w={54} h={30}>
        <Heart x={35} y={21} size={16} broken />
      </ThoughtBubble>
      <ThoughtBubble x={96} y={6} w={54} h={30}>
        <Label x={123} y={28} text="?" size={20} color={COLORS.sky} />
      </ThoughtBubble>
      <Path d="M58 70 l8 -6 l6 8 l8 -6 l6 8 l8 -6 l6 8" stroke={COLORS.bad} strokeWidth={2.4} fill="none" />
    </G>
  ),
  难道: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person x={60} y={116} h={92} {...LI} mood={Mood.Sad} />
      <Arm d="M48 56 L34 40" />
      <Arm d="M72 56 L86 40" />
      <Label x={114} y={58} text="?!" size={44} color={COLORS.red} />
    </G>
  ),
  伤心: () => (
    <G>
      <Backdrop color="#DDE6F3" />
      <Person x={64} y={116} h={94} {...LI} mood={Mood.Sad} />
      <Heart x={122} y={50} size={34} broken />
      <Path d="M30 20 q4 8 0 14 M40 30 q4 8 0 14 M108 98 q4 8 0 14" stroke={COLORS.sky} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </G>
  ),
  故意: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Target x={112} y={62} />
      <Person x={30} y={116} h={84} shirt={COLORS.flame} />
      <Arm d="M42 64 L66 40" />
    </G>
  ),
  羡慕: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person x={42} y={114} h={82} shirt={COLORS.jade} />
      <Person x={116} y={114} h={84} shirt={COLORS.sky} mood={Mood.Laugh} />
      <Path d="M108 56 l8 -18 h16 l-6 18 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Sparkle x={130} y={26} r={7} />
      <ThoughtBubble x={20} y={4} w={46} h={28}>
        <Sparkle x={43} y={18} r={9} />
      </ThoughtBubble>
      <Path d="M58 52 h22" stroke={COLORS.gold} strokeWidth={3} strokeDasharray="3 4" />
    </G>
  ),
  道歉: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <G transform="rotate(-14 56 114)">
        <Person x={56} y={114} h={84} {...RINA} mood={Mood.Sad} />
      </G>
      <Person x={124} y={114} h={86} {...LI} mood={Mood.Calm} />
      <Path d="M22 34 q-3 6 0 9" stroke={COLORS.sky} strokeWidth={2.6} fill="none" strokeLinecap="round" />
      <Arrow x1={74} y1={30} x2={104} y2={30} color={COLORS.flame} />
    </G>
  ),
  抱歉: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Person x={68} y={116} h={92} {...RINA} mood={Mood.Sad} />
      <Arm d="M56 60 L66 74" color="#E9B48C" />
      <Arm d="M80 60 L70 74" color="#E9B48C" />
      <Path d="M108 30 q-4 8 0 12" stroke={COLORS.sky} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Heart x={124} y={70} size={22} color="#9FC7EE" />
    </G>
  ),
  原谅: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Person x={44} y={114} h={84} {...RINA} mood={Mood.Smile} />
      <Person x={116} y={114} h={88} {...LI} mood={Mood.Smile} />
      <Heart x={80} y={34} size={32} />
      <Rect x={70} y={28} width={20} height={7} rx={3} fill="#F7E3C4" stroke={INK} strokeWidth={1.2} transform="rotate(-30 80 31)" />
      <Sparkle x={64} y={18} r={5} />
      <Sparkle x={98} y={20} r={5} />
    </G>
  ),
  抱: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person x={80} y={116} h={96} {...RINA} />
      <Cake x={80} y={72} />
      <Arm d="M66 58 Q56 78 66 84" color="#E9B48C" />
      <Arm d="M94 58 Q104 78 94 84" color="#E9B48C" />
    </G>
  ),
  陪: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M0 106 H160" stroke="#CCC5BA" strokeWidth={4} />
      <Person x={60} y={108} h={84} {...LI} />
      <Person x={100} y={108} h={80} {...RINA} />
      <Heart x={80} y={22} size={16} />
      <Arrow x1={120} y1={30} x2={148} y2={30} />
    </G>
  ),
  支持: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Person x={80} y={70} h={56} {...RINA} mood={Mood.Laugh} />
      <Rect x={48} y={70} width={64} height={8} rx={3} fill="#C8955A" stroke={INK} strokeWidth={1.6} />
      <Person x={46} y={116} h={40} shirt={COLORS.sky} />
      <Person x={80} y={116} h={40} shirt={COLORS.red} hair={Hair.Long} />
      <Person x={114} y={116} h={40} shirt={COLORS.jade} />
      <Arm d="M46 88 L50 78" />
      <Arm d="M80 88 L80 78" />
      <Arm d="M114 88 L110 78" />
    </G>
  ),
  鼓励: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person x={38} y={114} h={86} shirt={COLORS.red} mood={Mood.Laugh} glasses />
      <Path d="M52 56 l22 -12 v28 Z" fill={COLORS.flame} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <Path d="M82 48 q6 10 0 20 M90 42 q10 16 0 32" stroke={COLORS.flame} strokeWidth={2.6} fill="none" strokeLinecap="round" />
      <Person x={124} y={114} h={76} shirt={COLORS.sky} />
      <Sparkle x={130} y={22} r={7} />
    </G>
  ),
  互相: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Person x={30} y={114} h={84} {...RINA} />
      <Person x={130} y={114} h={86} {...LI} />
      <Arrow x1={52} y1={42} x2={110} y2={42} color={COLORS.jade} />
      <Arrow x1={108} y1={66} x2={50} y2={66} color={COLORS.flame} />
    </G>
  ),
  相互: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      {[34, 126].map((x, i) => (
        <G key={x}>
          <Circle cx={x} cy={60} r={24} fill={i ? COLORS.sky : COLORS.jade} stroke={INK} strokeWidth={2} />
          <Path d={`M${x - 24} 60 h48 M${x} 36 q-14 24 0 48 M${x} 36 q14 24 0 48`} stroke="#fff" strokeWidth={1.6} fill="none" />
        </G>
      ))}
      <Arrow x1={62} y1={48} x2={98} y2={48} color={COLORS.red} />
      <Arrow x1={98} y1={72} x2={62} y2={72} color={COLORS.red} />
    </G>
  ),
  想法: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Person x={52} y={116} h={92} shirt={COLORS.jade} />
      <Bulb x={114} y={40} />
      <Path d="M76 44 l10 -4 M78 30 l8 0" stroke={COLORS.gold} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
};
