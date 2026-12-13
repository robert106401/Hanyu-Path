import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK1_U10_WORDS } from '../../content/vocab/hsk1-u10';
import { COLORS, FONT } from '../../theme';
import { FamilyArt, FamilyMember, LiArt, RinaArt } from '../characters';
import { Apple, Banknote, Cup, Hand, INK, MoneyCoin, Place, Sparkle } from '../sceneKit';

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

/** Wallet draws a folded wallet with a note peeking out. */
function Wallet(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={8} y={-10} width={44} height={20} rx={2} fill="#9BD3B0" stroke={INK} strokeWidth={1.6} />
      <Rect x={0} y={0} width={64} height={42} rx={8} fill="#8B5A2B" stroke={INK} strokeWidth={2.2} />
      <Path d="M40 14 h24 v16 h-24 a8 8 0 0 1 0 -16 Z" fill="#A9733F" stroke={INK} strokeWidth={1.8} />
      <Circle cx={42} cy={22} r={3} fill={COLORS.gold} />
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

/** GiftBox draws a wrapped present with a bow. */
function GiftBox(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={0} y={10} width={50} height={40} rx={3} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Rect x={-4} y={2} width={58} height={12} rx={2} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Path d="M25 2 v48" stroke={COLORS.gold} strokeWidth={6} />
      <Path d="M25 2 q-14 -16 -18 -4 q4 6 18 4 q14 -16 18 -4 q-4 6 -18 4" fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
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
  商场: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Rect x={26} y={20} width={108} height={86} fill="#C9D6E8" stroke={INK} strokeWidth={2} />
      {[34, 54, 74].map((y) => (
        <G key={y}>
          {[36, 60, 84, 108].map((x) => (
            <Rect key={x} x={x} y={y} width={16} height={12} fill="#fff" stroke={INK} strokeWidth={1.2} />
          ))}
        </G>
      ))}
      <Rect x={66} y={88} width={28} height={18} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      <ShoppingBag x={8} y={74} color={COLORS.red} scale={0.7} />
      <ShoppingBag x={124} y={74} color={COLORS.gold} scale={0.7} />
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
  还有: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Path d="M14 96 h132" stroke={INK} strokeWidth={3} />
      <Apple x={36} y={80} r={14} />
      <Apple x={66} y={80} r={14} />
      <Circle cx={110} cy={74} r={20} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M110 64 v20 M100 74 h20" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      <Apple x={140} y={84} r={10} />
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
  毛: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <MoneyCoin x={46} y={62} label="1" r={28} />
      <SvgText x={86} y={70} fontSize={22} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        =
      </SvgText>
      {Array.from({ length: 10 }, (_, i) => (
        <Circle
          key={i}
          cx={106 + (i % 3) * 16}
          cy={36 + Math.floor(i / 3) * 16}
          r={7}
          fill={COLORS.locked}
          stroke={INK}
          strokeWidth={1.2}
        />
      ))}
    </G>
  ),
  还是: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Cup x={20} y={50} drink="tea" />
      <Cup x={110} y={44} drink="water" />
      <Circle cx={80} cy={66} r={16} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <SvgText x={80} y={74} fontSize={22} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        ?
      </SvgText>
    </G>
  ),
  别的: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Handbag x={10} y={46} color={COLORS.locked} scale={0.8} />
      <Path d="M12 50 l44 42 M56 50 l-44 42" stroke={COLORS.bad} strokeWidth={5} strokeLinecap="round" />
      <Handbag x={74} y={30} color={COLORS.sky} scale={0.6} />
      <Handbag x={112} y={56} color={COLORS.jade} scale={0.6} />
    </G>
  ),
  试: () => (
    <G>
      <Rect x={96} y={14} width={50} height={92} rx={24} fill={COLORS.skySoft} stroke={INK} strokeWidth={2.4} />
      <Path d="M108 30 l20 -10 M108 44 l28 -14" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      <Place x={0} y={22} size={90}>
        <RinaArt />
      </Place>
      <Handbag x={64} y={70} color="#7A4FA3" scale={0.5} />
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
  包: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.redSoft} />
      <Handbag x={44} y={42} color="#7A4FA3" scale={1.2} />
    </G>
  ),
  钱包: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.jadeSoft} />
      <Wallet x={44} y={44} scale={1.1} />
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
  送: () => (
    <G>
      <Place x={-6} y={26} size={80}>
        <LiArt />
      </Place>
      <Place x={96} y={44} size={66}>
        <FamilyArt member={FamilyMember.Brother} />
      </Place>
      <GiftBox x={60} y={50} scale={0.9} />
      <Sparkle x={112} y={30} />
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
