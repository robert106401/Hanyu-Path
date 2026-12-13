import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK1_U10_WORDS } from '../../content/vocab/hsk1-u10';
import { COLORS, FONT } from '../../theme';
import { FamilyArt, FamilyMember, RinaArt } from '../characters';
import { Apple, Banknote, Hand, INK, Place, Sparkle } from '../sceneKit';

/** ShoppingBag draws a paper bag with handles in the given colour. */
function ShoppingBag(props: { x: number; y: number; color: string; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M10 0 v-8 a10 10 0 0 1 20 0 v8" stroke={INK} strokeWidth={2.6} fill="none" />
      <Rect x={0} y={0} width={40} height={44} rx={3} fill={props.color} stroke={INK} strokeWidth={2} />
      <Path d="M0 10 h40" stroke="#fff" strokeWidth={2} opacity={0.5} />
    </G>
  );
}

/** Handbag draws a bag with a strap, the kind sold as a present. */
function Handbag(props: { x: number; y: number; color: string; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M14 6 q16 -30 32 0" stroke={INK} strokeWidth={3.4} fill="none" />
      <Path d="M0 8 h60 l-6 44 h-48 Z" fill={props.color} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      <Rect x={24} y={18} width={12} height={8} rx={2} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
    </G>
  );
}

/** PriceTag draws a hanging price tag with a value. */
function PriceTag(props: { x: number; y: number; label: string; color?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M0 0 l14 -14 h46 v28 h-46 Z" fill={props.color ?? '#fff'} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Circle cx={10} cy={0} r={3} fill={INK} />
      <SvgText x={38} y={6} fontSize={17} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        {props.label}
      </SvgText>
    </G>
  );
}

