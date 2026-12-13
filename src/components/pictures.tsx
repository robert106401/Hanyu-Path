import type { ReactNode } from 'react';
import Svg, { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { WordId } from '../content/words';
import { COLORS, FONT } from '../theme';
import { FamilyArt, FamilyMember, LiArt, RinaArt, WangArt } from './characters';

const INK = COLORS.ink;

/** Place puts a 100×100 drawing at x,y scaled to size inside a scene. */
function Place(props: { x: number; y: number; size: number; children: ReactNode; flip?: boolean }) {
  const s = props.size / 100;
  const flip = props.flip ? ` translate(${props.size} 0) scale(-1 1)` : '';
  return <G transform={`translate(${props.x} ${props.y})${flip} scale(${s})`}>{props.children}</G>;
}

/** Hand draws a simple open hand, raised to wave. */
function Hand(props: { x: number; y: number; rotate?: number; color?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Path
        d="M-7 10 V-6 a2.5 2.5 0 0 1 5 0 V-10 a2.5 2.5 0 0 1 5 0 V-7 a2.5 2.5 0 0 1 5 0 V-3 a2.5 2.5 0 0 1 5 0 V6 Q8 16 -1 16 Q-7 16 -10 8 L-13 1 a2.5 2.5 0 0 1 4.5 -2 Z"
        fill={props.color ?? '#F1C9A5'}
        stroke={INK}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
    </G>
  );
}

function Sparkle(props: { x: number; y: number; r?: number; color?: string }) {
  const r = props.r ?? 6;
  return (
    <Path
      d={`M${props.x} ${props.y - r} Q${props.x} ${props.y} ${props.x + r} ${props.y} Q${props.x} ${props.y} ${props.x} ${props.y + r} Q${props.x} ${props.y} ${props.x - r} ${props.y} Q${props.x} ${props.y} ${props.x} ${props.y - r} Z`}
      fill={props.color ?? COLORS.gold}
    />
  );
}

function Bubble(props: { x: number; y: number; w: number; label: string; color?: string; hanzi?: boolean }) {
  return (
    <G>
      <Rect
        x={props.x}
        y={props.y}
        width={props.w}
        height={28}
        rx={14}
        fill={props.color ?? '#fff'}
        stroke={INK}
        strokeWidth={1.6}
      />
      <Path
        d={`M${props.x + 12} ${props.y + 27} l-4 9 l11 -9`}
        fill={props.color ?? '#fff'}
        stroke={INK}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <SvgText
        x={props.x + props.w / 2}
        y={props.y + 19}
        fontSize={15}
        fontWeight="800"
        textAnchor="middle"
        fill={props.color ? '#fff' : INK}
        fontFamily={props.hanzi ? FONT.hanzi : FONT.ui}
      >
        {props.label}
      </SvgText>
    </G>
  );
}

/** NumberScene shows a numeral with that many dots, laid out like the pips on a die or a ten-frame. */
function NumberScene(props: { n: number }) {
  const cols = props.n <= 5 ? props.n : 5;
  const dots = Array.from({ length: props.n }, (_, i) => ({ col: i % 5, row: Math.floor(i / 5) }));
  const startX = 80 - ((cols - 1) * 22) / 2;
  const startY = props.n > 5 ? 80 : 92;
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <SvgText x={80} y={60} fontSize={58} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        {props.n}
      </SvgText>
      {dots.map((d, i) => (
        <Circle
          key={i}
          cx={startX + d.col * 22}
          cy={startY + d.row * 20}
          r={8}
          fill={i % 2 ? COLORS.sky : COLORS.jade}
          stroke={INK}
          strokeWidth={1.4}
        />
      ))}
    </G>
  );
}

/** Cake draws a birthday cake with one candle, used for age words. */
function Cake(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={22} width={64} height={34} rx={6} fill="#F7C6D0" stroke={INK} strokeWidth={2} />
      <Path d="M0 34 q8 10 16 0 t16 0 t16 0 t16 0" stroke="#fff" strokeWidth={4} fill="none" />
      <Rect x={29} y={4} width={6} height={18} fill={COLORS.sky} stroke={INK} strokeWidth={1.4} />
      <Path d="M32 -8 q6 7 0 12 q-6 -5 0 -12" fill={COLORS.flame} />
    </G>
  );
}

/** CalendarPage draws a tear-off calendar sheet; the header strip holds the month and the body the day. */
function CalendarPage(props: { month: string; day: string; highlight: 'month' | 'day' | 'none' }) {
  return (
    <G>
      <Rect x={34} y={16} width={92} height={94} rx={10} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M34 26 a10 10 0 0 1 10 -10 h72 a10 10 0 0 1 10 10 v20 h-92 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Rect x={52} y={8} width={6} height={18} rx={3} fill={INK} />
      <Rect x={102} y={8} width={6} height={18} rx={3} fill={INK} />
      <SvgText x={80} y={41} fontSize={17} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.ui}>
        {props.month}
      </SvgText>
      <SvgText x={80} y={92} fontSize={40} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        {props.day}
      </SvgText>
      {props.highlight === 'month' && (
        <Rect x={46} y={24} width={68} height={24} rx={12} fill="none" stroke={COLORS.gold} strokeWidth={4} />
      )}
      {props.highlight === 'day' && <Circle cx={80} cy={78} r={28} fill="none" stroke={COLORS.gold} strokeWidth={4} />}
    </G>
  );
}

/** DayStrip draws a row of day boxes with one lit up, for words that pick a day out of a sequence. */
function DayStrip(props: { count: number; active: number | null; labels?: readonly string[]; tint?: string }) {
  const w = props.count > 3 ? 18 : 40;
  const gap = props.count > 3 ? 3 : 8;
  const startX = 80 - (props.count * w + (props.count - 1) * gap) / 2;
  const tint = props.tint ?? COLORS.red;
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      {Array.from({ length: props.count }, (_, i) => {
        const on = i === props.active;
        const x = startX + i * (w + gap);
        return (
          <G key={i}>
            <Rect
              x={x}
              y={on ? 34 : 42}
              width={w}
              height={on ? 56 : 44}
              rx={6}
              fill={on ? tint : '#fff'}
              stroke={INK}
              strokeWidth={1.8}
            />
            {props.labels && (
              <SvgText
                x={x + w / 2}
                y={72}
                fontSize={props.count > 3 ? 13 : 20}
                fontWeight="900"
                fill={on ? '#fff' : COLORS.muted}
                textAnchor="middle"
                fontFamily={FONT.ui}
              >
                {props.labels[i]}
              </SvgText>
            )}
          </G>
        );
      })}
      {props.active !== null && (
        <Path
          d={`M${startX + props.active * (w + gap) + w / 2 - 7} 14 l7 10 l7 -10 Z`}
          fill={tint}
          stroke={INK}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
      )}
    </G>
  );
}

/** ClockPart names the piece of a clock face a scene draws attention to. */
type ClockPart = 'hour' | 'minute' | 'half' | 'none';

