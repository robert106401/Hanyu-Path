import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK4_U24_WORDS } from '../../content/vocab/hsk4-u24';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt, WangArt } from '../characters';
import { Bubble, INK, Place, Pointer, Sparkle } from '../sceneKit';

/** Backdrop fills the 160×120 picture box with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.skySoft} />;
}

/** Label writes short Latin text, numbers or marks inside a scene. */
function Label(props: { x: number; y: number; text: string; size?: number; color?: string }) {
  return (
    <SvgText x={props.x} y={props.y} fontSize={props.size ?? 14} fontWeight="900" fill={props.color ?? INK} textAnchor="middle" fontFamily={FONT.ui}>
      {props.text}
    </SvgText>
  );
}

/** Book draws a closed book standing up, front cover facing out. */
function Book(props: { x: number; y: number; w?: number; h?: number; color: string }) {
  const w = props.w ?? 40;
  const h = props.h ?? 56;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={w} height={h} rx={3} fill={props.color} stroke={INK} strokeWidth={2} />
      <Path d={`M6 0 V${h}`} stroke={INK} strokeWidth={1.4} />
      <Rect x={12} y={10} width={w - 18} height={10} rx={2} fill="#fff" opacity={0.85} />
    </G>
  );
}

/** OpenBook draws an open book with lines of text on both pages. */
function OpenBook(props: { x: number; y: number; scale?: number; picture?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M0 6 q24 -8 48 0 v52 q-24 -8 -48 0 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M48 6 q24 -8 48 0 v52 q-24 -8 -48 0 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      {[16, 24, 32, 40].map((y) => (
        <Path key={y} d={`M8 ${y} h32`} stroke={COLORS.lineEdge} strokeWidth={2} strokeLinecap="round" />
      ))}
      {props.picture ? (
        <G>
          <Rect x={56} y={12} width={32} height={32} rx={2} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.4} />
          <Path d="M58 40 l10 -12 l8 8 l6 -6 l6 10" stroke={COLORS.jadeEdge} strokeWidth={2} fill="none" />
          <Circle cx={80} cy={20} r={3} fill={COLORS.gold} />
        </G>
      ) : (
        [16, 24, 32, 40].map((y) => <Path key={y} d={`M56 ${y} h32`} stroke={COLORS.lineEdge} strokeWidth={2} strokeLinecap="round" />)
      )}
    </G>
  );
}

/** Painting draws a framed landscape painting. */
function Painting(props: { x: number; y: number; w?: number; h?: number }) {
  const w = props.w ?? 64;
  const h = props.h ?? 48;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={w} height={h} fill="#C08546" stroke={INK} strokeWidth={2} />
      <Rect x={6} y={6} width={w - 12} height={h - 12} fill="#FFF8E8" />
      <Path d={`M8 ${h - 8} l${w * 0.25} ${-h * 0.4} l${w * 0.15} ${h * 0.2} l${w * 0.15} ${-h * 0.3} l${w * 0.3} ${h * 0.5}`} stroke="#4A4552" strokeWidth={2} fill="#C9D6E8" />
      <Circle cx={w - 16} cy={14} r={4} fill={COLORS.red} />
    </G>
  );
}

/** Page draws a sheet of writing paper; marks adds red correction marks. */
function Page(props: { x: number; y: number; marks?: boolean; w?: number; h?: number }) {
  const w = props.w ?? 60;
  const h = props.h ?? 80;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={w} height={h} rx={3} fill="#fff" stroke={INK} strokeWidth={2} />
      {Array.from({ length: Math.floor((h - 12) / 12) }, (_, i) => (
        <Path key={i} d={`M8 ${14 + i * 12} h${w - 16}`} stroke={COLORS.lineEdge} strokeWidth={2} strokeLinecap="round" />
      ))}
      {props.marks && (
        <G>
          <Circle cx={w * 0.4} cy={26} r={7} fill="none" stroke={COLORS.red} strokeWidth={2} />
          <Path d={`M${w * 0.6} 46 l6 6 l10 -12`} stroke={COLORS.red} strokeWidth={2.4} fill="none" />
        </G>
      )}
    </G>
  );
}

