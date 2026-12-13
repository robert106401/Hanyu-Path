import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK1_U14_WORDS } from '../../content/vocab/hsk1-u14';
import { COLORS, FONT } from '../../theme';
import { FamilyArt, FamilyMember, LiArt, RinaArt } from '../characters';
import { Apple, Bubble, Cup, House, INK, MapBackdrop, MapPin, Place, Pointer, Sparkle } from '../sceneKit';

const GRASS = '#9BCB8B';

/** Phone draws a desk telephone with its handset resting on top. */
function Phone(props: { x: number; y: number; scale?: number; ringing?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M8 30 h64 l8 34 h-80 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Circle cx={40} cy={47} r={11} fill="#fff" stroke={INK} strokeWidth={1.6} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Circle key={i} cx={40 + Math.cos(i * 1.05) * 6.5} cy={47 + Math.sin(i * 1.05) * 6.5} r={1.6} fill={INK} />
      ))}
      <Path
        d="M-2 22 q0 -12 14 -12 h56 q14 0 14 12 v4 h-16 v-6 h-52 v6 h-16 Z"
        fill={COLORS.redEdge}
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      {props.ringing && (
        <Path
          d="M-10 6 l-8 -8 M90 6 l8 -8 M-14 22 h-10 M94 22 h10"
          stroke={COLORS.gold}
          strokeWidth={3.4}
          strokeLinecap="round"
        />
      )}
    </G>
  );
}

/** Handset draws a phone receiver held to the side of a face at x,y. */
function Handset(props: { x: number; y: number; rotate?: number }) {
  return (
    <Path
      transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}
      d="M-6 -20 q-6 0 -6 6 v28 q0 6 6 6 h6 v-10 h-4 v-20 h4 v-10 Z"
      fill={COLORS.redEdge}
      stroke={INK}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
  );
}

/** Waves draws sound arcs to the right of x,y. */
function Waves(props: { x: number; y: number; color?: string }) {
  return (
    <Path
      d={`M${props.x} ${props.y - 8} q6 8 0 16 M${props.x + 8} ${props.y - 14} q10 14 0 28`}
      stroke={props.color ?? COLORS.sky}
      strokeWidth={3}
      fill="none"
      strokeLinecap="round"
    />
  );
}

/** Thermometer draws a fever thermometer, its red line high. */
function Thermometer(props: { x: number; y: number; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Rect x={-4} y={-30} width={8} height={30} rx={4} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Circle cx={0} cy={4} r={6} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Rect x={-1.5} y={-24} width={3} height={26} fill={COLORS.red} />
    </G>
  );
}

/** SickFace overlays a fever on a 100×100 character: flushed cheeks, a cold towel and sweat. */
function SickFace() {
  return (
    <G>
      <Circle cx={36} cy={58} r={6} fill={COLORS.red} opacity={0.35} />
      <Circle cx={64} cy={58} r={6} fill={COLORS.red} opacity={0.35} />
      <Rect x={32} y={30} width={36} height={10} rx={4} fill="#E6F4FF" stroke={INK} strokeWidth={1.4} />
      <Path d="M72 44 q4 6 0 9 q-4 -3 0 -9 Z" fill={COLORS.sky} />
    </G>
  );
}

/** Cross draws a medical cross. */
function Cross(props: { x: number; y: number; size: number }) {
  const s = props.size;
  return (
    <Path
      d={`M${props.x - s / 6} ${props.y - s / 2} h${s / 3} v${s / 3} h${s / 3} v${s / 3} h${-s / 3} v${s / 3} h${-s / 3} v${-s / 3} h${-s / 3} v${-s / 3} h${s / 3} Z`}
      fill={COLORS.red}
      stroke={INK}
      strokeWidth={1.6}
      strokeLinejoin="round"
    />
  );
}

/** Hospital draws a hospital building with a red cross. */
function Hospital(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={0} y={20} width={100} height={66} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={30} y={0} width={40} height={24} fill="#fff" stroke={INK} strokeWidth={2} />
      <Cross x={50} y={12} size={18} />
      {[10, 30, 62, 82].map((x) => (
        <Rect key={x} x={x} y={32} width={10} height={12} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.4} />
      ))}
      {[10, 82].map((x) => (
        <Rect key={x} x={x} y={54} width={10} height={12} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.4} />
      ))}
      <Rect x={38} y={56} width={24} height={30} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.8} />
      <Path d="M50 56 v30" stroke={INK} strokeWidth={1.4} />
    </G>
  );
}

