import type { ReactNode } from 'react';
import { Circle, G, Path, Rect } from 'react-native-svg';
import type { HSK4_U19_WORDS } from '../../content/vocab/hsk4-u19';
import { COLORS } from '../../theme';
import { Arrow, Backdrop, Calendar, Hair, Heart, HouseFront, Label, Mark, Mood, Person, ThoughtBubble } from '../familyKit';
import { INK, MoneyCoin, School, Sparkle } from '../sceneKit';

const DAD = { shirt: '#3E7CC4' } as const;
const MUM = { shirt: '#C2477A', hair: Hair.Hijab, hairColor: '#7A4FA3' } as const;
const GIRL = { shirt: COLORS.gold, hair: Hair.Pigtails, hairColor: '#3A2A22' } as const;
const BOY = { shirt: COLORS.jade } as const;

/** Arm draws a simple arm as a thick rounded line from shoulder to hand. */
function Arm(props: { d: string }) {
  return <Path d={props.d} stroke="#EDBE98" strokeWidth={5} strokeLinecap="round" fill="none" />;
}

/** Ball draws a black-and-white football. */
function Ball(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 9;
  return (
    <G>
      <Circle cx={props.x} cy={props.y} r={r} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Circle cx={props.x} cy={props.y} r={r * 0.35} fill={INK} />
    </G>
  );
}

/** Bed draws a bed seen from the side with a pillow and a blanket. */
function Bed(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={110} height={14} rx={4} fill="#C8955A" stroke={INK} strokeWidth={1.8} />
      <Rect x={0} y={-30} width={10} height={44} rx={3} fill="#C8955A" stroke={INK} strokeWidth={1.8} />
      <Rect x={12} y={-12} width={22} height={12} rx={5} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Path d="M30 0 q4 -16 20 -14 h56 v14 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** SleepyHead draws a head on a pillow with closed eyes. */
function SleepyHead(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Circle r={11} fill="#EDBE98" stroke={INK} strokeWidth={1.4} />
      <Path d="M-11 -2 Q-10 -12 0 -12 Q10 -12 11 -2 Q5 -7 0 -7 Q-5 -7 -11 -2 Z" fill="#2B2730" />
      <Path d="M-6 1 q2.5 2 5 0 M2 1 q2.5 2 5 0" stroke={INK} strokeWidth={1.2} fill="none" />
    </G>
  );
}

/** Frame draws an old photo frame around its children. */
function Frame(props: { x: number; y: number; w: number; h: number; children?: ReactNode }) {
  return (
    <G>
      <Rect x={props.x} y={props.y} width={props.w} height={props.h} rx={4} fill="#F3E3C3" stroke="#8B5A2B" strokeWidth={5} />
      {props.children}
    </G>
  );
}

