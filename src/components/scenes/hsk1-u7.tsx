import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK1_U7_WORDS } from '../../content/vocab/hsk1-u7';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { Bubble, Cup, Hand, House, INK, Place, Pointer, Sparkle } from '../sceneKit';

const WOOD = '#C98B4F';
const WOOD_DARK = '#8B5A2B';
const WALL = '#FFF7EA';
const FLOOR = '#F1DDBD';

/** Room paints a back wall and a floor so objects read as indoors. */
function Room(props: { floorY?: number }) {
  const y = props.floorY ?? 96;
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={WALL} />
      <Path d={`M0 ${y} h160 v${120 - y - 14} a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z`} fill={FLOOR} />
      <Path d={`M0 ${y} h160`} stroke={INK} strokeWidth={1.6} opacity={0.5} />
    </G>
  );
}

/** Table draws a wooden table whose top edge sits at y. */
function Table(props: { x: number; y: number; w: number; h?: number }) {
  const h = props.h ?? 36;
  return (
    <G>
      <Rect x={props.x + 6} y={props.y + 6} width={7} height={h} fill={WOOD_DARK} stroke={INK} strokeWidth={1.6} />
      <Rect x={props.x + props.w - 13} y={props.y + 6} width={7} height={h} fill={WOOD_DARK} stroke={INK} strokeWidth={1.6} />
      <Rect x={props.x} y={props.y} width={props.w} height={9} rx={3} fill={WOOD} stroke={INK} strokeWidth={2} />
    </G>
  );
}

/** Book draws a closed hardback lying flat, 26×20 before scaling. */
function Book(props: { x: number; y: number; color?: string; scale?: number; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0}) scale(${props.scale ?? 1})`}>
      <Rect x={0} y={0} width={26} height={20} rx={2} fill={props.color ?? COLORS.red} stroke={INK} strokeWidth={1.8} />
      <Rect x={0} y={0} width={6} height={20} rx={2} fill={INK} opacity={0.25} />
      <Path d="M10 7 h12 M10 12 h8" stroke="#fff" strokeWidth={2} strokeLinecap="round" />
    </G>
  );
}

/** Phone draws a smartphone, 20×34 before scaling. */
function Phone(props: { x: number; y: number; scale?: number; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0}) scale(${props.scale ?? 1})`}>
      <Rect x={0} y={0} width={20} height={34} rx={4} fill={INK} />
      <Rect x={2.5} y={4} width={15} height={24} rx={1.5} fill={COLORS.skySoft} />
      <Rect x={5} y={8} width={4} height={4} rx={1} fill={COLORS.jade} />
      <Rect x={11} y={8} width={4} height={4} rx={1} fill={COLORS.red} />
      <Rect x={5} y={15} width={4} height={4} rx={1} fill={COLORS.gold} />
      <Circle cx={10} cy={31} r={1.6} fill="#fff" />
    </G>
  );
}

/** Laptop draws an open laptop, 56×40 before scaling. */
function Laptop(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={6} y={0} width={44} height={31} rx={3} fill={INK} />
      <Rect x={9} y={3} width={38} height={24} rx={1.5} fill={COLORS.sky} />
      <Path d="M13 9 h18 M13 15 h26 M13 21 h14" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" opacity={0.8} />
      <Path d="M0 33 h56 l-5 6 h-46 Z" fill={COLORS.lineEdge} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
    </G>
  );
}

/** Screen names what a TV shows: a programme, colour bars or nothing (switched off). */
type Screen = 'show' | 'bars' | 'off';

/** Tv draws a flat television, 64×46 before scaling, on a small stand. */
function Tv(props: { x: number; y: number; scale?: number; screen: Screen }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M24 44 h16 l4 6 h-24 Z" fill={INK} />
      <Rect x={0} y={0} width={64} height={44} rx={5} fill={INK} />
      <TvScreen screen={props.screen} />
    </G>
  );
}

/** TvScreen fills the 56×36 picture area of a television. */
function TvScreen(props: { screen: Screen }) {
  if (props.screen === 'off') {
    return (
      <G>
        <Rect x={4} y={4} width={56} height={36} rx={2} fill="#3B3A47" />
        <Path d="M10 10 l10 -2" stroke="#fff" strokeWidth={2} opacity={0.25} strokeLinecap="round" />
      </G>
    );
  }
  if (props.screen === 'bars') {
    const bars = [COLORS.red, COLORS.gold, COLORS.jade, COLORS.sky, '#9B6BD6', '#fff', COLORS.flame];
    return (
      <G>
        {bars.map((c, i) => (
          <Rect key={c} x={4 + i * 8} y={4} width={8} height={36} fill={c} />
        ))}
      </G>
    );
  }
  return (
    <G>
      <Rect x={4} y={4} width={56} height={36} rx={2} fill={COLORS.skySoft} />
      <Circle cx={48} cy={13} r={5} fill={COLORS.gold} />
      <Path d="M4 40 v-10 q14 -12 28 0 q12 -10 28 2 v8 Z" fill={COLORS.jade} />
      <Path d="M20 22 l3 -6 l3 6 Z M38 26 l3 -6 l3 6 Z" fill={COLORS.jadeEdge} />
    </G>
  );
}

