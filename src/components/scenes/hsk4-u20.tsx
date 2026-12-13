import type { ReactNode } from 'react';
import { Circle, G, Path, Rect } from 'react-native-svg';
import type { HSK4_U20_WORDS } from '../../content/vocab/hsk4-u20';
import { COLORS } from '../../theme';
import { Arrow, Backdrop, Hair, Heart, Label, Mark, Mood, Person, ThoughtBubble } from '../familyKit';
import { INK, Sparkle } from '../sceneKit';

const TEACHER = { shirt: COLORS.red, glasses: true } as const;
const KID = { shirt: COLORS.jade } as const;
const GIRL = { shirt: COLORS.gold, hair: Hair.Pigtails, hairColor: '#3A2A22' } as const;

/** Arm draws a simple arm as a thick rounded line from shoulder to hand. */
function Arm(props: { d: string }) {
  return <Path d={props.d} stroke="#EDBE98" strokeWidth={5} strokeLinecap="round" fill="none" />;
}

/** Board draws a classroom board with chalk lines. */
function Board(props: { x: number; y: number; w: number; h: number }) {
  return (
    <G>
      <Rect x={props.x} y={props.y} width={props.w} height={props.h} rx={4} fill="#2F6B4F" stroke="#8B5A2B" strokeWidth={4} />
      <Path d={`M${props.x + 10} ${props.y + 14} h${props.w * 0.5} M${props.x + 10} ${props.y + 26} h${props.w * 0.7} M${props.x + 10} ${props.y + 38} h${props.w * 0.4}`} stroke="#fff" strokeWidth={2.4} strokeLinecap="round" />
    </G>
  );
}

/** Speech draws a rounded speech bubble with a tail pointing down-left or down-right. */
function Speech(props: { x: number; y: number; w: number; h: number; right?: boolean; color?: string; children?: ReactNode }) {
  const tx = props.right ? props.x + props.w - 14 : props.x + 14;
  const dir = props.right ? 1 : -1;
  return (
    <G>
      <Path d={`M${tx - 5 * dir} ${props.y + props.h - 2} l${6 * dir} 12 l${6 * dir} -12 Z`} fill={props.color ?? '#fff'} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Rect x={props.x} y={props.y} width={props.w} height={props.h} rx={10} fill={props.color ?? '#fff'} stroke={INK} strokeWidth={1.6} />
      {props.children}
    </G>
  );
}

/** Phone draws a smartphone. */
function Phone(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={-14} y={-24} width={28} height={48} rx={5} fill={INK} />
      <Rect x={-11} y={-19} width={22} height={36} rx={2} fill={COLORS.sky} />
      <Circle cx={0} cy={20} r={2} fill="#fff" />
    </G>
  );
}

/** Badge draws a round rosette with a ribbon. */
function Badge(props: { x: number; y: number; color: string; children?: ReactNode }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M-14 16 l-6 26 l12 -6 l6 10 l4 -28 M14 16 l6 26 l-12 -6 l-6 10 l-4 -28" fill={props.color} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Circle r={26} fill={props.color} stroke={INK} strokeWidth={2} />
      <Circle r={18} fill="#fff" stroke={INK} strokeWidth={1.4} />
      {props.children}
    </G>
  );
}

