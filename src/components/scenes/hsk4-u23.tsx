import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK4_U23_WORDS } from '../../content/vocab/hsk4-u23';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt, WangArt } from '../characters';
import { Bubble, INK, Place, Sparkle } from '../sceneKit';

/** Backdrop fills the 160×120 picture box with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.skySoft} />;
}

/** Label writes short Latin text, numbers or marks inside a scene. */
function Label(props: { x: number; y: number; text: string; size?: number; color?: string }) {
  return (
    <SvgText x={props.x} y={props.y} fontSize={props.size ?? 14} fontWeight="900" fill={props.color ?? INK} textAnchor="middle" fontFamily={FONT.ui}>
      {props.text}
    </SvgText>
  );
}

/** Stage draws a small stage with red curtains and a microphone. */
function Stage(props: { x: number; y: number; w: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={60} width={props.w} height={14} fill="#A86E3F" stroke={INK} strokeWidth={2} />
      <Path d={`M0 0 h${props.w * 0.22} q-6 30 0 60 h-${props.w * 0.22} Z`} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Path d={`M${props.w} 0 h-${props.w * 0.22} q6 30 0 60 h${props.w * 0.22} Z`} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Rect x={0} y={-6} width={props.w} height={8} fill={COLORS.redEdge} />
    </G>
  );
}

/** Mic draws a microphone on a stand. */
function Mic(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M0 8 V40 M-8 40 h16" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <Rect x={-5} y={-6} width={10} height={16} rx={5} fill="#7A7684" stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** Poster draws a notice board poster with a heading strip. */
function Poster(props: { x: number; y: number; color?: string; children?: ReactNode }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={70} height={84} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={0} y={0} width={70} height={18} rx={4} fill={props.color ?? COLORS.red} />
      {props.children}
    </G>
  );
}

/** Voter draws a small person, with one arm raised when up is true. */
function Voter(props: { x: number; y: number; up: boolean; color: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M-11 34 Q-11 14 0 14 Q11 14 11 34 Z" fill={props.color} stroke={INK} strokeWidth={1.4} />
      <Circle cx={0} cy={6} r={8} fill="#E2AA80" stroke={INK} strokeWidth={1.4} />
      {props.up && <Path d="M8 18 L14 -6" stroke={INK} strokeWidth={3} strokeLinecap="round" />}
    </G>
  );
}

/** Trophy draws a gold cup; place puts a number on it. */
function Trophy(props: { x: number; y: number; place?: string; color?: string; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M-20 0 h40 v10 q0 24 -20 26 q-20 -2 -20 -26 Z" fill={props.color ?? COLORS.gold} stroke={INK} strokeWidth={2} />
      <Path d="M-20 6 q-12 0 -10 10 q2 8 12 8 M20 6 q12 0 10 10 q-2 8 -12 8" stroke={INK} strokeWidth={2} fill="none" />
      <Rect x={-4} y={36} width={8} height={10} fill={props.color ?? COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Rect x={-14} y={46} width={28} height={8} rx={2} fill="#8B5A2B" stroke={INK} strokeWidth={1.6} />
      {props.place && <Label x={0} y={22} text={props.place} size={16} />}
    </G>
  );
}

/** Calendar draws a month grid with a few days highlighted as one block. */
function Calendar(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={80} height={70} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={0} y={0} width={80} height={14} rx={6} fill={COLORS.sky} />
      {Array.from({ length: 4 }, (_, r) =>
        Array.from({ length: 7 }, (__, c) => (
          <Rect key={`${r}-${c}`} x={5 + c * 10.5} y={20 + r * 12} width={8} height={8} rx={1} fill={r === 1 || r === 2 ? COLORS.gold : COLORS.line} />
        )),
      )}
    </G>
  );
}

