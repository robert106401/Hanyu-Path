import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK3_U15_WORDS } from '../../content/vocab/hsk3-u15';
import { COLORS, FONT } from '../../theme';
import { FamilyArt, FamilyMember, LiArt, RinaArt } from '../characters';
import { CalendarPage, Hand, INK, Place, Sparkle } from '../sceneKit';

/** Backdrop fills the 160×120 picture box with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.skySoft} />;
}

/** Plane draws a side-on airliner pointing right. */
function Plane(props: { x: number; y: number; scale?: number; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0}) scale(${props.scale ?? 1})`}>
      <Path d="M-34 0 q0 -8 10 -8 h46 q14 0 18 8 q-4 8 -18 8 h-46 q-10 0 -10 -8 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M-4 -2 l-14 -22 h8 l20 22 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <Path d="M-34 -2 l-4 -14 h7 l9 12 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
    </G>
  );
}

/** Suitcase draws a wheeled suitcase with a handle; x,y is its top-left corner. */
function Suitcase(props: { x: number; y: number; scale?: number; color?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M14 0 v-12 h20 v12" stroke={INK} strokeWidth={3} fill="none" />
      <Rect x={0} y={0} width={48} height={64} rx={7} fill={props.color ?? COLORS.red} stroke={INK} strokeWidth={2} />
      <Path d="M14 6 v52 M34 6 v52" stroke={INK} strokeWidth={1.4} opacity={0.5} />
      <Circle cx={10} cy={68} r={4} fill={INK} />
      <Circle cx={38} cy={68} r={4} fill={INK} />
    </G>
  );
}

/** Passport draws a closed passport booklet with a globe badge; x,y is its top-left corner. */
function Passport(props: { x: number; y: number; scale?: number; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0}) scale(${props.scale ?? 1})`}>
      <Rect x={0} y={0} width={46} height={64} rx={4} fill="#2F4A8A" stroke={INK} strokeWidth={2} />
      <Circle cx={23} cy={28} r={11} fill="none" stroke={COLORS.gold} strokeWidth={2} />
      <Path d="M12 28 h22 M23 17 v22 M15 21 q8 4 16 0 M15 35 q8 -4 16 0" stroke={COLORS.gold} strokeWidth={1.4} fill="none" />
      <Rect x={12} y={48} width={22} height={4} rx={2} fill={COLORS.gold} />
    </G>
  );
}

/** Heart draws a small heart centred at x,y. */
function Heart(props: { x: number; y: number; scale?: number; color?: string }) {
  return (
    <Path
      d="M0 -4 c-4 -7 -14 -3 -10 5 l10 10 l10 -10 c4 -8 -6 -12 -10 -5 Z"
      transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}
      fill={props.color ?? COLORS.red}
      stroke={INK}
      strokeWidth={1.4}
    />
  );
}

/** Tick draws a green check mark in a circle centred at x,y. */
function Tick(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 14;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Circle cx={0} cy={0} r={r} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path
        d={`M${-r * 0.5} 0 l${r * 0.35} ${r * 0.4} l${r * 0.65} ${-r * 0.75}`}
        stroke="#fff"
        strokeWidth={3.4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  );
}

/** YearStrip draws three year boxes; the highlighted one (0, 1 or 2) is filled red, labelled with the given text. */
function YearStrip(props: { active: number; labels: readonly [string, string, string] }) {
  return (
    <G>
      <Path d="M10 70 h140" stroke={INK} strokeWidth={2} />
      {props.labels.map((label, i) => (
        <G key={label}>
          <Rect
            x={14 + i * 46}
            y={46}
            width={40}
            height={48}
            rx={6}
            fill={i === props.active ? COLORS.red : '#fff'}
            stroke={INK}
            strokeWidth={2}
          />
          <SvgText
            x={34 + i * 46}
            y={76}
            fontSize={13}
            fontWeight="800"
            textAnchor="middle"
            fill={i === props.active ? '#fff' : INK}
            fontFamily={FONT.ui}
          >
            {label}
          </SvgText>
        </G>
      ))}
    </G>
  );
}

/** Gate draws a school gate with a flag, standing for a university abroad. */
function Gate(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={0} y={20} width={70} height={50} fill="#F7D9A8" stroke={INK} strokeWidth={2} />
      <Path d="M-6 22 L35 0 L76 22 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={26} y={42} width={18} height={28} fill="#8B5A2B" stroke={INK} strokeWidth={1.6} />
      <Rect x={8} y={32} width={12} height={10} fill="#fff" stroke={INK} strokeWidth={1.2} />
      <Rect x={50} y={32} width={12} height={10} fill="#fff" stroke={INK} strokeWidth={1.2} />
    </G>
  );
}

