import { useRef, type ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';
import Svg, { Circle, Defs, Path, RadialGradient, Stop } from 'react-native-svg';
import { Text } from '../components/Text';
import { useThemeStyle } from '../appearance/store';
import { COLORS, ThemeStyle, UI } from '../theme';

/**
 * useAnimateOnLayout starts an animation the first time a view is laid out,
 * so celebrations play on arrival without an effect. Spread the returned
 * onLayout onto the view that should trigger it.
 */
export function useAnimateOnLayout(start: (value: SharedValue<number>) => void) {
  const value = useSharedValue(0);
  const started = useRef(false);
  const onLayout = () => {
    if (started.current) return;
    started.current = true;
    start(value);
  };
  return { value, onLayout };
}

const PARTY = [UI.primary, COLORS.gold, COLORS.sky, COLORS.jade, COLORS.flame, COLORS.plum] as const;

/** QUIET_PARTY is the refined look's confetti: a few calm tones instead of the full party set. */
const QUIET_PARTY = [UI.primary, '#C29A3E', '#3F78B3', '#3D8F68'] as const;

/** useRefined reports whether celebrations should play in the refined look's quieter way. */
const useRefined = () => useThemeStyle() === ThemeStyle.Refined;

/** CONFETTI_SECONDS is how long the whole confetti shower lasts. */
const CONFETTI_SECONDS = 4.6;

/** Piece is one confetti scrap: where it starts, how long it falls and how it flutters. */
type Piece = { x: number; delay: number; fall: number; sway: number; spin: number; w: number; h: number; color: string };

/** pieces lays out a deterministic shower, so every render of a screen looks the same. */
const pieces = (count: number, palette: readonly string[]): Piece[] =>
  Array.from({ length: count }, (_, i) => ({
    x: ((i * 61) % 100) / 100,
    delay: ((i * 37) % 23) / 23,
    fall: 2.2 + ((i * 13) % 10) / 7,
    sway: 10 + ((i * 7) % 5) * 6,
    spin: (i % 2 === 0 ? 1 : -1) * (240 + ((i * 29) % 4) * 120),
    w: i % 4 === 0 ? 9 : 8,
    h: i % 4 === 0 ? 9 : 14,
    color: palette[i % palette.length],
  }));

/** Confetti is a one-off shower of fluttering paper scraps across the whole screen, drawn behind the content. */
export function Confetti(props: { count?: number }) {
  // The refined look keeps a light shower in calm tones: a nod to the moment, not a party.
  const refined = useRefined();
  const count = props.count ?? 44;
  const shower = refined ? pieces(Math.round(count / 2), QUIET_PARTY) : pieces(count, PARTY);
  const height = useSharedValue(800);
  const { value, onLayout } = useAnimateOnLayout((v) => {
    v.value = withTiming(1, { duration: CONFETTI_SECONDS * 1000, easing: Easing.linear });
  });
  return (
    <View
      pointerEvents="none"
      style={StyleSheet.absoluteFill}
      onLayout={(e) => {
        height.value = e.nativeEvent.layout.height;
        onLayout();
      }}
    >
      {shower.map((p, i) => (
        <ConfettiPiece key={i} piece={p} clock={value} height={height} />
      ))}
    </View>
  );
}

function ConfettiPiece(props: { piece: Piece; clock: SharedValue<number>; height: SharedValue<number> }) {
  const { piece, clock, height } = props;
  const style = useAnimatedStyle(() => {
    const t = Math.min(Math.max((clock.value * CONFETTI_SECONDS - piece.delay) / piece.fall, 0), 1);
    return {
      opacity: t <= 0 || t >= 1 ? 0 : 1,
      transform: [
        { translateY: -30 + t * (height.value + 60) },
        { translateX: Math.sin(t * Math.PI * 3) * piece.sway },
        { rotate: `${t * piece.spin}deg` },
        { scaleY: Math.cos(t * Math.PI * 6) },
      ],
    };
  });
  const box: ViewStyle = {
    left: `${piece.x * 100}%`,
    width: piece.w,
    height: piece.h,
    borderRadius: piece.w === piece.h ? piece.w / 2 : 2,
    backgroundColor: piece.color,
  };
  return <Animated.View style={[styles.piece, box, style]} />;
}

/** BurstProps places one firework and sets its colour, timing and size. */
type BurstProps = {
  x: ViewStyle['left'];
  y: ViewStyle['top'];
  color: string;
  delay?: number;
  radius?: number;
  sparks?: number;
  repeat?: boolean;
};

/**
 * Burst is one firework: sparks fly out from a point and fade. With repeat it
 * keeps going off, which the HSK level celebration uses for a fireworks show.
 * The refined look has no fireworks.
 */
export function Burst(props: BurstProps) {
  return useRefined() ? null : <Firework {...props} />;
}

function Firework(props: BurstProps) {
  const radius = props.radius ?? 70;
  const sparks = props.sparks ?? 12;
  const { value, onLayout } = useAnimateOnLayout((v) => {
    const shot = withTiming(1, { duration: 1100, easing: Easing.out(Easing.cubic) });
    v.value = withDelay(props.delay ?? 0, props.repeat ? withRepeat(withDelay(500, shot), -1, false) : shot);
  });
  return (
    <View pointerEvents="none" onLayout={onLayout} style={[styles.burst, { left: props.x, top: props.y }]}>
      {Array.from({ length: sparks }, (_, i) => (
        <Spark key={i} angle={(i / sparks) * Math.PI * 2} radius={radius} color={i % 3 === 0 ? COLORS.gold : props.color} clock={value} />
      ))}
    </View>
  );
}

function Spark(props: { angle: number; radius: number; color: string; clock: SharedValue<number> }) {
  const { angle, radius, clock } = props;
  const style = useAnimatedStyle(() => {
    const t = clock.value;
    return {
      opacity: t === 0 ? 0 : interpolate(t, [0, 0.15, 1], [0, 1, 0]),
      transform: [
        { translateX: Math.cos(angle) * radius * t },
        { translateY: Math.sin(angle) * radius * t + t * t * 18 },
        { rotate: `${(angle * 180) / Math.PI + 90}deg` },
        { scale: interpolate(t, [0, 0.3, 1], [0.4, 1, 0.5]) },
      ],
    };
  });
  return <Animated.View style={[styles.spark, { backgroundColor: props.color }, style]} />;
}

/**
 * Rays is a slowly turning sunburst drawn behind a trophy, medal or badge; the
 * refined look shows a still, soft halo instead.
 */
export function Rays(props: { size: number; color: string; opacity?: number }) {
  return useRefined() ? <Halo {...props} /> : <Sunburst {...props} />;
}

/** Halo is a soft round glow of the colour, fading to nothing at its edge. */
function Halo(props: { size: number; color: string; opacity?: number }) {
  const gradient = `halo${props.color.replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <View
      pointerEvents="none"
      style={[styles.rays, { width: props.size, height: props.size, marginLeft: -props.size / 2, marginTop: -props.size / 2 }]}
    >
      <Svg width={props.size} height={props.size} viewBox="0 0 100 100" opacity={(props.opacity ?? 0.55) * 0.6}>
        <Defs>
          <RadialGradient id={gradient} cx="50" cy="50" r="50" gradientUnits="userSpaceOnUse">
            <Stop offset="0" stopColor={props.color} stopOpacity={0.9} />
            <Stop offset="1" stopColor={props.color} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Circle cx={50} cy={50} r={50} fill={`url(#${gradient})`} />
      </Svg>
    </View>
  );
}

function Sunburst(props: { size: number; color: string; opacity?: number }) {
  const { value, onLayout } = useAnimateOnLayout((v) => {
    v.value = withRepeat(withTiming(1, { duration: 24000, easing: Easing.linear }), -1, false);
  });
  const turn = useAnimatedStyle(() => ({ transform: [{ rotate: `${value.value * 360}deg` }] }));
  const rays = 14;
  const gradient = `rays${props.color.replace(/[^a-zA-Z0-9]/g, '')}`;
  const wedge = (i: number) => {
    const a = (i / rays) * Math.PI * 2;
    const b = a + Math.PI / rays;
    return `M50 50 L${50 + Math.cos(a) * 50} ${50 + Math.sin(a) * 50} L${50 + Math.cos(b) * 50} ${50 + Math.sin(b) * 50} Z`;
  };
  return (
    <Animated.View
      pointerEvents="none"
      onLayout={onLayout}
      style={[styles.rays, { width: props.size, height: props.size, marginLeft: -props.size / 2, marginTop: -props.size / 2 }, turn]}
    >
      <Svg width={props.size} height={props.size} viewBox="0 0 100 100" opacity={props.opacity ?? 0.55}>
        <Defs>
          <RadialGradient id={gradient} cx="50" cy="50" r="50" gradientUnits="userSpaceOnUse">
            <Stop offset="0.15" stopColor={props.color} stopOpacity={1} />
            <Stop offset="1" stopColor={props.color} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        {Array.from({ length: rays }, (_, i) => (
          <Path key={i} d={wedge(i)} fill={`url(#${gradient})`} />
        ))}
      </Svg>
    </Animated.View>
  );
}

/** Pulse gently breathes its child in and out, for the streak flame and level ring. */
export function Pulse(props: { children: ReactNode; scale?: number }) {
  const { value, onLayout } = useAnimateOnLayout((v) => {
    v.value = withRepeat(withTiming(1, { duration: 900, easing: Easing.inOut(Easing.sin) }), -1, true);
  });
  const style = useAnimatedStyle(() => ({ transform: [{ scale: 1 + value.value * ((props.scale ?? 1.08) - 1) }] }));
  return (
    <Animated.View onLayout={onLayout} style={style}>
      {props.children}
    </Animated.View>
  );
}

/** ODOMETER_STRIP is one column's cells: a blank (for a digit that does not exist yet), then 0–9 twice so it can roll forward past 9. */
const ODOMETER_STRIP = ['', ...'01234567890123456789'];

/**
 * Odometer rolls a number up from one value to another like a mechanical counter,
 * digit by digit. prefix is drawn before the digits (for "+15").
 */
export function Odometer(props: { from: number; to: number; size: number; color: string; delay?: number; prefix?: string }) {
  const toText = String(props.to);
  const fromText = String(props.from).padStart(toText.length, ' ');
  const line = Math.round(props.size * 1.25);
  return (
    <View style={styles.odometer}>
      {props.prefix && <Text style={[styles.digit, { fontSize: props.size, lineHeight: line, color: props.color }]}>{props.prefix}</Text>}
      {[...toText].map((d, i) => {
        const start = fromText[i] === ' ' ? 0 : 1 + Number(fromText[i]);
        const end = 1 + Number(d) < start ? 11 + Number(d) : 1 + Number(d);
        return (
          <OdometerColumn key={i} start={start} end={end} line={line} {...props} delay={(props.delay ?? 0) + i * 90} />
        );
      })}
    </View>
  );
}

function OdometerColumn(props: { start: number; end: number; line: number; size: number; color: string; delay: number }) {
  const { start, end, line } = props;
  const { value, onLayout } = useAnimateOnLayout((v) => {
    v.value = withDelay(props.delay, withTiming(1, { duration: 700 + (end - start) * 40, easing: Easing.out(Easing.back(1.4)) }));
  });
  const roll = useAnimatedStyle(() => ({ transform: [{ translateY: -(start + (end - start) * value.value) * line }] }));
  return (
    <View onLayout={onLayout} style={{ height: line, overflow: 'hidden', width: props.size * 0.64 }}>
      <Animated.View style={roll}>
        {ODOMETER_STRIP.map((c, i) => (
          <Text key={i} style={[styles.digit, { fontSize: props.size, lineHeight: line, height: line, color: props.color }]}>
            {c}
          </Text>
        ))}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  piece: { position: 'absolute', top: 0 },
  burst: { position: 'absolute', width: 0, height: 0 },
  spark: { position: 'absolute', width: 5, height: 14, borderRadius: 3, marginLeft: -2.5, marginTop: -7 },
  rays: { position: 'absolute', left: '50%', top: '50%' },
  odometer: { flexDirection: 'row', alignItems: 'center' },
  digit: { fontWeight: '900', textAlign: 'center', fontVariant: ['tabular-nums'] },
});
