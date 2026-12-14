import { useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { accounts, type AuthError, type AuthResult } from '../../account/account';
import { at, errorText, type AccountStringKey } from '../../account/strings';
import { Text } from '../../components/Text';
import { Button, Press3D } from '../../components/ui';
import type { Locale } from '../../content/types';
import { COLORS, UI } from '../../theme';

/** AuthMode is which account form is showing: making a new account, signing in, or resetting a password. */
export const AuthMode = { SignUp: 'signUp', SignIn: 'signIn', Reset: 'reset' } as const;
export type AuthMode = (typeof AuthMode)[keyof typeof AuthMode];

/** Notice is the one message under a form: a failure to explain, or confirmation that the reset email went out. */
type Notice = { kind: 'error'; error: AuthError } | { kind: 'sent' };

/** AuthRun is the state of the account action in flight, shared by every sign-in button on a screen. */
type AuthRun = { busy: boolean; notice: Notice | null };

/** useAuthRun runs one account action at a time and keeps its outcome to show under the buttons. */
function useAuthRun() {
  const [state, setState] = useState<AuthRun>({ busy: false, notice: null });
  const run = async (action: () => Promise<AuthResult>, onOk: Notice | null = null) => {
    setState({ busy: true, notice: null });
    const result = await action();
    setState({ busy: false, notice: result.ok ? onOk : { kind: 'error', error: result.error } });
  };
  return { ...state, run, clear: () => setState({ busy: false, notice: null }) };
}

/**
 * AuthOptions is the short way in: Google (where it is wired up) and email, with the reason a
 * Google attempt failed underneath. Nothing here contacts Google until the learner taps it.
 */
export function AuthOptions(props: { locale: Locale; onEmail: () => void }) {
  const { locale } = props;
  const auth = useAuthRun();
  return (
    <View style={styles.options}>
      {accounts.googleAvailable && (
        <GoogleButton locale={locale} disabled={auth.busy} onPress={() => auth.run(() => accounts.signInWithGoogle())} />
      )}
      <Press3D label={at(locale, 'emailCta')} onPress={props.onEmail} disabled={auth.busy} bg={UI.surface} edge={UI.lineEdge}>
        <View style={styles.provider}>
          <MailMark />
          <Text style={styles.providerText}>{at(locale, 'emailCta')}</Text>
        </View>
      </Press3D>
      {auth.notice?.kind === 'error' && <NoticeText locale={locale} notice={auth.notice} />}
    </View>
  );
}

const HEADINGS: Record<AuthMode, { title: AccountStringKey; hint: AccountStringKey; submit: AccountStringKey }> = {
  signUp: { title: 'saveTitle', hint: 'saveHint', submit: 'createAccount' },
  signIn: { title: 'welcomeBack', hint: 'welcomeBackHint', submit: 'signIn' },
  reset: { title: 'resetTitle', hint: 'resetHint', submit: 'sendLink' },
};

/**
 * AuthSheet slides the account form up over any screen: a Create account / Sign in switch on top,
 * Google, then email and password. The host stops rendering it once the learner is signed in.
 */
export function AuthSheet(props: { locale: Locale; initial: AuthMode; onClose: () => void }) {
  const { locale } = props;
  const [mode, setMode] = useState<AuthMode>(props.initial);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const auth = useAuthRun();
  const heading = HEADINGS[mode];

  const submit = () => {
    switch (mode) {
      case AuthMode.SignUp:
        return auth.run(() => accounts.signUp(email, password));
      case AuthMode.SignIn:
        return auth.run(() => accounts.signIn(email, password));
      case AuthMode.Reset:
        return auth.run(() => accounts.sendPasswordReset(email), { kind: 'sent' });
    }
  };
  const switchTo = (next: AuthMode) => {
    setMode(next);
    auth.clear();
  };
  const ready = email.includes('@') && (mode === AuthMode.Reset || password.length > 0);

  return (
    <BottomSheet locale={locale} onClose={props.onClose}>
      {mode === AuthMode.Reset ? (
        <View style={styles.heading}>
          <Text style={styles.title} accessibilityRole="header">
            {at(locale, heading.title)}
          </Text>
          <Text style={styles.hint}>{at(locale, heading.hint)}</Text>
        </View>
      ) : (
        <Segmented locale={locale} mode={mode} onMode={switchTo} />
      )}

      {mode !== AuthMode.Reset && accounts.googleAvailable && (
        <>
          <GoogleButton locale={locale} disabled={auth.busy} onPress={() => auth.run(() => accounts.signInWithGoogle())} />
          <View style={styles.orRow}>
            <View style={styles.rule} />
            <Text style={styles.or}>{at(locale, 'or')}</Text>
            <View style={styles.rule} />
          </View>
        </>
      )}

      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder={at(locale, 'email')}
        placeholderTextColor={UI.muted}
        autoCapitalize="none"
        autoComplete="email"
        inputMode="email"
        style={styles.input}
      />
      {mode !== AuthMode.Reset && (
        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder={at(locale, mode === AuthMode.SignUp ? 'password' : 'passwordPlain')}
          placeholderTextColor={UI.muted}
          secureTextEntry
          autoComplete={mode === AuthMode.SignUp ? 'new-password' : 'current-password'}
          onSubmitEditing={() => ready && submit()}
          style={styles.input}
        />
      )}

      {auth.notice && <NoticeText locale={locale} notice={auth.notice} />}
      <Button label={at(locale, heading.submit)} onPress={submit} disabled={auth.busy || !ready} />

      <View style={styles.links}>
        {mode === AuthMode.SignIn && <Link label={at(locale, 'forgot')} onPress={() => switchTo(AuthMode.Reset)} />}
        {mode === AuthMode.Reset && <Link label={at(locale, 'backToSignIn')} onPress={() => switchTo(AuthMode.SignIn)} />}
        {mode === AuthMode.SignUp && <Text style={styles.fine}>{at(locale, 'saveHint')}</Text>}
      </View>
    </BottomSheet>
  );
}

/** BottomSheet slides its content up from the bottom over a dimmed screen; tapping the dim closes it. */
export function BottomSheet(props: { locale: Locale; onClose: () => void; children: ReactNode }) {
  return (
    <View style={styles.overlay}>
      <Animated.View entering={FadeIn} style={StyleSheet.absoluteFill}>
        <Pressable accessibilityRole="button" accessibilityLabel={at(props.locale, 'close')} style={styles.dim} onPress={props.onClose} />
      </Animated.View>
      <Animated.View entering={SlideInDown.springify().damping(20)} style={styles.sheet}>
        <ScrollView contentContainerStyle={styles.sheetBody} keyboardShouldPersistTaps="handled">
          <View style={styles.grab} />
          {props.children}
        </ScrollView>
      </Animated.View>
    </View>
  );
}

/** Segmented is the Create account / Sign in switch at the top of the account sheet. */
function Segmented(props: { locale: Locale; mode: AuthMode; onMode: (mode: AuthMode) => void }) {
  const tabs: readonly { mode: AuthMode; label: AccountStringKey }[] = [
    { mode: AuthMode.SignUp, label: 'createAccount' },
    { mode: AuthMode.SignIn, label: 'signIn' },
  ];
  return (
    <View style={styles.segmented} accessibilityRole="tablist">
      {tabs.map((t) => {
        const on = t.mode === props.mode;
        return (
          <Pressable
            key={t.mode}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            onPress={() => props.onMode(t.mode)}
            style={[styles.segment, on && styles.segmentOn]}
          >
            <Text style={[styles.segmentText, on && styles.segmentTextOn]}>{at(props.locale, t.label)}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function NoticeText(props: { locale: Locale; notice: Notice }) {
  const { notice } = props;
  return (
    <Text style={[styles.notice, notice.kind === 'sent' ? styles.noticeOk : styles.noticeBad]}>
      {notice.kind === 'sent' ? at(props.locale, 'linkSent') : errorText(props.locale, notice.error)}
    </Text>
  );
}

/** Link is a quiet text action under a form. */
export function Link(props: { label: string; onPress: () => void; tone?: 'muted' | 'bad' }) {
  const color = props.tone === 'bad' ? COLORS.badEdge : props.tone === 'muted' ? UI.muted : UI.primaryEdge;
  return (
    <Pressable accessibilityRole="button" onPress={props.onPress} hitSlop={8}>
      <Text style={[styles.link, { color }]}>{props.label}</Text>
    </Pressable>
  );
}

function GoogleButton(props: { locale: Locale; disabled: boolean; onPress: () => void }) {
  return (
    <Press3D label={at(props.locale, 'google')} onPress={props.onPress} disabled={props.disabled} bg={UI.surface} edge={UI.lineEdge}>
      <View style={styles.provider}>
        <GoogleMark />
        <Text style={styles.providerText}>{at(props.locale, 'google')}</Text>
      </View>
    </Press3D>
  );
}

/** GoogleMark is Google's four-colour "G", which Google's branding rules ask sign-in buttons to show. It is drawn locally, not fetched. */
function GoogleMark() {
  return (
    <Svg width={20} height={20} viewBox="0 0 48 48">
      <Path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <Path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <Path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <Path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </Svg>
  );
}

function MailMark() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24">
      <Path d="M3.5 6.5h17v11h-17z" stroke={UI.ink} strokeWidth={1.8} fill="none" strokeLinejoin="round" />
      <Path d="M4 7l8 6 8-6" stroke={UI.ink} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

const styles = StyleSheet.create({
  options: { gap: 10 },
  provider: { height: 50, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  providerText: { fontSize: 16, fontWeight: '700', color: UI.ink },
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, justifyContent: 'flex-end', zIndex: 30 },
  dim: { flex: 1, backgroundColor: 'rgba(34,33,42,0.42)' },
  sheet: {
    backgroundColor: UI.bg,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    width: '100%',
    maxWidth: 560,
    maxHeight: '92%',
    alignSelf: 'center',
  },
  sheetBody: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 22, gap: 12 },
  grab: { width: 40, height: 5, borderRadius: 3, backgroundColor: UI.lineEdge, alignSelf: 'center', marginBottom: 4 },
  heading: { gap: 4 },
  title: { fontSize: 22, fontWeight: '800', color: UI.ink },
  hint: { fontSize: 14, lineHeight: 20, color: UI.muted },
  segmented: { flexDirection: 'row', padding: 4, borderRadius: 14, backgroundColor: UI.line, marginBottom: 4 },
  segment: { flex: 1, height: 40, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  segmentOn: { backgroundColor: UI.surface },
  segmentText: { fontSize: 15, fontWeight: '700', color: UI.muted },
  segmentTextOn: { color: UI.ink },
  orRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  rule: { flex: 1, height: 1, backgroundColor: UI.line },
  or: { fontSize: 12, fontWeight: '700', color: UI.muted, textTransform: 'uppercase' },
  input: {
    height: 50,
    borderWidth: 1.5,
    borderColor: UI.line,
    borderRadius: 12,
    backgroundColor: UI.surface,
    paddingHorizontal: 14,
    fontSize: 16,
    color: UI.ink,
  },
  notice: { fontSize: 14, fontWeight: '600', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10 },
  noticeOk: { color: COLORS.jadeEdge, backgroundColor: UI.goodSoft },
  noticeBad: { color: COLORS.badEdge, backgroundColor: UI.badSoft },
  links: { alignItems: 'center', gap: 12, paddingTop: 2 },
  link: { fontSize: 15, fontWeight: '700' },
  fine: { fontSize: 12.5, lineHeight: 18, color: UI.muted, textAlign: 'center' },
});
