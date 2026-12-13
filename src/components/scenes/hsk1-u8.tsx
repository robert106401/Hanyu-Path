import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK1_U8_WORDS } from '../../content/vocab/hsk1-u8';
import { COLORS, FONT } from '../../theme';
import { FamilyArt, FamilyMember, LiArt, RinaArt } from '../characters';
import { Apple, Bowl, Clock, Cup, Hand, House, INK, Place, School, Sparkle } from '../sceneKit';

/** DayPhase names the part of the day a backdrop shows. */
const DayPhase = { Dawn: 'dawn', Noon: 'noon', Night: 'night' } as const;
type DayPhase = (typeof DayPhase)[keyof typeof DayPhase];

const SKY: Record<DayPhase, string> = { dawn: '#FFE8C7', noon: COLORS.skySoft, night: '#2E3466' };

/** Sky fills the scene with the colour of one part of the day and its sun or moon. */
function Sky(props: { phase: DayPhase; ground?: boolean; sun?: boolean }) {
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={SKY[props.phase]} />
      {props.phase === DayPhase.Dawn && props.sun !== false && (
        <G>
          <Circle cx={34} cy={84} r={20} fill={COLORS.flame} stroke={INK} strokeWidth={2} />
          <Path d="M34 52 v-10 M10 62 l-7 -6 M58 62 l7 -6" stroke={COLORS.flame} strokeWidth={3} strokeLinecap="round" />
        </G>
      )}
      {props.phase === DayPhase.Noon && (
        <G>
          <Circle cx={80} cy={28} r={16} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <Path
              key={a}
              d="M80 6 v-4"
              stroke={COLORS.goldEdge}
              strokeWidth={3}
              strokeLinecap="round"
              transform={`rotate(${a} 80 28) translate(0 -1)`}
            />
          ))}
        </G>
      )}
      {props.phase === DayPhase.Night && (
        <G>
          <Path d="M132 14 a16 16 0 1 0 12 26 a13 13 0 1 1 -12 -26 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
          <Sparkle x={24} y={18} r={4} color="#fff" />
          <Sparkle x={62} y={12} r={3} color="#fff" />
          <Sparkle x={100} y={26} r={3.5} color="#fff" />
        </G>
      )}
      {props.ground !== false && (
        <Path
          d="M0 96 h160 v10 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z"
          fill={props.phase === DayPhase.Night ? '#4C6A4A' : '#9BCB8B'}
        />
      )}
    </G>
  );
}

/** Bed draws a bed seen from the side, with a pillow at the left end. */
function Bed(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={10} height={44} rx={3} fill="#8B5A2B" stroke={INK} strokeWidth={2} />
      <Rect x={6} y={22} width={112} height={16} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={110} y={14} width={10} height={30} rx={3} fill="#8B5A2B" stroke={INK} strokeWidth={2} />
      <Rect x={12} y={12} width={26} height={12} rx={6} fill="#fff" stroke={INK} strokeWidth={1.8} />
    </G>
  );
}

/** Blanket covers the bed so only the sleeper's head shows. */
function Blanket(props: { x: number; y: number }) {
  return (
    <Path
      d={`M${props.x} ${props.y + 18} q4 -18 24 -18 h52 q6 0 6 6 v12 Z`}
      fill={COLORS.sky}
      stroke={INK}
      strokeWidth={2}
      strokeLinejoin="round"
    />
  );
}

/** Zzz draws the three sleepy letters that rise from a sleeper. */
function Zzz(props: { x: number; y: number; color?: string }) {
  return (
    <G>
      {[0, 1, 2].map((i) => (
        <SvgText
          key={i}
          x={props.x + i * 10}
          y={props.y - i * 10}
          fontSize={12 + i * 3}
          fontWeight="900"
          fill={props.color ?? COLORS.sky}
          fontFamily={FONT.ui}
        >
          z
        </SvgText>
      ))}
    </G>
  );
}

/** Arrow draws a thick motion arrow from one point to another. */
function Arrow(props: { from: [number, number]; to: [number, number]; color?: string }) {
  const [x1, y1] = props.from;
  const [x2, y2] = props.to;
  const a = Math.atan2(y2 - y1, x2 - x1);
  const head = (turn: number) => `${x2 - Math.cos(a + turn) * 9} ${y2 - Math.sin(a + turn) * 9}`;
  return (
    <Path
      d={`M${x1} ${y1} L${x2} ${y2} M${head(0.6)} L${x2} ${y2} L${head(-0.6)}`}
      stroke={props.color ?? COLORS.red}
      strokeWidth={5}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

/** Hospital draws Mum's workplace: a white building with a red cross. */
function Hospital(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={0} y={10} width={64} height={62} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={22} y={0} width={20} height={20} rx={3} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M32 4 v12 M26 10 h12" stroke={COLORS.red} strokeWidth={4} strokeLinecap="round" />
      <Rect x={8} y={28} width={12} height={12} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.6} />
      <Rect x={44} y={28} width={12} height={12} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.6} />
      <Rect x={24} y={48} width={16} height={24} rx={2} fill={COLORS.sky} stroke={INK} strokeWidth={1.8} />
    </G>
  );
}

