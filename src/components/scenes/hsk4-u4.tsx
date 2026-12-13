import type { ReactNode } from 'react';
import { Circle, G, Path, Rect } from 'react-native-svg';
import type { HSK4_U4_WORDS } from '../../content/vocab/hsk4-u4';
import { COLORS } from '../../theme';
import { Bubble, INK, Sparkle } from '../sceneKit';
import { Arrow, Backdrop, Book, Label, Monitor, Person, Phone, Sheet, Tick } from './hsk4-kit';

/** Bars draws phone signal bars; lit says how many are on. */
function Bars(props: { x: number; y: number; lit: number }) {
  return (
    <G>
      {[0, 1, 2, 3].map((i) => (
        <Rect
          key={i}
          x={props.x + i * 9}
          y={props.y - (i + 1) * 8}
          width={6}
          height={(i + 1) * 8}
          rx={1.5}
          fill={i < props.lit ? COLORS.jade : COLORS.locked}
          stroke={INK}
          strokeWidth={1}
        />
      ))}
    </G>
  );
}

/** Chat draws a small chat bubble; mine puts it on the right in green. */
function Chat(props: { x: number; y: number; w: number; mine?: boolean }) {
  return (
    <G>
      <Rect x={props.x} y={props.y} width={props.w} height={12} rx={6} fill={props.mine ? COLORS.jade : COLORS.line} />
    </G>
  );
}

/** Qr draws a QR-code-like square. */
function Qr(props: { x: number; y: number; s: number }) {
  const cells = [
    [3, 0],
    [4, 1],
    [3, 2],
    [5, 3],
    [3, 4],
    [4, 4],
    [1, 3],
    [0, 4],
    [2, 5],
    [5, 5],
    [4, 6],
    [6, 4],
    [3, 6],
    [1, 5],
  ];
  const c = props.s / 7;
  const eye = (ex: number, ey: number) => (
    <G key={`${ex}-${ey}`}>
      <Rect
        x={props.x + ex * c}
        y={props.y + ey * c}
        width={c * 3}
        height={c * 3}
        fill="none"
        stroke={INK}
        strokeWidth={c * 0.6}
      />
      <Rect x={props.x + (ex + 1) * c} y={props.y + (ey + 1) * c} width={c} height={c} fill={INK} />
    </G>
  );
  return (
    <G>
      <Rect
        x={props.x - 3}
        y={props.y - 3}
        width={props.s + 6}
        height={props.s + 6}
        fill="#fff"
        stroke={INK}
        strokeWidth={1.4}
      />
      {eye(0, 0)}
      {eye(4, 0)}
      {eye(0, 4)}
      {cells.map(([cx, cy]) => (
        <Rect key={`${cx}-${cy}`} x={props.x + cx * c} y={props.y + cy * c} width={c} height={c} fill={INK} />
      ))}
    </G>
  );
}

/** Printer draws a desktop printer; paper sticks out of the top and the tray. */
function Printer(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={14} y={0} width={52} height={20} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Rect x={0} y={16} width={80} height={36} rx={6} fill={COLORS.muted} stroke={INK} strokeWidth={2} />
      <Circle cx={68} cy={28} r={3} fill={COLORS.jade} />
      <Rect x={12} y={44} width={56} height={6} rx={2} fill={INK} />
    </G>
  );
}

/** Globe draws the earth with latitude and longitude lines. */
function Globe(props: { x: number; y: number; r: number }) {
  return (
    <G>
      <Circle cx={props.x} cy={props.y} r={props.r} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Path d={`M${props.x - props.r} ${props.y} h${props.r * 2}`} stroke="#fff" strokeWidth={1.6} />
      <Path
        d={`M${props.x} ${props.y - props.r} a${props.r / 2} ${props.r} 0 0 0 0 ${props.r * 2} a${props.r / 2} ${props.r} 0 0 0 0 ${-props.r * 2}`}
        stroke="#fff"
        strokeWidth={1.6}
        fill="none"
      />
      <Path d={`M${props.x - props.r * 0.5} ${props.y - props.r * 0.4} q8 -10 14 2 q6 8 -4 12 Z`} fill={COLORS.jade} />
      <Path
        d={`M${props.x + props.r * 0.2} ${props.y + props.r * 0.2} q10 -4 12 8 q-6 8 -12 -2 Z`}
        fill={COLORS.jade}
      />
    </G>
  );
}

