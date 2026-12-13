import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '../components/Text';
import type { Locale } from '../content/types';
import { UI } from '../theme';
import { setTheme, THEMES_SUPPORTED, useThemeId } from './store';
import { APPEARANCE_STRINGS, ThemeId, THEMES } from './themes';

/** ThemePicker lets the learner choose the app's look; it hides itself where themes are not supported yet. */
export function ThemePicker(props: { locale: Locale }) {
  const active = useThemeId();
  if (!THEMES_SUPPORTED) return null;
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{APPEARANCE_STRINGS.title[props.locale]}</Text>
      <View style={styles.row}>
        {Object.values(ThemeId).map((id) => {
          const theme = THEMES[id];
          const [bg, main, accent] = theme.swatch;
          const on = id === active;
          return (
            <Pressable
              key={id}
              accessibilityRole="radio"
              accessibilityState={{ selected: on }}
              accessibilityLabel={theme.name[props.locale]}
              onPress={() => setTheme(id)}
              style={[styles.item, on && styles.itemOn]}
            >
              <View style={[styles.thumb, { backgroundColor: bg }]}>
                <View style={[styles.thumbBar, { backgroundColor: main }]} />
                <View style={[styles.thumbDot, { backgroundColor: accent }]} />
                <View style={[styles.thumbCard, { backgroundColor: theme.dark ? '#1E2244' : 'rgba(255,255,255,.85)' }]} />
              </View>
              <Text numberOfLines={1} style={[styles.name, on && styles.nameOn]}>{theme.name[props.locale]}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 10 },
  title: { fontSize: 13, fontWeight: '900', letterSpacing: 1, color: UI.muted, textTransform: 'uppercase' },
  row: { flexDirection: 'row', gap: 8 },
  item: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: UI.line,
    backgroundColor: UI.surface,
  },
  itemOn: { borderColor: UI.primary },
  thumb: { width: 44, height: 60, borderRadius: 10, padding: 5, gap: 4, overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(0,0,0,.08)' },
  thumbBar: { height: 12, borderRadius: 4 },
  thumbCard: { flex: 1, borderRadius: 4 },
  thumbDot: { position: 'absolute', right: 6, bottom: 6, width: 12, height: 12, borderRadius: 6, zIndex: 1 },
  name: { fontSize: 12, fontWeight: '800', color: UI.muted },
  nameOn: { color: UI.primary },
});
