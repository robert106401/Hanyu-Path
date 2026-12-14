import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { Section } from '../components/Section';
import { Text } from '../components/Text';
import type { Locale } from '../content/types';
import { COLORS, ThemeStyle, UI } from '../theme';
import { setHomeLayout, setTheme, THEMES_SUPPORTED, useHomeLayout, useThemeId, useUiPalette } from './store';
import { APPEARANCE_STRINGS, HomeLayout, ThemeId, THEMES, type Theme } from './themes';

/** STYLE_THEMES are the two main looks, shown large with a preview: everyday Standard and the playful Kids look. */
const STYLE_THEMES: readonly ThemeId[] = [ThemeId.Standard, ThemeId.Classic];
/** COLOUR_THEMES are the extra colour variations, shown as compact swatches below the main looks. */
const COLOUR_THEMES: readonly ThemeId[] = [ThemeId.Glass, ThemeId.Tropis, ThemeId.Batik, ThemeId.Malam];

/**
 * ThemePicker is the Appearance card on the Me tab: the main look as two previewed
 * cards, extra colour themes as swatches, and the home screen layout. It hides
 * itself where themes are not supported yet.
 */
export function ThemePicker(props: { locale: Locale }) {
  const active = useThemeId();
  const layout = useHomeLayout();
  if (!THEMES_SUPPORTED) return null;
  const s = (key: keyof typeof APPEARANCE_STRINGS) => APPEARANCE_STRINGS[key][props.locale];
  return (
    <Section title={s('title')}>
      <Group label={s('style')}>
        <View style={styles.row}>
          {STYLE_THEMES.map((id) => (
            <Option
              key={id}
              selected={id === active}
              label={THEMES[id].name[props.locale]}
              hint={s(id === ThemeId.Standard ? 'standardHint' : 'kidsHint')}
              onPress={() => setTheme(id)}
            >
              <ThemePreview theme={THEMES[id]} />
            </Option>
          ))}
        </View>
      </Group>

      <Group label={s('colours')}>
        <View style={styles.swatches}>
          {COLOUR_THEMES.map((id) => (
            <Swatch key={id} theme={THEMES[id]} selected={id === active} label={THEMES[id].name[props.locale]} onPress={() => setTheme(id)} />
          ))}
        </View>
      </Group>

      <Group label={s('homeLayout')}>
        <View style={styles.row}>
          {Object.values(HomeLayout).map((option) => (
            <Option
              key={option}
              selected={option === layout}
              label={s(option)}
              hint={s(option === HomeLayout.Map ? 'mapHint' : 'listHint')}
              onPress={() => setHomeLayout(option)}
            >
              <LayoutGlyph layout={option} />
            </Option>
          ))}
        </View>
      </Group>
    </Section>
  );
}

/** Group is one labelled block inside the Appearance card. */
function Group(props: { label: string; children: ReactNode }) {
  return (
    <View style={styles.group}>
      <Text style={styles.groupLabel}>{props.label}</Text>
      {props.children}
    </View>
  );
}

/** Option is a selectable card with a picture on top and a name and one-line hint below. */
function Option(props: { selected: boolean; label: string; hint: string; onPress: () => void; children: ReactNode }) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected: props.selected }}
      accessibilityLabel={props.label}
      onPress={props.onPress}
      style={[styles.option, props.selected && styles.optionOn]}
    >
      <View style={styles.picture}>
        {props.children}
        {props.selected && (
          <View style={styles.tickSlot}>
            <Tick />
          </View>
        )}
      </View>
      <View style={styles.optionText}>
        <Text style={[styles.optionLabel, props.selected && { color: UI.primaryEdge }]} numberOfLines={1}>
          {props.label}
        </Text>
        <Text style={styles.optionHint} numberOfLines={2}>
          {props.hint}
        </Text>
      </View>
    </Pressable>
  );
}

/**
 * ThemePreview is a miniature screen painted in a theme's real colours: a header,
 * a card and the main button, whose depth shows the theme's style (flat or chunky).
 */
function ThemePreview(props: { theme: Theme }) {
  const p = props.theme.palette;
  const chunky = props.theme.style !== ThemeStyle.Refined;
  return (
    <View style={[styles.preview, { backgroundColor: props.theme.swatch[0] }]}>
      <View style={styles.previewHead}>
        <View style={[styles.previewDot, { backgroundColor: p.primary }]} />
        <View style={[styles.previewLine, { backgroundColor: p.lineEdge, width: '45%' }]} />
      </View>
      {chunky ? (
        <Svg width="100%" height={32} viewBox="0 0 64 32">
          <Path d="M14 6 C30 6 34 14 30 17 C26 21 34 26 44 26" stroke={COLORS.gold} strokeWidth={2.4} strokeDasharray="0.5 4" strokeLinecap="round" fill="none" />
          <Circle cx={14} cy={7} r={5} fill={COLORS.gold} />
          <Circle cx={30} cy={17} r={5.5} fill={p.primary} />
          <Circle cx={45} cy={26} r={4.5} fill={p.locked} stroke={p.lockedEdge} strokeWidth={1} />
          <Circle cx={50} cy={6} r={2.6} fill={COLORS.ink} />
          <Circle cx={58} cy={6} r={2.6} fill={COLORS.ink} />
          <Circle cx={54} cy={10} r={5.5} fill="#fff" stroke={COLORS.ink} strokeWidth={1} />
          <Circle cx={52} cy={10} r={1.3} fill={COLORS.ink} />
          <Circle cx={56} cy={10} r={1.3} fill={COLORS.ink} />
        </Svg>
      ) : (
        <View style={[styles.previewCard, { backgroundColor: p.surface, borderColor: p.line }]}>
          <View style={[styles.previewLine, { backgroundColor: p.ink, width: '60%', opacity: 0.75 }]} />
          <View style={[styles.previewLine, { backgroundColor: p.muted, width: '85%', opacity: 0.45 }]} />
        </View>
      )}
      <View
        style={[
          styles.previewButton,
          { backgroundColor: p.primary, borderColor: p.primaryEdge, borderBottomWidth: chunky ? 3 : 0, borderRadius: chunky ? 7 : 5 },
        ]}
      />
    </View>
  );
}

