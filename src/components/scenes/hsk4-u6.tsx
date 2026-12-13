import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { WordId } from '../../content/words';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { Bowl, Cup, INK, Place, Sparkle } from '../sceneKit';

/** Card fills a scene with a soft rounded background. */
function Card(props: { color: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color} />;
}

/** Word writes short bold text such as a number or symbol. */
function Word(props: { x: number; y: number; text: string; size?: number; color?: string }) {
  return (
    <SvgText x={props.x} y={props.y} fontSize={props.size ?? 16} fontWeight="900" fill={props.color ?? INK} textAnchor="middle" fontFamily={FONT.ui}>
      {props.text}
    </SvgText>
  );
}

/** Face draws a round face whose mouth and eyes show how a taste feels. */
function Face(props: { x: number; y: number; mood: 'sour' | 'spicy' | 'salty' | 'bitter' | 'yum'; r?: number }) {
  const r = props.r ?? 26;
  const fill = props.mood === 'spicy' ? '#FFB3A7' : '#FFE0B8';
  const mouth: Record<typeof props.mood, string> = {
    sour: `M-8 ${r * 0.4} q8 -6 16 0`,
    spicy: `M-9 ${r * 0.3} q9 12 18 0 Z`,
    salty: `M-9 ${r * 0.4} h18`,
    bitter: `M-9 ${r * 0.5} q9 -10 18 0`,
    yum: `M-10 ${r * 0.25} q10 12 20 0`,
  };
  const squint = props.mood === 'sour' || props.mood === 'bitter';
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Circle cx={0} cy={0} r={r} fill={fill} stroke={INK} strokeWidth={2} />
      {squint ? (
        <Path d={`M-12 -6 l6 3 l-6 3 M12 -6 l-6 3 l6 3`} stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <G>
          <Circle cx={-9} cy={-4} r={3} fill={INK} />
          <Circle cx={9} cy={-4} r={3} fill={INK} />
        </G>
      )}
      <Path d={mouth[props.mood]} stroke={INK} strokeWidth={2.2} fill={props.mood === 'spicy' ? COLORS.red : 'none'} strokeLinecap="round" />
      {props.mood === 'yum' && <Path d={`M4 ${r * 0.4} q3 6 6 0`} fill={COLORS.red} />}
    </G>
  );
}

/** Steam draws three wavy lines rising from food. */
function Steam(props: { x: number; y: number; color?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      {[-12, 0, 12].map((dx) => (
        <Path key={dx} d={`M${dx} 0 q-6 -8 0 -16 q6 -8 0 -16`} stroke={props.color ?? COLORS.muted} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      ))}
    </G>
  );
}

/** Bun draws a round white steamed bun. */
function Bun(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 16;
  return (
    <G>
      <Path d={`M${props.x - r} ${props.y + r * 0.5} q0 ${-r * 1.6} ${r} ${-r * 1.6} q${r} 0 ${r} ${r * 1.6} Z`} fill="#FFFDF5" stroke={INK} strokeWidth={1.8} />
    </G>
  );
}

/** Tomato draws a red tomato with a green top. */
function Tomato(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 16;
  return (
    <G>
      <Circle cx={props.x} cy={props.y} r={r} fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      <Path d={`M${props.x - 8} ${props.y - r + 2} l8 4 l8 -4 l-4 6 Z`} fill={COLORS.jade} stroke={INK} strokeWidth={1.2} strokeLinejoin="round" />
    </G>
  );
}

/** Glass draws a tall glass filled with a coloured drink. */
function Glass(props: { x: number; y: number; color: string; bubbles?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M0 0 h30 l-4 56 h-22 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M2 14 h26 l-3 40 h-20 Z" fill={props.color} />
      {props.bubbles &&
        [
          [10, 40],
          [18, 30],
          [12, 22],
        ].map(([x, y]) => <Circle key={`${x}-${y}`} cx={x} cy={y} r={2.4} fill="#fff" />)}
      <Path d="M20 -10 l-4 30" stroke={COLORS.red} strokeWidth={3} strokeLinecap="round" />
    </G>
  );
}

