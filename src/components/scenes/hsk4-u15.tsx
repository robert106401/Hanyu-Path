import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { WordId } from '../../content/words';
import { COLORS, FONT } from '../../theme';
import { RinaArt } from '../characters';
import { INK, Place, Sparkle } from '../sceneKit';

const SMOG = '#A9A39A';
const LEAF = '#4CAF50';

/** Backdrop fills the 160×120 picture box with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.skySoft} />;
}

/** Label writes short Latin text or numbers inside a picture. */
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

/** Thermometer draws a thermometer whose red column is filled to level (0–1). */
function Thermometer(props: { x: number; y: number; level: number; color?: string }) {
  const h = 64;
  const fill = h * props.level;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={-8} y={-h} width={16} height={h + 6} rx={8} fill="#fff" stroke={INK} strokeWidth={2.2} />
      <Rect x={-3.5} y={-fill} width={7} height={fill + 6} fill={props.color ?? COLORS.red} />
      <Circle cx={0} cy={12} r={12} fill={props.color ?? COLORS.red} stroke={INK} strokeWidth={2.2} />
      {[0.25, 0.5, 0.75].map((t) => (
        <Path key={t} d={`M8 ${-h * t} h6`} stroke={INK} strokeWidth={1.6} />
      ))}
    </G>
  );
}

/** Sun draws the sun with rays. */
function Sun(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 14;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      {Array.from({ length: 8 }, (_, i) => (
        <Path
          key={i}
          d={`M0 ${-r - 4} v-8`}
          stroke={COLORS.flame}
          strokeWidth={3}
          strokeLinecap="round"
          transform={`rotate(${i * 45})`}
        />
      ))}
      <Circle cx={0} cy={0} r={r} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
    </G>
  );
}

/** Snowflake draws a six-armed snowflake. */
function Snowflake(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 10;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      {[0, 60, 120].map((a) => (
        <Path
          key={a}
          d={`M0 ${-r} V${r}`}
          stroke={COLORS.sky}
          strokeWidth={2.6}
          strokeLinecap="round"
          transform={`rotate(${a})`}
        />
      ))}
    </G>
  );
}

/** Wind draws curling wind lines blowing to the right. */
function Wind(props: { x: number; y: number; color?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path
        d="M0 0 h40 a8 8 0 1 0 -8 -8 M0 14 h56 a8 8 0 1 1 -8 8 M10 -14 h24"
        stroke={props.color ?? COLORS.sky}
        strokeWidth={3.4}
        fill="none"
        strokeLinecap="round"
      />
    </G>
  );
}