/** Swatch is a compact colour theme choice: a two-tone disc and the theme's name. */
function Swatch(props: { theme: Theme; selected: boolean; label: string; onPress: () => void }) {
  const [bg, main, accent] = props.theme.swatch;
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected: props.selected }}
      accessibilityLabel={props.label}
      onPress={props.onPress}
      style={[styles.swatch, props.selected && styles.optionOn]}
    >
      <View style={[styles.disc, { backgroundColor: bg }]}>
        <View style={[styles.discHalf, { backgroundColor: main }]} />
        <View style={[styles.discDot, { backgroundColor: accent }]} />
      </View>
      <Text style={[styles.swatchLabel, props.selected && { color: UI.primaryEdge }]} numberOfLines={1}>
        {props.label}
      </Text>
    </Pressable>
  );
}

/** LayoutGlyph sketches a home layout: a winding trail of stops, or a list of lessons on a rail. */
function LayoutGlyph(props: { layout: HomeLayout }) {
  const ui = useUiPalette();
  if (props.layout === HomeLayout.Map) {
    return (
      <Svg width="100%" height={64} viewBox="0 0 120 64">
        <Path d="M44 10 C80 14 80 28 70 32 C58 38 52 46 70 54" stroke={ui.lineEdge} strokeWidth={3} strokeDasharray="1 6" strokeLinecap="round" fill="none" />
        <Circle cx={44} cy={10} r={7} fill={ui.primary} />
        <Circle cx={72} cy={31} r={8} fill={ui.primary} opacity={0.55} />
        <Circle cx={70} cy={54} r={7} fill={ui.lineEdge} />
      </Svg>
    );
  }
  return (
    <Svg width="100%" height={64} viewBox="0 0 120 64">
      <Path d="M22 12 V52" stroke={ui.lineEdge} strokeWidth={2} />
      {[12, 32, 52].map((y, i) => (
        <Circle key={`dot-${y}`} cx={22} cy={y} r={5} fill={i === 0 ? ui.primary : i === 1 ? ui.surface : ui.lineEdge} stroke={i === 1 ? ui.primary : 'none'} strokeWidth={2} />
      ))}
      {[12, 32, 52].map((y, i) => (
        <Rect key={`row-${y}`} x={34} y={y - 6} width={i === 1 ? 70 : 62} height={12} rx={4} fill={i === 1 ? ui.primarySoft : ui.surface} stroke={i === 1 ? ui.primary : ui.line} strokeWidth={1.5} />
      ))}
    </Svg>
  );
}

/** Tick marks the chosen option. */
function Tick() {
  return (
    <View style={styles.tick}>
      <Svg width={10} height={10} viewBox="0 0 24 24">
        <Path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth={3.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  group: { gap: 8 },
  groupLabel: { fontSize: 13, fontWeight: '800', color: UI.muted },
  row: { flexDirection: 'row', gap: 10 },
  option: {
    flex: 1,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: UI.line,
    backgroundColor: UI.surface,
    overflow: 'hidden',
  },
  optionOn: { borderColor: UI.primary, borderWidth: 2 },
  picture: { height: 88, backgroundColor: UI.bg, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 1, borderBottomColor: UI.line },
  optionText: { paddingHorizontal: 10, paddingVertical: 8, gap: 2 },
  tickSlot: { position: 'absolute', top: 8, right: 8 },
  optionLabel: { fontSize: 15, fontWeight: '800' },
  optionHint: { fontSize: 12, lineHeight: 16, color: UI.muted },
  preview: {
    width: 76,
    height: 70,
    borderRadius: 9,
    padding: 6,
    gap: 5,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,.08)',
  },
  previewHead: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  previewDot: { width: 7, height: 7, borderRadius: 4 },
  previewLine: { height: 4, borderRadius: 2 },
  previewCard: { flex: 1, borderRadius: 5, borderWidth: 1, padding: 5, gap: 4 },
  previewButton: { height: 11 },
  swatches: { flexDirection: 'row', gap: 8 },
  swatch: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: UI.line,
    backgroundColor: UI.surface,
  },
  disc: { width: 30, height: 30, borderRadius: 15, overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(0,0,0,.1)' },
  discHalf: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 12 },
  discDot: { position: 'absolute', right: 5, top: 5, width: 8, height: 8, borderRadius: 4 },
  swatchLabel: { fontSize: 12, fontWeight: '700', color: UI.muted },
  tick: { width: 18, height: 18, borderRadius: 9, backgroundColor: UI.primary, alignItems: 'center', justifyContent: 'center' },
});
