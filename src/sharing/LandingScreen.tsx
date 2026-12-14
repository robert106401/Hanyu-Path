import { Linking, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import Svg, { Path, Rect } from 'react-native-svg';
import { speakChinese } from '../audio';
import { Text } from '../components/Text';
import { unitNumber } from '../content/course';
import type { Locale } from '../content/types';
import { LocaleSwitch } from '../screens/onboarding/parts';
import { UI } from '../theme';
import { ShareKind, unitLine, zh, ZH, type Invite } from './card';
import { inAppBrowser } from './invite';
import { st } from './strings';

/** SERIF is the type for the big Chinese lines, matching the share cards. */
const SERIF = '"Noto Serif SC", "Noto Serif CJK SC", "Source Han Serif SC", "Songti SC", STSong, serif';

/** LINE_COLORS are the four line-map colours of the brand mark. */
const LINE_COLORS = ['#E5483B', '#14A08A', '#3D5A99', '#8A5CD6'] as const;

/** sentLine says what the friend shared, in one line naming them (or "A friend"). */
function sentLine(invite: Invite, locale: Locale): string {
  const who = invite.name || st(locale, 'friend');
  switch (invite.kind) {
    case ShareKind.Unit:
      return st(locale, 'sentUnit', { who, level: invite.unit.level, n: unitNumber(invite.unit) ?? '' });
    case ShareKind.Level:
      return st(locale, 'sentLevel', { who, level: invite.level });
    case ShareKind.Streak:
      return st(locale, 'sentStreak', { who, days: invite.days });
    case ShareKind.Invite:
      return st(locale, 'sentInvite', { who });
  }
}

/**
 * LandingScreen is what a friend sees after opening a shared link. It first
 * answers "what did they send me?", lets them hear the sentence, then offers
 * two ways in: a first lesson for beginners, or finding where to start for
 * those who know some Chinese. Nothing asks them to sign up.
 */
export function LandingScreen(props: {
  invite: Invite;
  locale: Locale;
  onLocale: (locale: Locale) => void;
  onBeginner: () => void;
  onSomeChinese: () => void;
  onSignIn: () => void;
}) {
  const { invite, locale } = props;
  const browser = inAppBrowser();
  const line = invite.kind === ShareKind.Unit ? unitLine(invite.unit) : null;
  return (
    <View style={styles.screen}>
      {browser && (
        <View style={styles.hint}>
          <Text style={styles.hintText}>{st(locale, 'inApp', { app: browser.app })}</Text>
          {browser.chromeUrl ? (
            <Pressable accessibilityRole="link" onPress={() => void Linking.openURL(browser.chromeUrl ?? '')}>
              <Text style={styles.hintLink}>{st(locale, 'openChrome')}</Text>
            </Pressable>
          ) : (
            <Text style={styles.hintLink}>{st(locale, 'openSafari')}</Text>
          )}
        </View>
      )}
      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.topRow}>
          <View style={styles.brand}>
            <BrandMark />
            <Text style={styles.brandText}>{st(locale, 'brand')}</Text>
          </View>
          <LocaleSwitch locale={locale} onLocale={props.onLocale} />
        </View>
        <Animated.View entering={FadeInDown.delay(100)} style={styles.sent}>
          <Text style={styles.sentText}>{sentLine(invite, locale)}</Text>
          {line && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={st(locale, 'listen')}
              onPress={() => speakChinese(line.zh)}
              style={styles.sentence}
            >
              <View style={styles.play}>
                <Svg width={14} height={14} viewBox="0 0 24 24">
                  <Path d="M7 4.5v15l12-7.5z" fill="#B5322A" />
                </Svg>
              </View>
              <View style={styles.flex}>
                <Text style={styles.sentenceZh}>{line.zh}</Text>
                <Text style={styles.sentenceSub}>
                  {line.pinyin} · {line.gloss[locale]}
                </Text>
              </View>
            </Pressable>
          )}
        </Animated.View>
        <Animated.View entering={FadeInDown.delay(250)} style={styles.pitch}>
          <Text style={styles.slogan} accessibilityRole="header">
            {zh(ZH.slogan.slice(0, 4))}
            {'\n'}
            {zh(ZH.slogan.slice(4))}
          </Text>
          <Text style={styles.sloganSub}>{st(locale, 'slogan')}</Text>
          <Text style={styles.pitchText}>{st(locale, 'pitch')}</Text>
        </Animated.View>
      </ScrollView>
      <View style={styles.actions}>
        <Way title={st(locale, 'newTitle')} hint={st(locale, 'newHint')} primary onPress={props.onBeginner} />
        <Way title={st(locale, 'someTitle')} hint={st(locale, 'someHint')} onPress={props.onSomeChinese} />
        <Pressable accessibilityRole="button" onPress={props.onSignIn} hitSlop={8}>
          <Text style={styles.signIn}>{st(locale, 'signIn')}</Text>
        </Pressable>
      </View>
    </View>
  );
}

