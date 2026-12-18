import { useId, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View, type ViewStyle } from 'react-native';
import Animated, { type CSSAnimationProperties } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { speakChinese } from '../audio';
import { playbackKey, useBeat, useIsPlaying } from '../playback';
import { sentencePinyin, sentenceText } from '../content/sentence';
import type { Locale, Sentence } from '../content/types';
import { useThemeStyle } from '../appearance/store';
import { COLORS, UI, FONT, ThemeStyle, RADIUS, SPACE } from '../theme';
import { PinyinMode, useReading } from './readingMode';
import { Text } from './Text';
import { SCENE_INK } from './SceneWordTag';
import { getWord, isWordId, type WordId } from '../content/words';
import { neutralTonesOf, type NeutralTone } from '../content/neutralTone';
import { NeutralToneSheet, NeutralToneTip } from './NeutralToneSheet';
import { Intro, markIntroSeen, useIntroOwner, useIntroSeen } from '../state/introsSeen';

/** ButtonTone selects the colour scheme of a Button. */
export const ButtonTone = { Primary: 'primary', Good: 'good', Bad: 'bad', Quiet: 'quiet', Reward: 'reward' } as const;
export type ButtonTone = (typeof ButtonTone)[keyof typeof ButtonTone];

const TONES: Record<ButtonTone, { bg: string; edge: string; ink: string }> = {
  primary: { bg: UI.primary, edge: UI.primaryEdge, ink: '#fff' },
  good: { bg: COLORS.jade, edge: COLORS.jadeEdge, ink: '#fff' },
  bad: { bg: COLORS.bad, edge: COLORS.badEdge, ink: '#fff' },
  quiet: { bg: UI.surface, edge: UI.lineEdge, ink: UI.muted },
  reward: { bg: COLORS.gold, edge: COLORS.goldEdge, ink: '#6B4300' },
};

/**
 * Button is the chunky 3D action button used across the app; it sinks into its edge when pressed.
 * glyph, when set, is shown instead of the label (an arrow where a row is tight), and the label stays what screen readers say.
 */
export function Button(props: { label: string; onPress: () => void; tone?: ButtonTone; disabled?: boolean; glyph?: string }) {
  const disabled = props.disabled ?? false;
  const tone = disabled
    ? { bg: UI.locked, edge: UI.lockedEdge, ink: '#A9A296' }
    : TONES[props.tone ?? ButtonTone.Primary];
  return (
    <Press3D
      label={props.label}
      onPress={props.onPress}
      disabled={disabled}
      bg={tone.bg}
      edge={tone.edge}
      style={styles.buttonSlot}
    >
      <View style={styles.button}>
        <Text style={[styles.buttonText, { color: tone.ink }]}>{props.glyph ?? props.label}</Text>
      </View>
    </Press3D>
  );
}

/**
 * EDGE is how deep a pressable's bottom edge is in each style: the playful look is
 * chunky, the refined one keeps only a hairline lip so cards still read as tappable.
 */
const EDGE: Record<ThemeStyle, { border: number; up: number; down: number; radius: number }> = {
  playful: { border: 2, up: 5, down: 2, radius: 16 },
  kids: { border: 2.5, up: 6, down: 2, radius: 22 },
  refined: { border: 1.5, up: 3, down: 1.5, radius: 12 },
};

/** Press3D wraps any content in a card that sinks into its bottom edge when pressed. */
export function Press3D(props: {
  children: ReactNode;
  onPress: () => void;
  disabled?: boolean;
  bg: string;
  edge: string;
  radius?: number;
  label?: string;
  style?: object;
}) {
  const edge = EDGE[useThemeStyle()];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={props.label}
      disabled={props.disabled}
      onPress={props.onPress}
      style={props.style}
    >
      {({ pressed }) => {
        const down = pressed && !props.disabled;
        return (
          <View
            style={[
              styles.press3d,
              {
                backgroundColor: props.bg,
                borderColor: props.edge,
                borderWidth: edge.border,
                borderRadius: props.radius ?? edge.radius,
                borderBottomWidth: down ? edge.down : edge.up,
                marginTop: down ? edge.up - edge.down : 0,
              },
            ]}
          >
            {props.children}
          </View>
        );
      }}
    </Pressable>
  );
}

