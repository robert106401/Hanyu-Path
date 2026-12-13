import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK4_U21_WORDS } from '../../content/vocab/hsk4-u21';
import { COLORS, FONT } from '../../theme';
import { FamilyArt, FamilyMember, LiArt, RinaArt, WangArt } from '../characters';
import { Banknote, Bubble, House, INK, MoneyCoin, Place, Sparkle } from '../sceneKit';

/** Backdrop fills the 160×120 picture box with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.skySoft} />;
}

/** Label writes short Latin text or numbers inside a scene. */
function Label(props: { x: number; y: number; text: string; size?: number; color?: string }) {
  return (
    <SvgText
      x={props.x}
      y={props.y}
      fontSize={props.size ?? 14}
      fontWeight="900"
      fill={props.color ?? INK}
      textAnchor="middle"
      fontFamily={FONT.ui}
    >
      {props.text}
    </SvgText>
  );
}

/** Counter draws a bank service counter with a window and a red sign. */
function Counter(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={70} height={56} fill="#F4E9D8" stroke={INK} strokeWidth={2} />
      <Rect x={10} y={10} width={50} height={26} rx={3} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.6} />
      <Rect x={-6} y={40} width={82} height={10} fill="#C9A27A" stroke={INK} strokeWidth={1.8} />
      <Rect x={18} y={-14} width={34} height={12} rx={3} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Label x={35} y={-4} text="¥" size={10} color="#fff" />
    </G>
  );
}

/** Head draws a small round person seen from behind, used for queues. */
function Head(props: { x: number; y: number; color: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M-12 40 Q-12 16 0 16 Q12 16 12 40 Z" fill={props.color} stroke={INK} strokeWidth={1.6} />
      <Circle cx={0} cy={8} r={9} fill="#3A2A22" stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** BankCard draws a payment card with a chip. */
function BankCard(props: { x: number; y: number; rotate?: number; color?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Rect x={0} y={0} width={60} height={38} rx={5} fill={props.color ?? COLORS.sky} stroke={INK} strokeWidth={2} />
      <Rect x={8} y={10} width={12} height={9} rx={2} fill={COLORS.gold} stroke={INK} strokeWidth={1} />
      <Path d="M8 28 h36" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
    </G>
  );
}

/** Form draws a sheet with boxes and lines to fill in. */
function Form(props: { x: number; y: number; w?: number; h?: number; ticks?: boolean }) {
  const w = props.w ?? 56;
  const h = props.h ?? 72;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={w} height={h} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={0} y={0} width={w} height={12} rx={4} fill={COLORS.red} />
      {[22, 36, 50].map((y) => (
        <G key={y}>
          <Rect x={7} y={y - 6} width={8} height={8} fill="#fff" stroke={INK} strokeWidth={1.2} />
          {props.ticks && <Path d={`M8 ${y - 2} l3 3 l5 -6`} stroke={COLORS.jade} strokeWidth={2} fill="none" />}
          <Path d={`M20 ${y} h${w - 28}`} stroke={COLORS.lineEdge} strokeWidth={2} strokeLinecap="round" />
        </G>
      ))}
      <Path d={`M7 ${h - 10} h${w - 14}`} stroke={COLORS.lineEdge} strokeWidth={2} strokeLinecap="round" />
    </G>
  );
}

/** Parcel draws a taped cardboard box. */
function Parcel(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M0 14 L30 0 L60 14 L30 28 Z" fill="#E7B677" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M0 14 V50 L30 64 V28 Z" fill="#D29A57" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M60 14 V50 L30 64 V28 Z" fill="#C08546" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M15 7 L45 21 V32" stroke="#F4E3C5" strokeWidth={5} fill="none" />
    </G>
  );
}

/** Envelope draws a closed letter envelope. */
function Envelope(props: { x: number; y: number; color?: string; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Rect x={0} y={0} width={56} height={36} rx={3} fill={props.color ?? '#fff'} stroke={INK} strokeWidth={2} />
      <Path d="M0 0 L28 20 L56 0" stroke={INK} strokeWidth={2} fill="none" strokeLinejoin="round" />
      <Rect x={42} y={5} width={9} height={10} fill={COLORS.red} />
    </G>
  );
}