/** Backpack draws a small school bag worn by a child. */
function Backpack(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={18} height={22} rx={5} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Rect x={3} y={11} width={12} height={7} rx={2} fill={COLORS.redSoft} stroke={INK} strokeWidth={1.2} />
    </G>
  );
}

/** Battery draws a battery gauge; low shows one red bar for tiredness. */
function Battery(props: { x: number; y: number; bars: number }) {
  const color = props.bars <= 1 ? COLORS.bad : COLORS.jade;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={44} height={22} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={44} y={6} width={5} height={10} rx={1.5} fill={INK} />
      {Array.from({ length: props.bars }, (_, i) => (
        <Rect key={i} x={4 + i * 10} y={4} width={7} height={14} rx={1.5} fill={color} />
      ))}
    </G>
  );
}

/** Hourglass draws a sand timer, used for words about time passing. */
function Hourglass(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={-4} y={0} width={48} height={7} rx={3} fill="#8B5A2B" stroke={INK} strokeWidth={1.8} />
      <Rect x={-4} y={73} width={48} height={7} rx={3} fill="#8B5A2B" stroke={INK} strokeWidth={1.8} />
      <Path
        d="M2 7 h36 q0 22 -14 33 q14 11 14 33 h-36 q0 -22 14 -33 q-14 -11 -14 -33 Z"
        fill="#E6F4FF"
        stroke={INK}
        strokeWidth={2}
      />
      <Path d="M9 16 h22 q-3 12 -11 19 q-8 -7 -11 -19 Z" fill={COLORS.gold} />
      <Path d="M20 42 v18" stroke={COLORS.goldEdge} strokeWidth={2} strokeDasharray="2 3" />
      <Path d="M6 72 q14 -14 28 0 Z" fill={COLORS.gold} />
    </G>
  );
}

/** Plate draws a breakfast plate with a fried egg and toast. */
function Breakfast(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M0 18 a40 12 0 0 0 80 0 a40 12 0 0 0 -80 0 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M10 14 q4 -12 16 -8 q12 -6 16 6 q2 10 -14 10 q-20 2 -18 -8 Z" fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Circle cx={26} cy={12} r={6} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
      <Rect x={46} y={2} width={24} height={20} rx={6} fill="#E3A65B" stroke={INK} strokeWidth={1.6} />
      <Rect x={50} y={6} width={16} height={13} rx={4} fill="#F6D29A" />
    </G>
  );
}

/** Window frames a small sky so indoor scenes show the time of day. */
function Window(props: { x: number; y: number; phase: DayPhase }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={40} height={34} rx={3} fill={SKY[props.phase]} stroke={INK} strokeWidth={2} />
      {props.phase === DayPhase.Night ? (
        <Path d="M26 6 a9 9 0 1 0 7 15 a7 7 0 1 1 -7 -15 Z" fill={COLORS.gold} />
      ) : (
        <Circle cx={12} cy={24} r={7} fill={props.phase === DayPhase.Dawn ? COLORS.flame : COLORS.gold} />
      )}
      <Path d="M20 0 v34 M0 17 h40" stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** Room fills an indoor scene with a wall and floor. */
function Room(props: { wall?: string }) {
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.wall ?? COLORS.goldSoft} />
      <Path d="M0 98 h160 v8 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#E7C9A0" />
    </G>
  );
}

