import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import type { WordId } from '../../content/words';
import { FlatBust, FlatHair } from '../characters';

/**
 * REFINED_SCENES replaces the word pictures that the refined stylesheet cannot
 * calm down on its own: emoji faces, cartoon animals and children drawn with
 * big heads. They live apart from scenes/ so content threads adding new units
 * never touch the same files; every other word keeps its playful drawing,
 * flattened by REFINED_ART_CSS.
 */
export const REFINED_SCENES: Partial<Record<WordId, () => ReactNode>> = {
  高兴: () => (
    <G>
      <Tile color={TILE.gold} />
      <Figure x={80} y={108} shirt="#D99A55" hair="#2A2D36" armsUp />
      <Path d="M48 34 l-8 -6 M44 48 h-10 M112 34 l8 -6 M116 48 h10" stroke="#C29A3E" strokeWidth={2.4} strokeLinecap="round" />
    </G>
  ),
  狗: () => (
    <G>
      <Tile color={TILE.sand} />
      <Floor y={98} />
      <Dog x={34} y={98} />
    </G>
  ),
  猫: () => (
    <G>
      <Tile color={TILE.sand} />
      <Floor y={98} />
      <Cat x={48} y={98} />
    </G>
  ),
  孩子: () => (
    <G>
      <Tile color={TILE.jade} />
      <G transform="translate(-2 16) scale(0.96)">
        <FlatBust top="#4C83BF" hair={FlatHair.Short} hairColor="#2A2D36" collar="shirt" child />
      </G>
      <G transform="translate(66 16) scale(0.96)">
        <FlatBust top="#C76A5B" hair={FlatHair.Bob} hairColor="#3A2A22" child />
      </G>
    </G>
  ),
  恐怕: () => (
    <G>
      <Tile color={TILE.rose} />
      <G transform="translate(4 18) scale(1.02)">
        <FlatBust top="#4C83BF" hair={FlatHair.Short} hairColor="#2A2D36" collar="shirt" worried />
      </G>
      <Rect x={104} y={58} width={40} height={28} rx={5} fill="#B9514A" />
      <Rect x={130} y={66} width={14} height={12} rx={3} fill="#953F39" />
      <Circle cx={136} cy={72} r={2} fill="#F5E6E4" />
      <Path d="M118 34 q0 -8 7 -8 q7 0 7 7 q0 5 -6 7 v4 M126 50 v1" stroke="#B9514A" strokeWidth={2.6} fill="none" strokeLinecap="round" />
    </G>
  ),
};

/** TILE holds the pale backgrounds refined scenes sit on, close to the playful tile tints but greyer. */
const TILE = { gold: '#F7EEDB', sand: '#F3EDE4', jade: '#E5F0E9', rose: '#F6E8E5' } as const;
const SKIN = '#E2B596';
const LINE = '#454B59';

function Tile(props: { color: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color} />;
}

/** Floor shades the bottom of a tile so animals and people stand on something. */
function Floor(props: { y: number }) {
  return <Path d={`M0 ${props.y} h160 v${106 - props.y} a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z`} fill="#E6DCCD" />;
}

/** Figure is a standing adult in flat colour with feet at x,y; armsUp raises both arms in joy. */
function Figure(props: { x: number; y: number; shirt: string; hair: string; armsUp?: boolean }) {
  const arm = props.armsUp ? ['M-12 -50 L-24 -76', 'M12 -50 L24 -76'] : ['M-12 -50 L-16 -26', 'M12 -50 L16 -26'];
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M-7 -30 V0 M7 -30 V0" stroke="#3B4357" strokeWidth={8} strokeLinecap="round" />
      {arm.map((d) => (
        <Path key={d} d={d} stroke={props.shirt} strokeWidth={7} strokeLinecap="round" />
      ))}
      {props.armsUp && (
        <G>
          <Circle cx={-25} cy={-78} r={4} fill={SKIN} />
          <Circle cx={25} cy={-78} r={4} fill={SKIN} />
        </G>
      )}
      <Path d="M-14 -26 V-48 Q-14 -58 0 -58 Q14 -58 14 -48 V-26 Z" fill={props.shirt} />
      <Rect x={-4} y={-64} width={8} height={7} fill={SKIN} />
      <Ellipse cx={0} cy={-74} rx={11} ry={12.5} fill={SKIN} />
      <Path d="M-11.5 -74 Q-12 -88 0 -88 Q12 -88 11.5 -74 Q10 -81 4 -82 Q-3 -79 -10 -80 Z" fill={props.hair} />
      <Path d="M-6 -75 q2 -2 4 0 M2 -75 q2 -2 4 0" stroke={LINE} strokeWidth={1.4} fill="none" strokeLinecap="round" />
      <Path d="M-4 -69 Q0 -65 4 -69" stroke={LINE} strokeWidth={1.5} fill="none" strokeLinecap="round" />
    </G>
  );
}

/** Dog is a flat side-on dog standing with its paws at x..x+92 on line y. */
function Dog(props: { x: number; y: number }) {
  const fur = '#C69864';
  const dark = '#8E6A44';
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M10 -40 Q2 -54 6 -62" stroke={fur} strokeWidth={6} strokeLinecap="round" fill="none" />
      <Rect x={14} y={-26} width={8} height={26} rx={3} fill={dark} />
      <Rect x={56} y={-26} width={8} height={26} rx={3} fill={dark} />
      <Rect x={6} y={-50} width={70} height={30} rx={15} fill={fur} />
      <Rect x={24} y={-26} width={8} height={26} rx={3} fill={fur} />
      <Rect x={66} y={-26} width={8} height={26} rx={3} fill={fur} />
      <Path d="M62 -46 L70 -66 Q74 -74 84 -72 L94 -70 Q102 -68 100 -60 L98 -54 Q96 -48 88 -48 Z" fill={fur} />
      <Path d="M74 -68 Q66 -70 66 -58 Q66 -50 72 -52 Z" fill={dark} />
      <Circle cx={86} cy={-63} r={1.8} fill={LINE} />
      <Circle cx={100} cy={-61} r={2.4} fill={LINE} />
    </G>
  );
}

/** Cat is a flat seated cat seen from the side, its base on line y. */
function Cat(props: { x: number; y: number }) {
  const fur = '#D98E4C';
  const dark = '#B06F36';
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M48 -6 Q74 -4 72 -24 Q70 -36 62 -34" stroke={dark} strokeWidth={6} strokeLinecap="round" fill="none" />
      <Path d="M8 0 Q4 -30 18 -48 L42 -48 Q56 -30 52 0 Z" fill={fur} />
      <Ellipse cx={30} cy={-60} rx={17} ry={15} fill={fur} />
      <Path d="M15 -66 L16 -82 L27 -72 Z M45 -66 L44 -82 L33 -72 Z" fill={fur} />
      <Path d="M18 -70 L18.5 -78 L24 -73 Z M42 -70 L41.5 -78 L36 -73 Z" fill={dark} />
      <Circle cx={24} cy={-60} r={1.8} fill={LINE} />
      <Circle cx={36} cy={-60} r={1.8} fill={LINE} />
      <Path d="M28 -55 l2 1.5 l2 -1.5" stroke={LINE} strokeWidth={1.3} fill="none" strokeLinecap="round" />
    </G>
  );
}
