import { useCallback, useState, type ComponentRef } from 'react';
import { StyleSheet, type Text as RNText, type TextStyle } from 'react-native';
import { easeOut, span } from './motion';
import { Text } from './Text';

/** COUNT_MS is how long a score takes to count up to its value. */
const COUNT_MS = 900;

/**
 * CountUp shows a score counting from 0 up to its value once, easing out so it slows as it
 * arrives, after delay ms. It starts when the text first appears on screen (from its ref, so
 * no effect is needed) and keeps its width steady with tabular figures.
 */
export function CountUp(props: { to: number; delay?: number; style?: TextStyle | readonly TextStyle[] }) {
  const [shown, setShown] = useState(0);
  const delay = props.delay ?? 0;
  const to = props.to;
  const start = useCallback(
    (node: ComponentRef<typeof RNText> | null) => {
      if (!node) return;
      const t0 = performance.now() + delay;
      let frame = 0;
      const tick = () => {
        const p = span(performance.now() - t0, 0, COUNT_MS);
        setShown(Math.round(to * easeOut(p)));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(frame);
    },
    [to, delay],
  );
  return (
    <Text ref={start} style={[styles.figures, props.style]}>
      {shown}
    </Text>
  );
}

const styles = StyleSheet.create({ figures: { fontVariant: ['tabular-nums'] } });
