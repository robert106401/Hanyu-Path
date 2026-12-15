import { Pressable, StyleSheet, View } from 'react-native';
import type { Locale } from '../content/types';
import { gt } from '../grammar/strings';
import { t } from '../i18n';
import { UI } from '../theme';
import { Text } from './Text';
import { Tab, type ReviewTab } from './TabBar';

/** VIDEOS_LABEL names the videos page on the switch. */
const VIDEOS_LABEL: Record<Locale, string> = { en: 'Videos', id: 'Video' };

/** MISTAKES_LABEL is the mistake book's short name on the switch, so four pages fit in one row. */
const MISTAKES_LABEL: Record<Locale, string> = { en: 'Mistakes', id: 'Kesalahan' };


/**
 * ReviewSwitch sits at the top of the Review button's page and flips between word review, the grammar book,
 * the mistake book and videos, with counts where something is waiting, so the four share one place in the bottom bar.
 */
export function ReviewSwitch(props: { tab: ReviewTab; locale: Locale; due: number; mistakes: number; onChange: (tab: ReviewTab) => void }) {
  const items: { tab: ReviewTab; label: string; count: number }[] = [
    { tab: Tab.Words, label: t(props.locale, 'tabWords'), count: props.due },
    { tab: Tab.Grammar, label: gt(props.locale, 'tabGrammar'), count: 0 },
    { tab: Tab.Mistakes, label: MISTAKES_LABEL[props.locale], count: props.mistakes },
    { tab: Tab.Videos, label: VIDEOS_LABEL[props.locale], count: 0 },
  ];
  return (
    <View style={styles.wrap}>
      <View style={styles.switch}>
        {items.map((item) => {
          const on = item.tab === props.tab;
          return (
            <Pressable
              key={item.tab}
              accessibilityRole="tab"
              accessibilityState={{ selected: on }}
              accessibilityLabel={item.label}
              onPress={() => props.onChange(item.tab)}
              style={[styles.item, on && styles.itemOn]}
            >
              <Text style={[styles.label, on && styles.labelOn]}>{item.label}</Text>
              {item.count > 0 && (
                <View style={[styles.count, on && styles.countOn]}>
                  <Text style={[styles.countText, on && styles.countTextOn]}>{item.count > 99 ? '99+' : item.count}</Text>
                </View>
              )}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: 16, paddingTop: 12, width: '100%', maxWidth: 640, alignSelf: 'center' },
  switch: { flexDirection: 'row', backgroundColor: UI.locked, borderRadius: 12, padding: 3 },
  item: { flexGrow: 1, flexBasis: 'auto', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, borderRadius: 10, paddingVertical: 8, paddingHorizontal: 2 },
  itemOn: { backgroundColor: UI.surface },
  label: { fontSize: 13.5, fontWeight: '800', color: UI.muted },
  labelOn: { color: UI.ink },
  count: { minWidth: 20, borderRadius: 10, paddingHorizontal: 6, paddingVertical: 1, backgroundColor: UI.lineEdge },
  countOn: { backgroundColor: UI.primary },
  countText: { fontSize: 11.5, fontWeight: '900', color: '#fff', textAlign: 'center' },
  countTextOn: { color: '#fff' },
});
