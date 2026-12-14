import { useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { accounts, AccountStatus, SyncState, useAccount, type AccountUser, type AuthError, type AuthResult } from '../account/account';
import { at, errorText, type AccountStringKey } from '../account/strings';
import { BrandSignature } from '../brand/Brand';
import { ThemePicker } from '../appearance/ThemePicker';
import { Panda } from '../components/characters';
import { Text } from '../components/Text';
import { StatsRow, TrophyRoom } from '../celebration/AchievementsPanel';
import { LevelBar } from '../celebration/LevelBar';
import { Button, ButtonTone, Press3D, useCardShape } from '../components/ui';
import { useThemeStyle } from '../appearance/store';
import type { Locale } from '../content/types';
import type { Progress } from '../state/progress';
import type { LineId } from '../content/lines';
import { passedLessons } from '../state/course';
import { currentHskLevel, LineMap } from './lines/LineHome';
import { MyLines } from './lines/MyLines';
import { COLORS, ThemeStyle, UI } from '../theme';

/**
 * AccountScreen is the Me tab. Signed-in learners see their profile and sync state on top;
 * everyone sees their learning lines and achievements; guests get the sign-up / sign-in form below them.
 */
export function AccountScreen(props: {
  progress: Progress;
  /** onLine switches the home screen to a line and goes there. */
  onLine: (line: LineId) => void;
  onGoals: (goals: readonly LineId[]) => void;
}) {
  const { account } = useAccount();
  const [mapOpen, setMapOpen] = useState(false);
  const passed = passedLessons(props.progress);
  const locale = props.progress.locale;
  const signedIn = account.status === AccountStatus.SignedIn;
  return (
    <View style={styles.flex}>
      <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
        <ProfileHero
          user={signedIn ? account.user : null}
          sync={signedIn ? account.sync : null}
          xp={props.progress.xp}
          locale={locale}
        />
        <StatsRow progress={props.progress} />
        <MyLines
          line={props.progress.line}
          goals={props.progress.goals}
          locale={locale}
          onGoals={props.onGoals}
          onOpen={props.onLine}
          onMap={() => setMapOpen(true)}
        />
        <ThemePicker locale={locale} />
        <TrophyRoom progress={props.progress} />
        {signedIn && <ProfileActions locale={locale} />}
        {account.status === AccountStatus.Guest && <AuthForm locale={locale} />}
        {account.status === AccountStatus.Loading && (
          <View style={styles.center}>
            <ActivityIndicator color={COLORS.red} size="large" />
            <Text style={styles.muted}>{at(locale, 'loading')}</Text>
          </View>
        )}
        <BrandSignature />
      </ScrollView>
      {mapOpen && (
        <LineMap
          line={props.progress.line}
          hskLevel={currentHskLevel(passed)}
          completed={passed}
          locale={locale}
          onClose={() => setMapOpen(false)}
          onSelect={props.onLine}
        />
      )}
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

  const cardShape = useCardShape();
  return (
    <View style={[styles.card, cardShape]}>
      <View style={styles.heroText}>
        <Text style={styles.title}>{at(locale, heading.title)}</Text>
        <Text style={styles.hint}>{at(locale, heading.hint)}</Text>
      </View>

      {form.mode !== FormMode.Reset && accounts.googleAvailable && (
        <>
          <Press3D
            label={at(locale, 'google')}
            onPress={() => run(() => accounts.signInWithGoogle())}
            disabled={form.busy}
            bg={UI.surface}
            edge={UI.lineEdge}
          >
            <View style={styles.google}>
              <GoogleMark />
              <Text style={styles.googleText}>{at(locale, 'google')}</Text>
            </View>
          </Press3D>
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
      {form.mode !== FormMode.Reset && (
        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder={at(locale, form.mode === FormMode.SignUp ? 'password' : 'passwordPlain')}
          placeholderTextColor={UI.muted}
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
    </View>
  );
}

function Link(props: { label: string; onPress: () => void; quiet?: boolean }) {
  return (
    <Pressable accessibilityRole="button" onPress={props.onPress} hitSlop={8}>
      <Text style={[styles.link, props.quiet && { color: UI.muted }]}>{props.label}</Text>
    </Pressable>
  );
}

const SYNC_LOOK: Record<SyncState, { key: AccountStringKey; bg: string; ink: string }> = {
  synced: { key: 'synced', bg: UI.goodSoft, ink: COLORS.jadeEdge },
  syncing: { key: 'syncing', bg: UI.skySoft, ink: COLORS.skyEdge },
  offline: { key: 'offline', bg: UI.goldSoft, ink: COLORS.goldEdge },
};

/**
 * ProfileHero tops the Me tab: a coloured banner, the learner's avatar (the panda
 * for guests), name, sync state and the bar toward their next level.
 */
function ProfileHero(props: { user: AccountUser | null; sync: SyncState | null; xp: number; locale: Locale }) {
  const { locale, user, sync } = props;
  const name = user?.name ?? user?.email?.split('@')[0] ?? at(locale, 'learner');
  const look = sync ? SYNC_LOOK[sync] : null;
  // The refined look keeps the banner as a plain tint: no bubbles, no watermark, no gold coin avatar.
  const refined = useThemeStyle() === ThemeStyle.Refined;
  return (
    <View style={[styles.hero, useCardShape()]}>
      {refined ? (
        <View style={[styles.banner, styles.bannerQuiet]} />
      ) : (
        <View style={styles.banner}>
          <View style={[styles.bubble, styles.bubbleBig]} />
          <View style={[styles.bubble, styles.bubbleSmall]} />
          <Text style={styles.bannerGlyph}>学</Text>
        </View>
      )}
      <View style={styles.heroBody}>
        <View style={[styles.avatar, refined && styles.avatarQuiet]}>
          {user ? (
            <Text style={[styles.avatarText, refined && { color: UI.primaryEdge }]}>{name.slice(0, 1).toUpperCase()}</Text>
          ) : (
            <Panda size={62} mood="happy" />
          )}
        </View>
        <View style={[styles.heroText, styles.heroNames]}>
          <Text style={styles.title} numberOfLines={1}>
            {name}
          </Text>
          {user?.email && (
            <Text style={styles.muted} numberOfLines={1}>
              {user.email}
            </Text>
          )}
          {look && sync && (
            <View style={[styles.sync, { backgroundColor: look.bg }]}>
              <Text style={[styles.syncText, { color: look.ink }]}>
                {sync === SyncState.Synced ? '✓ ' : ''}
                {at(locale, look.key)}
              </Text>
            </View>
          )}
          {!user && <Text style={styles.muted}>{at(locale, 'saveTitle')}</Text>}
        </View>
      </View>
      <View style={styles.heroLevel}>
        <LevelBar xp={props.xp} locale={locale} />
      </View>
    </View>
  );
}

/** ProfileActions holds sign-out and account deletion, kept below the achievements. */
function ProfileActions(props: { locale: Locale }) {
  const { locale } = props;
  const [confirmDelete, setConfirmDelete] = useState<{ busy: boolean; error: AuthError | null } | null>(null);

  const deleteForever = async () => {
    setConfirmDelete({ busy: true, error: null });
    const result = await accounts.deleteAccount(locale);
    if (!result.ok) setConfirmDelete({ busy: false, error: result.error });
  };

  const cardShape = useCardShape();
  return (
    <View style={[styles.card, cardShape]}>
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
  flex: { flex: 1 },
  center: { alignItems: 'center', justifyContent: 'center', gap: 12, paddingVertical: 24 },
  section: { gap: 12 },
  page: { padding: 16, paddingBottom: 28, gap: 14, maxWidth: 480, width: '100%', alignSelf: 'center' },
  card: {
    gap: 12,
    padding: 16,
    borderRadius: 22,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: UI.line,
    backgroundColor: UI.surface,
  },
  hero: {
    borderRadius: 24,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: UI.line,
    backgroundColor: UI.surface,
    overflow: 'hidden',
  },
  banner: { height: 76, backgroundColor: UI.primary, overflow: 'hidden' },
  bannerQuiet: { height: 64, backgroundColor: UI.primarySoft },
  bubble: { position: 'absolute', borderRadius: 999, backgroundColor: 'rgba(255,255,255,.14)' },
  bubbleBig: { width: 150, height: 150, right: -30, top: -70 },
  bubbleSmall: { width: 70, height: 70, left: 40, top: 30 },
  bannerGlyph: { position: 'absolute', right: 22, top: 6, fontSize: 52, fontWeight: '900', color: 'rgba(255,255,255,.22)' },
  heroBody: { flexDirection: 'row', alignItems: 'flex-start', gap: 14, paddingHorizontal: 16, marginTop: -40 },
  heroLevel: { padding: 16, paddingTop: 12 },
  heroText: { flex: 1, gap: 3 },
  heroNames: { marginTop: 44 },
  title: { fontSize: 22, fontWeight: '900' },
  hint: { fontSize: 14, lineHeight: 19, color: UI.muted, fontWeight: '600' },
  muted: { fontSize: 14, color: UI.muted, fontWeight: '600' },
  google: { height: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  googleText: { fontSize: 16, fontWeight: '800' },
  orRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  rule: { flex: 1, height: 2, backgroundColor: UI.line },
  or: { fontSize: 13, fontWeight: '800', color: UI.muted, textTransform: 'uppercase' },
  input: {
    height: 50,
    borderWidth: 2,
    borderColor: UI.line,
    borderRadius: 14,
    backgroundColor: UI.bg,
    paddingHorizontal: 14,
    fontSize: 16,
    fontWeight: '600',
    color: UI.ink,
    fontFamily: 'Nunito, system-ui, sans-serif',
  },
  notice: { fontSize: 14, fontWeight: '700', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10 },
  noticeOk: { color: COLORS.jadeEdge, backgroundColor: UI.goodSoft },
  noticeBad: { color: COLORS.badEdge, backgroundColor: UI.badSoft },
  links: { alignItems: 'center', gap: 12, paddingTop: 4 },
  link: { fontSize: 15, fontWeight: '800', color: COLORS.sky },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.gold,
    borderWidth: 4,
    borderColor: UI.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarQuiet: { backgroundColor: UI.primarySoft },
  avatarText: { fontSize: 34, fontWeight: '900', color: '#6B4300' },
  sync: { alignSelf: 'flex-start', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3, marginTop: 2 },
  syncText: { fontSize: 12, fontWeight: '800' },
  danger: { gap: 10, padding: 14, borderRadius: 16, backgroundColor: UI.badSoft },
  dangerText: { fontSize: 14, fontWeight: '700', color: COLORS.badEdge },
});