/** Clock draws an analogue clock at the given time, colouring the part the word is about. */
function Clock(props: { hour: number; minute: number; part: ClockPart; cx?: number; cy?: number; r?: number }) {
  const cx = props.cx ?? 80;
  const cy = props.cy ?? 60;
  const r = props.r ?? 46;
  const point = (turn: number, length: number) => {
    const a = turn * 2 * Math.PI - Math.PI / 2;
    return `${cx + Math.cos(a) * length} ${cy + Math.sin(a) * length}`;
  };
  const hourTurn = ((props.hour % 12) + props.minute / 60) / 12;
  return (
    <G>
      <Circle cx={cx} cy={cy} r={r} fill="#fff" stroke={INK} strokeWidth={3} />
      {props.part === 'half' && (
        <Path d={`M${cx} ${cy - r + 3} A${r - 3} ${r - 3} 0 0 1 ${cx} ${cy + r - 3} Z`} fill={COLORS.goldSoft} />
      )}
      {Array.from({ length: 12 }, (_, i) => (
        <Path
          key={i}
          d={`M${point(i / 12, r - 4)} L${point(i / 12, r - (i % 3 === 0 ? 12 : 8))}`}
          stroke={props.part === 'minute' ? COLORS.sky : INK}
          strokeWidth={i % 3 === 0 ? 3 : 1.6}
          strokeLinecap="round"
        />
      ))}
      <Path
        d={`M${cx} ${cy} L${point(props.minute / 60, r - 14)}`}
        stroke={props.part === 'minute' || props.part === 'half' ? COLORS.sky : INK}
        strokeWidth={4}
        strokeLinecap="round"
      />
      <Path
        d={`M${cx} ${cy} L${point(hourTurn, r - 24)}`}
        stroke={props.part === 'hour' ? COLORS.red : INK}
        strokeWidth={6}
        strokeLinecap="round"
      />
      <Circle cx={cx} cy={cy} r={4.5} fill={INK} />
    </G>
  );
}

/** SkyScene draws the sun over a horizon, low on the left for morning or on the right for afternoon. */
function SkyScene(props: { afternoon: boolean }) {
  const sunX = props.afternoon ? 112 : 48;
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.afternoon ? '#FFE3C2' : COLORS.skySoft} />
      <Path d="M22 84 A58 58 0 0 1 138 84" stroke="#fff" strokeWidth={3} fill="none" strokeDasharray="5 6" />
      <Circle cx={sunX} cy={46} r={17} fill={props.afternoon ? COLORS.flame : COLORS.gold} stroke={INK} strokeWidth={2} />
      <Path
        d={props.afternoon ? 'M124 70 l10 12 M134 82 l-11 -1 M134 82 l0 -11' : 'M26 78 l10 -12 M36 66 l-11 1 M36 66 l0 11'}
        stroke={INK}
        strokeWidth={2.6}
        fill="none"
        strokeLinecap="round"
      />
      <Path d="M0 88 h160 v18 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#9BCB8B" />
      <Path d="M0 88 h160" stroke={INK} strokeWidth={2} />
    </G>
  );
}

/** School draws a small school building with a flag and a clock. */
function School(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={30} width={84} height={52} fill="#FFF3D6" stroke={INK} strokeWidth={2} />
      <Path d="M-6 32 L42 4 L90 32 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Circle cx={42} cy={24} r={7} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Path d="M42 20 v4 h3" stroke={INK} strokeWidth={1.4} fill="none" strokeLinecap="round" />
      <Rect x={34} y={54} width={16} height={28} rx={2} fill={COLORS.sky} stroke={INK} strokeWidth={1.8} />
      <Rect x={10} y={42} width={14} height={14} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Rect x={60} y={42} width={14} height={14} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Path d="M42 4 v-16" stroke={INK} strokeWidth={2} />
      <Path d="M42 -12 h14 v9 h-14 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
    </G>
  );
}

/** House draws a small home with a door and window; heart marks it as someone's own home. */
function House(props: { x: number; y: number; scale?: number; heart?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={6} y={34} width={68} height={50} fill="#FFF3D6" stroke={INK} strokeWidth={2} />
      <Path d="M-2 38 L40 4 L82 38 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={30} y={56} width={18} height={28} rx={2} fill="#8B5A2B" stroke={INK} strokeWidth={1.8} />
      <Rect x={54} y={46} width={14} height={14} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.6} />
      {props.heart && (
        <Path
          d="M40 30 c-6 -8 -16 -2 -10 6 l10 9 l10 -9 c6 -8 -4 -14 -10 -6 Z"
          fill={COLORS.gold}
          stroke={INK}
          strokeWidth={1.4}
        />
      )}
    </G>
  );
}

/** MapPin draws a location pin, filled with a dot or a question mark. */
function MapPin(props: { x: number; y: number; question?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path
        d="M0 0 c-16 0 -24 12 -20 24 c4 10 20 28 20 28 c0 0 16 -18 20 -28 c4 -12 -4 -24 -20 -24 Z"
        fill={COLORS.red}
        stroke={INK}
        strokeWidth={2}
      />
      {props.question ? (
        <SvgText x={0} y={26} fontSize={24} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.ui}>
          ?
        </SvgText>
      ) : (
        <Circle cx={0} cy={18} r={7} fill="#fff" />
      )}
    </G>
  );
}

/** MapBackdrop draws a simple folded map. */
function MapBackdrop() {
  return (
    <G>
      <Path
        d="M14 24 L56 12 L104 24 L146 12 V100 L104 112 L56 100 L14 112 Z"
        fill="#E8F4E0"
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Path d="M56 12 V100 M104 24 V112" stroke={INK} strokeWidth={1.4} opacity={0.4} />
      <Path
        d="M20 80 q30 -20 60 -6 t60 -10"
        stroke={COLORS.sky}
        strokeWidth={6}
        fill="none"
        opacity={0.6}
        strokeLinecap="round"
      />
    </G>
  );
}