/** Grapes draws a bunch of purple grapes. */
function Grapes(props: { x: number; y: number }) {
  const dots = [
    [0, 0], [12, 0], [24, 0], [6, 10], [18, 10], [12, 20],
  ];
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M12 -8 v-8 q6 -4 12 0" stroke="#8B5A2B" strokeWidth={2.4} fill="none" />
      {dots.map(([x, y]) => (
        <Circle key={`${x}-${y}`} cx={x} cy={y} r={7} fill="#8E5BC7" stroke={INK} strokeWidth={1.4} />
      ))}
    </G>
  );
}

/** HSK4_U6_SCENES draws every word taught in HSK 4 unit 6 (Chinese food). */
export const HSK4_U6_SCENES: Partial<Record<WordId, () => ReactNode>> = {
  美食: () => (
    <G>
      <Card color={COLORS.goldSoft} />
      <Ellipse cx={80} cy={82} rx={62} ry={18} fill="#fff" stroke={INK} strokeWidth={2} />
      <Bowl x={34} y={56} rice />
      <Bun x={86} y={74} />
      <Bun x={108} y={78} r={13} />
      <Steam x={56} y={46} />
      <Sparkle x={130} y={30} r={8} />
      <Sparkle x={20} y={30} r={6} />
    </G>
  ),
  小吃: () => (
    <G>
      <Card color={COLORS.redSoft} />
      <Path d="M20 30 h120" stroke="#8B5A2B" strokeWidth={4} strokeLinecap="round" />
      <Path d="M30 30 L22 50 h44 L58 30 M96 30 L88 50 h44 L124 30" fill={COLORS.red} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <Path d="M48 62 v44 M112 62 v44" stroke="#8B5A2B" strokeWidth={3} strokeLinecap="round" />
      {[66, 76, 86].map((y) => (
        <Circle key={y} cx={48} cy={y} r={6} fill={COLORS.red} stroke={INK} strokeWidth={1.2} />
      ))}
      <Bun x={112} y={80} r={12} />
      <Bun x={112} y={98} r={10} />
    </G>
  ),
  中餐: () => (
    <G>
      <Card color={COLORS.jadeSoft} />
      <Bowl x={22} y={50} rice chopsticks />
      <Ellipse cx={112} cy={80} rx={36} ry={12} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M86 78 q26 -26 52 0 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Circle cx={104} cy={70} r={4} fill={COLORS.jade} />
      <Circle cx={118} cy={68} r={4} fill={COLORS.red} />
    </G>
  ),
  快餐: () => (
    <G>
      <Card color={COLORS.goldSoft} />
      <Path d="M24 70 q0 -30 36 -30 q36 0 36 30 Z" fill="#E7A24A" stroke={INK} strokeWidth={2} />
      <Rect x={22} y={70} width={76} height={8} fill={COLORS.jade} stroke={INK} strokeWidth={1.4} />
      <Rect x={24} y={78} width={72} height={10} fill="#8B5A2B" stroke={INK} strokeWidth={1.4} />
      <Path d="M24 88 h72 q0 12 -36 12 q-36 0 -36 -12 Z" fill="#E7A24A" stroke={INK} strokeWidth={2} />
      <Path d="M112 52 h30 l-4 50 h-22 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      {[116, 124, 132].map((x) => (
        <Rect key={x} x={x} y={36} width={5} height={20} fill={COLORS.gold} stroke={INK} strokeWidth={1} />
      ))}
    </G>
  ),
  馒头: () => (
    <G>
      <Card color={COLORS.skySoft} />
      <Ellipse cx={80} cy={92} rx={58} ry={12} fill="#D9A867" stroke={INK} strokeWidth={2} />
      <Bun x={52} y={84} r={22} />
      <Bun x={104} y={84} r={22} />
      <Steam x={80} y={40} />
    </G>
  ),
  味道: () => (
    <G>
      <Card color={COLORS.goldSoft} />
      <Place x={4} y={18} size={90}>
        <LiArt />
      </Place>
      <Bowl x={96} y={60} />
      <Steam x={118} y={52} />
      <Word x={140} y={30} text="?" size={22} color={COLORS.sky} />
    </G>
  ),
  酸: () => (
    <G>
      <Card color={COLORS.jadeSoft} />
      <Face x={50} y={60} mood="sour" r={30} />
      <Ellipse cx={118} cy={62} rx={26} ry={20} fill="#F7E04B" stroke={INK} strokeWidth={2} />
      <Ellipse cx={118} cy={62} rx={16} ry={11} fill="#FFF6A8" />
    </G>
  ),
  辣: () => (
    <G>
      <Card color={COLORS.redSoft} />
      <Face x={50} y={60} mood="spicy" r={30} />
      <Path d="M100 40 q30 0 40 50 q-22 -16 -40 -40 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M100 40 q-6 -8 2 -14" stroke={COLORS.jade} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Path d="M20 26 q4 -8 8 0 M80 24 q4 -8 8 0" stroke={COLORS.flame} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  咸: () => (
    <G>
      <Card color={COLORS.skySoft} />
      <Face x={50} y={60} mood="salty" r={30} />
      <Path d="M108 50 h28 v46 h-28 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={108} y={38} width={28} height={12} rx={3} fill={COLORS.muted} stroke={INK} strokeWidth={1.6} />
      {[114, 122, 130].map((x) => (
        <Circle key={x} cx={x} cy={30} r={1.8} fill={INK} />
      ))}
    </G>
  ),
  苦: () => (
    <G>
      <Card color={COLORS.goldSoft} />
      <Face x={50} y={60} mood="bitter" r={30} />
      <Cup x={100} y={44} drink="tea" scale={1.1} />
      <Path d="M100 44 h44" stroke="#5A3A1E" strokeWidth={6} />
    </G>
  ),
  既: () => (
    <G>
      <Card color={COLORS.jadeSoft} />
      <Face x={42} y={60} mood="sour" r={26} />
      <Word x={80} y={68} text="+" size={30} />
      <Face x={118} y={60} mood="spicy" r={26} />
    </G>
  ),
  香: () => (
    <G>
      <Card color={COLORS.goldSoft} />
      <Place x={0} y={20} size={90}>
        <RinaArt />
      </Place>
      <Bowl x={92} y={64} />
      <Steam x={114} y={56} color={COLORS.gold} />
      <Sparkle x={140} y={26} r={7} />
    </G>
  ),
  汤: () => (
    <G>
      <Card color={COLORS.skySoft} />
      <Path d="M30 54 h100 q0 46 -50 46 q-50 0 -50 -46 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Ellipse cx={80} cy={56} rx={48} ry={8} fill="#F3B562" stroke={INK} strokeWidth={1.4} />
      <Path d="M112 20 L96 60" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Ellipse cx={92} cy={62} rx={8} ry={5} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Steam x={66} y={44} />
    </G>
  ),
  油: () => (
    <G>
      <Card color={COLORS.goldSoft} />
      <Path d="M60 30 h20 v12 q20 6 20 24 v34 h-60 v-34 q0 -18 20 -24 Z" fill="#F7D24B" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={58} y={20} width={24} height={10} rx={3} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Path d="M120 50 q-8 14 0 18 q8 -4 0 -18 Z" fill="#F7D24B" stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  盐: () => (
    <G>
      <Card color={COLORS.skySoft} />
      <Path d="M40 60 q40 -40 80 0 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Ellipse cx={80} cy={88} rx={50} ry={12} fill="#fff" stroke={INK} strokeWidth={2} />
      {[
        [62, 76], [74, 82], [90, 78], [100, 84], [84, 90],
      ].map(([x, y]) => (
        <Rect key={`${x}-${y}`} x={x} y={y} width={4} height={4} fill={COLORS.muted} />
      ))}
      <Path d="M70 56 v-20 h20 v20" fill="#fff" stroke={INK} strokeWidth={2} />
    </G>
  ),
  鲜: () => (
    <G>
      <Card color={COLORS.jadeSoft} />
      <Path d="M30 60 q30 -30 70 0 q-40 30 -70 0 Z" fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Path d="M100 60 l20 -16 v32 Z" fill={COLORS.sky} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Circle cx={46} cy={56} r={3} fill={INK} />
      <Sparkle x={128} y={26} r={8} />
      <Sparkle x={26} y={94} r={6} />
    </G>
  ),
  味: () => (
    <G>
      <Card color={COLORS.redSoft} />
      <Path d="M44 70 q0 -18 18 -22 q-4 -10 6 -14 q10 4 6 14 q18 4 18 22 Z" fill="#E7A24A" stroke={INK} strokeWidth={2} />
      <Steam x={68} y={34} color={COLORS.flame} />
      <Path d="M120 64 q-14 -4 -18 8 q14 10 18 -8 Z" fill="#FFE0B8" stroke={INK} strokeWidth={2} />
      <Circle cx={112} cy={68} r={2} fill={INK} />
    </G>
  ),
  西红柿: () => (
    <G>
      <Card color={COLORS.redSoft} />
      <Tomato x={56} y={62} r={28} />
      <Tomato x={110} y={74} r={20} />
    </G>
  ),
  烤: () => (
    <G>
      <Card color={COLORS.goldSoft} />
      <Rect x={26} y={74} width={108} height={22} rx={4} fill={INK} />
      <Path d="M34 74 l-6 24 M126 74 l6 24" stroke={INK} strokeWidth={3} />
      {[44, 60, 76, 92, 108].map((x) => (
        <Path key={x} d={`M${x} 82 q4 -6 8 0`} stroke={COLORS.flame} strokeWidth={3} fill="none" />
      ))}
      <Path d="M20 62 h120" stroke="#8B5A2B" strokeWidth={3} strokeLinecap="round" />
      {[40, 64, 88, 112].map((x) => (
        <Rect key={x} x={x - 8} y={54} width={16} height={14} rx={3} fill="#A0522D" stroke={INK} strokeWidth={1.4} />
      ))}
      <Steam x={80} y={44} />
    </G>
  ),
  道: () => (
    <G>
      <Card color={COLORS.jadeSoft} />
      <Ellipse cx={42} cy={80} rx={30} ry={10} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M18 78 q24 -22 48 0 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Ellipse cx={118} cy={80} rx={30} ry={10} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M94 78 q24 -22 48 0 Z" fill={COLORS.jade} stroke={INK} strokeWidth={1.4} />
      <Word x={42} y={42} text="1" size={20} color={COLORS.red} />
      <Word x={118} y={42} text="2" size={20} color={COLORS.jade} />
    </G>
  ),
  两_liang2: () => (
    <G>
      <Card color={COLORS.skySoft} />
      <Path d="M30 90 h100 l-10 -20 h-80 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M80 70 v-30 M60 40 h40" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Ellipse cx={80} cy={34} rx={24} ry={8} fill={COLORS.goldSoft} stroke={INK} strokeWidth={1.6} />
      {[70, 80, 90].map((x) => (
        <Path key={x} d={`M${x - 6} 32 q6 -10 12 0 Z`} fill="#FFFDF5" stroke={INK} strokeWidth={1.2} />
      ))}
      <Word x={80} y={86} text="50 g" size={14} />
    </G>
  ),
  食物: () => (
    <G>
      <Card color={COLORS.goldSoft} />
      <Bowl x={14} y={56} rice />
      <Bun x={84} y={90} r={14} />
      <Tomato x={118} y={88} r={14} />
      <Ellipse cx={104} cy={50} rx={22} ry={12} fill="#F7E04B" stroke={INK} strokeWidth={1.6} />
      <Circle cx={140} cy={44} r={10} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  零食: () => (
    <G>
      <Card color={COLORS.redSoft} />
      <Path d="M24 40 h50 l-4 60 h-42 Z" fill={COLORS.sky} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M24 40 l6 -8 h38 l6 8" fill={COLORS.skyEdge} stroke={INK} strokeWidth={1.6} />
      <Circle cx={49} cy={70} r={12} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
      <Rect x={92} y={60} width={50} height={22} rx={4} fill="#5A3A1E" stroke={INK} strokeWidth={1.6} />
      <Path d="M88 56 l6 4 v22 l-6 4 Z M146 56 l-6 4 v22 l6 4 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  饼干: () => (
    <G>
      <Card color={COLORS.goldSoft} />
      {[
        [52, 56], [96, 50], [74, 86],
      ].map(([x, y]) => (
        <G key={`${x}-${y}`}>
          <Circle cx={x} cy={y} r={22} fill="#E7B76A" stroke={INK} strokeWidth={2} />
          <Circle cx={x - 7} cy={y - 5} r={2.4} fill="#8B5A2B" />
          <Circle cx={x + 6} cy={y - 2} r={2.4} fill="#8B5A2B" />
          <Circle cx={x} cy={y + 8} r={2.4} fill="#8B5A2B" />
        </G>
      ))}
    </G>
  ),
  巧克力: () => (
    <G>
      <Card color={COLORS.redSoft} />
      <Rect x={36} y={30} width={88} height={64} rx={4} fill="#6B3E1F" stroke={INK} strokeWidth={2} />
      {[0, 1, 2].map((c) =>
        [0, 1].map((r) => (
          <Rect key={`${c}-${r}`} x={42 + c * 28} y={36 + r * 28} width={22} height={22} rx={2} fill="#8A5530" />
        )),
      )}
      <Path d="M36 70 h88 v24 h-88 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} />
    </G>
  ),
  葡萄: () => (
    <G>
      <Card color={COLORS.jadeSoft} />
      <Grapes x={50} y={46} />
      <Path d="M100 40 q20 -10 30 10 q-20 4 -30 -10 Z" fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  酸奶: () => (
    <G>
      <Card color={COLORS.skySoft} />
      <Path d="M54 36 h52 l-6 64 h-40 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={50} y={28} width={60} height={10} rx={3} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      <Circle cx={80} cy={68} r={12} fill="#F7A8C8" stroke={INK} strokeWidth={1.4} />
      <Path d="M120 90 l12 -40" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Ellipse cx={134} cy={46} rx={6} ry={4} fill="#fff" stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  果汁: () => (
    <G>
      <Card color={COLORS.goldSoft} />
      <Glass x={40} y={40} color={COLORS.flame} />
      <Circle cx={112} cy={70} r={22} fill={COLORS.flame} stroke={INK} strokeWidth={2} />
      <Circle cx={112} cy={70} r={14} fill="#FFC97A" />
      <Path d="M112 56 v28 M98 70 h28" stroke={COLORS.flame} strokeWidth={1.6} />
    </G>
  ),
  汽水: () => (
    <G>
      <Card color={COLORS.redSoft} />
      <Glass x={30} y={40} color="#8B4A2B" bubbles />
      <Path d="M100 40 h22 v8 q10 6 10 18 v34 h-42 v-34 q0 -12 10 -18 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={98} y={32} width={26} height={8} rx={2} fill={COLORS.muted} stroke={INK} strokeWidth={1.4} />
      {[
        [106, 22], [116, 16], [110, 10],
      ].map(([x, y]) => (
        <Circle key={`${x}-${y}`} cx={x} cy={y} r={2.6} fill="none" stroke={COLORS.sky} strokeWidth={1.6} />
      ))}
    </G>
  ),
  茶叶: () => (
    <G>
      <Card color={COLORS.jadeSoft} />
      {[
        [40, 56, -30], [70, 44, 10], [100, 60, 40], [62, 78, -10], [96, 88, 20],
      ].map(([x, y, a]) => (
        <Path
          key={`${x}-${y}`}
          d="M0 0 q14 -16 28 0 q-14 16 -28 0 Z M2 0 h24"
          transform={`translate(${x} ${y}) rotate(${a})`}
          fill={COLORS.jade}
          stroke={INK}
          strokeWidth={1.6}
        />
      ))}
    </G>
  ),
  食品: () => (
    <G>
      <Card color={COLORS.skySoft} />
      <Path d="M14 54 h132 M14 98 h132" stroke="#8B5A2B" strokeWidth={4} strokeLinecap="round" />
      <Rect x={22} y={22} width={26} height={32} rx={3} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Rect x={54} y={28} width={32} height={26} rx={3} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Path d="M96 54 v-22 h12 v-8 h8 v8 h12 v22 Z" fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
      <Rect x={24} y={66} width={40} height={32} rx={3} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Path d="M76 98 v-26 a8 8 0 0 1 16 0 v26 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      <Rect x={104} y={70} width={34} height={28} rx={3} fill={COLORS.flame} stroke={INK} strokeWidth={1.6} />
    </G>
  ),
};
