import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK1_U15_WORDS } from '../../content/vocab/hsk1-u15';
import { COLORS, FONT } from '../../theme';
import { FamilyArt, FamilyMember, RinaArt } from '../characters';
import { Cup, Hand, INK, Place, Pointer, School, Sparkle } from '../sceneKit';

const SKIN = '#EBBE98';
const WHITE_HAIR = '#E9E6EF';
const DARK_HAIR = '#2B2730';

type Hair = 'short' | 'long' | 'bun' | 'pigtails' | 'hijab' | 'white' | 'whiteBun';

/**
 * Bust draws a generic person in the same 100×100 style as the story
 * characters, for people who are not in the cast (grandparents, strangers, kids).
 */
function Bust(props: {
  shirt: string;
  hair: Hair;
  hairColor?: string;
  beard?: boolean;
  glasses?: boolean;
  tie?: boolean;
  bow?: boolean;
}) {
  const hairColor = props.hairColor ?? (props.hair === 'white' || props.hair === 'whiteBun' ? WHITE_HAIR : DARK_HAIR);
  return (
    <G>
      {props.hair === 'long' && (
        <Path d="M28 50 Q26 22 50 22 Q74 22 72 50 L76 84 Q66 88 62 76 L38 76 Q34 88 24 84 Z" fill={hairColor} />
      )}
      {props.hair === 'hijab' && (
        <Path d="M22 58 Q20 24 50 22 Q80 24 78 58 Q80 80 66 86 L34 86 Q20 80 22 58 Z" fill={hairColor} />
      )}
      <Path d="M16 100 Q18 74 50 72 Q82 74 84 100 Z" fill={props.shirt} />
      {props.tie && (
        <G>
          <Path d="M40 73 L50 84 L60 73 Z" fill="#fff" />
          <Path d="M47.5 78 L52.5 78 L55 94 L50 100 L45 94 Z" fill={COLORS.red} stroke={INK} strokeWidth={1} />
        </G>
      )}
      {props.bow && (
        <Path
          d="M50 80 L40 74 L40 86 Z M50 80 L60 74 L60 86 Z"
          fill={COLORS.red}
          stroke={INK}
          strokeWidth={1}
          strokeLinejoin="round"
        />
      )}
      <Rect x={44} y={64} width={12} height={10} fill={SKIN} />
      <Ellipse cx={50} cy={50} rx={20} ry={22} fill={SKIN} />
      {(props.hair === 'short' || props.hair === 'long' || props.hair === 'bun' || props.hair === 'pigtails') && (
        <Path d="M29 46 Q28 22 50 22 Q72 22 71 46 Q66 32 50 32 Q36 32 29 46 Z" fill={hairColor} />
      )}
      {props.hair === 'bun' && <Circle cx={50} cy={20} r={8} fill={hairColor} />}
      {props.hair === 'pigtails' && (
        <G>
          <Circle cx={26} cy={48} r={7} fill={hairColor} />
          <Circle cx={74} cy={48} r={7} fill={hairColor} />
        </G>
      )}
      {props.hair === 'hijab' && (
        <Path d="M31 46 Q34 30 50 30 Q66 30 69 46 Q60 38 50 38 Q40 38 31 46 Z" fill={INK} opacity={0.18} />
      )}
      {props.hair === 'white' && (
        <Path d="M31 50 Q28 36 36 32 M69 50 Q72 36 64 32" stroke={hairColor} strokeWidth={6} fill="none" strokeLinecap="round" />
      )}
      {props.hair === 'whiteBun' && (
        <G>
          <Path
            d="M30 46 Q29 24 50 24 Q71 24 70 46 Q64 34 50 34 Q36 34 30 46 Z"
            fill={hairColor}
            stroke="#C9C4D1"
            strokeWidth={1}
          />
          <Circle cx={50} cy={21} r={8} fill={hairColor} stroke="#C9C4D1" strokeWidth={1} />
        </G>
      )}
      <Circle cx={41} cy={50} r={3.2} fill={INK} />
      <Circle cx={59} cy={50} r={3.2} fill={INK} />
      <Circle cx={42} cy={49} r={1} fill="#fff" />
      <Circle cx={60} cy={49} r={1} fill="#fff" />
      <Circle cx={35} cy={58} r={4} fill="#F08A7E" opacity={0.45} />
      <Circle cx={65} cy={58} r={4} fill="#F08A7E" opacity={0.45} />
      {props.beard ? <Path d="M34 58 Q36 78 50 78 Q64 78 66 58 Q60 66 50 66 Q40 66 34 58 Z" fill={hairColor} /> : null}
      <Path d="M44 60 Q50 66 56 60" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      {props.glasses && (
        <G>
          <Circle cx={41} cy={50} r={7} stroke={INK} strokeWidth={2} fill="none" />
          <Circle cx={59} cy={50} r={7} stroke={INK} strokeWidth={2} fill="none" />
          <Path d="M48 50 L52 50" stroke={INK} strokeWidth={2} />
        </G>
      )}
    </G>
  );
}

