import { useState, type ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { at, type AccountStringKey } from '../../account/strings';
import { BrandLockup } from '../../brand/Brand';
import { Text } from '../../components/Text';
import type { Locale } from '../../content/types';
import { UI } from '../../theme';
import { AuthMode, AuthOptions, AuthSheet, Link } from '../account/AuthPanel';
import { QuestionTop } from './parts';

/** PERKS are what an account gives, each with the stroke icon drawn beside it. */
const PERKS: readonly { key: AccountStringKey; icon: string }[] = [
  { key: 'perkDevices', icon: 'M5 5h11v9H5zM3 17h15M18 9h3v9h-5' },
  { key: 'perkSafe', icon: 'M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6zM8.5 12l2.5 2.5 4.5-5' },
  { key: 'perkFree', icon: 'M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18z' },
];

/**
 * AccountStep is the front door of the first run, right after the intro: sign up or sign in with
 * Google or email, or carry on as a guest. Guests get the whole app; the account only keeps their
 * progress safe across devices. Opened from the intro's "Sign in" link, it starts with the sign-in sheet up.
 */
export function AccountStep(props: { locale: Locale; top: ReactNode; signIn: boolean; onBack: () => void; onGuest: () => void }) {
  const { locale } = props;
  const [sheet, setSheet] = useState<AuthMode | null>(props.signIn ? AuthMode.SignIn : null);
  return (
    <View style={styles.frame}>
      <QuestionTop locale={locale} onBack={props.onBack} right={props.top} />
      <ScrollView contentContainerStyle={styles.body}>
        <BrandLockup />
        <Text style={styles.title} accessibilityRole="header">
          {at(locale, 'frontTitle')}
        </Text>
        <Text style={styles.hint}>{at(locale, 'frontHint')}</Text>
        <View style={styles.perks}>
          {PERKS.map((p) => (
            <View key={p.key} style={styles.perk}>
              <View style={styles.perkIcon}>
                <Svg width={20} height={20} viewBox="0 0 24 24">
                  <Path d={p.icon} stroke={UI.primaryEdge} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </Svg>
              </View>
              <Text style={styles.perkText}>{at(locale, p.key)}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <AuthOptions locale={locale} onEmail={() => setSheet(AuthMode.SignUp)} />
        <View style={styles.signInRow}>
          <Text style={styles.muted}>{at(locale, 'haveAccountAsk')}</Text>
          <Link label={at(locale, 'signIn')} onPress={() => setSheet(AuthMode.SignIn)} />
        </View>
        <View style={styles.guest}>
          <Link label={`${at(locale, 'guestCta')}  →`} onPress={props.onGuest} />
          <Text style={styles.fine}>{at(locale, 'guestHint')}</Text>
        </View>
      </View>
      {sheet && <AuthSheet key={sheet} locale={locale} initial={sheet} onClose={() => setSheet(null)} />}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { flex: 1, width: '100%', maxWidth: 560, alignSelf: 'center', backgroundColor: UI.bg },
  body: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 20, paddingTop: 8, paddingBottom: 24, gap: 10 },
  title: { fontSize: 28, lineHeight: 34, fontWeight: '700', color: UI.ink, marginTop: 18 },
  hint: { fontSize: 15, lineHeight: 21, color: UI.muted },
  perks: { gap: 12, marginTop: 14 },
  perk: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  perkIcon: { width: 36, height: 36, borderRadius: 10, backgroundColor: UI.primarySoft, alignItems: 'center', justifyContent: 'center' },
  perkText: { flex: 1, fontSize: 14.5, lineHeight: 20, color: UI.ink },
  footer: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 18, gap: 10, borderTopWidth: 1, borderTopColor: UI.line },
  signInRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 6, paddingTop: 2 },
  muted: { fontSize: 15, color: UI.muted },
  guest: { alignItems: 'center', gap: 4, paddingTop: 6, borderTopWidth: 1, borderTopColor: UI.line, marginTop: 4 },
  fine: { fontSize: 12.5, lineHeight: 17, color: UI.muted, textAlign: 'center' },
});
