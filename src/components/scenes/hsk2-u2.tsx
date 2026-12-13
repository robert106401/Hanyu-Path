import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK2_U2_WORDS } from '../../content/vocab/hsk2-u2';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt, WangArt } from '../characters';
import { Hand, INK, Place, Sparkle } from '../sceneKit';

/** TestPaper draws a sheet with ruled answer lines; children draw marks on top of it. */
function TestPaper(props: { x: number; y: number; w?: number; h?: number; children?: ReactNode }) {
  const w = props.w ?? 70;
  const h = props.h ?? 90;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={w} height={h} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      {[0, 1, 2, 3].map((i) => (
        <Path key={i} d={`M10 ${20 + i * 18} h${w - 20}`} stroke={COLORS.locked} strokeWidth={3} strokeLinecap="round" />
      ))}
      {props.children}
    </G>
  );
}

/** Pencil draws a yellow pencil lying at an angle. */
function Pencil(props: { x: number; y: number; rotate?: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0}) scale(${props.scale ?? 1})`}>
      <Rect x={0} y={0} width={10} height={60} rx={2} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Rect x={0} y={-8} width={10} height={9} rx={2} fill="#F49AA0" stroke={INK} strokeWidth={1.6} />
      <Path d="M0 60 l5 13 l5 -13 Z" fill="#F5D7A8" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Path d="M3.5 69 l1.5 4 l1.5 -4 Z" fill={INK} />
    </G>
  );
}

/** HeadThinking draws a profile head with a thought bubble; children fill the bubble. */
function HeadThinking(props: { children: ReactNode; bg: string }) {
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.bg} />
      <Place x={6} y={30} size={88}>
        <RinaArt />
      </Place>
      <Circle cx={92} cy={58} r={4} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Circle cx={100} cy={46} r={6} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Circle cx={124} cy={30} r={26} fill="#fff" stroke={INK} strokeWidth={2} />
      {props.children}
    </G>
  );
}

/** Backpack draws a school bag with a front pocket. */
function Backpack(props: { x: number; y: number; color: string; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M18 6 q12 -18 24 0" stroke={INK} strokeWidth={3} fill="none" />
      <Rect x={4} y={4} width={52} height={70} rx={16} fill={props.color} stroke={INK} strokeWidth={2.2} />
      <Rect x={12} y={40} width={36} height={26} rx={8} fill="#fff" opacity={0.35} stroke={INK} strokeWidth={1.6} />
      <Path d="M12 50 h36" stroke={INK} strokeWidth={1.4} />
      <Rect x={26} y={46} width={8} height={8} rx={2} fill={COLORS.gold} stroke={INK} strokeWidth={1.2} />
    </G>
  );
}

/** HSK2_U2_SCENES draws every word taught in HSK 2 unit 2 (study & exams). */
export const HSK2_U2_SCENES: Record<keyof typeof HSK2_U2_WORDS, () => ReactNode> = {
  考试: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <TestPaper x={24} y={18}>
        <SvgText x={52} y={16} fontSize={14} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
          100
        </SvgText>
      </TestPaper>
      <Pencil x={92} y={30} rotate={20} />
      <Circle cx={128} cy={84} r={20} fill="#fff" stroke={INK} strokeWidth={2.4} />
      <Path d="M128 72 v12 l8 6" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </G>
  ),
  考: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Place x={0} y={20} size={100}>
        <WangArt />
      </Place>
      <TestPaper x={88} y={20} w={56} h={76}>
        <SvgText x={28} y={50} fontSize={34} fontWeight="900" fill={COLORS.sky} textAnchor="middle" fontFamily={FONT.ui}>
          ?
        </SvgText>
      </TestPaper>
      <Hand x={86} y={84} rotate={90} color="#F1C9A5" />
    </G>
  ),
  准备: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Place x={0} y={22} size={96}>
        <RinaArt />
      </Place>
      <Rect x={94} y={20} width={54} height={80} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      {[0, 1, 2].map((i) => (
        <G key={i}>
          <Rect x={102} y={32 + i * 22} width={12} height={12} rx={2} fill="#fff" stroke={INK} strokeWidth={1.6} />
          {i < 2 && (
            <Path d={`M104 ${38 + i * 22} l3 4 l6 -8`} stroke={COLORS.jade} strokeWidth={3} fill="none" strokeLinecap="round" />
          )}
          <Path d={`M120 ${38 + i * 22} h20`} stroke={COLORS.locked} strokeWidth={3} strokeLinecap="round" />
        </G>
      ))}
    </G>
  ),
  题: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Rect x={30} y={10} width={100} height={100} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      {[0, 1, 2].map((i) => (
        <G key={i}>
          <SvgText x={42} y={36 + i * 28} fontSize={14} fontWeight="900" fill={INK} fontFamily={FONT.ui}>
            {`${i + 1}.`}
          </SvgText>
          <Path
            d={`M60 ${31 + i * 28} h56`}
            stroke={i === 1 ? COLORS.sky : COLORS.locked}
            strokeWidth={4}
            strokeLinecap="round"
          />
        </G>
      ))}
      <Circle cx={124} cy={64} r={14} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      <SvgText x={124} y={70} fontSize={17} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.ui}>
        ?
      </SvgText>
    </G>
  ),
  笔: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.goldSoft} />
      <G transform="translate(40 88) rotate(-50)">
        <Rect x={0} y={-7} width={80} height={14} rx={4} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
        <Rect x={10} y={-10} width={26} height={4} rx={2} fill={INK} />
        <Path d="M80 -7 l16 7 l-16 7 Z" fill="#E5E0D8" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
        <Circle cx={95} cy={0} r={2} fill={INK} />
      </G>
    </G>
  ),
  词: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Rect x={26} y={30} width={108} height={60} rx={30} fill="#fff" stroke={COLORS.jade} strokeWidth={3} />
      {['汉', '字'].map((c, i) => (
        <G key={c}>
          <Rect x={42 + i * 40} y={40} width={36} height={40} rx={6} fill={COLORS.goldSoft} stroke={INK} strokeWidth={1.6} />
          <SvgText x={60 + i * 40} y={70} fontSize={24} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.hanzi}>
            {c}
          </SvgText>
        </G>
      ))}
    </G>
  ),
  意思: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Rect x={14} y={36} width={48} height={48} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <SvgText x={38} y={70} fontSize={30} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.hanzi}>
        猫
      </SvgText>
      <Path
        d="M70 60 h20 M84 53 l7 7 l-7 7"
        stroke={COLORS.red}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <G transform="translate(100 34)">
        <Path d="M6 50 q-6 -30 18 -30 q24 0 18 30 Z" fill="#F2A65A" stroke={INK} strokeWidth={2} />
        <Path d="M10 24 l4 -14 l8 10 M38 24 l-4 -14 l-8 10" fill="#F2A65A" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
        <Circle cx={18} cy={32} r={2.2} fill={INK} />
        <Circle cx={30} cy={32} r={2.2} fill={INK} />
        <Path d="M21 38 q3 3 6 0" stroke={INK} strokeWidth={1.6} fill="none" />
      </G>
    </G>
  ),
  懂: () => (
    <HeadThinking bg={COLORS.jadeSoft}>
      <Circle cx={124} cy={26} r={12} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Rect x={118} y={37} width={12} height={8} rx={2} fill="#C9D6E8" stroke={INK} strokeWidth={1.4} />
      <Path d="M108 12 l-5 -4 M140 12 l5 -4 M124 6 v-2" stroke={COLORS.gold} strokeWidth={3} strokeLinecap="round" />
    </HeadThinking>
  ),
  错: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.redSoft} />
      <TestPaper x={20} y={14} w={80} h={92} />
      <Path d="M40 40 l40 40 M80 40 l-40 40" stroke={COLORS.bad} strokeWidth={8} strokeLinecap="round" />
      <Pencil x={110} y={26} rotate={16} />
    </G>
  ),
  本子: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.skySoft} />
      <Rect x={46} y={16} width={72} height={90} rx={6} fill={COLORS.jade} stroke={INK} strokeWidth={2.2} />
      <Rect x={60} y={34} width={46} height={20} rx={3} fill="#fff" stroke={INK} strokeWidth={1.4} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Path key={i} d={`M42 ${26 + i * 14} h10`} stroke={INK} strokeWidth={3} strokeLinecap="round" />
      ))}
    </G>
  ),
  别: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Rect x={58} y={20} width={44} height={80} rx={8} fill={INK} />
      <Rect x={62} y={28} width={36} height={60} rx={3} fill={COLORS.sky} />
      <Circle cx={80} cy={60} r={42} fill="none" stroke={COLORS.bad} strokeWidth={8} />
      <Path d="M50 90 l60 -60" stroke={COLORS.bad} strokeWidth={8} strokeLinecap="round" />
    </G>
  ),
  忘: () => (
    <HeadThinking bg={COLORS.locked}>
      <G transform="translate(104 28) rotate(-40)">
        <Rect x={0} y={-5} width={38} height={10} rx={3} fill="none" stroke={INK} strokeWidth={2} strokeDasharray="4 3" />
      </G>
      <SvgText x={140} y={22} fontSize={18} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        ?
      </SvgText>
    </HeadThinking>
  ),
  记得: () => (
    <HeadThinking bg={COLORS.skySoft}>
      <G transform="translate(104 28) rotate(-40)">
        <Rect x={0} y={-5} width={38} height={10} rx={3} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      </G>
      <Circle cx={142} cy={14} r={8} fill={COLORS.jade} />
      <Path d="M138 14 l3 3 l5 -6" stroke="#fff" strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </HeadThinking>
  ),
  书包: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.redSoft} />
      <Backpack x={50} y={22} color={COLORS.red} />
      <Rect x={106} y={70} width={10} height={30} rx={2} fill={COLORS.sky} stroke={INK} strokeWidth={1.4} />
      <Rect x={118} y={64} width={10} height={36} rx={2} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  高中: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Rect x={60} y={16} width={90} height={92} fill="#E8DCC6" stroke={INK} strokeWidth={2} />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2].map((c) => (
          <Rect
            key={`${r}-${c}`}
            x={70 + c * 26}
            y={24 + r * 20}
            width={16}
            height={12}
            fill="#fff"
            stroke={INK}
            strokeWidth={1.2}
          />
        )),
      )}
      <Path d="M104 16 v-12 h14 v8 h-14" fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Place x={0} y={36} size={84}>
        <LiArt />
      </Place>
      <Backpack x={48} y={84} color={COLORS.sky} scale={0.36} />
    </G>
  ),
  教: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#FFF3D6" />
      <Rect x={66} y={12} width={84} height={58} rx={3} fill="#2F5D50" stroke="#8B5A2B" strokeWidth={4} />
      <SvgText x={108} y={56} fontSize={34} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.hanzi}>
        字
      </SvgText>
      <Place x={0} y={24} size={96}>
        <WangArt />
      </Place>
      <Path d="M70 72 l18 -14" stroke="#8B5A2B" strokeWidth={3} strokeLinecap="round" />
      <Hand x={70} y={80} rotate={-40} color="#F1C9A5" />
    </G>
  ),
  有意思: () => (
    <G>
      <Circle cx={80} cy={60} r={54} fill={COLORS.goldSoft} />
      <Place x={30} y={10} size={100}>
        <LiArt />
      </Place>
      <Path d="M40 92 l40 -8 l40 8 v24 l-40 -8 l-40 8 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M80 84 v24" stroke={INK} strokeWidth={1.6} />
      <Sparkle x={28} y={30} r={8} />
      <Sparkle x={134} y={26} r={8} />
      <Sparkle x={140} y={60} r={5} color={COLORS.red} />
    </G>
  ),
  没意思: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.locked} />
      <Place x={20} y={18} size={100}>
        <RinaArt />
      </Place>
      <Path d="M62 76 h16" stroke={COLORS.locked} strokeWidth={6} />
      <Circle cx={70} cy={78} r={6} fill="#6B3A2E" />
      <SvgText x={130} y={44} fontSize={18} fontWeight="900" fill={COLORS.muted} textAnchor="middle" fontFamily={FONT.ui}>
        z
      </SvgText>
      <SvgText x={142} y={28} fontSize={24} fontWeight="900" fill={COLORS.muted} textAnchor="middle" fontFamily={FONT.ui}>
        Z
      </SvgText>
    </G>
  ),
};
