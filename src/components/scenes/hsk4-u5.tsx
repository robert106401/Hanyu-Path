import type { ReactNode } from 'react';
import { Circle, G, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { WordId } from '../../content/words';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { Banknote, Hand, INK, MoneyCoin, Place, Sparkle } from '../sceneKit';

/** Backdrop fills a scene with a soft rounded card. */
export function Backdrop(props: { color: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color} />;
}

/** Label writes short bold text, used for prices, symbols and signs. */
export function Label(props: { x: number; y: number; text: string; size?: number; color?: string; hanzi?: boolean }) {
  return (
    <SvgText
      x={props.x}
      y={props.y}
      fontSize={props.size ?? 16}
      fontWeight="900"
      fill={props.color ?? INK}
      textAnchor="middle"
      fontFamily={props.hanzi ? FONT.hanzi : FONT.ui}
    >
      {props.text}
    </SvgText>
  );
}

/** Phone draws a smartphone whose screen shows the children (drawn in a 36×56 box at 0,0). */
export function Phone(props: { x: number; y: number; scale?: number; children?: ReactNode }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={-4} y={-8} width={44} height={74} rx={7} fill={INK} />
      <Rect x={0} y={0} width={36} height={56} rx={3} fill="#fff" />
      <Circle cx={18} cy={61} r={2.4} fill="#fff" opacity={0.7} />
      {props.children}
    </G>
  );
}

/** Parcel draws a taped cardboard box with an address label. */
export function Parcel(props: { x: number; y: number; w?: number; h?: number }) {
  const w = props.w ?? 56;
  const h = props.h ?? 40;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={w} height={h} rx={3} fill="#D9A867" stroke={INK} strokeWidth={2} />
      <Rect x={w / 2 - 5} y={0} width={10} height={h} fill="#C48F4E" />
      <Rect x={6} y={h - 16} width={w / 2 - 14} height={10} rx={1.5} fill="#fff" stroke={INK} strokeWidth={1.2} />
      <Path d={`M9 ${h - 12} h${w / 2 - 20} M9 ${h - 9} h${w / 2 - 24}`} stroke={COLORS.muted} strokeWidth={1.2} />
    </G>
  );
}

/** PriceTag draws a hanging price tag with a value on it. */
export function PriceTag(props: { x: number; y: number; text: string; color?: string; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Path d="M0 0 h40 l12 14 l-12 14 h-40 Z" fill={props.color ?? COLORS.gold} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <Circle cx={42} cy={14} r={3} fill="#fff" stroke={INK} strokeWidth={1.2} />
      <Label x={20} y={20} text={props.text} size={14} />
    </G>
  );
}

/** Shirt draws a T-shirt seen from the front. */
export function Shirt(props: { x: number; y: number; color?: string; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path
        d="M14 0 L0 10 L8 22 L14 18 V52 H46 V18 L52 22 L60 10 L46 0 Q30 10 14 0 Z"
        fill={props.color ?? COLORS.sky}
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </G>
  );
}

/** Shopfront draws a small shop with a striped awning. */
export function Shopfront(props: { x: number; y: number; color?: string }) {
  const c = props.color ?? COLORS.red;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={18} width={70} height={52} fill="#fff" stroke={INK} strokeWidth={2} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Path
          key={i}
          d={`M${i * 14} 4 h14 v14 q-7 6 -14 0 Z`}
          fill={i % 2 ? '#fff' : c}
          stroke={INK}
          strokeWidth={1.6}
          strokeLinejoin="round"
        />
      ))}
      <Rect x={8} y={30} width={24} height={20} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.6} />
      <Rect x={42} y={34} width={20} height={36} fill={COLORS.goldSoft} stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** Arrow draws a thick arrow pointing up or down, for prices going up or down. */
export function Arrow(props: { x: number; y: number; dir: 'up' | 'down'; color: string }) {
  const d = props.dir === 'up' ? 'M0 -22 L14 -4 H6 V20 H-6 V-4 H-14 Z' : 'M0 22 L14 4 H6 V-20 H-6 V4 H-14 Z';
  return <Path d={d} transform={`translate(${props.x} ${props.y})`} fill={props.color} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />;
}

/** Cart draws a shopping trolley. */
function Cart(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M0 0 h10 l8 34 h36 l6 -24 h-46" fill="none" stroke={INK} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
      <Circle cx={22} cy={44} r={5} fill={INK} />
      <Circle cx={48} cy={44} r={5} fill={INK} />
    </G>
  );
}

