import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import { useThemeStyle } from '../appearance/store';
import { COLORS, FONT, ThemeStyle } from '../theme';

/** Shared drawing pieces for word pictures; every scene file builds from these so units can be drawn in parallel. */
export const INK = COLORS.ink;

/** Place puts a 100×100 drawing at x,y scaled to size inside a scene. */
export function Place(props: { x: number; y: number; size: number; children: ReactNode; flip?: boolean }) {
  const s = props.size / 100;
  const flip = props.flip ? ` translate(${props.size} 0) scale(-1 1)` : '';
  return <G transform={`translate(${props.x} ${props.y})${flip} scale(${s})`}>{props.children}</G>;
}

/** Hand draws a simple open hand, raised to wave. */
export function Hand(props: { x: number; y: number; rotate?: number; color?: string }) {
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

/** Sparkle adds a twinkle for delight; the refined look leaves it out as decoration. */
export function Sparkle(props: { x: number; y: number; r?: number; color?: string }) {
  const refined = useThemeStyle() === ThemeStyle.Refined;
  const r = props.r ?? 6;
  if (refined) return null;
  return (
    <Path
      d={`M${props.x} ${props.y - r} Q${props.x} ${props.y} ${props.x + r} ${props.y} Q${props.x} ${props.y} ${props.x} ${props.y + r} Q${props.x} ${props.y} ${props.x - r} ${props.y} Q${props.x} ${props.y} ${props.x} ${props.y - r} Z`}
      fill={props.color ?? COLORS.gold}
    />
  );
}

export function Bubble(props: { x: number; y: number; w: number; label: string; color?: string; hanzi?: boolean }) {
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
export function NumberScene(props: { n: number }) {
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
export function Cake(props: { x: number; y: number }) {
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
export function CalendarPage(props: { month: string; day: string; highlight: 'month' | 'day' | 'none' }) {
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
export function DayStrip(props: { count: number; active: number | null; labels?: readonly string[]; tint?: string }) {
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
export type ClockPart = 'hour' | 'minute' | 'half' | 'none';

/** Clock draws an analogue clock at the given time, colouring the part the word is about. */
export function Clock(props: { hour: number; minute: number; part: ClockPart; cx?: number; cy?: number; r?: number }) {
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
export function SkyScene(props: { afternoon: boolean }) {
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
export function School(props: { x: number; y: number }) {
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
export function House(props: { x: number; y: number; scale?: number; heart?: boolean }) {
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
export function MapPin(props: { x: number; y: number; question?: boolean }) {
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
export function MapBackdrop() {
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
export function Pointer(props: { x: number; y: number; flip?: boolean }) {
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
export function SizePair(props: { highlight: 'big' | 'small' }) {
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
export function Bowl(props: { x: number; y: number; rice?: boolean; chopsticks?: boolean; fill?: string }) {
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
export function Cup(props: { x: number; y: number; drink: 'tea' | 'water'; scale?: number }) {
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
export function Apple(props: { x: number; y: number; r?: number }) {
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
export function MoneyCoin(props: { x: number; y: number; label: string; r?: number }) {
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
export function Banknote(props: { x: number; y: number; label: string; rotate?: number }) {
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
