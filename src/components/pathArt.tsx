import Svg, { Circle, Ellipse, G, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import { COLORS, FONT } from '../theme';
import { Lantern } from './characters';

/** PandaPose is what An'an is doing beside a unit's path, so each unit's mascot looks different. */
export const PandaPose = {
  Wave: 'wave',
  Sign: 'sign',
  Cheer: 'cheer',
  Book: 'book',
  Lantern: 'lantern',
  Tea: 'tea',
  Balloon: 'balloon',
  Flag: 'flag',
} as const;
export type PandaPose = (typeof PandaPose)[keyof typeof PandaPose];

const INK = COLORS.ink;
const ARM = { stroke: INK, strokeWidth: 12, strokeLinecap: 'round', fill: 'none' } as const;

/** Arm paths per pose, as [left, right]; poses that hold something in front draw paws separately. */
const ARMS: Record<PandaPose, readonly [string, string]> = {
  wave: ['M32 80 Q26 92 36 98', 'M88 78 Q104 66 100 50'],
  sign: ['M32 80 Q28 88 34 92', 'M88 80 Q92 88 86 92'],
  cheer: ['M30 78 Q18 60 22 44', 'M90 78 Q102 60 98 44'],
  book: ['M32 80 Q30 90 40 94', 'M88 80 Q90 90 80 94'],
  lantern: ['M32 80 Q26 92 36 98', 'M88 78 Q100 70 102 58'],
  tea: ['M32 80 Q26 92 36 98', 'M88 80 Q100 86 96 92'],
  balloon: ['M32 78 Q18 66 20 54', 'M88 80 Q94 92 84 98'],
  flag: ['M32 80 Q26 92 36 98', 'M88 78 Q100 66 100 52'],
};

/** Face is the expression that goes with each pose. */
const Face = { Happy: 'happy', Wink: 'wink', Joy: 'joy', Down: 'down' } as const;
type Face = (typeof Face)[keyof typeof Face];

const FACE_OF: Record<PandaPose, Face> = {
  wave: Face.Wink,
  sign: Face.Happy,
  cheer: Face.Joy,
  book: Face.Down,
  lantern: Face.Happy,
  tea: Face.Joy,
  balloon: Face.Wink,
  flag: Face.Joy,
};

/**
 * PathPanda is An'an in one of several poses for the home path. The sign pose
 * holds up the unit's emblem, which ties the mascot to the unit's theme.
 */
export function PathPanda(props: { pose: PandaPose; emblem: string; size?: number }) {
  const size = props.size ?? 110;
  const [left, right] = ARMS[props.pose];
  const face = FACE_OF[props.pose];
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Ellipse cx={60} cy={112} rx={34} ry={5} fill="#000" opacity={0.08} />
      <PropBehind pose={props.pose} />
      <Ellipse cx={60} cy={86} rx={32} ry={26} fill="#fff" stroke={INK} strokeWidth={3} />
      <Ellipse cx={40} cy={106} rx={11} ry={8} fill={INK} />
      <Ellipse cx={80} cy={106} rx={11} ry={8} fill={INK} />
      <Ellipse cx={60} cy={92} rx={15} ry={13} fill={COLORS.redSoft} />
      <Path d={left} {...ARM} />
      <Path d={right} {...ARM} />
      <PropFront pose={props.pose} emblem={props.emblem} />
      <Circle cx={34} cy={22} r={11} fill={INK} />
      <Circle cx={86} cy={22} r={11} fill={INK} />
      <Circle cx={60} cy={44} r={30} fill="#fff" stroke={INK} strokeWidth={3} />
      <Ellipse cx={47} cy={42} rx={7.5} ry={10} fill={INK} transform="rotate(-25 47 42)" />
      <Ellipse cx={73} cy={42} rx={7.5} ry={10} fill={INK} transform="rotate(25 73 42)" />
      <Eyes face={face} />
      <Ellipse cx={60} cy={52} rx={4.5} ry={3} fill={INK} />
      <Path
        d={face === Face.Joy ? 'M51 57 Q60 68 69 57 Z' : 'M52 57 Q60 66 68 57'}
        stroke={INK}
        strokeWidth={2.6}
        fill={face === Face.Joy ? COLORS.red : 'none'}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx={39} cy={54} r={5} fill={COLORS.red} opacity={0.3} />
      <Circle cx={81} cy={54} r={5} fill={COLORS.red} opacity={0.3} />
    </Svg>
  );
}

