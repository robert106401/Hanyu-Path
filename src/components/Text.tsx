import { Text as RNText, StyleSheet, type TextProps } from 'react-native';
import { COLORS, FONT } from '../theme';

/** Text is the app's text primitive: React Native Text with the brand font and ink colour by default. */
export function Text(props: TextProps) {
  return <RNText {...props} style={[styles.base, props.style]} />;
}

const styles = StyleSheet.create({ base: { fontFamily: FONT.ui, color: COLORS.ink } });
