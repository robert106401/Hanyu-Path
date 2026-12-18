import { Pressable, StyleSheet, View } from 'react-native';
import { scrollTabToTop } from './tabScroll';
import Svg, { Circle, Path } from 'react-native-svg';
import { useUiPalette } from '../appearance/store';
import { et } from '../exam/strings';
import { TALK_LABEL } from '../screens/TalkScreen';
import type { Locale } from '../content/types';
import { t } from '../i18n';
import { markTabSeen, useTabNews } from '../state/tabNews';
import { UI, FROSTED, SPACE } from '../theme';
import { Text } from './Text';

/** Tab lists the home screen's sections reachable from the bottom bar. */
export const Tab = { Learn: 'learn', Talk: 'talk', Words: 'words', Grammar: 'grammar', Videos: 'videos', Mistakes: 'mistakes', Exams: 'exams', Explore: 'explore', Me: 'me' } as const;
export type Tab = (typeof Tab)[keyof typeof Tab];

/** REVIEW_LABEL names the one bottom-bar button that holds both word review and the mistake book. */
export const REVIEW_LABEL: Record<Locale, string> = { en: 'Review', id: 'Ulang' };

/** EXPLORE_LABEL names the tab for partner courses and Express Line programmes. */
export const EXPLORE_LABEL: Record<Locale, string> = { en: 'Explore', id: 'Jelajah' };

/**
 * BarItem is one bottom-bar button, in bar order; Review stands for the words, videos and mistakes tabs together.
 * Explore sits in the middle, the easiest spot for a thumb, because partner courses are where the app earns.
 * Me has no button: the avatar and stats at the head of the home screen open it.
 */
const BarItem = { Learn: Tab.Learn, Review: 'review', Explore: Tab.Explore, Exams: Tab.Exams, Talk: Tab.Talk } as const;
type BarItem = (typeof BarItem)[keyof typeof BarItem];

/** ReviewTab is one of the four pages under the Review button: words, the grammar book, the mistake book and videos. */
export type ReviewTab = typeof Tab.Words | typeof Tab.Grammar | typeof Tab.Videos | typeof Tab.Mistakes;

/** isReviewTab reports whether a tab lives under the Review button (words, grammar, the mistake book or videos). */
export const isReviewTab = (tab: Tab): tab is ReviewTab => tab === Tab.Words || tab === Tab.Grammar || tab === Tab.Videos || tab === Tab.Mistakes;

/** labelOf names a bottom-bar button in the learner's language. */
const labelOf = (locale: Locale, item: BarItem): string => {
  const labels: Record<BarItem, string> = {
    learn: t(locale, 'tabLearn'),
    talk: TALK_LABEL[locale],
    explore: EXPLORE_LABEL[locale],
    review: REVIEW_LABEL[locale],
    exams: et(locale, 'tabExams'),
  };
  return labels[item];
};

/**
 * TabBar is the bottom navigation between learning, review (words, grammar, mistakes, videos), Explore (partner courses
 * and Express Line), mock exams and spoken practice with the AI. A number on Review counts what is due today; a dot on
 * Explore or Exams means something was added since the learner last opened it. The learner's own page, Me, opens from
 * the head of the home screen instead.
 */
