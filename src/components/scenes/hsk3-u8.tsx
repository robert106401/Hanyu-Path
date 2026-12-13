import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK3_U8_WORDS } from '../../content/vocab/hsk3-u8';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { Apple, Banknote, Bubble, INK, MoneyCoin, Place, Sparkle } from '../sceneKit';

/** Backdrop fills the 160×120 picture frame with a soft colour. */
function Backdrop(props: { fill: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.fill} />;
}

type At = { x: number; y: number; scale?: number; color?: string };
const at = (p: At) => `translate(${p.x} ${p.y}) scale(${p.scale ?? 1})`;

/** Shirt draws a collared button shirt about 60 wide and 64 tall. */
function Shirt(props: At) {
  return (
    <G transform={at(props)}>
      <Path d="M18 0 l-18 12 l8 16 l8 -4 v40 h28 v-40 l8 4 l8 -16 l-18 -12 q-12 8 -24 0 Z" fill={props.color ?? COLORS.sky} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M18 0 l12 12 l12 -12" stroke={INK} strokeWidth={2} fill="#fff" strokeLinejoin="round" />
      {[22, 34, 46].map((y) => (
        <Circle key={y} cx={30} cy={y} r={2} fill="#fff" stroke={INK} strokeWidth={1} />
      ))}
    </G>
  );
}

/** Skirt draws a flared skirt about 56 wide and 50 tall. */
function Skirt(props: At) {
  return (
    <G transform={at(props)}>
      <Rect x={12} y={0} width={32} height={8} rx={2} fill={props.color ?? '#F06BA8'} stroke={INK} strokeWidth={2} />
      <Path d="M12 8 h32 l12 42 h-56 Z" fill={props.color ?? '#F06BA8'} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M20 14 l-6 34 M28 14 v34 M36 14 l6 34" stroke="#fff" strokeWidth={1.6} opacity={0.6} />
    </G>
  );
}

