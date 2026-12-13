import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { WordId } from '../../content/words';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { INK, MapPin, Place, Sparkle } from '../sceneKit';

/** Backdrop fills the 160×120 picture box with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.skySoft} />;
}

/** Car draws a small side-view car. */
function Car(props: { x: number; y: number; color: string; flip?: boolean }) {
  const t = props.flip ? ` translate(44 0) scale(-1 1)` : '';
  return (
    <G transform={`translate(${props.x} ${props.y})${t}`}>
      <Path
        d="M0 18 v-8 l8 -2 l6 -8 h16 l8 8 l6 2 v8 Z"
        fill={props.color}
        stroke={INK}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <Path d="M16 2 h12 l5 6 h-20 Z" fill="#BFE3FA" />
      <Circle cx={10} cy={18} r={4.5} fill={INK} />
      <Circle cx={34} cy={18} r={4.5} fill={INK} />
    </G>
  );
}

/** Bus draws a long coach seen from the side. */
function Bus(props: { x: number; y: number; color?: string; w?: number }) {
  const w = props.w ?? 90;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={w} height={34} rx={6} fill={props.color ?? COLORS.gold} stroke={INK} strokeWidth={1.8} />
      {Array.from({ length: Math.floor((w - 16) / 18) }, (_, i) => (
        <Rect key={i} x={8 + i * 18} y={6} width={14} height={12} rx={2} fill="#BFE3FA" stroke={INK} strokeWidth={1} />
      ))}
      <Circle cx={18} cy={34} r={6} fill={INK} />
      <Circle cx={w - 18} cy={34} r={6} fill={INK} />
    </G>
  );
}

/** Train draws a streamlined bullet train. */
function Train(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M0 0 h96 q34 0 44 26 h-140 Z" fill="#fff" stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <Path d="M0 16 h132" stroke={COLORS.sky} strokeWidth={4} />
      <Path d="M104 4 q16 2 24 14 h-24 Z" fill="#BFE3FA" stroke={INK} strokeWidth={1.2} />
      <Rect x={10} y={4} width={14} height={8} rx={2} fill="#BFE3FA" />
      <Rect x={32} y={4} width={14} height={8} rx={2} fill="#BFE3FA" />
      <Rect x={54} y={4} width={14} height={8} rx={2} fill="#BFE3FA" />
      <Rect x={76} y={4} width={14} height={8} rx={2} fill="#BFE3FA" />
      <Path d="M-6 30 h152" stroke={INK} strokeWidth={2} />
    </G>
  );
}

/** Road draws a grey road across the scene with a dashed centre line. */
function Road(props: { y: number; h?: number }) {
  const h = props.h ?? 30;
  return (
    <G>
      <Rect x={0} y={props.y} width={160} height={h} fill="#8C8A96" />
      <Path d={`M0 ${props.y + h / 2} h160`} stroke="#fff" strokeWidth={2.4} strokeDasharray="10 8" />
    </G>
  );
}

/** Scooter draws an electric scooter with a battery bolt. */
function Scooter(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Circle cx={0} cy={40} r={10} fill="#fff" stroke={INK} strokeWidth={2.4} />
      <Circle cx={62} cy={40} r={10} fill="#fff" stroke={INK} strokeWidth={2.4} />
      <Path d="M0 40 l12 -8 h34 l16 8 M54 32 l-8 -30 h-10" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Rect x={12} y={20} width={30} height={12} rx={4} fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
      <Path d="M28 22 l-4 5 h5 l-3 5" stroke="#fff" strokeWidth={1.6} fill="none" />
      <Rect x={10} y={14} width={22} height={6} rx={3} fill={INK} />
    </G>
  );
}

/** Pump draws a petrol pump with hose. */
function Pump(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={32} height={56} rx={4} fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      <Rect x={6} y={6} width={20} height={14} rx={2} fill="#fff" stroke={INK} strokeWidth={1.2} />
      <Path d="M32 20 q14 4 10 24 l-4 8" stroke={INK} strokeWidth={2.4} fill="none" />
      <Rect x={-4} y={56} width={40} height={6} fill={INK} />
    </G>
  );
}

/** Light draws a traffic light, with one lamp lit. */
function Light(props: { x: number; y: number; lit: 'red' | 'green' }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={-2} y={40} width={4} height={30} fill={INK} />
      <Rect x={-9} y={0} width={18} height={42} rx={5} fill={INK} />
      <Circle cx={0} cy={10} r={5} fill={props.lit === 'red' ? COLORS.red : '#555'} />
      <Circle cx={0} cy={30} r={5} fill={props.lit === 'green' ? COLORS.jade : '#555'} />
    </G>
  );
}

