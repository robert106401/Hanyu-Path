import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { WordId } from '../../content/words';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { INK, Place, Sparkle } from '../sceneKit';

/** Backdrop fills the 160×120 picture box with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.jadeSoft} />;
}

/** Volleyball draws a white ball with curved panel lines. */
function Volleyball(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 14;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Circle r={r} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path
        d={`M${-r} 0 q${r} ${-r * 0.6} ${2 * r} 0 M0 ${-r} q${-r * 0.6} ${r} 0 ${2 * r}`}
        stroke={COLORS.sky}
        strokeWidth={2}
        fill="none"
      />
    </G>
  );
}

/** Paddle draws a table-tennis bat; the small ball sits beside it. */
function Paddle(props: { x: number; y: number; rotate?: number; color?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Rect x={-4} y={10} width={8} height={22} rx={3} fill="#C98A4B" stroke={INK} strokeWidth={1.6} />
      <Circle r={16} fill={props.color ?? COLORS.red} stroke={INK} strokeWidth={2} />
    </G>
  );
}

/** Trophy draws a gold cup on a stand. */
function Trophy(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M-18 -24 h36 v10 q0 22 -18 24 q-18 -2 -18 -24 Z" fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Path d="M-18 -18 q-12 0 -10 10 q2 8 12 8 M18 -18 q12 0 10 10 q-2 8 -12 8" stroke={INK} strokeWidth={2} fill="none" />
      <Rect x={-4} y={10} width={8} height={10} fill={COLORS.goldEdge} />
      <Rect x={-14} y={20} width={28} height={8} rx={2} fill={COLORS.goldEdge} stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** Dumbbell draws a gym weight lying flat. */
function Dumbbell(props: { x: number; y: number; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Rect x={-22} y={-3} width={44} height={6} rx={3} fill="#9C97A6" stroke={INK} strokeWidth={1.4} />
      <Rect x={-30} y={-11} width={10} height={22} rx={3} fill={INK} />
      <Rect x={20} y={-11} width={10} height={22} rx={3} fill={INK} />
    </G>
  );
}

/** Jersey draws a sports shirt with a number on the front. */
function Jersey(props: { x: number; y: number; n: string; color: string; band?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path
        d="M-14 -20 l-12 8 l6 10 l6 -4 v28 h28 v-28 l6 4 l6 -10 l-12 -8 q-8 6 -14 0 Z"
        fill={props.color}
        stroke={INK}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <SvgText x={0} y={12} fontSize={14} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.ui}>
        {props.n}
      </SvgText>
      {props.band ? <Rect x={-26} y={-8} width={8} height={5} fill={COLORS.gold} stroke={INK} strokeWidth={1} /> : null}
    </G>
  );
}

/** Drop draws one bead of sweat. */
function Drop(props: { x: number; y: number; s?: number }) {
  const s = props.s ?? 1;
  return (
    <Path
      d={`M${props.x} ${props.y} q${5 * s} ${8 * s} 0 ${11 * s} q${-5 * s} ${-3 * s} 0 ${-11 * s} Z`}
      fill={COLORS.sky}
      stroke={INK}
      strokeWidth={1.2}
    />
  );
}

/** Net draws a volleyball net across the scene. */
function Net() {
  return (
    <G>
      <Rect x={78} y={40} width={4} height={64} fill={INK} />
      <Rect x={20} y={40} width={120} height={20} fill="none" stroke={INK} strokeWidth={1.4} />
      <Path d="M20 50 h120 M35 40 v20 M50 40 v20 M65 40 v20 M95 40 v20 M110 40 v20 M125 40 v20" stroke={INK} strokeWidth={0.8} />
    </G>
  );
}

/** Score draws a two-number scoreboard. */
function Score(props: { left: string; right: string; x?: number; y?: number }) {
  return (
    <G transform={`translate(${props.x ?? 50} ${props.y ?? 10})`}>
      <Rect x={0} y={0} width={60} height={28} rx={6} fill={INK} />
      <SvgText x={16} y={21} fontSize={17} fontWeight="900" fill={COLORS.gold} textAnchor="middle" fontFamily={FONT.ui}>
        {props.left}
      </SvgText>
      <SvgText x={30} y={20} fontSize={14} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.ui}>
        :
      </SvgText>
      <SvgText x={44} y={21} fontSize={17} fontWeight="900" fill={COLORS.gold} textAnchor="middle" fontFamily={FONT.ui}>
        {props.right}
      </SvgText>
    </G>
  );
}

