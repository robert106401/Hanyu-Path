import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK2_U11_WORDS } from '../../content/vocab/hsk2-u11';
import { COLORS, FONT } from '../../theme';
import { FamilyArt, FamilyMember, LiArt, RinaArt } from '../characters';
import { Bowl, Clock, DayStrip, House, INK, MapBackdrop, MapPin, Place, School, Sparkle } from '../sceneKit';

/** RedLantern draws a hanging festival lantern with a tassel. */
function RedLantern(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M0 -14 V0" stroke={INK} strokeWidth={1.6} />
      <Rect x={-8} y={-2} width={16} height={5} rx={2} fill={COLORS.goldEdge} />
      <Ellipse cx={0} cy={20} rx={18} ry={17} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Path d="M0 3 Q-11 20 0 37 M0 3 Q11 20 0 37" stroke={COLORS.redEdge} strokeWidth={1.6} fill="none" />
      <Rect x={-8} y={36} width={16} height={5} rx={2} fill={COLORS.goldEdge} />
      <Path d="M-3 41 V54 M0 41 V56 M3 41 V54" stroke={COLORS.gold} strokeWidth={1.8} strokeLinecap="round" />
    </G>
  );
}

/** Dumpling draws one crescent-shaped jiaozi. */
function Dumpling(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M0 10 Q2 -8 14 -8 Q26 -8 28 10 Z" fill="#FFF8EA" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Path d="M6 -2 l2 4 M12 -6 l1 4 M18 -6 l-1 4 M23 -2 l-2 4" stroke={INK} strokeWidth={1.2} strokeLinecap="round" />
    </G>
  );
}

/** Contrast shows a good point and a bad point joined by a turning arrow: the shape of "but". */
function Contrast(props: { tint: string }) {
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.tint} />
      <Circle cx={40} cy={60} r={28} fill={COLORS.jadeSoft} stroke={COLORS.jade} strokeWidth={4} />
      <Path
        d="M27 60 l9 9 l17 -19"
        stroke={COLORS.jade}
        strokeWidth={6}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx={120} cy={60} r={28} fill={COLORS.badSoft} stroke={COLORS.bad} strokeWidth={4} />
      <Path d="M108 48 l24 24 M132 48 l-24 24" stroke={COLORS.bad} strokeWidth={6} strokeLinecap="round" />
      <Path d="M62 34 Q80 14 98 34" stroke={INK} strokeWidth={3.4} fill="none" strokeLinecap="round" />
      <Path d="M90 32 l8 2 l1 -8" stroke={INK} strokeWidth={3.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  );
}

