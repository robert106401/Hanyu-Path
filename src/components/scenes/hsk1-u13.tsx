import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK1_U13_WORDS } from '../../content/vocab/hsk1-u13';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt, WangArt } from '../characters';
import { Bubble, Clock, INK, Place, Sparkle } from '../sceneKit';

const GRASS = '#9BCB8B';

/** Ground draws a sky backdrop with a strip of grass, shared by the building scenes. */
function Ground(props: { sky?: string }) {
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.sky ?? COLORS.skySoft} />
      <Path d="M0 102 h160 v4 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill={GRASS} />
      <Path d="M0 102 h160" stroke={INK} strokeWidth={2} />
    </G>
  );
}

/** OpenBook draws an open book seen from the front, w wide. */
function OpenBook(props: { x: number; y: number; w?: number; cover?: string }) {
  const w = props.w ?? 60;
  const h = w * 0.55;
  const half = w / 2;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path
        d={`M-2 4 L${half} ${h * 0.18 + 4} L${w + 2} 4 V${h + 4} L${half} ${h + 8} L-2 ${h + 4} Z`}
        fill={props.cover ?? COLORS.red}
        stroke={INK}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <Path
        d={`M0 0 Q${half / 2} -4 ${half} ${h * 0.18} V${h + 4} Q${half / 2} ${h - 2} 0 ${h} Z`}
        fill="#fff"
        stroke={INK}
        strokeWidth={1.8}
      />
      <Path
        d={`M${w} 0 Q${half * 1.5} -4 ${half} ${h * 0.18} V${h + 4} Q${half * 1.5} ${h - 2} ${w} ${h} Z`}
        fill="#fff"
        stroke={INK}
        strokeWidth={1.8}
      />
      {[0.32, 0.52, 0.72].map((t) => (
        <G key={t}>
          <Path d={`M${w * 0.08} ${h * t} h${half * 0.7}`} stroke={COLORS.lineEdge} strokeWidth={2} strokeLinecap="round" />
          <Path
            d={`M${half + w * 0.08} ${h * t} h${half * 0.7}`}
            stroke={COLORS.lineEdge}
            strokeWidth={2}
            strokeLinecap="round"
          />
        </G>
      ))}
    </G>
  );
}

/** Paper draws a sheet with ruled lines; tick boxes turn it into a test paper. */
function Paper(props: { x: number; y: number; rotate?: number; ticks?: boolean; faded?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`} opacity={props.faded ? 0.55 : 1}>
      <Rect x={0} y={0} width={56} height={72} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      {[16, 32, 48].map((y) => (
        <G key={y}>
          {props.ticks && <Rect x={7} y={y - 5} width={9} height={9} rx={2} fill="none" stroke={INK} strokeWidth={1.4} />}
          <Path
            d={`M${props.ticks ? 21 : 8} ${y} h${props.ticks ? 27 : 40}`}
            stroke={COLORS.lineEdge}
            strokeWidth={2.4}
            strokeLinecap="round"
          />
        </G>
      ))}
      {props.ticks && (
        <Path d="M8 13 l3 3 l6 -7 M8 29 l3 3 l6 -7" stroke={COLORS.jade} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      )}
    </G>
  );
}

/** Pencil draws a yellow pencil, tip pointing down-left. */
function Pencil(props: { x: number; y: number; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 40})`}>
      <Rect x={0} y={-4} width={44} height={8} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Rect x={44} y={-4} width={7} height={8} fill="#F7A6B5" stroke={INK} strokeWidth={1.6} />
      <Path d="M0 -4 L-10 0 L0 4 Z" fill="#F1C9A5" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Path d="M-10 0 l3 -1.2 v2.4 Z" fill={INK} />
    </G>
  );
}

/** Thought draws a cloud-shaped thought bubble whose tail trails down-left to the thinker. */
function Thought(props: { x: number; y: number; children?: ReactNode; dashed?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Circle cx={-6} cy={50} r={3} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Circle cx={2} cy={42} r={4.5} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Path
        d="M14 34 q-12 0 -10 -12 q-6 -14 10 -18 q4 -10 18 -4 q12 -6 18 4 q14 2 10 16 q4 14 -12 14 q-8 6 -18 0 q-8 4 -16 0 Z"
        fill="#fff"
        stroke={INK}
        strokeWidth={1.8}
        strokeDasharray={props.dashed ? '4 3' : undefined}
      />
      {props.children}
    </G>
  );
}

