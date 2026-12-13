import { useState, type ReactNode } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { accounts, AccountStatus, SyncState, useAccount, type AccountUser, type AuthError, type AuthResult } from '../account/account';
import { at, errorText, type AccountStringKey } from '../account/strings';
import { Panda } from '../components/characters';
import { Text } from '../components/Text';
import { Button, ButtonTone, Coin, Flame, Press3D } from '../components/ui';
import type { Locale } from '../content/types';
import type { Progress } from '../state/progress';
import { COLORS } from '../theme';

/** AccountScreen is the Me tab: a sign-up / sign-in form for guests, and profile, sync state and sign-out once signed in. */
export function AccountScreen(props: { progress: Progress }) {
  const { account } = useAccount();
  const locale = props.progress.locale;
  if (account.status === AccountStatus.SignedIn) {
    return <Profile user={account.user} sync={account.sync} progress={props.progress} />;
  }
  if (account.status === AccountStatus.Guest) return <AuthForm key="guest" locale={locale} />;
  return (
    <View style={styles.center}>
      <ActivityIndicator color={COLORS.red} size="large" />
      <Text style={styles.muted}>{at(locale, 'loading')}</Text>
    </View>
  );
}

/** FormMode is which of the guest forms is showing. */
const FormMode = { SignUp: 'signUp', SignIn: 'signIn', Reset: 'reset' } as const;
type FormMode = (typeof FormMode)[keyof typeof FormMode];

/** Notice is the one message under the form: a failure to explain, or confirmation that the reset email went out. */
type Notice = { kind: 'error'; error: AuthError } | { kind: 'sent' };

type FormState = { mode: FormMode; busy: boolean; notice: Notice | null };

const HEADINGS: Record<FormMode, { title: AccountStringKey; hint: AccountStringKey; submit: AccountStringKey }> = {
  signUp: { title: 'saveTitle', hint: 'saveHint', submit: 'createAccount' },
  signIn: { title: 'welcomeBack', hint: 'welcomeBackHint', submit: 'signIn' },
  reset: { title: 'resetTitle', hint: 'resetHint', submit: 'sendLink' },
};

