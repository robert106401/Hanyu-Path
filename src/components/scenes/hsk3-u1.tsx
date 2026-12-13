import type { ReactNode } from "react";
import {
  Circle,
  Ellipse,
  G,
  Line,
  Path,
  Rect,
  Text as SvgText,
} from "react-native-svg";
import type { HSK3_U1_WORDS } from "../../content/vocab/hsk3-u1";
import { COLORS, FONT } from "../../theme";
import { INK, School, Sparkle } from "../sceneKit";

const SKIN = "#EDBE98";
const HAIR = "#2B2730";
const GREY = "#C9C4CC";

/** Hair lists the hair shapes a Person can have. */
const Hair = {
  Short: "short",
  Long: "long",
  Scarf: "scarf",
  Bald: "bald",
} as const;
type Hair = (typeof Hair)[keyof typeof Hair];

/**
 * Person draws a standing figure with feet at (x, y): h sets the height and
 * w the body width (1 is average), so heights and builds compare side by side.
 */
function Person(props: {
  x: number;
  y: number;
  h: number;
  w?: number;
  shirt: string;
  hair?: Hair;
  hairColor?: string;
  cane?: boolean;
}) {
  const s = props.h / 100;
  const w = props.w ?? 1;
  const hair = props.hair ?? Hair.Short;
  const hc = props.hairColor ?? HAIR;
  const bodyW = 26 * w;
  return (
    <G
      transform={`translate(${props.x} ${props.y}) scale(${s}) translate(0 -100)`}
    >
      <Rect
        x={-bodyW / 2 + 3}
        y={66}
        width={8}
        height={34}
        rx={3}
        fill="#4A4552"
      />
      <Rect
        x={bodyW / 2 - 11}
        y={66}
        width={8}
        height={34}
        rx={3}
        fill="#4A4552"
      />
      <Rect
        x={-bodyW / 2}
        y={32}
        width={bodyW}
        height={38}
        rx={10 * Math.min(w, 1.4)}
        fill={props.shirt}
        stroke={INK}
        strokeWidth={1.6}
      />
      {hair === Hair.Long && (
        <Path d="M-14 16 Q-16 40 -10 44 L10 44 Q16 40 14 16 Z" fill={hc} />
      )}
      {hair === Hair.Scarf ? (
        <Path
          d="M-16 20 Q-16 0 0 0 Q16 0 16 20 L18 40 Q0 46 -18 40 Z"
          fill={hc}
          stroke={INK}
          strokeWidth={1.4}
        />
      ) : null}
      <Circle
        cx={0}
        cy={18}
        r={hair === Hair.Scarf ? 11 : 14}
        fill={SKIN}
        stroke={INK}
        strokeWidth={1.6}
      />
      {(hair === Hair.Short || hair === Hair.Long) && (
        <Path
          d="M-14 16 Q-12 2 0 3 Q12 2 14 16 Q6 9 0 10 Q-8 9 -14 16 Z"
          fill={hc}
        />
      )}
      {hair === Hair.Bald && (
        <Path
          d="M-14 18 Q-14 10 -10 8 M14 18 Q14 10 10 8"
          stroke={hc}
          strokeWidth={3}
          fill="none"
        />
      )}
      <Circle cx={-5} cy={19} r={1.8} fill={INK} />
      <Circle cx={5} cy={19} r={1.8} fill={INK} />
      <Path
        d="M-4 25 Q0 28 4 25"
        stroke={INK}
        strokeWidth={1.4}
        fill="none"
        strokeLinecap="round"
      />
      {props.cane && (
        <Path
          d="M16 52 L22 100 M16 52 Q16 46 22 48"
          stroke="#8B5A2B"
          strokeWidth={3}
          fill="none"
          strokeLinecap="round"
        />
      )}
    </G>
  );
}

/** Part names the piece of a big face that a picture points at. */
const Part = {
  Hair: "hair",
  Face: "face",
  Ear: "ear",
  Mouth: "mouth",
  None: "none",
} as const;
type Part = (typeof Part)[keyof typeof Part];

