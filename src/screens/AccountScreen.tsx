import { useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { accounts, AccountStatus, SyncState, useAccount, type AccountUser, type AuthError } from '../account/account';
import { at, errorText, type AccountStringKey } from '../account/strings';
import { AuthMode, AuthSheet, BottomSheet, Link } from './account/AuthPanel';
import { BrandSignature } from '../brand/Brand';
import { ThemePicker } from '../appearance/ThemePicker';
import { Panda } from '../components/characters';
import { Text } from '../components/Text';
import { StatsRow, TrophyRoom } from '../celebration/AchievementsPanel';
import { LevelBar } from '../celebration/LevelBar';
import { Button, ButtonTone, useCardShape } from '../components/ui';
import { useThemeStyle } from '../appearance/store';
import type { Locale } from '../content/types';
import type { Progress } from '../state/progress';
import type { LineId } from '../content/lines';
import { passedLessons } from '../state/course';
import { currentHskLevel, LineMap } from './lines/LineHome';
import { MyLines } from './lines/MyLines';
import { COLORS, ThemeStyle, UI } from '../theme';

/** MeSheet is the sheet open over the Me tab: the sign-up / sign-in form, or a signed-in learner's account settings. */
type MeSheet = { kind: 'auth'; mode: AuthMode } | { kind: 'settings' };

/**
 * AccountScreen is the Me tab. The account sits in the profile card on top: guests sign up or in
 * from there, signed-in learners see their sync state and open settings from the gear. Below it
 * everyone sees their numbers, learning lines, appearance and achievements.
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
  const user = account.status === AccountStatus.SignedIn ? account.user : null;
  const [sheet, setSheet] = useState<MeSheet | null>(null);
  return (
    <View style={styles.flex}>
      <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
        {account.status === AccountStatus.Loading ? (
          <View style={styles.center}>
            <ActivityIndicator color={UI.primary} size="large" />
            <Text style={styles.muted}>{at(locale, 'loading')}</Text>
          </View>
        ) : (
          <ProfileHero
            user={user}
            sync={account.status === AccountStatus.SignedIn ? account.sync : null}
            xp={props.progress.xp}
            locale={locale}
            onAuth={(mode) => setSheet({ kind: 'auth', mode })}
            onSettings={() => setSheet({ kind: 'settings' })}
          />
        )}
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
        <BrandSignature />
      </ScrollView>
      {/* The sign-in sheet closes itself by disappearing once someone is signed in; settings need someone signed in. */}
      {sheet?.kind === 'auth' && !user && (
        <AuthSheet key={sheet.mode} locale={locale} initial={sheet.mode} onClose={() => setSheet(null)} />
      )}
      {sheet?.kind === 'settings' && user && <AccountSheet locale={locale} user={user} onClose={() => setSheet(null)} />}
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

const SYNC_LOOK: Record<SyncState, { key: AccountStringKey; bg: string; ink: string }> = {
  synced: { key: 'synced', bg: UI.goodSoft, ink: COLORS.jadeEdge },
  syncing: { key: 'syncing', bg: UI.skySoft, ink: COLORS.skyEdge },
  offline: { key: 'offline', bg: UI.goldSoft, ink: COLORS.goldEdge },
};

/**
 * ProfileHero tops the Me tab and is where the account lives. A guest sees a blank avatar, a note
 * that progress stays on this device, and Sign up / Sign in right under it. A signed-in learner sees
 * their avatar, name, email and sync state, with the account settings behind the gear.
 */