/** Browser draws a browser window with an address bar; children go in the page area. */
function Browser(props: { address?: boolean; children?: ReactNode }) {
  return (
    <G>
      <Rect x={14} y={14} width={132} height={92} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M14 34 h132" stroke={INK} strokeWidth={2} />
      <Circle cx={24} cy={24} r={3} fill={COLORS.red} />
      <Circle cx={34} cy={24} r={3} fill={COLORS.gold} />
      <Circle cx={44} cy={24} r={3} fill={COLORS.jade} />
      <Rect
        x={54}
        y={18}
        width={84}
        height={12}
        rx={6}
        fill={props.address ? COLORS.goldSoft : COLORS.paper}
        stroke={props.address ? COLORS.goldEdge : COLORS.line}
        strokeWidth={props.address ? 2 : 1}
      />
      {props.children}
    </G>
  );
}

/** HSK4_U4_SCENES draws every word taught in HSK 4 unit 4 (phones & the internet). */
export const HSK4_U4_SCENES: Record<keyof typeof HSK4_U4_WORDS, () => ReactNode> = {
  视频: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Phone x={58} y={18} w={50} h={88}>
        <Rect x={62} y={26} width={42} height={72} fill={COLORS.skySoft} />
        <Circle cx={83} cy={62} r={14} fill={COLORS.red} />
        <Path d="M79 55 l11 7 l-11 7 Z" fill="#fff" />
      </Phone>
      <Sparkle x={126} y={30} r={7} />
    </G>
  ),
  信号: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Phone x={24} y={18} w={50} h={88} />
      <Bars x={96} y={86} lit={4} />
      <Path
        d="M100 36 a20 20 0 0 1 28 0 M106 44 a10 10 0 0 1 16 0"
        stroke={COLORS.jade}
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
      />
      <Circle cx={114} cy={52} r={3} fill={COLORS.jade} />
    </G>
  ),
  通: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Phone x={10} y={26} w={40} h={70} />
      <Phone x={110} y={26} w={40} h={70} />
      <Path d="M56 60 h48" stroke={COLORS.jade} strokeWidth={4} strokeDasharray="6 5" strokeLinecap="round" />
      <Circle cx={80} cy={40} r={13} fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
      <Path d="M74 36 q2 10 12 10 l2 -3 l-4 -3 l-2 2 q-4 -2 -5 -6 l2 -2 l-3 -4 Z" fill="#fff" />
      <Tick x={82} y={90} size={14} />
    </G>
  ),
  响: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <G transform="rotate(-12 80 62)">
        <Phone x={56} y={20} w={48} h={84} />
      </G>
      <Path
        d="M40 40 q-8 20 0 40 M30 32 q-14 28 0 56 M120 40 q8 20 0 40 M130 32 q14 28 0 56"
        stroke={COLORS.red}
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
      />
      <Path d="M140 14 v18 a5 5 0 1 1 -3 -4 v-14 l10 -2 v4 Z" fill={INK} />
    </G>
  ),
  啊_a1: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person who="rina" x={20} y={30} size={88} />
      <Circle cx={64} cy={92} r={4} fill="#7A2A20" />
      <Bubble x={98} y={14} w={42} label="!" color={COLORS.red} />
      <Path d="M18 34 l10 8 M14 54 h12" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
    </G>
  ),
  嗯: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Person who="li" x={24} y={30} size={88} />
      <Path d="M120 36 q8 10 0 20 q-8 10 0 20" stroke={COLORS.jade} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path d="M114 72 l6 6 l6 -6" stroke={COLORS.jade} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Bubble x={92} y={8} w={52} label="mm" color={COLORS.jade} />
    </G>
  ),
  短信: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Phone x={50} y={14} w={60} h={96}>
        <Chat x={58} y={30} w={30} />
        <Chat x={70} y={48} w={32} mine />
        <Chat x={58} y={66} w={36} />
        <Chat x={74} y={84} w={28} mine />
      </Phone>
    </G>
  ),
  信息: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Circle cx={80} cy={60} r={40} fill={COLORS.sky} stroke={INK} strokeWidth={2.4} />
      <Circle cx={80} cy={38} r={6} fill="#fff" />
      <Rect x={74} y={50} width={12} height={34} rx={4} fill="#fff" />
    </G>
  ),
  消息: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Rect x={30} y={34} width={90} height={62} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M30 40 L75 72 L120 40" stroke={INK} strokeWidth={2} fill="none" strokeLinejoin="round" />
      <Circle cx={120} cy={34} r={14} fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      <Label x={120} y={40} text="1" size={15} color="#fff" />
    </G>
  ),
  回复: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={14} y={20} width={84} height={30} rx={15} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Path d="M28 35 h56" stroke={COLORS.lineEdge} strokeWidth={3} strokeLinecap="round" />
      <Rect x={62} y={70} width={84} height={30} rx={15} fill={COLORS.jade} stroke={INK} strokeWidth={1.8} />
      <Path d="M76 85 h56" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
      <Path d="M40 54 q0 30 18 30" stroke={COLORS.red} strokeWidth={3.4} fill="none" strokeLinecap="round" />
      <Path
        d="M52 78 l7 6 l-7 6"
        stroke={COLORS.red}
        strokeWidth={3.4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  ),
  转发: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={10} y={40} width={50} height={30} rx={15} fill={COLORS.jade} stroke={INK} strokeWidth={1.8} />
      <Arrow x1={66} y1={55} x2={100} y2={55} />
      <Person who="rina" x={98} y={30} size={60} />
      <Path d="M22 55 h26" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  发送: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M24 66 L136 22 L104 100 L82 74 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M82 74 L136 22 L74 86 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Path
        d="M18 90 q20 -6 34 -18 M12 104 q24 -6 40 -20"
        stroke={COLORS.muted}
        strokeWidth={2}
        fill="none"
        strokeDasharray="4 4"
      />
    </G>
  ),
  互联网: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Globe x={80} y={60} r={32} />
      {[
        [22, 22],
        [138, 22],
        [22, 98],
        [138, 98],
      ].map(([x, y]) => (
        <G key={`${x}-${y}`}>
          <Path d={`M${x} ${y} L80 60`} stroke={INK} strokeWidth={1.6} strokeDasharray="3 3" />
          <Circle cx={x} cy={y} r={8} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
        </G>
      ))}
    </G>
  ),
  网页: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Browser>
        <Rect x={24} y={42} width={44} height={34} rx={3} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.2} />
        <Path d="M28 72 l12 -14 l8 8 l6 -6 l10 12 Z" fill={COLORS.jade} />
        <Path
          d="M76 46 h60 M76 56 h52 M76 66 h58 M24 88 h112 M24 96 h80"
          stroke={COLORS.lineEdge}
          strokeWidth={3}
          strokeLinecap="round"
        />
      </Browser>
    </G>
  ),
  网址: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Browser address>
        <Label x={96} y={28} text="www." size={10} />
        <Path d="M24 50 h112 M24 62 h90 M24 74 h104" stroke={COLORS.line} strokeWidth={3} strokeLinecap="round" />
      </Browser>
      <Path d="M100 40 l-6 12 l12 -4 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.2} />
      <Circle cx={96} cy={24} r={18} fill="none" stroke={COLORS.red} strokeWidth={3} />
    </G>
  ),
  网友: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Monitor x={6} y={20} w={62} h={50}>
        <Person who="rina" x={17} y={25} size={40} />
      </Monitor>
      <Monitor x={92} y={20} w={62} h={50}>
        <Person who="li" x={103} y={25} size={40} />
      </Monitor>
      <Path d="M70 44 h20" stroke={COLORS.red} strokeWidth={3} strokeDasharray="4 3" />
      <Path
        d="M80 98 c-8 -10 -20 -2 -12 8 l12 10 l12 -10 c8 -10 -4 -18 -12 -8 Z"
        fill={COLORS.red}
        stroke={INK}
        strokeWidth={1.4}
        transform="translate(0 -12)"
      />
    </G>
  ),
  查看: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Monitor x={56} y={18} w={92} h={62}>
        <Label x={102} y={58} text="90" size={22} color={COLORS.red} />
      </Monitor>
      <Path d="M8 60 q22 -26 44 0 q-22 26 -44 0 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Circle cx={30} cy={60} r={9} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      <Circle cx={30} cy={60} r={4} fill={INK} />
    </G>
  ),
  查找: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Browser>
        <Path
          d="M24 46 h80 M24 58 h100 M24 70 h70 M24 82 h96 M24 94 h60"
          stroke={COLORS.lineEdge}
          strokeWidth={3}
          strokeLinecap="round"
        />
      </Browser>
      <Circle cx={104} cy={66} r={20} fill="#ffffff99" stroke={INK} strokeWidth={4} />
      <Path d="M118 80 l18 18" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    </G>
  ),
  扫码: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Qr x={14} y={30} s={56} />
      <G transform="rotate(10 120 60)">
        <Phone x={98} y={18} w={46} h={84}>
          <Rect x={106} y={40} width={30} height={30} fill="none" stroke={COLORS.jade} strokeWidth={2} />
        </Phone>
      </G>
      <Path d="M76 50 h16 M76 60 h16 M76 70 h16" stroke={COLORS.jade} strokeWidth={2} strokeDasharray="3 3" />
    </G>
  ),
  密码: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Path d="M30 54 v-14 a18 18 0 0 1 36 0 v14" stroke={INK} strokeWidth={6} fill="none" />
      <Rect x={22} y={52} width={52} height={44} rx={8} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Circle cx={48} cy={70} r={5} fill={INK} />
      <Rect x={46} y={72} width={4} height={12} fill={INK} />
      <Rect x={84} y={50} width={66} height={26} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Label x={117} y={70} text="* * * *" size={18} />
    </G>
  ),
  数字: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={14} y={34} width={40} height={52} rx={8} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Label x={34} y={72} text="1" size={30} color="#fff" />
      <Rect x={60} y={34} width={40} height={52} rx={8} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Label x={80} y={72} text="2" size={30} color="#fff" />
      <Rect x={106} y={34} width={40} height={52} rx={8} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Label x={126} y={72} text="3" size={30} color="#fff" />
    </G>
  ),
  线上: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Monitor x={24} y={12} w={112} h={76}>
        <Person who="li" x={36} y={22} size={44} />
        <Person who="rina" x={84} y={22} size={44} />
        <Circle cx={124} cy={24} r={4} fill={COLORS.red} />
      </Monitor>
    </G>
  ),
  线下: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person who="wang" x={6} y={30} size={70} />
      <Person who="rina" x={84} y={30} size={70} />
      <Rect x={20} y={96} width={120} height={10} rx={3} fill="#C98B4E" stroke={INK} strokeWidth={1.6} />
      <Book x={66} y={78} w={28} h={18} color={COLORS.red} />
    </G>
  ),
  图片: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Rect x={24} y={18} width={112} height={84} rx={4} fill="#fff" stroke={INK} strokeWidth={3} />
      <Rect x={32} y={26} width={96} height={68} fill={COLORS.skySoft} />
      <Circle cx={106} cy={44} r={9} fill={COLORS.gold} />
      <Path
        d="M32 94 L64 54 L86 80 L100 66 L128 94 Z"
        fill={COLORS.jade}
        stroke={INK}
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
    </G>
  ),
  文件: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path
        d="M20 34 h40 l8 10 h72 v58 h-120 Z"
        fill={COLORS.gold}
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Sheet x={44} y={18} w={60} h={64} lines={4} />
      <Path d="M20 54 h120 v48 h-120 Z" fill={COLORS.goldEdge} stroke={INK} strokeWidth={2} opacity={0.9} />
    </G>
  ),
  打印: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Printer x={40} y={30} />
      <Sheet x={56} y={74} w={48} h={34} lines={2} />
      <Arrow x1={130} y1={70} x2={130} y2={102} color={COLORS.jade} />
    </G>
  ),
  打印机: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Printer x={30} y={30} />
      <Rect x={20} y={84} width={120} height={22} rx={4} fill="#C98B4E" stroke={INK} strokeWidth={1.8} />
      <Sparkle x={128} y={30} r={8} />
    </G>
  ),
  复印: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Sheet x={14} y={24} w={52} h={70} lines={4} />
      <Label x={40} y={70} text="A" size={26} color={COLORS.red} />
      <Arrow x1={70} y1={58} x2={88} y2={58} />
      <Sheet x={100} y={30} w={48} h={66} lines={4} />
      <Sheet x={94} y={24} w={48} h={66} lines={4} />
      <Label x={118} y={68} text="A" size={26} color={COLORS.red} />
    </G>
  ),
  电视剧: () => (
    <G>
      <Backdrop color="#E9E4F7" />
      <Rect x={18} y={14} width={124} height={80} rx={8} fill={INK} />
      <Rect x={24} y={20} width={112} height={68} rx={3} fill={COLORS.goldSoft} />
      <Person who="li" x={30} y={28} size={56} />
      <Person who="rina" x={76} y={28} size={56} />
      <Path d="M60 94 l-10 14 M100 94 l10 14" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  暂停: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={18} y={14} width={124} height={80} rx={8} fill={INK} />
      <Rect x={24} y={20} width={112} height={68} rx={3} fill="#5A5866" />
      <Circle cx={80} cy={54} r={24} fill="#fff" opacity={0.9} />
      <Rect x={70} y={42} width={7} height={24} rx={2} fill={INK} />
      <Rect x={83} y={42} width={7} height={24} rx={2} fill={INK} />
      <Rect x={30} y={100} width={100} height={6} rx={3} fill={COLORS.locked} />
      <Rect x={30} y={100} width={46} height={6} rx={3} fill={COLORS.red} />
    </G>
  ),
  方式: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Circle cx={22} cy={60} r={10} fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      <Path
        d="M32 60 q30 -40 70 -36 M32 60 h70 M32 60 q30 40 70 36"
        stroke={INK}
        strokeWidth={2.4}
        fill="none"
        strokeDasharray="5 4"
      />
      <Book x={108} y={10} w={24} h={30} color={COLORS.sky} />
      <Phone x={110} y={46} w={20} h={30} />
      <Rect x={104} y={84} width={34} height={24} rx={3} fill={INK} />
      <Rect x={107} y={87} width={28} height={18} fill={COLORS.goldSoft} />
    </G>
  ),
};