/** Pointer draws a pointing hand; near points at an object close by, far at one in the distance. */
function Pointer(props: { x: number; y: number; flip?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y})${props.flip ? ' scale(-1 1)' : ''}`}>
      <Path
        d="M0 0 h22 a4 4 0 0 1 0 8 h-8 v6 a4 4 0 0 1 -4 4 h-10 Z"
        fill="#E9B48C"
        stroke={INK}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
    </G>
  );
}

/** SizePair draws a big and a small shape side by side, highlighting one, for 大 and 小. */
function SizePair(props: { highlight: 'big' | 'small' }) {
  const on = (which: 'big' | 'small') => (props.highlight === which ? COLORS.red : COLORS.locked);
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Circle cx={60} cy={66} r={40} fill={on('big')} stroke={INK} strokeWidth={2.4} />
      <Circle cx={128} cy={90} r={14} fill={on('small')} stroke={INK} strokeWidth={2.4} />
      <Path d="M0 106 h160" stroke={INK} strokeWidth={2} />
    </G>
  );
}

/** Bowl draws a rice bowl, optionally heaped with rice and with chopsticks. */
function Bowl(props: { x: number; y: number; rice?: boolean; chopsticks?: boolean; fill?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      {props.rice && <Path d="M4 20 q8 -22 28 -20 q20 -2 28 20 Z" fill="#fff" stroke={INK} strokeWidth={1.8} />}
      {props.fill && <Path d="M4 20 q28 -16 56 0 Z" fill={props.fill} stroke={INK} strokeWidth={1.8} />}
      <Path d="M0 20 h64 q-4 30 -32 30 q-28 0 -32 -30 Z" fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Path d="M6 30 h52" stroke="#fff" strokeWidth={3} opacity={0.6} />
      {props.chopsticks && <Path d="M40 -14 L70 18 M48 -18 L74 14" stroke="#8B5A2B" strokeWidth={4} strokeLinecap="round" />}
    </G>
  );
}

/** Cup draws a cup or glass; tea gets a handle and steam, water a clear glass. */
function Cup(props: { x: number; y: number; drink: 'tea' | 'water'; scale?: number }) {
  const tea = props.drink === 'tea';
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      {tea ? (
        <G>
          <Path
            d="M8 -6 q-6 -8 0 -16 M20 -6 q-6 -8 0 -16"
            stroke={COLORS.muted}
            strokeWidth={2.4}
            fill="none"
            strokeLinecap="round"
          />
          <Path d="M36 12 a10 10 0 0 1 0 20" stroke={INK} strokeWidth={3.4} fill="none" />
          <Path d="M0 4 h40 v26 a12 12 0 0 1 -12 12 h-16 a12 12 0 0 1 -12 -12 Z" fill="#fff" stroke={INK} strokeWidth={2} />
          <Path d="M3 10 h34" stroke="#B5832C" strokeWidth={6} />
        </G>
      ) : (
        <G>
          <Path d="M0 0 h36 l-4 50 h-28 Z" fill="#E6F4FF" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
          <Path d="M2 18 h32 l-2.6 32 h-26.8 Z" fill={COLORS.sky} opacity={0.7} />
          <Path d="M8 26 v16" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
        </G>
      )}
    </G>
  );
}

/** Apple draws a red apple with a leaf. */
function Apple(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 22;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path
        d={`M0 ${-r * 0.7} q${-r * 1.2} ${-r * 0.5} ${-r} ${r * 0.6} q${r * 0.3} ${r * 0.9} ${r} ${r * 0.8} q${r * 0.7} ${r * 0.1} ${r} ${-r * 0.8} q${r * 0.2} ${-r * 1.1} ${-r} ${-r * 0.6} Z`}
        fill={COLORS.red}
        stroke={INK}
        strokeWidth={2}
      />
      <Path
        d={`M0 ${-r * 0.7} q2 ${-r * 0.4} 6 ${-r * 0.6}`}
        stroke="#8B5A2B"
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
      />
      <Path
        d={`M3 ${-r * 1.05} q${r * 0.5} ${-r * 0.4} ${r * 0.8} 0 q${-r * 0.4} ${r * 0.3} ${-r * 0.8} 0`}
        fill="#2DB36B"
        stroke={INK}
        strokeWidth={1.4}
      />
      <Path
        d={`M${-r * 0.5} ${-r * 0.1} q2 -8 8 -10`}
        stroke="#fff"
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
        opacity={0.7}
      />
    </G>
  );
}

/** Coin draws a round coin with a number, used for money words. */
function MoneyCoin(props: { x: number; y: number; label: string; r?: number }) {
  const r = props.r ?? 20;
  return (
    <G>
      <Circle cx={props.x} cy={props.y + 3} r={r} fill={COLORS.goldEdge} />
      <Circle cx={props.x} cy={props.y} r={r} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Circle cx={props.x} cy={props.y} r={r - 6} fill="none" stroke="#fff" strokeWidth={2} opacity={0.6} />
      <SvgText
        x={props.x}
        y={props.y + r * 0.35}
        fontSize={r}
        fontWeight="900"
        fill={INK}
        textAnchor="middle"
        fontFamily={FONT.ui}
      >
        {props.label}
      </SvgText>
    </G>
  );
}

/** Banknote draws a paper note with a value. */
function Banknote(props: { x: number; y: number; label: string; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Rect x={0} y={0} width={70} height={38} rx={4} fill="#9BD3B0" stroke={INK} strokeWidth={2} />
      <Circle cx={35} cy={19} r={11} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <SvgText x={35} y={24} fontSize={13} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        {props.label}
      </SvgText>
    </G>
  );
}

/**
 * SCENES holds one illustration per word, drawn in a 160×120 box. The
 * Record type makes the compiler demand a picture for every new word.
 */
const SCENES: Record<WordId, () => ReactNode> = {
  你好: () => (
    <G>
      <Place x={30} y={22} size={98}>
        <RinaArt />
      </Place>
      <Hand x={122} y={58} rotate={12} color="#E9B48C" />
      <Bubble x={98} y={8} w={52} label="Hi!" color={COLORS.sky} />
    </G>
  ),
  您: () => (
    <G>
      <Place x={4} y={26} size={92}>
        <RinaArt />
      </Place>
      <Place x={72} y={14} size={104}>
        <WangArt />
      </Place>
      <Sparkle x={150} y={20} />
      <Sparkle x={138} y={8} r={4} />
    </G>
  ),
  好: () => (
    <G>
      <Circle cx={80} cy={62} r={46} fill={COLORS.jadeSoft} />
      <Path
        d="M58 60 h12 l8 -22 a7 7 0 0 1 13 4 l-3 14 h16 a7 7 0 0 1 7 8 l-5 24 a8 8 0 0 1 -8 6 H70 v-34 Z M50 60 h12 v40 H50 Z"
        fill="#F1C9A5"
        stroke={INK}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      <Sparkle x={124} y={30} />
      <Sparkle x={38} y={36} r={5} color={COLORS.jade} />
    </G>
  ),
  老师: () => (
    <G>
      <Rect x={56} y={10} width={98} height={62} rx={6} fill="#2F5E4E" stroke={INK} strokeWidth={2} />
      <SvgText x={105} y={50} fontSize={26} fontWeight="700" fill="#fff" textAnchor="middle" fontFamily={FONT.hanzi}>
        中文
      </SvgText>
      <Rect x={56} y={72} width={98} height={5} fill="#B98A57" />
      <Place x={4} y={24} size={100}>
        <WangArt />
      </Place>
    </G>
  ),
  再见: () => (
    <G>
      <Rect x={98} y={14} width={52} height={96} rx={4} fill="#D9A066" stroke={INK} strokeWidth={2} />
      <Circle cx={140} cy={64} r={3.5} fill={INK} />
      <Rect x={104} y={20} width={40} height={30} rx={3} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.6} />
      <Place x={8} y={22} size={98}>
        <LiArt />
      </Place>
      <Hand x={96} y={50} rotate={18} color="#F3CFAE" />
      <Path
        d="M12 30 q-8 -6 -2 -14 M22 22 q-6 -8 2 -14"
        stroke={COLORS.sky}
        strokeWidth={2.4}
        fill="none"
        strokeLinecap="round"
      />
    </G>
  ),
  谢谢: () => (
    <G>
      <Place x={0} y={24} size={96}>
        <RinaArt />
      </Place>
      <Rect x={92} y={52} width={52} height={44} rx={5} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Rect x={88} y={42} width={60} height={14} rx={4} fill={COLORS.redEdge} stroke={INK} strokeWidth={2} />
      <Rect x={113} y={42} width={10} height={54} fill={COLORS.gold} />
      <Path d="M118 42 q-16 -18 -20 -4 q4 8 20 4 q16 -18 20 -4 q-4 8 -20 4" fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Sparkle x={150} y={26} />
    </G>
  ),
  不客气: () => (
    <G>
      <Place x={30} y={22} size={98}>
        <LiArt />
      </Place>
      <Path
        d="M132 30 c-6 -10 -20 -4 -14 8 l14 14 l14 -14 c6 -12 -8 -18 -14 -8 Z"
        fill={COLORS.red}
        stroke={INK}
        strokeWidth={1.6}
      />
      <Sparkle x={24} y={34} r={5} />
    </G>
  ),
  对不起: () => (
    <G>
      <Place x={20} y={22} size={96}>
        <LiArt />
      </Place>
      <Path d="M98 40 q4 8 0 12 q-4 -4 0 -12" fill={COLORS.sky} />
      <G transform="translate(104 78) rotate(70)">
        <Path d="M0 0 h24 l-3 26 h-18 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      </G>
      <Ellipse cx={126} cy={104} rx={26} ry={6} fill="#8B5A2B" opacity={0.6} />
      <Path d="M112 96 q8 -8 18 -2" stroke="#8B5A2B" strokeWidth={4} fill="none" strokeLinecap="round" />
    </G>
  ),
  没关系: () => (
    <G>
      <Circle cx={130} cy={28} r={16} fill={COLORS.gold} />
      <Place x={20} y={22} size={98}>
        <RinaArt />
      </Place>
      <G transform="translate(116 70)">
        <Circle cx={0} cy={0} r={8} fill="none" stroke={INK} strokeWidth={2} />
        <Path d="M6 -6 l10 -14 M8 -2 l14 -10 M9 3 l14 -4" stroke="#E9B48C" strokeWidth={6} strokeLinecap="round" />
        <Circle cx={0} cy={0} r={8} fill="none" stroke="#E9B48C" strokeWidth={5} />
      </G>
    </G>
  ),
  我: () => (
    <G>
      <Place x={30} y={18} size={100}>
        <RinaArt />
      </Place>
      <Path d="M128 30 q14 20 -4 44" stroke={COLORS.red} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Path
        d="M116 68 l8 8 l6 -10"
        stroke={COLORS.red}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <SvgText x={142} y={26} fontSize={16} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        me
      </SvgText>
    </G>
  ),
  你: () => (
    <G>
      <Place x={60} y={18} size={100}>
        <LiArt />
      </Place>
      <G transform="translate(36 70)">
        <Path d="M-30 6 h22 v-8 h-22 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
        <Path
          d="M-8 -6 h20 a4 4 0 0 1 0 8 h-10 v10 h-10 Z"
          fill="#E9B48C"
          stroke={INK}
          strokeWidth={1.6}
          strokeLinejoin="round"
        />
      </G>
      <SvgText x={30} y={40} fontSize={16} fontWeight="900" fill={COLORS.sky} textAnchor="middle" fontFamily={FONT.ui}>
        you
      </SvgText>
    </G>
  ),
  叫: () => (
    <G>
      <Place x={4} y={22} size={96}>
        <RinaArt />
      </Place>
      <Bubble x={84} y={26} w={66} label="丽娜" color={COLORS.red} hanzi />
      <Path
        d="M92 76 q10 4 20 0 M92 86 q14 6 28 0"
        stroke={COLORS.lockedEdge}
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
      />
    </G>
  ),
  什么: () => (
    <G>
      <Circle cx={80} cy={60} r={46} fill={COLORS.goldSoft} />
      <SvgText x={80} y={92} fontSize={88} fontWeight="900" fill={COLORS.goldEdge} textAnchor="middle" fontFamily={FONT.ui}>
        ?
      </SvgText>
      <SvgText x={34} y={40} fontSize={26} fontWeight="900" fill={COLORS.sky} textAnchor="middle" fontFamily={FONT.ui}>
        ?
      </SvgText>
      <SvgText x={128} y={102} fontSize={22} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        ?
      </SvgText>
    </G>
  ),
  名字: () => (
    <G>
      <Rect x={22} y={22} width={116} height={78} rx={10} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <SvgText x={80} y={42} fontSize={12} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.ui}>
        HELLO, MY NAME IS
      </SvgText>
      <Rect x={30} y={50} width={100} height={42} rx={4} fill="#fff" />
      <SvgText x={80} y={80} fontSize={24} fontWeight="700" fill={INK} textAnchor="middle" fontFamily={FONT.hanzi}>
        丽娜
      </SvgText>
    </G>
  ),
  是: () => (
    <G>
      <Place x={6} y={22} size={90}>
        <WangArt />
      </Place>
      <Rect x={96} y={50} width={22} height={6} rx={3} fill={INK} />
      <Rect x={96} y={62} width={22} height={6} rx={3} fill={INK} />
      <Rect x={124} y={38} width={30} height={42} rx={4} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.6} />
      <Path d="M128 48 h22 M128 56 h22 M128 64 h14" stroke={COLORS.sky} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  吗: () => (
    <G>
      <Rect x={24} y={20} width={112} height={64} rx={24} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Path d="M48 82 l-8 18 l22 -16" fill={COLORS.sky} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <SvgText x={80} y={64} fontSize={34} fontWeight="800" fill="#fff" textAnchor="middle" fontFamily={FONT.hanzi}>
        吗？
      </SvgText>
    </G>
  ),
  呢: () => (
    <G>
      <Place x={0} y={30} size={80}>
        <LiArt />
      </Place>
      <Place x={80} y={30} size={80}>
        <RinaArt />
      </Place>
      <Path d="M56 22 q24 -20 48 0" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path d="M98 14 l6 8 l-10 2" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <SvgText x={80} y={14} fontSize={16} fontWeight="800" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.hanzi}>
        你呢？
      </SvgText>
    </G>
  ),
  学生: () => (
    <G>
      <Rect x={10} y={40} width={34} height={46} rx={8} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Rect x={16} y={56} width={22} height={14} rx={3} fill={COLORS.goldEdge} />
      <Place x={30} y={18} size={100}>
        <LiArt />
      </Place>
      <G transform="translate(126 64) rotate(-12)">
        <Rect x={-16} y={-20} width={32} height={40} rx={3} fill={COLORS.red} stroke={INK} strokeWidth={2} />
        <Path d="M-10 -10 h20 M-10 -2 h14" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" />
      </G>
    </G>
  ),
  人: () => (
    <G>
      <Circle cx={80} cy={60} r={46} fill={COLORS.redSoft} />
      <Circle cx={80} cy={34} r={12} fill={INK} />
      <Path d="M80 48 L58 98 M80 48 L102 98 M80 52 L80 72" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <SvgText x={130} y={44} fontSize={30} fontWeight="700" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.hanzi}>
        人
      </SvgText>
    </G>
  ),
  中国: () => (
    <G>
      <Path d="M0 96 Q40 50 80 70 T160 52 V120 H0 Z" fill="#9BCB8B" />
      <Path d="M6 92 Q40 50 80 68 T156 50" stroke="#C9B48F" strokeWidth={12} fill="none" strokeLinecap="round" />
      {[20, 46, 74, 104, 134].map((x, i) => (
        <Rect
          key={x}
          x={x - 7}
          y={[74, 56, 58, 60, 46][i]}
          width={14}
          height={18}
          fill="#B49B72"
          stroke={INK}
          strokeWidth={1.4}
        />
      ))}
      <Circle cx={132} cy={22} r={12} fill={COLORS.red} />
    </G>
  ),
  一: () => <NumberScene n={1} />,
  二: () => <NumberScene n={2} />,
  三: () => <NumberScene n={3} />,
  四: () => <NumberScene n={4} />,
  五: () => <NumberScene n={5} />,
  六: () => <NumberScene n={6} />,
  七: () => <NumberScene n={7} />,
  八: () => <NumberScene n={8} />,
  九: () => <NumberScene n={9} />,
  十: () => <NumberScene n={10} />,
  几: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      {[0, 1, 2].map((i) => (
        <Circle key={i} cx={40 + i * 28} cy={84} r={10} fill={COLORS.jade} stroke={INK} strokeWidth={1.4} />
      ))}
      <Circle cx={124} cy={84} r={10} fill="none" stroke={INK} strokeWidth={1.6} strokeDasharray="4 4" />
      <SvgText x={80} y={52} fontSize={30} fontWeight="900" fill={COLORS.sky} textAnchor="middle" fontFamily={FONT.ui}>
        1? 2? 3?
      </SvgText>
    </G>
  ),
  岁: () => (
    <G>
      <Circle cx={80} cy={62} r={50} fill={COLORS.redSoft} />
      <Cake x={48} y={40} />
      <Sparkle x={34} y={30} />
      <Sparkle x={128} y={34} r={5} color={COLORS.red} />
    </G>
  ),
  今年: () => (
    <G>
      <Rect x={34} y={18} width={92} height={90} rx={10} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M34 28 a10 10 0 0 1 10 -10 h72 a10 10 0 0 1 10 10 v16 h-92 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Rect x={52} y={10} width={6} height={18} rx={3} fill={INK} />
      <Rect x={102} y={10} width={6} height={18} rx={3} fill={INK} />
      <SvgText x={80} y={88} fontSize={30} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        2026
      </SvgText>
      <Path d="M56 96 h48" stroke={COLORS.gold} strokeWidth={5} strokeLinecap="round" />
    </G>
  ),
  多大: () => (
    <G>
      <Place x={0} y={24} size={92}>
        <LiArt />
      </Place>
      <Cake x={90} y={52} />
      <SvgText x={122} y={40} fontSize={34} fontWeight="900" fill={COLORS.goldEdge} textAnchor="middle" fontFamily={FONT.ui}>
        ?
      </SvgText>
    </G>
  ),
  他: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.skySoft} />
      <Place x={30} y={10} size={100}>
        <LiArt />
      </Place>
      <Path
        d="M16 30 h22 M30 22 l9 8 l-9 8"
        stroke={COLORS.sky}
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  ),
  她: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.redSoft} />
      <Place x={30} y={10} size={100}>
        <RinaArt />
      </Place>
      <Path
        d="M16 30 h22 M30 22 l9 8 l-9 8"
        stroke={COLORS.red}
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  ),
  有: () => (
    <G>
      <Place x={0} y={22} size={96}>
        <RinaArt />
      </Place>
      <Rect x={96} y={56} width={48} height={40} rx={5} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Path d="M96 66 h48" stroke={COLORS.goldEdge} strokeWidth={4} />
      <Circle cx={120} cy={40} r={12} fill={COLORS.jade} />
      <Path d="M114 40 l4 5 l8 -9" stroke="#fff" strokeWidth={3.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  没有: () => (
    <G>
      <Place x={0} y={22} size={96}>
        <LiArt />
      </Place>
      <Rect x={96} y={56} width={48} height={40} rx={5} fill="#fff" stroke={INK} strokeWidth={2} strokeDasharray="6 5" />
      <Circle cx={120} cy={40} r={12} fill={COLORS.bad} />
      <Path d="M115 35 l10 10 M125 35 l-10 10" stroke="#fff" strokeWidth={3.4} strokeLinecap="round" />
    </G>
  ),
  个: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <SvgText x={36} y={78} fontSize={50} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        1
      </SvgText>
      <Rect x={58} y={38} width={40} height={50} rx={10} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <SvgText x={78} y={74} fontSize={28} fontWeight="800" fill="#fff" textAnchor="middle" fontFamily={FONT.hanzi}>
        个
      </SvgText>
      <Circle cx={128} cy={48} r={12} fill={INK} />
      <Path d="M110 94 q18 -34 36 0 Z" fill={INK} />
    </G>
  ),
  两: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <SvgText x={30} y={80} fontSize={56} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        2
      </SvgText>
      {[84, 124].map((x) => (
        <G key={x}>
          <Circle cx={x} cy={46} r={13} fill={INK} />
          <Path d={`M${x - 20} 96 q20 -38 40 0 Z`} fill={INK} />
        </G>
      ))}
    </G>
  ),
  哥哥: () => (
    <G>
      <Place x={8} y={2} size={112}>
        <LiArt />
      </Place>
      <Place x={96} y={52} size={64}>
        <RinaArt />
      </Place>
      <Path
        d="M130 44 v-22 M122 30 l8 -9 l8 9"
        stroke={COLORS.sky}
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  ),
  妹妹: () => (
    <G>
      <Place x={0} y={2} size={112}>
        <LiArt />
      </Place>
      <Place x={92} y={52} size={64}>
        <RinaArt />
      </Place>
      <Circle cx={124} cy={84} r={38} fill="none" stroke={COLORS.red} strokeWidth={4} strokeDasharray="8 6" />
    </G>
  ),
  印度尼西亚: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Path d="M10 70 q14 -10 30 -2 q10 6 24 0 q8 6 -6 10 q-28 6 -48 -8 Z" fill="#9BCB8B" stroke={INK} strokeWidth={1.4} />
      <Path d="M70 84 q20 -8 40 0 q16 2 30 -4 q8 6 -10 10 q-30 6 -60 -6 Z" fill="#9BCB8B" stroke={INK} strokeWidth={1.4} />
      <Path d="M96 50 q10 -16 24 -6 q-4 14 -24 6 Z" fill="#9BCB8B" stroke={INK} strokeWidth={1.4} />
      <Path d="M36 66 q2 -20 -2 -34" stroke="#8B5A2B" strokeWidth={4} fill="none" strokeLinecap="round" />
      <Path
        d="M34 32 q-14 -2 -18 8 M34 32 q14 -6 20 4 M34 32 q-4 -12 6 -16 M34 32 q-12 -10 -18 -4"
        stroke="#2DB36B"
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
      />
      <Circle cx={136} cy={24} r={12} fill={COLORS.gold} />
    </G>
  ),
  不: () => (
    <G>
      <Place x={34} y={14} size={92}>
        <WangArt />
      </Place>
      <Circle cx={80} cy={60} r={50} fill="none" stroke={COLORS.bad} strokeWidth={10} />
      <Path d="M45 25 L115 95" stroke={COLORS.bad} strokeWidth={10} strokeLinecap="round" />
    </G>
  ),
  也: () => (
    <G>
      <Place x={0} y={26} size={82}>
        <LiArt />
      </Place>
      <Place x={78} y={26} size={82}>
        <RinaArt />
      </Place>
      <Rect x={22} y={90} width={34} height={22} rx={3} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Rect x={102} y={90} width={34} height={22} rx={3} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <SvgText x={80} y={22} fontSize={20} fontWeight="900" fill={COLORS.jade} textAnchor="middle" fontFamily={FONT.ui}>
        + too
      </SvgText>
    </G>
  ),
  很: () => (
    <G>
      <Path d="M24 92 A56 56 0 0 1 136 92" stroke={COLORS.locked} strokeWidth={16} fill="none" strokeLinecap="round" />
      <Path d="M24 92 A56 56 0 0 1 130 70" stroke={COLORS.red} strokeWidth={16} fill="none" strokeLinecap="round" />
      <Path d="M80 92 L124 62" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <Circle cx={80} cy={92} r={8} fill={INK} />
      <Sparkle x={144} y={40} />
    </G>
  ),
  高兴: () => (
    <G>
      <Circle cx={80} cy={62} r={42} fill={COLORS.gold} stroke={INK} strokeWidth={2.4} />
      <Path d="M62 52 q6 -8 12 0 M86 52 q6 -8 12 0" stroke={INK} strokeWidth={3.4} fill="none" strokeLinecap="round" />
      <Path d="M60 70 q20 24 40 0 Z" fill={COLORS.red} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      <Circle cx={56} cy={68} r={6} fill={COLORS.red} opacity={0.35} />
      <Circle cx={104} cy={68} r={6} fill={COLORS.red} opacity={0.35} />
      <Sparkle x={22} y={30} />
      <Sparkle x={140} y={24} color={COLORS.red} />
      <Sparkle x={140} y={100} r={5} color={COLORS.sky} />
    </G>
  ),
  认识: () => (
    <G>
      <Place x={-2} y={18} size={84}>
        <RinaArt />
      </Place>
      <Place x={78} y={18} size={84}>
        <LiArt />
      </Place>
      <Path d="M54 100 q26 -18 52 0" stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round" />
      <Path d="M56 100 q24 -16 48 0" stroke="#EBC09B" strokeWidth={10} fill="none" strokeLinecap="round" />
      <Sparkle x={80} y={72} />
    </G>
  ),
  月: () => <CalendarPage month="12" day="13" highlight="month" />,
  号: () => <CalendarPage month="12" day="13" highlight="day" />,
  今天: () => <DayStrip count={3} active={1} labels={['12', '13', '14']} />,
  明天: () => <DayStrip count={3} active={2} labels={['12', '13', '14']} tint={COLORS.sky} />,
  昨天: () => <DayStrip count={3} active={0} labels={['12', '13', '14']} tint={COLORS.muted} />,
  星期: () => <DayStrip count={7} active={null} labels={['1', '2', '3', '4', '5', '6', '7']} />,
  星期天: () => <DayStrip count={7} active={6} labels={['1', '2', '3', '4', '5', '6', '☀']} />,
  的: () => (
    <G>
      <Place x={-4} y={18} size={92}>
        <RinaArt />
      </Place>
      <Path d="M84 66 h22" stroke={COLORS.red} strokeWidth={5} strokeLinecap="round" strokeDasharray="1 9" />
      <Rect x={110} y={40} width={36} height={48} rx={4} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Path d="M118 40 v48" stroke={INK} strokeWidth={2} />
      <Path d="M124 54 h14 M124 62 h14" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  生日: () => (
    <G>
      <Circle cx={80} cy={62} r={52} fill={COLORS.goldSoft} />
      <Cake x={30} y={40} />
      <Rect x={100} y={66} width={32} height={30} rx={3} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Path d="M116 66 v30 M100 78 h32" stroke={COLORS.gold} strokeWidth={4} />
      <Path d="M116 66 q-12 -14 -14 -2 q4 6 14 2 q12 -14 14 -2 q-4 6 -14 2" fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
      <Sparkle x={26} y={28} color={COLORS.red} />
      <Sparkle x={134} y={30} r={5} color={COLORS.sky} />
    </G>
  ),
  现在: () => (
    <G>
      <Circle cx={80} cy={60} r={56} fill={COLORS.redSoft} />
      <Clock hour={10} minute={10} part="none" r={40} />
      <Sparkle x={24} y={24} />
      <Sparkle x={138} y={96} r={5} color={COLORS.red} />
    </G>
  ),
  点: () => <Clock hour={3} minute={0} part="hour" />,
  半: () => <Clock hour={9} minute={30} part="half" />,
  分: () => <Clock hour={7} minute={10} part="minute" />,
  上午: () => <SkyScene afternoon={false} />,
  下午: () => <SkyScene afternoon />,
  去: () => (
    <G>
      <Place x={-6} y={30} size={80}>
        <RinaArt />
      </Place>
      <Path
        d="M66 78 h24 M82 70 l9 8 l-9 8"
        stroke={COLORS.red}
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <G transform="translate(98 44) scale(0.64)">
        <School x={0} y={0} />
      </G>
    </G>
  ),
  学校: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Path d="M0 102 h160 v4 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#9BCB8B" />
      <School x={38} y={20} />
    </G>
  ),
  上课: () => (
    <G>
      <Rect x={50} y={14} width={102} height={62} rx={4} fill="#2F6B4F" stroke="#8B5A2B" strokeWidth={4} />
      <SvgText x={101} y={54} fontSize={24} fontWeight="700" fill="#fff" textAnchor="middle" fontFamily={FONT.hanzi}>
        你好
      </SvgText>
      <Place x={-6} y={34} size={84}>
        <WangArt />
      </Place>
    </G>
  ),
  家: () => (
    <G>
      <Circle cx={80} cy={62} r={54} fill={COLORS.redSoft} />
      <House x={40} y={20} heart />
    </G>
  ),
  爸爸: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.skySoft} />
      <Place x={28} y={8} size={104}>
        <FamilyArt member={FamilyMember.Dad} />
      </Place>
    </G>
  ),
  妈妈: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.redSoft} />
      <Place x={28} y={8} size={104}>
        <FamilyArt member={FamilyMember.Mum} />
      </Place>
    </G>
  ),
  和: () => (
    <G>
      <Place x={-4} y={28} size={80}>
        <FamilyArt member={FamilyMember.Dad} />
      </Place>
      <Place x={84} y={28} size={80}>
        <FamilyArt member={FamilyMember.Mum} />
      </Place>
      <Circle cx={80} cy={64} r={13} fill={COLORS.jade} stroke={INK} strokeWidth={1.8} />
      <Path d="M80 57 v14 M73 64 h14" stroke="#fff" strokeWidth={3.6} strokeLinecap="round" />
    </G>
  ),
  口: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Place x={-2} y={40} size={52}>
        <FamilyArt member={FamilyMember.Dad} />
      </Place>
      <Place x={36} y={40} size={52}>
        <FamilyArt member={FamilyMember.Mum} />
      </Place>
      <Place x={74} y={44} size={48}>
        <RinaArt />
      </Place>
      <Place x={110} y={44} size={48}>
        <FamilyArt member={FamilyMember.Brother} />
      </Place>
      {[24, 62, 98, 134].map((x, i) => (
        <G key={x}>
          <Circle cx={x} cy={22} r={11} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
          <SvgText x={x} y={27} fontSize={14} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.ui}>
            {i + 1}
          </SvgText>
        </G>
      ))}
    </G>
  ),
  姐姐: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.jadeSoft} />
      <Place x={28} y={8} size={104}>
        <FamilyArt member={FamilyMember.Sister} />
      </Place>
    </G>
  ),
  弟弟: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.goldSoft} />
      <Place x={28} y={8} size={104}>
        <FamilyArt member={FamilyMember.Brother} />
      </Place>
    </G>
  ),
  都: () => (
    <G>
      {[0, 52, 104].map((x, i) => (
        <G key={x}>
          <Place x={x} y={34} size={58}>
            {i === 1 ? <FamilyArt member={FamilyMember.Sister} /> : i === 0 ? <RinaArt /> : <LiArt />}
          </Place>
          <Circle cx={x + 29} cy={24} r={11} fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
          <Path d={`M${x + 23} 24 l4 4 l8 -8`} stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" />
        </G>
      ))}
    </G>
  ),
  大: () => <SizePair highlight="big" />,
  小: () => <SizePair highlight="small" />,
  住: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Path d="M0 102 h160 v4 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#9BCB8B" />
      <House x={50} y={18} />
      <Place x={4} y={46} size={60}>
        <RinaArt />
      </Place>
    </G>
  ),
  在: () => (
    <G>
      <MapBackdrop />
      <MapPin x={80} y={30} />
      <Path d="M68 86 q12 6 24 0" stroke={INK} strokeWidth={2} fill="none" opacity={0.5} />
    </G>
  ),
  哪儿: () => (
    <G>
      <MapBackdrop />
      <MapPin x={80} y={30} question />
    </G>
  ),
  这: () => (
    <G>
      <Place x={-4} y={22} size={96}>
        <RinaArt />
      </Place>
      <Pointer x={78} y={68} />
      <Rect x={106} y={58} width={32} height={40} rx={4} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Path d="M114 58 v40" stroke={INK} strokeWidth={2} />
    </G>
  ),
  那: () => (
    <G>
      <Path d="M0 100 h160" stroke={INK} strokeWidth={2} />
      <Place x={-6} y={26} size={86}>
        <RinaArt />
      </Place>
      <Pointer x={72} y={56} />
      <Path d="M98 60 h12" stroke={COLORS.muted} strokeWidth={3} strokeDasharray="2 5" strokeLinecap="round" />
      <House x={116} y={58} scale={0.48} />
    </G>
  ),
  工作: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.skySoft} />
      <Rect x={40} y={44} width={80} height={54} rx={8} fill="#8B5A2B" stroke={INK} strokeWidth={2.4} />
      <Path d="M64 44 v-10 a6 6 0 0 1 6 -6 h20 a6 6 0 0 1 6 6 v10" stroke={INK} strokeWidth={4} fill="none" />
      <Path d="M40 66 h80" stroke={INK} strokeWidth={2} />
      <Rect x={72} y={60} width={16} height={12} rx={2} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  做: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.goldSoft} />
      <G transform="translate(70 56)">
        {Array.from({ length: 8 }, (_, i) => (
          <Rect
            key={i}
            x={-6}
            y={-34}
            width={12}
            height={14}
            rx={2}
            fill={COLORS.sky}
            stroke={INK}
            strokeWidth={1.6}
            transform={`rotate(${i * 45})`}
          />
        ))}
        <Circle r={24} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
        <Circle r={9} fill="#fff" stroke={INK} strokeWidth={2} />
      </G>
      <Path d="M104 96 L132 68" stroke="#8B5A2B" strokeWidth={7} strokeLinecap="round" />
      <Rect
        x={122}
        y={52}
        width={26}
        height={14}
        rx={3}
        fill={COLORS.muted}
        stroke={INK}
        strokeWidth={1.8}
        transform="rotate(-45 135 59)"
      />
      <Sparkle x={128} y={26} />
    </G>
  ),
  医生: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.jadeSoft} />
      <Place x={28} y={8} size={104}>
        <FamilyArt member={FamilyMember.Mum} />
      </Place>
      <Path d="M48 120 Q50 96 80 94 Q110 96 112 120 Z" fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Path d="M70 96 q0 14 10 14 q10 0 10 -14" stroke={INK} strokeWidth={2.4} fill="none" />
      <Circle cx={80} cy={112} r={4} fill={COLORS.sky} stroke={INK} strokeWidth={1.4} />
      <Rect x={120} y={18} width={26} height={26} rx={5} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Path d="M133 23 v16 M125 31 h16" stroke={COLORS.red} strokeWidth={5} strokeLinecap="round" />
    </G>
  ),
  朋友: () => (
    <G>
      <Place x={-2} y={22} size={86}>
        <RinaArt />
      </Place>
      <Place x={76} y={22} size={86}>
        <LiArt />
      </Place>
      <Path
        d="M80 30 c-7 -9 -19 -2 -12 7 l12 11 l12 -11 c7 -9 -5 -16 -12 -7 Z"
        fill={COLORS.red}
        stroke={INK}
        strokeWidth={1.6}
      />
    </G>
  ),
  雅加达: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#FFE3C2" />
      <Path d="M0 100 h160 v6 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#9BCB8B" />
      <Path d="M40 100 L56 84 h48 L120 100 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M74 84 L76 30 h8 L86 84 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={72} y={24} width={16} height={7} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Path d="M80 6 q9 9 0 18 q-9 -9 0 -18" fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Path d="M14 100 v-28 h14 v28 M132 100 v-40 h16 v40" fill="#C9D6E8" stroke={INK} strokeWidth={1.8} />
    </G>
  ),
  吃: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.goldSoft} />
      <Place x={6} y={18} size={84}>
        <LiArt />
      </Place>
      <Bowl x={84} y={56} rice chopsticks />
    </G>
  ),
  喝: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.skySoft} />
      <Place x={6} y={18} size={84}>
        <RinaArt />
      </Place>
      <Cup x={96} y={52} drink="water" />
    </G>
  ),
  水: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.skySoft} />
      <Cup x={62} y={30} drink="water" />
      <Path d="M118 36 q8 12 0 18 q-8 -6 0 -18" fill={COLORS.sky} stroke={INK} strokeWidth={1.4} />
      <Path d="M40 70 q6 10 0 14 q-6 -4 0 -14" fill={COLORS.sky} stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  茶: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.jadeSoft} />
      <Cup x={52} y={46} drink="tea" scale={1.3} />
      <Path d="M118 30 q12 -6 18 4 q-10 8 -18 -4 Z" fill="#2DB36B" stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  米饭: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.redSoft} />
      <G transform="translate(80 60) scale(1.4) translate(-32 -22)">
        <Bowl x={0} y={0} rice chopsticks />
      </G>
    </G>
  ),
  菜: () => (
    <G>
      <Ellipse cx={80} cy={70} rx={62} ry={30} fill="#fff" stroke={INK} strokeWidth={2.4} />
      <Ellipse cx={80} cy={68} rx={48} ry={20} fill="#F4E9D8" />
      <Path
        d="M48 66 q10 -14 22 -2 q-10 10 -22 2 Z M80 58 q14 -10 22 4 q-12 6 -22 -4 Z M90 74 q14 -6 18 6 q-12 4 -18 -6 Z"
        fill="#2DB36B"
        stroke={INK}
        strokeWidth={1.4}
      />
      <Circle cx={66} cy={76} r={6} fill={COLORS.red} stroke={INK} strokeWidth={1.2} />
      <Circle cx={104} cy={62} r={5} fill={COLORS.flame} stroke={INK} strokeWidth={1.2} />
      <Path
        d="M60 30 q-6 -8 0 -16 M80 26 q-6 -8 0 -16 M100 30 q-6 -8 0 -16"
        stroke={COLORS.muted}
        strokeWidth={2.4}
        fill="none"
        strokeLinecap="round"
      />
    </G>
  ),
  喜欢: () => (
    <G>
      <Place x={4} y={22} size={86}>
        <RinaArt />
      </Place>
      <Apple x={118} y={74} />
      <Path
        d="M108 30 c-7 -9 -19 -2 -12 7 l12 11 l12 -11 c7 -9 -5 -16 -12 -7 Z"
        fill={COLORS.red}
        stroke={INK}
        strokeWidth={1.6}
      />
    </G>
  ),
  想: () => (
    <G>
      <Place x={0} y={30} size={80}>
        <LiArt />
      </Place>
      <Circle cx={66} cy={40} r={4} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Circle cx={76} cy={30} r={6} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Ellipse cx={116} cy={42} rx={38} ry={30} fill="#fff" stroke={INK} strokeWidth={2} />
      <Apple x={104} y={46} r={14} />
      <Cup x={118} y={30} drink="tea" scale={0.6} />
    </G>
  ),
  苹果: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.jadeSoft} />
      <Apple x={80} y={66} r={32} />
    </G>
  ),
  要: () => (
    <G>
      <Place x={0} y={24} size={84}>
        <RinaArt />
      </Place>
      <Hand x={84} y={52} rotate={-10} color="#E9B48C" />
      <Rect x={98} y={22} width={50} height={70} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M106 36 h34 M106 50 h26 M106 64 h30 M106 78 h20" stroke={COLORS.muted} strokeWidth={3} strokeLinecap="round" />
      <Path d="M102 48 l4 4 l7 -8" stroke={COLORS.jade} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  杯: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Cup x={22} y={50} drink="tea" />
      <Cup x={92} y={42} drink="water" />
      <SvgText x={44} y={30} fontSize={22} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        1
      </SvgText>
      <SvgText x={110} y={30} fontSize={22} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        1
      </SvgText>
    </G>
  ),
  饭店: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Rect x={26} y={36} width={108} height={70} fill="#FFF3D6" stroke={INK} strokeWidth={2} />
      <Path d="M20 36 h120 l-8 -16 h-104 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path
        d="M28 36 q8 10 16 0 q8 10 16 0 q8 10 16 0 q8 10 16 0 q8 10 16 0 q8 10 16 0"
        fill="#fff"
        stroke={INK}
        strokeWidth={1.6}
      />
      <Rect x={70} y={66} width={20} height={40} rx={2} fill="#8B5A2B" stroke={INK} strokeWidth={1.8} />
      <Rect x={36} y={60} width={26} height={22} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Rect x={98} y={60} width={26} height={22} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Path
        d="M44 66 v10 M41 66 v4 q3 3 6 0 v-4 M108 66 v10 M114 66 q4 4 0 10"
        stroke={INK}
        strokeWidth={1.6}
        fill="none"
        strokeLinecap="round"
      />
      <Path d="M0 106 h160 v0 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#9BCB8B" />
    </G>
  ),
  买: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.redSoft} />
      <Path d="M48 50 h64 l-6 54 h-52 Z" fill={COLORS.gold} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      <Path d="M64 50 v-10 a16 16 0 0 1 32 0 v10" stroke={INK} strokeWidth={3.4} fill="none" />
      <Apple x={70} y={46} r={12} />
      <Apple x={92} y={44} r={11} />
    </G>
  ),
  多少: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Rect x={36} y={30} width={88} height={60} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Circle cx={124} cy={30} r={8} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <SvgText x={80} y={74} fontSize={38} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        ¥ ?
      </SvgText>
    </G>
  ),
  钱: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.jadeSoft} />
      <Banknote x={34} y={30} label="10" rotate={-8} />
      <Banknote x={50} y={46} label="20" rotate={6} />
      <MoneyCoin x={46} y={92} label="1" r={16} />
      <MoneyCoin x={118} y={88} label="5" r={16} />
    </G>
  ),
  块: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <MoneyCoin x={50} y={62} label="1" r={26} />
      <Banknote x={86} y={42} label="¥5" />
    </G>
  ),
  丽娜: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.goldSoft} />
      <Place x={28} y={8} size={104}>
        <RinaArt />
      </Place>
    </G>
  ),
  李明: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.skySoft} />
      <Place x={28} y={8} size={104}>
        <LiArt />
      </Place>
    </G>
  ),
};

/** WordPicture shows the illustration for a word, so every new word is learned with an image. */
export function WordPicture(props: { word: WordId; width?: number }) {
  const width = props.width ?? 200;
  return (
    <Svg width={width} height={(width * 120) / 160} viewBox="0 0 160 120">
      {SCENES[props.word]()}
    </Svg>
  );
}