/** HSK2_U11_SCENES draws every word taught in HSK 2 unit 11 (time and experiences). */
export const HSK2_U11_SCENES: Record<keyof typeof HSK2_U11_WORDS, () => ReactNode> = {
  过年: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.redSoft} />
      <RedLantern x={28} y={18} />
      <RedLantern x={132} y={18} />
      <Bowl x={48} y={60} />
      <Dumpling x={52} y={66} />
      <Dumpling x={78} y={64} />
      <Sparkle x={80} y={24} r={8} />
      <Sparkle x={60} y={36} r={5} color={COLORS.red} />
      <Sparkle x={102} y={36} r={5} color={COLORS.red} />
    </G>
  ),
  过: () => (
    <G>
      <DayStrip count={7} active={6} tint={COLORS.jade} />
      <Place x={58} y={2} size={44}>
        <RinaArt />
      </Place>
      <Path d="M20 106 h120" stroke={COLORS.jade} strokeWidth={5} strokeLinecap="round" />
      <Path
        d="M132 98 l10 8 l-10 8"
        stroke={COLORS.jade}
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  ),
  时: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <School x={8} y={36} />
      <Clock hour={8} minute={0} part="hour" cx={124} cy={58} r={30} />
    </G>
  ),
  周: () => (
    <G>
      <DayStrip count={7} active={null} labels={['一', '二', '三', '四', '五', '六', '日']} />
    </G>
  ),
  开始: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Path d="M40 108 V20" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Path d="M40 22 h40 l-8 12 l8 12 h-40 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M30 108 h20" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Place x={56} y={36} size={70}>
        <LiArt />
      </Place>
      <Path d="M112 88 h36" stroke={COLORS.jade} strokeWidth={6} strokeLinecap="round" />
      <Path
        d="M140 80 l10 8 l-10 8"
        stroke={COLORS.jade}
        strokeWidth={6}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  ),
  过_guo: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.paper} />
      <MapBackdrop />
      <MapPin x={110} y={26} />
      <Circle cx={128} cy={78} r={14} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M121 78 l5 5 l9 -10" stroke="#fff" strokeWidth={3.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M30 96 Q60 40 104 44" stroke={COLORS.red} strokeWidth={3} strokeDasharray="6 6" fill="none" />
      <Place x={8} y={56} size={50}>
        <RinaArt />
      </Place>
    </G>
  ),
  次: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      {[0, 1, 2].map((i) => (
        <G key={i}>
          <Rect
            x={18 + i * 44}
            y={34}
            width={36}
            height={52}
            rx={8}
            fill={i < 2 ? '#fff' : COLORS.locked}
            stroke={INK}
            strokeWidth={2}
          />
          {i < 2 && (
            <Path
              d={`M${28 + i * 44} 60 l6 7 l12 -14`}
              stroke={COLORS.jade}
              strokeWidth={5}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          <SvgText x={36 + i * 44} y={106} fontSize={16} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
            {i + 1}
          </SvgText>
        </G>
      ))}
    </G>
  ),
  正: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Place x={4} y={20} size={90}>
        <FamilyArt member={FamilyMember.Mum} />
      </Place>
      <Rect x={90} y={72} width={60} height={10} rx={3} fill="#8B5A2B" />
      <Bowl x={92} y={42} fill="#F7A23B" />
      <Path
        d="M108 34 q-6 -10 0 -18 M122 34 q-6 -10 0 -18 M136 34 q-6 -10 0 -18"
        stroke={COLORS.muted}
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
      />
      <Circle cx={22} cy={22} r={6} fill={COLORS.bad} />
      <Circle cx={22} cy={22} r={11} fill="none" stroke={COLORS.bad} strokeWidth={2} />
    </G>
  ),
  就: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <G transform="translate(4 34) scale(0.8)">
        <School x={0} y={0} />
      </G>
      <House x={98} y={40} scale={0.72} heart />
      <Path d="M70 84 h34" stroke={COLORS.flame} strokeWidth={6} strokeLinecap="round" />
      <Path
        d="M96 76 l10 8 l-10 8"
        stroke={COLORS.flame}
        strokeWidth={6}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M74 66 h18 M70 100 h16" stroke={COLORS.flame} strokeWidth={3} strokeLinecap="round" opacity={0.6} />
      <Sparkle x={86} y={22} r={8} />
    </G>
  ),
  但是: () => <Contrast tint={COLORS.goldSoft} />,
  但: () => (
    <G>
      <Contrast tint={COLORS.skySoft} />
      <Line
        x1={24}
        y1={104}
        x2={136}
        y2={104}
        stroke={COLORS.muted}
        strokeWidth={3}
        strokeDasharray="2 6"
        strokeLinecap="round"
      />
    </G>
  ),
  虽然: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#E4E8EF" />
      <Path
        d="M30 40 a16 16 0 0 1 28 -12 a20 20 0 0 1 38 6 a14 14 0 0 1 2 28 h-64 a12 12 0 0 1 -4 -22 Z"
        fill="#fff"
        stroke={INK}
        strokeWidth={2}
      />
      {[40, 56, 72, 88].map((x) => (
        <Path key={x} d={`M${x} 70 l-4 10`} stroke={COLORS.sky} strokeWidth={3} strokeLinecap="round" />
      ))}
      <Place x={84} y={30} size={84}>
        <RinaArt />
      </Place>
      <Sparkle x={150} y={30} r={7} />
    </G>
  ),
};
