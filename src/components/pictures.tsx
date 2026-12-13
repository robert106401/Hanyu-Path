import Svg from 'react-native-svg';
import type { ReactNode } from 'react';
import type { WordId } from '../content/words';
import { HSK1_CORE_SCENES } from './scenes/hsk1-core';
import { HSK1_U10_SCENES } from './scenes/hsk1-u10';
import { HSK1_U12_SCENES } from './scenes/hsk1-u12';

/**
 * SCENES holds one illustration per word, drawn in a 160×120 box. Each unit
 * keeps its drawings in its own file under scenes/; the Record type makes the
 * compiler demand a picture for every word in the vocabulary.
 */
const SCENES: Record<WordId, () => ReactNode> = {
  ...HSK1_CORE_SCENES,
  ...HSK1_U10_SCENES,
  ...HSK1_U12_SCENES,
};

/** WordPicture shows the illustration for a word, so every new word is learned with an image. */
export function WordPicture(props: { word: WordId; width?: number }) {
  const width = props.width ?? 200;
  return (
    <Svg width={width} height={(width * 120) / 160} viewBox="0 0 160 120">
      {SCENES[props.word]()}
    </Svg>
  );
}
