import type { ReactNode } from 'react';
import { Circle, G, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK4_U27_WORDS } from '../../content/vocab/hsk4-u27';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt, WangArt } from '../characters';
import { Banknote, Bubble, House, INK, Place, Sparkle } from '../sceneKit';

/** Backdrop fills the 160×120 picture box with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.skySoft} />;
}

/** Label writes short Latin text, such as a number, in the picture. */
function Label(props: { x: number; y: number; text: string; size?: number; color?: string }) {
  return (
    <SvgText
      x={props.x}
      y={props.y}
      fontSize={props.size ?? 14}
      fontWeight="900"
      textAnchor="middle"
      fill={props.color ?? INK}
      fontFamily={FONT.ui}
    >
      {props.text}
    </SvgText>
  );
}

/** Person draws a small round-headed figure in one colour. */
function Person(props: { x: number; y: number; color: string; scale?: number }) {
  const s = props.scale ?? 1;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${s})`}>
      <Path d="M-11 22 q0 -16 11 -16 q11 0 11 16 Z" fill={props.color} stroke={INK} strokeWidth={1.6} />
      <Circle cx={0} cy={0} r={8} fill="#F1C9A5" stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** Paper draws a sheet with a header bar and text lines, such as a CV or a form. */
function Paper(props: { x: number; y: number; w?: number; h?: number; rotate?: number; tint?: string }) {
  const w = props.w ?? 40;
  const h = props.h ?? 52;
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Rect x={0} y={0} width={w} height={h} rx={3} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Rect x={5} y={5} width={w - 10} height={7} rx={2} fill={props.tint ?? COLORS.sky} />
      {Array.from({ length: Math.floor((h - 20) / 8) }, (_, i) => (
        <Line
          key={i}
          x1={6}
          y1={20 + i * 8}
          x2={w - 6 - (i % 2) * 8}
          y2={20 + i * 8}
          stroke={COLORS.lineEdge}
          strokeWidth={2.4}
        />
      ))}
    </G>
  );
}

/** Check draws a green tick in a circle. */
function Check(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 12;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Circle cx={0} cy={0} r={r} fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
      <Path
        d={`M${-r * 0.45} 0 l${r * 0.3} ${r * 0.35} l${r * 0.6} ${-r * 0.7}`}
        stroke="#fff"
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  );
}

/** Phone draws a smartphone 26 wide and 44 tall. */
function Phone(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={26} height={44} rx={5} fill={INK} />
      <Rect x={3} y={5} width={20} height={32} rx={2} fill={COLORS.skySoft} />
      <Circle cx={13} cy={40} r={1.6} fill="#fff" />
    </G>
  );
}

/** GradCap draws a graduation cap with a tassel. */
function GradCap(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M-14 4 v10 q14 8 28 0 v-10" fill={INK} />
      <Path d="M-30 0 l30 -12 l30 12 l-30 12 Z" fill={INK} stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
      <Path d="M0 0 l22 6 v14" stroke={COLORS.gold} strokeWidth={2.4} fill="none" />
      <Circle cx={22} cy={22} r={3} fill={COLORS.gold} />
    </G>
  );
}

/** PuzzlePiece draws one jigsaw piece of side 30 at x,y. */
function PuzzlePiece(props: { x: number; y: number; color: string; dashed?: boolean }) {
  return (
    <Path
      d={`M${props.x} ${props.y} h10 q5 -8 10 0 h10 v10 q8 5 0 10 v10 h-10 q-5 -8 -10 0 h-10 v-10 q8 -5 0 -10 Z`}
      fill={props.dashed ? 'none' : props.color}
      stroke={props.dashed ? COLORS.red : INK}
      strokeWidth={props.dashed ? 2.4 : 1.8}
      strokeDasharray={props.dashed ? '4 3' : undefined}
      strokeLinejoin="round"
    />
  );
}

/** HSK4_U27_SCENES draws every word of HSK 4 unit 27 (finding a job). */
export const HSK4_U27_SCENES: Record<keyof typeof HSK4_U27_WORDS, () => ReactNode> = {
  招聘: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={30} y={14} width={100} height={84} rx={6} fill="#fff" stroke={INK} strokeWidth={2.4} />
      <Rect x={30} y={14} width={100} height={22} rx={6} fill={COLORS.red} />
      <Label x={80} y={31} text="JOBS" size={16} color="#fff" />
      <Person x={60} y={54} color={COLORS.sky} />
      <Person x={100} y={54} color={COLORS.jade} />
      <Label x={80} y={72} text="+" size={22} color={COLORS.red} />
      <Line x1={42} y1={88} x2={118} y2={88} stroke={COLORS.lineEdge} strokeWidth={3} />
    </G>
  ),
  打工: () => (
    <G>
      <Backdrop />
      <Place x={22} y={20} size={88}>
        <RinaArt />
      </Place>
      <Rect x={44} y={86} width={44} height={22} rx={4} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <G transform="translate(118 60)">
        <Path d="M-20 0 h40 q-2 6 -8 6 h-24 q-6 0 -8 -6 Z" fill={COLORS.muted} stroke={INK} strokeWidth={1.6} />
        <Path d="M-8 -16 h16 l-2 16 h-12 Z" fill="#fff" stroke={INK} strokeWidth={1.6} />
        <Path d="M-4 -22 q2 -4 0 -8 M4 -22 q2 -4 0 -8" stroke={COLORS.muted} strokeWidth={1.4} fill="none" />
      </G>
    </G>
  ),
  单位: () => (
    <G>
      <Backdrop />
      <Rect x={40} y={20} width={64} height={88} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      {[0, 1, 2, 3, 4].map((r) => (
        <G key={r}>
          <Rect x={48} y={28 + r * 14} width={14} height={8} fill="#fff" />
          <Rect x={66} y={28 + r * 14} width={14} height={8} fill="#fff" />
          <Rect x={84} y={28 + r * 14} width={14} height={8} fill="#fff" />
        </G>
      ))}
      <Rect x={62} y={94} width={20} height={14} fill={INK} />
      <G transform="translate(126 52)">
        <Rect x={-16} y={-20} width={32} height={42} rx={4} fill="#fff" stroke={INK} strokeWidth={1.8} />
        <Circle cx={0} cy={-6} r={7} fill="#F1C9A5" stroke={INK} strokeWidth={1.4} />
        <Rect x={-10} y={6} width={20} height={4} rx={2} fill={COLORS.sky} />
        <Rect x={-4} y={-26} width={8} height={8} rx={2} fill={COLORS.muted} />
      </G>
    </G>
  ),
  部门: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={60} y={14} width={40} height={22} rx={4} fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      <Path d="M80 36 v12 M32 48 h96 M32 48 v12 M80 48 v12 M128 48 v12" stroke={INK} strokeWidth={2} fill="none" />
      {[12, 60, 108].map((x, i) => (
        <Rect
          key={x}
          x={x}
          y={60}
          width={40}
          height={22}
          rx={4}
          fill={i === 1 ? COLORS.gold : '#fff'}
          stroke={i === 1 ? COLORS.red : INK}
          strokeWidth={i === 1 ? 3 : 1.8}
        />
      ))}
      <Person x={72} y={92} color={COLORS.sky} scale={0.7} />
      <Person x={88} y={92} color={COLORS.flame} scale={0.7} />
    </G>
  ),
  人员: () => (
    <G>
      <Backdrop />
      {[
        [40, COLORS.sky],
        [80, COLORS.jade],
        [120, COLORS.flame],
      ].map(([x, c]) => (
        <G key={x}>
          <Person x={x as number} y={48} color={c as string} scale={1.6} />
          <Rect x={(x as number) - 7} y={70} width={14} height={10} rx={2} fill="#fff" stroke={INK} strokeWidth={1.2} />
        </G>
      ))}
      <Line x1={10} y1={96} x2={150} y2={96} stroke={INK} strokeWidth={2} />
    </G>
  ),
  条件: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={40} y={14} width={80} height={94} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      {[30, 56, 82].map((y) => (
        <G key={y}>
          <Rect x={50} y={y} width={14} height={14} rx={3} fill="#fff" stroke={INK} strokeWidth={1.6} />
          <Line x1={72} y1={y + 7} x2={110} y2={y + 7} stroke={COLORS.lineEdge} strokeWidth={3} strokeLinecap="round" />
        </G>
      ))}
      <Label x={57} y={42} text="1" size={11} />
      <Label x={57} y={68} text="2" size={11} />
      <Label x={57} y={94} text="3" size={11} />
    </G>
  ),
  符合: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={30} y={30} width={60} height={60} fill={COLORS.sky} stroke={INK} strokeWidth={1.8} />
      <PuzzlePiece x={60} y={45} color={COLORS.skySoft} dashed />
      <PuzzlePiece x={104} y={45} color={COLORS.gold} />
      <Path d="M100 40 q-10 -16 -26 -6" stroke={INK} strokeWidth={2} fill="none" strokeDasharray="4 3" />
      <Check x={136} y={30} r={10} />
    </G>
  ),
  毕业: () => (
    <G>
      <Backdrop />
      <GradCap x={60} y={46} scale={1.3} />
      <G transform="translate(110 76) rotate(-20)">
        <Rect x={-24} y={-8} width={48} height={16} rx={8} fill="#fff" stroke={INK} strokeWidth={1.8} />
        <Rect x={-4} y={-9} width={8} height={18} fill={COLORS.red} />
      </G>
      <Sparkle x={124} y={30} />
      <Sparkle x={24} y={90} r={5} color={COLORS.flame} />
    </G>
  ),
  毕业生: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={32} y={24} size={90}>
        <LiArt />
      </Place>
      <GradCap x={77} y={30} scale={0.9} />
      <G transform="translate(126 90) rotate(-20)">
        <Rect x={-18} y={-6} width={36} height={12} rx={6} fill="#fff" stroke={INK} strokeWidth={1.6} />
        <Rect x={-3} y={-7} width={6} height={14} fill={COLORS.red} />
      </G>
    </G>
  ),
  能够: () => (
    <G>
      <Backdrop />
      <Place x={8} y={34} size={80}>
        <RinaArt />
      </Place>
      <Bubble x={74} y={22} w={64} label="中文" hanzi />
      <Check x={128} y={78} r={13} />
    </G>
  ),
  工资: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Path d="M30 50 h70 v50 h-70 Z" fill="#E9C98B" stroke={INK} strokeWidth={2} />
      <Path d="M30 50 l35 24 l35 -24" fill="none" stroke={INK} strokeWidth={1.6} />
      <Banknote x={110} y={38} label="100" rotate={-12} />
      <Banknote x={118} y={70} label="100" rotate={8} />
    </G>
  ),
  正式: () => (
    <G>
      <Backdrop />
      <G transform="translate(80 60)">
        <Rect x={-36} y={-30} width={72} height={52} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
        <Rect x={-36} y={-30} width={72} height={12} rx={6} fill={COLORS.red} />
        <Circle cx={-16} cy={0} r={10} fill="#F1C9A5" stroke={INK} strokeWidth={1.4} />
        <Path d="M-16 10 l-4 10 h8 Z" fill={COLORS.sky} />
        <Line x1={2} y1={-4} x2={28} y2={-4} stroke={COLORS.lineEdge} strokeWidth={3} />
        <Line x1={2} y1={6} x2={22} y2={6} stroke={COLORS.lineEdge} strokeWidth={3} />
        <Rect x={-6} y={-38} width={12} height={10} rx={2} fill={COLORS.muted} stroke={INK} strokeWidth={1.2} />
      </G>
      <Check x={124} y={88} r={10} />
    </G>
  ),
  暂时: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={56} y={14} width={48} height={8} rx={3} fill="#8B5A2B" stroke={INK} strokeWidth={1.6} />
      <Rect x={56} y={98} width={48} height={8} rx={3} fill="#8B5A2B" stroke={INK} strokeWidth={1.6} />
      <Path
        d="M62 22 h36 q0 26 -16 38 q16 12 16 38 h-36 q0 -26 16 -38 q-16 -12 -16 -38 Z"
        fill="#fff"
        stroke={INK}
        strokeWidth={2}
      />
      <Path d="M68 34 h24 q-2 14 -12 22 q-10 -8 -12 -22 Z" fill={COLORS.gold} />
      <Path d="M80 62 v18 M70 98 q10 -16 20 0" stroke={COLORS.goldEdge} strokeWidth={2.4} fill={COLORS.gold} />
    </G>
  ),
  目前: () => (
    <G>
      <Backdrop />
      <Line x1={14} y1={80} x2={146} y2={80} stroke={INK} strokeWidth={3} strokeLinecap="round" />
      {[26, 54, 106, 134].map((x) => (
        <Circle key={x} cx={x} cy={80} r={4} fill={COLORS.lineEdge} stroke={INK} strokeWidth={1.4} />
      ))}
      <Circle cx={80} cy={80} r={8} fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      <G transform="translate(80 40)">
        <Circle cx={0} cy={0} r={20} fill="#fff" stroke={INK} strokeWidth={2.4} />
        <Path d="M0 0 v-13 M0 0 l9 5" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
      </G>
      <Path d="M80 62 v8" stroke={COLORS.red} strokeWidth={3} />
    </G>
  ),
  专门: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      {[38, 28, 18, 8].map((r, i) => (
        <Circle key={r} cx={70} cy={62} r={r} fill={i % 2 ? '#fff' : COLORS.red} stroke={INK} strokeWidth={1.6} />
      ))}
      <Line x1={70} y1={62} x2={136} y2={24} stroke={INK} strokeWidth={3} />
      <Path d="M136 24 l8 -10 M136 24 l12 2 M130 28 l6 -12 M130 28 l14 0" stroke={COLORS.sky} strokeWidth={2.4} />
    </G>
  ),
  经验: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      {[
        [30, 90, COLORS.sky],
        [36, 76, COLORS.red],
        [28, 62, COLORS.jade],
      ].map(([x, y, c]) => (
        <Rect
          key={y as number}
          x={x as number}
          y={y as number}
          width={56}
          height={14}
          rx={2}
          fill={c as string}
          stroke={INK}
          strokeWidth={1.6}
        />
      ))}
      <G transform="translate(116 56)">
        <Circle cx={0} cy={0} r={22} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
        <Path d="M0 -12 l4 8 l9 1 l-7 6 l2 9 l-8 -5 l-8 5 l2 -9 l-7 -6 l9 -1 Z" fill="#fff" />
        <Path
          d="M-12 18 l-6 24 l10 -6 l6 8 l4 -20 M12 18 l6 24 l-10 -6 l-6 8 l-4 -20"
          fill={COLORS.red}
          stroke={INK}
          strokeWidth={1.2}
        />
      </G>
    </G>
  ),
  经历: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Path
        d="M18 100 q30 -10 30 -34 q0 -24 34 -24 q30 0 30 -18 q0 -10 30 -10"
        stroke="#C8A27A"
        strokeWidth={8}
        fill="none"
        strokeLinecap="round"
      />
      {[
        [26, 96, COLORS.sky],
        [52, 56, COLORS.red],
        [104, 34, COLORS.gold],
        [140, 16, COLORS.flame],
      ].map(([x, y, c]) => (
        <G key={x as number}>
          <Line x1={x as number} y1={y as number} x2={x as number} y2={(y as number) - 18} stroke={INK} strokeWidth={2} />
          <Path d={`M${x} ${(y as number) - 18} h14 l-4 5 l4 5 h-14 Z`} fill={c as string} stroke={INK} strokeWidth={1.2} />
        </G>
      ))}
    </G>
  ),
  从中: () => (
    <G>
      <Backdrop />
      <Path d="M40 80 h60 v30 h-60 Z" fill="#C8763A" stroke={INK} strokeWidth={2} />
      <Path d="M40 80 l-12 -12 h60 l12 12 M100 80 l14 -12" fill="#E09C5A" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <G transform="translate(76 40)">
        <Circle cx={0} cy={0} r={16} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
        <Rect x={-7} y={14} width={14} height={8} rx={2} fill={COLORS.muted} stroke={INK} strokeWidth={1.4} />
      </G>
      <G stroke={COLORS.goldEdge} strokeWidth={3} strokeLinecap="round">
        <Line x1={50} y1={30} x2={42} y2={24} />
        <Line x1={102} y1={30} x2={110} y2={24} />
        <Line x1={76} y1={14} x2={76} y2={6} />
      </G>
    </G>
  ),
  缺少: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={30} y={20} width={100} height={80} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Line x1={80} y1={20} x2={80} y2={100} stroke={INK} strokeWidth={1.4} />
      <Line x1={30} y1={60} x2={130} y2={60} stroke={INK} strokeWidth={1.4} />
      <Rect x={81} y={61} width={48} height={38} fill={COLORS.goldSoft} />
      <PuzzlePiece x={90} y={64} color={COLORS.goldSoft} dashed />
      <Label x={106} y={88} text="?" size={20} color={COLORS.red} />
    </G>
  ),
  缺: () => (
    <G>
      <Backdrop />
      {[24, 58, 92, 126].map((x, i) => (
        <G key={x}>
          <Rect x={x - 12} y={70} width={24} height={6} rx={2} fill="#8B5A2B" stroke={INK} strokeWidth={1.4} />
          <Line x1={x - 10} y1={76} x2={x - 10} y2={96} stroke={INK} strokeWidth={2} />
          <Line x1={x + 10} y1={76} x2={x + 10} y2={96} stroke={INK} strokeWidth={2} />
          {i !== 2 && <Person x={x} y={46} color={[COLORS.red, COLORS.jade, COLORS.sky, COLORS.flame][i]} scale={1.1} />}
        </G>
      ))}
      <Label x={92} y={60} text="?" size={24} color={COLORS.red} />
    </G>
  ),
  应聘: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={4} y={30} size={74}>
        <RinaArt />
      </Place>
      <Place x={86} y={26} size={70} flip>
        <WangArt />
      </Place>
      <Rect x={70} y={92} width={86} height={10} fill="#8B5A2B" stroke={INK} strokeWidth={1.6} />
      <Paper x={64} y={52} w={28} h={36} rotate={-8} />
    </G>
  ),
  联系: () => (
    <G>
      <Backdrop />
      <Phone x={18} y={40} />
      <Phone x={116} y={40} />
      <Path d="M50 62 q30 -30 60 0" stroke={COLORS.sky} strokeWidth={3} fill="none" strokeDasharray="6 5" />
      <Path d="M70 70 q10 6 20 0" stroke={COLORS.sky} strokeWidth={3} fill="none" />
      <Sparkle x={80} y={40} />
    </G>
  ),
  竞争: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Line x1={136} y1={20} x2={136} y2={104} stroke={COLORS.red} strokeWidth={3} strokeDasharray="5 4" />
      {[
        [40, 34, COLORS.sky],
        [76, 60, COLORS.jade],
        [56, 86, COLORS.flame],
      ].map(([x, y, c]) => (
        <G key={y as number}>
          <Person x={x as number} y={y as number} color={c as string} />
          <Path
            d={`M${(x as number) - 20} ${(y as number) + 6} h-14 M${(x as number) - 18} ${(y as number) + 14} h-10`}
            stroke={INK}
            strokeWidth={2}
            strokeLinecap="round"
          />
        </G>
      ))}
    </G>
  ),
  考虑: () => (
    <G>
      <Backdrop />
      <Place x={10} y={34} size={80}>
        <LiArt />
      </Place>
      <Circle cx={92} cy={40} r={4} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Circle cx={102} cy={30} r={6} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Path d="M108 32 q-6 -22 18 -22 q22 -4 26 14 q6 18 -14 20 q-24 6 -30 -12 Z" fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Label x={130} y={30} text="?" size={20} color={COLORS.sky} />
    </G>
  ),
  接受: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Path d="M48 50 h64 v40 h-64 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M48 50 l32 22 l32 -22" fill="none" stroke={INK} strokeWidth={1.6} />
      <Path
        d="M30 100 q0 -14 20 -12 l20 4 q6 4 0 8 h-14 M130 100 q0 -14 -20 -12 l-20 4 q-6 4 0 8 h14"
        fill="#F1C9A5"
        stroke={INK}
        strokeWidth={1.6}
      />
      <Check x={120} y={42} r={12} />
    </G>
  ),
  既然: () => (
    <G>
      <Backdrop />
      <Path
        d="M14 44 q0 -16 16 -16 q4 -12 18 -6 q14 0 12 14 q6 8 -4 10 h-36 q-8 0 -6 -2 Z"
        fill="#fff"
        stroke={INK}
        strokeWidth={1.8}
      />
      <G stroke={COLORS.sky} strokeWidth={3} strokeLinecap="round">
        <Line x1={24} y1={58} x2={20} y2={70} />
        <Line x1={38} y1={58} x2={34} y2={70} />
        <Line x1={52} y1={58} x2={48} y2={70} />
      </G>
      <Path d="M70 56 h22" stroke={COLORS.red} strokeWidth={5} strokeLinecap="round" />
      <Path d="M90 46 l12 10 l-12 10 Z" fill={COLORS.red} />
      <House x={108} y={40} scale={0.6} heart />
    </G>
  ),
  并且: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <GradCap x={40} y={56} scale={0.9} />
      <Label x={80} y={68} text="+" size={30} color={COLORS.red} />
      <G transform="translate(120 60)">
        <Rect x={-22} y={-14} width={44} height={32} rx={4} fill="#8B5A2B" stroke={INK} strokeWidth={1.8} />
        <Path d="M-8 -14 v-6 h16 v6" fill="none" stroke={INK} strokeWidth={2} />
        <Line x1={-22} y1={0} x2={22} y2={0} stroke={INK} strokeWidth={1.4} />
      </G>
    </G>
  ),
};
