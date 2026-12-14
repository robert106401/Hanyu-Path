import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { STUDY_WORDS } from '../../content/vocab/study';
import { COLORS, FONT } from '../../theme';
import { INK } from '../sceneKit';
import { Backdrop } from './hsk4-work-kit';

/** PLUM is the study line's colour, used for the campus's signs and accents. */
const PLUM = '#7B4FA6';
const SKIN = '#D9A27A';
const GREEN = '#2F7D5B';

/** Person draws a calm figure from the chest up, with optional glasses, cap or longer hair. */
function Person(props: { x: number; y: number; shirt: string; hair?: 'short' | 'long' | 'cap'; glasses?: boolean; skin?: string }) {
  const hair = props.hair ?? 'short';
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M-28 58 q0 -34 28 -34 q28 0 28 34 Z" fill={props.shirt} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      {hair === 'long' && <Path d="M-16 4 q-2 26 6 30 h20 q8 -4 6 -30 Z" fill={INK} />}
      <Circle cx={0} cy={4} r={14} fill={props.skin ?? SKIN} stroke={INK} strokeWidth={2} />
      {hair === 'cap' ? (
        <Path d="M-14 0 q0 -14 14 -14 q14 0 14 14 Z" fill="#fff" stroke={INK} strokeWidth={1.6} />
      ) : (
        <Path d="M-14 2 q1 -17 14 -17 q13 0 14 17 q-4 -9 -14 -9 q-10 0 -14 9 Z" fill={INK} />
      )}
      {props.glasses ? (
        <G>
          <Rect x={-10} y={1} width={8} height={6} rx={2} fill="none" stroke={INK} strokeWidth={1.4} />
          <Rect x={2} y={1} width={8} height={6} rx={2} fill="none" stroke={INK} strokeWidth={1.4} />
          <Path d="M-2 4 h4" stroke={INK} strokeWidth={1.4} />
        </G>
      ) : (
        <G>
          <Circle cx={-5} cy={4} r={1.5} fill={INK} />
          <Circle cx={5} cy={4} r={1.5} fill={INK} />
        </G>
      )}
      <Path d="M-4 11 q4 2.5 8 0" stroke={INK} strokeWidth={1.5} fill="none" strokeLinecap="round" />
    </G>
  );
}

/** Sign writes a short line of hanzi on a plaque. */
function Sign(props: { x: number; y: number; w: number; text: string; fill?: string; ink?: string; size?: number }) {
  return (
    <G>
      <Rect x={props.x} y={props.y} width={props.w} height={20} rx={4} fill={props.fill ?? '#fff'} stroke={INK} strokeWidth={1.6} />
      <SvgText x={props.x + props.w / 2} y={props.y + 15} fontSize={props.size ?? 12} fontWeight="900" fill={props.ink ?? INK} textAnchor="middle" fontFamily={FONT.hanzi}>
        {props.text}
      </SvgText>
    </G>
  );
}

