import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';
import { at } from '../account/strings';
import { useUiPalette } from '../appearance/store';
import { et } from '../exam/strings';
import { TALK_LABEL } from '../screens/TalkScreen';
import type { Locale } from '../content/types';
import { t, type StringKey } from '../i18n';
import { COLORS, UI, FROSTED } from '../theme';
import { Text } from './Text';

/** Tab lists the home screen's sections reachable from the bottom bar. */
export const Tab = { Learn: 'learn', Talk: 'talk', Words: 'words', Videos: 'videos', Mistakes: 'mistakes', Exams: 'exams', Explore: 'explore', Me: 'me' } as const;
export type Tab = (typeof Tab)[keyof typeof Tab];

/** REVIEW_LABEL names the one bottom-bar button that holds both word review and the mistake book. */
const REVIEW_LABEL: Record<Locale, string> = { en: 'Review', id: 'Ulang' };

/** EXPLORE_LABEL names the tab for partner courses and Express Line programmes. */
export const EXPLORE_LABEL: Record<Locale, string> = { en: 'Explore', id: 'Jelajah' };

/** BarItem is one bottom-bar button; Review stands for the words and mistakes tabs together. */
const BarItem = { Learn: Tab.Learn, Talk: Tab.Talk, Review: 'review', Exams: Tab.Exams, Explore: Tab.Explore, Me: Tab.Me } as const;
type BarItem = (typeof BarItem)[keyof typeof BarItem];

/** ReviewTab is one of the three pages under the Review button: words, videos and the mistake book. */
export type ReviewTab = typeof Tab.Words | typeof Tab.Videos | typeof Tab.Mistakes;

/** isReviewTab reports whether a tab lives under the Review button (words, videos or the mistake book). */
export const isReviewTab = (tab: Tab): tab is ReviewTab => tab === Tab.Words || tab === Tab.Videos || tab === Tab.Mistakes;

const label = (locale: Locale, tab: Tab): string => {
  if (tab === Tab.Me) return at(locale, 'tabMe');
  if (tab === Tab.Exams) return et(locale, 'tabExams');
  if (tab === Tab.Explore) return EXPLORE_LABEL[locale];
  if (tab === Tab.Talk) return TALK_LABEL[locale];
  if (tab === Tab.Videos) return REVIEW_LABEL[locale];
  const keys: Record<Exclude<Tab, 'me' | 'exams' | 'explore' | 'videos' | 'talk'>, StringKey> = { learn: 'tabLearn', words: 'tabWords', mistakes: 'mistakeBook' };
  return t(locale, keys[tab]);
};

/**
 * TabBar is the bottom navigation between learning, spoken practice with the AI, review (words and the mistake book), mock exams, Explore
 * (partner courses and Express Line) and the learner's account; badges show pending reviews. The Me tab only appears when accounts are switched on.
 */