/** HSK1_U10_SCENES draws every word taught in HSK 1 unit 10 (shopping). */
export const HSK1_U10_SCENES: Record<keyof typeof HSK1_U10_WORDS, () => ReactNode> = {
  商店: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Rect x={30} y={38} width={100} height={68} fill="#FFF3D6" stroke={INK} strokeWidth={2} />
      <Path d="M24 38 h112 l-8 -18 h-96 Z" fill={COLORS.jade} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path
        d="M32 38 q8 10 16 0 q8 10 16 0 q8 10 16 0 q8 10 16 0 q8 10 16 0 q8 10 16 0"
        fill="#fff"
        stroke={INK}
        strokeWidth={1.6}
      />
      <Rect x={40} y={60} width={44} height={30} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Apple x={54} y={80} r={9} />
      <Apple x={72} y={80} r={9} />
      <Rect x={96} y={62} width={22} height={44} rx={2} fill="#8B5A2B" stroke={INK} strokeWidth={1.8} />
      <Path d="M0 106 h160 a0 0 0 0 1 0 0 v0 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#9BCB8B" />
    </G>
  ),
  超市: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Rect x={14} y={30} width={132} height={76} fill="#FFF3D6" stroke={INK} strokeWidth={2} />
      <Rect x={14} y={18} width={132} height={16} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      {[24, 58, 92, 126].map((x) => (
        <G key={x}>
          <Rect x={x} y={44} width={22} height={50} fill="#fff" stroke={INK} strokeWidth={1.2} />
          <Path d={`M${x} 60 h22 M${x} 76 h22`} stroke={INK} strokeWidth={1.2} />
          <Circle cx={x + 6} cy={54} r={4} fill={COLORS.jade} />
          <Circle cx={x + 15} cy={70} r={4} fill={COLORS.gold} />
          <Circle cx={x + 8} cy={86} r={4} fill={COLORS.sky} />
        </G>
      ))}
      <ShoppingBag x={112} y={80} color={COLORS.gold} scale={0.55} />
    </G>
  ),
  店: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.goldSoft} />
      <Rect x={46} y={46} width={68} height={56} fill="#FFF3D6" stroke={INK} strokeWidth={2} />
      <Rect x={40} y={26} width={80} height={22} rx={4} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <SvgText x={80} y={44} fontSize={18} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.hanzi}>
        店
      </SvgText>
      <Rect x={70} y={70} width={20} height={32} rx={2} fill="#8B5A2B" stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  卖: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Place x={4} y={14} size={84}>
        <FamilyArt member={FamilyMember.Mum} />
      </Place>
      <Rect x={10} y={84} width={140} height={26} rx={4} fill="#C8955A" stroke={INK} strokeWidth={2} />
      <Apple x={104} y={76} r={10} />
      <Apple x={124} y={76} r={10} />
      <PriceTag x={92} y={36} label="¥5" color={COLORS.gold} />
    </G>
  ),
  多: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Rect x={20} y={30} width={52} height={66} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Circle cx={46} cy={64} r={7} fill={COLORS.locked} stroke={INK} strokeWidth={1.2} />
      <Rect x={88} y={30} width={52} height={66} rx={8} fill="#fff" stroke={COLORS.jade} strokeWidth={3} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Circle
          key={i}
          cx={102 + (i % 2) * 24}
          cy={46 + Math.floor(i / 2) * 18}
          r={7}
          fill={COLORS.jade}
          stroke={INK}
          strokeWidth={1.2}
        />
      ))}
    </G>
  ),
  贵: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.redSoft} />
      <Handbag x={30} y={44} color="#7A4FA3" />
      <PriceTag x={84} y={40} label="¥999" color={COLORS.gold} />
      <Path
        d="M128 96 v-30 M118 76 l10 -10 l10 10"
        stroke={COLORS.red}
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  ),
  便宜: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.jadeSoft} />
      <Apple x={50} y={68} r={20} />
      <PriceTag x={84} y={40} label="¥1" color="#fff" />
      <Path
        d="M128 66 v30 M118 86 l10 10 l10 -10"
        stroke={COLORS.jade}
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  ),
  少: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Rect x={20} y={30} width={52} height={66} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Circle
          key={i}
          cx={34 + (i % 2) * 24}
          cy={46 + Math.floor(i / 2) * 18}
          r={7}
          fill={COLORS.locked}
          stroke={INK}
          strokeWidth={1.2}
        />
      ))}
      <Rect x={88} y={30} width={52} height={66} rx={8} fill="#fff" stroke={COLORS.red} strokeWidth={3} />
      <Circle cx={114} cy={64} r={7} fill={COLORS.red} stroke={INK} strokeWidth={1.2} />
    </G>
  ),
  百: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <SvgText x={80} y={56} fontSize={50} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        100
      </SvgText>
      {Array.from({ length: 10 }, (_, i) => (
        <Rect
          key={i}
          x={22 + i * 12}
          y={74}
          width={9}
          height={30}
          rx={2}
          fill={i % 2 ? COLORS.sky : COLORS.jade}
          stroke={INK}
          strokeWidth={1}
        />
      ))}
    </G>
  ),
  千: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <SvgText x={80} y={56} fontSize={46} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        1000
      </SvgText>
      <Banknote x={20} y={70} label="¥100" rotate={-4} />
      <Banknote x={74} y={72} label="¥100" rotate={5} />
    </G>
  ),
  零: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Circle cx={80} cy={60} r={36} fill="#fff" stroke={COLORS.red} strokeWidth={12} />
      <Sparkle x={130} y={28} />
    </G>
  ),
  元: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.jadeSoft} />
      <Banknote x={18} y={34} label="¥10" rotate={-6} />
      <SvgText x={118} y={74} fontSize={44} fontWeight="900" fill={COLORS.jadeEdge} textAnchor="middle" fontFamily={FONT.ui}>
        ¥
      </SvgText>
    </G>
  ),
  一半: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.goldSoft} />
      <Path d="M76 24 a36 36 0 0 0 0 72 Z" fill={COLORS.red} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      <Path d="M90 24 a36 36 0 0 1 0 72 Z" fill="#FFF3D6" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      <Path d="M70 40 q-20 20 0 40" stroke="#fff" strokeWidth={3} fill="none" opacity={0.6} />
      <Circle cx={100} cy={50} r={3} fill={INK} />
      <Circle cx={104} cy={66} r={3} fill={INK} />
      <Circle cx={98} cy={80} r={3} fill={INK} />
    </G>
  ),
  一点儿: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.skySoft} />
      <Path d="M54 30 h52 l-6 72 h-40 Z" fill="#E6F4FF" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      <Path d="M58 88 h44 l-1.4 14 h-41.2 Z" fill={COLORS.sky} />
      <Path d="M112 88 h14 M112 88 l6 -5 M112 88 l6 5" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  一些: () => (
    <G>
      <FruitBasket />
      <Apple x={56} y={70} r={14} />
      <Apple x={84} y={66} r={14} />
      <Apple x={110} y={72} r={13} />
      <Apple x={70} y={52} r={12} />
    </G>
  ),
  给: () => (
    <G>
      <Place x={-6} y={26} size={80}>
        <FamilyArt member={FamilyMember.Mum} />
      </Place>
      <Place x={90} y={26} size={80}>
        <RinaArt />
      </Place>
      <Banknote x={50} y={52} label="¥10" />
      <Hand x={64} y={86} rotate={90} color="#E2AA80" />
      <Path
        d="M76 40 h20 M90 34 l7 6 l-7 6"
        stroke={COLORS.red}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  ),
};

/** FruitBasket draws a basket on a round backdrop, used to show quantities. */
function FruitBasket() {
  return (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.goldSoft} />
      <Path d="M36 76 h88 q-6 30 -44 30 q-38 0 -44 -30 Z" fill="#C8955A" stroke={INK} strokeWidth={2} />
    </G>
  );
}
