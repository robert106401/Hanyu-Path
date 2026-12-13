import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK3_U7_WORDS } from '../../content/vocab/hsk3-u7';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt, WangArt } from '../characters';
import { Bowl, Bubble, Cake, Cup, INK, Place, Sparkle } from '../sceneKit';

/** Backdrop fills the 160×120 picture frame with a soft colour. */
function Backdrop(props: { fill: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.fill} />;
}

/** Bottle draws a plastic drinking bottle with a cap and label. */
function Bottle(props: { x: number; y: number; liquid?: string; label?: string; scale?: number; empty?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={10} y={0} width={14} height={10} rx={2} fill={COLORS.sky} stroke={INK} strokeWidth={1.8} />
      <Path d="M8 10 h18 q8 8 8 18 v44 a6 6 0 0 1 -6 6 h-22 a6 6 0 0 1 -6 -6 v-44 q0 -10 8 -18 Z" fill="#EAF6FF" stroke={INK} strokeWidth={2} />
      {!props.empty && <Path d="M2 36 h30 v36 a6 6 0 0 1 -6 6 h-18 a6 6 0 0 1 -6 -6 Z" fill={props.liquid ?? '#BFE3FB'} opacity={0.85} />}
      {props.label && (
        <G>
          <Rect x={2} y={40} width={30} height={16} fill="#fff" stroke={INK} strokeWidth={1.4} />
          <SvgText x={17} y={52} fontSize={10} fontWeight="900" fill={COLORS.sky} textAnchor="middle" fontFamily={FONT.hanzi}>
            {props.label}
          </SvgText>
        </G>
      )}
      <Path d="M8 22 v40" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.8} />
    </G>
  );
}

/** Watermelon draws a slice of watermelon, flat side down. */
function MelonSlice(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M0 0 a40 40 0 0 0 80 0 Z" fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M5 0 a35 35 0 0 0 70 0 Z" fill="#FF6B6B" />
      {[18, 30, 40, 50, 62].map((x, i) => (
        <Ellipse key={x} cx={x} cy={i % 2 ? 16 : 9} rx={2} ry={3.2} fill={INK} />
      ))}
    </G>
  );
}

