import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { WORK_2F_WORDS } from '../../content/vocab/work-2f';
import { COLORS, FONT } from '../../theme';
import { INK, Sparkle } from '../sceneKit';
import { Backdrop, Paper } from './hsk4-work-kit';

/** NAVY is the work line's colour; TEAL marks the recruiter and the hiring papers of floor 2. */
const NAVY = '#3D5A99';
const TEAL = '#2E6E5E';
const SKIN = '#E2A97E';

/** Label writes a short line of Latin text or hanzi inside a drawing. */
function Label(props: { x: number; y: number; text: string; size?: number; color?: string; hanzi?: boolean; anchor?: 'start' | 'middle' | 'end' }) {
  return (
    <SvgText
      x={props.x}
      y={props.y}
      fontSize={props.size ?? 10}
      fontWeight="800"
      fill={props.color ?? INK}
      textAnchor={props.anchor ?? 'middle'}
      fontFamily={props.hanzi ? FONT.hanzi : FONT.ui}
    >
      {props.text}
    </SvgText>
  );
}

/** WORK_2F_SCENES draws every word the work line's second floor (the job hunt) teaches. */
export const WORK_2F_SCENES: Record<keyof typeof WORK_2F_WORDS, () => ReactNode> = {
  周经理: () => (
    <G>
      <Backdrop color="#E4F0EC" />
      <Rect x={18} y={92} width={124} height={28} fill="#C9B79C" stroke={INK} strokeWidth={2} />
      <G transform="translate(66 36)">
        <Path d="M-28 58 q0 -34 28 -34 q28 0 28 34 Z" fill={TEAL} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
        <Path d="M-9 25 l9 14 l9 -14 Z" fill="#fff" stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
        <Circle cx={0} cy={4} r={14} fill={SKIN} stroke={INK} strokeWidth={2} />
        <Path d="M-16 6 q0 -22 16 -22 q16 0 16 22 v8 q-3 2 -6 0 v-12 q-6 -6 -14 -4 q-4 1 -6 4 v12 q-3 2 -6 0 Z" fill={INK} />
        <Circle cx={-5} cy={4} r={1.5} fill={INK} />
        <Circle cx={5} cy={4} r={1.5} fill={INK} />
        <Path d="M-4 11 q4 2.5 8 0" stroke={INK} strokeWidth={1.5} fill="none" strokeLinecap="round" />
      </G>
      <Paper x={100} y={62} w={34} h={30} tilt={-6} />
      <Path d="M102 58 h30" stroke={TEAL} strokeWidth={4} strokeLinecap="round" transform="rotate(-6 117 77)" />
      <Path d="M138 84 l8 -26" stroke={NAVY} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  英文: () => (
    <G>
      <Backdrop color="#EEF1F7" />
      {[
        { x: 16, text: '中文', fill: '#FBE3E1', ink: '#B23A48', hanzi: true },
        { x: 60, text: 'ABC', fill: NAVY, ink: '#fff', hanzi: false },
        { x: 104, text: 'Aa', fill: '#E6EEF9', ink: NAVY, hanzi: false },
      ].map((b) => (
        <G key={b.text}>
          <Rect x={b.x} y={b.text === 'ABC' ? 28 : 40} width={40} height={b.text === 'ABC' ? 60 : 48} rx={6} fill={b.fill} stroke={INK} strokeWidth={2} />
          <Label x={b.x + 20} y={b.text === 'ABC' ? 64 : 70} text={b.text} size={b.text === 'ABC' ? 15 : 12} color={b.ink} hanzi={b.hanzi} />
        </G>
      ))}
      <Path d="M20 104 h120" stroke={COLORS.lineEdge} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  应届生: () => (
    <G>
      <Backdrop color="#EAF0FA" />
      <G transform="translate(80 40)">
        <Path d="M-30 64 q0 -34 30 -34 q30 0 30 34 Z" fill="#2B2F3A" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
        <Circle cx={0} cy={10} r={15} fill={SKIN} stroke={INK} strokeWidth={2} />
        <Path d="M-30 -6 L0 -18 L30 -6 L0 6 Z" fill="#2B2F3A" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
        <Path d="M22 -3 v14" stroke={COLORS.gold} strokeWidth={2.4} />
        <Circle cx={22} cy={13} r={3} fill={COLORS.gold} />
        <Circle cx={-5} cy={11} r={1.5} fill={INK} />
        <Circle cx={5} cy={11} r={1.5} fill={INK} />
        <Path d="M-4 18 q4 2.5 8 0" stroke={INK} strokeWidth={1.5} fill="none" strokeLinecap="round" />
      </G>
      <Rect x={112} y={70} width={30} height={12} rx={6} fill="#F6EBD3" stroke={INK} strokeWidth={1.6} />
      <Path d="M127 70 v12" stroke="#B23A48" strokeWidth={2.4} />
      <Label x={30} y={100} text="2025" size={13} color={NAVY} />
    </G>
  ),
  印尼盾: () => (
    <G>
      <Backdrop color="#EEF3EA" />
      {[0, 1, 2].map((i) => (
        <G key={i} transform={`rotate(${-8 + i * 7} 80 64)`}>
          <Rect x={30} y={36 + i * 6} width={100} height={48} rx={5} fill={['#E7C9D8', '#C7DDF0', '#F3D1C6'][i]} stroke={INK} strokeWidth={1.8} />
          <Circle cx={56} cy={60 + i * 6} r={12} fill="none" stroke={INK} strokeWidth={1.2} opacity={0.5} />
        </G>
      ))}
      <Label x={100} y={82} text="Rp 100.000" size={11} color={INK} />
    </G>
  ),
  邮编: () => (
    <G>
      <Backdrop color="#F4EFE6" />
      <Rect x={22} y={26} width={116} height={72} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M22 30 l58 36 l58 -36" fill="none" stroke={COLORS.lineEdge} strokeWidth={1.6} />
      {[0, 1, 2, 3, 4].map((i) => (
        <G key={i}>
          <Rect x={32 + i * 15} y={74} width={12} height={16} rx={1} fill="none" stroke="#B23A48" strokeWidth={1.6} />
          <Label x={38 + i * 15} y={86} text={'10110'[i]} size={10} color="#B23A48" />
        </G>
      ))}
      <Rect x={112} y={32} width={20} height={24} rx={2} fill="#F6D6A8" stroke={INK} strokeWidth={1.4} strokeDasharray="2 2" />
    </G>
  ),
  印尼文: () => (
    <G>
      <Backdrop color="#F7ECEC" />
      <Rect x={22} y={24} width={56} height={36} rx={2} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={22} y={24} width={56} height={18} rx={2} fill="#D8343B" />
      <Path d="M22 42 h56" stroke={INK} strokeWidth={1.2} />
      <Path d="M90 32 h48 M90 46 h40 M90 60 h46" stroke={COLORS.lineEdge} strokeWidth={3} strokeLinecap="round" />
      <Rect x={22} y={74} width={116} height={30} rx={6} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Label x={80} y={94} text="Selamat pagi" size={12} color={INK} />
    </G>
  ),
  头巾: () => (
    <G>
      <Backdrop color="#ECF1EE" />
      <G transform="translate(80 38)">
        <Path d="M-32 70 q0 -36 32 -36 q32 0 32 36 Z" fill="#3E4A5E" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
        <Path d="M-20 4 q0 -24 20 -24 q20 0 20 24 q2 18 -6 30 q-14 8 -28 0 q-8 -12 -6 -30 Z" fill="#7E9C8E" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
        <Path d="M-12 6 q0 -14 12 -14 q12 0 12 14 q0 14 -12 14 q-12 0 -12 -14 Z" fill={SKIN} stroke={INK} strokeWidth={1.6} />
        <Circle cx={-4.5} cy={5} r={1.5} fill={INK} />
        <Circle cx={4.5} cy={5} r={1.5} fill={INK} />
        <Path d="M-3.5 12 q3.5 2 7 0" stroke={INK} strokeWidth={1.4} fill="none" strokeLinecap="round" />
        <Path d="M-6 34 l6 10 l6 -10" fill="none" stroke="#fff" strokeWidth={2} />
      </G>
    </G>
  ),
  跳槽: () => (
    <G>
      <Backdrop color="#EEF0F5" />
      <Rect x={14} y={42} width={44} height={66} fill="#C9D3E3" stroke={INK} strokeWidth={2} />
      <Rect x={102} y={30} width={44} height={78} fill="#D6E6DC" stroke={INK} strokeWidth={2} />
      {[0, 1, 2].map((r) =>
        [0, 1].map((c) => (
          <G key={`${r}${c}`}>
            <Rect x={22 + c * 16} y={52 + r * 16} width={10} height={9} fill="#fff" stroke={INK} strokeWidth={1} />
            <Rect x={110 + c * 16} y={40 + r * 16} width={10} height={9} fill="#fff" stroke={INK} strokeWidth={1} />
          </G>
        )),
      )}
      <Path d="M48 38 q32 -40 64 -14" stroke={NAVY} strokeWidth={3} fill="none" strokeDasharray="5 4" strokeLinecap="round" />
      <Path d="M104 18 l9 7 l-11 3" stroke={NAVY} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Rect x={72} y={6} width={14} height={11} rx={2} fill="#6B4E36" stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  格式: () => (
    <G>
      <Backdrop color="#EEF1F7" />
      <Rect x={34} y={10} width={92} height={102} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M44 24 h40" stroke={NAVY} strokeWidth={4} strokeLinecap="round" />
      <Path d="M44 40 h72 M44 50 h72 M44 60 h56" stroke={COLORS.lineEdge} strokeWidth={2.4} strokeLinecap="round" />
      <Path d="M44 76 h72 M44 86 h48" stroke={COLORS.lineEdge} strokeWidth={2.4} strokeLinecap="round" />
      <Path d="M90 100 h26" stroke={NAVY} strokeWidth={2.4} strokeLinecap="round" />
      <Path d="M28 40 v20 M28 76 v10" stroke={TEAL} strokeWidth={2} />
      <Path d="M24 40 h8 M24 60 h8 M24 76 h8 M24 86 h8" stroke={TEAL} strokeWidth={2} />
    </G>
  ),
  月薪: () => (
    <G>
      <Backdrop color="#EEF3EA" />
      <Rect x={20} y={18} width={62} height={64} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={20} y={18} width={62} height={16} rx={6} fill="#B23A48" />
      <Rect x={20} y={28} width={62} height={6} fill="#B23A48" />
      <Label x={51} y={66} text="25" size={22} color={INK} />
      <Rect x={74} y={58} width={70} height={42} rx={5} fill="#C7DDF0" stroke={INK} strokeWidth={2} />
      <Circle cx={94} cy={79} r={10} fill="none" stroke={INK} strokeWidth={1.2} opacity={0.6} />
      <Label x={124} y={84} text="Rp" size={12} color={NAVY} />
    </G>
  ),
  双休: () => (
    <G>
      <Backdrop color="#EEF1F7" />
      {['一', '二', '三', '四', '五', '六', '日'].map((d, i) => (
        <G key={d}>
          <Rect x={12 + i * 20} y={38} width={16} height={44} rx={4} fill={i >= 5 ? '#D6E6DC' : '#fff'} stroke={i >= 5 ? TEAL : INK} strokeWidth={i >= 5 ? 2.4 : 1.6} />
          <Label x={20 + i * 20} y={54} text={d} size={9} color={i >= 5 ? TEAL : COLORS.muted} hanzi />
          {i < 5 && <Path d={`M${15 + i * 20} 70 h10`} stroke={NAVY} strokeWidth={3} strokeLinecap="round" />}
        </G>
      ))}
      <Sparkle x={122} y={96} r={6} color={TEAL} />
      <Path d="M112 30 q20 -20 36 0" stroke={TEAL} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </G>
  ),
  复试: () => (
    <G>
      <Backdrop color="#EAF0FA" />
      <Rect x={14} y={78} width={132} height={14} fill="#C9B79C" stroke={INK} strokeWidth={2} />
      {[
        { x: 40, color: '#2E3A55' },
        { x: 80, color: TEAL },
      ].map((p) => (
        <G key={p.x} transform={`translate(${p.x} 34)`}>
          <Path d="M-18 44 q0 -22 18 -22 q18 0 18 22 Z" fill={p.color} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
          <Circle cx={0} cy={6} r={10} fill={SKIN} stroke={INK} strokeWidth={1.8} />
          <Path d="M-10 4 q1 -12 10 -12 q9 0 10 12 q-4 -6 -10 -6 q-6 0 -10 6 Z" fill={INK} />
        </G>
      ))}
      <Circle cx={128} cy={34} r={16} fill="#fff" stroke={NAVY} strokeWidth={2.4} />
      <Label x={128} y={40} text="2" size={16} color={NAVY} />
      <Paper x={104} y={58} w={26} h={18} />
    </G>
  ),
  入职: () => (
    <G>
      <Backdrop color="#E8EDF7" />
      <Rect x={44} y={14} width={72} height={98} rx={3} fill="#D7E1F0" stroke={INK} strokeWidth={2} />
      <Rect x={54} y={24} width={52} height={88} fill="#FFF6DD" stroke={INK} strokeWidth={1.6} />
      <Path d="M54 24 l22 8 v80 l-22 0 Z" fill="#8FA6CC" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Circle cx={70} cy={70} r={2.2} fill={INK} />
      <Path d="M20 104 h32 M108 104 h32" stroke={COLORS.lineEdge} strokeWidth={3} strokeLinecap="round" />
      <Sparkle x={128} y={34} r={6} />
      <Rect x={70} y={4} width={20} height={8} rx={2} fill={NAVY} />
    </G>
  ),
  工牌: () => (
    <G>
      <Backdrop color="#E8EDF7" />
      <Path d="M58 0 L74 40 M102 0 L86 40" stroke={NAVY} strokeWidth={5} strokeLinecap="round" />
      <Rect x={52} y={38} width={56} height={74} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={52} y={38} width={56} height={14} rx={6} fill={NAVY} />
      <Rect x={52} y={46} width={56} height={6} fill={NAVY} />
      <Rect x={68} y={58} width={24} height={26} rx={3} fill="#E3EAF5" stroke={INK} strokeWidth={1.4} />
      <Circle cx={80} cy={68} r={6} fill={SKIN} stroke={INK} strokeWidth={1.2} />
      <Path d="M70 84 q10 -12 20 0" fill="#7E9C8E" stroke={INK} strokeWidth={1.2} />
      <Label x={80} y={98} text="DEWI" size={9} color={INK} />
      <Path d="M64 104 h32" stroke={COLORS.lineEdge} strokeWidth={2} strokeLinecap="round" />
    </G>
  ),
};

