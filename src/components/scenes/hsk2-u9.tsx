import type { ReactNode } from 'react';
import { Circle, G, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK2_U9_WORDS } from '../../content/vocab/hsk2-u9';
import { COLORS, FONT } from '../../theme';
import { FamilyArt, FamilyMember, LiArt, RinaArt } from '../characters';
import { Clock, INK, Place, Sparkle } from '../sceneKit';

/** Heart draws a small filled heart centred on x,y. */
function Heart(props: { x: number; y: number; r?: number; color?: string }) {
  const r = props.r ?? 8;
  return (
    <Path
      d={`M${props.x} ${props.y + r} C${props.x - 2 * r} ${props.y - 0.2 * r} ${props.x - r} ${props.y - 1.4 * r} ${props.x} ${props.y - 0.5 * r} C${props.x + r} ${props.y - 1.4 * r} ${props.x + 2 * r} ${props.y - 0.2 * r} ${props.x} ${props.y + r} Z`}
      fill={props.color ?? COLORS.red}
      stroke={INK}
      strokeWidth={1.4}
    />
  );
}

/** Bird draws a round songbird perched on a twig, facing left. */
function Bird(props: { x: number; y: number; scale?: number; color?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M-30 30 h64" stroke="#8B5A2B" strokeWidth={4} strokeLinecap="round" />
      <Path d="M14 6 l22 -6 l-6 16 Z" fill={props.color ?? COLORS.sky} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <Circle cx={0} cy={8} r={20} fill={props.color ?? COLORS.sky} stroke={INK} strokeWidth={2} />
      <Path d="M-4 10 q10 12 20 -2" fill="#fff" opacity={0.6} />
      <Circle cx={-8} cy={2} r={3} fill={INK} />
      <Path d="M-20 4 l-10 4 l10 4 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
      <Path d="M-4 28 v4 M6 28 v4" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    </G>
  );
}

/** Easel draws a drawing board on legs, showing a picture of a bird. */
function Easel(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M10 70 L28 0 M62 70 L44 0 M36 60 v18" stroke="#8B5A2B" strokeWidth={4} strokeLinecap="round" />
      <Rect x={0} y={4} width={72} height={56} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Circle cx={52} cy={18} r={7} fill={COLORS.gold} />
      <Path d="M8 52 q14 -16 28 -4 q12 -12 28 0 v4 h-56 Z" fill={COLORS.jadeSoft} stroke={COLORS.jade} strokeWidth={1.4} />
      <Bird x={30} y={22} scale={0.42} />
    </G>
  );
}

/** Box draws a cardboard box seen from the front. */
function Box(props: { x: number; y: number; w: number; h: number }) {
  return (
    <G>
      <Rect x={props.x} y={props.y} width={props.w} height={props.h} rx={3} fill="#D9A867" stroke={INK} strokeWidth={2} />
      <Path
        d={`M${props.x + props.w / 2 - 8} ${props.y} v${props.h / 3} h16 v${-props.h / 3}`}
        fill="#C48F4E"
        stroke={INK}
        strokeWidth={1.4}
      />
    </G>
  );
}

/** Couple draws Dad and Mum side by side with a heart, ringing the one the word names. */
function Couple(props: { ring: 'dad' | 'mum' }) {
  const ringX = props.ring === 'dad' ? 46 : 114;
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Circle cx={ringX} cy={60} r={42} fill="#fff" stroke={COLORS.sky} strokeWidth={4} />
      <Place x={4} y={18} size={84}>
        <FamilyArt member={FamilyMember.Dad} />
      </Place>
      <Place x={72} y={18} size={84}>
        <FamilyArt member={FamilyMember.Mum} />
      </Place>
      <Heart x={80} y={22} r={9} />
    </G>
  );
}