/** Kid draws a simple standing student with a backpack; height sets the age band. */
function Kid(props: { x: number; height: number; on: boolean; skin: string; shirt: string }) {
  const h = props.height;
  const top = 102 - h;
  const head = h * 0.16;
  const fill = props.on ? props.shirt : COLORS.locked;
  return (
    <G opacity={props.on ? 1 : 0.7}>
      <Rect
        x={props.x - h * 0.2}
        y={top + head * 2.2}
        width={h * 0.16}
        height={h * 0.34}
        rx={4}
        fill={props.on ? COLORS.gold : COLORS.lockedEdge}
        stroke={INK}
        strokeWidth={1.6}
      />
      <Rect
        x={props.x - h * 0.12}
        y={top + head * 2}
        width={h * 0.24}
        height={h * 0.42}
        rx={6}
        fill={fill}
        stroke={INK}
        strokeWidth={1.8}
      />
      <Path
        d={`M${props.x - h * 0.07} ${top + head * 2 + h * 0.42} v${h * 0.26} M${props.x + h * 0.07} ${top + head * 2 + h * 0.42} v${h * 0.26}`}
        stroke={INK}
        strokeWidth={3}
        strokeLinecap="round"
      />
      <Circle cx={props.x} cy={top + head} r={head} fill={props.on ? props.skin : '#EEE9E2'} stroke={INK} strokeWidth={1.8} />
      <Path
        d={`M${props.x - head} ${top + head * 0.8} Q${props.x} ${top - head * 0.5} ${props.x + head} ${top + head * 0.8} Q${props.x} ${top + head * 0.2} ${props.x - head} ${top + head * 0.8} Z`}
        fill="#24212B"
      />
    </G>
  );
}

/** Stage names the step of schooling a trio scene lights up. */
type Stage = 'primary' | 'secondary' | 'university';

/** StudentTrio lines up a pupil, a teenager and a young adult, lighting up one of them. */
function StudentTrio(props: { on: Stage }) {
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Path d="M0 102 h160" stroke={INK} strokeWidth={2} />
      <Kid x={32} height={50} on={props.on === 'primary'} skin="#F3CFAE" shirt={COLORS.sky} />
      <Kid x={80} height={70} on={props.on === 'secondary'} skin="#E9B48C" shirt={COLORS.jade} />
      <Kid x={128} height={88} on={props.on === 'university'} skin="#F1C9A5" shirt={COLORS.red} />
    </G>
  );
}

/** SchoolTrio draws a small, a middle and a large school building, lighting up one of them. */
function SchoolTrio(props: { on: Stage }) {
  const building = (x: number, w: number, h: number, stage: Stage) => {
    const on = props.on === stage;
    const top = 102 - h;
    return (
      <G opacity={on ? 1 : 0.6}>
        <Rect x={x} y={top} width={w} height={h} fill={on ? '#FFF3D6' : COLORS.locked} stroke={INK} strokeWidth={2} />
        <Path
          d={`M${x - 4} ${top + 2} L${x + w / 2} ${top - h * 0.3} L${x + w + 4} ${top + 2} Z`}
          fill={on ? COLORS.red : COLORS.lockedEdge}
          stroke={INK}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <Rect
          x={x + w / 2 - 5}
          y={102 - h * 0.35}
          width={10}
          height={h * 0.35}
          fill={on ? COLORS.sky : '#fff'}
          stroke={INK}
          strokeWidth={1.4}
        />
        {on && <Path d={`M${x + w / 2} ${top - h * 0.3} v-14 h10 v7 h-10`} stroke={INK} strokeWidth={1.6} fill={COLORS.gold} />}
      </G>
    );
  };
  return (
    <G>
      <Ground />
      {building(10, 30, 30, 'primary')}
      {building(56, 40, 44, 'secondary')}
      {building(108, 46, 58, 'university')}
    </G>
  );
}

