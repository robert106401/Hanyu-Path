import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK1_U19_WORDS } from '../../content/vocab/hsk1-u19';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt, WangArt } from '../characters';
import { Bubble, Hand, House, INK, MapBackdrop, MapPin, Place, Pointer, Sparkle } from '../sceneKit';

const SKY = COLORS.skySoft;
const GROUND = '#9BCB8B';

/** Backdrop fills the scene with sky and an optional strip of grass. */
function Backdrop(props: { fill?: string; ground?: boolean }) {
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.fill ?? SKY} />
      {props.ground && <Path d="M0 100 h160 v6 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill={GROUND} />}
    </G>
  );
}

/** Tower draws a block of flats with rows of windows; one floor can be lit up. */
function Tower(props: { x: number; y: number; w: number; floors: number; fill?: string; lit?: number }) {
  const floorH = 14;
  const h = props.floors * floorH + 6;
  const cols = Math.max(2, Math.floor((props.w - 6) / 12));
  return (
    <G transform={`translate(${props.x} ${props.y - h})`}>
      <Rect x={0} y={0} width={props.w} height={h} fill={props.fill ?? '#FFF3D6'} stroke={INK} strokeWidth={2} />
      {Array.from({ length: props.floors }, (_, f) => (
        <G key={f}>
          {props.lit === f && <Rect x={1} y={4 + f * floorH} width={props.w - 2} height={floorH - 1} fill={COLORS.gold} />}
          {Array.from({ length: cols }, (_, c) => (
            <Rect
              key={c}
              x={5 + c * ((props.w - 10) / cols)}
              y={7 + f * floorH}
              width={(props.w - 10) / cols - 4}
              height={7}
              fill={props.lit === f ? '#fff' : COLORS.skySoft}
              stroke={INK}
              strokeWidth={1}
            />
          ))}
        </G>
      ))}
    </G>
  );
}

/** Flag draws a flag on a pole; the cloth colours are generic, not any real country's. */
function Flag(props: { x: number; y: number; colors: readonly [string, string] }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M0 0 V60" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <Path d="M1 2 h28 v9 h-28 Z" fill={props.colors[0]} stroke={INK} strokeWidth={1.4} />
      <Path d="M1 11 h28 v9 h-28 Z" fill={props.colors[1]} stroke={INK} strokeWidth={1.4} />
    </G>
  );
}

/** Compass draws a compass rose with one direction highlighted and labelled. */
function Compass(props: { dir: 'n' | 'e' | 's' | 'w' }) {
  const rot = { n: 0, e: 90, s: 180, w: 270 }[props.dir];
  const label = { n: 'N', e: 'E', s: 'S', w: 'W' }[props.dir];
  const pos = { n: [80, 18], e: [140, 66], s: [80, 116], w: [20, 66] }[props.dir];
  return (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Circle cx={80} cy={60} r={40} fill="#fff" stroke={INK} strokeWidth={2.4} />
      {[0, 90, 180, 270].map((a) => (
        <Path
          key={a}
          d="M80 60 L74 54 L80 24 L86 54 Z"
          transform={`rotate(${a} 80 60)`}
          fill={a === rot ? COLORS.red : COLORS.locked}
          stroke={INK}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
      ))}
      <Circle cx={80} cy={60} r={4} fill={INK} />
      <SvgText x={pos[0]} y={pos[1]} fontSize={16} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        {label}
      </SvgText>
    </G>
  );
}

/** Tree draws a round-topped tree. */
function Tree(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={-5} y={-24} width={10} height={24} fill="#8B5A2B" stroke={INK} strokeWidth={1.8} />
      <Circle cx={0} cy={-44} r={24} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Circle cx={-8} cy={-50} r={6} fill="#5FD08F" />
    </G>
  );
}

/** Flower draws one flower on a stem. */
function Flower(props: { x: number; y: number; color: string; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M0 0 V-36" stroke={COLORS.jadeEdge} strokeWidth={3} />
      <Path d="M0 -14 q10 -10 18 -4 q-8 10 -18 4" fill={COLORS.jade} stroke={INK} strokeWidth={1.2} />
      {[0, 72, 144, 216, 288].map((a) => (
        <Circle
          key={a}
          cx={0}
          cy={-46}
          r={8}
          transform={`rotate(${a} 0 -36)`}
          fill={props.color}
          stroke={INK}
          strokeWidth={1.4}
        />
      ))}
      <Circle cx={0} cy={-36} r={6} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
    </G>
  );
}