/** Way is one of the two big ways in, a title with how long it takes under it. */
function Way(props: { title: string; hint: string; primary?: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={props.onPress}
      style={({ pressed }) => [styles.way, props.primary ? styles.wayPrimary : styles.wayQuiet, pressed && styles.pressed]}
    >
      <View style={styles.flex}>
        <Text style={[styles.wayTitle, props.primary && styles.onPrimary]}>{props.title}</Text>
        <Text style={[styles.wayHint, props.primary && styles.onPrimarySoft]}>{props.hint}</Text>
      </View>
      <Svg width={18} height={18} viewBox="0 0 24 24">
        <Path d="M5 12h13M13 6l6 6-6 6" stroke={props.primary ? '#fff' : UI.muted} strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    </Pressable>
  );
}

/** BrandMark is the small four-colour square of the four learning lines. */
function BrandMark() {
  return (
    <Svg width={18} height={18} viewBox="0 0 16 16">
      <Rect x={0} y={0} width={8} height={8} fill={LINE_COLORS[0]} />
      <Rect x={8} y={0} width={8} height={8} fill={LINE_COLORS[1]} />
      <Rect x={8} y={8} width={8} height={8} fill={LINE_COLORS[2]} />
      <Rect x={0} y={8} width={8} height={8} fill={LINE_COLORS[3]} />
    </Svg>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: UI.bg, width: '100%', maxWidth: 560, alignSelf: 'center' },
  hint: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#FFF6E3', paddingHorizontal: 16, paddingVertical: 8 },
  hintText: { flex: 1, fontSize: 12, lineHeight: 17, color: '#7A5208' },
  hintLink: { fontSize: 12.5, fontWeight: '800', color: '#9A5B0A' },
  body: { paddingHorizontal: 20, paddingTop: 14, paddingBottom: 12, gap: 22 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 8, borderRadius: 5, overflow: 'hidden' },
  brandText: { fontSize: 14, fontWeight: '800', color: UI.ink },
  sent: { borderWidth: 1, borderColor: UI.line, backgroundColor: UI.surface, borderRadius: 16, padding: 14, gap: 10 },
  sentText: { fontSize: 13, color: UI.muted },
  sentence: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  play: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#FCE7E4', alignItems: 'center', justifyContent: 'center' },
  flex: { flex: 1 },
  sentenceZh: { fontSize: 24, fontWeight: '700', color: UI.ink, fontFamily: SERIF },
  sentenceSub: { fontSize: 12, color: UI.muted, marginTop: 2 },
  pitch: { gap: 6 },
  slogan: { fontSize: 34, lineHeight: 44, fontWeight: '700', color: UI.ink, fontFamily: SERIF },
  sloganSub: { fontSize: 13, color: UI.muted, fontFamily: SERIF },
  pitchText: { fontSize: 15, lineHeight: 22, color: UI.muted, marginTop: 6 },
  actions: { paddingHorizontal: 16, paddingBottom: 18, paddingTop: 6, gap: 10 },
  way: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 16, paddingHorizontal: 16, paddingVertical: 14 },
  wayPrimary: { backgroundColor: UI.primary, borderBottomWidth: 3, borderBottomColor: UI.primaryEdge },
  wayQuiet: { backgroundColor: UI.surface, borderWidth: 1.5, borderColor: UI.line },
  pressed: { opacity: 0.85 },
  wayTitle: { fontSize: 16, fontWeight: '800', color: UI.ink },
  wayHint: { fontSize: 12.5, color: UI.muted, marginTop: 2 },
  onPrimary: { color: '#fff' },
  onPrimarySoft: { color: 'rgba(255,255,255,0.85)' },
  signIn: { textAlign: 'center', fontSize: 13, color: UI.muted, fontWeight: '600', paddingTop: 2 },
});