/** BigFace draws a large head centred at (cx, cy) and rings the part the word names in red. */
function BigFace(props: { cx: number; cy: number; part: Part; r?: number }) {
  const r = props.r ?? 34;
  const ring = (p: Part) =>
    props.part === p
      ? { stroke: COLORS.red, strokeWidth: 4 }
      : { stroke: INK, strokeWidth: 2 };
  return (
    <G transform={`translate(${props.cx} ${props.cy}) scale(${r / 34})`}>
      <Ellipse cx={-34} cy={4} rx={7} ry={11} fill={SKIN} {...ring(Part.Ear)} />
      <Ellipse cx={34} cy={4} rx={7} ry={11} fill={SKIN} {...ring(Part.Ear)} />
      <Circle cx={0} cy={0} r={34} fill={SKIN} {...ring(Part.Face)} />
      <Path
        d="M-35 -2 Q-36 -38 0 -38 Q36 -38 35 -2 Q28 -22 0 -22 Q-26 -22 -35 -2 Z"
        fill={HAIR}
        {...(props.part === Part.Hair
          ? { stroke: COLORS.red, strokeWidth: 4 }
          : {})}
      />
      <Circle cx={-12} cy={2} r={3.5} fill={INK} />
      <Circle cx={12} cy={2} r={3.5} fill={INK} />
      <Path
        d="M-10 16 Q0 24 10 16"
        fill={props.part === Part.Mouth ? COLORS.redSoft : "none"}
        {...ring(Part.Mouth)}
        strokeLinecap="round"
      />
      <Circle cx={-20} cy={12} r={4} fill="#F4A5A0" opacity={0.6} />
      <Circle cx={20} cy={12} r={4} fill="#F4A5A0" opacity={0.6} />
    </G>
  );
}

/** Kitten draws a small sitting cat; hearts can float above it. */
function Kitten(props: {
  x: number;
  y: number;
  scale?: number;
  color?: string;
}) {
  const c = props.color ?? "#F2A65A";
  return (
    <G
      transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}
    >
      <Ellipse
        cx={0}
        cy={22}
        rx={20}
        ry={16}
        fill={c}
        stroke={INK}
        strokeWidth={1.6}
      />
      <Path
        d="M-16 -4 L-14 -22 L-4 -12 Z M16 -4 L14 -22 L4 -12 Z"
        fill={c}
        stroke={INK}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <Circle cx={0} cy={0} r={16} fill={c} stroke={INK} strokeWidth={1.6} />
      <Circle cx={-6} cy={-1} r={2.4} fill={INK} />
      <Circle cx={6} cy={-1} r={2.4} fill={INK} />
      <Path d="M-3 6 Q0 9 3 6" stroke={INK} strokeWidth={1.4} fill="none" />
    </G>
  );
}

/** Heart draws a small red heart centred at (x, y). */
function Heart(props: { x: number; y: number; s?: number }) {
  const s = props.s ?? 1;
  return (
    <Path
      transform={`translate(${props.x} ${props.y}) scale(${s})`}
      d="M0 6 C-10 -2 -6 -10 0 -5 C6 -10 10 -2 0 6 Z"
      fill={COLORS.red}
      stroke={INK}
      strokeWidth={1}
    />
  );
}

/** Label writes a short tag in the scene, in the UI font. */
function Label(props: {
  x: number;
  y: number;
  text: string;
  color?: string;
  size?: number;
}) {
  return (
    <SvgText
      x={props.x}
      y={props.y}
      fontSize={props.size ?? 14}
      fontWeight="900"
      fill={props.color ?? INK}
      textAnchor="middle"
      fontFamily={FONT.ui}
    >
      {props.text}
    </SvgText>
  );
}

const ground = (
  <Rect x={0} y={104} width={160} height={16} rx={0} fill="#E9DFCF" />
);

/** HSK3_U1_SCENES draws every word taught in HSK 3 unit 1 (new term, new faces). */
export const HSK3_U1_SCENES: Record<
  Exclude<keyof typeof HSK3_U1_WORDS, "个个">,
  () => ReactNode
