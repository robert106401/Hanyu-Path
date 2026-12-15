import Svg, { Rect, Text as SvgText } from 'react-native-svg';
import { useState, type ReactNode } from 'react';
import { Image } from 'react-native';
import { WORD_IMAGES } from '../art/wordImages';
import { PictureStyle, usePictureStyle } from '../appearance/pictureStyle';
import { getWord, type WordId } from '../content/words';
import { COLORS, FONT } from '../theme';
import { HSK1_CORE_SCENES } from './scenes/hsk1-core';
import { TRACK_SCENES } from './scenes/tracks';
import { LIFE_SCENES } from './scenes/life';
import { LIFE_EAT_SCENES } from './scenes/life-eat';
import { LIFE_GO_SCENES } from './scenes/life-go';
import { LIFE_SHOP_SCENES } from './scenes/life-shop';
import { LIFE_FRIENDS_SCENES } from './scenes/life-friends';
import { LIFE_STAY_SCENES } from './scenes/life-stay';
import { LIFE_CARE_SCENES } from './scenes/life-care';
import { WORK_SCENES } from './scenes/work';
import { WORK_2F_SCENES } from './scenes/work-2f';
import { WORK_3F_SCENES } from './scenes/work-3f';
import { WORK_A_SCENES } from './scenes/work-a';
import { WORK_B_SCENES } from './scenes/work-b';
import { WORK_C_SCENES } from './scenes/work-c';
import { WORK_D_SCENES } from './scenes/work-d';
import { STUDY_SCENES } from './scenes/study';
import { HSK1_U6_SCENES } from './scenes/hsk1-u6';
import { HSK1_U7_SCENES } from './scenes/hsk1-u7';
import { HSK1_U8_SCENES } from './scenes/hsk1-u8';
import { HSK1_U9_SCENES } from './scenes/hsk1-u9';
import { HSK1_U10_SCENES } from './scenes/hsk1-u10';
import { HSK1_U11_SCENES } from './scenes/hsk1-u11';
import { HSK1_U12_SCENES } from './scenes/hsk1-u12';
import { HSK1_U13_SCENES } from './scenes/hsk1-u13';
import { HSK1_U15_SCENES } from './scenes/hsk1-u15';
import { HSK1_U14_SCENES } from './scenes/hsk1-u14';
import { HSK2_U1_SCENES } from './scenes/hsk2-u1';
import { HSK2_U2_SCENES } from './scenes/hsk2-u2';
import { HSK2_U3_SCENES } from './scenes/hsk2-u3';
import { HSK2_U4_SCENES } from './scenes/hsk2-u4';
import { HSK2_U5_SCENES } from './scenes/hsk2-u5';
import { HSK2_U6_SCENES } from './scenes/hsk2-u6';
import { HSK2_U7_SCENES } from './scenes/hsk2-u7';
import { HSK2_U8_SCENES } from './scenes/hsk2-u8';
import { HSK2_U9_SCENES } from './scenes/hsk2-u9';
import { HSK2_U10_SCENES } from './scenes/hsk2-u10';
import { HSK2_U11_SCENES } from './scenes/hsk2-u11';
import { HSK2_U12_SCENES } from './scenes/hsk2-u12';
import { HSK2_U13_SCENES } from './scenes/hsk2-u13';
import { HSK4_U8_SCENES } from './scenes/hsk4-u8';
import { HSK4_U7_SCENES } from './scenes/hsk4-u7';
import { HSK4_U4_SCENES } from './scenes/hsk4-u4';
import { HSK4_U28_SCENES } from './scenes/hsk4-u28';
import { HSK4_U27_SCENES } from './scenes/hsk4-u27';
import { HSK3_U3_SCENES } from './scenes/hsk3-u3';
import { HSK4_U22_SCENES } from './scenes/hsk4-u22';
import { HSK4_U24_SCENES } from './scenes/hsk4-u24';
import { HSK3_U2_SCENES } from './scenes/hsk3-u2';
import { HSK4_U26_SCENES } from './scenes/hsk4-u26';
import { HSK4_U25_SCENES } from './scenes/hsk4-u25';
import { HSK3_U16_SCENES } from './scenes/hsk3-u16';
import { HSK3_U19_SCENES } from './scenes/hsk3-u19';
import { HSK3_U20_SCENES } from './scenes/hsk3-u20';
import { HSK3_U21_SCENES } from './scenes/hsk3-u21';
import { HSK3_U17_SCENES } from './scenes/hsk3-u17';
import { HSK3_U4_SCENES } from './scenes/hsk3-u4';
import { HSK3_U6_SCENES } from './scenes/hsk3-u6';
import { HSK3_U5_SCENES } from './scenes/hsk3-u5';
import { HSK3_U7_SCENES } from './scenes/hsk3-u7';
import { HSK3_U1_SCENES } from './scenes/hsk3-u1';
import { HSK3_U10_SCENES } from './scenes/hsk3-u10';
import { HSK3_U11_SCENES } from './scenes/hsk3-u11';
import { HSK3_U12_SCENES } from './scenes/hsk3-u12';
import { HSK4_U13_SCENES } from './scenes/hsk4-u13';
import { HSK4_U14_SCENES } from './scenes/hsk4-u14';
import { HSK4_U15_SCENES } from './scenes/hsk4-u15';
import { HSK4_U1_SCENES } from './scenes/hsk4-u1';
import { HSK4_U37_SCENES } from './scenes/hsk4-u37';
import { HSK3_U8_SCENES } from './scenes/hsk3-u8';
import { HSK3_U18_SCENES } from './scenes/hsk3-u18';
import { HSK4_U33_SCENES } from './scenes/hsk4-u33';
import { HSK4_U21_SCENES } from './scenes/hsk4-u21';
import { HSK3_U13_SCENES } from './scenes/hsk3-u13';
import { HSK3_U14_SCENES } from './scenes/hsk3-u14';
import { HSK3_U15_SCENES } from './scenes/hsk3-u15';
import { HSK4_U23_SCENES } from './scenes/hsk4-u23';
import { HSK4_U34_SCENES } from './scenes/hsk4-u34';
import { HSK4_U35_SCENES } from './scenes/hsk4-u35';
import { HSK4_U36_SCENES } from './scenes/hsk4-u36';
import { HSK3_U9_SCENES } from './scenes/hsk3-u9';
import { HSK4_U38_SCENES } from './scenes/hsk4-u38';
import { HSK4_U2_SCENES } from './scenes/hsk4-u2';
import { HSK4_U29_SCENES } from './scenes/hsk4-u29';
import { HSK4_U39_SCENES } from './scenes/hsk4-u39';
import { HSK4_U30_SCENES } from './scenes/hsk4-u30';
import { HSK4_U5_SCENES } from './scenes/hsk4-u5';
import { HSK4_U6_SCENES } from './scenes/hsk4-u6';
import { HSK4_U31_SCENES } from './scenes/hsk4-u31';
import { HSK4_U16_SCENES } from './scenes/hsk4-u16';
import { HSK4_U3_SCENES } from './scenes/hsk4-u3';
import { HSK4_U20_SCENES } from './scenes/hsk4-u20';
import { HSK4_U19_SCENES } from './scenes/hsk4-u19';
import { HSK4_U18_SCENES } from './scenes/hsk4-u18';
import { HSK4_U17_SCENES } from './scenes/hsk4-u17';
import { HSK4_U12_SCENES } from './scenes/hsk4-u12';
import { HSK4_U11_SCENES } from './scenes/hsk4-u11';
import { HSK4_U10_SCENES } from './scenes/hsk4-u10';
import { HSK4_U9_SCENES } from './scenes/hsk4-u9';
import { HSK4_U32_SCENES } from './scenes/hsk4-u32';