function Eyes(props: { face: Face }) {
  const arc = { stroke: '#fff', strokeWidth: 2.6, fill: 'none', strokeLinecap: 'round' } as const;
  switch (props.face) {
    case Face.Joy:
      return (
        <G>
          <Path d="M44 43 Q48 37 52 43" {...arc} />
          <Path d="M68 43 Q72 37 76 43" {...arc} />
        </G>
      );
    case Face.Wink:
      return (
        <G>
          <Circle cx={48} cy={41} r={3} fill="#fff" />
          <Path d="M68 42 Q72 38 76 42" {...arc} />
        </G>
      );
    case Face.Down:
      return (
        <G>
          <Circle cx={49} cy={45} r={2.6} fill="#fff" />
          <Circle cx={71} cy={45} r={2.6} fill="#fff" />
        </G>
      );
    default:
      return (
        <G>
          <Circle cx={48} cy={41} r={3} fill="#fff" />
          <Circle cx={72} cy={41} r={3} fill="#fff" />
        </G>
      );
  }
}

/** PropBehind draws held objects that sit behind the body (poles, strings, steam). */
function PropBehind(props: { pose: PandaPose }) {
  switch (props.pose) {
    case PandaPose.Lantern:
      return (
        <G>
          <Line x1={102} y1={60} x2={110} y2={8} stroke={COLORS.goldEdge} strokeWidth={3} strokeLinecap="round" />
          <Line x1={110} y1={8} x2={110} y2={16} stroke={INK} strokeWidth={1.5} />
          <Ellipse cx={110} cy={26} rx={9} ry={10} fill={COLORS.red} />
          <Rect x={105} y={14} width={10} height={3} rx={1} fill={COLORS.goldEdge} />
          <Rect x={105} y={35} width={10} height={3} rx={1} fill={COLORS.goldEdge} />
          <Path d="M110 38 V46" stroke={COLORS.gold} strokeWidth={2} strokeLinecap="round" />
        </G>
      );
    case PandaPose.Balloon:
      return (
        <G>
          <Path d="M20 54 Q12 40 18 28" stroke={INK} strokeWidth={1.5} fill="none" />
          <Ellipse cx={18} cy={16} rx={11} ry={13} fill={COLORS.sky} />
          <Ellipse cx={14} cy={11} rx={3} ry={4.5} fill="#fff" opacity={0.45} />
          <Path d="M16 29 L20 29 L18 26 Z" fill={COLORS.skyEdge} />
        </G>
      );
    case PandaPose.Flag:
      return (
        <G>
          <Line x1={100} y1={60} x2={100} y2={4} stroke={COLORS.goldEdge} strokeWidth={3} strokeLinecap="round" />
          <Path d="M101 5 Q110 2 118 7 L118 25 Q110 20 101 24 Z" fill={COLORS.red} />
          <Path d="M109 10 l1.6 3.4 3.6.4-2.7 2.4.8 3.6-3.3-1.9-3.3 1.9.8-3.6-2.7-2.4 3.6-.4z" fill={COLORS.gold} />
        </G>
      );
    default:
      return null;
  }
}

