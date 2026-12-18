import { StyleSheet, View } from 'react-native';
import { RADIUS, SPACE, UI } from '../theme';
import { SCENE_INK } from './SceneWordTag';
import { Text } from './Text';

/**
 * TagTone is what a small label means, and so its colour (Hui 12-18, F4): Emphasis for a value
 * worth noticing (Official partner, Teacher from China, 官方样题, Free · 5 questions), Neutral for a
 * plain fact or state (Unofficial, Coming soon, User Trial), Scene for words outside HSK.
 */
export const TagTone = { Emphasis: 'emphasis', Neutral: 'neutral', Scene: 'scene' } as const;
export type TagTone = (typeof TagTone)[keyof typeof TagTone];

const TONES: Record<TagTone, { bg: string; ink: string }> = {
  emphasis: { bg: UI.primarySoft, ink: UI.primaryInk },
  neutral: { bg: UI.line, ink: UI.muted },
  scene: { bg: SCENE_INK.bg, ink: SCENE_INK.ink },
};

/** Tag is the app's one small label: a pill of one shape and size, coloured by what it means. */
export function Tag(props: { label: string; tone: TagTone }) {
  const tone = TONES[props.tone];
  return (
    <View style={[styles.tag, { backgroundColor: tone.bg }]}>
      <Text style={[styles.text, { color: tone.ink }]} numberOfLines={1}>
        {props.label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: { alignSelf: 'flex-start', borderRadius: RADIUS.pill, paddingHorizontal: SPACE.sm, paddingVertical: SPACE.xxs },
  text: { fontSize: 13, fontWeight: '700' },
});
