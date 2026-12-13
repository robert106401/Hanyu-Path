import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { WordId } from '../../content/words';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { Hand, House, INK, Place, Sparkle } from '../sceneKit';

/** Backdrop fills the 160×120 picture box with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.goldSoft} />;
}

/** Room draws an indoor wall and floor. */
function Room(props: { wall?: string }) {
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.wall ?? '#FFF3D1'} />
      <Rect x={0} y={92} width={160} height={28} fill="#E6C79C" />
      <Path d="M0 92 h160" stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** Key draws a door key. */
function Key(props: { x: number; y: number; rotate?: number; color?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Circle r={10} fill={props.color ?? COLORS.gold} stroke={INK} strokeWidth={1.8} />
      <Circle r={3.5} fill="#fff" stroke={INK} strokeWidth={1.2} />
      <Path
        d="M10 -2 h30 v4 h-4 v6 h-4 v-6 h-4 v5 h-4 v-5 h-14 Z"
        fill={props.color ?? COLORS.gold}
        stroke={INK}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
    </G>
  );
}

/** Box draws a cardboard moving box, open when asked. */
function Box(props: { x: number; y: number; w?: number; open?: boolean }) {
  const w = props.w ?? 44;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={w} height={w * 0.75} fill="#D9A866" stroke={INK} strokeWidth={1.8} />
      {props.open ? (
        <Path
          d={`M0 0 l-8 -10 h${w * 0.5} l8 10 M${w} 0 l8 -10 h${-w * 0.5} l-8 10`}
          fill="#E6BD84"
          stroke={INK}
          strokeWidth={1.6}
        />
      ) : (
        <Path d={`M${w / 2 - 5} 0 v10 h10 v-10`} fill="#C08A4A" />
      )}
    </G>
  );
}

/** Window draws a four-pane window with an optional sky view. */
function Window(props: { x: number; y: number; w: number; h: number; frame?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect
        x={0}
        y={0}
        width={props.w}
        height={props.h}
        fill="#BFE3FA"
        stroke={props.frame ? COLORS.red : INK}
        strokeWidth={props.frame ? 5 : 2.4}
      />
      <Path d={`M${props.w / 2} 0 v${props.h} M0 ${props.h / 2} h${props.w}`} stroke={INK} strokeWidth={2} />
      <Circle cx={props.w * 0.72} cy={props.h * 0.25} r={props.h * 0.12} fill={COLORS.gold} />
    </G>
  );
}

/** Sofa draws a two-seat sofa. */
function Sofa(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={6} y={0} width={68} height={26} rx={8} fill={COLORS.sky} stroke={INK} strokeWidth={1.8} />
      <Rect x={0} y={16} width={80} height={20} rx={6} fill={COLORS.skyEdge} stroke={INK} strokeWidth={1.8} />
      <Rect x={4} y={36} width={6} height={6} fill={INK} />
      <Rect x={70} y={36} width={6} height={6} fill={INK} />
    </G>
  );
}