/** HSK1_U14_SCENES draws every word taught in HSK 1 unit 14. */
export const HSK1_U14_SCENES: Record<keyof typeof HSK1_U14_WORDS, () => ReactNode> = {
  喂: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Place x={6} y={26} size={92}>
        <LiArt />
      </Place>
      <Handset x={36} y={76} rotate={-6} />
      <Bubble x={86} y={20} w={68} label="Hello?" color={COLORS.sky} />
      <Waves x={96} y={74} />
    </G>
  ),
  电话: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Rect x={10} y={94} width={140} height={10} rx={4} fill="#B98A57" stroke={INK} strokeWidth={1.6} />
      <Phone x={40} y={28} ringing />
    </G>
  ),
  打电话: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Place x={-4} y={26} size={86}>
        <RinaArt />
      </Place>
      <Handset x={62} y={72} rotate={14} />
      <Waves x={82} y={56} color={COLORS.jade} />
      <Phone x={104} y={64} scale={0.5} />
    </G>
  ),
  这儿: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Path d="M0 84 h160 v22 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill={GRASS} />
      <Path d="M62 104 q34 -12 68 0 q-34 12 -68 0 Z" fill={COLORS.gold} />
      <MapPin x={96} y={48} />
      <Place x={-6} y={30} size={80}>
        <RinaArt />
      </Place>
    </G>
  ),
  那儿: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Path d="M0 84 q60 -40 160 -30 v52 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill={GRASS} />
      <Circle cx={134} cy={40} r={18} fill={COLORS.goldSoft} stroke={COLORS.gold} strokeWidth={3} />
      <G transform="translate(134 24) scale(0.5)">
        <MapPin x={0} y={0} />
      </G>
      <Place x={-6} y={34} size={80}>
        <RinaArt />
      </Place>
      <Pointer x={62} y={60} />
      <Path
        d="M90 62 q20 -14 30 -18"
        stroke={COLORS.red}
        strokeWidth={3}
        strokeDasharray="4 5"
        fill="none"
        strokeLinecap="round"
      />
    </G>
  ),

  哪里: () => (
    <G>
      <MapBackdrop />
      <MapPin x={44} y={34} question />
      <MapPin x={116} y={44} question />
      <Sparkle x={80} y={22} r={5} />
    </G>
  ),
  这里: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <House x={50} y={22} scale={0.9} />
      <Place x={-8} y={42} size={70}>
        <LiArt />
      </Place>
      <G transform="translate(132 6) scale(0.7)">
        <MapPin x={0} y={0} />
      </G>
      <Path d="M48 104 h100" stroke={COLORS.gold} strokeWidth={5} strokeLinecap="round" />
    </G>
  ),
  那里: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Path d="M0 76 h160 v30 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill={GRASS} />
      <Place x={-8} y={42} size={70}>
        <LiArt />
      </Place>
      <Pointer x={52} y={70} />
      <House x={110} y={44} scale={0.4} />
      <G transform="translate(126 14) scale(0.5)">
        <MapPin x={0} y={0} />
      </G>
    </G>
  ),
  见: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.redSoft} />
      <Place x={-4} y={28} size={84}>
        <RinaArt />
      </Place>
      <Place x={80} y={28} size={84} flip>
        <LiArt />
      </Place>
      <Sparkle x={80} y={24} />
      <Sparkle x={68} y={40} r={4} color={COLORS.red} />
      <Sparkle x={94} y={40} r={4} color={COLORS.jade} />
    </G>
  ),
  回: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Path d="M0 96 h160 v10 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill={GRASS} />
      <House x={4} y={14} heart />
      <Place x={98} y={38} size={64}>
        <RinaArt />
      </Place>
      <Path d="M112 40 Q100 8 74 26" stroke={COLORS.red} strokeWidth={5} fill="none" strokeLinecap="round" />
      <Path d="M80 18 l-8 9 l11 3" stroke={COLORS.red} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),

  觉得: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Place x={-4} y={32} size={84}>
        <RinaArt />
      </Place>
      <Circle cx={68} cy={46} r={4} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Circle cx={76} cy={36} r={6} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Path
        d="M86 10 h50 a12 12 0 0 1 12 12 v22 a12 12 0 0 1 -12 12 h-50 a12 12 0 0 1 -12 -12 v-22 a12 12 0 0 1 12 -12 Z"
        fill="#fff"
        stroke={INK}
        strokeWidth={1.8}
      />
      <Path d="M111 28 c-5 -7 -14 -2 -9 5 l9 8 l9 -8 c5 -7 -4 -12 -9 -5 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  病: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.redSoft} />
      <Circle cx={80} cy={60} r={44} fill="#fff" stroke={INK} strokeWidth={2} />
      <Thermometer x={80} y={74} rotate={20} />
      <Circle cx={50} cy={40} r={8} fill={COLORS.jade} stroke={INK} strokeWidth={1.4} />
      <Path d="M50 28 v-4 M50 52 v4 M38 40 h-4 M62 40 h4" stroke={INK} strokeWidth={2} strokeLinecap="round" />
      <Circle cx={112} cy={84} r={6} fill={COLORS.jade} stroke={INK} strokeWidth={1.4} />
      <Path d="M112 74 v-3 M112 94 v3 M102 84 h-3 M122 84 h3" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    </G>
  ),
  生病: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Rect x={14} y={70} width={136} height={30} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M14 100 v12 M150 100 v12" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Place x={14} y={22} size={84}>
        <LiArt />
        <SickFace />
      </Place>
      <Path d="M70 74 h76 v22 h-76 Z" fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Thermometer x={124} y={44} rotate={30} />
    </G>
  ),
  没事: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Place x={10} y={26} size={92}>
        <LiArt />
      </Place>
      <Circle cx={126} cy={50} r={24} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M114 50 l8 9 l16 -18" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  事: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Rect x={44} y={12} width={72} height={98} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={66} y={6} width={28} height={12} rx={4} fill={COLORS.muted} stroke={INK} strokeWidth={1.4} />
      {[34, 58, 82].map((y, i) => (
        <G key={y}>
          <Rect x={54} y={y - 7} width={14} height={14} rx={3} fill="#fff" stroke={INK} strokeWidth={1.6} />
          {i === 0 && <Path d={`M57 ${y} l3 4 l6 -8`} stroke={COLORS.jade} strokeWidth={2.6} fill="none" strokeLinecap="round" />}
          <Path d={`M74 ${y} h32`} stroke={COLORS.muted} strokeWidth={3} strokeLinecap="round" />
        </G>
      ))}
    </G>
  ),

  医院: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Path d="M0 100 h160 v6 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill={GRASS} />
      <Hospital x={30} y={14} />
    </G>
  ),
  看病: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#fff" />
      <Place x={76} y={22} size={90}>
        <FamilyArt member={FamilyMember.Mum} />
      </Place>
      <Path d="M108 92 q-6 16 4 22 M136 92 q6 16 -4 22 M112 114 q10 6 20 0" stroke={INK} strokeWidth={2.4} fill="none" />
      <Circle cx={122} cy={116} r={4} fill={COLORS.muted} stroke={INK} strokeWidth={1.4} />
      <Place x={-6} y={30} size={84}>
        <LiArt />
        <SickFace />
      </Place>
      <Cross x={140} y={18} size={18} />
    </G>
  ),
  再: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Path d="M48 60 a32 32 0 0 1 56 -21" stroke={COLORS.sky} strokeWidth={8} fill="none" strokeLinecap="round" />
      <Path
        d="M96 28 l10 12 l-15 3"
        stroke={COLORS.sky}
        strokeWidth={8}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M112 60 a32 32 0 0 1 -56 21" stroke={COLORS.red} strokeWidth={8} fill="none" strokeLinecap="round" />
      <Path
        d="M64 92 l-10 -12 l15 -3"
        stroke={COLORS.red}
        strokeWidth={8}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <SvgText x={80} y={70} fontSize={24} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        ×2
      </SvgText>
    </G>
  ),
  还: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Cup x={22} y={40} drink="water" scale={1.1} />
      <Circle cx={80} cy={66} r={14} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M80 58 v16 M72 66 h16" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      <Apple x={124} y={70} r={22} />
    </G>
  ),
};
