import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK2_U4_WORDS } from '../../content/vocab/hsk2-u4';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { Hand, INK, Place, Sparkle } from '../sceneKit';

/** Room draws the inside of a room: a wall and a floor line. */
function Room(props: { wall?: string }) {
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.wall ?? COLORS.goldSoft} />
      <Path d="M0 96 h160 v10 q0 14 -14 14 h-132 q-14 0 -14 -14 Z" fill="#E8D5B5" />
      <Path d="M0 96 h160" stroke={INK} strokeWidth={2} />
    </G>
  );
}

/** Bed draws a single bed with a pillow and blanket, seen from the side. */
function Bed(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={0} y={0} width={10} height={44} rx={3} fill="#8B5A2B" stroke={INK} strokeWidth={1.8} />
      <Rect x={6} y={22} width={90} height={14} rx={3} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Rect x={12} y={12} width={22} height={12} rx={5} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Path d="M36 22 h60 v14 h-60 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.8} />
      <Path d="M8 36 v10 M92 36 v10" stroke={INK} strokeWidth={3} />
    </G>
  );
}

/** Door draws a door in its frame; open swings it inwards to show the doorway. */
function Door(props: { x: number; y: number; open?: boolean; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={0} y={0} width={40} height={70} fill={props.open ? '#FFF8E8' : '#8B5A2B'} stroke={INK} strokeWidth={2} />
      {props.open ? (
        <Path d="M0 0 l-14 8 v70 l14 -8 Z" fill="#A9733F" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      ) : (
        <Circle cx={32} cy={38} r={3} fill={COLORS.gold} stroke={INK} strokeWidth={1} />
      )}
    </G>
  );
}

/** Table draws a small table seen from the side. */
function Table(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={0} y={0} width={60} height={8} rx={2} fill="#C98B4E" stroke={INK} strokeWidth={1.8} />
      <Path d="M6 8 v32 M54 8 v32" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    </G>
  );
}

/** Chair draws a simple chair facing left. */
function Chair(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M24 -24 v44" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Rect x={0} y={14} width={28} height={6} rx={2} fill="#C98B4E" stroke={INK} strokeWidth={1.6} />
      <Path d="M3 20 v20 M24 20 v20" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
    </G>
  );
}

/** Book draws a closed book lying flat. */
function Book(props: { x: number; y: number; color?: string; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={0} y={0} width={28} height={10} rx={2} fill={props.color ?? COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Path d="M3 7 h22" stroke="#fff" strokeWidth={2} />
    </G>
  );
}

/** Cat draws a sitting cat facing right. */
function Cat(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M-14 0 q-2 -22 14 -24 q16 2 14 24 Z" fill={COLORS.flame} stroke={INK} strokeWidth={1.6} />
      <Circle cx={4} cy={-28} r={10} fill={COLORS.flame} stroke={INK} strokeWidth={1.6} />
      <Path
        d="M-4 -34 l2 -10 l6 6 M8 -38 l6 -6 l2 10"
        fill={COLORS.flame}
        stroke={INK}
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
      <Circle cx={1} cy={-29} r={1.4} fill={INK} />
      <Circle cx={8} cy={-29} r={1.4} fill={INK} />
      <Path d="M-14 -2 q-12 0 -10 -14" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </G>
  );
}

/** Spot draws a gold target ring that marks the place a word points at. */
function Spot(props: { x: number; y: number; r?: number }) {
  return (
    <Circle cx={props.x} cy={props.y} r={props.r ?? 14} fill="none" stroke={COLORS.red} strokeWidth={3} strokeDasharray="5 4" />
  );
}

/** Box draws a cube used as the reference object for position words. */
function Box(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M0 12 l12 -12 h40 v40 l-12 12 h-40 Z" fill="#E8D5B5" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M0 12 h40 v40 M40 12 l12 -12" stroke={INK} strokeWidth={2} fill="none" />
    </G>
  );
}

/** PositionScene shows a box with a red ball at one of the six positions a 面 word names. */
function PositionScene(props: { at: 'front' | 'back' | 'in' | 'out' | 'on' | 'under' }) {
  const ball = { front: [62, 96], back: [104, 50], in: [76, 74], out: [138, 92], on: [76, 40], under: [76, 104] }[props.at];
  const behind = props.at === 'back';
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      {behind && <Circle cx={ball[0]} cy={ball[1]} r={10} fill={COLORS.red} stroke={INK} strokeWidth={1.8} />}
      {props.at === 'under' ? (
        <G>
          <Path
            d="M50 52 l12 -12 h40 v40 l-12 12 h-40 Z"
            fill="#E8D5B5"
            stroke={INK}
            strokeWidth={2}
            strokeLinejoin="round"
            opacity={0.95}
          />
          <Path d="M50 52 h40 v40 M90 52 l12 -12" stroke={INK} strokeWidth={2} fill="none" />
          <Path d="M54 92 v14 M86 92 v14" stroke={INK} strokeWidth={3} />
        </G>
      ) : props.at === 'in' ? (
        <G>
          <Path d="M50 52 l12 -12 h40 v40 l-12 12 h-40 Z" fill="#E8D5B5" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
          <Path d="M50 52 h40 v40 M90 52 l12 -12" stroke={INK} strokeWidth={2} fill="none" />
          <Rect x={58} y={60} width={26} height={26} fill="#C9B08A" stroke={INK} strokeWidth={1.4} />
        </G>
      ) : (
        <Box x={50} y={50} />
      )}
      {!behind && <Circle cx={ball[0]} cy={ball[1]} r={10} fill={COLORS.red} stroke={INK} strokeWidth={1.8} />}
    </G>
  );
}