/** HSK3_U15_SCENES draws every word taught in HSK 3 unit 15 (the big decision). */
export const HSK3_U15_SCENES: Record<keyof typeof HSK3_U15_WORDS, () => ReactNode> = {
  留学: () => (
    <G>
      <Backdrop />
      <Place x={2} y={44} size={66}>
        <RinaArt />
      </Place>
      <Gate x={82} y={40} scale={0.95} />
      <Plane x={110} y={20} scale={0.4} />
      <Path d="M60 50 q20 -30 40 -30" stroke={INK} strokeWidth={1.6} strokeDasharray="3 3" fill="none" />
    </G>
  ),
  机会: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={60} y={14} width={50} height={92} rx={3} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M60 14 l30 10 v92 l-30 -10 Z" fill="#8B5A2B" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M90 24 h20 v82 h-20" fill={COLORS.gold} opacity={0.5} />
      <Sparkle x={124} y={30} r={8} />
      <Sparkle x={130} y={70} r={6} />
      <Place x={2} y={50} size={60}>
        <RinaArt />
      </Place>
    </G>
  ),
  重要: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Rect x={40} y={20} width={80} height={84} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M54 42 h52 M54 58 h52 M54 74 h34" stroke={COLORS.lineEdge} strokeWidth={4} strokeLinecap="round" />
      <Circle cx={118} cy={24} r={16} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Path d="M118 14 v12" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      <Circle cx={118} cy={32} r={2.4} fill="#fff" />
    </G>
  ),
  决定: () => (
    <G>
      <Backdrop />
      <Place x={4} y={40} size={72}>
        <RinaArt />
      </Place>
      <Path d="M84 90 l20 -30 M104 60 l18 -26 M104 60 l26 6" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Tick x={130} y={68} r={12} />
      <Path d="M118 26 l8 8 M126 26 l-8 8" stroke={COLORS.lineEdge} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  打算: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={70} y={14} width={78} height={92} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      {[32, 52, 72].map((y) => (
        <G key={y}>
          <Rect x={80} y={y - 6} width={10} height={10} rx={2} fill="#fff" stroke={INK} strokeWidth={1.6} />
          <Path d={`M98 ${y} h40`} stroke={COLORS.lineEdge} strokeWidth={4} strokeLinecap="round" />
        </G>
      ))}
      <Path d="M80 30 l4 4 l6 -8" stroke={COLORS.jade} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Place x={2} y={46} size={66}>
        <RinaArt />
      </Place>
    </G>
  ),
  担心: () => (
    <G>
      <Backdrop color="#DCE6F0" />
      <Place x={36} y={30} size={84}>
        <FamilyArt member={FamilyMember.Mum} />
      </Place>
      <Path d="M70 50 q6 -4 10 0 M84 50 q6 -4 10 0" stroke={INK} strokeWidth={2} fill="none" />
      <Path d="M124 30 q-6 9 0 12 q6 -3 0 -12 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.2} />
      <Plane x={130} y={86} scale={0.35} rotate={-20} />
    </G>
  ),
  放心: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={4} y={40} size={72}>
        <FamilyArt member={FamilyMember.Mum} />
      </Place>
      <Place x={86} y={40} size={72}>
        <RinaArt />
      </Place>
      <Hand x={84} y={84} rotate={-60} color="#E9B48C" />
      <Heart x={80} y={28} />
    </G>
  ),
  同意: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={0} y={42} size={64}>
        <FamilyArt member={FamilyMember.Dad} />
      </Place>
      <Place x={96} y={42} size={64}>
        <FamilyArt member={FamilyMember.Mum} />
      </Place>
      <Tick x={80} y={40} r={16} />
      <Hand x={44} y={34} rotate={-10} color="#E2AA80" />
      <Hand x={116} y={34} rotate={10} color="#E2AA80" />
    </G>
  ),
  愿意: () => (
    <G>
      <Backdrop />
      <Place x={40} y={32} size={80}>
        <RinaArt />
      </Place>
      <Hand x={118} y={36} rotate={10} color="#E9B48C" />
      <Sparkle x={134} y={18} r={6} />
      <Heart x={30} y={40} />
    </G>
  ),
  相信: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={4} y={40} size={70}>
        <LiArt />
      </Place>
      <Place x={86} y={40} size={70}>
        <RinaArt />
      </Place>
      <Path d="M58 30 q22 -18 44 0" stroke={COLORS.jadeEdge} strokeWidth={2.4} fill="none" strokeDasharray="4 3" />
      <Heart x={80} y={18} color={COLORS.jade} />
    </G>
  ),
  当然: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={30} y={30} size={80}>
        <RinaArt />
      </Place>
      <Hand x={116} y={56} rotate={0} color="#E9B48C" />
      <Path d="M112 46 v-10" stroke="#E9B48C" strokeWidth={5} strokeLinecap="round" />
      <Tick x={136} y={24} r={12} />
    </G>
  ),
  放假: () => (
    <G>
      <Backdrop />
      <Circle cx={128} cy={28} r={14} fill={COLORS.gold} />
      <Path d="M0 90 q40 -10 80 0 t80 0 v30 h-160 Z" fill="#F2D69A" />
      <Path d="M50 90 v-50" stroke="#8B5A2B" strokeWidth={4} />
      <Path
        d="M50 40 q-24 -4 -30 14 M50 40 q24 -4 30 14 M50 40 q-10 -16 -24 -14 M50 40 q10 -16 24 -14"
        stroke={COLORS.jade}
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
      />
      <Place x={86} y={54} size={50}>
        <RinaArt />
      </Place>
    </G>
  ),
  假期: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={22} y={20} width={116} height={84} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={22} y={20} width={116} height={18} rx={8} fill={COLORS.red} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Rect
          key={i}
          x={30 + (i % 3) * 36}
          y={46 + Math.floor(i / 3) * 26}
          width={28}
          height={20}
          rx={3}
          fill={i > 0 ? COLORS.jadeSoft : COLORS.line}
          stroke={INK}
          strokeWidth={1.2}
        />
      ))}
      <Circle cx={130} cy={96} r={10} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  以前: () => (
    <G>
      <Backdrop />
      <Path d="M14 70 h132" stroke={INK} strokeWidth={2.4} />
      <Path d="M138 64 l8 6 l-8 6" stroke={INK} strokeWidth={2.4} fill="none" />
      <Circle cx={100} cy={70} r={8} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Rect x={20} y={58} width={70} height={24} rx={8} fill={COLORS.sky} opacity={0.35} />
      <Path d="M88 40 l-30 0" stroke={COLORS.skyEdge} strokeWidth={3} strokeLinecap="round" />
      <Path d="M64 34 l-8 6 l8 6" stroke={COLORS.skyEdge} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  以后: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Path d="M14 70 h132" stroke={INK} strokeWidth={2.4} />
      <Path d="M138 64 l8 6 l-8 6" stroke={INK} strokeWidth={2.4} fill="none" />
      <Circle cx={60} cy={70} r={8} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Rect x={70} y={58} width={64} height={24} rx={8} fill={COLORS.jade} opacity={0.35} />
      <Path d="M72 40 l30 0" stroke={COLORS.jadeEdge} strokeWidth={3} strokeLinecap="round" />
      <Path d="M96 34 l8 6 l-8 6" stroke={COLORS.jadeEdge} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  前年: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <YearStrip active={0} labels={['-2', '-1', '0']} />
      <Path d="M34 36 v-14" stroke={COLORS.red} strokeWidth={3} strokeLinecap="round" />
      <Path d="M28 28 l6 -8 l6 8" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  后天: () => (
    <G>
      <Backdrop />
      <G transform="translate(-6 -4) scale(0.6)">
        <CalendarPage month="" day="1" highlight="none" />
      </G>
      <G transform="translate(36 6) scale(0.6)">
        <CalendarPage month="" day="2" highlight="none" />
      </G>
      <G transform="translate(78 16) scale(0.6)">
        <CalendarPage month="" day="3" highlight="day" />
      </G>
      <Sparkle x={150} y={20} r={7} />
    </G>
  ),
  后年: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <YearStrip active={2} labels={['0', '+1', '+2']} />
      <Path d="M126 36 v-14" stroke={COLORS.red} strokeWidth={3} strokeLinecap="round" />
      <Path d="M120 28 l6 -8 l6 8" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  起: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M30 80 h120" stroke={INK} strokeWidth={2.4} />
      <Path d="M142 74 l8 6 l-8 6" stroke={INK} strokeWidth={2.4} fill="none" />
      <Path d="M30 80 v-44" stroke={INK} strokeWidth={3} />
      <Path d="M30 36 h26 l-6 8 l6 8 h-26 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Path d="M36 80 h104" stroke={COLORS.jade} strokeWidth={8} strokeLinecap="round" opacity={0.6} />
    </G>
  ),
  护照: () => (
    <G>
      <Backdrop />
      <Passport x={56} y={24} scale={1.1} rotate={-6} />
      <Sparkle x={124} y={30} r={6} />
    </G>
  ),
  箱子: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Suitcase x={56} y={34} scale={1} />
    </G>
  ),
  行李: () => (
    <G>
      <Backdrop />
      <Suitcase x={20} y={40} scale={0.9} />
      <Suitcase x={70} y={54} scale={0.7} color={COLORS.sky} />
      <Rect x={108} y={64} width={36} height={40} rx={10} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M116 64 q10 -14 20 0" stroke={INK} strokeWidth={2.4} fill="none" />
    </G>
  ),
  带: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={10} y={30} size={80}>
        <RinaArt />
      </Place>
      <Suitcase x={96} y={46} scale={0.8} />
      <Path d="M80 82 q10 -30 34 -30" stroke={INK} strokeWidth={3} fill="none" />
      <Path d="M130 104 h20 M126 112 h20" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
    </G>
  ),
};