/** PropFront draws held objects that sit in front of the body (sign, book, cup). */
function PropFront(props: { pose: PandaPose; emblem: string }) {
  switch (props.pose) {
    case PandaPose.Sign: {
      const chars = [...props.emblem].length;
      return (
        <G>
          <Rect x={26} y={70} width={68} height={32} rx={7} fill={COLORS.gold} stroke={COLORS.goldEdge} strokeWidth={3} />
          <SvgText
            x={60}
            y={93}
            fontSize={chars > 2 ? 15 : 19}
            fontWeight="900"
            fontFamily={FONT.hanzi}
            fill={COLORS.redEdge}
            textAnchor="middle"
          >
            {props.emblem}
          </SvgText>
          <Circle cx={30} cy={90} r={6.5} fill={INK} />
          <Circle cx={90} cy={90} r={6.5} fill={INK} />
        </G>
      );
    }
    case PandaPose.Book:
      return (
        <G>
          <Path d="M60 82 Q46 76 32 80 L34 102 Q47 98 60 104 Z" fill="#fff" stroke={COLORS.skyEdge} strokeWidth={2.5} />
          <Path d="M60 82 Q74 76 88 80 L86 102 Q73 98 60 104 Z" fill="#fff" stroke={COLORS.skyEdge} strokeWidth={2.5} />
          <Path d="M39 86 H53 M39 92 H53 M67 86 H81 M67 92 H81" stroke={COLORS.lockedEdge} strokeWidth={2} strokeLinecap="round" />
          <Circle cx={38} cy={96} r={6} fill={INK} />
          <Circle cx={82} cy={96} r={6} fill={INK} />
        </G>
      );
    case PandaPose.Tea:
      return (
        <G>
          <Path d="M98 76 Q94 70 98 64 M106 76 Q102 70 106 64" stroke={COLORS.lockedEdge} strokeWidth={2} fill="none" strokeLinecap="round" />
          <Path d="M90 80 H112 L109 98 Q101 102 93 98 Z" fill={COLORS.jade} stroke={COLORS.jadeEdge} strokeWidth={2.5} />
          <Path d="M94 86 H108" stroke="#fff" strokeWidth={2} opacity={0.5} strokeLinecap="round" />
          <Circle cx={95} cy={92} r={6} fill={INK} />
        </G>
      );
    default:
      return null;
  }
}

/** Decor is a scenery piece that sits in the open space beside a unit's path. */
export const Decor = { Lantern: 'lantern', Bamboo: 'bamboo', Cloud: 'cloud', Blossom: 'blossom', Hill: 'hill' } as const;
export type Decor = (typeof Decor)[keyof typeof Decor];

/** PathDecor draws one scenery piece, about 64 points wide. */
export function PathDecor(props: { kind: Decor }) {
  switch (props.kind) {
    case Decor.Bamboo:
      return (
        <Svg width={56} height={96} viewBox="0 0 56 96">
          <Rect x={14} y={8} width={8} height={88} rx={4} fill={COLORS.jade} />
          <Rect x={32} y={24} width={7} height={72} rx={3.5} fill={COLORS.jadeEdge} />
          <Path d="M13 34 H23 M13 62 H23 M31 50 H40 M31 76 H40" stroke={COLORS.jadeSoft} strokeWidth={2} />
          <Path d="M22 30 Q36 20 48 24 Q36 32 22 30 M14 52 Q2 44 2 36 Q12 42 14 52 M39 44 Q50 38 54 44 Q46 48 39 44" fill={COLORS.jade} />
        </Svg>
      );
    case Decor.Cloud:
      return (
        <Svg width={84} height={50} viewBox="0 0 84 50">
          <Path
            d="M18 44 Q4 44 6 32 Q8 22 20 24 Q22 8 40 10 Q54 10 56 22 Q70 18 76 30 Q80 44 66 44 Z"
            fill={COLORS.skySoft}
            stroke="#BFE0F7"
            strokeWidth={3}
          />
          <Path d="M24 34 Q32 28 40 34 Q48 40 56 34" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" />
        </Svg>
      );
    case Decor.Blossom:
      return (
        <Svg width={70} height={70} viewBox="0 0 70 70">
          <Path d="M66 66 Q44 50 36 30 Q30 18 14 10 M44 48 Q56 40 60 26" stroke="#8A5A3C" strokeWidth={4} fill="none" strokeLinecap="round" />
          {[
            [16, 12],
            [36, 28],
            [60, 26],
            [48, 50],
            [26, 20],
          ].map(([x, y]) => (
            <G key={`${x}-${y}`}>
              <Circle cx={x} cy={y} r={7} fill="#FFB3C1" />
              <Circle cx={x} cy={y} r={2.5} fill={COLORS.gold} />
            </G>
          ))}
        </Svg>
      );
    case Decor.Hill:
      return (
        <Svg width={90} height={60} viewBox="0 0 90 60">
          <Circle cx={66} cy={16} r={10} fill={COLORS.gold} opacity={0.8} />
          <Path d="M0 58 L28 18 L48 42 L60 30 L90 58 Z" fill={COLORS.jadeSoft} stroke={COLORS.jade} strokeWidth={2.5} strokeLinejoin="round" />
          <Path d="M22 27 L28 18 L34 26 Q28 30 22 27 Z" fill="#fff" />
        </Svg>
      );
    default:
      return <Lantern size={44} />;
  }
}