/** REFINED_CARD is the refined look's card outline: an even hairline and a moderate corner. */
const REFINED_CARD: ViewStyle = { borderWidth: 1.5, borderBottomWidth: 1.5, borderRadius: RADIUS.lg };

/**
 * useCardShape returns the outline override for static cards (sections, tiles, the word
 * card): none in the playful look, which keeps its thick bottom edge, and a hairline in
 * the refined one. Append it after a card's own style.
 */
export function useCardShape(): ViewStyle | null {
  return useThemeStyle() === ThemeStyle.Refined ? REFINED_CARD : null;
}

/** SPEAKER is the speaker body; WAVE_NEAR and WAVE_FAR are its two sound waves. */
const SPEAKER = 'M3 9v6h4l5 4V5L7 9H3z';
const WAVE_NEAR = 'M16 8.5a5 5 0 0 1 0 7';
const WAVE_FAR = 'M18.5 6a8.5 8.5 0 0 1 0 12';
const SNAIL = 'M3 18h13a4 4 0 0 0 4-4V8.5a1.2 1.2 0 0 1 2.4 0M7.5 18a5 5 0 1 1 8.5-3.6M12.3 14.4a2 2 0 1 1-2.1-2';

/** WAVE_PULSE fades a sound wave in and out; the far wave runs a beat later, so sound seems to travel out. */
const WAVE_PULSE = { '0%': { opacity: 0.15 }, '50%': { opacity: 1 }, '100%': { opacity: 0.15 } };

/** WAVE_BEAT lights a sound wave on one syllable and lets it settle back, once per syllable read. */
const WAVE_BEAT = { from: { opacity: 1 }, to: { opacity: 0.3 } };

/** waveMotion is how one wave moves: a single beat per syllable once the voice reports its pace, else a steady loop. */
const waveMotion = (beat: number, delay: number): CSSAnimationProperties =>
  beat > 0
    ? { animationName: WAVE_BEAT, animationDuration: '420ms', animationDelay: `${delay * 0.35}ms`, animationTimingFunction: 'ease-out', animationFillMode: 'both' }
    : { animationName: WAVE_PULSE, animationDuration: '900ms', animationDelay: `${delay}ms`, animationIterationCount: 'infinite' };

/** HALO_PULSE grows a soft ring out of the button while it plays. */
const HALO_PULSE = { from: { opacity: 0.55, transform: [{ scale: 1 }] }, to: { opacity: 0, transform: [{ scale: 1.45 }] } };

/** SNAIL_CRAWL nudges the snail back and forth while the slow reading plays. */
const SNAIL_CRAWL = { '0%': { transform: [{ translateX: -1.5 }] }, '50%': { transform: [{ translateX: 1.5 }] }, '100%': { transform: [{ translateX: -1.5 }] } };