/** HSK4_U20_SCENES draws every word taught in HSK 4 unit 20 (Views on education). */
export const HSK4_U20_SCENES: Record<keyof typeof HSK4_U20_WORDS, () => ReactNode> = {
  教育: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Board x={62} y={10} w={88} h={56} />
      <Person x={40} y={116} h={98} {...TEACHER} />
      <Arm d="M52 60 L72 40" />
      <Person x={110} y={116} h={42} {...KID} />
      <Person x={136} y={116} h={42} {...GIRL} />
    </G>
  ),
  严格: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Person x={50} y={116} h={100} shirt="#3E7CC4" mood={Mood.Angry} />
      <Arm d="M62 58 L84 40" />
      <Path d="M84 40 v-10" stroke="#EDBE98" strokeWidth={4} strokeLinecap="round" />
      <Person x={118} y={116} h={50} {...KID} mood={Mood.Calm} />
      <Circle cx={128} cy={30} r={16} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Path d="M128 30 v-10 M128 30 l8 0" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    </G>
  ),
  允许: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Person x={38} y={116} h={96} shirt="#3E7CC4" mood={Mood.Smile} />
      <Rect x={84} y={30} width={44} height={84} fill="#B5773C" stroke={INK} strokeWidth={2} />
      <Path d="M128 30 l20 8 v84 l-20 -8 Z" fill="#D9A066" stroke={INK} strokeWidth={2} />
      <Person x={104} y={114} h={46} {...KID} mood={Mood.Laugh} />
      <Mark x={64} y={24} good r={14} />
    </G>
  ),
  规定: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={20} y={12} width={74} height={96} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={20} y={12} width={74} height={16} rx={6} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      {[42, 60, 78, 96].map((y) => (
        <G key={y}>
          <Circle cx={32} cy={y} r={3} fill={COLORS.red} />
          <Path d={`M40 ${y} h44`} stroke={COLORS.lineEdge} strokeWidth={4} strokeLinecap="round" />
        </G>
      ))}
      <Phone x={124} y={62} />
      <Circle cx={124} cy={62} r={30} fill="none" stroke={COLORS.bad} strokeWidth={5} />
      <Path d="M103 83 L145 41" stroke={COLORS.bad} strokeWidth={5} strokeLinecap="round" />
    </G>
  ),
  耐心: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Person x={44} y={116} h={98} {...TEACHER} mood={Mood.Smile} />
      <Person x={88} y={116} h={46} {...GIRL} mood={Mood.Sad} />
      <G transform="translate(130 56)">
        <Path d="M-14 -30 h28 M-14 30 h28 M-11 -30 Q-11 -6 0 0 Q-11 6 -11 30 M11 -30 Q11 -6 0 0 Q11 6 11 30" stroke={INK} strokeWidth={2.2} fill="none" />
        <Path d="M-8 -20 h16 L0 -4 Z M-8 26 Q0 14 8 26 Z" fill={COLORS.gold} />
      </G>
      <Heart x={66} y={30} size={14} />
    </G>
  ),
  态度: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Person x={46} y={112} h={88} {...GIRL} mood={Mood.Smile} />
      <Rect x={20} y={76} width={56} height={6} rx={2} fill="#C8955A" stroke={INK} strokeWidth={1.4} />
      <Mark x={46} y={18} good />
      <G transform="rotate(14 116 112)">
        <Person x={116} y={112} h={84} {...KID} mood={Mood.Sleep} />
      </G>
      <Rect x={90} y={76} width={56} height={6} rx={2} fill="#C8955A" stroke={INK} strokeWidth={1.4} />
      <Mark x={124} y={18} good={false} />
    </G>
  ),
  好处: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      {[0, 1, 2].map((i) => (
        <Rect key={i} x={30} y={92 - i * 16} width={60} height={14} rx={3} fill={[COLORS.sky, COLORS.red, COLORS.gold][i]} stroke={INK} strokeWidth={1.6} />
      ))}
      <Arrow x1={120} y1={100} x2={120} y2={30} color={COLORS.jade} />
      <Heart x={60} y={34} size={22} />
      <Sparkle x={140} y={28} r={7} />
    </G>
  ),
  坏处: () => (
    <G>
      <Backdrop color={COLORS.badSoft} />
      <Person x={40} y={116} h={92} {...KID} mood={Mood.Sad} />
      <Phone x={72} y={70} />
      <Arrow x1={122} y1={24} x2={122} y2={96} color={COLORS.bad} />
      <Label x={60} y={30} text="z" size={16} color={COLORS.muted} />
    </G>
  ),
  优点: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Badge x={80} y={52} color={COLORS.gold}>
        <Path d="M-8 0 h16 M0 -8 v16" stroke={COLORS.jade} strokeWidth={5} strokeLinecap="round" />
      </Badge>
      <Sparkle x={34} y={30} r={8} />
      <Sparkle x={128} y={26} r={6} />
    </G>
  ),
  缺点: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Badge x={80} y={52} color="#B9B4C0">
        <Path d="M-8 0 h16" stroke={COLORS.bad} strokeWidth={5} strokeLinecap="round" />
      </Badge>
      <Path d="M92 30 l-6 10 l6 6 l-4 10" stroke={INK} strokeWidth={1.8} fill="none" />
    </G>
  ),
  性格: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person x={80} y={116} h={98} shirt={COLORS.sky} />
      <ThoughtBubble x={8} y={10} w={40} h={30}>
        <Circle cx={28} cy={25} r={8} fill={COLORS.gold} stroke={INK} strokeWidth={1.2} />
      </ThoughtBubble>
      <ThoughtBubble x={112} y={10} w={40} h={30}>
        <Heart x={132} y={26} size={14} />
      </ThoughtBubble>
      <ThoughtBubble x={112} y={58} w={40} h={30}>
        <Path d="M134 64 l-6 10 h6 l-4 10" stroke={COLORS.flame} strokeWidth={2.4} fill="none" />
      </ThoughtBubble>
    </G>
  ),
  方面: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Circle cx={80} cy={60} r={44} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M80 60 L80 16 A44 44 0 0 1 118 82 Z" fill={COLORS.flame} stroke={INK} strokeWidth={2} />
      <Path d="M80 60 L118 82 A44 44 0 0 1 42 82 Z" fill={COLORS.skySoft} stroke={INK} strokeWidth={2} />
      <Path d="M80 60 L42 82 A44 44 0 0 1 80 16 Z" fill={COLORS.jadeSoft} stroke={INK} strokeWidth={2} />
      <Sparkle x={98} y={42} r={7} color="#fff" />
    </G>
  ),
  诚实: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Person x={64} y={116} h={98} {...GIRL} mood={Mood.Smile} />
      <Heart x={64} y={64} size={16} />
      <Arm d="M56 58 L62 66" />
      <Mark x={122} y={46} good r={18} />
    </G>
  ),
  勇敢: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M58 52 L40 114 h44 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Person x={64} y={116} h={96} {...KID} mood={Mood.Laugh} />
      <Path d="M92 50 h28 v20 q0 22 -14 30 q-14 -8 -14 -30 Z" fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Path d="M106 58 v30 M96 70 h20" stroke={COLORS.red} strokeWidth={3} />
      <Sparkle x={130} y={24} r={8} />
    </G>
  ),
  礼貌: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <G transform="rotate(-18 50 116)">
        <Person x={50} y={116} h={80} {...KID} mood={Mood.Smile} />
      </G>
      <Person x={118} y={116} h={98} {...TEACHER} mood={Mood.Smile} />
      <Sparkle x={86} y={30} r={7} />
    </G>
  ),
  尊重: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Person x={44} y={116} h={86} shirt={COLORS.sky} mood={Mood.Smile} />
      <Arm d="M56 62 L76 70" />
      <Person x={118} y={116} h={84} shirt="#8B5A2B" hair={Hair.Bald} hairColor="#CCC5BA" glasses mood={Mood.Laugh} />
      <Path d="M140 116 V66 q0 -8 -8 -8" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Heart x={82} y={30} size={18} />
    </G>
  ),
  责任: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Person x={60} y={116} h={92} shirt={COLORS.jade} hair={Hair.Long} hairColor="#3A2A22" />
      <Person x={104} y={116} h={50} shirt={COLORS.gold} />
      <Arm d="M72 70 L96 84" />
      <Path d="M118 14 h28 v18 q0 18 -14 26 q-14 -8 -14 -26 Z" fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Path d="M124 34 l6 6 l10 -12" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  理解: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Person x={36} y={116} h={84} {...GIRL} mood={Mood.Smile} />
      <Person x={124} y={116} h={86} {...KID} mood={Mood.Smile} />
      <ThoughtBubble x={14} y={8} w={42} h={28}>
        <Heart x={35} y={22} size={14} />
      </ThoughtBubble>
      <ThoughtBubble x={102} y={8} w={42} h={28}>
        <Heart x={123} y={22} size={14} />
      </ThoughtBubble>
      <Path d="M58 22 h42" stroke={COLORS.jade} strokeWidth={3} strokeDasharray="4 4" />
      <Mark x={80} y={58} good r={12} />
    </G>
  ),
  看法: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M20 60 Q50 24 80 60 Q50 96 20 60 Z" fill="#fff" stroke={INK} strokeWidth={2.4} />
      <Circle cx={50} cy={60} r={14} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Circle cx={50} cy={60} r={6} fill={INK} />
      <Speech x={92} y={22} w={56} h={40} right={false}>
        <Path d="M104 36 h32 M104 48 h22" stroke={COLORS.lineEdge} strokeWidth={4} strokeLinecap="round" />
      </Speech>
    </G>
  ),
  意见: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Person x={50} y={116} h={92} {...GIRL} />
      <Arm d="M60 60 L70 30" />
      <Speech x={84} y={20} w={62} h={40}>
        <Circle cx={115} cy={38} r={10} fill="#FFE27A" stroke={INK} strokeWidth={1.4} />
        <Rect x={110} y={47} width={10} height={6} rx={1} fill="#B9B4C0" />
      </Speech>
    </G>
  ),
  交流: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Person x={30} y={116} h={84} shirt="#F7A23B" hair={Hair.Hijab} hairColor="#1FA39A" />
      <Person x={130} y={116} h={86} shirt={COLORS.sky} />
      <Speech x={44} y={10} w={50} h={28}>
        <Path d="M54 24 h30" stroke={COLORS.jade} strokeWidth={4} strokeLinecap="round" />
      </Speech>
      <Speech x={70} y={46} w={50} h={28} right>
        <Path d="M80 60 h30" stroke={COLORS.sky} strokeWidth={4} strokeLinecap="round" />
      </Speech>
    </G>
  ),
  反对: () => (
    <G>
      <Backdrop color={COLORS.badSoft} />
      <Person x={66} y={116} h={98} shirt="#3E7CC4" mood={Mood.Angry} />
      <Arm d="M52 62 L80 48" />
      <Arm d="M80 62 L52 48" />
      <Mark x={124} y={44} good={false} r={20} />
    </G>
  ),
  相反: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Arrow x1={30} y1={40} x2={130} y2={40} color={COLORS.jade} />
      <Arrow x1={130} y1={80} x2={30} y2={80} color={COLORS.red} />
      <Circle cx={80} cy={40} r={6} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Circle cx={80} cy={80} r={6} fill="#fff" stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  对于: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={92} y={26} width={56} height={68} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Label x={120} y={74} text="?" size={40} color={COLORS.sky} />
      <Person x={34} y={116} h={92} shirt={COLORS.flame} />
      <Arrow x1={50} y1={56} x2={86} y2={58} color={COLORS.flame} />
    </G>
  ),
  与: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Person x={50} y={116} h={92} {...TEACHER} />
      <Person x={110} y={116} h={90} shirt="#3E7CC4" />
      <Arm d="M62 70 L78 76 L98 70" />
      <Circle cx={80} cy={26} r={14} fill={COLORS.jade} stroke={INK} strokeWidth={1.8} />
      <Path d="M72 26 h16 M80 18 v16" stroke="#fff" strokeWidth={3.4} strokeLinecap="round" />
    </G>
  ),
  同样: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person x={36} y={116} h={86} shirt={COLORS.sky} mood={Mood.Smile} />
      <Person x={124} y={116} h={86} shirt={COLORS.flame} mood={Mood.Smile} />
      <Heart x={36} y={14} size={18} />
      <Heart x={124} y={14} size={18} />
      <Path d="M68 52 h24 M68 64 h24" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    </G>
  ),
  相同: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M30 90 L50 34 L70 90 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M90 90 L110 34 L130 90 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M74 58 h12 M74 68 h12" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Mark x={80} y={24} good r={12} />
    </G>
  ),
  脾气: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Person x={64} y={116} h={96} shirt="#3E7CC4" mood={Mood.Angry} />
      <Path d="M44 24 q-6 -8 0 -14 M64 18 q-6 -8 0 -14 M84 24 q-6 -8 0 -14" stroke="#B9B4C0" strokeWidth={3} fill="none" strokeLinecap="round" />
      <Rect x={114} y={20} width={14} height={70} rx={7} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={117} y={36} width={8} height={52} rx={4} fill={COLORS.red} />
      <Circle cx={121} cy={94} r={10} fill={COLORS.red} stroke={INK} strokeWidth={2} />
    </G>
  ),
};
