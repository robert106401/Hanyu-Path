import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { UI, SPACE, RADIUS } from '../theme';
import { Text } from './Text';
import { useCardShape } from './ui';

/** MenuGroup is one card holding a list of MenuRows, divided by hairlines, as on a settings page. */
export function MenuGroup(props: { children: ReactNode }) {
  return <View style={[styles.group, useCardShape()]}>{props.children}</View>;
}

/**
 * MenuRow is one line of a MenuGroup: an icon, a title, a short line saying what is set or what is
 * inside, and a chevron. It keeps long pages short by moving each topic one tap away. A row with a
 * trailing control (such as the language switch) is set right there, so it has no chevron and no tap of its own.
 */
export function MenuRow(props: { icon?: ReactNode; title: string; detail: string; onPress?: () => void; first?: boolean; trailing?: ReactNode }) {
  if (props.trailing) {
    return (
      <View style={[styles.row, !props.first && styles.divided]}>
        {props.icon && <View style={styles.icon}>{props.icon}</View>}
        <View style={styles.text}>
          <Text style={styles.title}>{props.title}</Text>
          <Text style={styles.detail} numberOfLines={1}>
            {props.detail}
          </Text>
        </View>
        {props.trailing}
      </View>
    );
  }
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={props.title}
      onPress={props.onPress}
      style={({ pressed }) => [styles.row, !props.first && styles.divided, pressed && styles.pressed]}
    >
      {props.icon && <View style={styles.icon}>{props.icon}</View>}
      <View style={styles.text}>
        <Text style={styles.title}>{props.title}</Text>
        <Text style={styles.detail} numberOfLines={1}>
          {props.detail}
        </Text>
      </View>
      <Svg width={20} height={20} viewBox="0 0 24 24">
        <Path d="M9 5l7 7-7 7" stroke={UI.muted} strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  group: { borderRadius: RADIUS.xxl, borderWidth: 2, borderBottomWidth: 4, borderColor: UI.line, backgroundColor: UI.surface, paddingHorizontal: SPACE.lg },
  row: { flexDirection: 'row', alignItems: 'center', gap: SPACE.md, paddingVertical: 14 },
  divided: { borderTopWidth: 1, borderTopColor: UI.line },
  pressed: { opacity: 0.7 },
  icon: { width: 36, height: 36, borderRadius: 18, backgroundColor: UI.primarySoft, alignItems: 'center', justifyContent: 'center' },
  text: { flex: 1, gap: SPACE.xxs },
  title: { fontSize: 15, fontWeight: '700', color: UI.ink },
  detail: { fontSize: 13, color: UI.muted },
});