export function TabBar(props: {
  tab: Tab;
  locale: Locale;
  mistakes: number;
  due: number;
  showMe: boolean;
  onChange: (tab: Tab) => void;
}) {
  // Word review, videos and the mistake book share one Review button, so the bar holds six buttons.
  const counts: Record<BarItem, number> = { learn: 0, talk: 0, review: props.due + props.mistakes, exams: 0, explore: 0, me: 0 };
  const items = Object.values(BarItem).filter((item) => item !== BarItem.Me || props.showMe);
  const itemOf = (tab: Tab): BarItem => (isReviewTab(tab) ? BarItem.Review : tab);
  const tabOf = (item: BarItem): Tab => (item === BarItem.Review ? (props.due > 0 || props.mistakes === 0 ? Tab.Words : Tab.Mistakes) : item);
  return (
    <View style={styles.bar}>
      {items.map((item) => {
        const on = item === itemOf(props.tab);
        const name = item === BarItem.Review ? REVIEW_LABEL[props.locale] : label(props.locale, item);
        return (
          <Pressable
            key={item}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            accessibilityLabel={name}
            onPress={() => props.onChange(on && item === BarItem.Review ? props.tab : tabOf(item))}
            style={({ pressed }) => [styles.item, pressed && styles.pressed]}
          >
            <View style={[styles.iconWrap, on && styles.iconOn]}>
              <TabIcon tab={item === BarItem.Review ? Tab.Words : item} on={on} />
              {counts[item] > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{counts[item] > 99 ? '99+' : counts[item]}</Text>
                </View>
              )}
            </View>
            <Text numberOfLines={1} style={[styles.label, on && styles.labelOn]}>{name}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function TabIcon(props: { tab: Tab; on: boolean }) {
  const ui = useUiPalette();
  const main = props.on ? ui.primary : ui.lockedEdge;
  const accent = props.on ? COLORS.gold : ui.locked;
  switch (props.tab) {
    case Tab.Learn:
      return (
        <Svg width={30} height={30} viewBox="0 0 30 30">
          <Path d="M4 14L15 5l11 9v11a2 2 0 0 1-2 2h-6v-7h-6v7H6a2 2 0 0 1-2-2z" fill={main} />
          <Path d="M12 27v-7h6v7" fill={accent} />
        </Svg>
      );
    case Tab.Talk:
      return (
        <Svg width={30} height={30} viewBox="0 0 30 30">
          <Path d="M5 5h20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H13l-6 5v-5H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" fill={main} />
          <Path d="M10 11v4M14 9v8M18 11v4M22 12v2" stroke={accent} strokeWidth={2.2} strokeLinecap="round" />
        </Svg>
      );
    case Tab.Words:
      return (
        <Svg width={30} height={30} viewBox="0 0 30 30">
          <Path d="M3 6q6-2 12 1v19q-6-3-12-1z" fill={main} />
          <Path d="M27 6q-6-2-12 1v19q6-3 12-1z" fill={accent} />
          <Path d="M7 11h4M7 15h4M19 11h4M19 15h4" stroke="#fff" strokeWidth={1.8} strokeLinecap="round" />
        </Svg>
      );
    case Tab.Mistakes:
      return (
        <Svg width={30} height={30} viewBox="0 0 30 30">
          <Rect x={6} y={3} width={19} height={24} rx={3} fill={main} />
          <Rect x={10} y={8} width={11} height={13} rx={1.5} fill="#fff" />
          <Path
            d="M12.5 14.5l2.2 2.2 4-4.6"
            stroke={props.on ? COLORS.jade : COLORS.lockedEdge}
            strokeWidth={2.2}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Path d="M6 6v18" stroke={accent} strokeWidth={3} />
        </Svg>
      );
    case Tab.Exams:
      return (
        <Svg width={30} height={30} viewBox="0 0 30 30">
          <Path d="M7 3h12l5 5v17a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill={main} />
          <Path d="M19 3v5h5z" fill={accent} />
          <Path d="M9 13h7M9 17h5M9 21h8" stroke="#fff" strokeWidth={2} strokeLinecap="round" />
          <Path d="M17.5 16.5l2 2 3.5-4" stroke={accent} strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case Tab.Explore:
      return (
        <Svg width={30} height={30} viewBox="0 0 30 30">
          <Path d="M15 3a12 12 0 1 1 0 24a12 12 0 1 1 0-24z" fill={main} />
          <Path d="M20.5 9.5l-3.2 7.8l-7.8 3.2l3.2-7.8z" fill={accent} />
          <Path d="M15 13.6a1.4 1.4 0 1 1 0 2.8a1.4 1.4 0 1 1 0-2.8z" fill="#fff" />
        </Svg>
      );
    case Tab.Me:
      return (
        <Svg width={30} height={30} viewBox="0 0 30 30">
          <Path d="M4 27a11 9 0 0 1 22 0z" fill={main} />
          <Path d="M15 4a6.5 6.5 0 1 1 0 13a6.5 6.5 0 1 1 0-13z" fill={accent} />
        </Svg>
      );
  }
}

const styles = StyleSheet.create({
  bar: {
    ...FROSTED,
    flexDirection: 'row',
    borderTopWidth: 2,
    borderTopColor: UI.line,
    backgroundColor: UI.bar,
    paddingTop: 6,
    paddingBottom: 8,
  },
  item: { flex: 1, alignItems: 'center', gap: 2, minHeight: 52 },
  pressed: { opacity: 0.7, transform: [{ scale: 0.94 }] },
  iconWrap: { width: 52, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  iconOn: { backgroundColor: UI.primarySoft, borderWidth: 2, borderColor: UI.primaryLine },
  label: { fontSize: 11, fontWeight: '800', color: UI.muted },
  labelOn: { color: UI.primary },
  badge: {
    position: 'absolute',
    top: -4,
    right: 2,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    paddingHorizontal: 5,
    backgroundColor: UI.primary,
    borderWidth: 2,
    borderColor: UI.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '900', lineHeight: 14 },
});