const KidGirl = () => <Bust shirt={COLORS.red} hair="pigtails" />;
const KidBoy = () => <Bust shirt={COLORS.jade} hair="short" />;

/** Figure draws a sign-style person standing on x,y; woman gives a dress. */
function Figure(props: { x: number; y: number; woman?: boolean; color: string; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Circle cx={0} cy={-52} r={8} fill={props.color} stroke={INK} strokeWidth={1.8} />
      {props.woman ? (
        <Path d="M-6 -41 h12 l9 26 h-30 Z" fill={props.color} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      ) : (
        <Rect x={-10} y={-41} width={20} height={26} rx={5} fill={props.color} stroke={INK} strokeWidth={1.8} />
      )}
      <Path d="M-4 -15 V0 M4 -15 V0" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    </G>
  );
}

/** Heart draws a small heart centred on x,y. */
function Heart(props: { x: number; y: number; scale?: number }) {
  return (
    <Path
      d="M0 -4 c-6 -8 -16 -2 -10 6 l10 9 l10 -9 c6 -8 -4 -14 -10 -6 Z"
      transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}
      fill={COLORS.red}
      stroke={INK}
      strokeWidth={1.4}
    />
  );
}

/** Book draws a closed book about 30×38 with its top-left at x,y. */
function Book(props: { x: number; y: number; color: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={30} height={38} rx={3} fill={props.color} stroke={INK} strokeWidth={2} />
      <Path d="M6 0 V38" stroke={INK} strokeWidth={1.6} />
      <Rect x={11} y={8} width={14} height={6} rx={1} fill="#fff" />
    </G>
  );
}

/** Mark draws a big symbol such as ? in the scene font. */
function Mark(props: { x: number; y: number; label: string; color?: string; size?: number }) {
  return (
    <SvgText
      x={props.x}
      y={props.y}
      fontSize={props.size ?? 34}
      fontWeight="900"
      textAnchor="middle"
      fill={props.color ?? COLORS.goldEdge}
      fontFamily={FONT.ui}
    >
      {props.label}
    </SvgText>
  );
}

/** Ring draws a dashed loop that groups people together. */
function Ring(props: { cx: number; cy: number; rx: number; ry: number; color?: string }) {
  return (
    <Ellipse
      cx={props.cx}
      cy={props.cy}
      rx={props.rx}
      ry={props.ry}
      fill="none"
      stroke={props.color ?? COLORS.sky}
      strokeWidth={2.4}
      strokeDasharray="6 5"
    />
  );
}

/** Backdrop fills the 160×120 scene with a rounded tint. */
function Backdrop(props: { color: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color} />;
}

/** Glow puts a soft circle behind the person a picture is about. */
function Glow(props: { cx: number; cy: number; r: number }) {
  return <Circle cx={props.cx} cy={props.cy} r={props.r} fill={COLORS.gold} opacity={0.45} />;
}

/** Parents draws Rina's dad and mum on either side, leaving the middle for one child. */
function ParentsWith(props: { child: ReactNode }) {
  return (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={0} y={30} size={74}>
        <FamilyArt member={FamilyMember.Dad} />
      </Place>
      <Place x={86} y={30} size={74}>
        <FamilyArt member={FamilyMember.Mum} />
      </Place>
      <Glow cx={80} cy={78} r={30} />
      <Place x={44} y={44} size={74}>
        {props.child}
      </Place>
      <Sparkle x={80} y={22} />
    </G>
  );
}