/** Qr draws a small square code to scan. */
function Qr(props: { x: number; y: number; size?: number }) {
  const s = (props.size ?? 30) / 30;
  const cells = [
    [12, 2], [16, 6], [12, 12], [18, 14], [14, 18], [22, 12], [12, 22], [20, 22], [24, 20], [16, 26],
  ];
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${s})`}>
      <Rect x={0} y={0} width={30} height={30} fill="#fff" stroke={INK} strokeWidth={1.4} />
      {[[2, 2], [20, 2], [2, 20]].map(([x, y]) => (
        <Rect key={`${x}-${y}`} x={x} y={y} width={8} height={8} fill={INK} />
      ))}
      {cells.map(([x, y]) => (
        <Rect key={`${x}-${y}`} x={x} y={y} width={4} height={4} fill={INK} />
      ))}
    </G>
  );
}

/** Scale draws a balance with a weight on each pan, used for comparing. */
function Balance(props: { x: number; y: number; left: ReactNode; right: ReactNode }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M60 10 V80 M40 80 h40" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Path d="M10 22 L110 22" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Path d="M10 22 l-10 24 h20 Z M110 22 l-10 24 h20 Z" fill={COLORS.goldSoft} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <G transform="translate(10 8)">{props.left}</G>
      <G transform="translate(110 8)">{props.right}</G>
      <Circle cx={60} cy={10} r={4} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
    </G>
  );
}

/** Stall draws a market stall with fruit on the counter. */
function Stall(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M0 18 L10 0 H90 L100 18 Z" fill={COLORS.jade} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M4 18 V70 M96 18 V70" stroke="#8B5A2B" strokeWidth={4} />
      <Rect x={0} y={48} width={100} height={22} fill="#D9A867" stroke={INK} strokeWidth={2} />
      {[16, 30, 44].map((cx) => (
        <Circle key={cx} cx={cx} cy={42} r={7} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      ))}
      {[62, 76].map((cx) => (
        <Path key={cx} d={`M${cx - 8} 46 q8 -14 16 0 Z`} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
      ))}
    </G>
  );
}

/** Lines draws grey text lines, standing in for writing on a page or label. */
function Lines(props: { x: number; y: number; widths: readonly number[]; gap?: number }) {
  return (
    <G>
      {props.widths.map((w, i) => (
        <Path
          key={i}
          d={`M${props.x} ${props.y + i * (props.gap ?? 8)} h${w}`}
          stroke={COLORS.lineEdge}
          strokeWidth={3}
          strokeLinecap="round"
        />
      ))}
    </G>
  );
}

/** HSK4_U5_SCENES draws every word taught in HSK 4 unit 5 (online shopping & delivery). */
export const HSK4_U5_SCENES: Partial<Record<WordId, () => ReactNode>> = {
  网购: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Phone x={30} y={28}>
        <Shirt x={4} y={6} scale={0.46} />
        <Rect x={4} y={36} width={28} height={12} rx={4} fill={COLORS.red} />
        <Label x={18} y={46} text="+" size={12} color="#fff" />
      </Phone>
      <Cart x={90} y={46} scale={0.9} />
      <Parcel x={100} y={28} w={36} h={22} />
    </G>
  ),
  购物: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={0} y={16} size={92}>
        <RinaArt />
      </Place>
      <Path d="M92 56 h40 l-4 46 h-32 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M102 56 q10 -16 20 0" fill="none" stroke={INK} strokeWidth={2.4} />
      <Path d="M114 64 h40 l-4 40 h-32 Z" fill={COLORS.sky} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M124 64 q10 -14 20 0" fill="none" stroke={INK} strokeWidth={2.4} />
    </G>
  ),
  商品: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Path d="M12 52 h136 M12 96 h136" stroke="#8B5A2B" strokeWidth={4} strokeLinecap="round" />
      <Shirt x={16} y={14} scale={0.62} color={COLORS.red} />
      <Phone x={70} y={20} scale={0.5} />
      <Parcel x={102} y={22} w={40} h={30} />
      <Path d="M20 96 v-26 a8 8 0 0 1 16 0 v26 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.8} />
      <Rect x={52} y={68} width={34} height={28} rx={3} fill={COLORS.gold} stroke={INK} strokeWidth={1.8} />
      <Path d="M100 96 l8 -28 h24 l8 28 Z" fill={COLORS.redSoft} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
    </G>
  ),
  购买: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Phone x={20} y={24}>
        <Shirt x={4} y={4} scale={0.46} color={COLORS.jade} />
        <Rect x={4} y={36} width={28} height={12} rx={4} fill={COLORS.jade} />
        <Path d="M12 42 l4 4 l8 -8" stroke="#fff" strokeWidth={2} fill="none" strokeLinecap="round" />
      </Phone>
      <Hand x={44} y={84} rotate={-20} />
      <Path d="M76 60 h20 l-6 -6 M96 60 l-6 6" stroke={COLORS.jade} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Banknote x={104} y={44} label="¥" />
    </G>
  ),
  价格: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Shirt x={20} y={30} color={COLORS.sky} />
      <Path d="M70 40 L96 46" stroke={INK} strokeWidth={1.6} />
      <PriceTag x={92} y={34} text="¥99" />
    </G>
  ),
  价钱: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M16 90 v-30 a10 10 0 0 1 20 0 v30 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      <PriceTag x={40} y={40} text="¥20" />
      <MoneyCoin x={120} y={64} label="¥" r={22} />
    </G>
  ),
  低价: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <PriceTag x={20} y={46} text="¥9" color="#fff" />
      <Arrow x={110} y={60} dir="down" color={COLORS.jade} />
      <Sparkle x={136} y={30} r={8} />
    </G>
  ),
  高价: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <PriceTag x={14} y={46} text="¥999" color="#fff" />
      <Arrow x={112} y={60} dir="up" color={COLORS.red} />
    </G>
  ),
  相比: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Balance
        x={20}
        y={18}
        left={<Shirt x={-14} y={-8} scale={0.46} color={COLORS.sky} />}
        right={<Shirt x={-14} y={-8} scale={0.46} color={COLORS.red} />}
      />
      <Label x={30} y={112} text="A" size={14} color={COLORS.sky} />
      <Label x={130} y={112} text="B" size={14} color={COLORS.red} />
    </G>
  ),
  打折: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Shirt x={14} y={34} color={COLORS.jade} />
      <Circle cx={112} cy={56} r={32} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Label x={112} y={66} text="-50%" size={20} color="#fff" />
    </G>
  ),
  降价: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Phone x={18} y={28} scale={0.9} />
      <Label x={96} y={42} text="¥800" size={16} color={COLORS.muted} />
      <Line x1={70} y1={37} x2={122} y2={37} stroke={COLORS.red} strokeWidth={3} />
      <Arrow x={96} y={70} dir="down" color={COLORS.jade} />
      <Label x={136} y={100} text="¥500" size={16} color={COLORS.jade} />
    </G>
  ),
  质量: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M16 86 q0 -24 24 -24 h30 q14 0 18 10 l6 14 Z" fill="#8B5A2B" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M16 86 h78 v8 h-78 Z" fill={INK} />
      {[0, 1, 2].map((i) => (
        <Path
          key={i}
          d="M0 -11 L3 -3 L11 -3 L5 2 L7 10 L0 5 L-7 10 L-5 2 L-11 -3 L-3 -3 Z"
          transform={`translate(${112 + (i % 2) * 22} ${30 + i * 26})`}
          fill={COLORS.gold}
          stroke={INK}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
      ))}
    </G>
  ),
  假: () => (
    <G>
      <Backdrop color={COLORS.badSoft} />
      <Phone x={30} y={28} scale={0.9}>
        <Label x={18} y={34} text="?" size={22} color={COLORS.muted} />
      </Phone>
      <Circle cx={112} cy={58} r={28} fill="#fff" stroke={COLORS.bad} strokeWidth={4} />
      <Path d="M100 46 l24 24 M124 46 l-24 24" stroke={COLORS.bad} strokeWidth={5} strokeLinecap="round" />
    </G>
  ),
  牌子: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M28 40 h56 l-6 62 h-44 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M42 40 q14 -22 28 0" fill="none" stroke={INK} strokeWidth={2.4} />
      <Circle cx={56} cy={70} r={14} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Label x={56} y={76} text="H" size={16} color="#fff" />
      <Shirt x={96} y={44} scale={0.8} color={COLORS.sky} />
      <Circle cx={120} cy={64} r={8} fill={COLORS.red} stroke={INK} strokeWidth={1.2} />
      <Label x={120} y={68} text="H" size={10} color="#fff" />
    </G>
  ),
  牌: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M80 52 V112" stroke="#8B5A2B" strokeWidth={6} strokeLinecap="round" />
      <Rect x={30} y={14} width={100} height={46} rx={6} fill="#fff" stroke={INK} strokeWidth={2.4} />
      <Label x={80} y={46} text="打折" size={24} color={COLORS.red} hanzi />
    </G>
  ),
  快递: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M14 44 h70 v42 h-70 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Path d="M84 56 h26 l14 16 v14 h-40 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M90 60 h18 l8 10 h-26 Z" fill={COLORS.skySoft} stroke={INK} strokeWidth={1.4} />
      <Circle cx={34} cy={90} r={9} fill={INK} />
      <Circle cx={104} cy={90} r={9} fill={INK} />
      <Parcel x={24} y={52} w={44} h={26} />
      <Path d="M126 50 h20 M132 60 h16 M128 70 h18" stroke={COLORS.muted} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  地址: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={22} y={22} width={116} height={76} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M44 40 a10 10 0 1 1 20 0 c0 8 -10 18 -10 18 s-10 -10 -10 -18 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Circle cx={54} cy={40} r={3.4} fill="#fff" />
      <Lines x={76} y={38} widths={[48, 40, 30]} gap={12} />
      <Lines x={36} y={78} widths={[90, 70]} gap={10} />
    </G>
  ),
  货: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Parcel x={16} y={66} w={44} h={34} />
      <Parcel x={62} y={66} w={44} h={34} />
      <Parcel x={108} y={66} w={36} h={34} />
      <Parcel x={36} y={30} w={44} h={34} />
      <Parcel x={84} y={30} w={40} h={34} />
    </G>
  ),
  顾客: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Shopfront x={84} y={36} />
      <Place x={4} y={22} size={86}>
        <LiArt />
      </Place>
      <Path d="M62 74 h22 l-3 26 h-16 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
    </G>
  ),
  直接: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Parcel x={10} y={56} w={36} h={28} />
      <Path d="M52 70 H104" stroke={COLORS.jade} strokeWidth={5} strokeLinecap="round" />
      <Path d="M96 60 l12 10 l-12 10" stroke={COLORS.jade} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M114 62 l18 -18 l18 18 v30 h-36 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={126} y={74} width={12} height={18} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  付: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Hand x={40} y={70} rotate={70} />
      <Banknote x={50} y={38} label="¥" rotate={-8} />
      <MoneyCoin x={130} y={84} label="¥" r={14} />
    </G>
  ),
  现金: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Banknote x={16} y={30} label="100" rotate={-10} />
      <Banknote x={44} y={50} label="50" rotate={6} />
      <MoneyCoin x={130} y={50} label="1" r={18} />
      <MoneyCoin x={122} y={88} label="1" r={14} />
    </G>
  ),
  零钱: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      {[
        [36, 50, 16], [66, 40, 13], [96, 54, 15], [126, 42, 12], [52, 86, 12], [86, 88, 14], [118, 84, 13],
      ].map(([x, y, r]) => (
        <MoneyCoin key={`${x}-${y}`} x={x} y={y} label="1" r={r} />
      ))}
    </G>
  ),
  支付: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Phone x={24} y={28}>
        <Qr x={4} y={8} size={28} />
      </Phone>
      <Path d="M76 60 q14 -12 28 0" stroke={COLORS.sky} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path d="M82 52 q8 -8 16 0" stroke={COLORS.sky} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Circle cx={124} cy={62} r={20} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M114 62 l7 7 l13 -13" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  结账: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Path d="M30 16 h60 v86 l-10 -6 l-10 6 l-10 -6 l-10 6 l-10 -6 l-10 6 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Lines x={40} y={32} widths={[30, 36, 24, 32]} gap={11} />
      <Path d="M40 80 h40" stroke={INK} strokeWidth={2} />
      <Label x={72} y={94} text="¥" size={12} />
      <Banknote x={88} y={58} label="¥" rotate={-12} />
    </G>
  ),
  逛: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Shopfront x={6} y={34} color={COLORS.sky} />
      <Shopfront x={84} y={34} color={COLORS.jade} />
      <Place x={50} y={44} size={64}>
        <RinaArt />
      </Place>
    </G>
  ),
  市场: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Stall x={6} y={30} />
      <Path d="M112 48 L120 30 H150 L156 48 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M116 48 V100 M152 48 V100" stroke="#8B5A2B" strokeWidth={3} />
      <Rect x={112} y={78} width={44} height={22} fill="#D9A867" stroke={INK} strokeWidth={2} />
    </G>
  ),
  免费: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Parcel x={20} y={46} w={56} h={42} />
      <Circle cx={118} cy={58} r={30} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Label x={118} y={67} text="¥0" size={24} color="#fff" />
    </G>
  ),
  收费: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Parcel x={16} y={46} w={56} h={42} />
      <Path d="M80 66 h18" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <MoneyCoin x={124} y={52} label="¥" r={22} />
      <Label x={124} y={104} text="+¥10" size={16} color={COLORS.red} />
    </G>
  ),
};