/** Banana draws one curved yellow banana. */
function Banana(props: { x: number; y: number; rotate?: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0}) scale(${props.scale ?? 1})`}>
      <Path d="M0 0 q30 34 70 6 q-6 -4 -10 -2 q-30 18 -54 -10 Z" fill="#FFD84D" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M-4 -4 l6 6" stroke="#6B4B1F" strokeWidth={4} strokeLinecap="round" />
      <Path d="M66 4 l6 0" stroke="#6B4B1F" strokeWidth={4} strokeLinecap="round" />
    </G>
  );
}

/** Drumstick draws a roast chicken leg. */
function Drumstick(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M0 18 q-4 -22 20 -24 q22 0 22 18 q0 18 -22 20 q-14 2 -20 -14 Z" fill="#D9893A" stroke={INK} strokeWidth={2} />
      <Path d="M36 22 l18 14" stroke="#FFF3E0" strokeWidth={8} strokeLinecap="round" />
      <Path d="M36 22 l18 14" stroke={INK} strokeWidth={1.4} strokeLinecap="round" opacity={0.4} />
      <Circle cx={56} cy={34} r={5} fill="#FFF3E0" stroke={INK} strokeWidth={1.6} />
      <Circle cx={56} cy={42} r={5} fill="#FFF3E0" stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** Belly draws a round tummy, used for hungry and full. */
function Tummy(props: { x: number; y: number; r: number; fill: string }) {
  return <Circle cx={props.x} cy={props.y} r={props.r} fill={props.fill} stroke={INK} strokeWidth={2} />;
}

/** Menu draws an open menu card with dish lines and prices. */
function MenuCard(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={70} height={92} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={0} y={0} width={70} height={22} rx={6} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <SvgText x={35} y={16} fontSize={13} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.hanzi}>
        菜单
      </SvgText>
      {[34, 50, 66, 82].map((y) => (
        <G key={y}>
          <Path d={`M8 ${y} h34`} stroke={COLORS.muted} strokeWidth={3} strokeLinecap="round" />
          <Path d={`M52 ${y} h10`} stroke={COLORS.goldEdge} strokeWidth={3} strokeLinecap="round" />
        </G>
      ))}
    </G>
  );
}

/** Scooter draws a delivery scooter carrying a food box. */
function Scooter(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Circle cx={14} cy={50} r={11} fill="#fff" stroke={INK} strokeWidth={3} />
      <Circle cx={74} cy={50} r={11} fill="#fff" stroke={INK} strokeWidth={3} />
      <Path d="M10 40 h40 l10 -24 h8 l8 34 h-62 Z" fill={COLORS.jade} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={2} y={8} width={34} height={30} rx={4} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <SvgText x={19} y={29} fontSize={12} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.hanzi}>
        饭
      </SvgText>
      <Path d="M64 16 l6 -10 h8" stroke={INK} strokeWidth={3} strokeLinecap="round" fill="none" />
    </G>
  );
}

/** HSK3_U7_SCENES draws every word taught in HSK 3 unit 7 (takeaway & treats). */
export const HSK3_U7_SCENES: Record<keyof typeof HSK3_U7_WORDS, () => ReactNode> = {
  饿: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Place x={8} y={18} size={92}>
        <RinaArt />
      </Place>
      <Bowl x={96} y={64} />
      <Path d="M100 30 q6 -8 12 0 t12 0 t12 0" stroke={COLORS.flame} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Bubble x={92} y={8} w={50} label="饿…" hanzi />
    </G>
  ),
  渴: () => (
    <G>
      <Backdrop fill="#FFE9D6" />
      <Circle cx={136} cy={24} r={14} fill={COLORS.gold} />
      <Place x={6} y={20} size={90}>
        <LiArt />
      </Place>
      <Cup x={100} y={56} drink="water" />
      <Path d="M86 50 q4 8 0 12" stroke={COLORS.sky} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path d="M78 40 q3 6 0 9" stroke={COLORS.sky} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  饱: () => (
    <G>
      <Backdrop fill={COLORS.jadeSoft} />
      <Tummy x={56} y={70} r={36} fill="#F7D9BF" />
      <Path d="M44 52 q12 -8 24 0" stroke={INK} strokeWidth={2} fill="none" opacity={0.4} />
      <Circle cx={56} cy={80} r={3} fill={INK} opacity={0.5} />
      <Bowl x={98} y={56} />
      <Path d="M30 24 q26 -16 52 0" stroke={COLORS.jade} strokeWidth={4} fill="none" strokeLinecap="round" />
      <SvgText x={126} y={42} fontSize={22} fontWeight="900" fill={COLORS.jade} textAnchor="middle" fontFamily={FONT.ui}>
        ✓
      </SvgText>
    </G>
  ),
  特别: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      {[22, 52, 82].map((x) => (
        <Circle key={x} cx={x} cy={70} r={14} fill="#fff" stroke={INK} strokeWidth={2} />
      ))}
      <Circle cx={124} cy={62} r={24} fill={COLORS.gold} stroke={INK} strokeWidth={2.4} />
      <Sparkle x={124} y={62} r={12} color="#fff" />
      <Sparkle x={150} y={30} r={7} />
      <Sparkle x={100} y={28} r={5} />
    </G>
  ),
  方便面: () => (
    <G>
      <Backdrop fill={COLORS.redSoft} />
      <Path d="M40 40 h80 l-10 66 h-60 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={36} y={30} width={88} height={14} rx={4} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Path d="M54 62 q8 -8 16 0 t16 0 t16 0 M54 76 q8 -8 16 0 t16 0 t16 0" stroke={COLORS.goldEdge} strokeWidth={3} fill="none" />
      <Path d="M70 24 q-6 -8 0 -16 M90 24 q-6 -8 0 -16" stroke={COLORS.muted} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </G>
  ),
  菜单: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <MenuCard x={45} y={14} />
    </G>
  ),
  外卖: () => (
    <G>
      <Backdrop fill={COLORS.jadeSoft} />
      <Path d="M0 104 h160" stroke={COLORS.lineEdge} strokeWidth={3} />
      <Scooter x={36} y={42} />
      <Path d="M12 60 h16 M6 72 h18" stroke={COLORS.muted} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  先: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Circle cx={40} cy={60} r={24} fill={COLORS.red} stroke={INK} strokeWidth={2.4} />
      <SvgText x={40} y={70} fontSize={28} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.ui}>
        1
      </SvgText>
      <Path d="M70 60 h20" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Circle cx={120} cy={60} r={18} fill="#fff" stroke={INK} strokeWidth={2} opacity={0.5} />
      <SvgText x={120} y={68} fontSize={20} fontWeight="900" fill={COLORS.muted} textAnchor="middle" fontFamily={FONT.ui}>
        2
      </SvgText>
    </G>
  ),
  然后: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Circle cx={36} cy={60} r={18} fill="#fff" stroke={INK} strokeWidth={2} opacity={0.5} />
      <SvgText x={36} y={68} fontSize={20} fontWeight="900" fill={COLORS.muted} textAnchor="middle" fontFamily={FONT.ui}>
        1
      </SvgText>
      <Path d="M62 60 h28 l-8 -8 M90 60 l-8 8" stroke={INK} strokeWidth={3} strokeLinecap="round" fill="none" />
      <Circle cx={122} cy={60} r={24} fill={COLORS.jade} stroke={INK} strokeWidth={2.4} />
      <SvgText x={122} y={70} fontSize={28} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.ui}>
        2
      </SvgText>
    </G>
  ),
  鸡: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Ellipse cx={80} cy={96} rx={56} ry={10} fill="#fff" stroke={INK} strokeWidth={2} />
      <Drumstick x={36} y={56} scale={1.1} />
      <Drumstick x={80} y={52} scale={0.9} />
    </G>
  ),
  饮料: () => (
    <G>
      <Backdrop fill={COLORS.redSoft} />
      <Bottle x={20} y={24} liquid="#FF9F43" scale={1} />
      <Bottle x={64} y={24} liquid="#7ED957" scale={1} />
      <Bottle x={108} y={24} liquid="#C77DFF" scale={1} />
    </G>
  ),
  矿泉水: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Path d="M10 100 l30 -50 l20 30 l20 -40 l30 60 Z" fill="#B9D6EA" opacity={0.6} />
      <Bottle x={96} y={20} label="水" scale={1.15} />
    </G>
  ),
  瓶子: () => (
    <G>
      <Backdrop fill={COLORS.jadeSoft} />
      <Bottle x={62} y={18} empty scale={1.2} />
    </G>
  ),
  或者: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Cup x={14} y={50} drink="tea" />
      <Circle cx={80} cy={66} r={14} fill="#fff" stroke={INK} strokeWidth={2} />
      <SvgText x={80} y={73} fontSize={18} fontWeight="900" fill={COLORS.sky} textAnchor="middle" fontFamily={FONT.ui}>
        ?
      </SvgText>
      <Bottle x={112} y={30} liquid="#FF9F43" scale={0.9} />
    </G>
  ),
  或: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <G transform="translate(10 44) scale(0.8)">
        <Bowl x={0} y={0} rice />
      </G>
      <Circle cx={80} cy={66} r={14} fill="#fff" stroke={INK} strokeWidth={2} />
      <SvgText x={80} y={73} fontSize={18} fontWeight="900" fill={COLORS.sky} textAnchor="middle" fontFamily={FONT.ui}>
        ?
      </SvgText>
      <G transform="translate(100 44) scale(0.8)">
        <Bowl x={0} y={0} fill={COLORS.goldEdge} chopsticks />
      </G>
    </G>
  ),
  请客: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Place x={4} y={22} size={84}>
        <LiArt />
      </Place>
      <Place x={76} y={30} size={76} flip>
        <RinaArt />
      </Place>
      <Rect x={58} y={8} width={42} height={24} rx={4} fill="#9BD3B0" stroke={INK} strokeWidth={2} />
      <Circle cx={79} cy={20} r={6} fill="none" stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  客人: () => (
    <G>
      <Backdrop fill={COLORS.redSoft} />
      <Rect x={14} y={14} width={50} height={96} fill="#B5835A" stroke={INK} strokeWidth={2} />
      <Circle cx={56} cy={64} r={3} fill={COLORS.gold} />
      <Place x={66} y={26} size={84}>
        <WangArt />
      </Place>
      <Bubble x={74} y={6} w={64} label="你好！" hanzi />
    </G>
  ),
  服务: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Place x={14} y={22} size={86}>
        <LiArt />
      </Place>
      <Ellipse cx={116} cy={58} rx={30} ry={6} fill="#C9CED6" stroke={INK} strokeWidth={2} />
      <Path d="M90 56 q26 -36 52 0 Z" fill="#E4E8EE" stroke={INK} strokeWidth={2} />
      <Circle cx={116} cy={22} r={4} fill={INK} />
      <Sparkle x={148} y={18} r={6} />
    </G>
  ),
  新鲜: () => (
    <G>
      <Backdrop fill={COLORS.jadeSoft} />
      <MelonSlice x={40} y={56} />
      <Path d="M70 26 q16 -16 30 -4 q-14 10 -30 4 Z" fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
      <Circle cx={32} cy={40} r={4} fill={COLORS.sky} />
      <Circle cx={128} cy={44} r={3} fill={COLORS.sky} />
      <Sparkle x={136} y={24} r={8} />
      <Sparkle x={24} y={22} r={6} />
    </G>
  ),
  西瓜: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Ellipse cx={56} cy={66} rx={40} ry={34} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M36 38 q-8 28 0 56 M56 32 v68 M76 38 q8 28 0 56" stroke="#1B7A45" strokeWidth={4} fill="none" />
      <MelonSlice x={96} y={72} scale={0.7} />
    </G>
  ),
  蛋糕: () => (
    <G>
      <Backdrop fill={COLORS.redSoft} />
      <Ellipse cx={80} cy={96} rx={54} ry={9} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={36} y={50} width={88} height={42} rx={8} fill="#FFE4A8" stroke={INK} strokeWidth={2} />
      <Path d="M36 60 q11 12 22 0 t22 0 t22 0 t22 0" stroke="#fff" strokeWidth={6} fill="none" />
      <Circle cx={58} cy={46} r={6} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Circle cx={80} cy={44} r={6} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Circle cx={102} cy={46} r={6} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  糖: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Path d="M40 60 l-16 -12 v24 Z M120 60 l16 -12 v24 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Ellipse cx={80} cy={60} rx={40} ry={22} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Path d="M58 46 q22 28 44 0" stroke="#fff" strokeWidth={5} fill="none" />
      <Path d="M60 76 q20 -26 40 0" stroke="#fff" strokeWidth={5} fill="none" opacity={0.6} />
    </G>
  ),
  甜: () => (
    <G>
      <Backdrop fill={COLORS.goldSoft} />
      <Place x={6} y={20} size={90}>
        <RinaArt />
      </Place>
      <Path d="M108 44 l-14 -10 v20 Z M140 44 l14 -10 v20 Z" fill="#F7A8C4" stroke={INK} strokeWidth={1.6} />
      <Ellipse cx={124} cy={44} rx={18} ry={12} fill="#F7A8C4" stroke={INK} strokeWidth={1.6} />
      <Path d="M112 82 q12 -10 24 0 q-12 14 -24 0" fill={COLORS.red} />
      <Sparkle x={150} y={78} r={6} />
    </G>
  ),
  尝: () => (
    <G>
      <Backdrop fill={COLORS.jadeSoft} />
      <Place x={6} y={20} size={90}>
        <LiArt />
      </Place>
      <Path d="M80 58 L128 30" stroke="#C9CED6" strokeWidth={5} strokeLinecap="round" />
      <Ellipse cx={78} cy={60} rx={9} ry={6} fill="#C9CED6" stroke={INK} strokeWidth={1.6} />
      <Cake x={92} y={58} />
      <Bubble x={100} y={8} w={46} label="？" hanzi />
    </G>
  ),
  香蕉: () => (
    <G>
      <Backdrop fill={COLORS.skySoft} />
      <Banana x={34} y={46} scale={1.1} />
      <Banana x={44} y={34} rotate={-12} scale={1.05} />
      <Banana x={56} y={56} rotate={10} />
    </G>
  ),
};