/** Glyph draws one path of the speaker icon on a full-size layer, so layers can animate on their own. */
function Glyph(props: { size: number; d: string; color: string; fill?: boolean }) {
  return (
    <Svg width={props.size} height={props.size} viewBox="0 0 24 24" style={StyleSheet.absoluteFill}>
      <Path
        d={props.d}
        fill={props.fill ? props.color : 'none'}
        stroke={props.fill ? undefined : props.color}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/**
 * SpeakButton plays Mandarin audio for the given text; the slow variant shows a snail.
 * While its sound plays the button fills in, a ring pulses out of it and the waves move,
 * so the learner sees the tap worked even when the phone is muted.
 */
export function SpeakButton(props: { text: string; size?: number; slow?: boolean }) {
  const size = props.size ?? 44;
  const slow = props.slow ?? false;
  const playing = useIsPlaying(playbackKey(props.text, slow));
  const beat = useBeat(playbackKey(props.text, slow));
  // The refined look draws an outlined button with a blue glyph; playing fills it in like the playful one.
  const refined = useThemeStyle() === ThemeStyle.Refined;
  const filled = playing || !refined;
  const glyph = filled ? '#fff' : COLORS.sky;
  const icon = size * 0.56;
  const radius = size / 3.5;

  return (
    <View>
      {playing && (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.halo,
            { borderRadius: radius + 2, animationName: HALO_PULSE, animationDuration: '1100ms', animationIterationCount: 'infinite' },
          ]}
        />
      )}
      <Press3D
        label={slow ? 'Play slowly' : 'Play audio'}
        onPress={() => speakChinese(props.text, slow)}
        bg={filled ? (playing ? COLORS.skyEdge : COLORS.sky) : UI.surface}
        edge={filled ? COLORS.skyEdge : UI.lineEdge}
        radius={radius}
      >
        <View style={{ width: size, height: size - 4, alignItems: 'center', justifyContent: 'center' }}>
          {slow ? (
            <Animated.View
              style={[
                { width: icon, height: icon },
                playing && { animationName: SNAIL_CRAWL, animationDuration: '1200ms', animationIterationCount: 'infinite' },
              ]}
            >
              <Glyph size={icon} d={SNAIL} color={glyph} />
            </Animated.View>
          ) : (
            <View style={{ width: icon, height: icon }}>
              <Glyph size={icon} d={SPEAKER} color={glyph} fill />
              {/* Keyed by the syllable count, so each syllable restarts the waves' beat: they follow the reading. */}
              <Animated.View key={`near-${beat}`} style={[StyleSheet.absoluteFill, playing && waveMotion(beat, 0)]}>
                <Glyph size={icon} d={WAVE_NEAR} color={glyph} />
              </Animated.View>
              <Animated.View key={`far-${beat}`} style={[StyleSheet.absoluteFill, playing && waveMotion(beat, 250)]}>
                <Glyph size={icon} d={WAVE_FAR} color={glyph} />
              </Animated.View>
            </View>
          )}
        </View>
      </Press3D>
    </View>
  );
}

/**
 * SceneHanzi writes a sentence's hanzi with every scene word (outside the HSK syllabus) under
 * an amber dotted line, so a learner can always tell scene words from HSK words.
 */
export function SceneHanzi(props: { sentence: Sentence }) {
  return props.sentence.tokens.map((t, i) => {
    const w = isWordId(t) ? getWord(t) : null;
    if (!w?.scene) return w?.hanzi ?? t;
    return (
      <Text key={i} style={styles.sceneWord}>
        {w.hanzi}
      </Text>
    );
  });
}

/**
 * RubyLine sets each word's pinyin right above that word, joined within the word as the national
 * orthography rules write it, so pinyin and hanzi stay together however the line wraps.
 * Punctuation rides on the word before it so a line never starts with a comma.
 */
