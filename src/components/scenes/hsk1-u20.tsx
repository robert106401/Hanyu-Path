import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK1_U20_WORDS } from '../../content/vocab/hsk1-u20';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt, WangArt } from '../characters';
import { Bubble, Hand, House, INK, Place, Sparkle } from '../sceneKit';

/** Backdrop fills the scene with a soft colour, the base of most drawings in this unit. */
function Backdrop(props: { fill: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.fill} />;
}

/** Mark draws a big tick or cross badge for right and wrong. */
function Mark(props: { x: number; y: number; ok: boolean; r?: number }) {
  const r = props.r ?? 22;
  const k = r / 22;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${k})`}>
      <Circle cx={0} cy={3} r={22} fill={props.ok ? COLORS.jadeEdge : COLORS.badEdge} />
      <Circle cx={0} cy={0} r={22} fill={props.ok ? COLORS.jade : COLORS.bad} stroke={INK} strokeWidth={2} />
      <Path
        d={props.ok ? 'M-10 0 l7 7 l13 -14' : 'M-8 -8 l16 16 M8 -8 l-16 16'}
        stroke="#fff"
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  );
}

/** Sum draws a small arithmetic card, used to show a right or wrong answer. */
function Sum(props: { answer: string }) {
  return (
    <G>
      <Rect x={14} y={30} width={88} height={56} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <SvgText x={58} y={66} fontSize={24} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        {`1+1=${props.answer}`}
      </SvgText>
    </G>
  );
}

/** Ticket draws a paper ticket with a torn stub; the icon names what it is for. */
function Ticket(props: { x: number; y: number; color: string; icon?: 'plane' | 'door' | 'none'; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Path
        d="M0 0 h96 v16 a6 6 0 0 0 0 12 v16 h-96 v-16 a6 6 0 0 0 0 -12 Z"
        fill={props.color}
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Path d="M70 4 v36" stroke={INK} strokeWidth={1.6} strokeDasharray="3 3" />
      <Path d="M12 30 h44 M12 36 h30" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" />
      {props.icon === 'plane' && (
        <Path d="M14 18 l30 -6 l4 2 l-12 6 l8 6 l-3 2 l-10 -4 l-12 4 Z" fill="#fff" stroke={INK} strokeWidth={1.2} />
      )}
      {props.icon === 'door' && <Rect x={22} y={6} width={14} height={18} rx={2} fill="#fff" stroke={INK} strokeWidth={1.2} />}
      <Circle cx={83} cy={22} r={6} fill="#fff" stroke={INK} strokeWidth={1.4} />
    </G>
  );
}

/** Plane draws a small passenger plane flying to the right. */
function Plane(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M0 0 q0 -8 10 -8 h46 q12 0 16 8 q-4 8 -16 8 h-46 q-10 0 -10 -8 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M24 -2 l14 -20 h8 l-6 20 Z M24 4 l12 18 h8 l-4 -18 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      <Path d="M0 0 l-4 -14 h7 l8 10 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      {[46, 52, 58].map((x) => (
        <Circle key={x} cx={x} cy={-2} r={1.8} fill={COLORS.sky} />
      ))}
    </G>
  );
}

/** Gift draws a wrapped present with a bow. */
function Gift(props: { x: number; y: number; scale?: number; color?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={0} y={10} width={40} height={32} rx={3} fill={props.color ?? COLORS.red} stroke={INK} strokeWidth={2} />
      <Rect x={-3} y={4} width={46} height={10} rx={3} fill={props.color ?? COLORS.red} stroke={INK} strokeWidth={2} />
      <Rect x={17} y={4} width={6} height={38} fill={COLORS.gold} />
      <Path d="M20 4 q-14 -14 -16 -2 q4 6 16 2 q12 -16 16 -2 q-4 6 -16 2" fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
    </G>
  );
}

/** Calendar draws a small month grid with a run of days marked off as a break. */
function HolidayCalendar() {
  return (
    <G>
      <Rect x={28} y={20} width={104} height={86} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M28 28 a8 8 0 0 1 8 -8 h88 a8 8 0 0 1 8 8 v10 h-104 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} />
      {Array.from({ length: 15 }, (_, i) => {
        const col = i % 5;
        const row = Math.floor(i / 5);
        const off = row === 1 && col > 0;
        return (
          <Rect
            key={i}
            x={38 + col * 18}
            y={46 + row * 18}
            width={14}
            height={14}
            rx={3}
            fill={off ? COLORS.jade : COLORS.locked}
            stroke={INK}
            strokeWidth={1}
          />
        );
      })}
    </G>
  );
}

/** Weight draws a gym kettlebell-style weight. */
function Weight(props: { x: number; y: number; label: string; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M12 10 a14 14 0 0 1 28 0" stroke={INK} strokeWidth={6} fill="none" />
      <Path d="M4 24 q0 -14 22 -14 q22 0 22 14 v14 q0 10 -10 10 h-24 q-10 0 -10 -10 Z" fill={INK} />
      <SvgText x={26} y={38} fontSize={12} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.ui}>
        {props.label}
      </SvgText>
    </G>
  );
}

/** HSK1_U20_SCENES draws every word taught in HSK 1 unit 20 (Rina's birthday party). */
export const HSK1_U20_SCENES: Record<keyof typeof HSK1_U20_WORDS, () => ReactNode> = {
  对: () => (
    <G>
      <Backdrop fill={COLORS.jadeSoft} />
      <Sum answer="2" />
      <Mark x={128} y={58} ok />
    </G>
  ),
  不对: () => (
    <G>
      <Backdrop fill={COLORS.badSoft} />
      <Sum answer="3" />
      <Mark x={128} y={58} ok={false} />
    </G>
  ),
  错: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Rect x={20} y={14} width={76} height={92} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M32 34 h40 M32 54 h48 M32 74 h36" stroke={COLORS.lineEdge} strokeWidth={3} strokeLinecap="round" />
      <Path d="M80 28 l10 10 M90 28 l-10 10" stroke={COLORS.bad} strokeWidth={3.4} strokeLinecap="round" />
      <Ellipse cx={52} cy={54} rx={30} ry={9} fill="none" stroke={COLORS.bad} strokeWidth={2.6} />
      <Mark x={126} y={74} ok={false} r={18} />
    </G>
  ),
  行: () => (
    <G>
      <Place x={6} y={22} size={98}>
        <LiArt />
      </Place>
      <G transform="translate(122 62)">
        <Circle cx={0} cy={0} r={26} fill={COLORS.jadeSoft} />
        <Circle cx={-8} cy={-4} r={9} fill="none" stroke={INK} strokeWidth={4} />
        <Path d="M0 -4 v-22 M6 -2 v-20 M12 0 v-16" stroke="#F3CFAE" strokeWidth={6} strokeLinecap="round" />
        <Path d="M0 -4 v-22 M6 -2 v-20 M12 0 v-16" stroke={INK} strokeWidth={1.4} strokeLinecap="round" opacity={0.4} />
      </G>
      <Sparkle x={148} y={22} r={5} />
    </G>
  ),
  干: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Place x={6} y={24} size={96}>
        <RinaArt />
      </Place>
      <G transform="translate(102 40) rotate(30)">
        <Rect x={0} y={0} width={10} height={54} rx={4} fill="#8B5A2B" stroke={INK} strokeWidth={1.6} />
        <Path d="M-14 50 h38 l-4 22 h-30 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      </G>
      <Path d="M112 104 q10 -6 20 0" stroke={COLORS.muted} strokeWidth={2} fill="none" strokeLinecap="round" />
    </G>
  ),
  干什么: () => (
    <G>
      <Place x={4} y={24} size={96}>
        <LiArt />
      </Place>
      <Bubble x={88} y={14} w={60} label="?" color={COLORS.sky} />
      <Gift x={104} y={64} scale={0.9} />
    </G>
  ),
  事: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Rect x={26} y={12} width={108} height={96} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={60} y={6} width={40} height={14} rx={5} fill={COLORS.muted} stroke={INK} strokeWidth={1.6} />
      {[38, 62, 86].map((y, i) => (
        <G key={y}>
          <Circle cx={44} cy={y} r={7} fill={i === 0 ? COLORS.red : COLORS.locked} stroke={INK} strokeWidth={1.4} />
          <Path d={`M58 ${y} h${56 - i * 10}`} stroke={COLORS.lineEdge} strokeWidth={4} strokeLinecap="round" />
        </G>
      ))}
    </G>
  ),
  是不是: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Mark x={44} y={58} ok r={24} />
      <SvgText x={80} y={68} fontSize={28} fontWeight="900" fill={COLORS.muted} textAnchor="middle" fontFamily={FONT.ui}>
        ?
      </SvgText>
      <Mark x={116} y={58} ok={false} r={24} />
    </G>
  ),
  有的: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Circle key={i} cx={28 + i * 26} cy={60} r={11} fill={i < 2 ? COLORS.red : '#fff'} stroke={INK} strokeWidth={2} />
      ))}
      <Path d="M14 80 h52" stroke={COLORS.red} strokeWidth={4} strokeLinecap="round" />
      <Path d="M80 80 h68" stroke={COLORS.muted} strokeWidth={4} strokeLinecap="round" />
    </G>
  ),
  有些: () => (
    <G>
      <Backdrop fill={COLORS.jadeSoft} />
      {Array.from({ length: 10 }, (_, i) => (
        <Rect
          key={i}
          x={20 + (i % 5) * 26}
          y={34 + Math.floor(i / 5) * 30}
          width={18}
          height={22}
          rx={4}
          fill={[1, 3, 6].includes(i) ? COLORS.sky : '#fff'}
          stroke={INK}
          strokeWidth={1.8}
        />
      ))}
    </G>
  ),
  有一些: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Ellipse cx={80} cy={92} rx={50} ry={10} fill="#C98B52" stroke={INK} strokeWidth={2} />
      {[60, 76, 92, 68, 84].map((x, i) => (
        <Circle key={i} cx={x} cy={i < 3 ? 80 : 68} r={9} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      ))}
    </G>
  ),
  得到: () => (
    <G>
      <Place x={4} y={22} size={98}>
        <RinaArt />
      </Place>
      <Gift x={104} y={56} />
      <Hand x={110} y={104} rotate={-90} color="#E9B48C" />
      <Sparkle x={148} y={40} r={6} />
      <Sparkle x={100} y={40} r={4} />
    </G>
  ),
  动作: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Circle cx={80} cy={26} r={12} fill="#F3CFAE" stroke={INK} strokeWidth={2} />
      <Path
        d="M80 38 v32 M80 46 l-26 -16 M80 46 l26 -16 M80 70 l-20 30 M80 70 l22 28"
        stroke={INK}
        strokeWidth={6}
        strokeLinecap="round"
      />
      <Path d="M80 38 v32" stroke={COLORS.sky} strokeWidth={10} strokeLinecap="round" />
      <Path d="M40 24 q-6 6 0 12 M120 24 q6 6 0 12" stroke={COLORS.muted} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </G>
  ),
  开: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Rect x={50} y={14} width={60} height={96} rx={3} fill="#5B3A1E" stroke={INK} strokeWidth={2} />
      <Path d="M50 14 L22 22 V102 L50 110 Z" fill="#D9A066" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Circle cx={28} cy={64} r={3} fill={INK} />
      <Path d="M50 14 h60 v96 h-60" fill="#FFF3D6" opacity={0.85} />
      <Path d="M120 50 l14 -8 M122 64 h16 M120 78 l14 8" stroke={COLORS.gold} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  话: () => (
    <G>
      <Place x={4} y={30} size={90}>
        <WangArt />
      </Place>
      <Bubble x={80} y={14} w={70} label="……" />
      <Bubble x={88} y={56} w={56} label="……" color={COLORS.sky} />
    </G>
  ),
  门票: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Path d="M26 104 v-52 a28 28 0 0 1 56 0 v52" fill={COLORS.skySoft} stroke={INK} strokeWidth={2.4} />
      <Path d="M18 104 h72" stroke={INK} strokeWidth={2.4} />
      <Ticket x={46} y={60} color={COLORS.red} icon="door" rotate={-10} />
    </G>
  ),
  票: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Ticket x={32} y={38} color={COLORS.flame} icon="none" rotate={-6} />
    </G>
  ),
  机票: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Plane x={78} y={26} scale={0.9} />
      <Ticket x={30} y={58} color={COLORS.sky} icon="plane" rotate={-4} />
    </G>
  ),
  放假: () => (
    <G>
      <Backdrop fill={COLORS.jadeSoft} />
      <HolidayCalendar />
      <Circle cx={134} cy={22} r={13} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Sparkle x={20} y={100} r={6} />
    </G>
  ),
  请假: () => (
    <G>
      <Place x={4} y={30} size={88}>
        <LiArt />
      </Place>
      <Place x={76} y={20} size={86} flip>
        <WangArt />
      </Place>
      <G transform="translate(70 70) rotate(-8)">
        <Rect x={0} y={0} width={30} height={38} rx={3} fill="#fff" stroke={INK} strokeWidth={1.8} />
        <Path d="M6 10 h18 M6 18 h14 M6 26 h16" stroke={COLORS.lineEdge} strokeWidth={2.4} strokeLinecap="round" />
      </G>
    </G>
  ),
  飞: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Path d="M14 98 q40 -10 70 -40 t60 -40" stroke="#fff" strokeWidth={4} fill="none" strokeDasharray="6 6" />
      <G transform="translate(80 56) rotate(-28)">
        <Plane x={-36} y={0} />
      </G>
      <Ellipse cx={34} cy={36} rx={20} ry={8} fill="#fff" />
      <Ellipse cx={128} cy={92} rx={22} ry={8} fill="#fff" />
    </G>
  ),
  生气: () => (
    <G>
      <Backdrop fill={COLORS.badSoft} />
      <Circle cx={80} cy={62} r={40} fill="#F7A23B" stroke={INK} strokeWidth={2.4} />
      <Path d="M58 48 l14 6 M102 48 l-14 6" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Circle cx={66} cy={60} r={4} fill={INK} />
      <Circle cx={94} cy={60} r={4} fill={INK} />
      <Path d="M64 86 q16 -12 32 0" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Path
        d="M118 22 l6 8 l8 -4 l-2 9 l9 3 l-8 5"
        stroke={COLORS.bad}
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  ),
  笑: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Circle cx={80} cy={62} r={40} fill={COLORS.gold} stroke={INK} strokeWidth={2.4} />
      <Path d="M58 54 q8 -8 16 0 M86 54 q8 -8 16 0" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Path d="M56 70 h48 q-4 24 -24 24 q-20 0 -24 -24 Z" fill="#fff" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <Path d="M66 86 q14 8 28 0" fill="#F08A7E" />
      <Sparkle x={132} y={26} r={7} />
      <Sparkle x={28} y={30} r={5} />
    </G>
  ),
  开玩笑: () => (
    <G>
      <Place x={-4} y={30} size={88}>
        <LiArt />
      </Place>
      <Place x={76} y={30} size={88} flip>
        <RinaArt />
      </Place>
      <SvgText x={112} y={26} fontSize={18} fontWeight="900" fill={COLORS.flame} textAnchor="middle" fontFamily={FONT.ui}>
        haha
      </SvgText>
      <Path
        d="M50 22 l4 -10 l4 10 l10 2 l-8 6 l2 10 l-8 -6 l-8 6 l2 -10 l-8 -6 Z"
        fill={COLORS.gold}
        stroke={INK}
        strokeWidth={1.4}
      />
    </G>
  ),
  告诉: () => (
    <G>
      <Place x={8} y={26} size={92}>
        <RinaArt />
      </Place>
      <Place x={64} y={26} size={92} flip>
        <LiArt />
      </Place>
      <Path d="M70 50 q8 -6 14 0 M68 42 q12 -10 22 0" stroke={COLORS.sky} strokeWidth={2.6} fill="none" strokeLinecap="round" />
    </G>
  ),
  最好: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Rect x={20} y={70} width={36} height={34} fill={COLORS.locked} stroke={INK} strokeWidth={2} />
      <Rect x={62} y={44} width={36} height={60} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Rect x={104} y={82} width={36} height={22} fill={COLORS.locked} stroke={INK} strokeWidth={2} />
      <SvgText x={80} y={82} fontSize={26} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        1
      </SvgText>
      <Path d="M68 32 l12 -18 l12 18 l-12 -6 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Sparkle x={112} y={24} r={6} />
    </G>
  ),
  重: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Path d="M0 104 h160" stroke={INK} strokeWidth={2} />
      <Weight x={48} y={46} label="50kg" scale={1.3} />
      <Path d="M28 70 v24 M132 70 v24" stroke={COLORS.muted} strokeWidth={2.4} strokeLinecap="round" />
      <Path d="M22 88 l6 6 l6 -6 M126 88 l6 6 l6 -6" stroke={COLORS.muted} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Path d="M40 104 q40 8 80 0" stroke={INK} strokeWidth={2} fill="none" />
    </G>
  ),
  不大: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Path d="M0 104 h160" stroke={INK} strokeWidth={2} />
      <House x={50} y={52} scale={0.65} />
      <Path d="M24 40 h112" stroke={COLORS.locked} strokeWidth={3} strokeDasharray="6 5" />
      <Path d="M30 40 v64 M130 40 v64" stroke={COLORS.locked} strokeWidth={3} strokeDasharray="6 5" />
    </G>
  ),
  中: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Rect x={22} y={22} width={116} height={76} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Circle cx={80} cy={60} r={16} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Circle cx={42} cy={60} r={8} fill={COLORS.locked} stroke={INK} strokeWidth={1.6} />
      <Circle cx={118} cy={60} r={8} fill={COLORS.locked} stroke={INK} strokeWidth={1.6} />
      <Path d="M80 24 v18 M80 78 v18" stroke={COLORS.red} strokeWidth={2.4} strokeDasharray="4 4" />
    </G>
  ),
};
