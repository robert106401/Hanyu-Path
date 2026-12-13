import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK3_U20_WORDS } from '../../content/vocab/hsk3-u20';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { INK, Place, Sparkle } from '../sceneKit';

/** Backdrop fills the 160×120 picture box with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.skySoft} />;
}

/** Label writes a short piece of hanzi or Latin text centred at x,y. */
function Label(props: { x: number; y: number; text: string; size?: number; color?: string; hanzi?: boolean }) {
  return (
    <SvgText
      x={props.x}
      y={props.y}
      fontSize={props.size ?? 14}
      fontWeight="900"
      fill={props.color ?? INK}
      textAnchor="middle"
      fontFamily={props.hanzi === false ? FONT.ui : FONT.hanzi}
    >
      {props.text}
    </SvgText>
  );
}

/** Phone draws a smartphone whose screen shows the given content (screen is 40×64). */
function Phone(props: { x: number; y: number; children?: ReactNode }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={48} height={84} rx={8} fill={INK} />
      <Rect x={4} y={10} width={40} height={64} rx={2} fill="#fff" />
      <Rect x={18} y={4} width={12} height={3} rx={1.5} fill="#666" />
      <G transform="translate(4 10)">{props.children}</G>
    </G>
  );
}

/** Newspaper draws a folded newspaper with a headline and columns. */
function Newspaper(props: { x: number; y: number; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Rect x={0} y={0} width={90} height={70} rx={2} fill="#F4F1EA" stroke={INK} strokeWidth={2} />
      <Rect x={8} y={8} width={74} height={12} fill={INK} />
      <Rect x={8} y={26} width={34} height={22} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.2} />
      <Path d="M48 28 h34 M48 34 h34 M48 40 h34 M48 46 h26 M8 56 h74 M8 62 h60" stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** Card draws a payment card; credit cards get a gold chip and a stripe. */
function PayCard(props: { x: number; y: number; color: string; label?: string; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Rect x={0} y={0} width={86} height={54} rx={7} fill={props.color} stroke={INK} strokeWidth={2} />
      <Rect x={10} y={16} width={16} height={12} rx={2} fill={COLORS.gold} stroke={INK} strokeWidth={1.2} />
      <Path d="M10 40 h12 M26 40 h12 M42 40 h12 M58 40 h12" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" />
      {props.label && <Label x={66} y={26} text={props.label} size={12} color="#fff" hanzi={false} />}
    </G>
  );
}

/** Bank draws a bank building with columns and a coin sign. */
function Bank(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M-6 26 L50 0 L106 26 Z" fill={COLORS.gold} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Circle cx={50} cy={16} r={7} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Label x={50} y={20} text="¥" size={10} hanzi={false} />
      <Rect x={0} y={26} width={100} height={8} fill="#fff" stroke={INK} strokeWidth={1.6} />
      {[10, 32, 60, 82].map((x) => (
        <Rect key={x} x={x} y={34} width={8} height={36} fill="#fff" stroke={INK} strokeWidth={1.6} />
      ))}
      <Rect x={-4} y={70} width={108} height={8} fill="#fff" stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** Train draws a streamlined high-speed train heading right. */
function Train(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M0 0 h86 q34 0 44 26 h-130 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M0 18 h124" stroke={COLORS.sky} strokeWidth={4} />
      {[8, 28, 48, 68].map((x) => (
        <Rect key={x} x={x} y={5} width={14} height={8} rx={2} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.2} />
      ))}
      <Path d="M92 4 q16 2 22 12 h-22 Z" fill={INK} />
      <Path d="M-10 32 h150" stroke={INK} strokeWidth={2} />
    </G>
  );
}