export function RubyLine(props: {
  sentence: Sentence;
  size: number;
  color?: string;
  pinyinColor?: string;
  weight?: '700' | '800';
  /** focus is a word to pick out in bold, such as the word a new-word card teaches; amber stays for scene words. */
  focus?: WordId;
  /** onlyFocusPinyin leaves the other words bare, for levels that hide pinyin. */
  onlyFocusPinyin?: boolean;
  /**
   * inAnswer is set when the line is an answer option: the light reading still shows, but the
   * neutral-tone dot is left off so a tap always picks the answer.
   */
  inAnswer?: boolean;
  locale?: Locale;
}) {
  const reading = useReading();
  const [explained, setExplained] = useState<NeutralTone | null>(null);
  const tipSeen = useIntroSeen(Intro.NeutralTone);
  const lineId = useId();
  const [tipX, setTipX] = useState<number | null>(null);
  const light = neutralTonesOf(props.sentence.tokens);
  const cells: { pinyin: string; hanzi: ReactNode[]; focus: boolean; tone?: NeutralTone }[] = [];
  props.sentence.tokens.forEach((t, i) => {
    const w = isWordId(t) ? getWord(t) : null;
    const focus = t === props.focus;
    const shown = w && (focus || !props.onlyFocusPinyin);
    const pinyin = shown ? (light[i]?.pinyin ?? w.pinyin) : '';
    const hanzi = w?.scene && !focus ? (
      <Text key={i} style={styles.sceneWord}>
        {w.hanzi}
      </Text>
    ) : (
      (w?.hanzi ?? t)
    );
    const last = cells[cells.length - 1];
    if (!w && last) last.hanzi.push(hanzi);
    else cells.push({ pinyin, hanzi: [hanzi], focus, tone: shown && !props.inAnswer && !reading.test ? light[i] : undefined });
  });
  const hanziStyle = [
    styles.hanzi,
    { fontSize: props.size, lineHeight: props.size * 1.3 },
    props.color ? { color: props.color } : null,
    props.weight ? { fontWeight: props.weight } : null,
  ];
  // Pinyin wider than its word pushes the hanzi apart ("我今天 生病 了"), so on sentence-sized
  // lines it is a step smaller than the hanzi's 13 and set tighter (Hui 12-17, docs/design-system.md).
  const pinyinPx = Math.max(11, Math.min(13, Math.round(props.size * 0.55)));
  const pinyinSize = { fontSize: pinyinPx, lineHeight: pinyinPx + 4, letterSpacing: pinyinPx < 13 ? -0.2 : 0 };
  const locale = props.locale ?? reading.locale ?? 'en';
  // A line with a neutral-tone dot gives every word the dot's row, so pinyin and hanzi stay level.
  const dotted = cells.some((c) => c.tone);
  // The first dot a learner ever meets pulses and carries a one-time tip under it; when several
  // lines on a screen have dots, only the first one mounted shows the tip.
  const firstDot = cells.findIndex((c) => c.tone);
  const ownsTip = useIntroOwner(Intro.NeutralTone, lineId, !tipSeen && firstDot >= 0);
  const tipCell = ownsTip && !tipSeen ? firstDot : -1;
  const line = (
    <View style={styles.ruby}>
      {cells.map((c, i) => {
        const pinyin = (
          <Text style={[styles.rubyPinyin, pinyinSize, props.pinyinColor ? { color: props.pinyinColor } : null, c.focus && styles.focus]}>
            {c.pinyin || ' '}
          </Text>
        );
        // The taught word stands out by weight alone: it stays bold while the rest of the line drops to regular.
        const hanzi = <Text style={[hanziStyle, props.focus !== undefined && !c.focus && styles.quiet, c.focus && styles.focus]}>{c.hanzi}</Text>;
        const tone = c.tone;
        if (!tone)
          return (
            <View key={i} style={styles.rubyCell}>
              {pinyin}
              {dotted && <View style={styles.dotRow} />}
              {hanzi}
            </View>
          );
        return (
          <Pressable
            key={i}
            style={styles.rubyCell}
            hitSlop={8}
            onPress={() => {
              markIntroSeen(Intro.NeutralTone);
              setExplained(tone);
            }}
            onLayout={i === tipCell ? (e) => setTipX(e.nativeEvent.layout.x + e.nativeEvent.layout.width / 2) : undefined}
            accessibilityRole="button"
            accessibilityLabel={`${c.pinyin}, ${NEUTRAL_LABEL[locale]}`}
          >
            {pinyin}
            <View style={styles.dotRow}>
              {i === tipCell && <Animated.View style={[styles.dotHalo, DOT_HALO]} />}
              <View style={styles.lightDot} />
            </View>
            {hanzi}
          </Pressable>
        );
      })}
      {explained && <NeutralToneSheet tone={explained} locale={locale} onClose={() => setExplained(null)} />}
    </View>
  );
  if (tipCell < 0) return line;
  return (
    <View>
      {line}
      {tipX !== null && <NeutralToneTip locale={locale} arrowX={tipX} />}
    </View>
  );
}