function ProfileHero(props: {
  user: AccountUser | null;
  sync: SyncState | null;
  xp: number;
  locale: Locale;
  onAuth: (mode: AuthMode) => void;
  onSettings: () => void;
}) {
  const { locale, user, sync } = props;
  const look = sync ? SYNC_LOOK[sync] : null;
  // The refined look keeps the card plain: no banner, bubbles or watermark, no gold coin avatar.
  const refined = useThemeStyle() === ThemeStyle.Refined;
  return (
    <View style={[styles.hero, useCardShape()]}>
      {!refined && (
        <View style={styles.banner}>
          <View style={[styles.bubble, styles.bubbleBig]} />
          <View style={[styles.bubble, styles.bubbleSmall]} />
          <Text style={styles.bannerGlyph}>学</Text>
        </View>
      )}
      <View style={[styles.heroBody, !refined && styles.heroBodyUnderBanner]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={at(locale, user ? 'accountTitle' : 'signUp')}
          onPress={() => (user ? props.onSettings() : props.onAuth(AuthMode.SignUp))}
          style={[styles.avatar, refined && styles.avatarQuiet, !refined && styles.avatarRing]}
        >
          {user ? (
            <Text style={[styles.avatarText, refined && { color: UI.primaryEdge }]}>
              {displayName(user, locale).slice(0, 1).toUpperCase()}
            </Text>
          ) : refined ? (
            <GuestMark />
          ) : (
            <Panda size={56} mood="happy" />
          )}
          {!user && (
            <View style={styles.avatarPlus}>
              <Text style={styles.avatarPlusText}>+</Text>
            </View>
          )}
        </Pressable>
        <View style={[styles.heroText, !refined && styles.heroNamesUnderBanner]}>
          <Text style={styles.title} numberOfLines={1}>
            {user ? displayName(user, locale) : at(locale, 'guest')}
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
          {!user && (
            <View style={styles.localNote}>
              <View style={styles.localDot} />
              <Text style={styles.localText}>{at(locale, 'guestNote')}</Text>
            </View>
          )}
        </View>
        {user && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={at(locale, 'accountTitle')}
            onPress={props.onSettings}
            hitSlop={8}
            style={styles.gear}
          >
            <GearMark />
          </Pressable>
        )}
      </View>
      {!user && (
        <View style={styles.authRow}>
          <View style={styles.flex}>
            <Button label={at(locale, 'signUp')} onPress={() => props.onAuth(AuthMode.SignUp)} />
          </View>
          <View style={styles.flex}>
            <Button label={at(locale, 'signIn')} tone={ButtonTone.Quiet} onPress={() => props.onAuth(AuthMode.SignIn)} />
          </View>
        </View>
      )}
      <View style={styles.heroLevel}>
        <LevelBar xp={props.xp} locale={locale} />
      </View>
    </View>
  );
}

const displayName = (user: AccountUser, locale: Locale) => user.name ?? user.email?.split('@')[0] ?? at(locale, 'learner');

/** AccountSheet holds the signed-in learner's account settings: who they are signed in as, sign-out and account deletion. */
function AccountSheet(props: { locale: Locale; user: AccountUser; onClose: () => void }) {
  const { locale } = props;
  const [confirmDelete, setConfirmDelete] = useState<{ busy: boolean; error: AuthError | null } | null>(null);

  const deleteForever = async () => {
    setConfirmDelete({ busy: true, error: null });
    const result = await accounts.deleteAccount(locale);
    if (result.ok) return props.onClose();
    setConfirmDelete({ busy: false, error: result.error });
  };

  return (
    <BottomSheet locale={locale} onClose={props.onClose}>
      <Text style={styles.title} accessibilityRole="header">
        {at(locale, 'accountTitle')}
      </Text>
      <View style={styles.whoBox}>
        <Text style={styles.muted}>{at(locale, 'signedInAs')}</Text>
        <Text style={styles.who} numberOfLines={1}>
          {props.user.email ?? displayName(props.user, locale)}
        </Text>
      </View>
      <Button
        label={at(locale, 'signOut')}
        tone={ButtonTone.Quiet}
        onPress={() => {
          props.onClose();
          void accounts.signOut(locale);
        }}
      />
      {confirmDelete ? (
        <View style={styles.danger}>
          <Text style={styles.dangerText}>{at(locale, 'deleteWarning')}</Text>
          {confirmDelete.error && <Text style={styles.dangerText}>{errorText(locale, confirmDelete.error)}</Text>}
          <Button label={at(locale, 'deleteConfirm')} tone={ButtonTone.Bad} disabled={confirmDelete.busy} onPress={deleteForever} />
          <View style={styles.links}>
            <Link label={at(locale, 'cancel')} tone="muted" onPress={() => setConfirmDelete(null)} />
          </View>
        </View>
      ) : (
        <View style={styles.links}>
          <Link label={at(locale, 'deleteAccount')} tone="bad" onPress={() => setConfirmDelete({ busy: false, error: null })} />
        </View>
      )}
    </BottomSheet>
  );
}