/** Mountains draws two peaks with snowy tops. */
function Mountains() {
  return (
    <G>
      <Path d="M-2 100 L52 30 L84 70 L106 44 L162 100 Z" fill="#8FA3B8" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M42 43 L52 30 L62 43 L57 40 L52 46 L47 40 Z" fill="#fff" stroke={INK} strokeWidth={1.2} strokeLinejoin="round" />
      <Path
        d="M98 54 L106 44 L114 54 L110 52 L106 56 L102 52 Z"
        fill="#fff"
        stroke={INK}
        strokeWidth={1.2}
        strokeLinejoin="round"
      />
    </G>
  );
}

/** Screen draws a phone with something on its display. */
function Phone(props: { x: number; y: number; children?: ReactNode; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Rect x={0} y={0} width={44} height={78} rx={8} fill={INK} />
      <Rect x={4} y={8} width={36} height={60} rx={3} fill="#fff" />
      <Circle cx={22} cy={73} r={2.5} fill="#fff" />
      <G transform="translate(4 8)">{props.children}</G>
    </G>
  );
}

/** Wifi draws the wireless signal symbol. */
function Wifi(props: { x: number; y: number; color?: string }) {
  const c = props.color ?? COLORS.sky;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path
        d="M-20 -6 a28 28 0 0 1 40 0 M-13 1 a18 18 0 0 1 26 0 M-6 8 a8 8 0 0 1 12 0"
        stroke={c}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
      />
      <Circle cx={0} cy={14} r={3} fill={c} />
    </G>
  );
}

