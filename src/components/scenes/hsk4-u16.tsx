import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import type { WordId } from '../../content/words';
import { COLORS } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { INK, Place, Sparkle } from '../sceneKit';

const CURTAIN = '#B3261E';
const STAGE = '#6B3E1F';

/** Backdrop fills the 160×120 picture box with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.goldSoft} />;
}

/** Stage draws a theatre stage with red curtains drawn back. */
function Stage() {
  return (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#2A1A2E" />
      <Rect x={12} y={14} width={136} height={70} fill="#F7D98B" opacity={0.35} />
      <Path
        d="M8 8 H40 Q34 50 20 84 H8 Z M152 8 H120 Q126 50 140 84 H152 Z"
        fill={CURTAIN}
        stroke={INK}
        strokeWidth={1.6}
      />
      <Rect x={8} y={4} width={144} height={12} fill={CURTAIN} stroke={INK} strokeWidth={1.6} />
      <Rect x={4} y={84} width={152} height={12} fill={STAGE} stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** OperaFace draws a Peking-opera painted face (original design) in the given main colour. */
function OperaFace(props: { x: number; y: number; scale?: number; color?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M-22 -30 L0 -44 L22 -30 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.8} />
      <Ellipse cx={0} cy={0} rx={24} ry={30} fill="#fff" stroke={INK} strokeWidth={2.2} />
      <Path d="M-24 -6 Q-12 -20 0 -8 Q12 -20 24 -6 L24 4 Q12 -6 0 4 Q-12 -6 -24 4 Z" fill={props.color ?? COLORS.red} />
      <Path d="M-14 -6 q4 -4 8 0 M6 -6 q4 -4 8 0" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Path d="M0 0 v10" stroke={INK} strokeWidth={1.6} />
      <Path d="M-8 18 q8 6 16 0" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Circle cx={0} cy={-20} r={3} fill={props.color ?? COLORS.red} />
    </G>
  );
}

/** Performer draws a small costumed figure on stage, arms raised. */
function Performer(props: { x: number; y: number; color: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M-14 0 L-8 -30 H8 L14 0 Z" fill={props.color} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <Path d="M-8 -26 l-12 -12 M8 -26 l12 -12" stroke={props.color} strokeWidth={5} strokeLinecap="round" />
      <Circle cx={0} cy={-38} r={8} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Path d="M-8 -40 h16" stroke={COLORS.red} strokeWidth={3} />
      <Path d="M-6 -46 l6 -6 l6 6" fill={COLORS.gold} stroke={INK} strokeWidth={1.2} />
    </G>
  );
}

/** Heads draws a row of audience heads seen from behind. */
function Heads(props: { y: number; count?: number }) {
  const n = props.count ?? 6;
  return (
    <G>
      {Array.from({ length: n }, (_, i) => (
        <G key={i}>
          <Circle cx={14 + i * (132 / (n - 1))} cy={props.y} r={10} fill="#3B3346" stroke={INK} strokeWidth={1.4} />
          <Rect x={4 + i * (132 / (n - 1))} y={props.y + 8} width={20} height={14} rx={6} fill="#4C4258" />
        </G>
      ))}
    </G>
  );
}

/** Mic draws a handheld microphone. */
function Mic(props: { x: number; y: number; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Rect x={-4} y={0} width={8} height={26} rx={3} fill="#444A57" stroke={INK} strokeWidth={1.6} />
      <Circle cx={0} cy={-4} r={9} fill="#9AA3AE" stroke={INK} strokeWidth={1.8} />
    </G>
  );
}

/** Note draws a musical note. */
function Note(props: { x: number; y: number; color?: string; scale?: number }) {
  const c = props.color ?? COLORS.red;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M0 0 V-22 L14 -26 V-4" stroke={c} strokeWidth={3} fill="none" />
      <Ellipse cx={-4} cy={0} rx={5} ry={4} fill={c} />
      <Ellipse cx={10} cy={-4} rx={5} ry={4} fill={c} />
    </G>
  );
}

