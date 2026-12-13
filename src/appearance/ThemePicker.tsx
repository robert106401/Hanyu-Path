import { Pressable, StyleSheet, View } from 'react-native';
import { Section } from '../components/Section';
import { Text } from '../components/Text';
import type { Locale } from '../content/types';
import { UI } from '../theme';
import { setHomeLayout, setTheme, THEMES_SUPPORTED, useHomeLayout, useThemeId } from './store';
import { APPEARANCE_STRINGS, HomeLayout, ThemeId, THEMES } from './themes';

/** ThemePicker lets the learner choose the app's look; it hides itself where themes are not supported yet. */
export function ThemePicker(props: { locale: Locale }) {
  const active = useThemeId();
  const layout = useHomeLayout();
  if (!THEMES_SUPPORTED) return null;
  return (
    <Section title={APPEARANCE_STRINGS.title[props.locale]}>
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
      <Text style={styles.label}>{APPEARANCE_STRINGS.homeLayout[props.locale]}</Text>
      <View style={styles.segments}>
        {Object.values(HomeLayout).map((option) => {
          const on = option === layout;
          return (
            <Pressable
              key={option}
              accessibilityRole="radio"
              accessibilityState={{ selected: on }}
              onPress={() => setHomeLayout(option)}
              style={[styles.segment, on && styles.itemOn]}
            >
              <Text style={[styles.segmentText, on && styles.nameOn]}>{APPEARANCE_STRINGS[option][props.locale]}</Text>
            </Pressable>
          );
        })}
      </View>
    </Section>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  item: {
    flexBasis: '30%',
    flexGrow: 1,
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: UI.line,
  },
  itemOn: { borderColor: UI.primary, backgroundColor: UI.primarySoft },
  thumb: { width: 44, height: 60, borderRadius: 10, padding: 5, gap: 4, overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(0,0,0,.08)' },
  thumbBar: { height: 12, borderRadius: 4 },
  thumbCard: { flex: 1, borderRadius: 4 },
  thumbDot: { position: 'absolute', right: 6, bottom: 6, width: 12, height: 12, borderRadius: 6, zIndex: 1 },
  label: { fontSize: 14, fontWeight: '800', color: UI.muted, marginTop: 4 },
  segments: { flexDirection: 'row', gap: 8 },
  segment: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: 14, borderWidth: 2, borderColor: UI.line },
  segmentText: { fontSize: 14, fontWeight: '800', color: UI.muted },
  name: { fontSize: 12, fontWeight: '800', color: UI.muted },
  nameOn: { color: UI.primary },
});