export function TabBar(props: {
  tab: Tab;
  locale: Locale;
  mistakes: number;
  due: number;
  onChange: (tab: Tab) => void;
}) {
  const news = useTabNews();
  // Me has no button, so nothing in the bar is lit while it is open.
  const itemOf = (tab: Tab): BarItem | null => (isReviewTab(tab) ? BarItem.Review : tab === Tab.Me ? null : tab);
  const tabOf = (item: BarItem): Tab => (item === BarItem.Review ? (props.due > 0 || props.mistakes === 0 ? Tab.Words : Tab.Mistakes) : item);
  const markOf = (item: BarItem): Mark => {
    if (item === BarItem.Review) return props.due + props.mistakes;
    if (item === BarItem.Explore || item === BarItem.Exams) return news[item] ? 'dot' : 0;
    return 0;
  };
  // A tap on the tab already open brings its page back to the top, as on iPhone (Hui 12-18).
  const press = (item: BarItem, on: boolean) => {
    if (on) scrollTabToTop();
    if (item === BarItem.Explore || item === BarItem.Exams) markTabSeen(item);
    props.onChange(on && item === BarItem.Review ? props.tab : tabOf(item));
  };
  return (
    <View style={styles.bar}>
      {Object.values(BarItem).map((item) => {
        const on = item === itemOf(props.tab);
        const name = labelOf(props.locale, item);
        return (
          <Pressable
            key={item}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            accessibilityLabel={name}
            // Native readers announce the value; on the web the badge describes the button (it has its own label).
            accessibilityValue={{ text: markText(props.locale, markOf(item)) }}
            aria-describedby={markOf(item) ? `tab-mark-${item}` : undefined}
            onPress={() => press(item, on)}
            style={({ pressed }) => [styles.item, pressed && styles.pressed]}
          >
            {on && <View style={styles.lineOn} />}
            <View style={styles.iconWrap}>
              <TabIcon item={item} on={on} />
              <TabMark id={`tab-mark-${item}`} mark={markOf(item)} text={markText(props.locale, markOf(item))} />
            </View>
            <Text numberOfLines={1} style={[styles.label, on && styles.labelOn]}>{name}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/** Mark is what sits on a button's corner: a count of things to do, a dot for something new, or nothing (0). */
type Mark = number | 'dot';

/** markText reads a corner mark aloud for screen readers, which skip the badge itself (the button has its own label). */
const markText = (locale: Locale, mark: Mark): string => {
  if (mark === 'dot') return locale === 'en' ? 'New' : 'Baru';
  if (mark <= 0) return '';
  return locale === 'en' ? `${mark} to do` : `${mark} perlu dikerjakan`;
};

function TabMark(props: { id: string; mark: Mark; text: string }) {
  if (props.mark === 'dot') return <View nativeID={props.id} aria-label={props.text} style={styles.dot} />;
  if (props.mark <= 0) return null;
  return (
    <View nativeID={props.id} aria-label={props.text} style={styles.badge}>
      <Text style={styles.badgeText}>{props.mark > 99 ? '99+' : props.mark}</Text>
    </View>
  );
}

/**
 * TabIcon draws the bar's icons in the metro-line style of the Mandarin Lines mark: 2-point rounded strokes on a
 * 24 grid, each with a station ring. Selected, the lines take the theme colour and the stations fill in.
 */
function TabIcon(props: { item: BarItem; on: boolean }) {
  const ui = useUiPalette();
  const ink = props.on ? ui.primary : ui.muted;
  const line = { stroke: ink, strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' } as const;
  const station = (cx: number, cy: number, r: number) => (
    <Circle cx={cx} cy={cy} r={r} fill={props.on ? ink : ui.bar} stroke={ink} strokeWidth={2} />
  );
  const icon = (() => {
    switch (props.item) {
      case BarItem.Learn:
        return (
          <>
            <Path d="M6 21v-5.5a3.5 3.5 0 0 1 3.5-3.5h5a3.5 3.5 0 0 0 3.5-3.5V3" {...line} />
            {station(6, 17.5, 2.3)}
            {station(18, 7, 2.3)}
          </>
        );
      case BarItem.Review:
        return (
          <>
            <Path d="M19.6 13.2A7.7 7.7 0 1 1 17.9 6.8" {...line} />
            <Path d="M18.6 3v4.4h-4.4" {...line} />
            {station(12, 12, 2)}
          </>
        );
      case BarItem.Explore:
        return (
          <>
            <Circle cx={12} cy={12} r={8.6} {...line} />
            <Path d="M15.6 8.4l-2.1 5.1-5.1 2.1 2.1-5.1z" {...line} strokeWidth={1.6} fill={props.on ? ink : 'none'} />
            <Circle cx={12} cy={12} r={1.2} fill={props.on ? ui.bar : ink} />
          </>
        );
      case BarItem.Exams:
        return (
          <>
            <Path d="M7 21V4" {...line} />
            <Path d="M7 4.5h10.2l-2.4 3.7 2.4 3.7H7" {...line} fill={props.on ? ink : 'none'} />
            {station(7, 19.2, 2.1)}
          </>
        );
      case BarItem.Talk:
        return (
          <>
            <Path
              d="M6.6 4.5h10.8a2.1 2.1 0 0 1 2.1 2.1v7.8a2.1 2.1 0 0 1-2.1 2.1H11.2L7.2 20v-3.5h-.6a2.1 2.1 0 0 1-2.1-2.1V6.6a2.1 2.1 0 0 1 2.1-2.1z"
              {...line}
            />
            {[8.8, 12, 15.2].map((cx) => (
              <Circle key={cx} cx={cx} cy={10.5} r={props.on ? 1.3 : 1.1} fill={ink} />
            ))}
          </>
        );
    }
  })();
  return (
    <Svg width={25} height={25} viewBox="0 0 24 24">
      {icon}
    </Svg>
  );
}

const styles = StyleSheet.create({
  bar: {
    ...FROSTED,
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: UI.line,
    backgroundColor: UI.bar,
    paddingTop: 6,
    paddingBottom: SPACE.sm,
  },
  item: { flex: 1, alignItems: 'center', gap: SPACE.xxs, minHeight: 52 },
  pressed: { opacity: 0.7, transform: [{ scale: 0.94 }] },
  // The selected tab lights a short stretch of line along the bar's top edge, like a lit segment on a metro map.
  lineOn: { position: 'absolute', top: -7, width: 28, height: 3, borderRadius: 2, backgroundColor: UI.primary },
  iconWrap: { width: 56, height: 30, alignItems: 'center', justifyContent: 'center' },
  label: { fontSize: 11, fontWeight: '600', color: UI.muted },
  labelOn: { color: UI.primaryInk, fontWeight: '700' },
  badge: {
    position: 'absolute',
    top: -5,
    left: 37,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    paddingHorizontal: SPACE.xs,
    backgroundColor: UI.primary,
    borderWidth: 2,
    borderColor: UI.bar,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '800', lineHeight: 13 },
  dot: {
    position: 'absolute',
    top: 0,
    left: 36,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: UI.primary,
    borderWidth: 2,
    borderColor: UI.bar,
  },
});