/** Speed draws motion lines trailing to the left of a point. */
function Speed(props: { x: number; y: number }) {
  return (
    <Path
      d={`M${props.x} ${props.y - 10} h-26 M${props.x - 4} ${props.y} h-34 M${props.x} ${props.y + 10} h-26`}
      stroke={INK}
      strokeWidth={2.4}
      strokeLinecap="round"
    />
  );
}

/** Banner draws a red strip with a short label, like a competition sign. */
function Banner(props: { label: string; y?: number }) {
  return (
    <G>
      <Rect x={24} y={props.y ?? 8} width={112} height={26} rx={4} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <SvgText
        x={80}
        y={(props.y ?? 8) + 19}
        fontSize={16}
        fontWeight="900"
        fill="#fff"
        textAnchor="middle"
        fontFamily={FONT.hanzi}
      >
        {props.label}
      </SvgText>
    </G>
  );
}

/** Foot draws one footprint. */
function Foot(props: { x: number; y: number; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Path d="M0 -12 q8 0 7 12 q-1 10 -7 10 q-6 0 -7 -10 q-1 -12 7 -12 Z" fill={INK} />
      <Circle cx={-4} cy={-17} r={2} fill={INK} />
      <Circle cx={1} cy={-18} r={2} fill={INK} />
      <Circle cx={6} cy={-16} r={2} fill={INK} />
    </G>
  );
}

/** Ground draws the grass strip at the foot of an outdoor scene. */
function Ground() {
  return <Rect x={0} y={100} width={160} height={20} rx={0} fill="#9AD9A8" />;
}

