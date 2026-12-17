import { Pressable, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useUiPalette } from '../appearance/store';
import type { Locale } from '../content/types';

/**
 * NavKind is what the top-left button of a full-screen page does. Back (‹) returns to the page the
 * learner came from, such as a Me sub-page or a grammar book page. Quit (✕) leaves a task part way,
 * such as a lesson, an exam or a level test, or closes a full-screen player.
 */
export const NavKind = { Back: 'back', Quit: 'quit' } as const;
export type NavKind = (typeof NavKind)[keyof typeof NavKind];

const NAV_COPY = {
  back: { en: 'Back', id: 'Kembali' },
  quit: { en: 'Close', id: 'Tutup' },
} as const;

/**
 * NavButton is the one top-left button of every full-screen page: the same 44-point target, icon,
 * size and colour everywhere, so the way out is always in the same place (see docs/design-system.md).
 * onDark draws it in white for pages over a dark backdrop, such as the video player.
 */
export function NavButton(props: { kind: NavKind; locale: Locale; onPress: () => void; onDark?: boolean }) {
  const palette = useUiPalette();
  const color = props.onDark ? '#FFFFFF' : palette.muted;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={NAV_COPY[props.kind][props.locale]}
      onPress={props.onPress}
      hitSlop={8}
      style={({ pressed }) => [styles.button, props.onDark && styles.onDark, pressed && styles.pressed]}
    >
      <Svg width={22} height={22} viewBox="0 0 24 24">
        {props.kind === NavKind.Back ? (
          <Path d="M15 5l-7 7 7 7" stroke={color} strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <Path d="M6 6l12 12M18 6L6 18" stroke={color} strokeWidth={2.6} strokeLinecap="round" />
        )}
      </Svg>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  onDark: { backgroundColor: 'rgba(0,0,0,0.45)' },
  pressed: { opacity: 0.55 },
});