/** Broom draws a broom held at an angle. */
function Broom(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(20)`}>
      <Path d="M0 0 V44" stroke="#8B5A2B" strokeWidth={4} strokeLinecap="round" />
      <Path d="M-10 44 h20 l6 18 h-32 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
    </G>
  );
}

/** HSK4_U19_SCENES draws every word taught in HSK 4 unit 19 (Family & childhood). */
export const HSK4_U19_SCENES: Record<keyof typeof HSK4_U19_WORDS, () => ReactNode> = {
  家庭: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <HouseFront x={44} y={2} scale={1} />
      <Person x={22} y={116} h={50} {...DAD} />
      <Person x={46} y={116} h={48} {...MUM} />
      <Person x={70} y={116} h={42} shirt={COLORS.jade} hair={Hair.Long} hairColor="#3A2A22" />
      <Person x={92} y={116} h={40} shirt="#F7A23B" hair={Hair.Hijab} hairColor="#1FA39A" />
      <Person x={112} y={116} h={30} shirt={COLORS.gold} />
      <Heart x={140} y={84} size={16} />
    </G>
  ),
  父母: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person x={56} y={114} h={92} {...DAD} />
      <Person x={104} y={114} h={86} {...MUM} />
      <Heart x={80} y={24} size={20} />
    </G>
  ),
  父亲: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Person x={80} y={116} h={100} {...DAD} />
      <Path d="M80 50 l-3 4 l3 16 l3 -16 Z" fill={COLORS.red} stroke={INK} strokeWidth={1} />
      <Person x={130} y={116} h={40} {...BOY} />
    </G>
  ),
  母亲: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Person x={70} y={116} h={98} {...MUM} />
      <Person x={118} y={116} h={40} {...GIRL} />
      <Heart x={118} y={40} size={16} />
    </G>
  ),
  家长: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <School x={68} y={26} />
      <Person x={24} y={116} h={86} {...DAD} />
      <Person x={54} y={116} h={46} {...BOY} />
      <Arm d="M36 66 L48 80" />
    </G>
  ),
  俩: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person x={56} y={116} h={86} shirt={COLORS.sky} />
      <Person x={104} y={116} h={86} shirt={COLORS.flame} />
      <Circle cx={80} cy={22} r={14} fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      <Label x={80} y={28} text="2" size={18} color="#fff" />
    </G>
  ),
  父女: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person x={60} y={116} h={96} {...DAD} />
      <Person x={106} y={116} h={50} {...GIRL} />
      <Arm d="M72 70 L98 84" />
    </G>
  ),
  父子: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Person x={56} y={116} h={96} {...DAD} />
      <Person x={104} y={116} h={50} {...BOY} />
      <Ball x={132} y={108} />
    </G>
  ),
  母女: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Person x={60} y={116} h={92} {...MUM} />
      <Person x={106} y={116} h={50} {...GIRL} />
      <Arm d="M72 70 L98 84" />
    </G>
  ),
  母子: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Person x={60} y={116} h={92} {...MUM} />
      <Person x={106} y={116} h={50} {...BOY} />
      <Arm d="M72 70 L98 84" />
    </G>
  ),
  生: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Path d="M20 70 q30 34 70 0 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Circle cx={56} cy={62} r={14} fill="#F3CFAE" stroke={INK} strokeWidth={1.6} />
      <Path d="M50 62 q2 2 4 0 M58 62 q2 2 4 0" stroke={INK} strokeWidth={1.2} fill="none" />
      <Path d="M40 70 q16 -10 32 0 v8 h-32 Z" fill="#9FC7EE" stroke={INK} strokeWidth={1.4} />
      <Sparkle x={36} y={30} r={6} />
      <Sparkle x={78} y={34} r={5} color={COLORS.red} />
      <Path d="M108 76 a18 14 0 1 0 36 0 Z" fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Circle cx={126} cy={78} r={8} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
      <Path d="M108 76 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6" stroke={INK} strokeWidth={1.4} fill="none" />
    </G>
  ),
  儿童: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person x={30} y={116} h={50} {...GIRL} mood={Mood.Laugh} />
      <Person x={62} y={116} h={46} {...BOY} mood={Mood.Laugh} />
      <Person x={96} y={116} h={52} shirt={COLORS.red} hair={Hair.Long} mood={Mood.Laugh} />
      <Person x={128} y={116} h={44} shirt={COLORS.sky} mood={Mood.Laugh} />
      <Sparkle x={46} y={30} r={6} />
      <Sparkle x={112} y={26} r={6} color={COLORS.sky} />
    </G>
  ),
  童年: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Frame x={30} y={10} w={100} h={100}>
        <Person x={70} y={102} h={58} shirt="#F7A23B" hair={Hair.Hijab} hairColor="#1FA39A" mood={Mood.Laugh} />
        <Ball x={104} y={94} r={8} />
        <Circle cx={108} cy={30} r={8} fill={COLORS.gold} />
      </Frame>
    </G>
  ),
  梦: () => (
    <G>
      <Backdrop color="#2E3A66" />
      <ThoughtBubble x={30} y={8} w={100} h={60}>
        <Path d="M56 50 h48 M64 50 v-12 h32 v12 M60 38 l20 -12 l20 12 Z" stroke={COLORS.red} strokeWidth={2.4} fill="none" strokeLinejoin="round" />
        <Sparkle x={112} y={24} r={6} />
      </ThoughtBubble>
      <SleepyHead x={28} y={100} />
      <Path d="M40 104 h90" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
    </G>
  ),
  做梦: () => (
    <G>
      <Backdrop color="#2E3A66" />
      <Bed x={24} y={94} />
      <SleepyHead x={46} y={76} />
      <Label x={76} y={52} text="z" size={14} color="#fff" />
      <Label x={88} y={40} text="z" size={18} color="#fff" />
      <ThoughtBubble x={96} y={8} w={54} h={34}>
        <Sparkle x={114} y={25} r={7} />
        <Heart x={134} y={26} size={12} />
      </ThoughtBubble>
    </G>
  ),
  当时: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Frame x={14} y={18} w={74} h={84}>
        <Person x={51} y={96} h={56} shirt="#B9A68F" mood={Mood.Smile} />
      </Frame>
      <Circle cx={124} cy={60} r={24} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M124 60 v-14 M124 60 l-9 5" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <Path d="M150 46 a28 28 0 0 0 -16 -12" stroke={COLORS.flame} strokeWidth={3} fill="none" />
      <Path d="M132 28 l2 8 l-8 0" stroke={COLORS.flame} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  从此: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M14 70 H50" stroke="#CCC5BA" strokeWidth={6} strokeLinecap="round" />
      <Arrow x1={54} y1={70} x2={146} y2={70} color={COLORS.jade} />
      <Circle cx={52} cy={70} r={10} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Sparkle x={52} y={42} r={9} />
      <Heart x={90} y={46} size={14} />
      <Heart x={120} y={46} size={14} />
    </G>
  ),
  无: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={44} y={40} width={72} height={56} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M44 52 h72" stroke={INK} strokeWidth={1.6} />
      <Circle cx={80} cy={60} r={36} fill="none" stroke={COLORS.bad} strokeWidth={7} />
      <Path d="M55 85 L105 35" stroke={COLORS.bad} strokeWidth={7} strokeLinecap="round" />
    </G>
  ),
  少年: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Person x={70} y={116} h={84} {...BOY} />
      <Rect x={80} y={46} width={16} height={26} rx={5} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Label x={124} y={64} text="14" size={26} color={COLORS.jadeEdge} />
    </G>
  ),
  青年: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Person x={66} y={116} h={98} shirt={COLORS.sky} />
      <Rect x={84} y={78} width={26} height={20} rx={3} fill="#8B5A2B" stroke={INK} strokeWidth={1.6} />
      <Path d="M92 78 v-4 h10 v4" stroke={INK} strokeWidth={1.6} fill="none" />
      <Label x={128} y={44} text="25" size={26} color={COLORS.skyEdge} />
    </G>
  ),
  中年: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person x={66} y={116} h={98} shirt="#7A4FA3" hairColor="#6B6574" glasses />
      <Label x={124} y={44} text="45" size={26} color={COLORS.goldEdge} />
    </G>
  ),
  老年: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <G transform="rotate(-6 66 116)">
        <Person x={66} y={116} h={90} shirt="#8B5A2B" hair={Hair.Bald} hairColor="#CCC5BA" glasses />
      </G>
      <Path d="M88 116 V64 q0 -8 -8 -8" stroke={INK} strokeWidth={3.4} fill="none" strokeLinecap="round" />
      <Label x={126} y={44} text="80" size={26} color={COLORS.red} />
    </G>
  ),
  年龄: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person x={22} y={112} h={36} shirt={COLORS.gold} />
      <Person x={56} y={112} h={62} {...BOY} />
      <Person x={92} y={112} h={86} shirt={COLORS.sky} />
      <Person x={130} y={112} h={80} shirt="#8B5A2B" hair={Hair.Bald} hairColor="#CCC5BA" />
      <Label x={22} y={18} text="3" />
      <Label x={56} y={18} text="12" />
      <Label x={92} y={18} text="30" />
      <Label x={130} y={18} text="70" />
    </G>
  ),
  日子: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <G transform="rotate(-8 60 60)">
        <Calendar x={18} y={26} marked={[3]} cols={5} rows={4} color={COLORS.sky} />
      </G>
      <Calendar x={62} y={20} marked={[8]} cols={5} rows={4} color={COLORS.jade} />
      <Path d="M126 30 l14 -8 M128 44 l16 0" stroke={COLORS.gold} strokeWidth={3} strokeLinecap="round" />
      <Sparkle x={140} y={90} r={8} />
    </G>
  ),
  零花钱: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person x={40} y={116} h={60} {...GIRL} mood={Mood.Laugh} />
      <Rect x={84} y={50} width={52} height={58} rx={10} fill="#E2F2FD" stroke={INK} strokeWidth={2} opacity={0.9} />
      <Rect x={90} y={42} width={40} height={10} rx={3} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <MoneyCoin x={100} y={92} label="1" r={10} />
      <MoneyCoin x={120} y={94} label="5" r={10} />
      <MoneyCoin x={110} y={72} label="1" r={10} />
    </G>
  ),
  干活儿: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Person x={64} y={116} h={92} shirt="#F7A23B" hair={Hair.Hijab} hairColor="#1FA39A" />
      <Broom x={90} y={50} />
      <Path d="M108 112 q6 -4 12 0 M120 106 q6 -4 12 0" stroke="#B9A68F" strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </G>
  ),
  懒: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={14} y={70} width={132} height={30} rx={10} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Rect x={14} y={52} width={22} height={48} rx={8} fill={COLORS.redEdge} stroke={INK} strokeWidth={2} />
      <Path d="M40 66 h86 q10 0 10 6 h-96 Z" fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
      <SleepyHead x={36} y={60} />
      <Label x={64} y={40} text="z" size={14} />
      <Label x={78} y={28} text="z" size={20} />
      <Path d="M30 100 v12 M130 100 v12" stroke={INK} strokeWidth={3} />
    </G>
  ),
  笨: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Person x={60} y={116} h={92} {...BOY} mood={Mood.Sad} />
      <Path d="M60 12 c8 0 8 8 0 8 c-12 0 -12 -14 0 -14 c16 0 16 20 0 20" stroke={COLORS.flame} strokeWidth={2.4} fill="none" />
      <Mark x={120} y={52} good={false} r={16} />
      <Arm d="M48 56 L46 34" />
    </G>
  ),
  批评: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Person x={50} y={116} h={98} {...MUM} mood={Mood.Angry} />
      <Arm d="M62 60 L82 44" />
      <Path d="M82 44 v-10" stroke="#EDBE98" strokeWidth={4} strokeLinecap="round" />
      <Person x={118} y={116} h={50} {...BOY} mood={Mood.Sad} />
    </G>
  ),
  表扬: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Person x={50} y={116} h={98} shirt={COLORS.red} glasses mood={Mood.Laugh} />
      <Arm d="M62 60 L80 50" />
      <Rect x={78} y={36} width={6} height={14} rx={3} fill="#EDBE98" stroke={INK} strokeWidth={1} />
      <Person x={118} y={116} h={50} {...GIRL} mood={Mood.Laugh} />
      <Sparkle x={118} y={40} r={10} />
      <Sparkle x={138} y={56} r={5} color={COLORS.red} />
    </G>
  ),
};
