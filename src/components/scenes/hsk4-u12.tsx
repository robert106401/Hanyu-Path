import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { WordId } from '../../content/words';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { CalendarPage, INK, MapPin, Place, Sparkle } from '../sceneKit';

/** Backdrop fills the 160×120 picture box with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.skySoft} />;
}

/** Sun draws a round sun with short rays. */
function Sun(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 12;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path
        d={`M0 ${-r - 8} v6 M0 ${r + 2} v6 M${-r - 8} 0 h6 M${r + 2} 0 h6`}
        stroke={COLORS.flame}
        strokeWidth={2.4}
        strokeLinecap="round"
      />
      <Circle r={r} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** Suitcase draws a rolling travel case. */
function Suitcase(props: { x: number; y: number; color?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M10 0 v-12 h12 v12" stroke={INK} strokeWidth={2.4} fill="none" />
      <Rect x={0} y={0} width={32} height={42} rx={5} fill={props.color ?? COLORS.red} stroke={INK} strokeWidth={1.8} />
      <Path d="M10 6 v30 M22 6 v30" stroke="rgba(0,0,0,0.2)" strokeWidth={2} />
      <Circle cx={6} cy={45} r={3} fill={INK} />
      <Circle cx={26} cy={45} r={3} fill={INK} />
    </G>
  );
}

/** Beach draws sea and sand with a palm tree. */
function Beach() {
  return (
    <G>
      <Rect x={0} y={60} width={160} height={30} fill={COLORS.sky} />
      <Path d="M0 90 q80 -12 160 0 v30 h-160 Z" fill="#F7D99A" />
      <Path d="M126 104 q-4 -30 4 -46" stroke="#8A5A2B" strokeWidth={5} fill="none" />
      <Path
        d="M130 58 q-20 -10 -30 4 M130 58 q20 -10 28 6 M130 58 q-6 -16 -20 -18 M130 58 q8 -18 22 -16"
        stroke={COLORS.jade}
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
      />
    </G>
  );
}

/** Region draws a blob map split in four with one part coloured. */
function Region(props: { part: 'n' | 's' | 'e' | 'w' }) {
  const fill = (p: string) => (p === props.part ? COLORS.red : '#fff');
  return (
    <G>
      <Path d="M80 60 L44 30 Q80 6 116 30 Z" fill={fill('n')} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Path d="M80 60 L116 30 Q146 60 116 90 Z" fill={fill('e')} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Path d="M80 60 L116 90 Q80 114 44 90 Z" fill={fill('s')} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Path d="M80 60 L44 90 Q14 60 44 30 Z" fill={fill('w')} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
    </G>
  );
}

/** Sheet draws a paper form with a few lines; filled lines show writing. */
function Sheet(props: { x: number; y: number; filled?: number; title?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={64} height={84} rx={4} fill="#fff" stroke={INK} strokeWidth={1.8} />
      {props.title ? (
        <SvgText x={32} y={18} fontSize={12} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.hanzi}>
          {props.title}
        </SvgText>
      ) : null}
      {[30, 44, 58, 72].map((y, i) => (
        <G key={y}>
          <Path d={`M8 ${y} h48`} stroke={COLORS.line} strokeWidth={2} />
          {i < (props.filled ?? 0) ? (
            <Path d={`M10 ${y - 3} q6 -4 12 0 t12 0 t10 0`} stroke={COLORS.sky} strokeWidth={2} fill="none" />
          ) : null}
        </G>
      ))}
    </G>
  );
}

/** Pen draws a pen held at an angle. */
function Pen(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(35)`}>
      <Rect x={-4} y={-30} width={8} height={30} rx={2} fill={COLORS.sky} stroke={INK} strokeWidth={1.4} />
      <Path d="M-4 0 l4 8 l4 -8 Z" fill={INK} />
    </G>
  );
}

/** Hotel draws a hotel block with a sign. */
function Hotel(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={14} width={70} height={76} fill="#F1E3CF" stroke={INK} strokeWidth={1.8} />
      <Rect x={10} y={0} width={50} height={16} rx={3} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <SvgText x={35} y={12} fontSize={10} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.ui}>
        HOTEL
      </SvgText>
      {[24, 42, 60].map((y) => (
        <G key={y}>
          <Rect x={8} y={y} width={14} height={12} fill="#BFE3FA" />
          <Rect x={28} y={y} width={14} height={12} fill="#BFE3FA" />
          <Rect x={48} y={y} width={14} height={12} fill="#BFE3FA" />
        </G>
      ))}
      <Rect x={27} y={76} width={16} height={14} fill="#C98A4B" />
    </G>
  );
}

/** Flag draws a guide's small triangular flag on a pole. */
function Flag(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={3} height={56} fill={INK} />
      <Path d="M3 0 l28 9 l-28 9 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
    </G>
  );
}

/** Pagoda draws a small tiered tower as a sightseeing landmark. */
function Pagoda(props: { x: number; y: number; s?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.s ?? 1})`}>
      <Path d="M-22 0 h44 l-8 -8 h-28 Z M-18 -8 v-16 h36 v16" fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Path d="M-20 -24 h40 l-8 -8 h-24 Z M-14 -32 v-14 h28 v14" fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Path d="M-16 -46 h32 l-16 -14 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
    </G>
  );
}