/**
 * SCENES holds one illustration per word, drawn in a 160×120 box. Each unit
 * keeps its drawings in its own file under scenes/, typed so the compiler
 * demands a picture for every word that unit teaches. Level-1 words that no
 * merged unit teaches yet have no drawing; `npm run check:content` fails if a
 * taught word lacks one.
 */
const SCENES: Partial<Record<WordId, () => ReactNode>> = {
  ...HSK1_CORE_SCENES,
  ...HSK1_U6_SCENES,
  ...HSK1_U7_SCENES,
  ...HSK1_U8_SCENES,
  ...HSK1_U9_SCENES,
  ...HSK1_U10_SCENES,
  ...HSK1_U11_SCENES,
  ...HSK1_U12_SCENES,
  ...HSK1_U13_SCENES,
  ...HSK1_U15_SCENES,
  ...HSK1_U14_SCENES,
  ...HSK2_U1_SCENES,
  ...HSK2_U2_SCENES,
  ...HSK2_U3_SCENES,
  ...HSK2_U4_SCENES,
  ...HSK2_U5_SCENES,
  ...HSK2_U6_SCENES,
  ...HSK2_U7_SCENES,
  ...HSK2_U8_SCENES,
  ...HSK2_U9_SCENES,
  ...HSK2_U10_SCENES,
  ...HSK2_U11_SCENES,
  ...HSK2_U12_SCENES,
  ...HSK2_U13_SCENES,
  ...HSK4_U8_SCENES,
  ...HSK4_U7_SCENES,
  ...HSK4_U4_SCENES,
  ...HSK4_U28_SCENES,
  ...HSK4_U27_SCENES,
  ...HSK3_U3_SCENES,
  ...HSK4_U12_SCENES,
  ...HSK4_U11_SCENES,
  ...HSK4_U10_SCENES,
  ...HSK4_U9_SCENES,
  ...HSK4_U22_SCENES,
  ...HSK4_U24_SCENES,
  ...HSK3_U2_SCENES,
  ...HSK4_U26_SCENES,
  ...HSK4_U25_SCENES,
  ...HSK3_U16_SCENES,
  ...HSK3_U19_SCENES,
  ...HSK3_U20_SCENES,
  ...HSK3_U21_SCENES,
  ...HSK3_U17_SCENES,
  ...HSK3_U4_SCENES,
  ...HSK3_U6_SCENES,
  ...HSK3_U5_SCENES,
  ...HSK3_U7_SCENES,
  ...HSK3_U1_SCENES,
  ...HSK3_U10_SCENES,
  ...HSK3_U11_SCENES,
  ...HSK3_U12_SCENES,
  ...HSK4_U13_SCENES,
  ...HSK4_U14_SCENES,
  ...HSK4_U15_SCENES,
  ...HSK4_U1_SCENES,
  ...HSK4_U37_SCENES,
  ...HSK3_U8_SCENES,
  ...HSK3_U18_SCENES,
  ...HSK4_U33_SCENES,
  ...HSK4_U21_SCENES,
  ...HSK3_U13_SCENES,
  ...HSK3_U14_SCENES,
  ...HSK3_U15_SCENES,
  ...HSK4_U23_SCENES,
  ...HSK4_U34_SCENES,
  ...HSK4_U35_SCENES,
  ...HSK4_U36_SCENES,
  ...HSK3_U9_SCENES,
  ...HSK4_U38_SCENES,
  ...HSK4_U2_SCENES,
  ...HSK4_U29_SCENES,
  ...HSK4_U39_SCENES,
  ...HSK4_U30_SCENES,
  ...HSK4_U5_SCENES,
  ...HSK4_U6_SCENES,
  ...HSK4_U31_SCENES,
  ...HSK4_U16_SCENES,
  ...HSK4_U3_SCENES,
  ...HSK4_U20_SCENES,
  ...HSK4_U19_SCENES,
  ...HSK4_U18_SCENES,
  ...HSK4_U17_SCENES,
  ...HSK4_U32_SCENES,
  ...TRACK_SCENES,
  ...LIFE_SCENES,
  ...LIFE_EAT_SCENES,
  ...LIFE_GO_SCENES,
  ...LIFE_SHOP_SCENES,
  ...LIFE_FRIENDS_SCENES,
  ...LIFE_STAY_SCENES,
  ...LIFE_CARE_SCENES,
  ...WORK_SCENES,
  ...WORK_2F_SCENES,
  ...WORK_3F_SCENES,
  ...WORK_A_SCENES,
  ...WORK_B_SCENES,
  ...WORK_C_SCENES,
  ...WORK_D_SCENES,
  ...STUDY_SCENES,
};

