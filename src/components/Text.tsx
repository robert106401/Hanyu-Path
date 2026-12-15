import type { ComponentRef, Ref } from 'react';
import { Text as RNText, StyleSheet, type TextProps, type TextStyle } from 'react-native';
import { useThemeStyle } from '../appearance/store';
import { ThemeStyle, UI, UI_FONT } from '../theme';

/**
 * refinedWeight tones down the playful look's black and extra-bold type for the
 * Standard look, so every screen gets calmer type without restyling each label.
 */
const refinedWeight = (weight: TextStyle['fontWeight']): TextStyle['fontWeight'] => {
  if (weight === '900' || weight === 900 || weight === 'black') return '700';
  if (weight === '800' || weight === 800) return '600';
  return weight;
};

/**
 * Text is the app's text primitive: React Native Text with the theme's font and ink
 * colour. In the refined style it also drops capitals and wide tracking from labels.
 */
export function Text(props: TextProps & { ref?: Ref<ComponentRef<typeof RNText>> }) {
  const style = useThemeStyle();
  if (style !== ThemeStyle.Refined) return <RNText {...props} style={[styles.base, props.style]} />;
  const flat: TextStyle = StyleSheet.flatten(props.style) ?? {};
  const refined: TextStyle = {
    fontWeight: refinedWeight(flat.fontWeight),
    textTransform: flat.textTransform === 'uppercase' ? 'none' : flat.textTransform,
    letterSpacing: flat.textTransform === 'uppercase' ? 0 : flat.letterSpacing,
  };
  return <RNText {...props} style={[styles.base, flat, refined]} />;
}

const styles = StyleSheet.create({ base: { fontFamily: UI_FONT, color: UI.ink } });
