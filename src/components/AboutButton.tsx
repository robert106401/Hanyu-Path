import { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import type { Locale } from '../content/types';
import { SPACE, UI } from '../theme';
import { Sheet } from './Sheet';
import { Text } from './Text';

const ABOUT_LABEL: Record<Locale, string> = { en: 'More about this page', id: 'Selengkapnya tentang halaman ini' };

/**
 * AboutButton is the ⓘ at the end of a page header's one-line description. A header says what the
 * page is in one line; anything longer, such as what a test is or where its rules come from, opens
 * from here in a sheet, so the page itself starts with its content (docs/design-system.md, page headers).
 */
export function AboutButton(props: { locale: Locale; title: string; text: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={ABOUT_LABEL[props.locale]}
        onPress={() => setOpen(true)}
        hitSlop={12}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Svg width={18} height={18} viewBox="0 0 24 24">
          <Circle cx={12} cy={12} r={9} stroke={UI.muted} strokeWidth={1.8} fill="none" />
          <Path d="M12 11v6M12 7.5v.01" stroke={UI.muted} strokeWidth={2.2} strokeLinecap="round" fill="none" />
        </Svg>
      </Pressable>
      {open && (
        <Sheet locale={props.locale} title={props.title} onClose={() => setOpen(false)}>
          <Text style={styles.text}>{props.text}</Text>
        </Sheet>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  button: { width: 24, height: 24, alignItems: 'center', justifyContent: 'center', marginLeft: SPACE.xs },
  pressed: { opacity: 0.55 },
  text: { fontSize: 15, lineHeight: 22, color: UI.ink },
});