/** Couple draws a man and a woman with a heart; the glow marks which one the word names. */
function Couple(props: { highlight: 'man' | 'woman' }) {
  return (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Glow cx={props.highlight === 'man' ? 42 : 118} cy={70} r={38} />
      <Place x={4} y={30} size={80}>
        <Bust shirt={COLORS.sky} hair="short" />
      </Place>
      <Place x={76} y={30} size={80}>
        <Bust shirt="#C2477A" hair="long" hairColor="#3A2A22" />
      </Place>
      <Heart x={80} y={22} scale={1.1} />
    </G>
  );
}

/** Cups draws a row of cups, scaled down to look far away when far is set. */
function CupRow(props: { x: number; y: number; count: number; scale: number; gap?: number }) {
  return (
    <G>
      {Array.from({ length: props.count }, (_, i) => (
        <Cup key={i} x={props.x + i * (props.gap ?? 46 * props.scale)} y={props.y} drink="tea" scale={props.scale} />
      ))}
    </G>
  );
}

/** HSK1_U15_SCENES draws every word taught in HSK 1 unit 15. */
export const HSK1_U15_SCENES: Record<keyof typeof HSK1_U15_WORDS, () => ReactNode> = {
  谁: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M30 120 Q32 88 66 86 Q100 88 102 120 Z" fill="#B9B4C2" />
      <Ellipse cx={66} cy={56} rx={24} ry={27} fill="#B9B4C2" />
      <Mark x={66} y={68} label="?" color="#fff" size={36} />
      <Mark x={128} y={58} label="?" size={44} />
    </G>
  ),
  我们: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Ring cx={80} cy={70} rx={68} ry={38} color={COLORS.jade} />
      <Figure x={46} y={96} color={COLORS.sky} />
      <Figure x={80} y={96} color={COLORS.gold} woman />
      <Figure x={114} y={96} color={COLORS.red} woman />
      <Sparkle x={80} y={22} r={7} />
      <Path d="M80 30 v4" stroke={COLORS.goldEdge} strokeWidth={2} />
    </G>
  ),
  你们: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Ring cx={102} cy={68} rx={48} ry={36} />
      <Figure x={84} y={94} color={COLORS.sky} />
      <Figure x={120} y={94} color={COLORS.red} woman />
      <Pointer x={14} y={58} />
    </G>
  ),
  他们: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Ring cx={80} cy={68} rx={66} ry={38} />
      <Figure x={46} y={96} color={COLORS.sky} />
      <Figure x={80} y={96} color={COLORS.jade} />
      <Figure x={114} y={96} color={COLORS.red} woman />
    </G>
  ),
  她们: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Ring cx={80} cy={68} rx={66} ry={38} color={COLORS.red} />
      <Figure x={46} y={96} color={COLORS.red} woman />
      <Figure x={80} y={96} color={COLORS.gold} woman />
      <Figure x={114} y={96} color="#7A4FA3" woman />
    </G>
  ),

  家人: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={-4} y={40} size={64}>
        <FamilyArt member={FamilyMember.Dad} />
      </Place>
      <Place x={100} y={40} size={64}>
        <FamilyArt member={FamilyMember.Mum} />
      </Place>
      <Place x={28} y={48} size={58}>
        <FamilyArt member={FamilyMember.Sister} />
      </Place>
      <Place x={76} y={50} size={56}>
        <FamilyArt member={FamilyMember.Brother} />
      </Place>
      <Place x={50} y={56} size={60}>
        <RinaArt />
      </Place>
      <Heart x={80} y={24} />
    </G>
  ),
  儿子: () => <ParentsWith child={<FamilyArt member={FamilyMember.Brother} />} />,
  女儿: () => <ParentsWith child={<FamilyArt member={FamilyMember.Sister} />} />,
  小学生: () => (
    <G>
      <Circle cx={70} cy={62} r={52} fill={COLORS.goldSoft} />
      <Place x={4} y={-8} size={130}>
        <FamilyArt member={FamilyMember.Brother} />
      </Place>
      <Rect x={112} y={70} width={26} height={34} rx={6} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Path d="M118 70 q7 -10 14 0" stroke={INK} strokeWidth={2} fill="none" />
    </G>
  ),
  小学: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M0 104 h160 v2 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#9BCB8B" />
      <School x={18} y={22} />
      <Place x={104} y={60} size={48}>
        <FamilyArt member={FamilyMember.Brother} />
      </Place>
    </G>
  ),
  中学: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M0 104 h160 v2 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#9BCB8B" />
      <Rect x={30} y={26} width={100} height={78} fill="#FFF3D6" stroke={INK} strokeWidth={2} />
      <Rect x={24} y={18} width={112} height={10} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      {[40, 58, 76].map((y) =>
        [40, 62, 86, 108].map((x) => (
          <Rect key={`${x}-${y}`} x={x} y={y} width={12} height={10} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.4} />
        )),
      )}
      <Rect x={72} y={84} width={16} height={20} fill={COLORS.sky} stroke={INK} strokeWidth={1.8} />
    </G>
  ),
  大学: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M0 104 h160 v2 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#9BCB8B" />
      <Path d="M18 44 L80 14 L142 44 Z" fill="#E9E6EF" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={22} y={44} width={116} height={8} fill="#E9E6EF" stroke={INK} strokeWidth={2} />
      {[32, 56, 80, 104, 128].map((x) => (
        <Rect key={x} x={x - 5} y={52} width={10} height={44} fill="#fff" stroke={INK} strokeWidth={1.8} />
      ))}
      <Rect x={16} y={96} width={128} height={8} fill="#E9E6EF" stroke={INK} strokeWidth={2} />
      <Path d="M62 32 L80 24 L98 32 L80 40 Z" fill={INK} />
      <Path d="M94 34 v8" stroke={COLORS.gold} strokeWidth={2} />
    </G>
  ),
  中学生: () => (
    <G>
      <Circle cx={70} cy={62} r={52} fill={COLORS.skySoft} />
      <Place x={14} y={16} size={104}>
        <Bust shirt="#fff" hair="short" tie />
      </Place>
      <Book x={114} y={66} color={COLORS.jade} />
    </G>
  ),
  大学生: () => (
    <G>
      <Circle cx={70} cy={62} r={52} fill={COLORS.redSoft} />
      <Place x={14} y={16} size={104}>
        <RinaArt />
      </Place>
      <Book x={114} y={66} color={COLORS.red} />
    </G>
  ),
  公司: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Path d="M0 104 h160 v2 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#9BCB8B" />
      <Rect x={40} y={14} width={64} height={90} fill="#C9DDF0" stroke={INK} strokeWidth={2} />
      {[24, 40, 56, 72].map((y) =>
        [48, 66, 84].map((x) => (
          <Rect key={`${x}-${y}`} x={x} y={y} width={12} height={10} fill="#fff" stroke={INK} strokeWidth={1.2} />
        )),
      )}
      <Rect x={64} y={88} width={16} height={16} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      <Rect x={114} y={74} width={36} height={26} rx={4} fill="#8B5A2B" stroke={INK} strokeWidth={2} />
      <Path d="M126 74 v-6 h12 v6" stroke={INK} strokeWidth={2} fill="none" />
    </G>
  ),
  国: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Circle cx={70} cy={64} r={40} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Path
        d="M48 40 q14 6 10 20 q-8 8 -18 2 Z M76 62 q12 -6 22 4 q2 14 -10 22 q-12 -4 -12 -26 Z"
        fill={COLORS.jade}
        stroke={INK}
        strokeWidth={1.4}
      />
      <Path d="M30 64 h80 M70 24 q-22 40 0 80 M70 24 q22 40 0 80" stroke="#fff" strokeWidth={1.4} fill="none" opacity={0.7} />
      <Path d="M122 104 V24" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Path d="M122 26 h28 l-6 9 l6 9 h-28 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
    </G>
  ),
  女士: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.redSoft} />
      <Place x={28} y={10} size={104}>
        <Bust shirt="#3B3F6B" hair="bun" hairColor="#3A2A22" bow />
      </Place>
      <Sparkle x={140} y={28} />
    </G>
  ),
  些: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Cup x={30} y={60} drink="tea" scale={0.7} />
      <Cup x={70} y={52} drink="tea" scale={0.7} />
      <Cup x={104} y={64} drink="tea" scale={0.7} />
      <Path d="M0 104 h160 v2 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#C9A27A" />
    </G>
  ),
  有的: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Ring cx={46} cy={70} rx={40} ry={36} color={COLORS.red} />
      <Ring cx={116} cy={70} rx={40} ry={36} color={COLORS.sky} />
      <Figure x={32} y={98} color={COLORS.red} woman />
      <Figure x={60} y={98} color={COLORS.red} />
      <Figure x={102} y={98} color={COLORS.sky} />
      <Figure x={130} y={98} color={COLORS.sky} woman />
      <Cup x={34} y={16} drink="tea" scale={0.5} />
      <Cup x={108} y={10} drink="water" scale={0.4} />
    </G>
  ),
  有些: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Figure x={22} y={98} color={COLORS.locked} />
      <Figure x={50} y={98} color={COLORS.locked} woman />
      <Figure x={80} y={98} color={COLORS.red} />
      <Figure x={108} y={98} color={COLORS.red} woman />
      <Figure x={136} y={98} color={COLORS.locked} />
      <Ring cx={94} cy={70} rx={30} ry={36} color={COLORS.red} />
    </G>
  ),

  男: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.skySoft} />
      <Figure x={80} y={104} color={COLORS.sky} scale={1.3} />
    </G>
  ),
  女: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.redSoft} />
      <Figure x={80} y={104} color={COLORS.red} woman scale={1.3} />
    </G>
  ),
  孩子: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={4} y={34} size={80}>
        <KidBoy />
      </Place>
      <Place x={76} y={34} size={80}>
        <KidGirl />
      </Place>
      <Sparkle x={80} y={24} />
    </G>
  ),

  小朋友: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={-2} y={50} size={66}>
        <KidBoy />
      </Place>
      <Place x={47} y={44} size={66}>
        <FamilyArt member={FamilyMember.Brother} />
      </Place>
      <Place x={96} y={50} size={66}>
        <KidGirl />
      </Place>
      <Hand x={24} y={40} rotate={-10} color={SKIN} />
      <Hand x={140} y={40} rotate={10} color={SKIN} />
      <Sparkle x={80} y={24} />
    </G>
  ),

  先生: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.skySoft} />
      <Place x={28} y={10} size={104}>
        <Bust shirt="#3B3F6B" hair="short" tie />
      </Place>
      <Sparkle x={140} y={28} />
    </G>
  ),
  男朋友: () => <Couple highlight="man" />,
  女朋友: () => <Couple highlight="woman" />,

  这些: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <CupRow x={44} y={56} count={3} scale={0.8} gap={38} />
      <Pointer x={8} y={66} />
      <Path d="M0 104 h160 v2 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#C9A27A" />
    </G>
  ),
  那些: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={96} y={42} width={58} height={4} fill="#8B5A2B" />
      <CupRow x={100} y={24} count={3} scale={0.4} />
      <Pointer x={20} y={40} />
      <Path d="M48 44 h40" stroke={COLORS.muted} strokeWidth={2.4} strokeDasharray="4 5" strokeLinecap="round" />
      <Place x={4} y={56} size={64}>
        <RinaArt />
      </Place>
    </G>
  ),
  哪: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Cup x={14} y={62} drink="tea" scale={0.8} />
      <Cup x={64} y={62} drink="water" scale={0.8} />
      <Cup x={110} y={62} drink="tea" scale={0.8} />
      <Mark x={80} y={44} label="?" size={40} />
      <Ring cx={78} cy={84} rx={22} ry={30} color={COLORS.red} />
    </G>
  ),
  哪些: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <CupRow x={14} y={70} count={4} scale={0.55} gap={36} />
      <Ring cx={44} cy={86} rx={34} ry={22} color={COLORS.red} />
      <Ring cx={116} cy={86} rx={34} ry={22} color={COLORS.sky} />
      <Mark x={80} y={44} label="?" size={40} />
    </G>
  ),
};