/** AirCon draws a wall air conditioner unit, with cold air lines when it works. */
function AirCon(props: { x: number; y: number; broken?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={80} height={26} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M8 18 h64" stroke={COLORS.lineEdge} strokeWidth={3} strokeLinecap="round" />
      {props.broken ? (
        <Path d="M60 32 l6 8 l-4 2 l6 8" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" />
      ) : (
        [16, 40, 64].map((x) => (
          <Path key={x} d={`M${x} 32 q-4 8 0 16`} stroke={COLORS.sky} strokeWidth={2.4} fill="none" strokeLinecap="round" />
        ))
      )}
    </G>
  );
}

/** Wrench draws a spanner, the repairman's tool. */
function Wrench(props: { x: number; y: number; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Path
        d="M-4 0 h8 v34 h-8 Z M-10 -14 a10 10 0 1 0 20 0 l-5 0 l0 6 l-10 0 l0 -6 Z"
        fill="#B8C2CC"
        stroke={INK}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
    </G>
  );
}

/** Worker draws a repairman in a cap and blue overalls, 100×100 like the main characters. */
function WorkerArt() {
  return (
    <G>
      <Path d="M16 100 Q18 74 50 72 Q82 74 84 100 Z" fill="#2F6FB0" />
      <Path d="M38 74 V100 M62 74 V100" stroke="#24578C" strokeWidth={5} />
      <Circle cx={50} cy={50} r={21} fill="#E2AA80" />
      <Path d="M28 44 Q30 22 50 22 Q70 22 72 44 Z" fill={COLORS.flame} stroke={INK} strokeWidth={1.6} />
      <Path d="M66 42 h16 q2 4 -2 5 h-16 Z" fill={COLORS.flame} stroke={INK} strokeWidth={1.4} />
      <Circle cx={43} cy={53} r={2.4} fill={INK} />
      <Circle cx={57} cy={53} r={2.4} fill={INK} />
      <Path d="M44 61 Q50 65 56 61" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
    </G>
  );
}

/** Door draws a flat's front door, optionally ajar. */
function Door(props: { x: number; y: number; open?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={44} height={86} fill="#5A3B22" stroke={INK} strokeWidth={2} />
      {props.open ? (
        <Path d="M0 0 L26 8 V94 L0 86 Z" fill="#A86E3F" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      ) : (
        <G>
          <Rect x={4} y={4} width={36} height={78} fill="#A86E3F" stroke={INK} strokeWidth={1.6} />
          <Circle cx={33} cy={46} r={3} fill={COLORS.gold} stroke={INK} strokeWidth={1} />
        </G>
      )}
    </G>
  );
}

/** Phone draws a smartphone whose screen shows the given content. */
function Phone(props: { x: number; y: number; children?: ReactNode }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={40} height={70} rx={7} fill={INK} />
      <Rect x={4} y={8} width={32} height={54} rx={2} fill="#fff" />
      <G transform="translate(4 8)">{props.children}</G>
    </G>
  );
}