/** HSK2_U9_SCENES draws every word taught in HSK 2 unit 9 (family stories). */
export const HSK2_U9_SCENES: Record<keyof typeof HSK2_U9_WORDS, () => ReactNode> = {
  丈夫: () => <Couple ring="dad" />,
  妻子: () => <Couple ring="mum" />,
  跟: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Place x={6} y={22} size={88}>
        <RinaArt />
      </Place>
      <Place x={66} y={22} size={88}>
        <LiArt />
      </Place>
      <Path d="M40 104 h80" stroke={COLORS.jade} strokeWidth={5} strokeLinecap="round" />
      <Path
        d="M112 96 l10 8 l-10 8"
        stroke={COLORS.jade}
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  ),
  事情: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Rect x={44} y={12} width={72} height={98} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={64} y={6} width={32} height={12} rx={4} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      {[34, 58, 82].map((y, i) => (
        <G key={y}>
          <Rect x={54} y={y} width={14} height={14} rx={3} fill="#fff" stroke={INK} strokeWidth={1.6} />
          {i < 2 && <Path d={`M56 ${y + 7} l4 4 l7 -9`} stroke={COLORS.jade} strokeWidth={3} fill="none" strokeLinecap="round" />}
          <Line x1={74} y1={y + 7} x2={106} y2={y + 7} stroke={COLORS.muted} strokeWidth={4} strokeLinecap="round" />
        </G>
      ))}
    </G>
  ),
  小时候: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.paper} />
      <Rect x={36} y={10} width={88} height={100} rx={4} fill="#E8D7B9" stroke="#8B5A2B" strokeWidth={5} />
      <Rect x={46} y={20} width={68} height={70} fill="#F6EBD6" />
      <Place x={54} y={30} size={56}>
        <RinaArt />
      </Place>
      <Path d="M58 100 h44" stroke="#8B5A2B" strokeWidth={3} strokeLinecap="round" opacity={0.5} />
    </G>
  ),
  从小: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Place x={6} y={60} size={46}>
        <RinaArt />
      </Place>
      <Path d="M54 92 Q80 70 92 56" stroke={COLORS.jade} strokeWidth={5} fill="none" strokeLinecap="round" />
      <Path
        d="M82 54 l12 0 l-2 12"
        stroke={COLORS.jade}
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Place x={76} y={10} size={90}>
        <RinaArt />
      </Place>
    </G>
  ),
  画: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Easel x={66} y={20} />
      <Place x={-2} y={30} size={82}>
        <RinaArt />
      </Place>
      <Path d="M62 70 L80 52" stroke="#8B5A2B" strokeWidth={4} strokeLinecap="round" />
      <Circle cx={81} cy={51} r={3} fill={COLORS.red} />
    </G>
  ),
  鸟: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Circle cx={128} cy={26} r={12} fill={COLORS.gold} />
      <Bird x={80} y={50} scale={1.4} color={COLORS.red} />
    </G>
  ),
  自己: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.redSoft} />
      <Circle cx={80} cy={64} r={48} fill="#fff" stroke={COLORS.red} strokeWidth={4} />
      <Place x={34} y={18} size={92}>
        <RinaArt />
      </Place>
      <Path d="M108 96 Q100 86 86 90" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path d="M90 84 l-6 6 l8 4" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  为什么: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Place x={4} y={26} size={90}>
        <FamilyArt member={FamilyMember.Brother} />
      </Place>
      <SvgText x={118} y={92} fontSize={84} fontWeight="900" fill={COLORS.sky} textAnchor="middle" fontFamily={FONT.ui}>
        ?
      </SvgText>
      <Sparkle x={146} y={20} r={6} />
    </G>
  ),
  让: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Place x={0} y={20} size={90}>
        <FamilyArt member={FamilyMember.Mum} />
      </Place>
      <Place x={84} y={40} size={70}>
        <FamilyArt member={FamilyMember.Brother} />
      </Place>
      <Path d="M70 46 Q90 30 106 40" stroke={COLORS.jade} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Path d="M98 34 l9 6 l-9 5" stroke={COLORS.jade} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Rect x={112} y={10} width={30} height={22} rx={2} fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      <Path d="M127 10 v22" stroke="#fff" strokeWidth={2} />
    </G>
  ),
  等: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Place x={0} y={24} size={92}>
        <LiArt />
      </Place>
      <Clock hour={3} minute={10} part="minute" cx={118} cy={52} r={32} />
      <SvgText x={118} y={108} fontSize={18} fontWeight="900" fill={COLORS.muted} textAnchor="middle" fontFamily={FONT.ui}>
        …
      </SvgText>
    </G>
  ),
  帮: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Place x={4} y={22} size={88}>
        <FamilyArt member={FamilyMember.Brother} />
      </Place>
      <Place x={70} y={14} size={96}>
        <FamilyArt member={FamilyMember.Sister} />
      </Place>
      <Box x={52} y={78} w={46} h={32} />
      <Heart x={80} y={18} r={7} />
    </G>
  ),
  帮忙: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Place x={-6} y={16} size={86}>
        <RinaArt />
      </Place>
      <Place x={80} y={16} size={86}>
        <LiArt />
      </Place>
      <Box x={44} y={70} w={72} h={40} />
      <Sparkle x={80} y={58} r={7} />
    </G>
  ),
};