/** DOT_HALO pulses a soft ring out of the first neutral-tone dot, like the playing speaker's halo. */
const DOT_HALO: CSSAnimationProperties = { animationName: HALO_PULSE, animationDuration: '1400ms', animationIterationCount: 'infinite' };

/** NEUTRAL_LABEL is what a screen reader says for a syllable marked with a neutral-tone dot. */
const NEUTRAL_LABEL = { en: 'neutral tone here, tap for why', id: 'nada netral di sini, ketuk untuk penjelasan' } as const;

/** HanziLine shows hanzi with pinyin above, word by word when given the sentence; tap levels hide the pinyin until tapped. */
export function HanziLine(props: { hanzi: string; pinyin: string; size?: number; sentence?: Sentence; focus?: WordId; locale?: Locale }) {
  const size = props.size ?? 26;
  const { pinyin } = useReading();
  const hidden = pinyin === PinyinMode.Tap;
  const [revealed, setRevealed] = useState(false);
  if (pinyin === PinyinMode.Off)
    return (
      <Text style={[styles.hanzi, { fontSize: size, lineHeight: size * 1.35 }]}>
        {props.sentence ? <SceneHanzi sentence={props.sentence} /> : props.hanzi}
      </Text>
    );
  if (props.sentence && (!hidden || revealed || props.focus))
    return (
      <Pressable disabled={!hidden} onPress={() => setRevealed(!revealed)} accessibilityLabel={props.pinyin}>
        <RubyLine sentence={props.sentence} size={size} focus={props.focus} onlyFocusPinyin={hidden && !revealed} locale={props.locale} />
      </Pressable>
    );
  return (
    <Pressable disabled={!hidden} onPress={() => setRevealed(!revealed)} accessibilityLabel={props.pinyin}>
      {(!hidden || revealed) && <Text style={styles.pinyin}>{props.pinyin}</Text>}
      <Text style={[styles.hanzi, { fontSize: size, lineHeight: size * 1.35 }, hidden && styles.tapHanzi]}>
        {props.sentence ? <SceneHanzi sentence={props.sentence} /> : props.hanzi}
      </Text>
    </Pressable>
  );
}

/** SentenceView shows a sentence with pinyin, an optional translation, and a play button. */
export function SentenceView(props: { sentence: Sentence; locale?: Locale; size?: number; focus?: WordId }) {
  const text = sentenceText(props.sentence);
  return (
    <View style={styles.sentence}>
      <SpeakButton text={text} size={40} />
      <View style={styles.flexShrink}>
        <HanziLine hanzi={text} pinyin={sentencePinyin(props.sentence)} size={props.size ?? 22} sentence={props.sentence} focus={props.focus} locale={props.locale} />
        {props.locale && <Text style={styles.gloss}>{props.sentence.gloss[props.locale]}</Text>}
      </View>
    </View>
  );
}

/** SpeechBubble is the rounded bubble a character speaks from, with a tail pointing left unless tail is false. */
export function SpeechBubble(props: { children: ReactNode; tail?: boolean }) {
  return (
    <View style={styles.bubbleRow}>
      {props.tail !== false && <View style={styles.tail} />}
      <View style={styles.bubble}>{props.children}</View>
    </View>
  );
}

/**
 * ScreenHeader is the large title at the top of each tab page (every tab but Learn), so they share
 * one size, spacing and place for a counter. Its description is one line at most; a longer one goes
 * behind the optional about button.
 */