/** Piggy draws a piggy bank with a coin slot. */
function Piggy(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M0 24 q0 -24 30 -24 q30 0 30 24 q0 22 -30 22 q-30 0 -30 -22 Z" fill="#F7A6C4" stroke={INK} strokeWidth={2} />
      <Rect x={22} y={-4} width={16} height={5} rx={2} fill={INK} />
      <Circle cx={46} cy={18} r={2.4} fill={INK} />
      <Path d="M58 22 q8 0 8 6" stroke={INK} strokeWidth={2} fill="none" />
      <Rect x={10} y={42} width={8} height={10} fill="#F7A6C4" stroke={INK} strokeWidth={1.6} />
      <Rect x={42} y={42} width={8} height={10} fill="#F7A6C4" stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** Arrow draws a thick arrow from one point to another. */
function Arrow(props: { x1: number; y1: number; x2: number; y2: number; color?: string }) {
  const angle = (Math.atan2(props.y2 - props.y1, props.x2 - props.x1) * 180) / Math.PI;
  const c = props.color ?? COLORS.jade;
  return (
    <G>
      <Path d={`M${props.x1} ${props.y1} L${props.x2} ${props.y2}`} stroke={c} strokeWidth={5} strokeLinecap="round" />
      <G transform={`translate(${props.x2} ${props.y2}) rotate(${angle})`}>
        <Path d="M0 0 l-12 -8 v16 Z" fill={c} />
      </G>
    </G>
  );
}

/** HSK4_U21_SCENES draws every word taught in HSK 4 unit 21 (running errands). */
export const HSK4_U21_SCENES: Record<keyof typeof HSK4_U21_WORDS, () => ReactNode> = {
  办事: () => (
    <G>
      <Backdrop />
      <Counter x={78} y={40} />
      <Place x={6} y={30} size={80}>
        <RinaArt />
      </Place>
      <Form x={92} y={56} w={30} h={30} />
    </G>
  ),
  排队: () => (
    <G>
      <Backdrop />
      <Counter x={84} y={44} />
      <Head x={70} y={66} color={COLORS.red} />
      <Head x={48} y={68} color={COLORS.jade} />
      <Head x={26} y={70} color="#1FA39A" />
      <Path d="M10 112 h140" stroke={INK} strokeWidth={2} strokeDasharray="5 5" />
    </G>
  ),
  存: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Banknote x={10} y={40} label="¥" />
      <Arrow x1={84} y1={60} x2={104} y2={60} />
      <Piggy x={106} y={40} />
      <Label x={136} y={30} text="+" size={22} color={COLORS.jadeEdge} />
    </G>
  ),
  取: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={14} y={20} width={60} height={86} rx={6} fill="#C9D6E8" stroke={INK} strokeWidth={2} />
      <Rect x={22} y={30} width={44} height={26} rx={3} fill={COLORS.sky} stroke={INK} strokeWidth={1.4} />
      <Rect x={26} y={74} width={36} height={6} rx={3} fill={INK} />
      <Banknote x={30} y={78} label="¥" rotate={10} />
      <Place x={92} y={34} size={70}>
        <LiArt />
      </Place>
    </G>
  ),
  办理: () => (
    <G>
      <Backdrop />
      <Counter x={20} y={48} />
      <BankCard x={94} y={44} rotate={-10} />
      <Sparkle x={150} y={36} r={7} />
      <Sparkle x={92} y={34} r={5} />
    </G>
  ),
  顺序: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      {['1', '2', '3'].map((n, i) => (
        <G key={n}>
          <Circle cx={30 + i * 50} cy={60} r={18} fill={i === 0 ? COLORS.red : '#fff'} stroke={INK} strokeWidth={2} />
          <Label x={30 + i * 50} y={67} text={n} size={20} color={i === 0 ? '#fff' : INK} />
        </G>
      ))}
      <Arrow x1={50} y1={60} x2={60} y2={60} color={INK} />
      <Arrow x1={100} y1={60} x2={110} y2={60} color={INK} />
    </G>
  ),
  表格: () => (
    <G>
      <Backdrop />
      <Form x={44} y={14} w={72} h={94} ticks />
      <Path d="M118 70 l14 -30 l6 3 l-14 30 l-8 4 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
    </G>
  ),
  表: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Form x={20} y={22} w={56} h={78} />
      <Circle cx={118} cy={60} r={26} fill="#fff" stroke={INK} strokeWidth={3} />
      <Path d="M118 60 V44 M118 60 L130 66" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Rect x={110} y={24} width={16} height={10} fill={COLORS.lineEdge} stroke={INK} strokeWidth={1.4} />
      <Rect x={110} y={86} width={16} height={10} fill={COLORS.lineEdge} stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  证明: () => (
    <G>
      <Backdrop />
      <Rect x={22} y={24} width={58} height={76} rx={6} fill="#7A2335" stroke={INK} strokeWidth={2} />
      <Circle cx={51} cy={56} r={12} fill="none" stroke={COLORS.gold} strokeWidth={3} />
      <Rect x={92} y={34} width={52} height={56} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Circle cx={108} cy={52} r={8} fill="#E2AA80" stroke={INK} strokeWidth={1.4} />
      <Path d="M100 74 h36 M100 82 h26" stroke={COLORS.lineEdge} strokeWidth={2.4} strokeLinecap="round" />
      <Circle cx={132} cy={52} r={8} fill="none" stroke={COLORS.red} strokeWidth={2.4} />
      <Path d="M128 52 l3 3 l5 -6" stroke={COLORS.red} strokeWidth={2} fill="none" />
    </G>
  ),
  会员: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <BankCard x={50} y={36} color={COLORS.gold} />
      <Path d="M80 48 l4 8 l9 1 l-7 6 l2 9 l-8 -5 l-8 5 l2 -9 l-7 -6 l9 -1 Z" fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Place x={4} y={46} size={56}>
        <RinaArt />
      </Place>
      <Sparkle x={124} y={30} r={7} />
    </G>
  ),
  费: () => (
    <G>
      <Backdrop />
      <Rect x={28} y={18} width={64} height={86} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M48 30 l-6 14 h8 l-4 14 l14 -18 h-8 l6 -10 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
      <Path d="M38 72 h44 M38 82 h30" stroke={COLORS.lineEdge} strokeWidth={2.4} strokeLinecap="round" />
      <MoneyCoin x={118} y={70} label="¥" r={22} />
    </G>
  ),
  费用: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={20} y={16} width={70} height={92} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      {[32, 48, 64].map((y) => (
        <G key={y}>
          <Path d={`M30 ${y} h30`} stroke={COLORS.lineEdge} strokeWidth={2.4} strokeLinecap="round" />
          <Label x={76} y={y + 4} text="¥" size={11} />
        </G>
      ))}
      <Path d="M28 78 h54" stroke={INK} strokeWidth={2} />
      <Label x={56} y={96} text="¥ 300" size={14} color={COLORS.red} />
      <MoneyCoin x={122} y={56} label="¥" r={18} />
      <MoneyCoin x={130} y={86} label="¥" r={14} />
    </G>
  ),
  寄: () => (
    <G>
      <Backdrop />
      <Parcel x={14} y={40} />
      <Arrow x1={82} y1={70} x2={108} y2={70} color={COLORS.red} />
      <House x={112} y={40} scale={0.55} heart />
    </G>
  ),
  数: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      {[0, 1, 2, 3].map((i) => (
        <G key={i}>
          <Rect x={18 + i * 22} y={50} width={16} height={50} rx={2} fill={[COLORS.red, COLORS.sky, COLORS.jade, COLORS.gold][i]} stroke={INK} strokeWidth={1.6} />
          <Label x={26 + i * 22} y={42} text={String(i + 1)} size={13} />
        </G>
      ))}
      <Place x={104} y={44} size={56}>
        <LiArt />
      </Place>
    </G>
  ),
  数量: () => (
    <G>
      <Backdrop />
      <Parcel x={20} y={36} scale={0.8} />
      <Parcel x={56} y={50} scale={0.8} />
      <Bubble x={100} y={20} w={46} label="× 2" />
    </G>
  ),
  算: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={44} y={14} width={72} height={94} rx={8} fill="#4A4552" stroke={INK} strokeWidth={2} />
      <Rect x={52} y={22} width={56} height={22} rx={3} fill="#C9E7C0" />
      <Label x={96} y={39} text="120" size={14} />
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <Rect key={`${r}${c}`} x={54 + c * 18} y={52 + r * 17} width={14} height={12} rx={3} fill={c === 2 && r === 2 ? COLORS.red : '#fff'} />
        )),
      )}
    </G>
  ),
  说明: () => (
    <G>
      <Backdrop />
      <Place x={4} y={34} size={78}>
        <WangArt />
      </Place>
      <Parcel x={96} y={58} scale={0.7} />
      <Bubble x={80} y={14} w={66} label="1 · 2 · 3" />
    </G>
  ),
  说明书: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={26} y={20} width={60} height={84} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={36} y={30} width={40} height={24} rx={3} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.4} />
      <Path d="M36 64 h40 M36 74 h40 M36 84 h28" stroke={COLORS.lineEdge} strokeWidth={2.4} strokeLinecap="round" />
      <Phone x={100} y={30} />
    </G>
  ),
  通知: () => (
    <G>
      <Backdrop />
      <Rect x={30} y={14} width={100} height={78} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={30} y={14} width={100} height={16} rx={4} fill={COLORS.red} />
      <Label x={80} y={27} text="!" size={14} color="#fff" />
      <Path d="M42 44 h76 M42 56 h76 M42 68 h50" stroke={COLORS.lineEdge} strokeWidth={2.6} strokeLinecap="round" />
      <Circle cx={36} cy={14} r={4} fill={COLORS.gold} stroke={INK} strokeWidth={1.2} />
      <Circle cx={124} cy={14} r={4} fill={COLORS.gold} stroke={INK} strokeWidth={1.2} />
      <AirCon x={40} y={98} />
    </G>
  ),
  师傅: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={30} y={20} size={96}>
        <WorkerArt />
      </Place>
      <Wrench x={130} y={70} rotate={20} />
    </G>
  ),
  上门: () => (
    <G>
      <Backdrop />
      <Door x={98} y={24} open />
      <Place x={20} y={30} size={80}>
        <WorkerArt />
      </Place>
      <Arrow x1={84} y1={104} x2={110} y2={104} color={COLORS.red} />
    </G>
  ),
  麻烦: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={2} y={36} size={76}>
        <RinaArt />
      </Place>
      <AirCon x={74} y={20} broken />
      <Place x={96} y={58} size={60}>
        <WorkerArt />
      </Place>
      <Bubble x={20} y={6} w={40} label="?" />
    </G>
  ),
  打扰: () => (
    <G>
      <Backdrop />
      <Place x={80} y={36} size={76}>
        <WangArt />
      </Place>
      <Rect x={96} y={96} width={60} height={8} fill="#C9A27A" />
      <Place x={4} y={40} size={72} flip>
        <RinaArt />
      </Place>
      <Bubble x={26} y={10} w={42} label="..." />
    </G>
  ),
  不必: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={4} y={34} size={76}>
        <LiArt />
      </Place>
      <Circle cx={118} cy={56} r={26} fill="#fff" stroke={INK} strokeWidth={2.4} />
      <Path d="M108 44 v8 M128 44 v8 M106 64 q12 10 24 0" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Bubble x={92} y={86} w={52} label="OK" color={COLORS.jade} />
    </G>
  ),
  收入: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={4} y={34} size={78}>
        <FamilyArt member={FamilyMember.Mum} />
      </Place>
      <Banknote x={84} y={30} label="¥" rotate={-8} />
      <Banknote x={90} y={58} label="¥" rotate={6} />
      <Arrow x1={130} y1={24} x2={130} y2={4} />
    </G>
  ),
  省: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Piggy x={20} y={50} />
      <MoneyCoin x={50} y={30} label="¥" r={14} />
      <Bowl x={110} y={64} />
      <Sparkle x={140} y={36} r={7} />
    </G>
  ),
  剩: () => (
    <G>
      <Backdrop />
      <Rect x={30} y={50} width={100} height={50} rx={6} fill="#C08546" stroke={INK} strokeWidth={2} />
      <Banknote x={46} y={56} label="¥" />
      <Path d="M30 50 l12 -24 h76 l12 24" fill="#E7B677" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Bubble x={98} y={10} w={50} label="1/5" />
    </G>
  ),
  回信: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Envelope x={10} y={30} color="#FFE6E1" rotate={-8} />
      <Arrow x1={70} y1={70} x2={90} y2={70} color={COLORS.red} />
      <Envelope x={94} y={52} />
      <Path d="M100 40 l14 -30 l6 3 l-14 30 l-8 4 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
    </G>
  ),
};

/** Bowl draws a rice bowl with steam, for cooking at home to save money. */
function Bowl(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M-24 0 h48 q-4 26 -24 26 q-20 0 -24 -26 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M-20 0 q20 -14 40 0 Z" fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Path d="M-8 -14 q-4 -6 0 -12 M6 -14 q-4 -6 0 -12" stroke={COLORS.lineEdge} strokeWidth={2} fill="none" strokeLinecap="round" />
    </G>
  );
}