/** Globe draws the earth with simple green land shapes. */
function Globe(props: { x: number; y: number; r: number }) {
  const r = props.r;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Circle cx={0} cy={0} r={r} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Path d={`M${-r * 0.6} ${-r * 0.4} q${r * 0.3} ${-r * 0.3} ${r * 0.6} 0 q${r * 0.1} ${r * 0.4} ${-r * 0.3} ${r * 0.5} Z`} fill={COLORS.jade} stroke={INK} strokeWidth={1.4} />
      <Path d={`M${r * 0.1} ${r * 0.1} q${r * 0.5} ${-r * 0.2} ${r * 0.6} ${r * 0.2} q${-r * 0.2} ${r * 0.5} ${-r * 0.6} ${r * 0.4} Z`} fill={COLORS.jade} stroke={INK} strokeWidth={1.4} />
      <Path d={`M${-r} 0 h${r * 2} M0 ${-r} q${r * 0.6} ${r} 0 ${r * 2} M0 ${-r} q${-r * 0.6} ${r} 0 ${r * 2}`} stroke="#fff" strokeWidth={1} opacity={0.5} fill="none" />
    </G>
  );
}

/** Skyline draws a row of city towers; tall=true makes a modern skyline. */
function Skyline(props: { x: number; y: number; tall: boolean }) {
  const heights = props.tall ? [50, 72, 40, 86, 60] : [22, 28, 20, 26, 24];
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      {heights.map((h, i) => (
        <G key={i}>
          <Rect x={i * 12} y={-h} width={11} height={h} fill={props.tall ? '#C9D6E8' : '#E8C9A0'} stroke={INK} strokeWidth={1.4} />
          {props.tall && <Path d={`M${i * 12 + 3} ${-h + 6} v${h - 12} M${i * 12 + 8} ${-h + 6} v${h - 12}`} stroke="#fff" strokeWidth={1.4} strokeDasharray="3 3" />}
        </G>
      ))}
      {!props.tall && <Path d="M-2 -22 l8 -8 l8 8 M34 -26 l8 -8 l8 8" stroke={INK} strokeWidth={1.6} fill={COLORS.red} />}
    </G>
  );
}

/** Arrow draws a thick arrow from (x1,y1) to (x2,y2). */
function Arrow(props: { x1: number; y1: number; x2: number; y2: number; color?: string }) {
  const a = Math.atan2(props.y2 - props.y1, props.x2 - props.x1);
  const h = (d: number) => `${props.x2 - 10 * Math.cos(a + d)} ${props.y2 - 10 * Math.sin(a + d)}`;
  const c = props.color ?? COLORS.red;
  return (
    <G>
      <Path d={`M${props.x1} ${props.y1} L${props.x2} ${props.y2}`} stroke={c} strokeWidth={4} strokeLinecap="round" />
      <Path d={`M${h(0.5)} L${props.x2} ${props.y2} L${h(-0.5)}`} stroke={c} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  );
}

