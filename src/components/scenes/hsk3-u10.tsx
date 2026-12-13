import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK3_U10_WORDS } from '../../content/vocab/hsk3-u10';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { INK, Place, Sparkle } from '../sceneKit';

/** Sky fills the picture box with one background colour. */
function Sky(props: { fill: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.fill} />;
}

/** Ground draws a band of land along the bottom of the box. */
function Ground(props: { fill: string; top?: number }) {
  const top = props.top ?? 96;
  return <Path d={`M0 ${top} h160 v${106 - top} a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z`} fill={props.fill} />;
}

/** Sun draws a round sun with short rays. */
function Sun(props: { x: number; y: number; r?: number; face?: boolean }) {
  const r = props.r ?? 16;
  return (
    <G>
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return (
          <Path
            key={i}
            d={`M${props.x + Math.cos(a) * (r + 5)} ${props.y + Math.sin(a) * (r + 5)} L${props.x + Math.cos(a) * (r + 12)} ${props.y + Math.sin(a) * (r + 12)}`}
            stroke={COLORS.flame}
            strokeWidth={3.4}
            strokeLinecap="round"
          />
        );
      })}
      <Circle cx={props.x} cy={props.y} r={r} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      {props.face && (
        <G>
          <Circle cx={props.x - r / 3} cy={props.y - 2} r={2} fill={INK} />
          <Circle cx={props.x + r / 3} cy={props.y - 2} r={2} fill={INK} />
          <Path d={`M${props.x - 6} ${props.y + 5} q6 6 12 0`} stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
        </G>
      )}
    </G>
  );
}

/** Cloud draws a puffy cloud whose left edge starts at x. */
function Cloud(props: { x: number; y: number; scale?: number; color?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path
        d="M10 30 a14 14 0 0 1 6 -26 a18 18 0 0 1 32 -4 a14 14 0 0 1 22 12 a10 10 0 0 1 0 18 Z"
        fill={props.color ?? '#fff'}
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </G>
  );
}

/** Drops draws slanted raindrops starting at each x. */
function Drops(props: { xs: readonly number[]; y: number }) {
  return (
    <G>
      {props.xs.map((x, i) => (
        <Path key={i} d={`M${x} ${props.y + (i % 2) * 10} l-4 12`} stroke={COLORS.sky} strokeWidth={3.4} strokeLinecap="round" />
      ))}
    </G>
  );
}

/** Snow draws small snowflake dots at each point. */
function Snow(props: { points: readonly (readonly [number, number])[] }) {
  return (
    <G>
      {props.points.map(([x, y], i) => (
        <Circle key={i} cx={x} cy={y} r={3} fill="#fff" stroke="#9BB7D4" strokeWidth={1} />
      ))}
    </G>
  );
}

/** Tree draws a round-topped tree whose trunk stands at x on the ground line y. */
function Tree(props: { x: number; y: number; leaves: string; scale?: number; blossoms?: boolean; bare?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={-5} y={-34} width={10} height={34} rx={3} fill="#9A6B45" stroke={INK} strokeWidth={2} />
      {props.bare ? (
        <Path d="M0 -30 l-14 -16 M0 -26 l14 -18 M-8 -38 l-6 -4 M8 -36 l6 -6" stroke="#9A6B45" strokeWidth={4} strokeLinecap="round" />
      ) : (
        <Circle cx={0} cy={-52} r={24} fill={props.leaves} stroke={INK} strokeWidth={2} />
      )}
      {props.blossoms &&
        [
          [-10, -60],
          [8, -66],
          [12, -48],
          [-12, -44],
          [0, -54],
        ].map(([x, y], i) => <Circle key={i} cx={x} cy={y} r={3.6} fill="#FF9FC2" stroke={INK} strokeWidth={1} />)}
    </G>
  );
}