export function ScreenHeader(props: { title: string; subtitle?: string; right?: ReactNode; /** flush drops the side padding, for a header inside a padded block. */ flush?: boolean; /** about sits after the one-line subtitle, such as an AboutButton for the longer story. */ about?: ReactNode }) {
  return (
    <View style={[styles.screenHeader, props.flush && styles.flush]}>
      <View style={styles.screenHeaderRow}>
        <Text style={styles.screenTitle} accessibilityRole="header">
          {props.title}
        </Text>
        {props.right}
      </View>
      {props.subtitle && (
        <View style={styles.screenSubtitleRow}>
          <Text style={styles.screenSubtitle} numberOfLines={1}>
            {props.subtitle}
          </Text>
          {props.about}
        </View>
      )}
    </View>
  );
}

/** Title is the instruction line above each exercise. */
export function Title(props: { children: ReactNode }) {
  return <Text style={styles.title}>{props.children}</Text>;
}

/** Chip shows small metadata such as an HSK level tag; large is for a card's headline tags. */
export function Chip(props: { label: string; bg?: string; ink?: string; dot?: string; large?: boolean }) {
  return (
    <View style={[styles.chip, props.large && styles.chipLarge, props.dot !== undefined && styles.chipDotted, { backgroundColor: props.bg ?? UI.goldSoft }]}>
      {props.dot !== undefined && <View style={[styles.chipDot, { backgroundColor: props.dot }]} />}
      <Text style={[styles.chipText, props.large && styles.chipTextLarge, { color: props.ink ?? COLORS.goldEdge }]}>{props.label}</Text>
    </View>
  );
}

/** Heart draws one life icon. */
export function Heart(props: { filled: boolean; size?: number }) {
  const size = props.size ?? 24;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.6 1.2 5.3 3.1 1.7-1.9 3.1-3.1 5.3-3.1 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"
        fill={props.filled ? COLORS.red : COLORS.locked}
      />
      {props.filled && (
        <Path d="M6.5 8.2c.6-1 1.6-1.5 2.6-1.3" stroke="#fff" strokeWidth={1.8} strokeLinecap="round" opacity={0.6} />
      )}
    </Svg>
  );
}

/** Flame draws the streak icon. */
export function Flame(props: { lit: boolean; size?: number }) {
  const size = props.size ?? 24;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-6 1-9.5z"
        fill={props.lit ? COLORS.flame : COLORS.locked}
      />
      {props.lit && <Path d="M12 12c.6 1.6 2.2 2.4 2.2 4a2.2 2.2 0 0 1-4.4 0c0-1 .8-1.8 2.2-4z" fill={COLORS.gold} />}
    </Svg>
  );
}