/** HSK3_U20_SCENES draws every word taught in HSK 3 unit 20 (news & modern life). */
export const HSK3_U20_SCENES: Record<keyof typeof HSK3_U20_WORDS, () => ReactNode> = {
  新闻: () => (
    <G>
      <Backdrop />
      <Rect x={26} y={14} width={108} height={72} rx={6} fill={INK} />
      <Rect x={32} y={20} width={96} height={60} rx={3} fill="#fff" />
      <Rect x={32} y={64} width={96} height={16} fill={COLORS.red} />
      <Path d="M40 72 h60" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
      <Place x={60} y={24} size={40}>
        <LiArt />
      </Place>
      <Path d="M70 86 v14 M56 100 h48" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  报纸: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Newspaper x={36} y={22} rotate={-6} />
    </G>
  ),
  网站: () => (
    <G>
      <Backdrop />
      <Rect x={20} y={16} width={120} height={84} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={20} y={16} width={120} height={16} rx={6} fill={COLORS.line} stroke={INK} strokeWidth={2} />
      <Circle cx={30} cy={24} r={3} fill={COLORS.red} />
      <Circle cx={40} cy={24} r={3} fill={COLORS.gold} />
      <Rect x={52} y={20} width={80} height={8} rx={4} fill="#fff" stroke={INK} strokeWidth={1} />
      <Rect x={28} y={40} width={44} height={30} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.2} />
      <Path d="M80 44 h50 M80 52 h50 M80 60 h36 M28 80 h102 M28 88 h80" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    </G>
  ),
  电子书: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={50} y={12} width={60} height={96} rx={8} fill="#555" stroke={INK} strokeWidth={2} />
      <Rect x={56} y={20} width={48} height={76} rx={2} fill="#F4F1EA" />
      <Path d="M62 30 h36 M62 38 h36 M62 46 h36 M62 54 h28 M62 66 h36 M62 74 h30" stroke={INK} strokeWidth={1.8} strokeLinecap="round" />
      <Sparkle x={124} y={28} r={6} />
    </G>
  ),
  关注: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={4} y={36} size={76}>
        <RinaArt />
      </Place>
      <Phone x={92} y={20}>
        <Rect x={0} y={0} width={40} height={14} fill={COLORS.red} />
        <Path d="M4 22 h32 M4 30 h32 M4 38 h24" stroke={INK} strokeWidth={1.6} strokeLinecap="round" />
        <Path d="M10 52 q10 -10 20 0" stroke={COLORS.red} strokeWidth={2} fill="none" />
      </Phone>
      <Path d="M68 50 h18 M68 58 h18" stroke={INK} strokeWidth={1.6} strokeDasharray="2 3" />
    </G>
  ),
  关于: () => (
    <G>
      <Backdrop />
      <Newspaper x={14} y={26} />
      <Path d="M108 34 h40 v30 h-40 Z" fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Path d="M114 56 l8 -14 l6 8 l4 -6 l10 12 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.2} />
      <Arrow x1={104} y1={50} x2={70} y2={50} color={COLORS.sky} />
      <Label x={128} y={82} text="北京" size={13} />
    </G>
  ),
  有关: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={14} y={38} width={44} height={44} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={102} y={38} width={44} height={44} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Label x={36} y={66} text="书" size={20} />
      <Label x={124} y={66} text="历史" size={16} />
      <Path d="M58 56 q22 -18 44 0 M58 64 q22 18 44 0" stroke={COLORS.jadeEdge} strokeWidth={3} fill="none" />
      <Circle cx={80} cy={60} r={6} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  主要: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Circle cx={40} cy={80} r={12} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Circle cx={120} cy={80} r={12} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Circle cx={80} cy={60} r={30} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Path d="M68 60 l8 8 l16 -18" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Sparkle x={116} y={30} r={8} />
    </G>
  ),
  受到: () => (
    <G>
      <Backdrop />
      <Place x={2} y={36} size={70}>
        <LiArt />
      </Place>
      <Place x={88} y={36} size={70}>
        <RinaArt />
      </Place>
      <Rect x={66} y={30} width={28} height={24} rx={3} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Path d="M80 30 v24 M66 42 h28" stroke={COLORS.gold} strokeWidth={3} />
      <Arrow x1={62} y1={66} x2={98} y2={66} color={COLORS.jade} />
    </G>
  ),
  影响: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Circle cx={36} cy={60} r={14} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      {[24, 38, 52].map((r) => (
        <Circle key={r} cx={36} cy={60} r={r} fill="none" stroke={COLORS.red} strokeWidth={1.6} opacity={0.5} />
      ))}
      {[
        [104, 34],
        [124, 60],
        [104, 88],
      ].map(([x, y]) => (
        <Circle key={x * y} cx={x} cy={y} r={10} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      ))}
      <Arrow x1={56} y1={56} x2={90} y2={38} />
      <Arrow x1={60} y1={60} x2={110} y2={60} />
      <Arrow x1={56} y1={66} x2={90} y2={84} />
    </G>
  ),
  银行: () => (
    <G>
      <Backdrop />
      <Bank x={30} y={22} />
      <Path d="M10 104 h140" stroke={INK} strokeWidth={2} />
    </G>
  ),
  银行卡: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <PayCard x={37} y={33} color={COLORS.jade} />
      <Label x={110} y={50} text="银行" size={12} color="#fff" />
    </G>
  ),
  信用卡: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <PayCard x={30} y={44} color={COLORS.skyEdge} rotate={-8} />
      <PayCard x={48} y={30} color={INK} label="CREDIT" rotate={6} />
    </G>
  ),
  卡: () => (
    <G>
      <Backdrop />
      <PayCard x={37} y={33} color={COLORS.red} />
    </G>
  ),
  一般: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      {['一', '二', '三', '四', '五', '六', '日'].map((d, i) => (
        <G key={d}>
          <Rect x={10 + i * 20} y={36} width={18} height={44} rx={4} fill="#fff" stroke={INK} strokeWidth={1.4} />
          <Label x={19 + i * 20} y={52} text={d} size={10} />
          {i !== 5 && <Path d={`M${13 + i * 20} 64 l4 5 l8 -10`} stroke={COLORS.jade} strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
        </G>
      ))}
    </G>
  ),
  来说: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Place x={6} y={40} size={72}>
        <RinaArt />
      </Place>
      <Rect x={72} y={18} width={78} height={44} rx={12} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Path d="M82 60 l-8 12 l16 -10" fill="#fff" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Label x={111} y={46} text="对我来说" size={13} />
    </G>
  ),
  高铁: () => (
    <G>
      <Backdrop />
      <Train x={10} y={54} />
      <Path d="M8 46 h22 M4 62 h14 M12 74 h18" stroke={COLORS.skyEdge} strokeWidth={2.4} strokeLinecap="round" />
    </G>
  ),
  根据: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Newspaper x={10} y={28} />
      <Arrow x1={104} y1={60} x2={124} y2={60} color={COLORS.jade} />
      <Path d="M130 52 q4 -12 12 -4 q8 -6 10 4 q4 10 -6 12 h-14 q-8 -2 -2 -12 Z" fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Path d="M134 72 l-2 8 M142 72 l-2 8 M150 72 l-2 8" stroke={COLORS.sky} strokeWidth={2.4} strokeLinecap="round" />
    </G>
  ),
  几乎: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={20} y={50} width={120} height={22} rx={11} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={24} y={54} width={104} height={14} rx={7} fill={COLORS.jade} />
      <Label x={80} y={38} text="95%" size={18} hanzi={false} />
    </G>
  ),
  国家: () => (
    <G>
      <Backdrop />
      <Rect x={40} y={34} width={30} height={20} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Rect x={40} y={44} width={30} height={10} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Path d="M40 34 v60" stroke={INK} strokeWidth={2} />
      <Rect x={92} y={34} width={30} height={20} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Sparkle x={99} y={41} r={4} color={COLORS.gold} />
      <Path d="M92 34 v60" stroke={INK} strokeWidth={2} />
      <Path d="M20 94 h120" stroke={INK} strokeWidth={2} />
    </G>
  ),
  世界: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Globe x={80} y={60} r={44} />
      <Sparkle x={24} y={24} r={6} />
      <Sparkle x={140} y={96} r={6} />
    </G>
  ),
  过去_past: () => (
    <G>
      <Backdrop color="#F3E2C0" />
      <Skyline x={50} y={92} tall={false} />
      <Path d="M20 92 h120" stroke={INK} strokeWidth={2} />
      <Rect x={12} y={12} width={136} height={96} rx={8} fill="none" stroke="#B5832C" strokeWidth={4} />
      <Path d="M22 26 a10 10 0 1 0 0.1 0 M22 20 v6 l4 3" stroke={INK} strokeWidth={1.6} fill="none" />
    </G>
  ),
  变化: () => (
    <G>
      <Backdrop />
      <Skyline x={8} y={96} tall={false} />
      <Arrow x1={70} y1={70} x2={92} y2={70} />
      <Skyline x={96} y={96} tall />
      <Path d="M4 96 h152" stroke={INK} strokeWidth={2} />
    </G>
  ),
  发展: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      {[18, 32, 50, 72].map((h, i) => (
        <Rect key={h} x={30 + i * 26} y={98 - h} width={18} height={h} rx={3} fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
      ))}
      <Arrow x1={30} y1={70} x2={130} y2={18} />
      <Path d="M20 98 h120" stroke={INK} strokeWidth={2} />
    </G>
  ),
};