/** HSK1_U13_SCENES draws every word taught in HSK 1 unit 13 (campus life). */
export const HSK1_U13_SCENES: Record<keyof typeof HSK1_U13_WORDS, () => ReactNode> = {
  大学: () => (
    <G>
      <Ground />
      <Rect x={22} y={48} width={116} height={54} fill="#FFF3D6" stroke={INK} strokeWidth={2} />
      <Path d="M14 50 L80 18 L146 50 Z" fill={COLORS.sky} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={18} y={48} width={124} height={7} fill="#fff" stroke={INK} strokeWidth={1.8} />
      {[34, 54, 98, 118].map((x) => (
        <Rect key={x} x={x} y={58} width={8} height={40} fill="#fff" stroke={INK} strokeWidth={1.6} />
      ))}
      <Rect x={70} y={68} width={20} height={34} rx={2} fill="#8B5A2B" stroke={INK} strokeWidth={1.8} />
      <Path d="M66 36 l14 -6 l14 6 l-14 6 Z" fill={INK} />
      <Path d="M92 37 v7" stroke={COLORS.gold} strokeWidth={2} />
    </G>
  ),
  大学生: () => <StudentTrio on="university" />,
  中学: () => <SchoolTrio on="secondary" />,
  中学生: () => <StudentTrio on="secondary" />,
  小学: () => <SchoolTrio on="primary" />,
  小学生: () => <StudentTrio on="primary" />,
  学院: () => (
    <G>
      <Ground sky={COLORS.jadeSoft} />
      <Rect x={30} y={34} width={100} height={68} fill="#F4E6D0" stroke={INK} strokeWidth={2} />
      <Path d="M30 34 h100 v-8 h-100 Z" fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M62 102 v-30 a18 18 0 0 1 36 0 v30 Z" fill="#8B5A2B" stroke={INK} strokeWidth={2} />
      <Path d="M80 54 v48" stroke={INK} strokeWidth={1.4} />
      <Rect x={40} y={46} width={14} height={18} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.6} />
      <Rect x={106} y={46} width={14} height={18} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.6} />
      <Path d="M80 26 v-18" stroke={INK} strokeWidth={2} />
      <Path d="M80 8 h18 v11 h-18 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Circle cx={80} cy={40} r={4} fill={COLORS.gold} stroke={INK} strokeWidth={1.2} />
    </G>
  ),
  教学楼: () => (
    <G>
      <Ground />
      <Rect x={36} y={12} width={88} height={90} fill="#FFE3C2" stroke={INK} strokeWidth={2} />
      {[22, 44, 66].map((y) =>
        [46, 70, 94].map((x) => {
          const board = y === 44 && x === 70;
          return (
            <Rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width={18}
              height={14}
              fill={board ? '#2F6B4F' : COLORS.skySoft}
              stroke={INK}
              strokeWidth={1.6}
            />
          );
        }),
      )}
      <Path d="M73 49 h8 M73 53 h12" stroke="#fff" strokeWidth={1.6} strokeLinecap="round" />
      <Rect x={70} y={84} width={20} height={18} fill={COLORS.sky} stroke={INK} strokeWidth={1.8} />
      <Place x={118} y={60} size={44}>
        <RinaArt />
      </Place>
    </G>
  ),
  图书馆: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Rect x={14} y={14} width={132} height={92} rx={4} fill="#C98B52" stroke={INK} strokeWidth={2} />
      {[42, 72, 102].map((y) => (
        <Rect key={y} x={14} y={y} width={132} height={5} fill="#8B5A2B" stroke={INK} strokeWidth={1.4} />
      ))}
      {[18, 48, 78].map((y, row) =>
        [COLORS.red, COLORS.sky, COLORS.jade, COLORS.gold, '#9B7BD4', COLORS.flame, COLORS.sky, COLORS.red, COLORS.jade].map(
          (c, i) => (
            <Rect
              key={`${row}-${i}`}
              x={20 + i * 14 + (row % 2) * 4}
              y={y + (i % 3) * 2}
              width={11}
              height={24 - (i % 3) * 2}
              rx={1.5}
              fill={c}
              stroke={INK}
              strokeWidth={1.2}
            />
          ),
        ),
      )}
    </G>
  ),
  书店: () => (
    <G>
      <Ground sky="#FFE3C2" />
      <Rect x={24} y={34} width={112} height={68} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M18 34 h124 l-6 -16 h-112 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M36 18 l-4 16 M56 18 l-2 16 M80 18 v16 M104 18 l2 16 M124 18 l4 16" stroke="#fff" strokeWidth={3} />
      <Rect x={32} y={44} width={58} height={40} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.8} />
      <Rect x={38} y={56} width={10} height={26} fill={COLORS.jade} stroke={INK} strokeWidth={1.2} />
      <Rect x={50} y={52} width={10} height={30} fill={COLORS.gold} stroke={INK} strokeWidth={1.2} />
      <Rect x={62} y={58} width={10} height={24} fill={COLORS.sky} stroke={INK} strokeWidth={1.2} />
      <Rect x={74} y={54} width={10} height={28} fill={COLORS.red} stroke={INK} strokeWidth={1.2} />
      <Rect x={100} y={52} width={26} height={50} rx={2} fill="#8B5A2B" stroke={INK} strokeWidth={1.8} />
      <G transform="translate(112 46) rotate(12)">
        <Rect x={0} y={0} width={22} height={13} rx={3} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
        <SvgText x={11} y={10} fontSize={9} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
          ¥
        </SvgText>
      </G>
    </G>
  ),
  读书: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Place x={30} y={14} size={100}>
        <LiArt />
      </Place>
      <OpenBook x={48} y={78} w={64} cover={COLORS.jade} />
    </G>
  ),

  知道: () => (
    <G>
      <Place x={14} y={24} size={98}>
        <RinaArt />
      </Place>
      <G transform="translate(118 30)">
        <Path d="M0 -24 a18 18 0 0 1 10 33 v8 h-20 v-8 a18 18 0 0 1 10 -33 Z" fill={COLORS.gold} stroke={INK} strokeWidth={2} />
        <Rect x={-9} y={17} width={18} height={8} rx={2} fill={COLORS.muted} stroke={INK} strokeWidth={1.6} />
        <Path d="M-4 4 l4 -8 l4 8" stroke={INK} strokeWidth={1.6} fill="none" />
        <Path
          d="M-30 -16 l-8 -4 M30 -16 l8 -4 M-28 4 h-9 M28 4 h9"
          stroke={COLORS.goldEdge}
          strokeWidth={2.6}
          strokeLinecap="round"
        />
      </G>
    </G>
  ),
  教: () => (
    <G>
      <Rect x={52} y={12} width={100} height={62} rx={4} fill="#2F6B4F" stroke="#8B5A2B" strokeWidth={4} />
      <SvgText x={102} y={52} fontSize={26} fontWeight="700" fill="#fff" textAnchor="middle" fontFamily={FONT.hanzi}>
        一 二 三
      </SvgText>
      <Path d="M58 92 L86 46" stroke="#8B5A2B" strokeWidth={3} strokeLinecap="round" />
      <Place x={-4} y={30} size={90}>
        <WangArt />
      </Place>
    </G>
  ),
  说话: () => (
    <G>
      <Place x={-4} y={40} size={80}>
        <RinaArt />
      </Place>
      <Place x={84} y={40} size={80} flip>
        <LiArt />
      </Place>
      <Bubble x={10} y={6} w={56} label="···" color={COLORS.sky} />
      <G transform="translate(152 22) scale(-1 1)">
        <Bubble x={0} y={-16} w={56} label="" />
      </G>
      <SvgText x={124} y={22} fontSize={15} fontWeight="800" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        ···
      </SvgText>
    </G>
  ),
  知识: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <OpenBook x={40} y={70} w={80} cover={COLORS.sky} />
      <Path
        d="M80 66 L52 20 M80 66 L80 12 M80 66 L108 20"
        stroke={COLORS.gold}
        strokeWidth={3}
        strokeDasharray="3 5"
        strokeLinecap="round"
      />
      <Circle cx={50} cy={18} r={9} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      <Path d="M76 6 l4 8 l4 -8 l-4 -4 Z M72 14 h16" stroke={INK} strokeWidth={1.4} fill={COLORS.red} />
      <Rect x={101} y={10} width={16} height={16} rx={3} fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
      <Sparkle x={30} y={46} r={5} />
      <Sparkle x={132} y={44} r={6} />
    </G>
  ),

  记: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Rect x={40} y={14} width={76} height={94} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      {[24, 44, 64, 84].map((y) => (
        <Circle key={y} cx={40} cy={y} r={4} fill={COLORS.goldSoft} stroke={INK} strokeWidth={1.6} />
      ))}
      <Path d="M52 34 h50 M52 50 h44 M52 66 h30" stroke={COLORS.sky} strokeWidth={3} strokeLinecap="round" />
      <Pencil x={92} y={70} rotate={-40} />
    </G>
  ),
  记得: () => (
    <G>
      <Place x={4} y={40} size={80}>
        <LiArt />
      </Place>
      <Thought x={80} y={6}>
        <Rect x={16} y={12} width={30} height={16} rx={3} fill="#F7C6D0" stroke={INK} strokeWidth={1.4} />
        <Rect x={29} y={4} width={4} height={8} fill={COLORS.sky} />
        <Path d="M31 -1 q3 3 0 5 q-3 -2 0 -5" fill={COLORS.flame} />
      </Thought>
      <Sparkle x={146} y={10} r={5} />
    </G>
  ),
  记住: () => (
    <G>
      <Place x={4} y={40} size={80}>
        <RinaArt />
      </Place>
      <Thought x={80} y={6}>
        <Rect x={18} y={10} width={26} height={20} rx={4} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
        <Path d="M23 10 v-5 a8 8 0 0 1 16 0 v5" stroke={INK} strokeWidth={2.4} fill="none" />
        <Circle cx={31} cy={20} r={3} fill={INK} />
      </Thought>
      <Path
        d="M86 92 l6 6 l12 -14"
        stroke={COLORS.jade}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  ),
  忘: () => (
    <G>
      <Place x={4} y={40} size={80}>
        <LiArt />
      </Place>
      <Thought x={80} y={6} dashed>
        <SvgText x={31} y={30} fontSize={26} fontWeight="900" fill={COLORS.muted} textAnchor="middle" fontFamily={FONT.ui}>
          ?
        </SvgText>
      </Thought>
      <Path d="M66 64 q4 8 0 12 q-4 -4 0 -12" fill={COLORS.sky} />
    </G>
  ),
  忘记: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Paper x={36} y={22} rotate={-6} faded />
      <Ellipse cx={100} cy={64} rx={30} ry={30} fill="#fff" stroke={INK} strokeWidth={2} />
      <SvgText x={100} y={78} fontSize={40} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        ?
      </SvgText>
    </G>
  ),

  考: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Paper x={46} y={20} rotate={-4} ticks />
      <Pencil x={108} y={86} rotate={-50} />
      <Sparkle x={128} y={24} r={6} />
    </G>
  ),
  考试: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.redSoft} />
      <Clock hour={9} minute={0} part="none" cx={118} cy={38} r={26} />
      <Path d="M8 100 h104 l6 -14 h-104 Z" fill="#C98B52" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Paper x={22} y={22} rotate={-8} ticks />
      <Pencil x={74} y={78} rotate={-30} />
    </G>
  ),
  准备: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Path d="M22 40 a16 16 0 0 1 32 0" stroke={INK} strokeWidth={3} fill="none" />
      <Rect x={14} y={38} width={48} height={64} rx={12} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Rect x={22} y={68} width={32} height={22} rx={5} fill={COLORS.redEdge} stroke={INK} strokeWidth={1.6} />
      <Rect x={74} y={16} width={70} height={90} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      {[34, 56, 78].map((y) => (
        <G key={y}>
          <Rect x={82} y={y - 7} width={14} height={14} rx={3} fill={COLORS.jadeSoft} stroke={INK} strokeWidth={1.4} />
          <Path d={`M85 ${y} l3 3 l6 -7`} stroke={COLORS.jade} strokeWidth={2.6} fill="none" strokeLinecap="round" />
          <Path d={`M102 ${y} h32`} stroke={COLORS.lineEdge} strokeWidth={3} strokeLinecap="round" />
        </G>
      ))}
    </G>
  ),
};
