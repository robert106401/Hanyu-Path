import type { ReactNode } from 'react';
import { Circle, G, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK2_U10_WORDS } from '../../content/vocab/hsk2-u10';
import { COLORS, FONT } from '../../theme';
import { FamilyArt, FamilyMember, LiArt, RinaArt } from '../characters';
import { House, INK, Place, Sparkle } from '../sceneKit';

/** Arrow draws a thick motion arrow from one point to another. */
function Arrow(props: { x1: number; y1: number; x2: number; y2: number; color?: string }) {
  const color = props.color ?? COLORS.jade;
  const angle = Math.atan2(props.y2 - props.y1, props.x2 - props.x1);
  const head = (turn: number) => `${props.x2 - 12 * Math.cos(angle + turn)} ${props.y2 - 12 * Math.sin(angle + turn)}`;
  return (
    <G>
      <Line x1={props.x1} y1={props.y1} x2={props.x2} y2={props.y2} stroke={color} strokeWidth={6} strokeLinecap="round" />
      <Path
        d={`M${head(0.6)} L${props.x2} ${props.y2} L${head(-0.6)}`}
        stroke={color}
        strokeWidth={6}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  );
}

/** Speaker marks where Rina, the one talking, stands: 来 moves toward her, 去 away from her. */
function Speaker(props: { x: number; y: number }) {
  return (
    <G>
      <Circle cx={props.x + 19} cy={props.y + 20} r={21} fill={COLORS.goldSoft} stroke={COLORS.gold} strokeWidth={3} />
      <Place x={props.x} y={props.y} size={38}>
        <RinaArt />
      </Place>
    </G>
  );
}

/** Where says where Rina stands in a motion scene, if she is shown at all. */
type Where = 'inside' | 'outside' | 'none';

/** DoorScene shows Li Ming going into or out of a house, with Rina inside or outside to set 来 or 去. */
function DoorScene(props: { inward: boolean; speaker: Where; home?: boolean }) {
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.home ? COLORS.redSoft : COLORS.skySoft} />
      <Path d="M0 108 h160" stroke={COLORS.lineEdge} strokeWidth={3} />
      <House x={76} y={22} scale={1.02} heart={props.home} />
      <Place x={props.inward ? 0 : 36} y={46} size={60}>
        <LiArt />
      </Place>
      {props.inward ? <Arrow x1={50} y1={98} x2={100} y2={98} /> : <Arrow x1={104} y1={98} x2={30} y2={98} />}
      {props.speaker === 'inside' && <Speaker x={98} y={62} />}
      {props.speaker === 'outside' && <Speaker x={4} y={4} />}
    </G>
  );
}

/** StairScene shows Li Ming on stairs going up or down, with Rina at the top or bottom. */
function StairScene(props: { up: boolean; speaker: 'top' | 'bottom' }) {
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Path
        d="M20 112 h24 v-18 h24 v-18 h24 v-18 h24 v-18 h24 v72 Z"
        fill="#E8D7B9"
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Place x={56} y={30} size={52}>
        <LiArt />
      </Place>
      {props.up ? <Arrow x1={44} y1={88} x2={100} y2={40} /> : <Arrow x1={100} y1={40} x2={44} y2={88} />}
      {props.speaker === 'top' ? <Speaker x={118} y={0} /> : <Speaker x={2} y={70} />}
    </G>
  );
}

/** RoadScene shows Li Ming crossing a road toward Rina or away from her. */
function RoadScene(props: { towardSpeaker: boolean }) {
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Rect x={58} y={0} width={44} height={120} fill="#8E8A96" />
      {[10, 40, 70, 100].map((y) => (
        <Rect key={y} x={60} y={y} width={40} height={10} fill="#fff" />
      ))}
      <Place x={0} y={40} size={56}>
        <LiArt />
      </Place>
      <Arrow x1={44} y1={60} x2={116} y2={60} />
      {props.towardSpeaker ? <Speaker x={116} y={42} /> : <Speaker x={8} y={4} />}
    </G>
  );
}

/** Ticket draws an admission ticket with a tear-off stub and a small picture on it. */
function Ticket(props: { x: number; y: number; rotate?: number; color: string; children?: ReactNode }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Path
        d="M0 0 h96 v18 a8 8 0 0 0 0 16 v18 h-96 v-18 a8 8 0 0 0 0 -16 Z"
        fill={props.color}
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Line x1={70} y1={4} x2={70} y2={48} stroke={INK} strokeWidth={1.6} strokeDasharray="4 4" />
      <Circle cx={83} cy={26} r={5} fill="#fff" stroke={INK} strokeWidth={1.4} />
      {props.children}
    </G>
  );
}