/** hasPicture reports whether a word has its own picture (an image or a drawing) rather than the hanzi stand-in card. */
export const hasPicture = (word: WordId): boolean => word in WORD_IMAGES || word in SCENES;

/**
 * WordPicture shows the picture for a word, so every new word is learned with an image.
 * Learners pick the set in Appearance: the SVG drawings (default) or the painted
 * illustrations from assets/art/words/ (docs/art-guide.md). A word with no illustration
 * yet, or whose file fails to load (the single-file offline build has none), shows its
 * drawing; a word with only an illustration shows it in either set. `style` overrides the learner's choice, for previews of each set.
 */
export function WordPicture(props: { word: WordId; width?: number; style?: PictureStyle }) {
  const width = props.width ?? 200;
  const chosen = usePictureStyle();
  const [failed, setFailed] = useState<WordId>();
  const illustrations = (props.style ?? chosen) === PictureStyle.Illustrations;
  const image = failed !== props.word && (illustrations || !(props.word in SCENES)) ? WORD_IMAGES[props.word] : undefined;
  if (image)
    return (
      <Image
        source={image}
        onError={() => setFailed(props.word)}
        style={{ width, height: (width * 120) / 160, borderRadius: (width * 14) / 160 }}
      />
    );
  return (
    <Svg width={width} height={(width * 120) / 160} viewBox="0 0 160 120">
      {SCENES[props.word]?.() ?? <HanziCard word={props.word} />}
    </Svg>
  );
}

/** hasIllustrations reports whether any word has an illustration yet, so the picture-set choice only shows once there is one. */
export const hasIllustrations = (): boolean => Object.keys(WORD_IMAGES).length > 0;

/** HanziCard stands in for a word whose unit is not merged yet: the hanzi on a soft card. */
function HanziCard(props: { word: WordId }) {
  return (
    <>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <SvgText x={80} y={78} fontSize={48} fontWeight="900" fill={COLORS.ink} textAnchor="middle" fontFamily={FONT.hanzi}>
        {getWord(props.word).hanzi}
      </SvgText>
    </>
  );
}
