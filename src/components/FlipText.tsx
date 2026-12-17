import { StyleSheet, View, type StyleProp, type TextStyle } from 'react-native';
import Animated, { useAnimatedStyle, withDelay, withTiming } from 'react-native-reanimated';
import { useAnimateOnLayout } from '../celebration/effects';
import { FLIP } from './motion';
import { Text } from './Text';

/** FlipAnchor is the edge the outgoing value stays pinned to while it leaves, matching how the label is aligned. */
export const FlipAnchor = { Left: 'left', Right: 'right' } as const;
export type FlipAnchor = (typeof FlipAnchor)[keyof typeof FlipAnchor];

/** FlipDirection says which way a value turns over: up for a count that grew, down for one that shrank. */
export const FlipDirection = { Up: 'up', Down: 'down' } as const;
export type FlipDirection = (typeof FlipDirection)[keyof typeof FlipDirection];

/**
 * FlipText turns a label over once, from the value it had to the value it has now: the old one lifts
 * away and fades as the new one rises into place (the other way round when a count goes down). It is
 * how a number that just changed, such as the streak or the mistake count, tells the learner so.
 * When from and to match it is plain text, so screens can always use it and only a real change moves.
 */
export function FlipText(props: {
  from: string;
  to: string;
  style: StyleProp<TextStyle>;
  direction?: FlipDirection;
  anchor?: FlipAnchor;
  delay?: number;
}) {
  const { value, onLayout } = useAnimateOnLayout((v) => {
    v.value = withDelay(props.delay ?? 0, withTiming(1, FLIP));
  });
  // The values travel a little over half a line, enough to read as a turn without leaving the label's row.
  const drift = (StyleSheet.flatten(props.style)?.fontSize ?? 16) * 0.6 * (props.direction === FlipDirection.Down ? -1 : 1);
  const leaving = useAnimatedStyle(() => ({ opacity: 1 - value.value, transform: [{ translateY: -drift * value.value }] }));
  const arriving = useAnimatedStyle(() => ({ opacity: value.value, transform: [{ translateY: drift * (1 - value.value) }] }));
  if (props.from === props.to) return <Text style={props.style}>{props.to}</Text>;
  return (
    <View onLayout={onLayout}>
      <Animated.View style={arriving}>
        <Text style={props.style}>{props.to}</Text>
      </Animated.View>
      <Animated.View
        pointerEvents="none"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={[styles.leaving, props.anchor === FlipAnchor.Right ? styles.right : styles.left, leaving]}
      >
        <Text style={props.style} numberOfLines={1}>
          {props.from}
        </Text>
      </Animated.View>
    </View>
  );
}

/** flipDirection picks the way a count turns over. */
export const flipDirection = (from: number, to: number): FlipDirection => (to < from ? FlipDirection.Down : FlipDirection.Up);

const styles = StyleSheet.create({
  leaving: { position: 'absolute', top: 0 },
  left: { left: 0 },
  right: { right: 0 },
});