/** Mosque draws a domed mosque with a minaret and a crescent. */
function Mosque(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={-36} y={20} width={72} height={46} fill="#F3EBDA" stroke={INK} strokeWidth={2} />
      <Path d="M-24 20 q0 -30 24 -34 q24 4 24 34 Z" fill={GREEN} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M0 -14 v-8" stroke={INK} strokeWidth={1.6} />
      <Circle cx={0} cy={-25} r={3} fill={COLORS.gold} stroke={INK} strokeWidth={1.2} />
      <Rect x={44} y={-16} width={10} height={82} fill="#F3EBDA" stroke={INK} strokeWidth={2} />
      <Path d="M42 -16 l7 -12 l7 12 Z" fill={GREEN} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Path d="M-10 66 v-20 q0 -10 10 -10 q10 0 10 10 v20" fill="#C9B79C" stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** STUDY_SCENES draws every word and name the study line teaches. */
export const STUDY_SCENES: Record<keyof typeof STUDY_WORDS, () => ReactNode> = {
  里兹基: () => (
    <G>
      <Backdrop color="#EFE9F6" />
      <Person x={64} y={40} shirt="#4F6D9A" />
      <Rect x={98} y={64} width={42} height={30} rx={3} fill="#2B2F3A" stroke={INK} strokeWidth={1.8} />
      <Rect x={102} y={68} width={34} height={20} rx={2} fill="#CFE0F5" />
      <Path d="M94 94 h50" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <Sign x={10} y={10} w={34} text="ID" size={11} />
    </G>
  ),
  阿玉: () => (
    <G>
      <Backdrop color="#F6EAF0" />
      <Person x={70} y={40} shirt="#B0517A" hair="long" />
      <Rect x={104} y={58} width={34} height={44} rx={3} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Path d="M110 68 h22 M110 76 h22 M110 84 h16" stroke={COLORS.lineEdge} strokeWidth={2.2} strokeLinecap="round" />
      <Path d="M132 92 l8 -14" stroke={PLUM} strokeWidth={2.6} strokeLinecap="round" />
    </G>
  ),
  周老师: () => (
    <G>
      <Backdrop color="#ECE8F4" />
      <Rect x={14} y={14} width={132} height={86} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={14} y={14} width={132} height={14} rx={8} fill={PLUM} />
      <Person x={80} y={44} shirt="#5B4B8A" hair="long" glasses />
      <Path d="M30 108 h100" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  海川大学: () => (
    <G>
      <Backdrop color="#E8F0F6" />
      <Rect x={22} y={44} width={14} height={62} fill="#E9E1D2" stroke={INK} strokeWidth={2} />
      <Rect x={124} y={44} width={14} height={62} fill="#E9E1D2" stroke={INK} strokeWidth={2} />
      <Rect x={16} y={28} width={128} height={22} rx={3} fill={PLUM} stroke={INK} strokeWidth={2} />
      <SvgText x={80} y={44} fontSize={14} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.hanzi}>
        海川大学
      </SvgText>
      <Path d="M36 106 h88" stroke={INK} strokeWidth={2} />
      <Rect x={60} y={66} width={40} height={40} fill="#F3EBDA" stroke={INK} strokeWidth={1.6} />
      <Path d="M56 66 l24 -12 l24 12 Z" fill="#B85C4A" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Circle cx={10} cy={100} r={8} fill="#BFD9C2" />
      <Circle cx={150} cy={100} r={8} fill="#BFD9C2" />
    </G>
  ),
  杭州: () => (
    <G>
      <Backdrop color="#E7F0EE" />
      <Path d="M0 62 q30 -26 56 -8 q22 -20 50 -4 q26 -16 54 6 V80 H0 Z" fill="#BFD3C6" />
      <Rect x={0} y={80} width={160} height={40} fill="#9CC3D6" />
      <Path d="M18 94 h30 M70 102 h40 M120 92 h24" stroke="#fff" strokeWidth={2} strokeLinecap="round" opacity={0.8} />
      <Rect x={104} y={46} width={14} height={34} fill="#E9E1D2" stroke={INK} strokeWidth={1.6} />
      <Path d="M100 50 h22 M100 60 h22 M100 70 h22" stroke={INK} strokeWidth={1.6} />
      <Path d="M104 46 l7 -12 l7 12 Z" fill="#B85C4A" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Path d="M22 80 q20 -16 40 0" fill="none" stroke={INK} strokeWidth={2} />
      <Path d="M30 106 q8 6 22 0 l-2 -4 h-18 Z" fill="#7A5A3A" stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
    </G>
  ),
  努尔兰: () => (
    <G>
      <Backdrop color="#E6F1EB" />
      <Person x={66} y={40} shirt={GREEN} skin="#E6B996" />
      <Rect x={102} y={50} width={40} height={52} rx={4} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Path d="M108 60 h28" stroke={INK} strokeWidth={1.6} />
      <Rect x={110} y={66} width={24} height={14} rx={2} fill="#7FB8E6" />
      <Rect x={110} y={66} width={24} height={4} fill="#F2C94C" />
      <Path d="M108 88 h28 M108 94 h20" stroke={COLORS.lineEdge} strokeWidth={2} strokeLinecap="round" />
    </G>
  ),
  室友: () => (
    <G>
      <Backdrop color="#EFE9F6" />
      <Rect x={14} y={70} width={52} height={30} rx={4} fill="#C9D7EA" stroke={INK} strokeWidth={2} />
      <Rect x={94} y={70} width={52} height={30} rx={4} fill="#D7EADB" stroke={INK} strokeWidth={2} />
      <Rect x={18} y={62} width={18} height={10} rx={3} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Rect x={124} y={62} width={18} height={10} rx={3} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Rect x={64} y={18} width={32} height={24} rx={2} fill="#DCEBFA" stroke={INK} strokeWidth={1.8} />
      <Path d="M80 18 v24 M64 30 h32" stroke={INK} strokeWidth={1.2} />
      <Person x={40} y={22} shirt="#4F6D9A" />
      <Person x={120} y={22} shirt={GREEN} skin="#E6B996" />
    </G>
  ),
  清真寺: () => (
    <G>
      <Backdrop color="#E2F1EA" />
      <Mosque x={68} y={36} />
      <Path d="M8 104 h144" stroke={INK} strokeWidth={2} />
    </G>
  ),
  主麻: () => (
    <G>
      <Backdrop color="#E2F1EA" />
      <Rect x={12} y={14} width={40} height={40} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={12} y={14} width={40} height={12} rx={6} fill={GREEN} />
      <SvgText x={32} y={48} fontSize={18} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.hanzi}>
        五
      </SvgText>
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <G key={`${r}${c}`}>
            <Rect x={66 + c * 22} y={40 + r * 24} width={18} height={16} rx={3} fill={r === 0 ? '#E9D8A6' : '#D8C79A'} stroke={INK} strokeWidth={1.2} />
            <Circle cx={75 + c * 22} cy={38 + r * 24} r={5} fill="#fff" stroke={INK} strokeWidth={1.2} />
          </G>
        )),
      )}
      <Ellipse cx={32} cy={92} rx={20} ry={12} fill="#BFD9C2" />
    </G>
  ),
  开斋: () => (
    <G>
      <Backdrop color="#F6E7D6" />
      <Circle cx={124} cy={56} r={18} fill="#F2A65A" />
      <Path d="M0 64 h160 v56 h-160 Z" fill="#E7C9A5" />
      <Rect x={18} y={74} width={124} height={8} rx={3} fill="#A9744A" stroke={INK} strokeWidth={1.6} />
      <Ellipse cx={48} cy={72} rx={18} ry={5} fill="#fff" stroke={INK} strokeWidth={1.6} />
      {[0, 1, 2].map((i) => (
        <Ellipse key={i} cx={40 + i * 8} cy={68} rx={4} ry={3} fill="#6B3A22" />
      ))}
      <Rect x={84} y={50} width={14} height={22} rx={3} fill="#DCEBFA" stroke={INK} strokeWidth={1.6} />
      <Path d="M80 44 a10 10 0 1 0 8 14 a8 8 0 1 1 -8 -14 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.2} transform="translate(-50 -26)" />
    </G>
  ),
  林晓: () => (
    <G>
      <Backdrop color="#F4E8EE" />
      <Person x={62} y={40} shirt="#C2577A" hair="long" />
      <Rect x={96} y={30} width={52} height={34} rx={3} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Rect x={96} y={30} width={52} height={10} rx={3} fill={PLUM} />
      <SvgText x={122} y={57} fontSize={11} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.hanzi}>
        欢迎
      </SvgText>
      <Path d="M100 64 l-6 22" stroke={INK} strokeWidth={2.2} strokeLinecap="round" />
    </G>
  ),
  接机: () => (
    <G>
      <Backdrop color="#E9EEF5" />
      <Rect x={8} y={10} width={64} height={18} rx={3} fill="#2B2F3A" />
      <SvgText x={40} y={23} fontSize={11} fontWeight="900" fill="#F2C94C" textAnchor="middle" fontFamily={FONT.hanzi}>
        出口 C →
      </SvgText>
      <Path d="M110 18 l18 -6 l4 4 l-14 10 Z" fill="#9AA7B8" stroke={INK} strokeWidth={1.2} strokeLinejoin="round" />
      <Person x={46} y={52} shirt="#4F6D9A" />
      <Person x={118} y={52} shirt="#C2577A" hair="long" />
      <Rect x={86} y={40} width={38} height={22} rx={2} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Rect x={86} y={40} width={38} height={6} rx={2} fill={PLUM} />
      <Path d="M92 52 h26 M92 57 h18" stroke={COLORS.lineEdge} strokeWidth={2} strokeLinecap="round" />
      <Path d="M8 112 h144" stroke={INK} strokeWidth={2} />
    </G>
  ),
  行李箱: () => (
    <G>
      <Backdrop color="#ECE8F4" />
      <Path d="M70 26 v-10 h20 v10" fill="none" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      <Rect x={52} y={26} width={56} height={74} rx={8} fill="#5B7FA6" stroke={INK} strokeWidth={2} />
      <Path d="M66 32 v62 M80 32 v62 M94 32 v62" stroke="#3F5F84" strokeWidth={2} />
      <Rect x={58} y={56} width={14} height={10} rx={2} fill="#F3EBDA" stroke={INK} strokeWidth={1.2} />
      <Circle cx={62} cy={104} r={5} fill={INK} />
      <Circle cx={98} cy={104} r={5} fill={INK} />
      <Path d="M20 110 h120" stroke={INK} strokeWidth={2} />
    </G>
  ),
  学姐: () => (
    <G>
      <Backdrop color="#F1EAF4" />
      <Person x={104} y={36} shirt="#C2577A" hair="long" />
      <Person x={50} y={50} shirt="#4F6D9A" />
      <Rect x={124} y={70} width={22} height={28} rx={2} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Path d="M128 78 h14 M128 84 h14 M128 90 h10" stroke={COLORS.lineEdge} strokeWidth={1.8} strokeLinecap="round" />
      <Sign x={10} y={10} w={36} text="大二" />
      <Sign x={10} y={34} w={36} text="大一" fill="#EFE9F6" />
    </G>
  ),
  门禁: () => (
    <G>
      <Backdrop color="#E6E9F0" />
      <Rect x={30} y={22} width={100} height={88} rx={3} fill="#E9E1D2" stroke={INK} strokeWidth={2} />
      <Rect x={44} y={40} width={34} height={70} fill="#7F8FA6" stroke={INK} strokeWidth={1.8} />
      <Rect x={82} y={40} width={34} height={70} fill="#7F8FA6" stroke={INK} strokeWidth={1.8} />
      <Rect x={120} y={60} width={16} height={22} rx={3} fill="#2B2F3A" stroke={INK} strokeWidth={1.4} />
      <Circle cx={128} cy={68} r={3} fill="#5BC28A" />
      <Rect x={122} y={8} width={34} height={26} rx={13} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <SvgText x={139} y={26} fontSize={11} fontWeight="900" fill={INK} textAnchor="middle">
        23:00
      </SvgText>
    </G>
  ),
  洗衣房: () => (
    <G>
      <Backdrop color="#E3EEF4" />
      {[0, 1, 2].map((i) => (
        <G key={i}>
          <Rect x={14 + i * 46} y={40} width={40} height={60} rx={4} fill="#F5F7FA" stroke={INK} strokeWidth={1.8} />
          <Rect x={14 + i * 46} y={40} width={40} height={12} rx={4} fill="#D5DEE8" stroke={INK} strokeWidth={1.4} />
          <Circle cx={34 + i * 46} cy={74} r={13} fill="#BFD6E2" stroke={INK} strokeWidth={1.8} />
          <Path d={`M${26 + i * 46} 76 q8 -6 16 0`} fill="none" stroke="#fff" strokeWidth={2} />
        </G>
      ))}
      <Sign x={46} y={12} w={68} text="洗衣房 1F" fill={PLUM} ink="#fff" />
    </G>
  ),
  居留证: () => (
    <G>
      <Backdrop color="#ECE8F4" />
      <Rect x={28} y={20} width={70} height={90} rx={4} fill="#2E4A6B" stroke={INK} strokeWidth={2} />
      <Circle cx={63} cy={56} r={12} fill="none" stroke={COLORS.gold} strokeWidth={2} />
      <Path d="M44 86 h38" stroke={COLORS.gold} strokeWidth={2} strokeLinecap="round" />
      <Rect x={74} y={34} width={66} height={44} rx={4} fill="#F3EBDA" stroke={INK} strokeWidth={1.8} />
      <Rect x={80} y={42} width={16} height={20} rx={2} fill="#C9D7EA" stroke={INK} strokeWidth={1.2} />
      <Path d="M102 46 h30 M102 54 h30 M102 62 h20 M80 70 h52" stroke={COLORS.lineEdge} strokeWidth={2} strokeLinecap="round" />
    </G>
  ),
  验血: () => (
    <G>
      <Backdrop color="#F4E9E9" />
      <Rect x={20} y={70} width={120} height={10} rx={3} fill="#E9E1D2" stroke={INK} strokeWidth={1.6} />
      <Path d="M28 66 q30 -10 60 0 l2 8 h-62 Z" fill="#D9A27A" stroke={INK} strokeWidth={1.6} />
      <Rect x={96} y={22} width={12} height={40} rx={5} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Rect x={96} y={38} width={12} height={24} rx={5} fill="#B8433A" />
      <Rect x={94} y={18} width={16} height={8} rx={2} fill="#6B8FB8" stroke={INK} strokeWidth={1.2} />
      <Rect x={118} y={30} width={12} height={32} rx={5} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Rect x={116} y={26} width={16} height={8} rx={2} fill="#6BAF8A" stroke={INK} strokeWidth={1.2} />
      <Path d="M56 92 h48" stroke={INK} strokeWidth={2} />
    </G>
  ),
  空腹: () => (
    <G>
      <Backdrop color="#F6EEE2" />
      <Ellipse cx={58} cy={74} rx={34} ry={8} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Path d="M30 74 q28 14 56 0" fill="none" stroke={INK} strokeWidth={1.4} />
      <Path d="M26 42 l64 50" stroke="#B8433A" strokeWidth={4} strokeLinecap="round" />
      <Rect x={110} y={24} width={36} height={36} rx={18} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Path d="M128 30 v12 l8 6" stroke={INK} strokeWidth={2} strokeLinecap="round" fill="none" />
      <Rect x={112} y={72} width={20} height={30} rx={3} fill="#DCEBFA" stroke={INK} strokeWidth={1.6} />
      <SvgText x={128} y={116} fontSize={10} fontWeight="900" fill={INK} textAnchor="middle">
        8:00
      </SvgText>
    </G>
  ),
  实名: () => (
    <G>
      <Backdrop color="#E8EEF4" />
      <Rect x={18} y={30} width={56} height={74} rx={4} fill="#2E4A6B" stroke={INK} strokeWidth={2} />
      <Circle cx={46} cy={60} r={11} fill="none" stroke={COLORS.gold} strokeWidth={2} />
      <Rect x={92} y={18} width={46} height={86} rx={8} fill="#2B2F3A" stroke={INK} strokeWidth={2} />
      <Rect x={97} y={26} width={36} height={66} rx={3} fill="#F5F7FA" />
      <Circle cx={115} cy={44} r={8} fill="#C9D7EA" stroke={INK} strokeWidth={1.2} />
      <Path d="M102 60 h26 M102 68 h26" stroke={COLORS.lineEdge} strokeWidth={2} strokeLinecap="round" />
      <Path d="M106 80 l6 6 l12 -12" stroke="#2F7D5B" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  刘教授: () => (
    <G>
      <Backdrop color="#F1ECE4" />
      <Rect x={10} y={14} width={92} height={60} rx={4} fill="#2F3B35" stroke={INK} strokeWidth={2} />
      <Path d="M20 30 h40 M20 42 h56 M20 54 q12 -14 24 0 t24 0" stroke="#E9EFE9" strokeWidth={2} fill="none" strokeLinecap="round" />
      <Person x={118} y={44} shirt="#6B4E2E" glasses />
      <Path d="M94 70 l-14 -10" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
    </G>
  ),
  幻灯片: () => (
    <G>
      <Backdrop color="#EEEAF5" />
      <Path d="M80 10 v8" stroke={INK} strokeWidth={2} />
      <Rect x={22} y={18} width={116} height={70} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={22} y={18} width={116} height={14} rx={4} fill={PLUM} />
      <Rect x={34} y={42} width={44} height={34} rx={2} fill="#E3DAF0" />
      <Path d="M38 70 l10 -12 l8 8 l8 -14 l10 18" stroke={PLUM} strokeWidth={2.2} fill="none" strokeLinejoin="round" />
      <Path d="M88 46 h38 M88 56 h38 M88 66 h26" stroke={COLORS.lineEdge} strokeWidth={2.4} strokeLinecap="round" />
      <Path d="M60 88 l-12 22 M100 88 l12 22" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    </G>
  ),
  索书号: () => (
    <G>
      <Backdrop color="#EFE9F6" />
      <Rect x={14} y={28} width={132} height={6} fill="#B89A76" stroke={INK} strokeWidth={1.6} />
      <Rect x={14} y={100} width={132} height={6} fill="#B89A76" stroke={INK} strokeWidth={1.6} />
      {['#4F6D9A', '#C2577A', PLUM, '#2F7D5B', '#C9A03D', '#7F8FA6'].map((c, i) => (
        <G key={c}>
          <Rect x={20 + i * 20} y={38} width={16} height={62} fill={c} stroke={INK} strokeWidth={1.6} />
          <Rect x={22 + i * 20} y={82} width={12} height={10} fill="#fff" stroke={INK} strokeWidth={1} />
        </G>
      ))}
      <Rect x={96} y={50} width={58} height={30} rx={4} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <SvgText x={125} y={70} fontSize={12} fontWeight="900" fill={INK} textAnchor="middle">
        TP3-21
      </SvgText>
    </G>
  ),
  续借: () => (
    <G>
      <Backdrop color="#E8EEF4" />
      <Path d="M20 96 v-56 q20 -8 40 0 q20 -8 40 0 v56 q-20 -8 -40 0 q-20 -8 -40 0 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M60 40 v56" stroke={INK} strokeWidth={1.6} />
      <Rect x={104} y={30} width={44} height={44} rx={5} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Rect x={104} y={30} width={44} height={12} rx={5} fill={PLUM} stroke={INK} strokeWidth={1.4} />
      <SvgText x={126} y={64} fontSize={15} fontWeight="900" fill={INK} textAnchor="middle">
        +30
      </SvgText>
      <Path d="M112 90 a16 16 0 1 0 24 -6" fill="none" stroke={GREEN} strokeWidth={3} strokeLinecap="round" />
      <Path d="M134 78 l3 7 l-8 1" fill="none" stroke={GREEN} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  监考: () => (
    <G>
      <Backdrop color="#ECEAE4" />
      <Person x={124} y={22} shirt="#3E4A5C" glasses />
      {[0, 1].map((r) =>
        [0, 1, 2].map((c) => (
          <G key={`${r}-${c}`}>
            <Rect x={10 + c * 34} y={62 + r * 26} width={28} height={8} fill="#B89A76" stroke={INK} strokeWidth={1.4} />
            <Rect x={14 + c * 34} y={58 + r * 26} width={14} height={6} fill="#fff" stroke={INK} strokeWidth={1} />
          </G>
        )),
      )}
      <Rect x={118} y={84} width={34} height={22} rx={3} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Path d="M135 88 v8 l5 4" stroke={INK} strokeWidth={1.6} fill="none" strokeLinecap="round" />
    </G>
  ),
  作弊: () => (
    <G>
      <Backdrop color="#F4E9E9" />
      <Rect x={16} y={54} width={100} height={10} fill="#B89A76" stroke={INK} strokeWidth={1.6} />
      <Rect x={30} y={36} width={40} height={18} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Path d="M34 42 h30 M34 48 h22" stroke={COLORS.lineEdge} strokeWidth={1.6} strokeLinecap="round" />
      <Rect x={70} y={70} width={30} height={20} rx={2} fill="#FFF6C9" stroke={INK} strokeWidth={1.4} transform="rotate(-8 85 80)" />
      <Path d="M74 78 h20 M74 84 h14" stroke={INK} strokeWidth={1.2} strokeLinecap="round" transform="rotate(-8 85 80)" />
      <Circle cx={128} cy={60} r={22} fill="none" stroke="#B8433A" strokeWidth={4} />
      <Path d="M113 75 l30 -30" stroke="#B8433A" strokeWidth={4} strokeLinecap="round" />
    </G>
  ),
  护目镜: () => (
    <G>
      <Backdrop color="#E8F0EC" />
      <Path d="M14 56 q-6 -2 -6 8 q0 10 8 8 M146 56 q6 -2 6 8 q0 10 -8 8" stroke={INK} strokeWidth={2} fill="none" />
      <Path d="M16 52 h128 v24 h-128 Z" fill="#3E4A44" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M26 46 h46 q8 0 8 8 v22 q0 8 -8 8 h-38 q-8 0 -8 -8 Z" fill="#CFE6F2" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      <Path d="M134 46 h-46 q-8 0 -8 8 v22 q0 8 8 8 h38 q8 0 8 -8 Z" fill="#CFE6F2" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      <Path d="M72 80 q8 -10 16 0" stroke={INK} strokeWidth={2.2} fill="#3E4A44" />
      <Path d="M36 56 l10 -6 M98 56 l10 -6" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
      <Rect x={52} y={94} width={56} height={18} rx={4} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Path d="M60 103 h40" stroke={GREEN} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
};