function AuthForm(props: { locale: Locale }) {
  const { locale } = props;
  const [form, setForm] = useState<FormState>({ mode: FormMode.SignUp, busy: false, notice: null });
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const heading = HEADINGS[form.mode];

  const run = async (action: () => Promise<AuthResult>, onOk: Notice | null = null) => {
    setForm((f) => ({ ...f, busy: true, notice: null }));
    const result = await action();
    setForm((f) => ({ ...f, busy: false, notice: result.ok ? onOk : { kind: 'error', error: result.error } }));
  };

  const submit = () => {
    switch (form.mode) {
      case FormMode.SignUp:
        return run(() => accounts.signUp(email, password));
      case FormMode.SignIn:
        return run(() => accounts.signIn(email, password));
      case FormMode.Reset:
        return run(() => accounts.sendPasswordReset(email), { kind: 'sent' });
    }
  };

  const switchTo = (mode: FormMode) => setForm({ mode, busy: false, notice: null });
  const ready = email.includes('@') && (form.mode === FormMode.Reset || password.length > 0);

  return (
    <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
      <View style={styles.hero}>
        <Panda size={84} mood={form.mode === FormMode.SignIn ? 'cheer' : 'happy'} />
        <View style={styles.heroText}>
          <Text style={styles.title}>{at(locale, heading.title)}</Text>
          <Text style={styles.hint}>{at(locale, heading.hint)}</Text>
        </View>
      </View>

      {form.mode !== FormMode.Reset && accounts.googleAvailable && (
        <>
          <Press3D
            label={at(locale, 'google')}
            onPress={() => run(() => accounts.signInWithGoogle())}
            disabled={form.busy}
            bg={COLORS.card}
            edge={COLORS.lineEdge}
          >
            <View style={styles.google}>
              <GoogleMark />
              <Text style={styles.googleText}>{at(locale, 'google')}</Text>
            </View>
          </Press3D>
          <View style={styles.divider}>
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
        placeholderTextColor={COLORS.muted}
        autoCapitalize="none"
        autoComplete="email"
        inputMode="email"
        style={styles.input}
      />
      {form.mode !== FormMode.Reset && (
        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder={at(locale, form.mode === FormMode.SignUp ? 'password' : 'passwordPlain')}
          placeholderTextColor={COLORS.muted}
          secureTextEntry
          autoComplete={form.mode === FormMode.SignUp ? 'new-password' : 'current-password'}
          onSubmitEditing={() => ready && submit()}
          style={styles.input}
        />
      )}

      {form.notice && (
        <Text style={[styles.notice, form.notice.kind === 'sent' ? styles.noticeOk : styles.noticeBad]}>
          {form.notice.kind === 'sent' ? at(locale, 'linkSent') : errorText(locale, form.notice.error)}
        </Text>
      )}

      <Button label={at(locale, heading.submit)} onPress={submit} disabled={form.busy || !ready} />

      <View style={styles.links}>
        {form.mode === FormMode.SignUp && <Link label={at(locale, 'haveAccount')} onPress={() => switchTo(FormMode.SignIn)} />}
        {form.mode === FormMode.SignIn && (
          <>
            <Link label={at(locale, 'needAccount')} onPress={() => switchTo(FormMode.SignUp)} />
            <Link label={at(locale, 'forgot')} onPress={() => switchTo(FormMode.Reset)} quiet />
          </>
        )}
        {form.mode === FormMode.Reset && <Link label={at(locale, 'backToSignIn')} onPress={() => switchTo(FormMode.SignIn)} />}
      </View>
    </ScrollView>
  );
}

function Link(props: { label: string; onPress: () => void; quiet?: boolean }) {
  return (
    <Pressable accessibilityRole="button" onPress={props.onPress} hitSlop={8}>
      <Text style={[styles.link, props.quiet && { color: COLORS.muted }]}>{props.label}</Text>
    </Pressable>
  );
}

const SYNC_LOOK: Record<SyncState, { key: AccountStringKey; bg: string; ink: string }> = {
  synced: { key: 'synced', bg: COLORS.jadeSoft, ink: COLORS.jadeEdge },
  syncing: { key: 'syncing', bg: COLORS.skySoft, ink: COLORS.skyEdge },
  offline: { key: 'offline', bg: COLORS.goldSoft, ink: COLORS.goldEdge },
};

function Profile(props: { user: AccountUser; sync: SyncState; progress: Progress }) {
  const { locale, streak, xp, deck, completed } = props.progress;
  const [confirmDelete, setConfirmDelete] = useState<{ busy: boolean; error: AuthError | null } | null>(null);
  const name = props.user.name ?? props.user.email?.split('@')[0] ?? at(locale, 'learner');
  const look = SYNC_LOOK[props.sync];

  const deleteForever = async () => {
    setConfirmDelete({ busy: true, error: null });
    const result = await accounts.deleteAccount(locale);
    if (!result.ok) setConfirmDelete({ busy: false, error: result.error });
  };

  return (
    <ScrollView contentContainerStyle={styles.form}>
      <View style={styles.profile}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{name.slice(0, 1).toUpperCase()}</Text>
        </View>
        <View style={styles.heroText}>
          <Text style={styles.title} numberOfLines={1}>
            {name}
          </Text>
          {props.user.email && (
            <Text style={styles.muted} numberOfLines={1}>
              {props.user.email}
            </Text>
          )}
          <View style={[styles.sync, { backgroundColor: look.bg }]}>
            <Text style={[styles.syncText, { color: look.ink }]}>
              {props.sync === SyncState.Synced ? '✓ ' : ''}
              {at(locale, look.key)}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.stats}>
        <Stat icon={<Flame lit={streak.days > 0} size={26} />} value={streak.days} label={at(locale, 'streakDays')} />
        <Stat icon={<Coin size={24} />} value={xp} label={at(locale, 'totalXp')} />
        <Stat icon={<Text style={styles.statGlyph}>字</Text>} value={Object.keys(deck).length} label={at(locale, 'wordsLearned')} />
        <Stat icon={<Text style={styles.statGlyph}>✓</Text>} value={completed.length} label={at(locale, 'lessonsDone')} />
      </View>

      <Button label={at(locale, 'signOut')} tone={ButtonTone.Quiet} onPress={() => void accounts.signOut(locale)} />

      {confirmDelete ? (
        <View style={styles.danger}>
          <Text style={styles.dangerText}>{at(locale, 'deleteWarning')}</Text>
          {confirmDelete.error && <Text style={[styles.notice, styles.noticeBad]}>{errorText(locale, confirmDelete.error)}</Text>}
          <Button label={at(locale, 'deleteConfirm')} tone={ButtonTone.Bad} disabled={confirmDelete.busy} onPress={deleteForever} />
          <View style={styles.links}>
            <Link label={at(locale, 'cancel')} onPress={() => setConfirmDelete(null)} quiet />
          </View>
        </View>
      ) : (
        <View style={styles.links}>
          <Link label={at(locale, 'deleteAccount')} onPress={() => setConfirmDelete({ busy: false, error: null })} quiet />
        </View>
      )}
    </ScrollView>
  );
}

function Stat(props: { icon: ReactNode; value: number; label: string }) {
  return (
    <View style={styles.stat}>
      <View style={styles.statIcon}>{props.icon}</View>
      <Text style={styles.statValue}>{props.value}</Text>
      <Text style={styles.statLabel} numberOfLines={1}>
        {props.label}
      </Text>
    </View>
  );
}

/** GoogleMark is Google's four-colour "G", which Google's branding rules ask sign-in buttons to show. */
function GoogleMark() {
  return (
    <Svg width={22} height={22} viewBox="0 0 48 48">
      <Path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <Path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <Path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <Path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </Svg>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  form: { padding: 20, gap: 12, maxWidth: 480, width: '100%', alignSelf: 'center' },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 4 },
  heroText: { flex: 1, gap: 4 },
  title: { fontSize: 22, fontWeight: '900' },
  hint: { fontSize: 14, lineHeight: 19, color: COLORS.muted, fontWeight: '600' },
  muted: { fontSize: 14, color: COLORS.muted, fontWeight: '600' },
  google: { height: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  googleText: { fontSize: 16, fontWeight: '800' },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  rule: { flex: 1, height: 2, backgroundColor: COLORS.line },
  or: { fontSize: 13, fontWeight: '800', color: COLORS.muted, textTransform: 'uppercase' },
  input: {
    height: 50,
    borderWidth: 2,
    borderColor: COLORS.line,
    borderRadius: 14,
    backgroundColor: '#F7F4EF',
    paddingHorizontal: 14,
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.ink,
    fontFamily: 'Nunito, system-ui, sans-serif',
  },
  notice: { fontSize: 14, fontWeight: '700', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10 },
  noticeOk: { color: COLORS.jadeEdge, backgroundColor: COLORS.jadeSoft },
  noticeBad: { color: COLORS.badEdge, backgroundColor: COLORS.badSoft },
  links: { alignItems: 'center', gap: 12, paddingTop: 4 },
  link: { fontSize: 15, fontWeight: '800', color: COLORS.sky },
  profile: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 4 },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: COLORS.red,
    borderWidth: 4,
    borderColor: COLORS.redSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 34, fontWeight: '900', color: '#fff' },
  sync: { alignSelf: 'flex-start', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3, marginTop: 2 },
  syncText: { fontSize: 12, fontWeight: '800' },
  stats: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  stat: {
    flexBasis: '47%',
    flexGrow: 1,
    borderWidth: 2,
    borderColor: COLORS.line,
    borderRadius: 16,
    padding: 12,
    gap: 2,
    backgroundColor: COLORS.card,
  },
  statIcon: { height: 28, justifyContent: 'center' },
  statGlyph: { fontSize: 20, fontWeight: '900', color: COLORS.red },
  statValue: { fontSize: 22, fontWeight: '900' },
  statLabel: { fontSize: 13, fontWeight: '700', color: COLORS.muted },
  danger: { gap: 10, padding: 14, borderRadius: 16, backgroundColor: COLORS.badSoft },
  dangerText: { fontSize: 14, fontWeight: '700', color: COLORS.badEdge },
});