/** HSK1_U8_SCENES draws every word taught in HSK 1 unit 8 (daily routine). */
export const HSK1_U8_SCENES: Record<keyof typeof HSK1_U8_WORDS, () => ReactNode> = {
  早上: () => (
    <G>
      <Sky phase={DayPhase.Dawn} />
      <House x={84} y={30} scale={0.8} />
      <Clock hour={7} minute={0} part="hour" cx={126} cy={24} r={16} />
    </G>
  ),
  起床: () => (
    <G>
      <Room />
      <Window x={110} y={10} phase={DayPhase.Dawn} />
      <Bed x={14} y={56} />
      <Place x={16} y={20} size={58}>
        <RinaArt />
      </Place>
      <Path d="M48 76 q30 -10 60 0 v4 h-60 Z" fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Sparkle x={86} y={36} />
    </G>
  ),
  起: () => (
    <G>
      <Room />
      <Clock hour={7} minute={0} part="hour" cx={46} cy={56} r={30} />
      <Path d="M14 22 q-6 8 -2 16 M78 22 q6 8 2 16" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Place x={86} y={36} size={64}>
        <RinaArt />
      </Place>
      <Arrow from={[146, 70]} to={[146, 28]} color={COLORS.jade} />
    </G>
  ),
  起来: () => (
    <G>
      <Room wall={COLORS.redSoft} />
      <Place x={-2} y={26} size={76}>
        <FamilyArt member={FamilyMember.Mum} />
      </Place>
      <Place x={84} y={40} size={60}>
        <RinaArt />
      </Place>
      <Arrow from={[150, 92]} to={[150, 44]} color={COLORS.jade} />
      <Path d="M72 34 q8 -6 14 0 M70 26 q10 -10 22 0" stroke={COLORS.red} strokeWidth={2.6} fill="none" strokeLinecap="round" />
    </G>
  ),
  早: () => (
    <G>
      <Sky phase={DayPhase.Dawn} />
      <Place x={64} y={24} size={90}>
        <RinaArt />
      </Place>
      <Hand x={146} y={64} rotate={12} color="#E9B48C" />
    </G>
  ),
  早饭: () => (
    <G>
      <Room />
      <Window x={110} y={8} phase={DayPhase.Dawn} />
      <Breakfast x={14} y={66} />
      <Cup x={102} y={58} drink="water" scale={0.8} />
      <Path d="M0 98 h160" stroke={INK} strokeWidth={2} />
    </G>
  ),

  上学: () => (
    <G>
      <Sky phase={DayPhase.Dawn} sun={false} />
      <Circle cx={22} cy={22} r={11} fill={COLORS.flame} stroke={INK} strokeWidth={1.8} />
      <G transform="translate(92 32) scale(0.72)">
        <School x={0} y={0} />
      </G>
      <Backpack x={46} y={66} />
      <Place x={6} y={36} size={64}>
        <FamilyArt member={FamilyMember.Brother} />
      </Place>
      <Arrow from={[68, 100]} to={[90, 100]} />
    </G>
  ),
  放学: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#FFE3C2" />
      <Circle cx={140} cy={20} r={11} fill={COLORS.flame} stroke={INK} strokeWidth={1.8} />
      <Path d="M0 96 h160 v10 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#9BCB8B" />
      <G transform="translate(4 36) scale(0.62)">
        <School x={0} y={0} />
      </G>
      <House x={112} y={52} scale={0.56} />
      <Backpack x={88} y={72} />
      <Place x={56} y={42} size={54}>
        <FamilyArt member={FamilyMember.Brother} />
      </Place>
      <Arrow from={[84, 108]} to={[108, 108]} />
    </G>
  ),
  上班: () => (
    <G>
      <Sky phase={DayPhase.Dawn} />
      <Hospital x={92} y={24} />
      <Place x={0} y={30} size={70}>
        <FamilyArt member={FamilyMember.Mum} />
      </Place>
      <Arrow from={[62, 88]} to={[86, 88]} />
    </G>
  ),
  下班: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#FFE3C2" />
      <Path d="M0 96 h160 v10 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#9BCB8B" />
      <Hospital x={4} y={34} scale={0.8} />
      <House x={110} y={50} scale={0.6} />
      <Place x={56} y={40} size={56}>
        <FamilyArt member={FamilyMember.Mum} />
      </Place>
      <Circle cx={140} cy={20} r={11} fill={COLORS.flame} stroke={INK} strokeWidth={1.8} />
      <Arrow from={[82, 108]} to={[108, 108]} />
    </G>
  ),
  时候: () => (
    <G>
      <Circle cx={80} cy={60} r={54} fill={COLORS.skySoft} />
      <Clock hour={10} minute={10} part="none" cx={66} cy={64} r={36} />
      <Circle cx={120} cy={30} r={18} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <SvgText x={120} y={38} fontSize={22} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.ui}>
        ?
      </SvgText>
    </G>
  ),
  差: () => (
    <G>
      <Circle cx={80} cy={60} r={56} fill={COLORS.goldSoft} />
      <Path d="M80 60 L57 20.2 A46 46 0 0 1 80 14 Z" fill={COLORS.redSoft} stroke={COLORS.red} strokeWidth={2} />
      <Clock hour={7} minute={55} part="minute" />
      <Path d="M80 60 L57 20.2 A46 46 0 0 1 80 14 Z" fill={COLORS.red} opacity={0.25} />
      <SvgText x={136} y={24} fontSize={14} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        −5
      </SvgText>
    </G>
  ),

  中午: () => (
    <G>
      <Sky phase={DayPhase.Noon} />
      <House x={48} y={46} scale={0.7} />
      <Path d="M44 104 h72" stroke="#6E9A5F" strokeWidth={6} strokeLinecap="round" />
      <Clock hour={12} minute={0} part="hour" cx={134} cy={70} r={16} />
    </G>
  ),
  午饭: () => (
    <G>
      <Sky phase={DayPhase.Noon} ground={false} />
      <Path d="M0 82 h160 v24 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#E7C9A0" />
      <Path d="M0 82 h160" stroke={INK} strokeWidth={2} />
      <Bowl x={22} y={44} rice chopsticks />
      <Cup x={106} y={46} drink="tea" scale={0.8} />
    </G>
  ),
  小时: () => (
    <G>
      <Circle cx={80} cy={60} r={56} fill={COLORS.skySoft} />
      <Clock hour={3} minute={0} part="minute" r={40} />
      <Path d="M80 12 A48 48 0 1 1 72 12.6" stroke={COLORS.sky} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Path d="M64 6 l8 6.6 l-9 5" stroke={COLORS.sky} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Rect x={112} y={92} width={42} height={22} rx={11} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      <SvgText x={133} y={108} fontSize={13} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.ui}>
        60′
      </SvgText>
    </G>
  ),
  时间: () => (
    <G>
      <Circle cx={80} cy={60} r={54} fill={COLORS.goldSoft} />
      <Hourglass x={60} y={20} />
      <Sparkle x={36} y={30} />
      <Sparkle x={124} y={92} r={5} color={COLORS.sky} />
    </G>
  ),
  休息: () => (
    <G>
      <Room wall={COLORS.jadeSoft} />
      <Path d="M12 76 h96 v22 h-96 Z" fill="#E0796B" stroke={INK} strokeWidth={2} />
      <Rect x={6} y={60} width={16} height={38} rx={6} fill="#E0796B" stroke={INK} strokeWidth={2} />
      <Rect x={98} y={60} width={16} height={38} rx={6} fill="#E0796B" stroke={INK} strokeWidth={2} />
      <Place x={26} y={22} size={68}>
        <RinaArt />
      </Place>
      <Cup x={124} y={64} drink="tea" scale={0.7} />
    </G>
  ),
  一会儿: () => (
    <G>
      <Circle cx={80} cy={60} r={54} fill={COLORS.jadeSoft} />
      <Circle cx={80} cy={64} r={38} fill="#fff" stroke={INK} strokeWidth={3} />
      <Rect x={72} y={14} width={16} height={10} rx={3} fill={INK} />
      <Path d="M80 64 L80 30 A34 34 0 0 1 97 34.6 Z" fill={COLORS.jade} />
      <Path d="M80 64 L97 34.6" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Circle cx={80} cy={64} r={4} fill={INK} />
    </G>
  ),

  忙: () => (
    <G>
      <Circle cx={80} cy={60} r={54} fill={COLORS.redSoft} />
      <Place x={30} y={26} size={92}>
        <FamilyArt member={FamilyMember.Mum} />
      </Place>
      <Clock hour={9} minute={0} part="none" cx={26} cy={30} r={14} />
      <Rect x={118} y={14} width={26} height={32} rx={3} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Path d="M123 23 h16 M123 30 h16 M123 37 h10" stroke={COLORS.muted} strokeWidth={2} strokeLinecap="round" />
      <Path d="M14 70 l-8 -4 M14 80 h-10 M128 70 l8 -4 M128 80 h10" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <Path d="M112 50 q4 6 0 10 q-4 -4 0 -10 Z" fill={COLORS.sky} />
    </G>
  ),
  累: () => (
    <G>
      <Circle cx={80} cy={60} r={54} fill={COLORS.skySoft} />
      <Place x={22} y={22} size={92}>
        <RinaArt />
      </Place>
      <Battery x={104} y={20} bars={1} />
      <Path d="M100 54 q5 8 0 12 q-5 -4 0 -12 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1} />
    </G>
  ),
  太: () => (
    <G>
      <Circle cx={80} cy={60} r={54} fill={COLORS.goldSoft} />
      <Cup x={56} y={40} drink="tea" scale={1.1} />
      <Path d="M58 46 q-8 10 -4 26 M100 46 q8 12 2 28" stroke="#B5832C" strokeWidth={5} fill="none" strokeLinecap="round" />
      <Path d="M40 104 q20 -8 40 0 q20 8 40 0" stroke="#B5832C" strokeWidth={5} fill="none" strokeLinecap="round" />
      <SvgText x={130} y={36} fontSize={26} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        !!
      </SvgText>
    </G>
  ),
  了: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Circle cx={40} cy={60} r={24} fill="#fff" stroke={COLORS.muted} strokeWidth={3} strokeDasharray="5 5" />
      <Arrow from={[70, 60]} to={[94, 60]} color={COLORS.jade} />
      <Circle cx={124} cy={60} r={24} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M112 60 l8 8 l16 -16" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  睡: () => (
    <G>
      <Room wall={COLORS.skySoft} />
      <Rect x={14} y={78} width={110} height={10} rx={3} fill="#8B5A2B" stroke={INK} strokeWidth={2} />
      <Path d="M24 88 v14 M114 88 v14" stroke={INK} strokeWidth={3} />
      <G transform="rotate(-70 64 60)">
        <Place x={30} y={18} size={64}>
          <RinaArt />
        </Place>
      </G>
      <Zzz x={104} y={50} />
    </G>
  ),

  晚上: () => (
    <G>
      <Sky phase={DayPhase.Night} />
      <House x={44} y={34} scale={0.9} />
      <Rect x={92} y={75} width={13} height={13} fill={COLORS.gold} />
    </G>
  ),
  晚饭: () => (
    <G>
      <Room />
      <Window x={110} y={8} phase={DayPhase.Night} />
      <Path d="M0 82 h160" stroke={INK} strokeWidth={2} />
      <Bowl x={10} y={40} rice />
      <Bowl x={80} y={44} fill={COLORS.jade} />
    </G>
  ),
  晚: () => (
    <G>
      <Sky phase={DayPhase.Night} ground={false} />
      <Place x={4} y={30} size={90}>
        <LiArt />
      </Place>
      <Clock hour={12} minute={0} part="hour" cx={118} cy={78} r={28} />
      <Zzz x={70} y={34} color="#fff" />
    </G>
  ),
  洗: () => (
    <G>
      <Circle cx={80} cy={60} r={54} fill={COLORS.skySoft} />
      <Path
        d="M54 14 h44 v12 h-12 v10 h-12 v-10 h-20 Z"
        fill={COLORS.muted}
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Path
        d="M78 42 q-3 8 0 12 M84 44 q3 8 0 12 M80 60 v6"
        stroke={COLORS.sky}
        strokeWidth={3}
        strokeLinecap="round"
        fill="none"
      />
      <Apple x={80} y={84} r={18} />
      <Circle cx={56} cy={80} r={6} fill="#fff" stroke={COLORS.sky} strokeWidth={1.6} />
      <Circle cx={106} cy={74} r={5} fill="#fff" stroke={COLORS.sky} strokeWidth={1.6} />
      <Circle cx={100} cy={96} r={4} fill="#fff" stroke={COLORS.sky} strokeWidth={1.6} />
    </G>
  ),
  洗手间: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Rect x={50} y={14} width={60} height={100} rx={4} fill="#fff" stroke={INK} strokeWidth={2.4} />
      <Circle cx={100} cy={66} r={3.5} fill={INK} />
      <Rect x={58} y={24} width={44} height={30} rx={5} fill={COLORS.sky} stroke={INK} strokeWidth={1.8} />
      <Circle cx={70} cy={31} r={3} fill="#fff" />
      <Path d="M66 36 h8 v12 h-8 Z" fill="#fff" />
      <Path d="M80 26 v26" stroke="#fff" strokeWidth={1.6} />
      <Circle cx={90} cy={31} r={3} fill="#fff" />
      <Path d="M90 35 l6 13 h-12 Z" fill="#fff" />
      <SvgText x={80} y={92} fontSize={18} fontWeight="900" fill={COLORS.sky} textAnchor="middle" fontFamily={FONT.ui}>
        WC
      </SvgText>
    </G>
  ),
  睡觉: () => (
    <G>
      <Room wall="#3B4278" />
      <Window x={110} y={10} phase={DayPhase.Night} />
      <Bed x={14} y={56} />
      <Place x={14} y={36} size={44}>
        <RinaArt />
      </Place>
      <Blanket x={40} y={60} />
      <Zzz x={62} y={46} color="#fff" />
    </G>
  ),
};