/** HSK4_U23_SCENES draws every word taught in HSK 4 unit 23 (a Chinese contest). */
export const HSK4_U23_SCENES: Record<keyof typeof HSK4_U23_WORDS, () => ReactNode> = {
  举办: () => (
    <G>
      <Backdrop />
      <Place x={4} y={36} size={76}>
        <WangArt />
      </Place>
      <Poster x={82} y={18}>
        <Mic x={35} y={36} />
      </Poster>
    </G>
  ),
  举行: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Stage x={20} y={26} w={120} />
      <Mic x={80} y={46} />
      <Sparkle x={52} y={40} r={6} />
      <Sparkle x={110} y={40} r={6} />
    </G>
  ),
  活动: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Circle cx={40} cy={50} r={14} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Path d="M40 64 v34 M28 76 h24 M40 98 l-10 14 M40 98 l10 14" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Circle cx={84} cy={34} r={10} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Path d="M84 44 v30 M72 50 l12 6 l12 -6 M84 74 l-8 14 M84 74 l10 12" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Rect x={110} y={56} width={36} height={30} rx={4} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Path d="M114 64 h28 M114 72 h20" stroke="#fff" strokeWidth={3} />
    </G>
  ),
  报名: () => (
    <G>
      <Backdrop />
      <Poster x={14} y={16}>
        {[30, 44, 58, 72].map((y, i) => (
          <G key={y}>
            <Label x={12} y={y + 4} text={String(i + 1)} size={10} />
            <Path d={`M20 ${y} h${i === 3 ? 20 : 42}`} stroke={i === 3 ? COLORS.sky : COLORS.lineEdge} strokeWidth={3} strokeLinecap="round" />
          </G>
        ))}
      </Poster>
      <Place x={86} y={36} size={72}>
        <RinaArt />
      </Place>
    </G>
  ),
  期: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Calendar x={14} y={24} />
      <Path d="M100 36 h44 v54 h-44 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Label x={122} y={70} text="No.3" size={13} color={COLORS.red} />
    </G>
  ),
  举: () => (
    <G>
      <Backdrop />
      <Place x={30} y={30} size={88}>
        <LiArt />
      </Place>
      <Path d="M100 86 L118 26" stroke={COLORS.sky} strokeWidth={9} strokeLinecap="round" />
      <Circle cx={119} cy={20} r={8} fill="#E2AA80" stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  为_wei2: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={40} y={30} size={80}>
        <RinaArt />
      </Place>
      <Rect x={50} y={92} width={60} height={18} rx={9} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Path d="M70 101 l4 -6 l6 6 l6 -6 l4 6" stroke={COLORS.gold} strokeWidth={2.4} fill="none" />
      <Sparkle x={30} y={30} r={7} />
      <Sparkle x={130} y={30} r={7} />
    </G>
  ),
  优秀: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={30} y={18} width={64} height={84} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Label x={62} y={72} text="A+" size={34} color={COLORS.red} />
      <Path d="M118 30 l6 12 l13 2 l-10 9 l3 13 l-12 -7 l-12 7 l3 -13 l-10 -9 l13 -2 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  多数: () => (
    <G>
      <Backdrop />
      {[0, 1, 2, 3, 4].map((i) => (
        <Voter key={i} x={20 + i * 30} y={60} up={i !== 4} color={i !== 4 ? COLORS.jade : COLORS.lineEdge} />
      ))}
    </G>
  ),
  少数: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Voter key={i} x={20 + i * 30} y={60} up={i === 0} color={i === 0 ? COLORS.red : COLORS.lineEdge} />
      ))}
    </G>
  ),
  加入: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Voter x={84} y={56} up={false} color={COLORS.jade} />
      <Voter x={112} y={56} up={false} color={COLORS.jade} />
      <Voter x={140} y={56} up={false} color={COLORS.jade} />
      <Place x={0} y={40} size={64}>
        <LiArt />
      </Place>
      <Path d="M56 80 h12 l-5 -5 M68 80 l-5 5" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </G>
  ),
  人数: () => (
    <G>
      <Backdrop />
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => <Voter key={`${r}${c}`} x={22 + c * 22} y={12 + r * 34} up={false} color={COLORS.sky} />),
      )}
      <Bubble x={104} y={40} w={46} label="30" />
    </G>
  ),
  全部: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      {[0, 1, 2, 3].map((i) => (
        <G key={i}>
          <Rect x={18} y={16 + i * 24} width={90} height={18} rx={4} fill="#fff" stroke={INK} strokeWidth={1.6} />
          <Path d={`M24 ${25 + i * 24} l4 4 l8 -8`} stroke={COLORS.jade} strokeWidth={3} fill="none" strokeLinecap="round" />
        </G>
      ))}
      <Label x={134} y={70} text="100%" size={16} color={COLORS.jadeEdge} />
    </G>
  ),
  所有: () => (
    <G>
      <Backdrop />
      {[0, 1, 2, 3, 4].map((i) => (
        <Voter key={i} x={20 + i * 30} y={50} up color={[COLORS.red, COLORS.jade, COLORS.sky, COLORS.gold, COLORS.flame][i]} />
      ))}
      <Path d="M8 100 h144" stroke={INK} strokeWidth={2} />
    </G>
  ),
  丰富: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Mic x={30} y={48} />
      <Rect x={56} y={40} width={34} height={44} rx={3} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      <Path d="M60 50 h26 M60 60 h22 M60 70 h26" stroke="#fff" strokeWidth={2.4} />
      <Path d="M108 82 v-34 l26 -8 v34" stroke={INK} strokeWidth={3} fill="none" />
      <Circle cx={104} cy={84} r={6} fill={INK} />
      <Circle cx={130} cy={76} r={6} fill={INK} />
      <Sparkle x={80} y={24} r={7} />
    </G>
  ),
  进入: () => (
    <G>
      <Backdrop />
      <Rect x={84} y={20} width={56} height={90} fill="#5A3B22" stroke={INK} strokeWidth={2} />
      <Path d="M84 20 L106 28 V114 L84 110 Z" fill="#A86E3F" stroke={INK} strokeWidth={2} />
      <Place x={10} y={36} size={72}>
        <RinaArt />
      </Place>
      <Path d="M70 100 h28 l-6 -6 M98 100 l-6 6" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  入: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={40} y={20} width={80} height={90} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={56} y={40} width={48} height={70} fill={COLORS.skySoft} stroke={INK} strokeWidth={2} />
      <Path d="M80 60 v34 l-10 -10 M80 94 l10 -10" stroke={COLORS.jade} strokeWidth={5} fill="none" strokeLinecap="round" />
    </G>
  ),
  表现: () => (
    <G>
      <Backdrop />
      <Stage x={10} y={24} w={140} />
      <Place x={46} y={10} size={74}>
        <RinaArt />
      </Place>
      <Mic x={110} y={46} />
    </G>
  ),
  不管: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M14 40 q10 -14 24 -4 q12 -12 22 2 q10 4 0 14 h-42 q-8 -6 -4 -12 Z" fill="#C9D6E8" stroke={INK} strokeWidth={1.6} />
      <Path d="M24 60 l-4 10 M38 60 l-4 10 M52 60 l-4 10" stroke={COLORS.sky} strokeWidth={2.4} strokeLinecap="round" />
      <Circle cx={36} cy={96} r={12} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Place x={84} y={30} size={74}>
        <LiArt />
      </Place>
      <Path d="M64 76 h16" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
    </G>
  ),
  得意: () => (
    <G>
      <Backdrop />
      <Place x={30} y={26} size={90}>
        <LiArt />
      </Place>
      <Path d="M120 36 l12 -16 M128 46 l18 -6" stroke={COLORS.gold} strokeWidth={4} strokeLinecap="round" />
      <Label x={136} y={84} text="✓" size={26} color={COLORS.jade} />
    </G>
  ),
  获得: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={4} y={34} size={76}>
        <RinaArt />
      </Place>
      <Trophy x={118} y={40} place="2" color="#D8DEE6" scale={1.1} />
    </G>
  ),
  取得: () => (
    <G>
      <Backdrop />
      <Rect x={30} y={70} width={24} height={36} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Rect x={64} y={50} width={24} height={56} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Rect x={98} y={26} width={24} height={80} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Path d="M24 106 h112" stroke={INK} strokeWidth={2} />
      <Path d="M36 60 L74 40 L110 16" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  成功: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Path d="M30 100 L80 20 L130 100 Z" fill="#9BCB8B" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M80 20 V-0 M80 2 h22 l-6 6 l6 6 h-22" fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Sparkle x={40} y={30} r={7} />
      <Sparkle x={124} y={40} r={7} />
    </G>
  ),
  成为: () => (
    <G>
      <Backdrop />
      <Place x={4} y={44} size={60}>
        <RinaArt />
      </Place>
      <Path d="M66 80 h22 l-6 -6 M88 80 l-6 6" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Place x={86} y={26} size={72}>
        <RinaArt />
      </Place>
      <Rect x={112} y={86} width={30} height={20} rx={2} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Path d="M116 92 h22 M116 98 h16" stroke={INK} strokeWidth={1.6} />
    </G>
  ),
};