/** Earth draws a small globe with green land. */
function Earth(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 34;
  const s = r / 34;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${s})`}>
      <Circle cx={0} cy={0} r={34} fill="#3B9CE0" stroke={INK} strokeWidth={2.4} />
      <Path
        d="M-24 -18 q10 -8 18 -2 q4 10 -6 14 q-8 6 -14 -2 Z M4 -28 q14 2 22 14 q-8 4 -14 0 q-10 -4 -8 -14 Z M-6 10 q14 -4 22 6 q-2 12 -14 14 q-10 -6 -8 -20 Z"
        fill={LEAF}
        stroke={INK}
        strokeWidth={1.6}
      />
    </G>
  );
}

/** Factory draws a factory with a chimney sending out grey smoke. */
function Factory(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path
        d="M-30 0 V-24 l14 -10 v10 l14 -10 v10 l14 -10 V0 Z"
        fill="#B0A69A"
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Rect x={10} y={-56} width={12} height={56} fill="#8D8377" stroke={INK} strokeWidth={2} />
      <Circle cx={20} cy={-66} r={10} fill={SMOG} />
      <Circle cx={34} cy={-76} r={13} fill={SMOG} />
      <Circle cx={52} cy={-84} r={15} fill={SMOG} />
    </G>
  );
}

/** Cigarette draws a lit cigarette with a curl of smoke. */
function Cigarette(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={-40} y={-6} width={70} height={12} rx={3} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={-40} y={-6} width={20} height={12} rx={3} fill={COLORS.flame} stroke={INK} strokeWidth={2} />
      <Rect x={28} y={-6} width={6} height={12} fill={COLORS.red} />
      <Path d="M34 -10 q-8 -10 2 -18 q10 -8 0 -18" stroke={SMOG} strokeWidth={4} fill="none" strokeLinecap="round" />
    </G>
  );
}

/** NoSign draws the red circle-and-slash "forbidden" sign around its children. */
function NoSign(props: { x: number; y: number; r: number; children: ReactNode }) {
  return (
    <G>
      {props.children}
      <Circle cx={props.x} cy={props.y} r={props.r} fill="none" stroke={COLORS.bad} strokeWidth={7} />
      <Path
        d={`M${props.x - props.r * 0.7} ${props.y - props.r * 0.7} L${props.x + props.r * 0.7} ${props.y + props.r * 0.7}`}
        stroke={COLORS.bad}
        strokeWidth={7}
      />
    </G>
  );
}

/** Arrow draws a thick arrow pointing up or down. */
function Arrow(props: { x: number; y: number; down?: boolean; color?: string }) {
  const d = props.down ? 'M0 24 L-14 6 H-6 V-22 H6 V6 H14 Z' : 'M0 -24 L-14 -6 H-6 V22 H6 V-6 H14 Z';
  return (
    <Path
      d={d}
      transform={`translate(${props.x} ${props.y})`}
      fill={props.color ?? COLORS.sky}
      stroke={INK}
      strokeWidth={2}
      strokeLinejoin="round"
    />
  );
}

/** HSK4_U15_SCENES draws every word taught in HSK 4 unit 15 (weather and the environment). */
export const HSK4_U15_SCENES: Partial<Record<WordId, () => ReactNode>> = {
  气候: () => (
    <G>
      <Backdrop />
      <Rect x={10} y={14} width={66} height={42} rx={6} fill={COLORS.goldSoft} stroke={INK} strokeWidth={1.6} />
      <Sun x={43} y={35} r={9} />
      <Rect x={84} y={14} width={66} height={42} rx={6} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Snowflake x={117} y={35} r={12} />
      <Rect x={10} y={64} width={66} height={42} rx={6} fill={COLORS.jadeSoft} stroke={INK} strokeWidth={1.6} />
      <Path d="M43 98 V80 M43 84 q8 -8 12 -2 M43 88 q-8 -8 -12 -2" stroke={LEAF} strokeWidth={3} fill="none" />
      <Rect x={84} y={64} width={66} height={42} rx={6} fill="#FDE7C8" stroke={INK} strokeWidth={1.6} />
      <Path
        d="M108 78 q9 8 0 18 q-9 -10 0 -18 Z M126 80 q8 6 0 14 q-8 -8 0 -14 Z"
        fill={COLORS.flame}
        stroke={INK}
        strokeWidth={1.4}
      />
    </G>
  ),
  摄氏度: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Thermometer x={50} y={86} level={0.6} />
      <Label x={110} y={72} text="25 °C" size={26} />
    </G>
  ),
  气温: () => (
    <G>
      <Backdrop />
      <Sun x={118} y={34} r={14} />
      <Thermometer x={50} y={86} level={0.7} />
      <Path d="M90 80 q10 -6 20 0 t20 0" stroke={COLORS.flame} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  温度: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Thermometer x={80} y={84} level={0.55} />
      <Path
        d="M30 40 h20 M30 60 h14 M110 40 h20 M116 60 h14"
        stroke={INK}
        strokeWidth={2}
        strokeLinecap="round"
        opacity={0.4}
      />
    </G>
  ),
  零下: () => (
    <G>
      <Backdrop color="#EAF4FB" />
      <Thermometer x={50} y={86} level={0.15} color={COLORS.sky} />
      <Label x={112} y={64} text="−10 °C" size={22} color={COLORS.skyEdge} />
      <Snowflake x={112} y={92} r={10} />
    </G>
  ),
  暖和: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Sun x={40} y={36} r={16} />
      <Place x={66} y={30} size={84}>
        <RinaArt />
      </Place>
      <Path d="M20 96 q6 -10 12 0 q6 -10 12 0" stroke={LEAF} strokeWidth={3} fill="none" />
    </G>
  ),
  高温: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Sun x={110} y={40} r={20} />
      <Thermometer x={40} y={86} level={0.95} />
      <Label x={110} y={100} text="38 °C" size={18} color={COLORS.bad} />
    </G>
  ),
  低温: () => (
    <G>
      <Backdrop color="#EAF4FB" />
      <Thermometer x={40} y={86} level={0.2} color={COLORS.sky} />
      <Path d="M112 24 a20 20 0 1 0 20 26 a15 15 0 1 1 -20 -26 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Label x={112} y={100} text="5 °C" size={18} color={COLORS.skyEdge} />
    </G>
  ),
  寒冷: () => (
    <G>
      <Backdrop color="#EAF4FB" />
      <Snowflake x={30} y={30} r={12} />
      <Snowflake x={132} y={26} r={9} />
      <Snowflake x={130} y={92} r={11} />
      <Circle cx={74} cy={62} r={30} fill="#CDE9FB" stroke={INK} strokeWidth={2.4} />
      <Circle cx={64} cy={56} r={3.6} fill={INK} />
      <Circle cx={84} cy={56} r={3.6} fill={INK} />
      <Path d="M62 72 l4 -3 l4 3 l4 -3 l4 3 l4 -3" stroke={INK} strokeWidth={2.2} fill="none" />
      <Path
        d="M40 52 l-8 -4 M40 64 h-10 M108 52 l8 -4 M108 64 h10"
        stroke={COLORS.sky}
        strokeWidth={2.6}
        strokeLinecap="round"
      />
    </G>
  ),
  凉: () => (
    <G>
      <Backdrop />
      <Path d="M112 24 a20 20 0 1 0 20 26 a15 15 0 1 1 -20 -26 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Wind x={20} y={50} />
      <Wind x={36} y={88} color={COLORS.skyEdge} />
    </G>
  ),
  干_gan1: () => (
    <G>
      <Backdrop color="#FDE7C8" />
      <Path d="M10 70 h140 v40 h-140 Z" fill="#D9A877" stroke={INK} strokeWidth={2} />
      <Path
        d="M30 74 l10 14 l-6 12 M70 72 l-8 18 l12 14 M110 76 l8 12 l-4 16 M130 72 l-10 10"
        stroke={INK}
        strokeWidth={2}
        fill="none"
      />
      <Sun x={120} y={32} r={14} />
      <Path d="M50 66 V46 M50 54 l-8 -6 M50 50 l8 -6" stroke="#A6874E" strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  降温: () => (
    <G>
      <Backdrop color="#EAF4FB" />
      <Thermometer x={50} y={86} level={0.35} color={COLORS.sky} />
      <Arrow x={110} y={60} down />
      <Wind x={86} y={100} />
    </G>
  ),
  下降: () => (
    <G>
      <Backdrop />
      <Path
        d="M20 30 L60 46 L100 70 L140 96"
        stroke={COLORS.red}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {[
        [20, 30],
        [60, 46],
        [100, 70],
        [140, 96],
      ].map(([x, y]) => (
        <Circle key={x} cx={x} cy={y} r={5} fill="#fff" stroke={INK} strokeWidth={2} />
      ))}
      <Path d="M132 82 l10 16 l-18 0" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinejoin="round" />
    </G>
  ),
  降: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Arrow x={80} y={60} down color={COLORS.red} />
      <Path d="M40 100 h80" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  低: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={30} y={22} width={30} height={84} rx={4} fill={COLORS.locked} stroke={INK} strokeWidth={2} />
      <Rect x={100} y={82} width={30} height={24} rx={4} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M20 106 h120" stroke={INK} strokeWidth={2.4} />
      <Path d="M115 66 v10 m-6 -6 l6 6 l6 -6" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </G>
  ),
  低于: () => (
    <G>
      <Backdrop color="#EAF4FB" />
      <Path d="M14 58 h132" stroke={INK} strokeWidth={2.4} strokeDasharray="6 4" />
      <Label x={28} y={52} text="0 °C" size={12} />
      <Thermometer x={90} y={86} level={0.2} color={COLORS.sky} />
      <Snowflake x={130} y={90} r={10} />
    </G>
  ),
  高于: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Rect x={36} y={60} width={30} height={46} rx={4} fill={COLORS.locked} stroke={INK} strokeWidth={2} />
      <Rect x={94} y={26} width={30} height={80} rx={4} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Path d="M20 106 h120" stroke={INK} strokeWidth={2.4} />
      <Path d="M70 60 h20" stroke={INK} strokeWidth={2} strokeDasharray="4 3" />
    </G>
  ),
  空气: () => (
    <G>
      <Backdrop />
      <Path d="M0 100 Q40 80 80 96 T160 92 V120 H0 Z" fill={LEAF} />
      <Wind x={30} y={40} color="#7CC4F2" />
      <Sparkle x={124} y={26} r={7} color="#fff" />
      <Sparkle x={140} y={56} r={5} color="#fff" />
      <Sparkle x={20} y={20} r={5} color="#fff" />
    </G>
  ),
  污染: () => (
    <G>
      <Backdrop color="#E4E0DA" />
      <Factory x={56} y={108} />
      <Path d="M110 108 V74 h22 v34" fill="#8D8377" stroke={INK} strokeWidth={2} />
      <Circle cx={120} cy={34} r={22} fill={SMOG} opacity={0.8} />
    </G>
  ),
  吹: () => (
    <G>
      <Backdrop />
      <Path d="M40 40 q-10 -30 20 -30 q30 0 20 30 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Circle cx={56} cy={56} r={22} fill="#F1C9A5" stroke={INK} strokeWidth={2} />
      <Circle cx={50} cy={50} r={3} fill={INK} />
      <Circle cx={74} cy={60} r={5} fill="none" stroke={INK} strokeWidth={2.4} />
      <Wind x={88} y={56} />
    </G>
  ),
  烟: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M50 108 h60 l-8 -16 h-44 Z" fill="#8B5A2B" stroke={INK} strokeWidth={2} />
      <Path
        d="M80 90 q-14 -16 0 -30 q14 -14 0 -30 M96 88 q-10 -12 0 -24 q10 -12 0 -24"
        stroke={SMOG}
        strokeWidth={8}
        fill="none"
        strokeLinecap="round"
      />
    </G>
  ),
  闻: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Path
        d="M70 30 q20 0 20 30 l10 18 h-12 q0 18 -18 18"
        fill="#F1C9A5"
        stroke={INK}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      <Path
        d="M100 68 q10 -6 20 0 q10 6 20 0 M104 80 q8 -4 16 0 q8 4 16 0"
        stroke={COLORS.flame}
        strokeWidth={2.6}
        fill="none"
        strokeLinecap="round"
      />
      <Circle cx={74} cy={48} r={3} fill={INK} />
    </G>
  ),
  吸: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Cigarette x={80} y={70} scale={1.2} />
    </G>
  ),
  禁止: () => (
    <G>
      <Backdrop color="#fff" />
      <NoSign x={80} y={60} r={44}>
        <Cigarette x={80} y={64} scale={0.9} />
      </NoSign>
    </G>
  ),
  停止: () => (
    <G>
      <Backdrop />
      <Path d="M62 20 h36 l26 26 v36 l-26 26 h-36 l-26 -26 v-36 Z" fill={COLORS.bad} stroke={INK} strokeWidth={2.4} />
      <Rect x={56} y={56} width={48} height={10} rx={3} fill="#fff" />
    </G>
  ),
  远离: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Path d="M24 96 q-4 -20 8 -30 q-10 -14 6 -24" stroke={SMOG} strokeWidth={10} fill="none" strokeLinecap="round" />
      <Path d="M10 100 h40" stroke={INK} strokeWidth={3} />
      <Place x={86} y={30} size={72}>
        <RinaArt />
      </Place>
      <Path
        d="M80 70 h-20 m6 -6 l-6 6 l6 6"
        stroke={INK}
        strokeWidth={2.6}
        fill="none"
        strokeLinecap="round"
        transform="rotate(180 70 70)"
      />
    </G>
  ),
  减少: () => (
    <G>
      <Backdrop />
      {[0, 1, 2, 3].map((i) => (
        <Rect
          key={i}
          x={20 + i * 32}
          y={100 - (4 - i) * 18}
          width={22}
          height={(4 - i) * 18}
          rx={3}
          fill={COLORS.sky}
          stroke={INK}
          strokeWidth={2}
        />
      ))}
      <Path d="M20 106 h126" stroke={INK} strokeWidth={2.4} />
      <Arrow x={140} y={40} down color={COLORS.jade} />
    </G>
  ),
  环保: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Circle cx={48} cy={84} r={16} fill="none" stroke={INK} strokeWidth={3} />
      <Circle cx={110} cy={84} r={16} fill="none" stroke={INK} strokeWidth={3} />
      <Path
        d="M48 84 L70 58 H96 L110 84 M70 58 L80 84 H48 M96 58 l-4 -8 h-8 M70 58 l-4 -10"
        stroke={COLORS.jadeEdge}
        strokeWidth={3.4}
        fill="none"
        strokeLinejoin="round"
      />
      <Path
        d="M120 30 q10 -18 26 -14 q2 18 -18 22 q-6 0 -8 -8 Z M128 34 l12 -12"
        fill={LEAF}
        stroke={INK}
        strokeWidth={1.6}
      />
    </G>
  ),
  保护: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M40 98 q40 26 80 0" stroke="#F1C9A5" strokeWidth={16} fill="none" strokeLinecap="round" />
      <Path d="M40 98 q40 26 80 0" stroke={INK} strokeWidth={2} fill="none" />
      <Path
        d="M80 92 V60 M80 72 q-14 -14 -20 -2 q8 8 20 2 M80 66 q14 -14 20 -2 q-8 8 -20 2"
        stroke={LEAF}
        strokeWidth={3}
        fill={LEAF}
      />
      <Path d="M50 30 q30 -20 60 0" stroke={COLORS.gold} strokeWidth={4} fill="none" strokeLinecap="round" />
    </G>
  ),
  地球: () => (
    <G>
      <Backdrop color={INK} />
      <Earth x={80} y={60} r={42} />
      <Sparkle x={24} y={24} r={5} color="#fff" />
      <Sparkle x={140} y={96} r={4} color="#fff" />
    </G>
  ),
  全球: () => (
    <G>
      <Backdrop />
      <Earth x={80} y={60} r={30} />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <Circle
          key={a}
          cx={80 + Math.cos((a * Math.PI) / 180) * 48}
          cy={60 + Math.sin((a * Math.PI) / 180) * 44}
          r={7}
          fill={[COLORS.red, COLORS.gold, COLORS.jade, COLORS.flame, COLORS.sky, '#C77DFF'][a / 60]}
          stroke={INK}
          strokeWidth={1.6}
        />
      ))}
    </G>
  ),
};
