import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';
import { at } from '../account/strings';
import { useUiPalette } from '../appearance/store';
import { et } from '../exam/strings';
import type { Locale } from '../content/types';
import { t, type StringKey } from '../i18n';
import { COLORS, UI, FROSTED } from '../theme';
import { Text } from './Text';

/** Tab lists the home screen's sections reachable from the bottom bar. */
export const Tab = { Learn: 'learn', Words: 'words', Mistakes: 'mistakes', Exams: 'exams', Me: 'me' } as const;
export type Tab = (typeof Tab)[keyof typeof Tab];

const label = (locale: Locale, tab: Tab): string => {
  if (tab === Tab.Me) return at(locale, 'tabMe');
  if (tab === Tab.Exams) return et(locale, 'tabExams');
  const keys: Record<Exclude<Tab, 'me' | 'exams'>, StringKey> = { learn: 'tabLearn', words: 'tabWords', mistakes: 'mistakeBook' };
  return t(locale, keys[tab]);
};

/**
 * TabBar is the bottom navigation between learning, words, the mistake book, mock exams and the learner's account;
 * badges show pending reviews. The Me tab only appears when accounts are switched on.
 */
export function TabBar(props: {
  tab: Tab;
  locale: Locale;
  mistakes: number;
  due: number;
  showMe: boolean;
  onChange: (tab: Tab) => void;
}) {
  const counts: Record<Tab, number> = { learn: 0, words: props.due, mistakes: props.mistakes, exams: 0, me: 0 };
  const tabs = Object.values(Tab).filter((tab) => tab !== Tab.Me || props.showMe);
  return (
    <View style={styles.bar}>
      {tabs.map((tab) => {
        const on = tab === props.tab;
        return (
          <Pressable
            key={tab}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            accessibilityLabel={label(props.locale, tab)}
            onPress={() => props.onChange(tab)}
            style={({ pressed }) => [styles.item, pressed && styles.pressed]}
          >
            <View style={[styles.iconWrap, on && styles.iconOn]}>
              <TabIcon tab={tab} on={on} />
              {counts[tab] > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{counts[tab] > 99 ? '99+' : counts[tab]}</Text>
                </View>
              )}
            </View>
            <Text numberOfLines={1} style={[styles.label, on && styles.labelOn]}>{label(props.locale, tab)}</Text>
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