/** Kid draws Rina's younger brother as a small figure in a red shirt. */
function Kid(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={-10} y={-24} width={20} height={24} rx={6} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Circle cx={0} cy={-34} r={10} fill="#E9B48C" stroke={INK} strokeWidth={1.6} />
      <Path d="M-10 -38 q10 -10 20 0" fill="#24212B" />
      <Path d="M-6 0 v12 M6 0 v12" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    </G>
  );
}

/** SideArrow draws a big arrow with a label pointing left or right. */
function SideArrow(props: { dir: 'left' | 'right'; label: string }) {
  const flip = props.dir === 'left';
  return (
    <G>
      <G transform={flip ? 'translate(160 0) scale(-1 1)' : undefined}>
        <Path
          d="M30 46 h60 v-18 l40 32 l-40 32 v-18 h-60 Z"
          fill={COLORS.jade}
          stroke={INK}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
      </G>
      <SvgText x={80} y={68} fontSize={22} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.hanzi}>
        {props.label}
      </SvgText>
    </G>
  );
}

/** HSK2_U4_SCENES draws every word taught in HSK 2 unit 4 (rooms & positions). */
export const HSK2_U4_SCENES: Record<keyof typeof HSK2_U4_WORDS, () => ReactNode> = {
  床: () => (
    <G>
      <Room wall={COLORS.skySoft} />
      <Bed x={30} y={52} scale={1.1} />
    </G>
  ),
  门: () => (
    <G>
      <Room />
      <Door x={58} y={26} />
    </G>
  ),
  打开: () => (
    <G>
      <Room />
      <Door x={70} y={26} open />
      <Place x={14} y={40} size={56}>
        <RinaArt />
      </Place>
      <Hand x={66} y={66} rotate={80} />
      <Sparkle x={122} y={30} />
    </G>
  ),
  着: () => (
    <G>
      <Room wall={COLORS.jadeSoft} />
      <Door x={36} y={26} open />
      <Rect x={96} y={40} width={44} height={30} rx={4} fill={INK} />
      <Rect x={100} y={44} width={36} height={22} rx={2} fill={COLORS.sky} />
      <Path d="M112 70 l-6 10 M124 70 l6 10" stroke={INK} strokeWidth={2.4} />
      <Sparkle x={140} y={34} r={5} />
    </G>
  ),
  面: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Box x={54} y={36} />
      <SvgText x={80} y={28} fontSize={14} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.hanzi}>
        上面
      </SvgText>
      <SvgText x={80} y={110} fontSize={14} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.hanzi}>
        下面
      </SvgText>
      <SvgText x={74} y={80} fontSize={14} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.hanzi}>
        里面
      </SvgText>
      <SvgText x={134} y={72} fontSize={14} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.hanzi}>
        外面
      </SvgText>
    </G>
  ),
  前面: () => <PositionScene at="front" />,
  后面: () => <PositionScene at="back" />,
  里面: () => <PositionScene at="in" />,
  外面: () => <PositionScene at="out" />,
  上面: () => <PositionScene at="on" />,
  下面: () => <PositionScene at="under" />,
  旁边: () => (
    <G>
      <Room />
      <Bed x={14} y={52} scale={0.9} />
      <Chair x={110} y={58} />
      <Spot x={122} y={76} r={22} />
    </G>
  ),
  门口: () => (
    <G>
      <Room />
      <Door x={60} y={26} open />
      <Place x={86} y={44} size={52}>
        <LiArt />
      </Place>
      <Spot x={80} y={80} r={30} />
    </G>
  ),
  左: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <SideArrow dir="left" label="左" />
    </G>
  ),
  右: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <SideArrow dir="right" label="右" />
    </G>
  ),
  左边: () => (
    <G>
      <Room />
      <Table x={50} y={56} />
      <Cat x={30} y={96} />
      <Spot x={30} y={78} r={22} />
    </G>
  ),
  右边: () => (
    <G>
      <Room />
      <Table x={50} y={56} />
      <Cat x={130} y={96} />
      <Spot x={130} y={78} r={22} />
    </G>
  ),
  拿: () => (
    <G>
      <Room wall={COLORS.jadeSoft} />
      <Kid x={70} y={84} scale={1.3} />
      <Path d="M80 58 l14 -4" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Book x={96} y={44} color={COLORS.sky} scale={1.2} />
      <Hand x={100} y={58} rotate={-20} />
    </G>
  ),
};