/** Suitcase draws a travel case with a handle and stickers. */
function Suitcase(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M18 0 v-10 h24 v10" stroke={INK} strokeWidth={3} fill="none" />
      <Rect x={0} y={0} width={60} height={52} rx={8} fill={COLORS.red} stroke={INK} strokeWidth={2.2} />
      <Path d="M16 0 v52 M44 0 v52" stroke={COLORS.redEdge} strokeWidth={3} />
      <Circle cx={30} cy={20} r={7} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
      <Circle cx={12} cy={60} r={4} fill={INK} />
      <Circle cx={48} cy={60} r={4} fill={INK} />
    </G>
  );
}

/** Plane draws a small passenger plane flying to the right. */
function Plane(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M0 10 h44 q10 0 10 5 q0 5 -10 5 h-44 Z" fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Path d="M18 12 l-8 -14 h8 l14 14 Z M18 18 l-8 14 h8 l14 -14 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      <Path d="M0 10 l-6 -10 h6 l8 10 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.4} />
    </G>
  );
}

/** HSK2_U10_SCENES draws every word taught in HSK 2 unit 10 (a day out). */
export const HSK2_U10_SCENES: Record<keyof typeof HSK2_U10_WORDS, () => ReactNode> = {
  旅游: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Circle cx={132} cy={24} r={12} fill={COLORS.gold} />
      <Plane x={82} y={30} />
      <Suitcase x={86} y={56} />
      <Place x={0} y={22} size={90}>
        <RinaArt />
      </Place>
    </G>
  ),
  票: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Ticket x={26} y={20} rotate={-8} color="#fff" />
      <Ticket x={40} y={50} rotate={6} color={COLORS.skySoft}>
        <Path d="M12 36 h46 M16 36 v-14 h38 v14" stroke={INK} strokeWidth={2} fill="none" />
        <Circle cx={24} cy={38} r={4} fill={INK} />
        <Circle cx={46} cy={38} r={4} fill={INK} />
      </Ticket>
    </G>
  ),
  门票: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Path
        d="M14 104 v-60 h44 v60 M10 44 h52 l-26 -20 Z"
        fill="none"
        stroke={COLORS.red}
        strokeWidth={5}
        strokeLinejoin="round"
      />
      <Ticket x={58} y={40} rotate={-6} color={COLORS.gold}>
        <Path
          d="M14 40 v-20 h40 v20 M10 20 h48 l-24 -12 Z"
          stroke={COLORS.redEdge}
          strokeWidth={2.4}
          fill="none"
          strokeLinejoin="round"
        />
      </Ticket>
      <Sparkle x={146} y={26} />
    </G>
  ),
  出去: () => <DoorScene inward={false} speaker="inside" />,
  进去: () => <DoorScene inward speaker="outside" />,
  进: () => <DoorScene inward speaker="none" />,
  出: () => <DoorScene inward={false} speaker="none" />,
  进来: () => <DoorScene inward speaker="inside" />,
  出来: () => <DoorScene inward={false} speaker="outside" />,
  回来: () => <DoorScene inward speaker="inside" home />,
  回去: () => <DoorScene inward speaker="outside" home />,
  上来: () => <StairScene up speaker="top" />,
  上去: () => <StairScene up speaker="bottom" />,
  下来: () => <StairScene up={false} speaker="bottom" />,
  下去: () => <StairScene up={false} speaker="top" />,
  过来: () => <RoadScene towardSpeaker />,
  过去: () => <RoadScene towardSpeaker={false} />,
  起来: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Rect x={8} y={88} width={56} height={10} rx={3} fill="#8B5A2B" />
      <Place x={10} y={52} size={52}>
        <FamilyArt member={FamilyMember.Brother} />
      </Place>
      <Arrow x1={70} y1={96} x2={92} y2={44} />
      <Place x={84} y={10} size={84}>
        <FamilyArt member={FamilyMember.Brother} />
      </Place>
      <SvgText x={46} y={24} fontSize={22} fontWeight="900" fill={COLORS.sky} textAnchor="middle" fontFamily={FONT.ui}>
        z z
      </SvgText>
    </G>
  ),
};