/** Coin draws the XP icon, a gold coin stamped with 学. */
export function Coin(props: { size?: number }) {
  const size = props.size ?? 24;
  return (
    <View style={[styles.coin, { width: size, height: size, borderRadius: size / 2 }]}>
      <Text style={[styles.coinText, { fontSize: size * 0.5, lineHeight: size * 0.75 }]}>学</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  halo: { position: 'absolute', top: -2, left: -2, right: -2, bottom: -2, borderWidth: 3, borderColor: COLORS.sky },
  sceneWord: {
    color: SCENE_INK.ink,
    textDecorationLine: 'underline',
    textDecorationStyle: 'dotted',
    textDecorationColor: SCENE_INK.underline,
  },
  tapHanzi: { textDecorationLine: 'underline', textDecorationStyle: 'dotted', textDecorationColor: UI.lineEdge },
  buttonSlot: { alignSelf: 'stretch' },
  button: { height: 48, alignItems: 'center', justifyContent: 'center', paddingHorizontal: SPACE.xl },
  buttonText: { fontSize: 17, fontWeight: '900', letterSpacing: 0.8, textTransform: 'uppercase' },
  press3d: { overflow: 'hidden' },
  sentence: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  flexShrink: { flexShrink: 1 },
  pinyin: { color: UI.muted, fontSize: 15, fontWeight: '700' },
  ruby: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-end', columnGap: SPACE.xxs },
  rubyCell: { alignItems: 'center' },
  /** lightDot sits under a syllable read in the neutral tone (design-system.md §3 轻声提示). */
  lightDot: { width: 5, height: 5, borderRadius: 3, backgroundColor: COLORS.red },
  dotRow: { height: 7, alignItems: 'center', justifyContent: 'center' },
  /** dotHalo rings the first dot a learner meets until its tip is closed. */
  dotHalo: {
    position: 'absolute',
    width: 15,
    height: 15,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.red,
  },
  focus: { color: UI.ink, fontWeight: '700' },
  quiet: { fontWeight: '400' },
  rubyPinyin: { color: UI.muted, fontSize: 13, fontWeight: '600', lineHeight: 17 },
  hanzi: { fontFamily: FONT.hanzi, fontWeight: '700', color: UI.ink },
  gloss: { color: UI.muted, fontSize: 15, marginTop: SPACE.xxs },
  bubbleRow: { flexDirection: 'row', alignItems: 'center', flexShrink: 1 },
  tail: {
    width: 16,
    height: 16,
    backgroundColor: UI.surface,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: UI.line,
    transform: [{ rotate: '45deg' }],
    marginRight: -9,
    zIndex: 1,
  },
  bubble: {
    flexShrink: 1,
    backgroundColor: UI.surface,
    borderWidth: 2,
    borderColor: UI.line,
    borderRadius: RADIUS.xl,
    paddingHorizontal: SPACE.lg,
    paddingVertical: SPACE.md,
  },
  screenHeader: { paddingHorizontal: SPACE.xl, paddingTop: SPACE.lg, paddingBottom: 10, gap: SPACE.xs },
  flush: { paddingHorizontal: 0, paddingTop: 0 },
  screenHeaderRow: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 36 },
  screenTitle: { flex: 1, fontSize: 26, lineHeight: 34, fontWeight: '900' },
  screenSubtitleRow: { flexDirection: 'row', alignItems: 'center' },
  screenSubtitle: { flexShrink: 1, fontSize: 14, lineHeight: 20, color: UI.muted, fontWeight: '600' },
  title: { fontSize: 22, lineHeight: 30, fontWeight: '900', marginBottom: SPACE.lg },
  chip: { borderRadius: RADIUS.pill, paddingHorizontal: 10, paddingVertical: SPACE.xs, alignSelf: 'flex-start' },
  chipText: { fontSize: 13, fontWeight: '900', letterSpacing: 0.5, textTransform: 'uppercase' },
  chipLarge: { paddingHorizontal: 14, paddingVertical: 6 },
  chipDotted: { flexDirection: 'row', alignItems: 'center', gap: SPACE.xs, borderWidth: 1, borderColor: UI.line },
  chipDot: { width: 8, height: 8, borderRadius: RADIUS.pill },
  chipTextLarge: { fontSize: 15 },
  coin: {
    backgroundColor: COLORS.gold,
    borderWidth: 2,
    borderColor: COLORS.goldEdge,
    alignItems: 'center',
    justifyContent: 'center',
  },
  coinText: { fontFamily: FONT.hanzi, fontWeight: '900', color: '#fff' },
});

/** Star draws one rating star. */
export function Star(props: { filled: boolean; size?: number }) {
  const size = props.size ?? 48;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.2l-5.9 3.2 1.3-6.5L2.5 9.3l6.6-.8z"
        fill={props.filled ? COLORS.gold : COLORS.locked}
        stroke={props.filled ? COLORS.goldEdge : COLORS.lockedEdge}
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
      {props.filled && <Path d="M9 9.5l1.2-2.4" stroke="#fff" strokeWidth={1.6} strokeLinecap="round" opacity={0.7} />}
    </Svg>
  );
}