/** Tv draws a flat-screen television on a stand. */
function Tv(props: { x: number; y: number; s?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.s ?? 1})`}>
      <Rect x={0} y={0} width={56} height={36} rx={4} fill={INK} />
      <Rect x={4} y={4} width={48} height={28} rx={2} fill={COLORS.sky} />
      <Path d="M12 26 l10 -10 l8 6 l12 -12" stroke="#fff" strokeWidth={2} fill="none" />
      <Rect x={24} y={36} width={8} height={6} fill={INK} />
      <Rect x={14} y={42} width={28} height={4} rx={2} fill={INK} />
    </G>
  );
}

/** Bin draws a rubbish bin with a lid. */
function Bin(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M0 0 h32 l-4 40 h-24 Z" fill={COLORS.jade} stroke={INK} strokeWidth={1.8} />
      <Rect x={-3} y={-6} width={38} height={7} rx={3} fill={COLORS.jadeEdge} stroke={INK} strokeWidth={1.6} />
      <Path d="M10 8 v26 M16 8 v26 M22 8 v26" stroke={COLORS.jadeEdge} strokeWidth={2} />
    </G>
  );
}

/** Crumple draws a scrunched-up piece of rubbish. */
function Crumple(props: { x: number; y: number; color?: string }) {
  return (
    <Path
      d={`M${props.x} ${props.y} l6 -5 l7 3 l3 7 l-5 6 l-8 -1 l-4 -5 Z`}
      fill={props.color ?? '#fff'}
      stroke={INK}
      strokeWidth={1.4}
      strokeLinejoin="round"
    />
  );
}

/** Arrow draws a thick arrow pointing right, or left when flipped. */
function Arrow(props: { x: number; y: number; flip?: boolean; color?: string }) {
  const d = props.flip ? -1 : 1;
  return (
    <Path
      d={`M${props.x} ${props.y - 6} h${22 * d} v-8 l${16 * d} 14 l${-16 * d} 14 v-8 h${-22 * d} Z`}
      fill={props.color ?? COLORS.red}
      stroke={INK}
      strokeWidth={1.6}
      strokeLinejoin="round"
    />
  );
}

/** Door draws a closed door with a handle. */
function Door(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={44} height={80} rx={3} fill="#C98A4B" stroke={INK} strokeWidth={2} />
      <Circle cx={36} cy={42} r={3.5} fill={COLORS.gold} stroke={INK} strokeWidth={1.2} />
    </G>
  );
}

/** Sign draws a small hanzi sign on a board. */
function Sign(props: { x: number; y: number; w: number; label: string; color?: string }) {
  return (
    <G>
      <Rect
        x={props.x}
        y={props.y}
        width={props.w}
        height={26}
        rx={4}
        fill={props.color ?? COLORS.red}
        stroke={INK}
        strokeWidth={1.6}
      />
      <SvgText
        x={props.x + props.w / 2}
        y={props.y + 19}
        fontSize={16}
        fontWeight="900"
        fill="#fff"
        textAnchor="middle"
        fontFamily={FONT.hanzi}
      >
        {props.label}
      </SvgText>
    </G>
  );
}

/** Coin draws a yuan coin. */
function Coin(props: { x: number; y: number }) {
  return (
    <G>
      <Circle cx={props.x} cy={props.y} r={13} fill={COLORS.gold} stroke={INK} strokeWidth={1.8} />
      <SvgText x={props.x} y={props.y + 5} fontSize={14} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        ¥
      </SvgText>
    </G>
  );
}

/** OldMan draws a grey-haired man with a beard and a walking stick, used for the landlord. */
function OldMan(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M-24 44 q2 -26 24 -28 q22 2 24 28 Z" fill="#8A6E5A" stroke={INK} strokeWidth={1.6} />
      <Circle cx={0} cy={-6} r={18} fill="#F1C9A5" stroke={INK} strokeWidth={1.6} />
      <Path d="M-18 -10 q0 -16 18 -16 q18 0 18 16 q-6 -8 -18 -8 q-12 0 -18 8 Z" fill="#D8D8D8" stroke={INK} strokeWidth={1.2} />
      <Path d="M-10 4 q10 16 20 0 q-4 6 -10 6 q-6 0 -10 -6 Z" fill="#fff" stroke={INK} strokeWidth={1.2} />
      <Circle cx={-6} cy={-6} r={1.8} fill={INK} />
      <Circle cx={6} cy={-6} r={1.8} fill={INK} />
      <Path d="M-34 44 v-34 q0 -6 6 -6" stroke="#8A5A2B" strokeWidth={3.5} fill="none" strokeLinecap="round" />
    </G>
  );
}

export const HSK4_U10_SCENES: Partial<Record<WordId, () => ReactNode>> = {
  房东: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <House x={88} y={20} scale={1} />
      <OldMan x={44} y={64} />
      <Key x={70} y={92} rotate={-20} />
    </G>
  ),
  房租: () => (
    <G>
      <Backdrop />
      <House x={14} y={26} scale={0.9} />
      <Path d="M76 64 h14 M84 56 l8 8 l-8 8" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Coin x={112} y={50} />
      <Coin x={136} y={58} />
      <Coin x={120} y={78} />
      <Rect x={98} y={92} width={50} height={18} rx={4} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <SvgText x={123} y={106} fontSize={12} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.ui}>
        /月
      </SvgText>
    </G>
  ),
  租: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={6} y={36} size={76}>
        <RinaArt />
      </Place>
      <House x={86} y={30} scale={0.9} />
      <Hand x={74} y={62} rotate={90} />
      <Coin x={68} y={36} />
    </G>
  ),
  出租: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <House x={40} y={30} scale={1.1} />
      <Rect x={118} y={58} width={4} height={50} fill={INK} />
      <Sign x={100} y={34} w={44} label="出租" />
    </G>
  ),
  钥匙: () => (
    <G>
      <Backdrop />
      <Key x={50} y={50} rotate={10} />
      <Key x={64} y={78} rotate={-12} color={COLORS.sky} />
      <Circle cx={44} cy={62} r={14} fill="none" stroke={INK} strokeWidth={2} />
      <Sparkle x={130} y={34} r={7} />
    </G>
  ),
  家具: () => (
    <G>
      <Room />
      <Rect x={12} y={20} width={44} height={72} rx={3} fill="#C98A4B" stroke={INK} strokeWidth={1.8} />
      <Path d="M34 20 v72" stroke={INK} strokeWidth={1.6} />
      <Rect x={70} y={64} width={50} height={6} fill="#C98A4B" stroke={INK} strokeWidth={1.4} />
      <Path d="M74 70 v22 M116 70 v22" stroke={INK} strokeWidth={3} />
      <Path d="M128 92 v-40 h18 v24 h-18 M146 76 v16" stroke={INK} strokeWidth={3} fill="none" />
    </G>
  ),
  厨房: () => (
    <G>
      <Room wall="#E2F2FD" />
      <Rect x={20} y={56} width={120} height={36} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Rect x={30} y={50} width={36} height={6} rx={2} fill={INK} />
      <Path d="M40 50 q-4 -10 0 -16 M50 50 q-4 -10 0 -16" stroke="#B9C0CC" strokeWidth={2} fill="none" />
      <Path d="M80 46 h34 v4 h-34 Z M86 46 v-12 a12 6 0 0 1 22 0 v12" fill="#9C97A6" stroke={INK} strokeWidth={1.4} />
      <Rect x={30} y={64} width={44} height={22} fill="#F4F4F4" stroke={INK} strokeWidth={1.2} />
      <Rect x={86} y={64} width={44} height={22} fill="#F4F4F4" stroke={INK} strokeWidth={1.2} />
    </G>
  ),
  客厅: () => (
    <G>
      <Room />
      <Window x={16} y={14} w={36} h={30} />
      <Sofa x={14} y={54} />
      <Tv x={104} y={44} s={0.8} />
      <Rect x={98} y={82} width={52} height={10} fill="#C98A4B" stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  窗: () => (
    <G>
      <Room wall="#FFE6E1" />
      <Window x={40} y={14} w={80} h={66} />
      <Path d="M36 14 q10 40 0 66 M124 14 q-10 40 0 66" stroke={COLORS.red} strokeWidth={6} fill="none" />
    </G>
  ),
  窗户: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={20} y={10} width={120} height={100} fill="#F1E3CF" stroke={INK} strokeWidth={1.6} />
      <Window x={36} y={24} w={40} h={34} frame />
      <Window x={86} y={24} w={40} h={34} frame />
      <Window x={36} y={66} w={40} h={34} frame />
      <Window x={86} y={66} w={40} h={34} frame />
    </G>
  ),
  院子: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={8} y={60} width={144} height={52} fill="#9AD9A8" />
      <Path d="M8 60 h144" stroke="#C98A4B" strokeWidth={6} />
      <Path d="M14 60 v-16 M30 60 v-16 M46 60 v-16 M114 60 v-16 M130 60 v-16 M146 60 v-16" stroke="#C98A4B" strokeWidth={4} />
      <House x={56} y={12} scale={0.7} />
      <Rect x={30} y={70} width={6} height={24} fill="#8A5A2B" />
      <Circle cx={33} cy={66} r={16} fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
      <Circle cx={120} cy={92} r={5} fill={COLORS.red} />
      <Circle cx={132} cy={96} r={5} fill={COLORS.gold} />
    </G>
  ),
  垃圾: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Crumple x={28} y={88} />
      <Crumple x={52} y={96} color="#FFE3E3" />
      <Path d="M80 94 q8 -10 18 -2 q-2 10 -18 2 Z" fill="#F7D35A" stroke={INK} strokeWidth={1.4} />
      <Rect
        x={110}
        y={78}
        width={16}
        height={22}
        rx={3}
        fill={COLORS.sky}
        stroke={INK}
        strokeWidth={1.4}
        transform="rotate(30 118 89)"
      />
      <Path d="M48 70 l4 -10 M72 74 l2 -10" stroke={COLORS.muted} strokeWidth={2} />
    </G>
  ),
  扔: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={4} y={36} size={76}>
        <RinaArt />
      </Place>
      <Bin x={116} y={70} />
      <Crumple x={98} y={40} />
      <Path d="M74 52 q16 -20 26 -12" stroke={INK} strokeWidth={1.6} strokeDasharray="3 3" fill="none" />
      <Path d="M112 54 q14 -4 18 12" stroke={INK} strokeWidth={1.6} strokeDasharray="3 3" fill="none" />
    </G>
  ),
  擦: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Window x={30} y={14} w={100} h={80} />
      <Rect x={70} y={44} width={28} height={20} rx={4} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Path d="M44 30 q20 20 0 40 M120 30 q-12 14 0 28" stroke="#fff" strokeWidth={3} fill="none" />
      <Sparkle x={52} y={80} r={6} color="#fff" />
    </G>
  ),
  乱: () => (
    <G>
      <Room />
      <Crumple x={20} y={96} />
      <Rect x={40} y={84} width={30} height={8} fill={COLORS.sky} stroke={INK} strokeWidth={1.2} transform="rotate(-20 55 88)" />
      <Rect
        x={90}
        y={96}
        width={26}
        height={10}
        fill={COLORS.red}
        stroke={INK}
        strokeWidth={1.2}
        transform="rotate(15 103 101)"
      />
      <Path d="M60 40 q14 -10 30 4 q-6 18 -24 10 Z" fill={COLORS.jade} stroke={INK} strokeWidth={1.4} />
      <Path d="M110 24 l20 8 l-6 18 l-20 -8 Z" fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Box x={120} y={70} w={30} open />
      <Path d="M30 30 q4 -8 10 0 q4 -8 10 0" stroke={INK} strokeWidth={2} fill="none" />
    </G>
  ),
  收拾: () => (
    <G>
      <Room />
      <Place x={6} y={22} size={70}>
        <RinaArt />
      </Place>
      <Rect x={84} y={44} width={64} height={48} fill="#C98A4B" stroke={INK} strokeWidth={1.8} />
      <Path d="M84 60 h64 M84 76 h64" stroke={INK} strokeWidth={1.6} />
      <Rect x={90} y={48} width={8} height={12} fill={COLORS.red} />
      <Rect x={100} y={48} width={8} height={12} fill={COLORS.sky} />
      <Rect x={110} y={48} width={8} height={12} fill={COLORS.jade} />
      <Rect x={92} y={66} width={20} height={10} fill={COLORS.gold} />
      <Sparkle x={142} y={30} r={7} />
    </G>
  ),
  整理: () => (
    <G>
      <Backdrop />
      <Rect x={24} y={86} width={112} height={8} fill="#C98A4B" stroke={INK} strokeWidth={1.4} />
      <Rect x={30} y={40} width={12} height={46} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Rect x={44} y={46} width={12} height={40} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
      <Rect x={58} y={52} width={12} height={34} fill={COLORS.sky} stroke={INK} strokeWidth={1.4} />
      <Rect x={72} y={58} width={12} height={28} fill={COLORS.jade} stroke={INK} strokeWidth={1.4} />
      <Rect x={86} y={64} width={12} height={22} fill={COLORS.flame} stroke={INK} strokeWidth={1.4} />
      <Path d="M110 40 l8 8 l16 -18" stroke={COLORS.jade} strokeWidth={5} fill="none" strokeLinecap="round" />
    </G>
  ),
  装: () => (
    <G>
      <Backdrop />
      <Box x={50} y={60} w={60} open />
      <Rect x={60} y={30} width={18} height={24} fill={COLORS.red} stroke={INK} strokeWidth={1.4} transform="rotate(-10 69 42)" />
      <Rect x={82} y={24} width={18} height={24} fill={COLORS.sky} stroke={INK} strokeWidth={1.4} transform="rotate(12 91 36)" />
      <Path d="M70 16 v10 M92 10 v10" stroke={INK} strokeWidth={2} />
      <Path d="M66 22 l4 6 l4 -6 M88 16 l4 6 l4 -6" stroke={INK} strokeWidth={2} fill="none" />
    </G>
  ),
  台: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Tv x={30} y={30} s={1.4} />
      <SvgText x={136} y={44} fontSize={30} fontWeight="900" fill={COLORS.red} textAnchor="middle" fontFamily={FONT.ui}>
        1
      </SvgText>
    </G>
  ),
  停车场: () => (
    <G>
      <Backdrop color="#E8E6EE" />
      <Path d="M10 104 h140 M40 70 v34 M80 70 v34 M120 70 v34" stroke="#fff" strokeWidth={3} />
      <Rect x={46} y={80} width={28} height={16} rx={5} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Rect x={86} y={80} width={28} height={16} rx={5} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      <Rect x={18} y={12} width={30} height={30} rx={6} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <SvgText x={33} y={36} fontSize={24} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.ui}>
        P
      </SvgText>
      <Rect x={31} y={42} width={4} height={28} fill={INK} />
    </G>
  ),
  不够: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Path d="M44 30 h72 l-8 70 h-56 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M51 84 h58 l-1 16 h-56 Z" fill={COLORS.sky} />
      <Path d="M40 54 h80" stroke={COLORS.red} strokeWidth={2} strokeDasharray="5 4" />
      <Path d="M126 48 l12 12 M138 48 l-12 12" stroke={COLORS.red} strokeWidth={4} strokeLinecap="round" />
    </G>
  ),
  厕所: () => (
    <G>
      <Room wall="#E2F2FD" />
      <Rect x={70} y={22} width={36} height={30} rx={4} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Path d="M56 60 h64 q0 22 -24 26 v6 h-16 v-6 q-24 -4 -24 -26 Z" fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Rect x={18} y={20} width={28} height={28} rx={4} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      <SvgText x={32} y={41} fontSize={16} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.ui}>
        WC
      </SvgText>
    </G>
  ),
  底: () => (
    <G>
      <Backdrop />
      <Path d="M36 22 h88 l-8 84 h-72 Z" fill="#BFE3FA" stroke={INK} strokeWidth={2} />
      <Path d="M44 90 h72 l-1.5 16 h-69 Z" fill={COLORS.red} />
      <Path d="M130 98 h18 M140 90 l8 8 l-8 8" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Key x={64} y={98} />
    </G>
  ),
  底下: () => (
    <G>
      <Room />
      <Rect x={28} y={46} width={104} height={8} fill="#C98A4B" stroke={INK} strokeWidth={1.6} />
      <Path d="M36 54 v38 M124 54 v38" stroke={INK} strokeWidth={4} />
      <Path d="M62 92 q0 -18 18 -18 q18 0 18 18 Z" fill={COLORS.flame} stroke={INK} strokeWidth={1.6} />
      <Path d="M68 76 l-2 -8 l8 4 M92 76 l2 -8 l-8 4" fill={COLORS.flame} stroke={INK} strokeWidth={1.4} />
      <Circle cx={74} cy={82} r={1.8} fill={INK} />
      <Circle cx={86} cy={82} r={1.8} fill={INK} />
    </G>
  ),
  够: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Path d="M44 30 h72 l-8 70 h-56 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M46 44 h68 l-6 56 h-56 Z" fill={COLORS.sky} />
      <Path d="M40 44 h80" stroke={COLORS.jade} strokeWidth={2} strokeDasharray="5 4" />
      <Path d="M124 56 l8 8 l14 -18" stroke={COLORS.jade} strokeWidth={4} fill="none" strokeLinecap="round" />
    </G>
  ),
  空: () => (
    <G>
      <Room />
      <Window x={60} y={18} w={40} h={34} />
      <Path d="M30 104 l10 -6 M120 108 l10 -6" stroke="#C9A97C" strokeWidth={2} />
      <Path d="M24 70 q4 -6 8 0 M128 66 q4 -6 8 0" stroke={COLORS.muted} strokeWidth={1.6} fill="none" />
    </G>
  ),
  空_kong4: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={30} y={18} width={100} height={88} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={30} y={18} width={100} height={20} rx={8} fill={COLORS.red} />
      <Path d="M42 54 h76 M42 70 h76 M42 86 h76" stroke={COLORS.line} strokeWidth={2} />
      <Rect x={44} y={46} width={40} height={10} rx={3} fill={COLORS.sky} />
      <Rect x={70} y={78} width={34} height={10} rx={3} fill={COLORS.jade} />
      <Circle cx={112} cy={62} r={10} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
      <Path d="M107 62 q5 6 10 0" stroke={INK} strokeWidth={1.6} fill="none" />
    </G>
  ),
  拉: () => (
    <G>
      <Backdrop />
      <Place x={4} y={30} size={80}>
        <LiArt />
      </Place>
      <Rect x={100} y={50} width={44} height={52} rx={6} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Path d="M70 70 L104 52" stroke={INK} strokeWidth={3} />
      <Circle cx={108} cy={106} r={4} fill={INK} />
      <Circle cx={136} cy={106} r={4} fill={INK} />
      <Arrow x={110} y={30} flip color={COLORS.sky} />
    </G>
  ),
  推: () => (
    <G>
      <Backdrop />
      <Door x={96} y={24} />
      <Place x={14} y={34} size={76}>
        <RinaArt />
      </Place>
      <Hand x={88} y={64} rotate={90} />
      <Arrow x={56} y={20} />
    </G>
  ),
  要是: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <SvgText x={34} y={70} fontSize={44} fontWeight="900" fill={COLORS.sky} textAnchor="middle" fontFamily={FONT.ui}>
        ?
      </SvgText>
      <Path d="M58 60 h20 M70 52 l8 8 l-8 8" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <House x={88} y={34} scale={0.8} />
      <Path d="M110 22 l6 6 l12 -14" stroke={COLORS.jade} strokeWidth={4} fill="none" strokeLinecap="round" />
    </G>
  ),
};