/** GuestMark is the blank head-and-shoulders a guest's avatar shows until they have an account. */
function GuestMark() {
  return (
    <Svg width={34} height={34} viewBox="0 0 24 24">
      <Path
        d="M12 12.5a4 4 0 100-8 4 4 0 000 8zM4.5 20.5c.8-3.6 3.8-5.5 7.5-5.5s6.7 1.9 7.5 5.5"
        stroke={UI.muted}
        strokeWidth={1.7}
        fill="none"
        strokeLinecap="round"
      />
    </Svg>
  );
}

function GearMark() {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24">
      <Path
        d="M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"
        stroke={UI.muted}
        strokeWidth={1.6}
        fill="none"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  center: { alignItems: 'center', justifyContent: 'center', gap: 12, paddingVertical: 24 },
  page: { padding: 16, paddingBottom: 28, gap: 14, maxWidth: 480, width: '100%', alignSelf: 'center' },
  hero: {
    borderRadius: 24,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: UI.line,
    backgroundColor: UI.surface,
    overflow: 'hidden',
  },
  banner: { height: 76, backgroundColor: UI.primary, overflow: 'hidden' },
  bubble: { position: 'absolute', borderRadius: 999, backgroundColor: 'rgba(255,255,255,.14)' },
  bubbleBig: { width: 150, height: 150, right: -30, top: -70 },
  bubbleSmall: { width: 70, height: 70, left: 40, top: 30 },
  bannerGlyph: { position: 'absolute', right: 22, top: 6, fontSize: 52, fontWeight: '900', color: 'rgba(255,255,255,.22)' },
  heroBody: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 16, paddingTop: 16 },
  heroBodyUnderBanner: { alignItems: 'flex-start', marginTop: -40, paddingTop: 0 },
  heroNamesUnderBanner: { marginTop: 44 },
  heroLevel: { padding: 16, paddingTop: 12 },
  heroText: { flex: 1, gap: 3 },
  title: { fontSize: 22, fontWeight: '800', color: UI.ink },
  muted: { fontSize: 14, color: UI.muted },
  avatar: { width: 68, height: 68, borderRadius: 34, backgroundColor: COLORS.gold, alignItems: 'center', justifyContent: 'center' },
  avatarRing: { width: 80, height: 80, borderRadius: 40, borderWidth: 4, borderColor: UI.surface },
  avatarQuiet: { backgroundColor: UI.primarySoft },
  avatarText: { fontSize: 30, fontWeight: '800', color: '#6B4300' },
  avatarPlus: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: UI.primary,
    borderWidth: 2,
    borderColor: UI.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarPlusText: { color: '#fff', fontSize: 16, lineHeight: 18, fontWeight: '800' },
  localNote: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  localDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: COLORS.gold },
  localText: { flex: 1, fontSize: 13, lineHeight: 18, color: UI.muted },
  gear: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', alignSelf: 'flex-start', marginTop: 2 },
  authRow: { flexDirection: 'row', gap: 10, paddingHorizontal: 16, paddingTop: 14 },
  sync: { alignSelf: 'flex-start', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3, marginTop: 2 },
  syncText: { fontSize: 12, fontWeight: '700' },
  whoBox: { gap: 2, padding: 14, borderRadius: 12, borderWidth: 1, borderColor: UI.line, backgroundColor: UI.surface },
  who: { fontSize: 16, fontWeight: '700', color: UI.ink },
  links: { alignItems: 'center', gap: 12, paddingTop: 4 },
  danger: { gap: 10, padding: 14, borderRadius: 16, backgroundColor: UI.badSoft },
  dangerText: { fontSize: 14, fontWeight: '600', color: COLORS.badEdge },
});