/** HardHat draws a worker's safety helmet, sized for a 100-unit character head. */
function HardHat() {
  return (
    <G>
      <Path d="M26 40 Q26 14 50 14 Q74 14 74 40 Z" fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Rect x={20} y={38} width={60} height={7} rx={3} fill={COLORS.goldEdge} stroke={INK} strokeWidth={2} />
      <Path d="M50 14 V38" stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** Gate draws a traditional Chinese gate roof over red pillars. */
function Gate(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={6} y={22} width={76} height={34} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Path d="M-6 24 Q44 12 94 24 L84 10 Q44 0 4 10 Z" fill={COLORS.gold} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M36 56 V38 a8 8 0 0 1 16 0 V56 Z" fill="#7A2A20" stroke={INK} strokeWidth={1.6} />
      <Rect x={-2} y={56} width={92} height={8} fill="#E7D3B4" stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** HSK1_U19_SCENES draws every word taught in HSK 1 unit 19 (city & work). */
export const HSK1_U19_SCENES: Record<keyof typeof HSK1_U19_WORDS, () => ReactNode> = {
  北京: () => (
    <G>
      <Backdrop ground />
      <Tower x={10} y={100} w={28} floors={5} fill="#D7E9F7" />
      <Tower x={124} y={100} w={28} floors={6} fill="#D7E9F7" />
      <Gate x={36} y={36} />
      <Sparkle x={140} y={14} r={7} />
    </G>
  ),
  国: () => (
    <G>
      <Backdrop fill={COLORS.jadeSoft} />
      <Path
        d="M30 50 Q40 22 74 26 Q104 18 124 36 Q138 56 120 78 Q96 100 64 92 Q30 90 30 50 Z"
        fill="#F7D9A8"
        stroke={INK}
        strokeWidth={2}
        strokeDasharray="6 3"
      />
      <Flag x={76} y={24} colors={[COLORS.red, COLORS.gold]} />
    </G>
  ),
  国家: () => (
    <G>
      <Backdrop ground />
      <Flag x={22} y={36} colors={[COLORS.red, '#fff']} />
      <Flag x={66} y={28} colors={[COLORS.sky, COLORS.gold]} />
      <Flag x={110} y={36} colors={[COLORS.jade, '#fff']} />
      <Path d="M10 96 h140" stroke={INK} strokeWidth={2} />
    </G>
  ),
  外: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Rect x={18} y={22} width={70} height={76} rx={10} fill="#fff" stroke={INK} strokeWidth={2.4} strokeDasharray="7 4" />
      <Circle cx={53} cy={60} r={10} fill={COLORS.locked} stroke={INK} strokeWidth={1.6} />
      <Path
        d="M70 60 H118 m-10 -10 l10 10 l-10 10"
        stroke={COLORS.red}
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx={134} cy={60} r={12} fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
    </G>
  ),
  外国: () => (
    <G>
      <Backdrop fill={COLORS.jadeSoft} />
      <Place x={4} y={22} size={96}>
        <LiArt />
      </Place>
      <G transform="translate(102 46) rotate(8)">
        <Rect x={0} y={0} width={40} height={54} rx={4} fill="#2F5E8E" stroke={INK} strokeWidth={2} />
        <Circle cx={20} cy={22} r={10} fill="none" stroke={COLORS.gold} strokeWidth={2} />
        <Path d="M10 22 h20 M20 12 v20" stroke={COLORS.gold} strokeWidth={1.4} />
        <Rect x={10} y={40} width={20} height={4} rx={2} fill={COLORS.gold} />
      </G>
    </G>
  ),
  国外: () => (
    <G>
      <Backdrop />
      <MapBackdrop />
      <House x={22} y={42} scale={0.5} heart />
      <MapPin x={118} y={40} />
      <Path
        d="M48 56 Q80 18 112 50"
        stroke={COLORS.red}
        strokeWidth={3}
        fill="none"
        strokeDasharray="5 5"
        strokeLinecap="round"
      />
      <Path d="M80 12 v100" stroke={INK} strokeWidth={2} strokeDasharray="3 4" opacity={0.6} />
    </G>
  ),

  东边: () => <Compass dir="e" />,
  西边: () => <Compass dir="w" />,
  南边: () => <Compass dir="s" />,
  北边: () => <Compass dir="n" />,
  这边: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} ground />
      <Place x={6} y={18} size={92}>
        <RinaArt />
      </Place>
      <Pointer x={86} y={72} />
      <Circle cx={124} cy={84} r={10} fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      <Sparkle x={140} y={66} r={6} />
    </G>
  ),
  那边: () => (
    <G>
      <Backdrop ground />
      <Place x={0} y={18} size={92}>
        <RinaArt />
      </Place>
      <Pointer x={80} y={58} />
      <Path d="M106 62 H130" stroke={COLORS.muted} strokeWidth={2} strokeDasharray="3 4" />
      <Circle cx={144} cy={50} r={6} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Sparkle x={144} y={34} r={5} />
    </G>
  ),

  高: () => (
    <G>
      <Backdrop ground />
      <Tower x={36} y={100} w={34} floors={6} fill="#D7E9F7" />
      <Tower x={88} y={100} w={30} floors={2} />
      <Path
        d="M24 14 V98 M18 22 l6 -8 l6 8"
        stroke={COLORS.red}
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  ),
  楼: () => (
    <G>
      <Backdrop ground />
      <Tower x={44} y={100} w={72} floors={6} />
      <Rect x={72} y={86} width={16} height={14} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  楼上: () => (
    <G>
      <Backdrop ground />
      <Tower x={44} y={100} w={60} floors={5} lit={0} />
      <Path
        d="M126 70 V24 m-8 10 l8 -10 l8 10"
        stroke={COLORS.red}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  ),
  楼下: () => (
    <G>
      <Backdrop ground />
      <Tower x={44} y={100} w={60} floors={5} lit={4} />
      <Path
        d="M126 40 V86 m-8 -10 l8 10 l8 -10"
        stroke={COLORS.red}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  ),
  山: () => (
    <G>
      <Backdrop />
      <Mountains />
      <Circle cx={132} cy={24} r={11} fill={COLORS.gold} stroke={INK} strokeWidth={1.8} />
      <Path d="M0 100 h160 v6 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill={GROUND} />
    </G>
  ),
  树: () => (
    <G>
      <Backdrop ground />
      <Tree x={80} y={102} scale={1.3} />
    </G>
  ),

  工人: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Place x={30} y={18} size={100}>
        <LiArt />
        <HardHat />
      </Place>
      <G transform="translate(118 64) rotate(30)">
        <Rect x={-3} y={0} width={6} height={36} rx={2} fill="#8B5A2B" stroke={INK} strokeWidth={1.4} />
        <Rect x={-12} y={-8} width={24} height={10} rx={2} fill={COLORS.muted} stroke={INK} strokeWidth={1.6} />
      </G>
    </G>
  ),
  开会: () => (
    <G>
      <Backdrop />
      <Rect x={98} y={8} width={52} height={38} rx={3} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M106 38 V30 M116 38 V22 M126 38 V26 M136 38 V16" stroke={COLORS.red} strokeWidth={5} strokeLinecap="round" />
      <Place x={0} y={30} size={62}>
        <WangArt />
      </Place>
      <Place x={48} y={26} size={62}>
        <RinaArt />
      </Place>
      <Place x={96} y={44} size={62}>
        <LiArt />
      </Place>
      <Rect x={6} y={92} width={148} height={14} rx={4} fill="#C98B4E" stroke={INK} strokeWidth={2} />
    </G>
  ),
  上网: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Phone x={58} y={38}>
        <Circle cx={18} cy={30} r={13} fill="none" stroke={COLORS.sky} strokeWidth={2} />
        <Path d="M5 30 h26 M18 17 q-8 13 0 26 M18 17 q8 13 0 26" stroke={COLORS.sky} strokeWidth={1.6} fill="none" />
      </Phone>
      <Wifi x={80} y={24} />
    </G>
  ),
  网上: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Phone x={58} y={22}>
        <Rect x={4} y={6} width={28} height={22} rx={3} fill={COLORS.redSoft} />
        <Circle cx={18} cy={17} r={7} fill={COLORS.red} />
        <Rect x={6} y={36} width={24} height={10} rx={5} fill={COLORS.jade} />
        <Path d="M10 52 h16" stroke={COLORS.muted} strokeWidth={2} strokeLinecap="round" />
      </Phone>
      <Wifi x={128} y={30} color={COLORS.jade} />
      <Wifi x={32} y={30} color={COLORS.jade} />
    </G>
  ),
  网友: () => (
    <G>
      <Backdrop />
      <Phone x={8} y={24}>
        <Place x={-2} y={8} size={40}>
          <RinaArt />
        </Place>
      </Phone>
      <Phone x={108} y={24}>
        <Place x={-2} y={8} size={40}>
          <LiArt />
        </Place>
      </Phone>
      <Path
        d="M56 62 Q80 40 104 62"
        stroke={COLORS.red}
        strokeWidth={3}
        fill="none"
        strokeDasharray="5 4"
        strokeLinecap="round"
      />
      <Path d="M80 42 c-4 -6 -12 -2 -8 4 l8 7 l8 -7 c4 -6 -4 -10 -8 -4 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.2} />
    </G>
  ),
  花: () => (
    <G>
      <Backdrop fill={COLORS.jadeSoft} ground />
      <Flower x={50} y={104} color="#F7A6B0" />
      <Flower x={82} y={102} color={COLORS.red} scale={1.25} />
      <Flower x={114} y={104} color="#C8A2F0" />
    </G>
  ),

  有名: () => (
    <G>
      <Backdrop fill="#2E3A5C" />
      <Path d="M20 0 L60 110 H20 Z M140 0 L100 110 H140 Z" fill={COLORS.gold} opacity={0.25} />
      <Path
        d="M80 18 L91 44 L119 46 L97 64 L104 92 L80 77 L56 92 L63 64 L41 46 L69 44 Z"
        fill={COLORS.gold}
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Sparkle x={30} y={30} r={7} color="#fff" />
      <Sparkle x={132} y={24} r={6} color="#fff" />
      <Sparkle x={124} y={96} r={5} color="#fff" />
    </G>
  ),
  重要: () => (
    <G>
      <Backdrop fill={COLORS.redSoft} />
      <Rect x={36} y={12} width={70} height={96} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M46 30 h40 M46 42 h50 M46 54 h34" stroke={COLORS.muted} strokeWidth={2.4} strokeLinecap="round" />
      <Circle cx={108} cy={78} r={22} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <SvgText x={108} y={89} fontSize={30} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.ui}>
        !
      </SvgText>
    </G>
  ),
  有用: () => (
    <G>
      <Backdrop fill={COLORS.jadeSoft} />
      <Rect x={30} y={50} width={84} height={50} rx={6} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Path d="M56 50 V40 a6 6 0 0 1 6 -6 h20 a6 6 0 0 1 6 6 V50" stroke={INK} strokeWidth={3} fill="none" />
      <Rect x={30} y={66} width={84} height={6} fill={COLORS.redEdge} />
      <G transform="translate(70 26) rotate(-35)">
        <Rect x={-4} y={0} width={8} height={34} rx={3} fill={COLORS.muted} stroke={INK} strokeWidth={1.4} />
        <Path d="M-10 -2 a10 10 0 1 1 20 0 l-5 0 l0 -6 l-10 0 l0 6 Z" fill={COLORS.muted} stroke={INK} strokeWidth={1.4} />
      </G>
      <Circle cx={128} cy={34} r={14} fill={COLORS.jade} stroke={INK} strokeWidth={1.8} />
      <Path d="M121 34 l5 5 l9 -10" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  用: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Phone x={52} y={18} rotate={-6}>
        <Rect x={4} y={6} width={12} height={12} rx={3} fill={COLORS.red} />
        <Rect x={20} y={6} width={12} height={12} rx={3} fill={COLORS.sky} />
        <Rect x={4} y={22} width={12} height={12} rx={3} fill={COLORS.jade} />
        <Rect x={20} y={22} width={12} height={12} rx={3} fill={COLORS.gold} />
      </Phone>
      <Hand x={92} y={66} rotate={-20} />
    </G>
  ),
  外语: () => (
    <G>
      <Backdrop />
      <Bubble x={8} y={12} w={60} label="Hello" color={COLORS.sky} />
      <Bubble x={90} y={30} w={62} label="Halo" color={COLORS.red} />
      <Bubble x={30} y={66} w={70} label="你好" color={COLORS.jade} hanzi />
    </G>
  ),
};