/** Pen draws a pen held at an angle. */
function Pen(props: { x: number; y: number; color?: string }) {
  return <Path d={`M${props.x} ${props.y} l14 -30 l6 3 l-14 30 l-8 4 Z`} fill={props.color ?? COLORS.gold} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />;
}

/** Laugh draws a big laughing face. */
function Laugh(props: { x: number; y: number; r: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Circle cx={0} cy={0} r={props.r} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Path d={`M${-props.r * 0.45} ${-props.r * 0.2} q6 -8 12 0 M${props.r * 0.45 - 12} ${-props.r * 0.2} q6 -8 12 0`} stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Path d={`M${-props.r * 0.5} ${props.r * 0.15} h${props.r} q0 ${props.r * 0.55} ${-props.r * 0.5} ${props.r * 0.55} q${-props.r * 0.5} 0 ${-props.r * 0.5} ${-props.r * 0.55} Z`} fill={COLORS.red} stroke={INK} strokeWidth={2} />
    </G>
  );
}

/** HSK4_U24_SCENES draws every word taught in HSK 4 unit 24 (reading & writing). */
export const HSK4_U24_SCENES: Record<keyof typeof HSK4_U24_WORDS, () => ReactNode> = {
  小说: () => (
    <G>
      <Backdrop />
      <Place x={4} y={36} size={76}>
        <RinaArt />
      </Place>
      <OpenBook x={70} y={52} scale={0.85} />
    </G>
  ),
  作家: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={4} y={34} size={78}>
        <WangArt />
      </Place>
      <Rect x={72} y={90} width={84} height={8} fill="#A86E3F" />
      <Page x={92} y={30} w={50} h={58} />
      <Pen x={128} y={84} />
    </G>
  ),
  作品: () => (
    <G>
      <Backdrop />
      <Book x={20} y={40} color={COLORS.red} />
      <Book x={64} y={30} color={COLORS.sky} w={36} h={66} />
      <Book x={104} y={44} color={COLORS.jade} />
      <Sparkle x={82} y={20} r={7} />
    </G>
  ),
  作者: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Book x={20} y={24} color={COLORS.sky} w={56} h={76} />
      <Circle cx={48} cy={64} r={14} fill="#E2AA80" stroke={INK} strokeWidth={1.6} />
      <Place x={86} y={36} size={70}>
        <LiArt />
      </Place>
      <Path d="M80 64 h10" stroke={INK} strokeWidth={2} strokeDasharray="2 3" />
    </G>
  ),
  读者: () => (
    <G>
      <Backdrop />
      {[0, 1, 2].map((i) => (
        <G key={i}>
          <Place x={4 + i * 52} y={44} size={52}>
            {i === 1 ? <RinaArt /> : <LiArt />}
          </Place>
          <Rect x={14 + i * 52} y={86} width={30} height={20} rx={2} fill={[COLORS.red, COLORS.sky, COLORS.jade][i]} stroke={INK} strokeWidth={1.6} />
        </G>
      ))}
      <Book x={64} y={6} color={COLORS.gold} w={30} h={36} />
    </G>
  ),
  篇: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Page x={50} y={16} w={60} h={90} />
      <Label x={30} y={66} text="1" size={30} color={COLORS.red} />
    </G>
  ),
  杂志: () => (
    <G>
      <Backdrop />
      <Rect x={30} y={18} width={60} height={84} rx={3} fill={COLORS.red} stroke={INK} strokeWidth={2} transform="rotate(-8 60 60)" />
      <Rect x={70} y={22} width={60} height={84} rx={3} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={70} y={22} width={60} height={20} rx={3} fill={COLORS.sky} />
      <Circle cx={100} cy={66} r={16} fill="#F7A6C4" stroke={INK} strokeWidth={1.6} />
      <Path d="M78 94 h44" stroke={COLORS.lineEdge} strokeWidth={3} />
    </G>
  ),
  文章: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={30} y={14} width={100} height={92} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M42 30 h60" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      {[46, 56, 66, 76, 86].map((y) => (
        <Path key={y} d={`M42 ${y} h76`} stroke={COLORS.lineEdge} strokeWidth={2.4} strokeLinecap="round" />
      ))}
    </G>
  ),
  图: () => (
    <G>
      <Backdrop />
      <OpenBook x={32} y={30} picture />
    </G>
  ),
  幅: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M80 8 l-24 22 M80 8 l24 22" stroke={INK} strokeWidth={1.6} />
      <Painting x={36} y={30} w={88} h={64} />
    </G>
  ),
  首: () => (
    <G>
      <Backdrop />
      <Place x={4} y={34} size={78}>
        <LiArt />
      </Place>
      <Path d="M100 70 v-36 l30 -8 v36" stroke={INK} strokeWidth={3} fill="none" />
      <Circle cx={96} cy={72} r={7} fill={INK} />
      <Circle cx={126} cy={64} r={7} fill={INK} />
      <Label x={146} y={92} text="1" size={20} color={COLORS.red} />
    </G>
  ),
  袋: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Path d="M48 36 h64 l8 70 h-80 Z" fill="#E7B677" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M60 36 q0 -18 20 -18 q20 0 20 18" stroke={INK} strokeWidth={3} fill="none" />
      <Circle cx={68} cy={40} r={9} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Circle cx={88} cy={38} r={9} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  有趣: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={4} y={36} size={76}>
        <RinaArt />
      </Place>
      <OpenBook x={74} y={56} scale={0.75} picture />
      <Sparkle x={96} y={30} r={7} />
      <Sparkle x={134} y={40} r={5} />
    </G>
  ),
  无聊: () => (
    <G>
      <Backdrop />
      <Place x={30} y={30} size={86}>
        <LiArt />
      </Place>
      <Label x={130} y={34} text="z" size={16} color="#7A7684" />
      <Label x={142} y={22} text="z" size={20} color="#7A7684" />
      <Label x={152} y={10} text="z" size={12} color="#7A7684" />
    </G>
  ),
  笑话: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={4} y={36} size={74}>
        <LiArt />
      </Place>
      <Bubble x={60} y={10} w={56} label="..." />
      <Place x={88} y={48} size={66} flip>
        <RinaArt />
      </Place>
      <Label x={146} y={52} text="ha" size={14} color={COLORS.red} />
    </G>
  ),
  好笑: () => (
    <G>
      <Backdrop />
      <Laugh x={80} y={60} r={40} />
      <Label x={24} y={40} text="ha" size={16} color={COLORS.red} />
      <Label x={136} y={34} text="ha ha" size={14} color={COLORS.red} />
    </G>
  ),
  开玩笑: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={4} y={36} size={74}>
        <LiArt />
      </Place>
      <Place x={84} y={36} size={74} flip>
        <RinaArt />
      </Place>
      <Bubble x={40} y={6} w={44} label=";)" />
    </G>
  ),
  内容: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M30 40 h100 v62 h-100 Z" fill="#C08546" stroke={INK} strokeWidth={2} />
      <Path d="M30 40 l14 -22 h72 l14 22" fill="#E7B677" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Book x={44} y={20} color={COLORS.red} w={22} h={34} />
      <Book x={70} y={14} color={COLORS.sky} w={22} h={40} />
      <Book x={96} y={22} color={COLORS.jade} w={22} h={32} />
    </G>
  ),
  文字: () => (
    <G>
      <Backdrop />
      <Rect x={20} y={20} width={120} height={80} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <Rect key={`${r}${c}`} x={32 + c * 26} y={30 + r * 22} width={18} height={18} fill="none" stroke={COLORS.red} strokeWidth={1.4} />
        )),
      )}
      <Path d="M36 39 h10 M41 34 v10 M62 34 l8 10 M70 34 l-8 10 M88 39 h10 M114 34 v10 M110 38 h8" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    </G>
  ),
  改: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Page x={40} y={16} marks w={70} h={90} />
      <Pen x={116} y={92} color={COLORS.red} />
    </G>
  ),
  说法: () => (
    <G>
      <Backdrop />
      <Bubble x={14} y={20} w={60} label="A" />
      <Bubble x={86} y={20} w={60} label="B" color={COLORS.sky} />
      <Path d="M30 80 l8 8 l14 -16" stroke={COLORS.jade} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Path d="M104 72 l16 16 M120 72 l-16 16" stroke={COLORS.red} strokeWidth={4} strokeLinecap="round" />
    </G>
  ),
  叫作: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Book x={20} y={30} color={COLORS.flame} w={50} h={66} />
      <Path d="M78 62 h20 l-6 -6 M98 62 l-6 6" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Rect x={104} y={46} width={46} height={32} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Label x={127} y={68} text="ABC" size={14} />
    </G>
  ),
  引起: () => (
    <G>
      <Backdrop />
      <Rect x={14} y={30} width={50} height={64} rx={3} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M22 44 h34 M22 54 h34 M22 64 h24" stroke={COLORS.lineEdge} strokeWidth={2.4} />
      {[0, 1, 2].map((i) => (
        <G key={i}>
          <Circle cx={96 + i * 22} cy={56} r={10} fill="#E2AA80" stroke={INK} strokeWidth={1.4} />
          <Label x={96 + i * 22} y={38} text="!" size={16} color={COLORS.red} />
        </G>
      ))}
      <Path d="M68 60 h14" stroke={COLORS.red} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  翻译: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={10} y={30} width={56} height={60} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Label x={38} y={70} text="中" size={30} color={COLORS.red} />
      <Path d="M70 50 h22 l-6 -6 M92 50 l-6 6 M92 70 h-22 l6 -6 M70 70 l6 6" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Rect x={96} y={30} width={56} height={60} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Label x={124} y={70} text="Aa" size={26} color={COLORS.sky} />
    </G>
  ),
  之: () => (
    <G>
      <Backdrop />
      {[0, 1, 2, 3, 4].map((i) => (
        <Circle key={i} cx={24 + i * 28} cy={60} r={12} fill={i === 2 ? COLORS.red : COLORS.lineEdge} stroke={INK} strokeWidth={1.6} />
      ))}
      <Path d="M70 84 q10 10 20 0" stroke={COLORS.red} strokeWidth={3} fill="none" />
      <Label x={80} y={110} text="1 / 5" size={14} />
    </G>
  ),
  者: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={14} y={24} width={56} height={72} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M22 40 h40 M22 52 h40 M22 64 h40 M22 76 h28" stroke={COLORS.lineEdge} strokeWidth={2.4} />
      <Place x={84} y={36} size={70}>
        <RinaArt />
      </Place>
      <Pointer x={70} y={72} />
    </G>
  ),
  就是: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={30} y={30} size={86}>
        <WangArt />
      </Place>
      <Bubble x={104} y={14} w={46} label="OK" color={COLORS.jade} />
    </G>
  ),
  等_deng2: () => (
    <G>
      <Backdrop />
      <Book x={14} y={40} color={COLORS.red} w={30} h={46} />
      <Book x={50} y={40} color={COLORS.sky} w={30} h={46} />
      <Book x={86} y={40} color={COLORS.jade} w={30} h={46} />
      <Circle cx={128} cy={64} r={3.5} fill={INK} />
      <Circle cx={138} cy={64} r={3.5} fill={INK} />
      <Circle cx={148} cy={64} r={3.5} fill={INK} />
    </G>
  ),
};

