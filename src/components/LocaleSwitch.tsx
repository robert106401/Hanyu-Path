import { Pressable, StyleSheet, View } from 'react-native';
import { LOCALE_LABELS } from '../i18n';
import { Locale } from '../content/types';
import { Text } from './Text';
import { UI, RADIUS, SPACE } from '../theme';

/**
 * LocaleSwitch is the EN / ID toggle on the home top bar and the first screens. It is drawn like a small
 * segmented control (grey track, white chosen side) so the interface language stays visible without being
 * the loudest thing on the page (Hui 12-17).
 */
export function LocaleSwitch(props: { locale: Locale; onLocale: (locale: Locale) => void; narrow?: boolean }) {
  return (
    <View style={styles.track} accessibilityRole="radiogroup">
      {Object.values(Locale).map((l) => {
        const on = l === props.locale;
        return (
          <Pressable
            key={l}
            accessibilityRole="radio"
            accessibilityState={{ selected: on }}
            hitSlop={SPACE.sm}
            onPress={() => props.onLocale(l)}
            style={[styles.item, props.narrow && styles.itemNarrow, on && styles.itemOn]}
          >
            <Text style={[styles.text, on && styles.textOn]}>{LOCALE_LABELS[l]}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: { flexDirection: 'row', gap: SPACE.xxs, padding: SPACE.xxs, borderRadius: RADIUS.md, backgroundColor: UI.line },
  item: { paddingHorizontal: SPACE.sm, paddingVertical: SPACE.xs, minWidth: 32, alignItems: 'center', borderRadius: RADIUS.sm },
  itemNarrow: { paddingHorizontal: SPACE.xs, minWidth: 28 },
  itemOn: { backgroundColor: UI.surface, shadowColor: UI.ink, shadowOpacity: 0.12, shadowRadius: 3, shadowOffset: { width: 0, height: 1 } },
  text: { fontSize: 13, fontWeight: '700', color: UI.muted },
  textOn: { color: UI.ink },
});