/** Flower draws one flower on a stem at x, standing on y. */
function Flower(props: { x: number; y: number; color: string; open?: boolean }) {
  const open = props.open ?? true;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M0 0 v-24" stroke={COLORS.jadeEdge} strokeWidth={3} strokeLinecap="round" />
      <Path d="M0 -10 q8 -8 12 -2 q-6 6 -12 2 Z" fill={COLORS.jade} stroke={INK} strokeWidth={1} />
      {open ? (
        <G>
          {[0, 72, 144, 216, 288].map((a) => (
            <Circle
              key={a}
              cx={Math.cos((a * Math.PI) / 180) * 6}
              cy={-30 + Math.sin((a * Math.PI) / 180) * 6}
              r={5}
              fill={props.color}
              stroke={INK}
              strokeWidth={1.2}
            />
          ))}
          <Circle cx={0} cy={-30} r={3.6} fill={COLORS.gold} stroke={INK} strokeWidth={1} />
        </G>
      ) : (
        <Ellipse cx={0} cy={-28} rx={4} ry={6} fill={COLORS.jade} stroke={INK} strokeWidth={1.2} />
      )}
    </G>
  );
}

/** Grass draws short grass tufts along the line y. */
function Grass(props: { xs: readonly number[]; y: number; color?: string }) {
  return (
    <G>
      {props.xs.map((x, i) => (
        <Path key={i} d={`M${x - 6} ${props.y} l3 -12 l3 8 l3 -14 l3 10 l3 -8 l3 16`} fill="none" stroke={props.color ?? COLORS.jadeEdge} strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round" />
      ))}
    </G>
  );
}

/** Moon draws a crescent moon. */
function Moon(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 18;
  return (
    <Path
      d={`M${props.x} ${props.y - r} a${r} ${r} 0 1 0 ${r * 0.9} ${r * 1.6} a${r * 0.8} ${r * 0.8} 0 1 1 ${-r * 0.9} ${-r * 1.6} Z`}
      fill="#FFE27A"
      stroke={INK}
      strokeWidth={2}
      strokeLinejoin="round"
    />
  );
}

/** Waves draws rows of sea waves from y down to the bottom of the box. */
function Waves(props: { y: number }) {
  return (
    <G>
      <Path d={`M0 ${props.y} h160 v${106 - props.y} a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z`} fill="#4FB3E8" />
      {[0, 1, 2].map((row) => (
        <Path
          key={row}
          d={`M${8 + row * 6} ${props.y + 8 + row * 10} q8 -6 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0`}
          stroke="#fff"
          strokeWidth={2.4}
          fill="none"
          strokeLinecap="round"
        />
      ))}
    </G>
  );
}

/** Umbrella draws an open umbrella with its handle at the bottom. */
function Umbrella(props: { x: number; y: number; color: string; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M-34 0 a34 30 0 0 1 68 0 q-8.5 -7 -17 0 q-8.5 -7 -17 0 q-8.5 -7 -17 0 q-8.5 -7 -17 0 Z" fill={props.color} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M0 -30 v-6 M0 0 v34 q0 8 -8 8 q-6 0 -6 -6" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  );
}

/** Raincoat draws a hooded raincoat. */
function Raincoat(props: { x: number; y: number; color: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M-14 -40 a14 14 0 0 1 28 0 l12 60 h-52 Z" fill={props.color} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Circle cx={0} cy={-36} r={8} fill="#F1C9A5" stroke={INK} strokeWidth={1.6} />
      <Path d="M0 -24 v42" stroke={INK} strokeWidth={1.6} />
      {[-14, -4, 6].map((y) => (
        <Circle key={y} cx={4} cy={y} r={1.8} fill={INK} />
      ))}
    </G>
  );
}

/** SeasonQuarter draws one quarter of the four-seasons wheel. */
function SeasonQuarter(props: { x: number; y: number; season: 'spring' | 'summer' | 'autumn' | 'winter' }) {
  const fills = { spring: '#E3F6D8', summer: '#FFE9A8', autumn: '#FFD9B0', winter: '#E2F2FD' } as const;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={74} height={52} rx={10} fill={fills[props.season]} stroke={INK} strokeWidth={1.6} />
      {props.season === 'spring' && <Flower x={37} y={46} color="#FF9FC2" />}
      {props.season === 'summer' && <Sun x={37} y={26} r={10} />}
      {props.season === 'autumn' && <Tree x={37} y={50} leaves="#F2A33A" scale={0.55} />}
      {props.season === 'winter' && (
        <G>
          <Circle cx={37} cy={36} r={10} fill="#fff" stroke={INK} strokeWidth={1.6} />
          <Circle cx={37} cy={20} r={7} fill="#fff" stroke={INK} strokeWidth={1.6} />
          <Path d="M37 21 l6 2 l-6 1 Z" fill={COLORS.flame} />
        </G>
      )}
    </G>
  );
}