/** TurnArrow draws a bent arrow turning left or right. */
function TurnArrow(props: { x: number; y: number; left?: boolean }) {
  const d = props.left ? -1 : 1;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${d} 1)`}>
      <Path
        d="M-6 40 v-24 q0 -10 10 -10 h14 v-8 l14 14 l-14 14 v-8 h-12 v22 Z"
        fill={COLORS.gold}
        stroke={INK}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
    </G>
  );
}

/** Label draws hanzi or text on a small white tag. */
function Label(props: { x: number; y: number; w: number; text: string; hanzi?: boolean }) {
  return (
    <G>
      <Rect x={props.x} y={props.y} width={props.w} height={22} rx={5} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <SvgText
        x={props.x + props.w / 2}
        y={props.y + 16}
        fontSize={13}
        fontWeight="900"
        fill={INK}
        textAnchor="middle"
        fontFamily={props.hanzi ? FONT.hanzi : FONT.ui}
      >
        {props.text}
      </SvgText>
    </G>
  );
}

/** Building draws a simple city block with windows. */
function Building(props: { x: number; y: number; w: number; h: number; color?: string }) {
  return (
    <G>
      <Rect
        x={props.x}
        y={props.y}
        width={props.w}
        height={props.h}
        fill={props.color ?? '#F1E3CF'}
        stroke={INK}
        strokeWidth={1.6}
      />
      {Array.from({ length: Math.floor((props.h - 8) / 14) }, (_, r) => (
        <G key={r}>
          <Rect x={props.x + 5} y={props.y + 6 + r * 14} width={8} height={8} fill="#BFE3FA" />
          <Rect x={props.x + props.w - 13} y={props.y + 6 + r * 14} width={8} height={8} fill="#BFE3FA" />
        </G>
      ))}
    </G>
  );
}

export const HSK4_U11_SCENES: Partial<Record<WordId, () => ReactNode>> = {
  交通: () => (
    <G>
      <Backdrop />
      <Building x={8} y={20} w={30} h={58} />
      <Building x={124} y={30} w={30} h={48} color="#E2E7F0" />
      <Road y={78} h={34} />
      <Car x={14} y={74} color={COLORS.red} />
      <Bus x={62} y={60} w={74} color={COLORS.sky} />
      <Light x={52} y={10} lit="green" />
    </G>
  ),
  堵车: () => (
    <G>
      <Backdrop color="#E8E6EE" />
      <Road y={56} h={56} />
      <Car x={4} y={56} color={COLORS.red} />
      <Car x={56} y={56} color={COLORS.sky} />
      <Car x={108} y={56} color={COLORS.gold} />
      <Car x={20} y={86} color={COLORS.jade} />
      <Car x={72} y={86} color="#fff" />
      <Car x={124} y={86} color={COLORS.flame} />
      <Path d="M36 30 q4 -10 10 0 M86 24 q4 -10 10 0" stroke={COLORS.red} strokeWidth={2.4} fill="none" />
      <SvgText x={126} y={36} fontSize={26} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        !!
      </SvgText>
    </G>
  ),
  道路: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Path d="M60 0 h40 l50 120 h-140 Z" fill="#8C8A96" />
      <Path d="M80 6 v12 M80 30 v16 M80 60 v20 M80 94 v24" stroke="#fff" strokeWidth={3} />
      <Circle cx={22} cy={40} r={14} fill={COLORS.jade} stroke={INK} strokeWidth={1.4} />
      <Circle cx={140} cy={40} r={14} fill={COLORS.jade} stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  公路: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M0 70 q40 -30 80 -20 t80 -30" stroke="#8C8A96" strokeWidth={22} fill="none" />
      <Path d="M0 70 q40 -30 80 -20 t80 -30" stroke="#fff" strokeWidth={2} strokeDasharray="8 6" fill="none" />
      <Path d="M0 100 q60 -20 160 -10 v30 h-160 Z" fill="#9AD9A8" />
      <Car x={60} y={34} color={COLORS.red} />
    </G>
  ),
  高速: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Road y={70} h={40} />
      <Rect x={20} y={14} width={90} height={34} rx={4} fill={COLORS.jade} stroke={INK} strokeWidth={1.8} />
      <Rect x={62} y={48} width={4} height={22} fill={INK} />
      <SvgText x={65} y={38} fontSize={20} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.ui}>
        G6
      </SvgText>
      <Car x={84} y={70} color={COLORS.red} />
      <Path d="M80 76 h-24 M80 86 h-32" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    </G>
  ),
  公里: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M40 104 v-40 a20 20 0 0 1 40 0 v40 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <SvgText x={60} y={78} fontSize={20} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        5
      </SvgText>
      <SvgText x={60} y={96} fontSize={12} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        km
      </SvgText>
      <Path d="M92 90 h50 M92 84 v12 M142 84 v12" stroke={INK} strokeWidth={2} />
      <MapPin x={136} y={40} />
    </G>
  ),
  大巴: () => (
    <G>
      <Backdrop />
      <Road y={88} h={24} />
      <Bus x={14} y={44} w={132} color={COLORS.flame} />
    </G>
  ),
  动车: () => (
    <G>
      <Backdrop />
      <Path d="M0 90 h160" stroke="#9C97A6" strokeWidth={6} />
      <Train x={8} y={56} />
      <Path d="M8 46 h-6 M14 38 h-10" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    </G>
  ),
  乘: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Bus x={56} y={40} w={96} color={COLORS.sky} />
      <Place x={6} y={36} size={66}>
        <RinaArt />
      </Place>
      <Path d="M62 90 l12 -10" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
    </G>
  ),
  乘坐: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={10} y={20} width={140} height={84} rx={10} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={22} y={30} width={50} height={30} rx={4} fill="#BFE3FA" stroke={INK} strokeWidth={1.4} />
      <Rect x={88} y={30} width={50} height={30} rx={4} fill="#BFE3FA" stroke={INK} strokeWidth={1.4} />
      <Place x={40} y={44} size={58}>
        <LiArt />
      </Place>
      <Rect x={30} y={88} width={100} height={12} rx={4} fill={COLORS.sky} stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  电动车: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Scooter x={46} y={50} />
      <Path d="M120 30 l-8 12 h10 l-6 12" stroke={COLORS.gold} strokeWidth={4} fill="none" strokeLinejoin="round" />
    </G>
  ),
  停车: () => (
    <G>
      <Backdrop color="#E8E6EE" />
      <Path d="M30 100 v-40 h44 v40" stroke="#fff" strokeWidth={3} fill="none" />
      <Car x={30} y={70} color={COLORS.red} />
      <Path d="M100 76 h28 M100 76 l8 -6 M100 76 l8 6" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Rect x={116} y={14} width={30} height={30} rx={6} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <SvgText x={131} y={38} fontSize={24} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.ui}>
        P
      </SvgText>
    </G>
  ),
  车位: () => (
    <G>
      <Backdrop color="#E8E6EE" />
      <Path d="M20 104 h120 M20 50 v54 M60 50 v54 M100 50 v54 M140 50 v54" stroke="#fff" strokeWidth={3} />
      <Car x={18} y={74} color={COLORS.red} />
      <Car x={98} y={74} color={COLORS.sky} />
      <Rect x={64} y={58} width={32} height={40} rx={4} fill="none" stroke={COLORS.gold} strokeWidth={3} strokeDasharray="5 4" />
      <MapPin x={80} y={20} />
    </G>
  ),
  十字路口: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={60} y={0} width={40} height={120} fill="#8C8A96" />
      <Rect x={0} y={40} width={160} height={40} fill="#8C8A96" />
      <Path d="M62 36 h36 M62 84 h36 M56 42 v36 M104 42 v36" stroke="#fff" strokeWidth={3} strokeDasharray="4 3" />
      <Light x={116} y={4} lit="red" />
      <Car x={14} y={46} color={COLORS.sky} />
    </G>
  ),
  街道: () => (
    <G>
      <Backdrop />
      <Building x={6} y={16} w={36} h={70} />
      <Building x={46} y={30} w={30} h={56} color="#FFE6E1" />
      <Building x={84} y={20} w={32} h={66} color="#E2E7F0" />
      <Building x={120} y={36} w={34} h={50} color="#DFF7E8" />
      <Rect x={0} y={86} width={160} height={8} fill="#D8D2C8" />
      <Rect x={0} y={94} width={160} height={26} fill="#8C8A96" />
    </G>
  ),
  桥: () => (
    <G>
      <Backdrop />
      <Rect x={0} y={84} width={160} height={36} fill={COLORS.sky} />
      <Path d="M0 62 q80 -40 160 0" stroke={COLORS.red} strokeWidth={8} fill="none" />
      <Rect x={0} y={60} width={160} height={10} fill="#C98A4B" stroke={INK} strokeWidth={1.6} />
      <Path d="M20 70 v20 M60 70 v20 M100 70 v20 M140 70 v20" stroke={INK} strokeWidth={4} />
      <Path d="M30 100 q6 -4 12 0 M100 106 q6 -4 12 0" stroke="#fff" strokeWidth={2} fill="none" />
    </G>
  ),
  距离: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <MapPin x={30} y={40} />
      <MapPin x={130} y={40} question />
      <Path d="M30 84 h100" stroke={INK} strokeWidth={2.4} strokeDasharray="6 4" />
      <Path d="M36 78 l-6 6 l6 6 M124 78 l6 6 l-6 6" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </G>
  ),
  大约: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <SvgText x={80} y={70} fontSize={44} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        ≈30
      </SvgText>
      <Path d="M30 90 q10 -8 20 0 t20 0 t20 0 t20 0 t20 0" stroke={INK} strokeWidth={2.4} fill="none" />
    </G>
  ),
  左右: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <SvgText x={80} y={66} fontSize={40} fontWeight="900" fill={COLORS.sky} textAnchor="middle" fontFamily={FONT.ui}>
        40
      </SvgText>
      <Path d="M30 86 h100" stroke={INK} strokeWidth={2} />
      <Path d="M56 80 v12 M104 80 v12" stroke={INK} strokeWidth={2} />
      <Circle cx={80} cy={86} r={5} fill={COLORS.red} />
      <SvgText x={56} y={108} fontSize={11} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        38
      </SvgText>
      <SvgText x={104} y={108} fontSize={11} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        42
      </SvgText>
    </G>
  ),
  前方: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Path d="M64 0 h32 l46 120 h-124 Z" fill="#8C8A96" />
      <Path
        d="M80 108 v-60 M70 58 l10 -12 l10 12"
        stroke={COLORS.gold}
        strokeWidth={6}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <MapPin x={80} y={12} />
    </G>
  ),
  对面: () => (
    <G>
      <Backdrop />
      <Road y={50} h={30} />
      <Building x={58} y={4} w={44} h={46} />
      <Place x={58} y={78} size={42}>
        <RinaArt />
      </Place>
      <Path
        d="M120 94 v-56 M114 46 l6 -8 l6 8 M114 86 l6 8 l6 -8"
        stroke={COLORS.red}
        strokeWidth={2.4}
        fill="none"
        strokeLinecap="round"
      />
    </G>
  ),
  路过: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Building x={56} y={16} w={50} h={68} color="#FFE6E1" />
      <Label x={60} y={22} w={42} text="商店" hanzi />
      <Rect x={0} y={84} width={160} height={36} fill="#D8D2C8" />
      <Place x={100} y={50} size={50}>
        <LiArt />
      </Place>
      <Path
        d="M16 104 h100 M106 98 l10 6 l-10 6"
        stroke={INK}
        strokeWidth={2.4}
        fill="none"
        strokeLinecap="round"
        strokeDasharray="6 4"
      />
    </G>
  ),
  出行: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Place x={4} y={34} size={70}>
        <RinaArt />
      </Place>
      <Rect x={72} y={60} width={28} height={36} rx={4} fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      <Path d="M80 60 v-6 h12 v6" stroke={INK} strokeWidth={2} fill="none" />
      <Train x={104} y={18} />
    </G>
  ),
  不如: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Car x={8} y={46} color={COLORS.gold} />
      <SvgText x={68} y={70} fontSize={36} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        {'<'}
      </SvgText>
      <G transform="translate(86 44) scale(0.48)">
        <Train x={0} y={0} />
      </G>
      <Path d="M84 50 h-8 M84 58 h-10" stroke={INK} strokeWidth={2} strokeLinecap="round" />
      <Sparkle x={134} y={28} r={8} />
      <Path d="M0 90 h160" stroke="#9C97A6" strokeWidth={4} />
    </G>
  ),
  公共: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Bus x={10} y={44} w={100} color={COLORS.jade} />
      <Rect x={124} y={20} width={6} height={80} fill={INK} />
      <Rect x={114} y={14} width={26} height={26} rx={13} fill={COLORS.sky} stroke={INK} strokeWidth={1.8} />
      <Circle cx={127} cy={23} r={3} fill="#fff" />
      <Path d="M121 34 q6 -8 12 0" fill="#fff" />
    </G>
  ),
  加油站: () => (
    <G>
      <Backdrop />
      <Rect x={10} y={12} width={140} height={14} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Rect x={20} y={26} width={6} height={74} fill="#9C97A6" />
      <Rect x={134} y={26} width={6} height={74} fill="#9C97A6" />
      <Pump x={40} y={40} />
      <Car x={92} y={80} color={COLORS.sky} flip />
      <Rect x={0} y={100} width={160} height={20} fill="#8C8A96" />
    </G>
  ),
  停: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Rect x={78} y={90} width={4} height={26} fill={INK} />
      <Path d="M62 20 h36 l18 18 v36 l-18 18 h-36 l-18 -18 v-36 Z" fill={COLORS.red} stroke={INK} strokeWidth={2.4} />
      <Path d="M64 26 h32 l14 14 v32 l-14 14 h-32 l-14 -14 v-32 Z" fill="none" stroke="#fff" strokeWidth={2} />
      <SvgText x={80} y={64} fontSize={19} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.ui}>
        STOP
      </SvgText>
    </G>
  ),
  转: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={60} y={0} width={40} height={120} fill="#8C8A96" />
      <Rect x={0} y={40} width={60} height={40} fill="#8C8A96" />
      <TurnArrow x={84} y={58} left />
    </G>
  ),
};