/** Bed draws a single bed with a pillow and a blanket, 80×44 before scaling. */
function Bed(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={0} y={0} width={10} height={44} rx={3} fill={WOOD_DARK} stroke={INK} strokeWidth={2} />
      <Rect x={10} y={20} width={68} height={14} rx={3} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={12} y={12} width={20} height={10} rx={5} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Path d="M34 14 h40 a6 6 0 0 1 6 6 v14 h-46 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M40 22 h32" stroke="#fff" strokeWidth={2} opacity={0.6} strokeLinecap="round" />
      <Rect x={10} y={34} width={70} height={6} fill={WOOD} stroke={INK} strokeWidth={1.8} />
      <Rect x={72} y={40} width={6} height={6} fill={WOOD_DARK} />
    </G>
  );
}

/** Ball is the bright target object in the position pictures. */
function Ball(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 9;
  return (
    <G>
      <Circle cx={props.x} cy={props.y} r={r} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Path
        d={`M${props.x - r * 0.5} ${props.y - r * 0.2} q${r * 0.2} ${-r * 0.5} ${r * 0.6} ${-r * 0.5}`}
        stroke="#fff"
        strokeWidth={2}
        fill="none"
        strokeLinecap="round"
      />
    </G>
  );
}

/** OpenBox draws a cardboard box seen from the front with its top open; children sit behind the front panel. */
function OpenBox(props: { x: number; y: number; w: number; h: number; children?: ReactNode }) {
  const { x, y, w, h } = props;
  return (
    <G>
      <Path d={`M${x} ${y} l12 -10 h${w} l-12 10 Z`} fill="#D9A766" stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      {props.children}
      <Rect x={x} y={y} width={w} height={h} fill="#E9BC7C" fillOpacity={0.45} stroke={INK} strokeWidth={2} />
      <Path d={`M${x + w} ${y} l12 -10 v${h} l-12 10 Z`} fill="#C99550" stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
    </G>
  );
}

/** Magnifier draws a magnifying glass, lens centred at x,y. */
function Magnifier(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 16;
  return (
    <G>
      <Path
        d={`M${props.x + r * 0.7} ${props.y + r * 0.7} l${r * 0.9} ${r * 0.9}`}
        stroke={WOOD_DARK}
        strokeWidth={7}
        strokeLinecap="round"
      />
      <Circle cx={props.x} cy={props.y} r={r} fill={COLORS.skySoft} fillOpacity={0.55} stroke={INK} strokeWidth={3} />
      <Path
        d={`M${props.x - r * 0.5} ${props.y - r * 0.3} q${r * 0.2} ${-r * 0.4} ${r * 0.5} ${-r * 0.4}`}
        stroke="#fff"
        strokeWidth={2.4}
        fill="none"
        strokeLinecap="round"
      />
    </G>
  );
}