/** HSK3_U10_SCENES draws every word taught in HSK 3 unit 10 (seasons & nature). */
export const HSK3_U10_SCENES: Record<keyof typeof HSK3_U10_WORDS, () => ReactNode> = {
  四季: () => (
    <G>
      <Sky fill={COLORS.paper} />
      <SeasonQuarter x={4} y={6} season="spring" />
      <SeasonQuarter x={82} y={6} season="summer" />
      <SeasonQuarter x={4} y={62} season="autumn" />
      <SeasonQuarter x={82} y={62} season="winter" />
    </G>
  ),
  季节: () => (
    <G>
      <Sky fill={COLORS.goldSoft} />
      <Circle cx={80} cy={60} r={44} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M80 16 a44 44 0 0 1 44 44 h-44 Z" fill="#FFE9A8" stroke={INK} strokeWidth={1.4} />
      <Path d="M124 60 a44 44 0 0 1 -44 44 v-44 Z" fill="#FFD9B0" stroke={INK} strokeWidth={1.4} />
      <Path d="M80 104 a44 44 0 0 1 -44 -44 h44 Z" fill="#E2F2FD" stroke={INK} strokeWidth={1.4} />
      <Path d="M36 60 a44 44 0 0 1 44 -44 v44 Z" fill="#E3F6D8" stroke={INK} strokeWidth={1.4} />
      <Path d="M80 60 L104 40" stroke={COLORS.red} strokeWidth={4} strokeLinecap="round" />
      <Circle cx={80} cy={60} r={5} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  春天: () => (
    <G>
      <Sky fill="#DDF3FF" />
      <Ground fill="#A9DB8F" top={92} />
      <Tree x={44} y={96} leaves="#9EDB7A" blossoms />
      <Flower x={96} y={102} color="#FF9FC2" />
      <Flower x={114} y={104} color={COLORS.gold} />
      <Flower x={132} y={102} color="#B98CF0" />
      <Path d="M108 34 q6 -6 12 0 q6 -6 12 0" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
    </G>
  ),
  夏天: () => (
    <G>
      <Sky fill="#BFE4FF" />
      <Sun x={124} y={32} r={18} />
      <Waves y={70} />
      <Path d="M0 94 h60 v12 a14 14 0 0 1 -14 14 h-32 a14 14 0 0 1 -14 -14 Z" fill="#F7DE9E" />
      <Umbrella x={34} y={70} color={COLORS.red} scale={0.7} />
    </G>
  ),
  秋天: () => (
    <G>
      <Sky fill="#FFF0DC" />
      <Ground fill="#E2B77B" top={96} />
      <Tree x={48} y={98} leaves="#F2A33A" />
      <Tree x={114} y={98} leaves="#E0662F" scale={0.85} />
      {[
        [80, 60],
        [90, 80],
        [140, 40],
        [70, 88],
      ].map(([x, y], i) => (
        <Path key={i} d={`M${x} ${y} q6 -8 12 0 q-6 8 -12 0 Z`} fill={i % 2 ? '#E0662F' : COLORS.gold} stroke={INK} strokeWidth={1} />
      ))}
    </G>
  ),
  冬天: () => (
    <G>
      <Sky fill="#D9ECFA" />
      <Ground fill="#fff" top={88} />
      <Tree x={40} y={92} leaves="#fff" bare />
      <Circle cx={110} cy={78} r={16} fill="#fff" stroke={INK} strokeWidth={2} />
      <Circle cx={110} cy={52} r={11} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M110 53 l9 2 l-9 2 Z" fill={COLORS.flame} />
      <Circle cx={106} cy={49} r={1.6} fill={INK} />
      <Circle cx={113} cy={49} r={1.6} fill={INK} />
      <Path d="M100 61 h20" stroke={COLORS.red} strokeWidth={4} strokeLinecap="round" />
      <Snow points={[[20, 20], [60, 30], [140, 18], [84, 14], [130, 50], [30, 56], [70, 64]]} />
    </G>
  ),
  风: () => (
    <G>
      <Sky fill={COLORS.skySoft} />
      <Ground fill="#A9DB8F" top={100} />
      <Path d="M10 36 h70 q16 0 16 -12 q0 -10 -10 -10" stroke={COLORS.sky} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Path d="M10 56 h96 q14 0 14 12 q0 10 -10 10" stroke={COLORS.sky} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Path d="M24 76 h50" stroke={COLORS.sky} strokeWidth={4} strokeLinecap="round" />
      <Path d="M126 18 q10 6 6 18 q-12 -2 -6 -18 Z" fill="#9EDB7A" stroke={INK} strokeWidth={1.4} />
      <Path d="M140 46 q10 6 6 18 q-12 -2 -6 -18 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  刮: () => (
    <G>
      <Sky fill="#DDE2E8" />
      <Ground fill="#A9DB8F" top={100} />
      <G transform="translate(70 100) rotate(14)">
        <Rect x={-5} y={-34} width={10} height={34} rx={3} fill="#9A6B45" stroke={INK} strokeWidth={2} />
        <Ellipse cx={14} cy={-54} rx={30} ry={20} fill="#7CC46A" stroke={INK} strokeWidth={2} />
      </G>
      <Path d="M6 30 h40 q10 0 10 -8 M6 50 h30 M10 70 h38 q10 0 10 8" stroke={COLORS.skyEdge} strokeWidth={3.4} fill="none" strokeLinecap="round" />
      <Path d="M124 30 q8 4 6 14 q-10 -2 -6 -14 Z" fill="#7CC46A" stroke={INK} strokeWidth={1.2} />
      <Path d="M140 60 q8 4 6 14 q-10 -2 -6 -14 Z" fill="#7CC46A" stroke={INK} strokeWidth={1.2} />
    </G>
  ),
  凉快: () => (
    <G>
      <Sky fill="#E3F6F0" />
      <Ground fill="#E2B77B" top={100} />
      <Place x={40} y={18} size={84}>
        <RinaArt />
      </Place>
      <Path d="M8 34 h26 M14 48 h22 M120 30 h28 M124 44 h22" stroke={COLORS.sky} strokeWidth={3} strokeLinecap="round" />
      <Path d="M132 70 q6 -8 12 0 q-6 8 -12 0 Z" fill="#F2A33A" stroke={INK} strokeWidth={1} />
      <Sparkle x={24} y={78} r={6} color={COLORS.sky} />
    </G>
  ),
  冰: () => (
    <G>
      <Sky fill="#E2F2FD" />
      {[
        [30, 46, 0],
        [74, 34, 8],
        [110, 52, -6],
      ].map(([x, y, r], i) => (
        <G key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
          <Rect x={0} y={0} width={36} height={36} rx={6} fill="#BDE6FB" stroke={INK} strokeWidth={2} />
          <Path d="M6 8 l8 0 M6 14 l4 0" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
        </G>
      ))}
      <Sparkle x={24} y={26} r={6} color="#fff" />
      <Sparkle x={140} y={32} r={7} color="#fff" />
    </G>
  ),
  伞: () => (
    <G>
      <Sky fill="#DDE2E8" />
      <Cloud x={6} y={4} scale={0.8} color="#B4BBC6" />
      <Cloud x={92} y={8} scale={0.8} color="#B4BBC6" />
      <Drops xs={[20, 40, 128, 146]} y={44} />
      <Umbrella x={80} y={62} color={COLORS.red} />
    </G>
  ),
  雨衣: () => (
    <G>
      <Sky fill="#DDE2E8" />
      <Cloud x={50} y={2} scale={0.9} color="#B4BBC6" />
      <Drops xs={[24, 40, 120, 138]} y={38} />
      <Ground fill="#8DA58A" top={104} />
      <Raincoat x={80} y={84} color={COLORS.gold} />
    </G>
  ),
  太阳: () => (
    <G>
      <Sky fill="#BFE4FF" />
      <Sun x={80} y={58} r={28} face />
    </G>
  ),
  月亮: () => (
    <G>
      <Sky fill="#26325A" />
      <Moon x={78} y={34} r={30} />
      <Sparkle x={30} y={30} r={6} color="#FFE27A" />
      <Sparkle x={130} y={24} r={5} color="#FFE27A" />
      <Sparkle x={124} y={90} r={6} color="#FFE27A" />
      <Sparkle x={36} y={92} r={4} color="#FFE27A" />
    </G>
  ),
  海: () => (
    <G>
      <Sky fill="#CFEFFF" />
      <Waves y={52} />
      <G transform="translate(96 48)">
        <Path d="M0 0 h40 l-6 10 h-28 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
        <Path d="M20 0 v-28 l14 22 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      </G>
      <Path d="M20 26 q5 -4 10 0 q5 -4 10 0" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
    </G>
  ),
  河: () => (
    <G>
      <Sky fill="#E3F6D8" />
      <Path d="M58 0 q-24 40 10 64 q30 22 0 56 h44 q26 -36 -4 -60 q-30 -24 -8 -60 Z" fill="#4FB3E8" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M76 20 q-6 10 2 18 M94 82 q6 8 0 16" stroke="#fff" strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Tree x={26} y={70} leaves="#7CC46A" scale={0.6} />
      <Tree x={136} y={44} leaves="#7CC46A" scale={0.55} />
      <Grass xs={[30, 132]} y={104} />
    </G>
  ),
  树: () => (
    <G>
      <Sky fill={COLORS.jadeSoft} />
      <Ground fill="#A9DB8F" top={100} />
      <Tree x={80} y={104} leaves="#5DBB63" scale={1.4} />
    </G>
  ),
  草: () => (
    <G>
      <Sky fill="#EAF7E0" />
      <Grass xs={[24, 46, 68, 90, 112, 134]} y={92} />
      <Grass xs={[36, 58, 80, 102, 124]} y={110} color={COLORS.jade} />
      <Path d="M70 38 q6 -6 12 0 q6 -6 12 0" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
    </G>
  ),
  花园: () => (
    <G>
      <Sky fill="#DDF3FF" />
      <Ground fill="#A9DB8F" top={84} />
      {[10, 26, 42, 118, 134, 150].map((x) => (
        <Rect key={x} x={x - 3} y={64} width={6} height={30} rx={2} fill="#fff" stroke={INK} strokeWidth={1.4} />
      ))}
      <Path d="M4 72 h52 M104 72 h52" stroke={INK} strokeWidth={1.4} />
      <Flower x={66} y={104} color="#FF9FC2" />
      <Flower x={80} y={100} color={COLORS.gold} />
      <Flower x={94} y={104} color="#B98CF0" />
      <Flower x={30} y={110} color={COLORS.red} />
      <Flower x={130} y={110} color="#FF9FC2" />
      <Tree x={80} y={66} leaves="#7CC46A" scale={0.6} />
    </G>
  ),
  开花: () => (
    <G>
      <Sky fill={COLORS.goldSoft} />
      <Ground fill="#A9DB8F" top={100} />
      <Flower x={44} y={100} color="#FF9FC2" open={false} />
      <Path d="M66 70 h22 l-6 -6 M88 70 l-6 6" stroke={COLORS.muted} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <G transform="translate(116 100) scale(1.5) translate(-116 -100)">
        <Flower x={116} y={100} color="#FF9FC2" />
      </G>
      <Sparkle x={140} y={34} r={6} />
    </G>
  ),
  草地: () => (
    <G>
      <Sky fill="#BFE4FF" />
      <Path d="M0 60 q40 -14 80 0 t80 0 v46 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#8FD47A" />
      <Grass xs={[20, 60, 100, 140]} y={84} />
      <Grass xs={[40, 80, 120]} y={108} />
      <Circle cx={96} cy={64} r={8} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Sun x={26} y={24} r={11} />
    </G>
  ),
  黄色: () => (
    <G>
      <Sky fill={COLORS.paper} />
      <Rect x={20} y={30} width={60} height={60} rx={12} fill="#FFD43B" stroke={INK} strokeWidth={2} />
      <Tree x={118} y={104} leaves="#FFD43B" scale={0.9} />
    </G>
  ),
  蓝: () => (
    <G>
      <Sky fill="#3D8BFF" />
      <Cloud x={20} y={20} scale={0.7} />
      <Cloud x={96} y={40} scale={0.6} />
      <Path d="M0 96 h160 v10 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#2A5FB8" />
    </G>
  ),
  季: () => (
    <G>
      <Sky fill="#DDE2E8" />
      <Rect x={18} y={18} width={124} height={88} rx={10} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={18} y={18} width={124} height={20} rx={10} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      {[0, 1, 2, 3].map((i) => (
        <G key={i}>
          <Cloud x={24 + i * 30} y={46} scale={0.32} color="#B4BBC6" />
          <Drops xs={[34 + i * 30, 42 + i * 30]} y={62} />
        </G>
      ))}
      <Drops xs={[30, 60, 90, 120]} y={84} />
    </G>
  ),
  如果: () => (
    <G>
      <Sky fill={COLORS.skySoft} />
      <Cloud x={8} y={14} scale={0.8} color="#B4BBC6" />
      <Drops xs={[22, 38]} y={46} />
      <Path d="M72 46 h18 l-6 -6 M90 46 l-6 6" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Umbrella x={124} y={52} color={COLORS.red} scale={0.7} />
      <Circle cx={36} cy={92} r={14} fill="#fff" stroke={INK} strokeWidth={2} />
      <SvgText x={36} y={99} fontSize={18} fontWeight="900" fill={COLORS.sky} textAnchor="middle" fontFamily={FONT.ui}>
        ?
      </SvgText>
    </G>
  ),
  的话: () => (
    <G>
      <Sky fill="#E2F2FD" />
      <Snow points={[[20, 20], [50, 34], [30, 52]]} />
      <Place x={6} y={44} size={66}>
        <RinaArt />
      </Place>
      <Path d="M80 70 h16 l-5 -5 M96 70 l-5 5" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <G transform="translate(106 40)">
        <Path d="M6 0 h28 l12 14 l-8 6 v40 h-36 v-40 l-8 -6 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      </G>
    </G>
  ),
  看来: () => (
    <G>
      <Sky fill="#DDE2E8" />
      <Cloud x={70} y={6} scale={1} color="#8E96A3" />
      <Path d="M100 50 q-4 8 0 12 q4 -4 0 -12 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.2} />
      <Place x={4} y={34} size={80}>
        <LiArt />
      </Place>
      <Path d="M78 70 q14 -20 30 -26" stroke={INK} strokeWidth={2} strokeDasharray="4 4" fill="none" />
      <Circle cx={128} cy={84} r={14} fill="#fff" stroke={INK} strokeWidth={2} />
      <SvgText x={128} y={91} fontSize={18} fontWeight="900" fill={COLORS.sky} textAnchor="middle" fontFamily={FONT.ui}>
        ?
      </SvgText>
    </G>
  ),
  变: () => (
    <G>
      <Sky fill={COLORS.paper} />
      <Tree x={38} y={100} leaves="#7CC46A" scale={0.9} />
      <Path d="M68 60 h24 l-6 -6 M92 60 l-6 6" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Tree x={122} y={100} leaves="#F2A33A" scale={0.9} />
      <Path d="M0 100 h160 v6 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#D9C7A6" />
    </G>
  ),
  变成: () => (
    <G>
      <Sky fill="#E2F2FD" />
      <Path d="M14 48 h40 v30 a8 8 0 0 1 -8 8 h-24 a8 8 0 0 1 -8 -8 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M16 58 h36 v20 a6 6 0 0 1 -6 6 h-24 a6 6 0 0 1 -6 -6 Z" fill="#4FB3E8" />
      <Path d="M66 64 h24 l-6 -6 M90 64 l-6 6" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Rect x={104} y={44} width={40} height={40} rx={6} fill="#BDE6FB" stroke={INK} strokeWidth={2} />
      <Path d="M110 52 h10 M110 58 h5" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
      <Snow points={[[120, 24], [140, 30], [104, 30]]} />
    </G>
  ),
};