/** Cross draws a red ✕. */
function Cross(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 12;
  return (
    <Path
      d={`M${props.x - r} ${props.y - r} l${2 * r} ${2 * r} M${props.x + r} ${props.y - r} l${-2 * r} ${2 * r}`}
      stroke={COLORS.red}
      strokeWidth={5}
      strokeLinecap="round"
    />
  );
}

export const HSK4_U12_SCENES: Partial<Record<WordId, () => ReactNode>> = {
  暑假: () => (
    <G>
      <Backdrop />
      <Beach />
      <Sun x={34} y={28} />
      <Suitcase x={62} y={50} />
    </G>
  ),
  度假: () => (
    <G>
      <Backdrop />
      <Beach />
      <Sun x={28} y={26} />
      <Place x={40} y={36} size={66}>
        <LiArt />
      </Place>
      <Path d="M34 104 l20 -20 M30 84 q24 -20 48 0 Z" stroke={INK} strokeWidth={1.6} fill={COLORS.red} />
    </G>
  ),
  旅行: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={8} y={34} size={76}>
        <RinaArt />
      </Place>
      <Suitcase x={86} y={62} />
      <Path d="M100 30 q20 -20 50 -10" stroke={INK} strokeWidth={1.6} strokeDasharray="4 4" fill="none" />
      <Path d="M140 14 l12 6 l-12 6 l2 -6 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.2} />
    </G>
  ),
  旅馆: () => (
    <G>
      <Backdrop />
      <Hotel x={44} y={16} />
      <Rect x={0} y={106} width={160} height={14} fill="#D8D2C8" />
    </G>
  ),
  入住: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={70} y={60} width={80} height={44} rx={4} fill="#C98A4B" stroke={INK} strokeWidth={1.8} />
      <Place x={4} y={34} size={70}>
        <RinaArt />
      </Place>
      <Suitcase x={72} y={70} color={COLORS.sky} />
      <Rect x={112} y={44} width={30} height={16} rx={3} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Circle cx={127} cy={40} r={4} fill={COLORS.gold} stroke={INK} strokeWidth={1.2} />
      <Path d="M112 80 h28 M112 90 h20" stroke="#8A5A2B" strokeWidth={2} />
    </G>
  ),
  订: () => (
    <G>
      <Backdrop />
      <Rect x={50} y={10} width={60} height={100} rx={10} fill={INK} />
      <Rect x={55} y={20} width={50} height={78} rx={4} fill="#fff" />
      <Rect x={62} y={28} width={36} height={22} rx={3} fill="#BFE3FA" />
      <Path d="M66 46 v-10 h28 v10" stroke={INK} strokeWidth={1.2} fill="none" />
      <Rect x={62} y={76} width={36} height={14} rx={7} fill={COLORS.jade} />
      <Path d="M72 83 l4 4 l10 -8" stroke="#fff" strokeWidth={2} fill="none" />
      <Path d="M64 58 h32 M64 66 h22" stroke={COLORS.line} strokeWidth={2} />
    </G>
  ),
  导游: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={22} y={34} size={80}>
        <LiArt />
      </Place>
      <Flag x={98} y={22} />
      <Path d="M80 76 l18 -24" stroke="#F1C9A5" strokeWidth={6} strokeLinecap="round" />
      <Pagoda x={138} y={104} s={0.6} />
    </G>
  ),
  景点: () => (
    <G>
      <Backdrop />
      <Rect x={0} y={96} width={160} height={24} fill="#9AD9A8" />
      <Pagoda x={80} y={96} s={1.2} />
      <MapPin x={124} y={22} />
      <Sparkle x={30} y={30} r={7} />
    </G>
  ),
  景区: () => (
    <G>
      <Backdrop />
      <Path d="M0 80 l30 -40 l24 26 l26 -40 l34 48 l20 -20 l26 26 v40 h-160 Z" fill="#9AD9A8" stroke={INK} strokeWidth={1.4} />
      <Rect x={0} y={96} width={160} height={24} fill={COLORS.sky} />
      <Pagoda x={44} y={96} s={0.6} />
      <Pagoda x={118} y={96} s={0.5} />
      <Rect x={60} y={6} width={40} height={22} rx={4} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Path d="M68 18 h24" stroke="#fff" strokeWidth={3} />
    </G>
  ),
  目的地: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M20 100 q30 -20 50 -10 t40 -30 t24 -30" stroke={INK} strokeWidth={2.4} strokeDasharray="6 5" fill="none" />
      <Circle cx={20} cy={100} r={6} fill={COLORS.sky} stroke={INK} strokeWidth={1.4} />
      <MapPin x={134} y={16} />
      <Sparkle x={150} y={60} r={6} />
    </G>
  ),
  时间表: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={22} y={14} width={116} height={92} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={22} y={14} width={116} height={18} rx={6} fill={COLORS.sky} />
      {[42, 60, 78, 96].map((y, i) => (
        <G key={y}>
          <SvgText x={38} y={y + 4} fontSize={11} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
            {`${8 + i * 2}:00`}
          </SvgText>
          <Rect
            x={56}
            y={y - 6}
            width={20 + i * 14}
            height={10}
            rx={3}
            fill={[COLORS.red, COLORS.jade, COLORS.gold, COLORS.flame][i]}
          />
        </G>
      ))}
    </G>
  ),
  提前: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <CalendarPage month="6月" day="1" highlight="day" />
      <Path d="M140 60 h-12 M134 54 l-8 6 l8 6" stroke={COLORS.jade} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Circle cx={22} cy={30} r={12} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Path d="M22 30 v-7 M22 30 l5 3" stroke={INK} strokeWidth={1.8} strokeLinecap="round" />
    </G>
  ),
  推迟: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={14} y={30} width={44} height={50} rx={6} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <SvgText x={36} y={66} fontSize={22} fontWeight="900" fill={COLORS.muted} textAnchor="middle" fontFamily={FONT.ui}>
        10
      </SvgText>
      <Path d="M64 56 h22 M78 48 l8 8 l-8 8" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Rect x={94} y={30} width={44} height={50} rx={6} fill="#fff" stroke={COLORS.red} strokeWidth={2.4} />
      <SvgText x={116} y={66} fontSize={22} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        11
      </SvgText>
      <Path d="M30 98 q4 -8 8 0 M46 102 q4 -8 8 0" stroke={COLORS.sky} strokeWidth={2.4} fill="none" />
    </G>
  ),
  取消: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Rect x={36} y={30} width={88} height={60} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M36 50 h88" stroke={INK} strokeWidth={1.4} strokeDasharray="4 3" />
      <Path d="M48 66 h40 M48 78 h28" stroke={COLORS.line} strokeWidth={3} />
      <Cross x={80} y={60} r={22} />
    </G>
  ),
  填写: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Sheet x={48} y={18} filled={2} />
      <Pen x={110} y={62} />
    </G>
  ),
  申请: () => (
    <G>
      <Backdrop />
      <Sheet x={30} y={18} filled={4} title="申请" />
      <Path d="M100 60 h20 M112 52 l8 8 l-8 8" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Rect x={124} y={40} width={28} height={40} rx={4} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      <Path d="M130 50 h16 M130 58 h12" stroke="#fff" strokeWidth={2} />
    </G>
  ),
  材料: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Sheet x={30} y={30} />
      <Sheet x={46} y={22} filled={2} />
      <Sheet x={62} y={14} filled={4} />
      <Rect
        x={130}
        y={20}
        width={14}
        height={30}
        rx={3}
        fill={COLORS.red}
        stroke={INK}
        strokeWidth={1.4}
        transform="rotate(20 137 35)"
      />
    </G>
  ),
  资料: () => (
    <G>
      <Backdrop />
      <Rect x={20} y={20} width={96} height={68} rx={6} fill={INK} />
      <Rect x={26} y={26} width={84} height={56} rx={3} fill="#fff" />
      <Rect x={32} y={32} width={30} height={22} fill="#BFE3FA" />
      <Path d="M68 36 h36 M68 46 h30 M32 62 h72 M32 72 h60" stroke={COLORS.line} strokeWidth={3} />
      <Rect x={10} y={88} width={116} height={8} rx={3} fill="#9C97A6" />
      <Circle cx={134} cy={40} r={12} fill="none" stroke={INK} strokeWidth={3} />
      <Path d="M142 48 l10 10" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    </G>
  ),
  详细: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={30} y={14} width={80} height={94} rx={4} fill="#fff" stroke={INK} strokeWidth={1.8} />
      {[26, 34, 42, 50, 58, 66, 74, 82, 90, 98].map((y) => (
        <Path key={y} d={`M38 ${y} h${y % 16 ? 64 : 50}`} stroke={COLORS.muted} strokeWidth={1.6} />
      ))}
      <Circle cx={116} cy={66} r={18} fill="rgba(191,227,250,0.6)" stroke={INK} strokeWidth={3} />
      <Path d="M128 80 l14 14" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    </G>
  ),
  北部: () => (
    <G>
      <Backdrop />
      <Region part="n" />
      <SvgText x={150} y={20} fontSize={14} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        N
      </SvgText>
    </G>
  ),
  南部: () => (
    <G>
      <Backdrop />
      <Region part="s" />
      <SvgText x={150} y={20} fontSize={14} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        S
      </SvgText>
    </G>
  ),
  东部: () => (
    <G>
      <Backdrop />
      <Region part="e" />
      <SvgText x={150} y={20} fontSize={14} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        E
      </SvgText>
    </G>
  ),
  西部: () => (
    <G>
      <Backdrop />
      <Region part="w" />
      <SvgText x={150} y={20} fontSize={14} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        W
      </SvgText>
    </G>
  ),
  不过: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Pagoda x={50} y={92} s={0.9} />
      <Path d="M40 24 l6 6 l12 -14" stroke={COLORS.jade} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Path d="M90 30 v60" stroke={INK} strokeWidth={2} strokeDasharray="4 4" />
      {[108, 120, 132, 144, 114, 126, 138].map((x, i) => (
        <Circle
          key={i}
          cx={x}
          cy={i < 4 ? 80 : 66}
          r={6}
          fill={[COLORS.red, COLORS.sky, COLORS.jade, COLORS.flame][i % 4]}
          stroke={INK}
          strokeWidth={1.2}
        />
      ))}
      <SvgText x={126} y={40} fontSize={22} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        !
      </SvgText>
    </G>
  ),
  定: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={26} y={20} width={108} height={80} rx={6} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <MapPin x={58} y={36} />
      <Path d="M86 56 l10 10 l20 -24" stroke={COLORS.jade} strokeWidth={6} fill="none" strokeLinecap="round" />
    </G>
  ),
  日期: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <CalendarPage month="7月" day="10" highlight="day" />
    </G>
  ),
  首都: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M10 100 v-30 h20 v-20 h16 v50 M114 100 v-44 h18 v-16 h18 v60" fill="#E2E7F0" stroke={INK} strokeWidth={1.6} />
      <Path d="M56 100 v-40 h48 v40 Z" fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Path d="M50 60 l30 -24 l30 24 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      <Path d="M80 36 v-22" stroke={INK} strokeWidth={2} />
      <Path d="M80 14 l16 5 l-16 5 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.2} />
      <Path d="M66 70 v30 M80 70 v30 M94 70 v30" stroke={INK} strokeWidth={2} />
      <Sparkle x={124} y={22} r={7} />
    </G>
  ),
  于是: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Sun x={30} y={50} r={16} />
      <Path d="M62 50 h28 M82 42 l8 8 l-8 8" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Rect x={98} y={60} width={56} height={40} rx={4} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      <Place x={104} y={22} size={46}>
        <LiArt />
      </Place>
      <Path d="M104 70 q6 -4 12 0 t12 0 t12 0" stroke="#fff" strokeWidth={2} fill="none" />
    </G>
  ),
  游玩: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={4} y={36} size={70}>
        <RinaArt />
      </Place>
      <Place x={60} y={36} size={70}>
        <LiArt />
      </Place>
      <Pagoda x={138} y={104} s={0.6} />
      <Sparkle x={70} y={22} r={7} />
      <Rect x={118} y={20} width={22} height={16} rx={3} fill={INK} />
      <Circle cx={129} cy={28} r={5} fill="#BFE3FA" />
    </G>
  ),
};
