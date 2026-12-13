import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK1_U18_WORDS } from '../../content/vocab/hsk1-u18';
import { COLORS, FONT } from '../../theme';
import { FamilyArt, FamilyMember, LiArt, RinaArt, WangArt } from '../characters';
import { Bowl, CalendarPage, Cup, DayStrip, INK, Place, School, Sparkle } from '../sceneKit';

const YEARS = ['2025', '2026', '2027'] as const;

/** YearStrip draws last, this and next year as three cards, with one lifted and marked. */
function YearStrip(props: { active: number }) {
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      {YEARS.map((label, i) => {
        const on = i === props.active;
        const x = 8 + i * 50;
        return (
          <G key={label}>
            <Rect
              x={x}
              y={on ? 34 : 44}
              width={44}
              height={on ? 56 : 44}
              rx={6}
              fill={on ? COLORS.red : '#fff'}
              stroke={INK}
              strokeWidth={1.8}
            />
            <SvgText
              x={x + 22}
              y={72}
              fontSize={13}
              fontWeight="900"
              fill={on ? '#fff' : COLORS.muted}
              textAnchor="middle"
              fontFamily={FONT.ui}
            >
              {label}
            </SvgText>
          </G>
        );
      })}
      <Path
        d={`M${8 + props.active * 50 + 15} 14 l7 10 l7 -10 Z`}
        fill={COLORS.red}
        stroke={INK}
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
    </G>
  );
}

/** Timeline draws a past-now-future line with a highlighted dot on one side, for 上次 and 下次. */
function Timeline(props: { side: 'past' | 'next' }) {
  const x = props.side === 'past' ? 36 : 124;
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Path d="M14 70 h132" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Circle cx={80} cy={70} r={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Circle cx={36} cy={70} r={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Circle cx={124} cy={70} r={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Circle cx={x} cy={70} r={14} fill={COLORS.gold} stroke={INK} strokeWidth={2.4} />
      <Path
        d={props.side === 'past' ? 'M72 46 q-18 -18 -34 4' : 'M88 46 q18 -18 34 4'}
        stroke={COLORS.red}
        strokeWidth={3.4}
        fill="none"
        strokeLinecap="round"
      />
      <Path
        d={props.side === 'past' ? 'M32 42 l6 10 l8 -6' : 'M128 42 l-6 10 l-8 -6'}
        stroke={COLORS.red}
        strokeWidth={3.4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <SvgText x={80} y={98} fontSize={12} fontWeight="800" fill={COLORS.muted} textAnchor="middle" fontFamily={FONT.ui}>
        now
      </SvgText>
    </G>
  );
}

/** Steps draws three numbered badges along a path with one of them lit, for 先 and 最后. */
function Steps(props: { active: 0 | 2 }) {
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Path d="M30 76 h100" stroke={COLORS.lineEdge} strokeWidth={6} strokeLinecap="round" strokeDasharray="2 12" />
      {[30, 80, 130].map((x, i) => {
        const on = i === props.active;
        return (
          <G key={x}>
            <Circle cx={x} cy={76} r={on ? 22 : 14} fill={on ? COLORS.gold : '#fff'} stroke={INK} strokeWidth={2} />
            <SvgText
              x={x}
              y={on ? 84 : 81}
              fontSize={on ? 22 : 14}
              fontWeight="900"
              fill={on ? INK : COLORS.muted}
              textAnchor="middle"
              fontFamily={FONT.ui}
            >
              {i + 1}
            </SvgText>
          </G>
        );
      })}
      {props.active === 2 ? (
        <G>
          <Path d="M130 52 v-36" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
          <Path d="M130 16 h18 l-5 6 l5 6 h-18 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
        </G>
      ) : (
        <Sparkle x={30} y={34} r={8} />
      )}
    </G>
  );
}

/** HalfDisc draws a round shape with its left half filled, for words built on 半. */
function HalfDisc(props: { color: string; label?: string }) {
  return (
    <G>
      <Circle cx={80} cy={62} r={42} fill="#fff" stroke={INK} strokeWidth={2.4} strokeDasharray="6 5" />
      <Path d="M80 20 A42 42 0 0 0 80 104 Z" fill={props.color} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      {props.label && (
        <SvgText x={104} y={68} fontSize={14} fontWeight="900" fill={COLORS.muted} textAnchor="middle" fontFamily={FONT.ui}>
          {props.label}
        </SvgText>
      )}
    </G>
  );
}

/** Bag draws a shopping bag with handles. */
function Bag(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M10 0 v-8 a10 10 0 0 1 20 0 v8" stroke={INK} strokeWidth={2.6} fill="none" />
      <Rect x={0} y={0} width={40} height={44} rx={3} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
    </G>
  );
}

/** Steam draws two wavy steam lines rising from x,y. */
function Steam(props: { x: number; y: number }) {
  return (
    <Path
      d={`M${props.x} ${props.y} q-6 -8 0 -16 M${props.x + 12} ${props.y} q-6 -8 0 -16`}
      stroke={COLORS.muted}
      strokeWidth={2.4}
      fill="none"
      strokeLinecap="round"
    />
  );
}

/** Pan draws a frying pan seen from the side, handle to the right. */
function Pan(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M0 0 h48 q-2 14 -24 14 q-22 0 -24 -14 Z" fill={INK} />
      <Path d="M46 4 h22" stroke="#8B5A2B" strokeWidth={6} strokeLinecap="round" />
      <Path d="M10 -2 q6 -6 12 0 q6 -6 12 0" stroke={COLORS.jade} strokeWidth={4} fill="none" strokeLinecap="round" />
    </G>
  );
}