/** Keys draws a strip of piano keys. */
function Keys(props: { x: number; y: number; w: number; h: number }) {
  const n = 8;
  const kw = props.w / n;
  return (
    <G>
      <Rect x={props.x} y={props.y} width={props.w} height={props.h} fill="#fff" stroke={INK} strokeWidth={1.8} />
      {Array.from({ length: n - 1 }, (_, i) => (
        <Path key={i} d={`M${props.x + kw * (i + 1)} ${props.y} v${props.h}`} stroke={INK} strokeWidth={1.2} />
      ))}
      {[0, 1, 3, 4, 5].map((i) => (
        <Rect
          key={i}
          x={props.x + kw * (i + 1) - kw * 0.3}
          y={props.y}
          width={kw * 0.6}
          height={props.h * 0.6}
          fill={INK}
        />
      ))}
    </G>
  );
}

/** Piano draws an upright piano. */
function Piano(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={-50} y={-50} width={100} height={60} rx={6} fill="#2B2A35" stroke={INK} strokeWidth={2} />
      <Rect x={-42} y={-42} width={84} height={20} rx={3} fill="#3D3B4A" />
      <Keys x={-46} y={-14} w={92} h={16} />
      <Rect x={-46} y={10} width={8} height={18} fill="#2B2A35" />
      <Rect x={38} y={10} width={8} height={18} fill="#2B2A35" />
    </G>
  );
}