export const HSK4_U9_SCENES: Partial<Record<WordId, () => ReactNode>> = {
  健身: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Place x={40} y={20} size={80}>
        <LiArt />
      </Place>
      <Dumbbell x={34} y={44} rotate={-70} />
      <Dumbbell x={126} y={44} rotate={70} />
      <Drop x={112} y={22} />
    </G>
  ),
  健身房: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={14} y={20} width={132} height={86} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={22} y={84} width={50} height={8} rx={3} fill={INK} />
      <Path d="M30 84 l10 -26 h16" stroke={INK} strokeWidth={3} fill="none" />
      <Dumbbell x={110} y={90} />
      <Dumbbell x={110} y={70} />
      <Rect x={96} y={32} width={28} height={20} rx={3} fill={COLORS.sky} stroke={INK} strokeWidth={1.4} />
      <Path d="M100 46 l6 -6 l5 4 l8 -8" stroke="#fff" strokeWidth={2} fill="none" />
    </G>
  ),
  教练: () => (
    <G>
      <Backdrop />
      <Place x={14} y={22} size={86}>
        <LiArt />
      </Place>
      <Path d="M58 98 q20 -40 40 -46" stroke={COLORS.red} strokeWidth={2} fill="none" />
      <Rect x={96} y={44} width={24} height={14} rx={7} fill="#9C97A6" stroke={INK} strokeWidth={1.6} />
      <Circle cx={104} cy={51} r={3} fill={INK} />
      <Path d="M126 42 l10 -6 M128 52 h12 M126 62 l10 6" stroke={INK} strokeWidth={2} strokeLinecap="round" />
      <Rect x={104} y={70} width={40} height={30} rx={3} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Path d="M110 80 h28 M110 88 h20" stroke={COLORS.muted} strokeWidth={2} />
    </G>
  ),
  力气: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={40} y={30} size={80}>
        <LiArt />
      </Place>
      <Rect x={22} y={26} width={116} height={6} rx={3} fill="#9C97A6" stroke={INK} strokeWidth={1.4} />
      <Rect x={10} y={10} width={16} height={38} rx={4} fill={INK} />
      <Rect x={134} y={10} width={16} height={38} rx={4} fill={INK} />
      <Sparkle x={30} y={70} r={7} />
      <Sparkle x={132} y={70} r={7} />
    </G>
  ),
  汗: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Place x={34} y={24} size={90}>
        <RinaArt />
      </Place>
      <Drop x={60} y={28} s={1.3} />
      <Drop x={104} y={30} s={1.3} />
      <Drop x={112} y={58} />
      <Drop x={46} y={58} />
      <Circle cx={136} cy={22} r={12} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  敢: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={96} y={60} width={50} height={46} fill="#9AD9A8" />
      <Path d="M20 60 h80 v4 h-80 Z" fill="#C98A4B" stroke={INK} strokeWidth={1.4} />
      <Rect x={20} y={64} width={6} height={42} fill="#C98A4B" />
      <Place x={56} y={8} size={56}>
        <RinaArt />
      </Place>
      <Path d="M120 80 q6 -6 12 0 t12 0" stroke={COLORS.sky} strokeWidth={2} fill="none" />
      <Rect x={96} y={60} width={50} height={46} fill={COLORS.sky} opacity={0.5} />
      <Sparkle x={40} y={20} r={7} />
    </G>
  ),
  排球: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Ground />
      <Net />
      <Volleyball x={56} y={24} r={16} />
    </G>
  ),
  操场: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={10} y={40} width={140} height={70} rx={34} fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      <Rect x={28} y={52} width={104} height={46} rx={22} fill="#9AD9A8" stroke="#fff" strokeWidth={2} />
      <Path d="M80 52 v46" stroke="#fff" strokeWidth={2} />
      <Circle cx={80} cy={75} r={9} fill="none" stroke="#fff" strokeWidth={2} />
      <Rect x={20} y={14} width={4} height={28} fill={INK} />
      <Path d="M24 14 h18 l-4 6 l4 6 h-18 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.2} />
    </G>
  ),
  球队: () => (
    <G>
      <Backdrop />
      <Jersey x={36} y={66} n="7" color={COLORS.sky} />
      <Jersey x={80} y={58} n="1" color={COLORS.sky} />
      <Jersey x={124} y={66} n="9" color={COLORS.sky} />
      <Volleyball x={80} y={18} r={12} />
    </G>
  ),
  球迷: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={4} y={40} size={70}>
        <LiArt />
      </Place>
      <Place x={82} y={40} size={70}>
        <RinaArt />
      </Place>
      <Path d="M30 40 l-4 -26 M30 14 h22 v12 h-22" stroke={INK} strokeWidth={1.8} fill={COLORS.red} />
      <Path d="M132 40 l4 -26 M136 14 h-22 v12 h22" stroke={INK} strokeWidth={1.8} fill={COLORS.sky} />
      <Path d="M70 20 q10 -10 20 0" stroke={INK} strokeWidth={2} fill="none" />
      <Sparkle x={80} y={34} r={6} />
    </G>
  ),
  队: () => (
    <G>
      <Backdrop />
      <Jersey x={30} y={60} n="2" color={COLORS.red} />
      <Jersey x={63} y={60} n="4" color={COLORS.red} />
      <Jersey x={96} y={60} n="6" color={COLORS.red} />
      <Jersey x={129} y={60} n="8" color={COLORS.red} />
      <Path d="M12 98 h136" stroke={INK} strokeWidth={2} strokeDasharray="6 4" />
    </G>
  ),
  队员: () => (
    <G>
      <Backdrop />
      <Jersey x={40} y={66} n="5" color="#B9C0CC" />
      <Jersey x={120} y={66} n="3" color="#B9C0CC" />
      <Jersey x={80} y={56} n="10" color={COLORS.sky} />
      <Sparkle x={104} y={24} r={7} />
    </G>
  ),
  队长: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Jersey x={80} y={64} n="1" color={COLORS.sky} band />
      <Path
        d="M62 22 l8 12 l10 -14 l10 14 l8 -12 l-4 20 h-28 Z"
        fill={COLORS.gold}
        stroke={INK}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
    </G>
  ),
  乒乓球: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M14 80 h132 l-12 14 h-108 Z" fill={COLORS.jade} stroke={INK} strokeWidth={1.8} />
      <Path d="M80 70 v18" stroke={INK} strokeWidth={2} />
      <Paddle x={36} y={48} rotate={-30} />
      <Paddle x={124} y={48} rotate={30} color={INK} />
      <Circle cx={88} cy={36} r={5} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Path d="M60 52 q12 -24 22 -18" stroke={INK} strokeWidth={1.4} strokeDasharray="3 3" fill="none" />
    </G>
  ),
  场: () => (
    <G>
      <Backdrop />
      <Score left="2" right="1" x={50} y={8} />
      <Rect x={22} y={48} width={52} height={40} rx={6} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Rect x={86} y={48} width={52} height={40} rx={6} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Volleyball x={48} y={68} r={12} />
      <Volleyball x={112} y={68} r={12} />
      <SvgText x={48} y={106} fontSize={12} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        1
      </SvgText>
      <SvgText x={112} y={106} fontSize={12} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        2
      </SvgText>
    </G>
  ),
  速度: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M30 96 a50 50 0 0 1 100 0" stroke={INK} strokeWidth={3} fill="#fff" />
      <Path d="M38 96 a42 42 0 0 1 20 -36" stroke={COLORS.jade} strokeWidth={6} fill="none" />
      <Path d="M102 60 a42 42 0 0 1 20 36" stroke={COLORS.red} strokeWidth={6} fill="none" />
      <Path d="M80 96 L112 62" stroke={COLORS.red} strokeWidth={4} strokeLinecap="round" />
      <Circle cx={80} cy={96} r={6} fill={INK} />
    </G>
  ),
  快速: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={66} y={26} size={76}>
        <RinaArt />
      </Place>
      <Speed x={64} y={60} />
      <Speed x={60} y={90} />
    </G>
  ),
  步: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Foot x={34} y={92} rotate={10} />
      <Foot x={62} y={70} rotate={10} />
      <Foot x={94} y={60} rotate={10} />
      <Foot x={124} y={38} rotate={10} />
    </G>
  ),
  赢: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={34} y={30} size={92}>
        <RinaArt />
      </Place>
      <Path d="M36 70 l-14 -40 M124 70 l14 -40" stroke={COLORS.jade} strokeWidth={6} strokeLinecap="round" />
      <Score left="3" right="0" x={50} y={6} />
      <Sparkle x={20} y={20} r={7} />
      <Sparkle x={142} y={20} r={7} />
    </G>
  ),
  输: () => (
    <G>
      <Backdrop color="#E8E6EE" />
      <G transform="rotate(10 80 70)">
        <Place x={38} y={32} size={86}>
          <LiArt />
        </Place>
      </G>
      <Score left="0" right="3" x={50} y={6} />
      <Path d="M62 70 q2 6 0 10" stroke={COLORS.sky} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  打败: () => (
    <G>
      <Backdrop />
      <Score left="3" right="1" x={50} y={6} />
      <Jersey x={52} y={72} n="1" color={COLORS.sky} />
      <G transform="rotate(80 118 92)">
        <Jersey x={118} y={80} n="2" color={COLORS.red} />
      </G>
      <Sparkle x={24} y={50} r={8} />
      <Path d="M30 100 h100" stroke={INK} strokeWidth={2} />
    </G>
  ),
  赢得: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={8} y={30} size={80}>
        <RinaArt />
      </Place>
      <Trophy x={112} y={60} />
      <Sparkle x={140} y={26} r={7} />
      <Sparkle x={86} y={22} r={5} />
    </G>
  ),
  棒: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path
        d="M62 100 v-40 h14 l12 -34 q10 0 8 14 l-4 16 h22 q10 2 8 12 l-6 26 q-2 8 -10 8 Z"
        fill="#F1C9A5"
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Rect x={44} y={58} width={18} height={44} rx={3} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Sparkle x={30} y={30} r={9} />
      <Sparkle x={134} y={34} r={8} color={COLORS.flame} />
    </G>
  ),
  大赛: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Banner label="排球大赛" />
      <Ground />
      <Net />
      <Volleyball x={110} y={74} r={12} />
    </G>
  ),
  参赛: () => (
    <G>
      <Backdrop />
      <Rect x={44} y={20} width={72} height={86} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <SvgText x={80} y={52} fontSize={26} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        15
      </SvgText>
      <Circle cx={52} cy={28} r={3} fill={INK} />
      <Circle cx={108} cy={28} r={3} fill={INK} />
      <Volleyball x={80} y={80} r={14} />
    </G>
  ),
  获奖: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={4} y={30} size={76}>
        <RinaArt />
      </Place>
      <Path d="M100 20 l10 24 M124 20 l-10 24" stroke={COLORS.red} strokeWidth={6} />
      <Circle cx={112} cy={62} r={20} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <SvgText x={112} y={70} fontSize={20} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        1
      </SvgText>
      <Sparkle x={146} y={50} r={7} />
    </G>
  ),
  奖: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Trophy x={80} y={70} scale={1.6} />
      <Sparkle x={28} y={30} r={8} />
      <Sparkle x={132} y={28} r={8} />
    </G>
  ),
  奖金: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Rect x={50} y={20} width={60} height={84} rx={6} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Circle cx={80} cy={58} r={16} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <SvgText x={80} y={65} fontSize={18} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        ¥
      </SvgText>
      <Trophy x={132} y={84} scale={0.7} />
    </G>
  ),
};