/** HSK1_U18_SCENES draws every word taught in HSK 1 unit 18. */
export const HSK1_U18_SCENES: Record<keyof typeof HSK1_U18_WORDS, () => ReactNode> = {
  年: () => <CalendarPage month="2026" day="365" highlight="month" />,
  去年: () => <YearStrip active={0} />,
  明年: () => <YearStrip active={2} />,
  了: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.jadeSoft} />
      <Place x={2} y={22} size={88}>
        <RinaArt />
      </Place>
      <Bag x={92} y={58} />
      <Circle cx={128} cy={36} r={16} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M120 36 l6 6 l11 -12" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  没: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.badSoft} />
      <Place x={2} y={22} size={88}>
        <RinaArt />
      </Place>
      <Bag x={96} y={58} />
      <Path d="M88 44 l56 66 M144 44 l-56 66" stroke={COLORS.bad} strokeWidth={6} strokeLinecap="round" />
    </G>
  ),

  新年: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#2B2A55" />
      {[
        [40, 34, COLORS.gold],
        [118, 28, COLORS.red],
        [86, 54, COLORS.sky],
      ].map(([x, y, c]) => (
        <G key={`${x}`}>
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i * Math.PI) / 4;
            const cx = Number(x);
            const cy = Number(y);
            return (
              <Path
                key={i}
                d={`M${cx + Math.cos(a) * 6} ${cy + Math.sin(a) * 6} L${cx + Math.cos(a) * 18} ${cy + Math.sin(a) * 18}`}
                stroke={String(c)}
                strokeWidth={3}
                strokeLinecap="round"
              />
            );
          })}
        </G>
      ))}
      <SvgText x={80} y={104} fontSize={26} fontWeight="900" fill={COLORS.gold} textAnchor="middle" fontFamily={FONT.ui}>
        2027
      </SvgText>
      <Sparkle x={20} y={80} r={5} />
      <Sparkle x={142} y={74} r={5} />
    </G>
  ),
  前天: () => <DayStrip count={5} active={0} labels={['前', '昨', '今', '明', '后']} />,
  后天: () => <DayStrip count={5} active={4} labels={['前', '昨', '今', '明', '后']} />,
  半年: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      {Array.from({ length: 12 }, (_, i) => {
        const x = 14 + (i % 6) * 23;
        const y = 24 + Math.floor(i / 6) * 40;
        const on = i < 6;
        return (
          <G key={i}>
            <Rect x={x} y={y} width={19} height={32} rx={4} fill={on ? COLORS.sky : '#fff'} stroke={INK} strokeWidth={1.6} />
            <SvgText
              x={x + 9.5}
              y={y + 21}
              fontSize={11}
              fontWeight="900"
              fill={on ? '#fff' : COLORS.muted}
              textAnchor="middle"
              fontFamily={FONT.ui}
            >
              {i + 1}
            </SvgText>
          </G>
        );
      })}
      <Path d="M14 18 h134" stroke={COLORS.sky} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  一半: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.goldSoft} />
      <HalfDisc color={COLORS.flame} />
    </G>
  ),

  过: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Place x={0} y={30} size={84}>
        <RinaArt />
      </Place>
      <Circle cx={70} cy={44} r={4} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Circle cx={80} cy={34} r={6} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Rect x={84} y={6} width={68} height={56} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path
        d="M94 44 h48 M100 44 v-14 h36 v14 M96 30 l22 -14 l22 14 Z"
        fill={COLORS.red}
        stroke={INK}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <Circle cx={142} cy={56} r={11} fill={COLORS.jade} stroke={INK} strokeWidth={1.8} />
      <Path d="M137 56 l4 4 l7 -8" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  次: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      {[34, 80, 126].map((x, i) => (
        <G key={x}>
          <Circle cx={x} cy={58} r={20} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
          <Path
            d={`M${x - 9} 58 l6 7 l12 -14`}
            stroke="#fff"
            strokeWidth={4}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <SvgText x={x} y={102} fontSize={16} fontWeight="900" fill={COLORS.muted} textAnchor="middle" fontFamily={FONT.ui}>
            {i + 1}
          </SvgText>
        </G>
      ))}
    </G>
  ),
  上次: () => <Timeline side="past" />,
  下次: () => <Timeline side="next" />,
  半天: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#FFE3C2" />
      <HalfDisc color={COLORS.gold} />
      <Path d="M80 62 V28 M80 62 l20 12" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
      <Circle cx={80} cy={62} r={4} fill={INK} />
    </G>
  ),

  正在: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.redSoft} />
      <Place x={0} y={22} size={90}>
        <FamilyArt member={FamilyMember.Mum} />
      </Place>
      <Pan x={78} y={74} />
      <Steam x={96} y={60} />
      <Circle cx={122} cy={22} r={5} fill={COLORS.red} />
      <Circle cx={136} cy={22} r={5} fill={COLORS.red} opacity={0.6} />
      <Circle cx={150} cy={22} r={5} fill={COLORS.red} opacity={0.3} />
    </G>
  ),
  正: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.skySoft} />
      <Place x={4} y={20} size={88}>
        <LiArt />
      </Place>
      <Cup x={96} y={56} drink="tea" />
      <Circle cx={120} cy={22} r={5} fill={COLORS.sky} />
      <Circle cx={134} cy={22} r={5} fill={COLORS.sky} opacity={0.6} />
      <Circle cx={148} cy={22} r={5} fill={COLORS.sky} opacity={0.3} />
    </G>
  ),
  着: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.jadeSoft} />
      <Place x={4} y={20} size={88}>
        <WangArt />
      </Place>
      <Cup x={98} y={58} drink="tea" />
      <Path d="M108 34 a20 20 0 1 1 30 18" stroke={COLORS.jade} strokeWidth={3.4} fill="none" strokeLinecap="round" />
      <Path
        d="M134 44 l4 9 l9 -3"
        stroke={COLORS.jade}
        strokeWidth={3.4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  ),
  一边: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Place x={36} y={22} size={88}>
        <LiArt />
      </Place>
      <G transform="translate(8 66) scale(0.6)">
        <Bowl x={0} y={0} rice chopsticks />
      </G>
      <Cup x={122} y={66} drink="tea" scale={0.8} />
      <SvgText x={80} y={20} fontSize={20} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        +
      </SvgText>
    </G>
  ),
  星期日: () => <CalendarPage month="SUN" day="7" highlight="day" />,

  日: () => <CalendarPage month="AUG" day="17" highlight="day" />,
  日期: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Rect x={24} y={22} width={112} height={78} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M36 38 h40 M36 86 h88" stroke={COLORS.lineEdge} strokeWidth={4} strokeLinecap="round" />
      <Rect x={34} y={52} width={92} height={24} rx={4} fill={COLORS.goldSoft} stroke={COLORS.gold} strokeWidth={2.4} />
      <SvgText x={80} y={69} fontSize={14} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        2026-08-17
      </SvgText>
    </G>
  ),
  先: () => <Steps active={0} />,
  最后: () => <Steps active={2} />,
  就: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <G transform="translate(86 44) scale(0.75)">
        <School x={0} y={0} />
      </G>
      <Place x={14} y={40} size={72}>
        <LiArt />
      </Place>
      <Path d="M6 76 h16 M2 88 h18 M8 100 h12" stroke={COLORS.sky} strokeWidth={3.4} strokeLinecap="round" />
      <Path
        d="M30 8 l-8 16 h10 l-6 14 l16 -20 h-10 l6 -10 Z"
        fill={COLORS.gold}
        stroke={INK}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
    </G>
  ),
};