/** Radio draws an old-style radio set. */
function Radio(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M-20 -30 L18 -44" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <Rect x={-40} y={-30} width={80} height={52} rx={10} fill={COLORS.flame} stroke={INK} strokeWidth={2.2} />
      <Circle cx={-16} cy={-4} r={14} fill="#FFE0B8" stroke={INK} strokeWidth={1.8} />
      {[-8, -2, 4].map((dy) => (
        <Path key={dy} d={`M-26 ${dy} h20`} stroke={INK} strokeWidth={1.2} />
      ))}
      <Circle cx={20} cy={-10} r={6} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Circle cx={20} cy={10} r={6} fill="#fff" stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** TV draws a television screen with content drawn inside. */
function TV(props: { children: ReactNode }) {
  return (
    <G>
      <Rect x={24} y={16} width={112} height={76} rx={8} fill={INK} />
      <Rect x={30} y={22} width={100} height={64} rx={4} fill="#3A3F5C" />
      {props.children}
      <Path d="M64 92 l-8 14 M96 92 l8 14 M50 106 h60" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    </G>
  );
}

/** HSK4_U16_SCENES draws every word taught in HSK 4 unit 16 (Peking opera and shows). */
export const HSK4_U16_SCENES: Partial<Record<WordId, () => ReactNode>> = {
  京剧: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <OperaFace x={80} y={66} scale={1.3} />
      <Sparkle x={30} y={30} r={7} />
      <Sparkle x={132} y={34} r={6} color={COLORS.flame} />
    </G>
  ),
  剧院: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M20 50 L80 18 L140 50 Z" fill={COLORS.red} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      <Rect x={26} y={50} width={108} height={58} fill="#FFF3E0" stroke={INK} strokeWidth={2.2} />
      {[38, 62, 98, 122].map((x) => (
        <Rect key={x} x={x - 4} y={56} width={8} height={52} fill="#E8D7BC" stroke={INK} strokeWidth={1.4} />
      ))}
      <Path d="M70 108 V80 a10 10 0 0 1 20 0 V108 Z" fill={CURTAIN} stroke={INK} strokeWidth={1.8} />
      <OperaFace x={80} y={38} scale={0.28} />
    </G>
  ),
  演出: () => (
    <G>
      <Stage />
      <Performer x={60} y={84} color={COLORS.sky} />
      <Performer x={100} y={84} color={COLORS.red} />
      <Heads y={104} />
    </G>
  ),
  演员: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Performer x={80} y={108} color={COLORS.jade} />
      <Path d="M44 112 h72" stroke={STAGE} strokeWidth={4} />
      <Sparkle x={40} y={30} r={7} />
      <Sparkle x={122} y={30} r={7} />
    </G>
  ),
  演: () => (
    <G>
      <Stage />
      <Performer x={80} y={84} color={COLORS.gold} />
      <Path
        d="M54 40 q-10 10 0 20 M106 40 q10 10 0 20"
        stroke="#fff"
        strokeWidth={2.4}
        fill="none"
        strokeLinecap="round"
      />
    </G>
  ),
  话剧: () => (
    <G>
      <Stage />
      <Place x={30} y={34} size={56}>
        <LiArt />
      </Place>
      <Place x={76} y={34} size={56}>
        <RinaArt />
      </Place>
      <Rect x={60} y={16} width={40} height={18} rx={9} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Circle cx={72} cy={25} r={2} fill={INK} />
      <Circle cx={80} cy={25} r={2} fill={INK} />
      <Circle cx={88} cy={25} r={2} fill={INK} />
    </G>
  ),
  观众: () => (
    <G>
      <Backdrop color="#2A1A2E" />
      <Rect x={20} y={10} width={120} height={30} fill="#F7D98B" opacity={0.5} />
      <Heads y={58} count={5} />
      <Heads y={86} count={6} />
    </G>
  ),
  观看: () => (
    <G>
      <Backdrop color="#2A1A2E" />
      <Rect x={14} y={10} width={132} height={44} fill={CURTAIN} opacity={0.8} />
      <Performer x={80} y={52} color={COLORS.gold} />
      <Place x={14} y={56} size={60}>
        <RinaArt />
      </Place>
      <Place x={86} y={56} size={60}>
        <LiArt />
      </Place>
    </G>
  ),
  精彩: () => (
    <G>
      <Stage />
      <Performer x={80} y={84} color={COLORS.red} />
      <Sparkle x={36} y={30} r={9} />
      <Sparkle x={124} y={30} r={9} />
      <Sparkle x={52} y={60} r={6} color={COLORS.flame} />
      <Sparkle x={110} y={62} r={6} color={COLORS.flame} />
    </G>
  ),
  排: () => (
    <G>
      <Backdrop color="#2A1A2E" />
      {[0, 1, 2].map((r) => (
        <G key={r}>
          {[0, 1, 2, 3, 4].map((c) => (
            <Rect
              key={c}
              x={18 + c * 26}
              y={24 + r * 30}
              width={20}
              height={20}
              rx={4}
              fill={r === 1 ? COLORS.red : '#6B5B7B'}
              stroke={INK}
              strokeWidth={1.4}
            />
          ))}
        </G>
      ))}
    </G>
  ),
  歌手: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Place x={30} y={24} size={86}>
        <RinaArt />
      </Place>
      <Mic x={112} y={64} rotate={-20} />
      <Note x={130} y={34} />
      <Note x={22} y={40} color={COLORS.sky} scale={0.8} />
    </G>
  ),
  歌声: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Circle cx={46} cy={64} r={26} fill="#F1C9A5" stroke={INK} strokeWidth={2} />
      <Ellipse cx={58} cy={72} rx={6} ry={8} fill="#7A2A20" />
      <Note x={92} y={50} />
      <Note x={114} y={74} color={COLORS.jade} />
      <Note x={130} y={40} color={COLORS.flame} scale={0.8} />
    </G>
  ),
  演唱: () => (
    <G>
      <Stage />
      <Performer x={80} y={84} color={COLORS.sky} />
      <Mic x={96} y={48} rotate={20} />
      <Note x={118} y={40} color={COLORS.gold} />
      <Heads y={104} count={5} />
    </G>
  ),
  流行: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path
        d="M20 100 L56 72 L88 82 L136 30"
        stroke={COLORS.red}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M124 30 h12 v12" stroke={COLORS.red} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Note x={44} y={50} color={COLORS.sky} />
      <Note x={100} y={60} color={COLORS.jade} scale={0.8} />
    </G>
  ),
  听众: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Note x={76} y={34} />
      {[30, 80, 130].map((x, i) => (
        <G key={x}>
          <Circle cx={x} cy={78} r={16} fill="#F1C9A5" stroke={INK} strokeWidth={1.8} />
          <Path
            d={`M${x - 16} 78 a16 16 0 0 1 32 0`}
            fill="none"
            stroke={[COLORS.red, COLORS.sky, COLORS.flame][i]}
            strokeWidth={4}
          />
          <Rect x={x - 20} y={72} width={6} height={12} rx={2} fill={[COLORS.red, COLORS.sky, COLORS.flame][i]} />
          <Rect x={x + 14} y={72} width={6} height={12} rx={2} fill={[COLORS.red, COLORS.sky, COLORS.flame][i]} />
          <Path d={`M${x - 6} 84 q6 4 12 0`} stroke={INK} strokeWidth={1.8} fill="none" />
        </G>
      ))}
    </G>
  ),
  钢琴: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Piano x={80} y={70} scale={1.1} />
    </G>
  ),
  琴: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M20 70 L136 44 L142 58 L26 86 Z" fill="#B5763C" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      {[0, 1, 2, 3, 4].map((i) => (
        <Path key={i} d={`M28 ${74 + i * 2.4} L138 ${48 + i * 2.4}`} stroke="#fff" strokeWidth={1} />
      ))}
      <Note x={70} y={30} color={COLORS.red} />
    </G>
  ),
  弹: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Keys x={14} y={60} w={132} h={40} />
      <Path
        d="M60 30 q-4 20 0 34 M70 28 v36 M80 30 q4 20 0 34"
        stroke="#F1C9A5"
        strokeWidth={7}
        strokeLinecap="round"
      />
      <Path d="M54 22 h34 l4 14 h-42 Z" fill="#F1C9A5" stroke={INK} strokeWidth={1.6} />
      <Note x={118} y={38} />
    </G>
  ),
  艺术: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Path
        d="M80 20 c-34 0 -52 26 -46 52 c4 18 22 12 26 22 c4 10 14 14 24 10 c30 -10 46 -40 34 -64 c-8 -14 -22 -20 -38 -20 Z"
        fill="#FFF3E0"
        stroke={INK}
        strokeWidth={2.2}
      />
      <Circle cx={62} cy={44} r={7} fill={COLORS.red} />
      <Circle cx={86} cy={36} r={7} fill={COLORS.sky} />
      <Circle cx={108} cy={48} r={7} fill={COLORS.gold} />
      <Circle cx={104} cy={72} r={7} fill={COLORS.jade} />
      <Path d="M30 104 L66 70" stroke="#8B5A2B" strokeWidth={4} strokeLinecap="round" />
      <Path d="M66 70 l6 -6 l4 4 l-6 6 Z" fill={INK} />
    </G>
  ),
  功夫: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Circle cx={74} cy={28} r={10} fill="#F1C9A5" stroke={INK} strokeWidth={2} />
      <Path d="M74 38 L70 70" stroke={COLORS.red} strokeWidth={12} strokeLinecap="round" />
      <Path
        d="M72 46 L104 36 M72 48 L52 60 L60 70"
        stroke={INK}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M70 70 L118 76 M70 70 L60 108" stroke={INK} strokeWidth={4.6} fill="none" strokeLinecap="round" />
      <Path
        d="M112 30 l10 -4 M114 40 l10 2 M124 70 l10 -2 M122 82 l10 4"
        stroke={COLORS.flame}
        strokeWidth={2.6}
        strokeLinecap="round"
      />
    </G>
  ),
  兴奋: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={34} y={28} size={86}>
        <LiArt />
      </Place>
      <Path d="M30 40 l-10 -16 M130 40 l10 -16" stroke={COLORS.flame} strokeWidth={3} strokeLinecap="round" />
      <Sparkle x={22} y={70} r={8} />
      <Sparkle x={140} y={70} r={8} color={COLORS.red} />
    </G>
  ),
  激动: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Place x={30} y={26} size={86}>
        <RinaArt />
      </Place>
      <Path
        d="M124 40 c-6 -10 -20 -4 -14 8 l14 14 l14 -14 c6 -12 -8 -18 -14 -8 Z"
        fill={COLORS.red}
        stroke={INK}
        strokeWidth={1.6}
      />
      <Path d="M112 70 l6 4 M136 70 l-6 4" stroke={COLORS.red} strokeWidth={2.6} strokeLinecap="round" />
    </G>
  ),
  感人: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Place x={36} y={28} size={86}>
        <RinaArt />
      </Place>
      <Path
        d="M70 62 q4 8 0 12 q-4 -4 0 -12 Z M98 62 q4 8 0 12 q-4 -4 0 -12 Z"
        fill={COLORS.sky}
        stroke={INK}
        strokeWidth={1.2}
      />
      <Path
        d="M130 30 c-5 -8 -16 -3 -11 6 l11 11 l11 -11 c5 -9 -6 -14 -11 -6 Z"
        fill="#FF80AB"
        stroke={INK}
        strokeWidth={1.4}
      />
    </G>
  ),
  播放: () => (
    <G>
      <Backdrop />
      <TV>
        <OperaFace x={80} y={58} scale={0.6} />
      </TV>
      <Circle cx={124} cy={30} r={10} fill={COLORS.red} />
      <Path d="M121 25 v10 l8 -5 Z" fill="#fff" />
    </G>
  ),
  收听: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Radio x={70} y={74} />
      <Path
        d="M120 50 q10 10 0 20 M130 42 q16 18 0 36"
        stroke={COLORS.sky}
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
      />
    </G>
  ),
};