> = {
  学期: () => (
    <G>
      <Rect
        x={0}
        y={0}
        width={160}
        height={120}
        rx={14}
        fill={COLORS.skySoft}
      />
      <Rect
        x={14}
        y={18}
        width={132}
        height={84}
        rx={10}
        fill="#fff"
        stroke={INK}
        strokeWidth={2}
      />
      <Rect x={14} y={18} width={132} height={20} rx={10} fill={COLORS.red} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Rect
          key={i}
          x={22 + (i % 3) * 40}
          y={46 + Math.floor(i / 3) * 26}
          width={34}
          height={20}
          rx={4}
          fill={i < 4 ? COLORS.jadeSoft : COLORS.locked}
          stroke={i < 4 ? COLORS.jade : INK}
          strokeWidth={1.4}
        />
      ))}
      <Path
        d="M24 56 H136"
        stroke={COLORS.jade}
        strokeWidth={3}
        strokeLinecap="round"
        opacity={0.5}
      />
    </G>
  ),
  年级: () => (
    <G>
      <Rect
        x={0}
        y={0}
        width={160}
        height={120}
        rx={14}
        fill={COLORS.goldSoft}
      />
      {[1, 2, 3, 4].map((n, i) => (
        <G key={n}>
          <Rect
            x={14 + i * 34}
            y={92 - i * 18}
            width={34}
            height={20 + i * 18}
            fill={n === 3 ? COLORS.gold : "#fff"}
            stroke={INK}
            strokeWidth={1.6}
          />
          <Label x={31 + i * 34} y={106} text={String(n)} />
        </G>
      ))}
      <Person x={99} y={56} h={44} shirt={COLORS.sky} />
    </G>
  ),
  班级: () => (
    <G>
      <Rect
        x={0}
        y={0}
        width={160}
        height={120}
        rx={14}
        fill={COLORS.jadeSoft}
      />
      <Rect
        x={52}
        y={8}
        width={56}
        height={22}
        rx={5}
        fill="#fff"
        stroke={INK}
        strokeWidth={2}
      />
      <Label x={80} y={24} text="3-A" color={COLORS.jade} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Person
          key={i}
          x={24 + i * 22}
          y={i % 2 ? 112 : 104}
          h={58}
          shirt={
            [
              COLORS.red,
              COLORS.sky,
              COLORS.gold,
              COLORS.jade,
              COLORS.flame,
              COLORS.sky,
            ][i]
          }
          hair={i % 3 === 1 ? Hair.Scarf : Hair.Short}
          hairColor={i % 3 === 1 ? "#B983D9" : HAIR}
        />
      ))}
    </G>
  ),
  男生: () => (
    <G>
      <Rect
        x={0}
        y={0}
        width={160}
        height={120}
        rx={14}
        fill={COLORS.skySoft}
      />
      <School x={84} y={30} />
      {ground}
      <Person x={46} y={112} h={88} shirt={COLORS.sky} />
      <Rect
        x={56}
        y={56}
        width={14}
        height={20}
        rx={4}
        fill={COLORS.red}
        stroke={INK}
        strokeWidth={1.4}
      />
    </G>
  ),
  女生: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#FCE8F1" />
      <School x={84} y={30} />
      {ground}
      <Person
        x={46}
        y={112}
        h={88}
        shirt={COLORS.red}
        hair={Hair.Scarf}
        hairColor="#B983D9"
      />
      <Rect
        x={54}
        y={62}
        width={16}
        height={12}
        rx={2}
        fill={COLORS.gold}
        stroke={INK}
        strokeWidth={1.4}
      />
    </G>
  ),
  来自: () => (
    <G>
      <Rect
        x={0}
        y={0}
        width={160}
        height={120}
        rx={14}
        fill={COLORS.skySoft}
      />
      <Circle
        cx={30}
        cy={84}
        r={18}
        fill={COLORS.jadeSoft}
        stroke={INK}
        strokeWidth={1.6}
      />
      <Circle
        cx={130}
        cy={40}
        r={18}
        fill={COLORS.goldSoft}
        stroke={INK}
        strokeWidth={1.6}
      />
      <Path
        d="M44 72 Q80 20 114 42"
        stroke={COLORS.red}
        strokeWidth={3}
        fill="none"
        strokeDasharray="6 5"
      />
      <Path d="M114 42 l-12 -2 l6 10 Z" fill={COLORS.red} />
      <Person x={30} y={96} h={30} shirt={COLORS.sky} />
      <Person x={130} y={52} h={30} shirt={COLORS.sky} />
    </G>
  ),
  长_zhang: () => (
    <G>
      <Rect
        x={0}
        y={0}
        width={160}
        height={120}
        rx={14}
        fill={COLORS.jadeSoft}
      />
      {ground}
      <Person x={30} y={112} h={40} shirt={COLORS.gold} />
      <Person x={74} y={112} h={64} shirt={COLORS.gold} />
      <Person x={122} y={112} h={92} shirt={COLORS.gold} />
      <Path
        d="M40 60 Q60 40 84 36"
        stroke={COLORS.jade}
        strokeWidth={3}
        fill="none"
      />
      <Path
        d="M88 34 Q104 18 118 14"
        stroke={COLORS.jade}
        strokeWidth={3}
        fill="none"
      />
      <Path d="M118 14 l-10 -1 l5 9 Z" fill={COLORS.jade} />
    </G>
  ),
  像: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#FCE8F1" />
      <BigFace cx={42} cy={62} part={Part.None} r={28} />
      <BigFace cx={118} cy={68} part={Part.None} r={22} />
      <Label x={80} y={72} text="≈" color={COLORS.red} size={30} />
    </G>
  ),
  头发: () => (
    <G>
      <Rect
        x={0}
        y={0}
        width={160}
        height={120}
        rx={14}
        fill={COLORS.goldSoft}
      />
      <BigFace cx={80} cy={66} part={Part.Hair} />
    </G>
  ),
  脸: () => (
    <G>
      <Rect
        x={0}
        y={0}
        width={160}
        height={120}
        rx={14}
        fill={COLORS.skySoft}
      />
      <BigFace cx={80} cy={66} part={Part.Face} />
    </G>
  ),
  耳朵: () => (
    <G>
      <Rect
        x={0}
        y={0}
        width={160}
        height={120}
        rx={14}
        fill={COLORS.jadeSoft}
      />
      <BigFace cx={80} cy={66} part={Part.Ear} />
    </G>
  ),
  嘴: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#FCE8F1" />
      <BigFace cx={80} cy={66} part={Part.Mouth} />
    </G>
  ),
  身高: () => (
    <G>
      <Rect
        x={0}
        y={0}
        width={160}
        height={120}
        rx={14}
        fill={COLORS.skySoft}
      />
      {ground}
      <Rect
        x={96}
        y={12}
        width={18}
        height={92}
        fill="#fff"
        stroke={INK}
        strokeWidth={1.6}
      />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <Line
          key={i}
          x1={96}
          y1={20 + i * 10}
          x2={i % 2 ? 102 : 106}
          y2={20 + i * 10}
          stroke={INK}
          strokeWidth={1.2}
        />
      ))}
      <Person x={70} y={112} h={84} shirt={COLORS.red} />
      <Path
        d="M56 27 H118"
        stroke={COLORS.red}
        strokeWidth={2.4}
        strokeDasharray="4 3"
      />
    </G>
  ),
  矮: () => (
    <G>
      <Rect
        x={0}
        y={0}
        width={160}
        height={120}
        rx={14}
        fill={COLORS.goldSoft}
      />
      {ground}
      <Person x={52} y={112} h={92} shirt={COLORS.sky} />
      <Person x={108} y={112} h={56} shirt={COLORS.red} />
      <Path
        d="M108 50 v-12 m-6 6 l6 6 l6 -6"
        stroke={COLORS.red}
        strokeWidth={2.4}
        fill="none"
        strokeLinecap="round"
      />
    </G>
  ),
  胖: () => (
    <G>
      <Rect
        x={0}
        y={0}
        width={160}
        height={120}
        rx={14}
        fill={COLORS.jadeSoft}
      />
      {ground}
      <Person x={80} y={112} h={90} w={1.9} shirt={COLORS.gold} />
    </G>
  ),
  瘦: () => (
    <G>
      <Rect
        x={0}
        y={0}
        width={160}
        height={120}
        rx={14}
        fill={COLORS.skySoft}
      />
      {ground}
      <Person x={80} y={112} h={94} w={0.6} shirt={COLORS.jade} />
    </G>
  ),
  又: () => (
    <G>
      <Rect
        x={0}
        y={0}
        width={160}
        height={120}
        rx={14}
        fill={COLORS.goldSoft}
      />
      {ground}
      <Person x={44} y={112} h={96} w={0.6} shirt={COLORS.sky} />
      <Rect
        x={84}
        y={22}
        width={64}
        height={26}
        rx={13}
        fill="#fff"
        stroke={INK}
        strokeWidth={1.6}
      />
      <Label x={116} y={40} text="↑ tall" color={COLORS.sky} size={13} />
      <Rect
        x={84}
        y={58}
        width={64}
        height={26}
        rx={13}
        fill="#fff"
        stroke={INK}
        strokeWidth={1.6}
      />
      <Label x={116} y={76} text="↔ thin" color={COLORS.jade} size={13} />
      <Label x={70} y={58} text="+" color={COLORS.red} size={22} />
    </G>
  ),
  老: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#F1ECE4" />
      {ground}
      <Person
        x={70}
        y={112}
        h={84}
        shirt="#8E7CC3"
        hair={Hair.Bald}
        hairColor={GREY}
        cane
      />
    </G>
  ),
  老人: () => (
    <G>
      <Rect
        x={0}
        y={0}
        width={160}
        height={120}
        rx={14}
        fill={COLORS.jadeSoft}
      />
      {ground}
      <Person
        x={52}
        y={112}
        h={80}
        shirt="#8E7CC3"
        hair={Hair.Bald}
        hairColor={GREY}
        cane
      />
      <Person
        x={108}
        y={112}
        h={74}
        shirt={COLORS.flame}
        hair={Hair.Long}
        hairColor={GREY}
        cane
      />
    </G>
  ),
  年轻: () => (
    <G>
      <Rect
        x={0}
        y={0}
        width={160}
        height={120}
        rx={14}
        fill={COLORS.skySoft}
      />
      {ground}
      <Person x={80} y={112} h={90} shirt={COLORS.red} />
      <Sparkle x={40} y={34} r={8} />
      <Sparkle x={120} y={26} r={6} />
      <Sparkle x={126} y={60} r={5} />
    </G>
  ),
  出生: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#FCE8F1" />
      <Rect
        x={26}
        y={56}
        width={108}
        height={44}
        rx={10}
        fill="#fff"
        stroke={INK}
        strokeWidth={2}
      />
      <Path d="M32 100 v12 M128 100 v12" stroke={INK} strokeWidth={3} />
      <Ellipse
        cx={86}
        cy={66}
        rx={34}
        ry={14}
        fill={COLORS.skySoft}
        stroke={INK}
        strokeWidth={1.6}
      />
      <Circle
        cx={54}
        cy={62}
        r={13}
        fill={SKIN}
        stroke={INK}
        strokeWidth={1.6}
      />
      <Path
        d="M49 62 q2 2 4 0 M56 62 q2 2 4 0"
        stroke={INK}
        strokeWidth={1.4}
        fill="none"
      />
      <Heart x={80} y={30} s={1.4} />
      <Heart x={110} y={22} />
    </G>
  ),
  男人: () => (
    <G>
      <Rect
        x={0}
        y={0}
        width={160}
        height={120}
        rx={14}
        fill={COLORS.skySoft}
      />
      {ground}
      <Person x={80} y={112} h={96} w={1.2} shirt="#4F6D8F" />
      <Path d="M76 50 l4 18 l4 -18 Z" fill={COLORS.red} />
    </G>
  ),
  女人: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#FCE8F1" />
      {ground}
      <Person x={80} y={112} h={92} shirt={COLORS.red} hair={Hair.Long} />
    </G>
  ),
  聪明: () => (
    <G>
      <Rect
        x={0}
        y={0}
        width={160}
        height={120}
        rx={14}
        fill={COLORS.goldSoft}
      />
      <BigFace cx={64} cy={74} part={Part.None} r={30} />
      <Circle
        cx={120}
        cy={30}
        r={16}
        fill={COLORS.gold}
        stroke={INK}
        strokeWidth={2}
      />
      <Rect
        x={113}
        y={44}
        width={14}
        height={10}
        rx={2}
        fill="#C9C4CC"
        stroke={INK}
        strokeWidth={1.4}
      />
      <Path
        d="M120 6 v-4 M100 14 l-4 -4 M140 14 l4 -4 M96 32 h-6 M144 32 h6"
        stroke={COLORS.goldEdge}
        strokeWidth={2.4}
        strokeLinecap="round"
      />
    </G>
  ),
  可爱: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#FCE8F1" />
      <Kitten x={80} y={68} scale={1.5} />
      <Heart x={34} y={30} s={1.4} />
      <Heart x={128} y={24} />
      <Heart x={130} y={56} s={1.2} />
    </G>
  ),
  认得: () => (
    <G>
      <Rect
        x={0}
        y={0}
        width={160}
        height={120}
        rx={14}
        fill={COLORS.jadeSoft}
      />
      {ground}
      <Person x={44} y={112} h={80} shirt={COLORS.sky} />
      <Person
        x={118}
        y={112}
        h={80}
        shirt={COLORS.red}
        hair={Hair.Scarf}
        hairColor="#B983D9"
      />
      <Circle
        cx={60}
        cy={20}
        r={14}
        fill="#fff"
        stroke={INK}
        strokeWidth={1.6}
      />
      <Path
        d="M53 20 l5 5 l9 -10"
        stroke={COLORS.jade}
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
      />
    </G>
  ),
  脚: () => (
    <G>
      <Rect
        x={0}
        y={0}
        width={160}
        height={120}
        rx={14}
        fill={COLORS.skySoft}
      />
      <Path
        d="M66 20 Q92 16 96 44 Q100 76 90 96 Q80 108 64 102 Q52 96 56 76 Q60 56 56 40 Q54 24 66 20 Z"
        fill={SKIN}
        stroke={COLORS.red}
        strokeWidth={3}
      />
      {[0, 1, 2, 3, 4].map((i) => (
        <Circle
          key={i}
          cx={62 + i * 7}
          cy={14 + Math.abs(i - 1) * 2}
          r={5 - i * 0.5}
          fill={SKIN}
          stroke={INK}
          strokeWidth={1.4}
        />
      ))}
    </G>
  ),
};
