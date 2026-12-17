import { useRef, useState, type ComponentRef, type ReactNode, type RefObject } from 'react';
import { Animated, Easing, StyleSheet, View, type TextStyle } from 'react-native';
import { Text } from './Text';

/** Measurable is anything with measureInWindow: a View, or a Text on the web. */
type Measurable = Pick<ComponentRef<typeof View>, 'measureInWindow'>;

type Rect = { x: number; y: number; w: number; h: number };

/** FLIGHT_MS is how long a picked word takes to fly into its blank. */
const FLIGHT_MS = 280;

/** MEASURE_WAIT_MS is how long to wait for a position before giving up on the flight and just filling the blank. */
const MEASURE_WAIT_MS = 80;

const measure = (target: Measurable | null | undefined) =>
  new Promise<Rect | null>((done) => {
    if (!target?.measureInWindow) return done(null);
    const timer = setTimeout(() => done(null), MEASURE_WAIT_MS);
    target.measureInWindow((x, y, w, h) => {
      clearTimeout(timer);
      done(w > 0 && h > 0 ? { x, y, w, h } : null);
    });
  });

/** Launch is one flight: the label to fly, where from and to, and the state change that fills the blank. */
export type Launch = { key: string; label: string; from: Measurable | null; to: Measurable | null; commit: () => void };

type Flying = { key: string; label: string; from: Rect; to: Rect };

/**
 * Flight is what useFlight returns. Put stageRef on a View with position relative (FLIGHT_STAGE)
 * that holds both the options and the blanks, and render ghost as its last child.
 */
export type Flight = {
  stageRef: RefObject<ComponentRef<typeof View> | null>;
  /** ghost is the word in flight, drawn above the stage; null when nothing flies. */
  ghost: ReactNode;
  launch: (l: Launch) => void;
  /** landing says whether the blank named key is still waiting for its word, so it can stay empty until the word arrives. */
  landing: (key: string) => boolean;
};

/**
 * useFlight lets a picked word glide from its option card into the blank it fills, easing out
 * with no overshoot, so the learner sees where their pick went. Where a position cannot be
 * measured (a nested Text on the phone apps), the blank simply fills in place.
 */
export function useFlight(style: TextStyle): Flight {
  const stage = useRef<ComponentRef<typeof View>>(null);
  const progress = useRef(new Animated.Value(1)).current;
  const [flying, setFlying] = useState<Flying | null>(null);

  const launch = (l: Launch) => {
    void Promise.all([measure(stage.current), measure(l.from), measure(l.to)]).then(([origin, from, to]) => {
      l.commit();
      if (!origin || !from || !to) return;
      const local = (r: Rect) => ({ ...r, x: r.x - origin.x, y: r.y - origin.y });
      setFlying({ key: l.key, label: l.label, from: local(from), to: local(to) });
      progress.setValue(0);
      Animated.timing(progress, { toValue: 1, duration: FLIGHT_MS, easing: Easing.out(Easing.cubic), useNativeDriver: false }).start(() =>
        setFlying((f) => (f?.key === l.key ? null : f)),
      );
    });
  };

  const ghost = flying && (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.ghost,
        {
          left: flying.from.x,
          top: flying.from.y,
          width: flying.from.w,
          height: flying.from.h,
          // The word holds its shape until it is over the blank, then hands over to the blank's own text.
          opacity: progress.interpolate({ inputRange: [0, 0.85, 1], outputRange: [1, 1, 0] }),
          transform: [
            { translateX: progress.interpolate({ inputRange: [0, 1], outputRange: [0, flying.to.x + flying.to.w / 2 - (flying.from.x + flying.from.w / 2)] }) },
            { translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [0, flying.to.y + flying.to.h / 2 - (flying.from.y + flying.from.h / 2)] }) },
          ],
        },
      ]}
    >
      <Text style={style} numberOfLines={1}>
        {flying.label}
      </Text>
    </Animated.View>
  );

  return {
    stageRef: stage,
    ghost,
    launch,
    landing: (key) => flying?.key === key,
  };
}

/** FLIGHT_STAGE is the style of the View that holds stageRef. */
export const FLIGHT_STAGE = { position: 'relative' } as const;

const styles = StyleSheet.create({
  ghost: { position: 'absolute', zIndex: 20, alignItems: 'center', justifyContent: 'center' },
});