/** Tee draws a short-sleeved top about 60 wide and 52 tall. */
function Tee(props: At) {
  return (
    <G transform={at(props)}>
      <Path d="M18 0 l-18 10 l8 14 l8 -4 v32 h28 v-32 l8 4 l8 -14 l-18 -10 q-12 10 -24 0 Z" fill={props.color ?? COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
    </G>
  );
}

/** Shorts draws a pair of shorts about 56 wide and 40 tall. */
function Shorts(props: At) {
  return (
    <G transform={at(props)}>
      <Path d="M4 0 h48 l4 40 h-22 l-6 -20 l-6 20 h-22 Z" fill={props.color ?? COLORS.jade} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M4 6 h48" stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** Shoe draws one sneaker seen from the side, toe to the right, about 56 wide. */
function Shoe(props: At) {
  return (
    <G transform={at(props)}>
      <Path d="M0 30 v-26 h20 q4 12 16 14 q18 2 20 12 Z" fill={props.color ?? COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={-2} y={28} width={60} height={8} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M18 10 l6 6 M14 14 l6 6" stroke="#fff" strokeWidth={2} strokeLinecap="round" />
    </G>
  );
}

/** Coat draws a long buttoned overcoat about 64 wide and 90 tall. */
function Coat(props: At) {
  return (
    <G transform={at(props)}>
      <Path d="M20 0 l-20 14 l4 60 h10 v-50 v66 h36 v-66 v50 h10 l4 -60 l-20 -14 l-12 16 Z" fill={props.color ?? '#9C6B3F'} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M32 16 v74" stroke={INK} strokeWidth={1.6} />
      {[30, 46, 62].map((y) => (
        <Circle key={y} cx={38} cy={y} r={2.4} fill={COLORS.gold} stroke={INK} strokeWidth={1} />
      ))}
    </G>
  );
}

/** Scale draws a market weighing scale showing a reading. */
function Scale(props: { x: number; y: number; reading: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Ellipse cx={40} cy={4} rx={40} ry={8} fill="#C9CED6" stroke={INK} strokeWidth={2} />
      <Rect x={32} y={10} width={16} height={14} fill="#9AA3AF" stroke={INK} strokeWidth={2} />
      <Rect x={4} y={24} width={72} height={34} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={14} y={30} width={52} height={20} rx={3} fill="#21323F" />
      <SvgText x={40} y={45} fontSize={13} fontWeight="900" fill="#7CF29A" textAnchor="middle" fontFamily={FONT.ui}>
        {props.reading}
      </SvgText>
    </G>
  );
}

/** Mirror draws a standing full-length mirror. */
function Mirror(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={44} height={92} rx={22} fill="#D8EEFB" stroke={INK} strokeWidth={2.4} />
      <Path d="M10 20 l14 -10 M10 34 l22 -16" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
      <Path d="M6 92 l-6 10 M38 92 l6 10" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    </G>
  );
}

/** HSK3_U8_SCENES draws every word taught in HSK 3 unit 8 (clothes shopping). */
export const HSK3_U8_SCENES: Record<keyof typeof HSK3_U8_WORDS, () => ReactNode> = {
  衬衫: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Path d="M80 10 v8 M60 26 l20 -8 l20 8" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Shirt x={50} y={22} scale={1.4} />
    </G>
  ),
  裙子: () => (
    <G>
      <Backdrop fill={COLORS.redSoft} />
      <Skirt x={44} y={22} scale={1.3} />
    </G>
  ),
  上衣: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Tee x={46} y={18} scale={1.15} />
      <Path d="M54 92 h52 v16 h-52 Z" fill="#3B5B8C" stroke={INK} strokeWidth={2} opacity={0.35} />
      <Path d="M128 30 l10 -10" stroke={COLORS.jade} strokeWidth={4} strokeLinecap="round" />
      <Path d="M124 26 l4 4" stroke={COLORS.jade} strokeWidth={4} strokeLinecap="round" />
    </G>
  ),
  试: () => (
    <G>
      <Backdrop fill={COLORS.jadeSoft} />
      <Mirror x={102} y={10} />
      <Place x={8} y={22} size={86}>
        <RinaArt />
      </Place>
      <Shirt x={60} y={56} scale={0.6} color={COLORS.gold} />
    </G>
  ),
  大小: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Tee x={10} y={40} scale={0.7} color={COLORS.jade} />
      <Tee x={60} y={30} scale={0.95} color={COLORS.jade} />
      <Tee x={110} y={20} scale={0.75} color={COLORS.jade} />
      <SvgText x={31} y={100} fontSize={14} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        S
      </SvgText>
      <SvgText x={88} y={100} fontSize={14} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        M
      </SvgText>
      <SvgText x={132} y={100} fontSize={14} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        L
      </SvgText>
    </G>
  ),
  合适: () => (
    <G>
      <Backdrop fill={COLORS.jadeSoft} />
      <Place x={22} y={16} size={92}>
        <LiArt />
      </Place>
      <Circle cx={128} cy={40} r={18} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M119 40 l6 7 l12 -14" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  比较: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Rect x={20} y={90} width={120} height={10} rx={5} fill={COLORS.line} stroke={INK} strokeWidth={1.6} />
      <Rect x={20} y={90} width={84} height={10} rx={5} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Banknote x={30} y={30} label="¥¥" rotate={-6} />
      <Banknote x={62} y={40} label="¥¥" rotate={6} />
    </G>
  ),
  更: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Rect x={22} y={70} width={30} height={34} rx={4} fill={COLORS.sky} stroke={INK} strokeWidth={2} opacity={0.5} />
      <Rect x={64} y={48} width={30} height={56} rx={4} fill={COLORS.sky} stroke={INK} strokeWidth={2} opacity={0.75} />
      <Rect x={106} y={18} width={30} height={86} rx={4} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Sparkle x={121} y={10} r={7} />
    </G>
  ),
  挺: () => (
    <G>
      <Backdrop fill={COLORS.jadeSoft} />
      <Skirt x={22} y={30} scale={1} color={COLORS.sky} />
      <Place x={86} y={26} size={76} flip>
        <RinaArt />
      </Place>
      <Path d="M90 24 l6 -12 l6 12 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
      <Bubble x={92} y={0} w={44} label="好！" hanzi />
    </G>
  ),
  短: () => (
    <G>
      <Backdrop fill={COLORS.redSoft} />
      <Path d="M28 30 h28 l6 70 h-40 Z" fill={COLORS.sky} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M104 30 h28 l4 30 h-36 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M100 74 v24 M136 74 v24" stroke={INK} strokeWidth={1.4} strokeDasharray="4 3" />
      <Path d="M96 98 h44" stroke={INK} strokeWidth={1.4} strokeDasharray="4 3" />
    </G>
  ),
  难看: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Shirt x={18} y={28} scale={1.1} color="#8E9A4B" />
      <Circle cx={30} cy={56} r={5} fill="#C77DFF" />
      <Circle cx={58} cy={46} r={4} fill={COLORS.flame} />
      <Circle cx={118} cy={52} r={22} fill="#FFE3B0" stroke={INK} strokeWidth={2} />
      <Circle cx={110} cy={48} r={2.4} fill={INK} />
      <Circle cx={126} cy={48} r={2.4} fill={INK} />
      <Path d="M108 62 q10 -8 20 0" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </G>
  ),
  选: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Tee x={8} y={30} scale={0.75} color={COLORS.red} />
      <Tee x={58} y={30} scale={0.75} color={COLORS.jade} />
      <Tee x={108} y={30} scale={0.75} color={COLORS.gold} />
      <Path d="M80 92 l-6 -14 l14 4 Z" fill={INK} />
      <Path d="M86 86 l10 12" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Rect x={54} y={24} width={52} height={50} rx={8} fill="none" stroke={COLORS.jade} strokeWidth={3} strokeDasharray="6 4" />
    </G>
  ),
  一样: () => (
    <G>
      <Backdrop fill={COLORS.jadeSoft} />
      <Shirt x={14} y={26} scale={1} color={COLORS.gold} />
      <SvgText x={80} y={68} fontSize={28} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        =
      </SvgText>
      <Shirt x={96} y={26} scale={1} color={COLORS.gold} />
    </G>
  ),
  旧: () => (
    <G>
      <Backdrop fill="#EFE8DC" />
      <Shoe x={40} y={50} scale={1.4} color="#9B8B7A" />
      <Path d="M58 64 l6 4 l-4 4" stroke={INK} strokeWidth={1.6} fill="none" />
      <Circle cx={92} cy={72} r={3} fill={INK} opacity={0.5} />
      <Path d="M30 44 q-6 -8 0 -14 M120 40 q6 -8 0 -14" stroke={COLORS.muted} strokeWidth={2} fill="none" />
    </G>
  ),
  换: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Tee x={10} y={34} scale={0.8} color={COLORS.red} />
      <Tee x={102} y={34} scale={0.8} color={COLORS.sky} />
      <Path d="M62 46 h36 l-8 -8 M98 72 h-36 l8 8" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  别的: () => (
    <G>
      <Backdrop fill={COLORS.redSoft} />
      <Shirt x={12} y={30} scale={1} color={COLORS.sky} />
      <Rect x={84} y={24} width={64} height={70} rx={10} fill="#fff" stroke={INK} strokeWidth={2} strokeDasharray="6 4" />
      <Circle cx={100} cy={46} r={8} fill={COLORS.red} />
      <Circle cx={124} cy={46} r={8} fill={COLORS.jade} />
      <Circle cx={100} cy={72} r={8} fill={COLORS.gold} />
      <Circle cx={124} cy={72} r={8} fill="#C77DFF" />
    </G>
  ),
  短裤: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Shorts x={44} y={30} scale={1.3} />
    </G>
  ),
  选择: () => (
    <G>
      <Backdrop fill={COLORS.jadeSoft} />
      <Place x={40} y={30} size={80}>
        <RinaArt />
      </Place>
      <Shoe x={4} y={30} scale={0.6} color={COLORS.sky} />
      <Shoe x={120} y={30} scale={0.6} color={COLORS.red} />
      <Bubble x={58} y={2} w={44} label="?" />
    </G>
  ),
  鞋: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Shoe x={46} y={46} scale={1.2} />
    </G>
  ),
  双: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Shoe x={20} y={56} scale={1} color={COLORS.jade} />
      <Shoe x={84} y={56} scale={1} color={COLORS.jade} />
      <SvgText x={80} y={32} fontSize={22} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        ×2
      </SvgText>
    </G>
  ),
  大衣: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Coat x={48} y={14} />
      <Circle cx={20} cy={24} r={3} fill="#fff" />
      <Circle cx={136} cy={40} r={3} fill="#fff" />
      <Circle cx={28} cy={70} r={3} fill="#fff" />
      <Circle cx={130} cy={88} r={3} fill="#fff" />
    </G>
  ),
  一共: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Rect x={44} y={10} width={72} height={100} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      {[26, 40, 54].map((y) => (
        <G key={y}>
          <Path d={`M54 ${y} h28`} stroke={COLORS.muted} strokeWidth={3} strokeLinecap="round" />
          <Path d={`M92 ${y} h14`} stroke={COLORS.muted} strokeWidth={3} strokeLinecap="round" />
        </G>
      ))}
      <Path d="M52 68 h56" stroke={INK} strokeWidth={2} strokeDasharray="4 3" />
      <SvgText x={80} y={94} fontSize={18} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        ¥350
      </SvgText>
    </G>
  ),
  满意: () => (
    <G>
      <Backdrop fill={COLORS.jadeSoft} />
      <Place x={6} y={20} size={90}>
        <RinaArt />
      </Place>
      <Coat x={96} y={22} scale={0.8} color={COLORS.red} />
      <Sparkle x={92} y={22} r={7} />
      <Sparkle x={150} y={16} r={6} />
    </G>
  ),
  斤: () => (
    <G>
      <Backdrop fill={COLORS.redSoft} />
      <Scale x={40} y={46} reading="500 g" />
      <Apple x={66} y={34} r={14} />
      <Apple x={92} y={34} r={14} />
    </G>
  ),
  公斤: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Scale x={40} y={46} reading="1 kg" />
      <Apple x={56} y={34} r={13} />
      <Apple x={80} y={30} r={13} />
      <Apple x={104} y={34} r={13} />
    </G>
  ),
  毛: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <MoneyCoin x={50} y={60} label="¥1" r={24} />
      <SvgText x={88} y={68} fontSize={22} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        =
      </SvgText>
      {[0, 1, 2, 3, 4].map((i) => (
        <Circle key={i} cx={112 + (i % 3) * 14} cy={i < 3 ? 52 : 70} r={6} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
      ))}
      <SvgText x={126} y={98} fontSize={12} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        ×10
      </SvgText>
    </G>
  ),
  角: () => (
    <G>
      <Backdrop fill={COLORS.jadeSoft} />
      <Rect x={30} y={34} width={100} height={50} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <SvgText x={80} y={68} fontSize={22} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        ¥0.5
      </SvgText>
      <Path d="M30 34 l-10 -14 h20 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
    </G>
  ),
};
