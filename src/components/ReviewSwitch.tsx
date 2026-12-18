import { StyleSheet, View } from 'react-native';
import type { Locale } from '../content/types';
import { gt } from '../grammar/strings';
import { t } from '../i18n';
import { UI, SPACE, RADIUS } from '../theme';
import { SegmentedTabs } from './SegmentedTabs';
import { Text } from './Text';
import { REVIEW_LABEL, Tab, type ReviewTab } from './TabBar';
import { ScreenHeader } from './ui';
import { TabIntro } from './TabIntro';

/** VIDEOS_LABEL names the videos page on the switch. */
const VIDEOS_LABEL: Record<Locale, string> = { en: 'Videos', id: 'Video' };

/** REVIEW_HINT says in one line what the Review page holds, under its title. */
const REVIEW_HINT: Record<Locale, string> = {
  en: 'Go over words, grammar and mistakes.',
  id: 'Ulangi kata, tata bahasa, dan kesalahan.',
};

/** MISTAKES_LABEL is the mistake book's short name on the switch, so four pages fit in one row. */
const MISTAKES_LABEL: Record<Locale, string> = { en: 'Mistakes', id: 'Kesalahan' };


/**
 * ReviewSwitch heads the Review button's page: its title, one line on what it holds, then on the shared SegmentedTabs, flips between word review, the grammar book,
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
      <ScreenHeader title={REVIEW_LABEL[props.locale]} subtitle={REVIEW_HINT[props.locale]} flush />
      <TabIntro tab={props.tab} locale={props.locale} flush />
      <SegmentedTabs
        segments={items.map((item) => ({
          id: item.tab,
          name: item.label,
          trail: item.count > 0 && (
            <View style={[styles.count, item.tab === props.tab && styles.countOn]}>
              <Text style={styles.countText}>{item.count > 99 ? '99+' : item.count}</Text>
            </View>
          ),
        }))}
        selected={props.tab}
        onSelect={props.onChange}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: SPACE.lg, paddingTop: SPACE.md, width: '100%', maxWidth: 640, alignSelf: 'center' },
  count: { minWidth: 20, borderRadius: RADIUS.md, paddingHorizontal: 6, paddingVertical: 1, backgroundColor: UI.lineEdge },
  countOn: { backgroundColor: UI.primary },
  countText: { fontSize: 11, fontWeight: '900', color: '#fff', textAlign: 'center' },
});
