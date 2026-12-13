import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK1_U13_WORDS } from '../../content/vocab/hsk1-u13';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt, WangArt } from '../characters';
import { Bowl, INK, Place, Sparkle } from '../sceneKit';

/** Note draws a beamed pair of music notes. */
function Notes(props: { x: number; y: number; scale?: number; color?: string }) {
  const c = props.color ?? COLORS.red;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M8 0 L28 -6 V18" stroke={INK} strokeWidth={3} fill="none" strokeLinejoin="round" />
      <Path d="M8 0 V24" stroke={INK} strokeWidth={3} />
      <Path d="M8 0 L28 -6 V0 L8 6 Z" fill={INK} />
      <Ellipse cx={3} cy={25} rx={6} ry={4.6} fill={c} stroke={INK} strokeWidth={1.6} />
      <Ellipse cx={23} cy={19} rx={6} ry={4.6} fill={c} stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** Screen draws a cinema screen with a simple landscape playing on it. */
function Screen(props: { x: number; y: number; w: number; h: number }) {
  const { x, y, w, h } = props;
  return (
    <G>
      <Rect x={x} y={y} width={w} height={h} rx={4} fill={COLORS.skySoft} stroke={INK} strokeWidth={2} />
      <Path
        d={`M${x + 2} ${y + h - 2} L${x + w * 0.35} ${y + h * 0.4} L${x + w * 0.55} ${y + h * 0.7} L${x + w * 0.75} ${y + h * 0.3} L${x + w - 2} ${y + h - 2} Z`}
        fill="#9BCB8B"
        stroke={INK}
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
      <Circle cx={x + w * 0.2} cy={y + h * 0.28} r={h * 0.12} fill={COLORS.gold} />
    </G>
  );
}

/** FilmReel draws a film reel with a strip of film unwinding to the right. */
function FilmReel(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M20 30 q30 18 70 6 v18 q-40 12 -70 -6 Z" fill={INK} />
      {[34, 46, 58, 70, 82].map((x) => (
        <Rect key={x} x={x} y={36 + (x - 34) * 0.06} width={6} height={5} rx={1} fill="#fff" />
      ))}
      <Circle cx={22} cy={22} r={22} fill={COLORS.muted} stroke={INK} strokeWidth={2} />
      {[0, 72, 144, 216, 288].map((a) => (
        <Circle
          key={a}
          cx={22 + Math.cos((a * Math.PI) / 180) * 12}
          cy={22 + Math.sin((a * Math.PI) / 180) * 12}
          r={5}
          fill="#fff"
          stroke={INK}
          strokeWidth={1.2}
        />
      ))}
      <Circle cx={22} cy={22} r={3} fill={INK} />
    </G>
  );
}

/** Seats draws a row of red cinema seats seen from behind. */
function Seats(props: { y: number; count: number }) {
  const w = 160 / props.count;
  return (
    <G>
      {Array.from({ length: props.count }, (_, i) => (
        <Rect
          key={i}
          x={i * w + 3}
          y={props.y}
          width={w - 6}
          height={26}
          rx={8}
          fill={COLORS.red}
          stroke={INK}
          strokeWidth={1.8}
        />
      ))}
    </G>
  );
}

/** Ear draws a cupped ear, used for hearing words. */
function Ear(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path
        d="M0 0 q0 -22 20 -22 q20 0 20 22 q0 12 -10 18 q-6 4 -6 12 q0 10 -10 10 q-10 0 -12 -8"
        fill="#F1C9A5"
        stroke={INK}
        strokeWidth={2.2}
        strokeLinecap="round"
      />
      <Path d="M10 0 q0 -10 10 -10 q10 0 10 10 q0 6 -6 8" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
    </G>
  );
}

/** Eye draws a wide-open eye. */
function Eye(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M-26 0 q26 -24 52 0 q-26 24 -52 0 Z" fill="#fff" stroke={INK} strokeWidth={2.2} />
      <Circle cx={0} cy={0} r={11} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      <Circle cx={0} cy={0} r={5} fill={INK} />
      <Circle cx={3} cy={-3} r={2} fill="#fff" />
    </G>
  );
}

/** Waves draws sound waves spreading to the right. */
function Waves(props: { x: number; y: number; color?: string }) {
  return (
    <Path
      d={`M${props.x} ${props.y - 8} q6 8 0 16 M${props.x + 10} ${props.y - 14} q10 14 0 28 M${props.x + 20} ${props.y - 20} q14 20 0 40`}
      stroke={props.color ?? COLORS.sky}
      strokeWidth={3}
      fill="none"
      strokeLinecap="round"
    />
  );
}

/** Ball draws a bouncy striped ball. */
function Ball(props: { x: number; y: number; r: number }) {
  return (
    <G>
      <Circle cx={props.x} cy={props.y} r={props.r} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Path
        d={`M${props.x - props.r} ${props.y} q${props.r} ${props.r * 0.6} ${props.r * 2} 0`}
        stroke={COLORS.red}
        strokeWidth={4}
        fill="none"
      />
      <Path
        d={`M${props.x} ${props.y - props.r} q${-props.r * 0.6} ${props.r} 0 ${props.r * 2}`}
        stroke={COLORS.sky}
        strokeWidth={4}
        fill="none"
      />
    </G>
  );
}