/** Arrow draws a short bold motion arrow from (x1,y1) to (x2,y2). */
function Arrow(props: { x1: number; y1: number; x2: number; y2: number; color?: string }) {
  const { x1, y1, x2, y2 } = props;
  const a = Math.atan2(y2 - y1, x2 - x1);
  const head = (da: number) => `${x2 - 8 * Math.cos(a + da)} ${y2 - 8 * Math.sin(a + da)}`;
  return (
    <Path
      d={`M${x1} ${y1} L${x2} ${y2} M${head(0.6)} L${x2} ${y2} L${head(-0.6)}`}
      stroke={props.color ?? COLORS.jade}
      strokeWidth={4}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

/** Tag draws a small round number badge, used to count books. */
function Tag(props: { x: number; y: number; label: string }) {
  return (
    <G>
      <Circle cx={props.x} cy={props.y} r={9} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <SvgText x={props.x} y={props.y + 4.5} fontSize={12} fontWeight="900" textAnchor="middle" fill={INK} fontFamily={FONT.ui}>
        {props.label}
      </SvgText>
    </G>
  );
}

/** Chair draws a wooden chair from the front, 44×68 before scaling. */
function Chair(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={3} y={38} width={6} height={30} fill={WOOD_DARK} stroke={INK} strokeWidth={1.6} />
      <Rect x={35} y={38} width={6} height={30} fill={WOOD_DARK} stroke={INK} strokeWidth={1.6} />
      <Rect x={4} y={0} width={36} height={32} rx={5} fill={WOOD} stroke={INK} strokeWidth={2} />
      <Path d="M12 8 v18 M22 8 v18 M32 8 v18" stroke={WOOD_DARK} strokeWidth={2} strokeLinecap="round" />
      <Rect x={0} y={30} width={44} height={9} rx={3} fill={WOOD} stroke={INK} strokeWidth={2} />
    </G>
  );
}

/** CatArt draws a sitting orange cat in a 100×100 box, for use inside Place. */
function CatArt() {
  const fur = '#F6A04D';
  return (
    <G>
      <Path d="M70 84 q26 -2 18 -32" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
      <Path d="M70 84 q26 -2 18 -32" stroke={fur} strokeWidth={6} fill="none" strokeLinecap="round" />
      <Ellipse cx={50} cy={78} rx={24} ry={19} fill={fur} stroke={INK} strokeWidth={2} />
      <Ellipse cx={40} cy={95} rx={7} ry={4} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Ellipse cx={60} cy={95} rx={7} ry={4} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Path d="M32 36 l3 -20 l14 11 Z M68 36 l-3 -20 l-14 11 Z" fill={fur} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Circle cx={50} cy={44} r={20} fill={fur} stroke={INK} strokeWidth={2} />
      <Path d="M45 27 v6 M50 25 v7 M55 27 v6" stroke="#D97B22" strokeWidth={2.4} strokeLinecap="round" />
      <Circle cx={43} cy={44} r={2.8} fill={INK} />
      <Circle cx={57} cy={44} r={2.8} fill={INK} />
      <Path d="M47.5 50 h5 l-2.5 3 Z" fill="#F08AA0" />
      <Path d="M28 50 h11 M29 56 l10 -3 M72 50 h-11 M71 56 l-10 -3" stroke={INK} strokeWidth={1.2} strokeLinecap="round" />
    </G>
  );
}

/** DogArt draws a sitting puppy with floppy ears and a red collar in a 100×100 box. */
function DogArt() {
  const fur = '#E8C08A';
  return (
    <G>
      <Path d="M72 80 q18 -6 14 -24" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
      <Path d="M72 80 q18 -6 14 -24" stroke={fur} strokeWidth={5} fill="none" strokeLinecap="round" />
      <Ellipse cx={50} cy={78} rx={26} ry={19} fill={fur} stroke={INK} strokeWidth={2} />
      <Ellipse cx={39} cy={95} rx={7} ry={4} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Ellipse cx={61} cy={95} rx={7} ry={4} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Circle cx={50} cy={42} r={21} fill={fur} stroke={INK} strokeWidth={2} />
      <Path
        d="M32 30 q-12 4 -7 26 q9 2 11 -9 Z M68 30 q12 4 7 26 q-9 2 -11 -9 Z"
        fill={WOOD_DARK}
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Circle cx={58} cy={38} r={6} fill="#C98B4F" />
      <Circle cx={42} cy={38} r={2.8} fill={INK} />
      <Circle cx={58} cy={38} r={2.8} fill={INK} />
      <Ellipse cx={50} cy={51} rx={10} ry={7} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Ellipse cx={50} cy={47.5} rx={4} ry={3} fill={INK} />
      <Path d="M50 50 v3 q-3 3 -6 1 M50 53 q3 3 6 1" stroke={INK} strokeWidth={1.4} fill="none" strokeLinecap="round" />
      <Path d="M35 62 q15 8 30 0" stroke={COLORS.red} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Circle cx={50} cy={67} r={3} fill={COLORS.gold} stroke={INK} strokeWidth={1.2} />
    </G>
  );
}

/** HSK1_U7_SCENES draws every word taught in HSK 1 unit 7 (rooms, things & pets). */
export const HSK1_U7_SCENES: Record<keyof typeof HSK1_U7_WORDS, () => ReactNode> = {
  房间: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#F4E7D3" />
      <Path d="M22 14 h116 v70 h-116 Z" fill={WALL} stroke={INK} strokeWidth={1.8} />
      <Path d="M22 84 L4 112 h152 L138 84 Z" fill={FLOOR} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <Path d="M22 14 L4 2 M138 14 L156 2" stroke={INK} strokeWidth={1.6} />
      <Rect x={94} y={24} width={32} height={26} rx={2} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.8} />
      <Path d="M110 24 v26 M94 37 h32" stroke={INK} strokeWidth={1.4} />
      <Bed x={28} y={58} scale={0.72} />
      <Table x={96} y={70} w={34} h={18} />
    </G>
  ),
  桌子: () => (
    <G>
      <Room floorY={102} />
      <Table x={24} y={46} w={112} h={50} />
    </G>
  ),
  上: () => (
    <G>
      <Room floorY={102} />
      <Table x={30} y={62} w={100} h={34} />
      <Book x={66} y={42} color={COLORS.red} scale={1.1} />
      <Arrow x1={80} y1={8} x2={80} y2={34} />
    </G>
  ),
  书: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Book x={22} y={36} color={COLORS.sky} scale={2} />
      <Path d="M88 40 q18 -8 32 0 v52 q-14 -8 -32 0 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M120 40 q14 -8 30 0 v52 q-16 -8 -30 0 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path
        d="M94 52 h20 M94 60 h20 M94 68 h14 M126 52 h18 M126 60 h18 M126 68 h12"
        stroke={COLORS.muted}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </G>
  ),
  东西: () => (
    <G>
      <Room floorY={102} />
      <Table x={8} y={74} w={144} h={22} />
      <Book x={16} y={56} color={COLORS.jade} />
      <Cup x={48} y={44} drink="tea" scale={0.62} />
      <Phone x={80} y={44} scale={0.86} rotate={-8} />
      <Laptop x={102} y={46} scale={0.8} />
      <Circle cx={30} cy={22} r={6} fill={COLORS.gold} opacity={0.7} />
      <Circle cx={132} cy={18} r={4} fill={COLORS.sky} opacity={0.7} />
    </G>
  ),
  本: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Book x={42} y={70} color={COLORS.red} scale={2.2} />
      <Book x={46} y={46} color={COLORS.sky} scale={2} rotate={-3} />
      <Book x={44} y={20} color={COLORS.jade} scale={2.1} rotate={2} />
      <Tag x={120} y={90} label="1" />
      <Tag x={120} y={66} label="2" />
      <Tag x={120} y={42} label="3" />
    </G>
  ),
  里: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <OpenBox x={38} y={52} w={74} h={50}>
        <Ball x={76} y={70} r={12} />
      </OpenBox>
      <Arrow x1={76} y1={10} x2={76} y2={40} />
    </G>
  ),
  手机: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Phone x={58} y={10} scale={2.6} rotate={6} />
      <Hand x={60} y={96} rotate={-20} color="#E9B48C" />
      <Circle cx={124} cy={30} r={6} fill="none" stroke={COLORS.sky} strokeWidth={2.4} />
      <Circle cx={124} cy={30} r={12} fill="none" stroke={COLORS.sky} strokeWidth={2} opacity={0.6} />
    </G>
  ),
  下: () => (
    <G>
      <Room floorY={102} />
      <Table x={30} y={40} w={100} h={56} />
      <Book x={60} y={18} color={COLORS.locked} />
      <Ball x={80} y={90} r={11} />
      <Arrow x1={146} y1={60} x2={146} y2={92} />
    </G>
  ),
  电脑: () => (
    <G>
      <Room floorY={102} />
      <Table x={14} y={86} w={132} h={14} />
      <Laptop x={34} y={18} scale={1.65} />
    </G>
  ),
  外边: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Path d="M0 104 h160 v2 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#BFE6C8" />
      <House x={6} y={24} scale={0.96} />
      <Place x={90} y={40} size={66}>
        <LiArt />
      </Place>
      <Path d="M92 108 h60" stroke={COLORS.jade} strokeWidth={4} strokeLinecap="round" />
    </G>
  ),
  找: () => (
    <G>
      <Room floorY={104} />
      <Place x={4} y={22} size={86}>
        <RinaArt />
      </Place>
      <Magnifier x={112} y={58} r={20} />
      <SvgText x={136} y={32} fontSize={26} fontWeight="900" fill={COLORS.sky} textAnchor="middle" fontFamily={FONT.ui}>
        ?
      </SvgText>
    </G>
  ),
  电视: () => (
    <G>
      <Room floorY={104} />
      <Tv x={16} y={10} scale={2} screen="show" />
    </G>
  ),
  椅子: () => (
    <G>
      <Room floorY={104} />
      <Chair x={54} y={24} scale={1.2} />
    </G>
  ),

  这个: () => (
    <G>
      <Room floorY={104} />
      <Place x={-4} y={22} size={96}>
        <RinaArt />
      </Place>
      <Pointer x={78} y={66} />
      <Phone x={108} y={52} scale={1.1} />
      <Sparkle x={140} y={46} r={5} />
    </G>
  ),
  那个: () => (
    <G>
      <Room floorY={104} />
      <Place x={-6} y={26} size={86}>
        <RinaArt />
      </Place>
      <Pointer x={70} y={58} />
      <Path d="M96 62 h14" stroke={COLORS.muted} strokeWidth={3} strokeDasharray="2 5" strokeLinecap="round" />
      <Table x={116} y={72} w={38} h={24} />
      <Phone x={128} y={50} scale={0.6} />
    </G>
  ),
  哪个: () => (
    <G>
      <Room floorY={104} />
      <Phone x={26} y={50} scale={1.2} rotate={-6} />
      <Phone x={70} y={50} scale={1.2} />
      <Phone x={114} y={50} scale={1.2} rotate={6} />
      <Bubble x={58} y={8} w={44} label="?" color={COLORS.sky} />
    </G>
  ),
  开: () => (
    <G>
      <Room floorY={104} />
      <Tv x={14} y={20} scale={1.5} screen="show" />
      <Circle cx={136} cy={36} r={13} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M136 27 v9 M130.5 30.5 a8 8 0 1 0 11 0" stroke="#fff" strokeWidth={2.6} fill="none" strokeLinecap="round" />
      <Sparkle x={128} y={70} r={6} />
      <Sparkle x={146} y={84} r={4} color={COLORS.sky} />
    </G>
  ),

  猫: () => (
    <G>
      <Room floorY={104} />
      <Place x={30} y={8} size={100}>
        <CatArt />
      </Place>
    </G>
  ),
  狗: () => (
    <G>
      <Room floorY={104} />
      <Place x={30} y={8} size={100}>
        <DogArt />
      </Place>
    </G>
  ),
  只: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Place x={2} y={30} size={80}>
        <CatArt />
      </Place>
      <Place x={78} y={30} size={80}>
        <CatArt />
      </Place>
      <Tag x={42} y={20} label="1" />
      <Tag x={118} y={20} label="2" />
    </G>
  ),
  它: () => (
    <G>
      <Room floorY={104} />
      <Ellipse cx={80} cy={70} rx={44} ry={42} fill={COLORS.jadeSoft} />
      <Place x={34} y={22} size={92}>
        <CatArt />
      </Place>
      <Arrow x1={140} y1={20} x2={118} y2={40} />
    </G>
  ),
  它们: () => (
    <G>
      <Room floorY={104} />
      <Place x={4} y={26} size={80}>
        <CatArt />
      </Place>
      <Place x={76} y={26} size={80}>
        <DogArt />
      </Place>
      <Rect x={6} y={18} width={148} height={92} rx={30} fill="none" stroke={COLORS.jade} strokeWidth={3} strokeDasharray="6 5" />
    </G>
  ),

  书店: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Path d="M0 106 h160 v0 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#D9D3C7" />
      <Rect x={20} y={30} width={120} height={76} fill="#FFF3D6" stroke={INK} strokeWidth={2} />
      <Path d="M14 30 h132 l-6 16 h-120 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M34 30 l-3 16 M54 30 l-1 16 M74 30 v16 M94 30 v16 M114 30 l1 16 M134 30 l3 16" stroke="#fff" strokeWidth={3} />
      <Rect x={50} y={10} width={60} height={20} rx={4} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Book x={67} y={12} color={COLORS.sky} scale={0.8} />
      <Rect x={30} y={56} width={64} height={40} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.8} />
      <Rect x={34} y={78} width={8} height={18} fill={COLORS.red} />
      <Rect x={43} y={74} width={8} height={22} fill={COLORS.jade} />
      <Rect x={52} y={80} width={8} height={16} fill={COLORS.gold} />
      <Rect x={61} y={76} width={8} height={20} fill={COLORS.sky} />
      <Rect x={104} y={60} width={26} height={46} fill={WOOD} stroke={INK} strokeWidth={1.8} />
      <Circle cx={124} cy={84} r={2} fill={COLORS.gold} />
    </G>
  ),
  读书: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Place x={30} y={4} size={100}>
        <RinaArt />
      </Place>
      <Path d="M40 84 q20 -10 40 0 v32 q-20 -10 -40 0 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M80 84 q20 -10 40 0 v32 q-20 -10 -40 0 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M48 92 h24 M48 99 h24 M88 92 h24 M88 99 h18" stroke={COLORS.muted} strokeWidth={2} strokeLinecap="round" />
      <Sparkle x={134} y={24} r={6} />
    </G>
  ),
};