/** HSK1_U13_SCENES draws every word taught in HSK 1 unit 13 (hobbies). */
export const HSK1_U13_SCENES: Record<keyof typeof HSK1_U13_WORDS, () => ReactNode> = {
  唱: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Place x={14} y={22} size={98}>
        <LiArt />
      </Place>
      <G transform="translate(92 80) rotate(-30)">
        <Rect x={-4} y={0} width={8} height={30} rx={3} fill={INK} />
        <Circle cx={0} cy={-6} r={9} fill={COLORS.muted} stroke={INK} strokeWidth={2} />
      </G>
      <Notes x={112} y={22} />
      <Notes x={130} y={60} scale={0.7} color={COLORS.sky} />
    </G>
  ),
  歌: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      {[34, 46, 58, 70, 82].map((y) => (
        <Path key={y} d={`M14 ${y} h132`} stroke={INK} strokeWidth={1.4} opacity={0.5} />
      ))}
      <Notes x={30} y={42} scale={1.1} />
      <Notes x={84} y={30} scale={1.1} color={COLORS.jade} />
      <Sparkle x={140} y={20} r={6} />
    </G>
  ),
  好听: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Ear x={30} y={58} />
      <Notes x={104} y={30} />
      <Path d="M76 64 q10 -6 20 0" stroke={COLORS.jade} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path
        d="M120 82 c-5 -8 -16 -3 -11 6 l11 10 l11 -10 c5 -9 -6 -14 -11 -6 Z"
        fill={COLORS.red}
        stroke={INK}
        strokeWidth={1.6}
      />
    </G>
  ),
  爱: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.redSoft} />
      <Path
        d="M80 104 C20 66 34 14 80 40 C126 14 140 66 80 104 Z"
        fill={COLORS.red}
        stroke={INK}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      <Path d="M56 46 q-8 6 -6 18" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
      <Sparkle x={30} y={28} r={6} />
      <Sparkle x={134} y={90} r={5} />
    </G>
  ),

  看: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Place x={4} y={26} size={94}>
        <RinaArt />
      </Place>
      <Path d="M62 70 L112 46 M62 70 L116 74" stroke={COLORS.gold} strokeWidth={2.4} strokeDasharray="4 4" />
      <Rect x={110} y={36} width={40} height={48} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Screen x={114} y={40} w={32} h={24} />
    </G>
  ),
  电影: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <FilmReel x={8} y={30} />
      {[120, 132, 144, 126, 138].map((x, i) => (
        <Circle key={i} cx={x} cy={i < 3 ? 52 : 44} r={7} fill="#FFF8E6" stroke={INK} strokeWidth={1.4} />
      ))}
      <Path d="M112 54 h40 l-6 50 h-28 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M121 54 l3 50 M134 54 v50 M147 54 l-3 50" stroke={COLORS.red} strokeWidth={4} />
      <Path d="M112 54 h40 l-6 50 h-28 Z" fill="none" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
    </G>
  ),
  电影院: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#2B2A35" />
      <Path d="M8 10 q8 0 8 10 v60 h-8 Z M152 10 q-8 0 -8 10 v60 h8 Z" fill={COLORS.red} />
      <Screen x={26} y={14} w={108} h={56} />
      <Seats y={84} count={5} />
      <Path d="M0 106 h160 v0 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#7A2620" />
    </G>
  ),
  好玩儿: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Place x={4} y={24} size={96}>
        <RinaArt />
      </Place>
      <Place x={66} y={24} size={96} flip>
        <LiArt />
      </Place>
      <Path d="M78 10 l4 8 l9 1 l-7 6 l2 9 l-8 -5 l-8 5 l2 -9 l-7 -6 l9 -1 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
      <Sparkle x={24} y={20} r={6} />
      <Sparkle x={140} y={22} r={6} color={COLORS.sky} />
    </G>
  ),

  会: () => (
    <G>
      <Place x={4} y={24} size={96}>
        <WangArt />
      </Place>
      <Bowl x={88} y={62} fill={COLORS.jade} chopsticks />
      <Path
        d="M100 50 q-4 -8 0 -16 M114 50 q-4 -8 0 -16"
        stroke={COLORS.muted}
        strokeWidth={2.4}
        fill="none"
        strokeLinecap="round"
      />
      <Circle cx={140} cy={26} r={14} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M133 26 l5 5 l9 -10" stroke="#fff" strokeWidth={3.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  玩: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Path d="M0 100 h160 v6 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#9BCB8B" />
      <Place x={4} y={26} size={88}>
        <LiArt />
      </Place>
      <Ball x={118} y={46} r={18} />
      <Path
        d="M96 76 q6 -10 0 -18 M140 80 q-6 -10 0 -18"
        stroke={COLORS.muted}
        strokeWidth={2}
        fill="none"
        strokeLinecap="round"
      />
      <Ellipse cx={118} cy={98} rx={14} ry={3} fill={INK} opacity={0.2} />
    </G>
  ),

  能: () => (
    <G>
      <Place x={4} y={24} size={96}>
        <RinaArt />
      </Place>
      <Rect x={96} y={30} width={56} height={52} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={96} y={30} width={56} height={14} rx={6} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <SvgText x={124} y={70} fontSize={22} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        OK
      </SvgText>
      <Circle cx={146} cy={86} r={11} fill={COLORS.jade} stroke={INK} strokeWidth={1.8} />
      <Path d="M141 86 l4 4 l6 -8" stroke="#fff" strokeWidth={2.6} fill="none" strokeLinecap="round" />
    </G>
  ),
  看见: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Eye x={44} y={60} />
      <Path d="M74 60 h34" stroke={COLORS.gold} strokeWidth={3} strokeDasharray="5 5" strokeLinecap="round" />
      <Place x={100} y={30} size={60}>
        <LiArt />
      </Place>
    </G>
  ),
  听见: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Ear x={102} y={58} />
      <Path d="M34 46 h20 l18 -14 v56 l-18 -14 h-20 Z" fill={COLORS.sky} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Waves x={78} y={60} />
    </G>
  ),
};
