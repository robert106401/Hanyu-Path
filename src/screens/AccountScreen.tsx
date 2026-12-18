import { useRef, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { accounts, AccountStatus, SyncState, useAccount, type AccountUser, type AuthError } from '../account/account';
import { at, errorText, type AccountStringKey } from '../account/strings';
import { AuthSheet, BottomSheet, Link } from './account/AuthPanel';
import { GuestMark } from './account/AccountAvatar';
import { PageTop } from '../components/PageTop';
import { BrandGlyph, BrandSignature } from '../brand/Brand';
import { ThemePicker, useAppearanceSummary } from '../appearance/ThemePicker';
import { APPEARANCE_STRINGS } from '../appearance/themes';
import { Panda } from '../components/characters';
import { Text } from '../components/Text';
import { AchievementsCard, StatsRow, TrophyRoom } from '../celebration/AchievementsPanel';
import { ct } from '../celebration/strings';
import { MenuGroup, MenuRow } from '../components/MenuList';
import { LocaleSwitch } from '../components/LocaleSwitch';

import { LevelBar } from '../celebration/LevelBar';
import { Button, ButtonTone, useCardShape } from '../components/ui';
import { useThemeStyle } from '../appearance/store';
import type { Gloss, Locale } from '../content/types';
import type { Progress } from '../state/progress';
import type { LineId } from '../content/lines';
import { passedLessons } from '../state/course';
import type { Moment } from '../state/achievements';
import { ReleaseNotes, RELEASE_COPY, releaseRowDetail } from '../release/ReleaseNotes';
import { TESTING_TITLE, TestTools } from './account/TestTools';
import { MEMBERSHIP_ROW_DETAIL, MEMBERSHIP_TITLE, MembershipPage } from './account/MembershipPage';
import { startOver, TAPS_TO_UNLOCK, unlockTestTools, useTestToolsUnlocked } from '../state/testTools';
import { currentHskLevel, LineMap, MapButton } from './lines/LineHome';
import { linesSummary, MY_LINES_TITLE, MyLines } from './lines/MyLines';
import { COLORS, ThemeStyle, UI, RADIUS, SPACE } from '../theme';
import { InviteSheet, PeopleMark } from '../sharing/InviteSheet';
import { st } from '../sharing/strings';
import { usageData, useUsageDataEnabled } from '../analytics/usageData';
import { PRIVACY_COPY, privacyRowDetail, PrivacyPage } from './account/PrivacyPage';
import { EventName } from '../analytics/events';
import { Toggle } from '../components/Toggle';

/** LANGUAGE_COPY names Me's language row: the interface language moved here from Learn's top bar (Hui 12-18, L1). */
const LANGUAGE_COPY = {
  title: { en: 'App language', id: 'Bahasa aplikasi' },
  detail: { en: 'Menus and meanings', id: 'Menu dan arti kata' },
} as const satisfies Record<string, Gloss>;

/** MeSheet is the sheet open over the Me tab: the sign-up / sign-in form, a signed-in learner's account settings, or inviting friends. */
const MeSheet = { Auth: 'auth', Settings: 'settings', Invite: 'invite', StartOver: 'startOver' } as const;
type MeSheet = (typeof MeSheet)[keyof typeof MeSheet];

/** MePage is the part of Me on screen: the overview, or one of the topics its rows open. */
const MePage = {
  Overview: 'overview',
  Membership: 'membership',
  Achievements: 'achievements',
  Lines: 'lines',
  Appearance: 'appearance',
  Release: 'release',
  Privacy: 'privacy',
  Testing: 'testing',
} as const;
type MePage = (typeof MePage)[keyof typeof MePage];

/** PAGE_TITLE names each Me page in the top row, beside its back arrow. */
const PAGE_TITLE: Record<MePage, (locale: Locale) => string> = {
  overview: (l) => at(l, 'tabMe'),
  membership: (l) => MEMBERSHIP_TITLE[l],
  achievements: (l) => ct(l, 'achievements'),
  lines: (l) => MY_LINES_TITLE[l],
  appearance: (l) => APPEARANCE_STRINGS.title[l],
  release: (l) => RELEASE_COPY.title[l],
  privacy: (l) => PRIVACY_COPY.title[l],
  testing: (l) => TESTING_TITLE[l],
};

/**
 * AccountScreen is the Me page, opened from the avatar and stats at the head of the home screen,
 * with a back arrow home. The overview fits on about one screen: the profile card (where the
 * account lives), the headline numbers, a short achievements card, and a menu of rows for the
 * learning lines, inviting friends and appearance. Each of those opens its own page or sheet,
 * whose back arrow returns to the overview.
 */
export function AccountScreen(props: {
  progress: Progress;
  /** onLine switches the home screen to a line and goes there. */
  onLine: (line: LineId) => void;
  onGoals: (goals: readonly LineId[]) => void;
  /** onBack returns to the home screen, whose avatar and stats opened Me. */
  onBack: () => void;
  /** onShared records that the learner sent an invitation, for the first-share badge. */
  onShared: () => void;
  /** onFriends saves how many friends have joined through the learner's link. */
  onFriends: (count: number) => void;
  /** onHideProgress keeps an invited learner's progress out of (or back in) their inviter's list. */
  onHideProgress: (hidden: boolean) => void;
  /** onTestProgress swaps in progress built by the hidden testing tools. */
  onTestProgress: (progress: Progress) => void;
  /** onLocale changes the interface language from Me's App language row. */
  onLocale: (locale: Locale) => void;
  /** onCelebrate plays celebration screens from the testing tools. */
  onCelebrate: (moments: readonly Moment[]) => void;
}) {
  const { account } = useAccount();
  const [mapOpen, setMapOpen] = useState(false);
  const [page, setPageState] = useState<MePage>(MePage.Overview);
  // Me's pages are counted as views, like tabs (docs/analytics.md).
  const setPage = (next: MePage) => {
    // Going back to the overview is timed but not counted as a view again.
    if (next === MePage.Overview) usageData.enterScreen('me');
    else usageData.track({ name: EventName.View, item: `me.${next}` });
    setPageState(next);
  };
  const passed = passedLessons(props.progress);
  const { locale, line, goals } = props.progress;
  const user = account.status === AccountStatus.SignedIn ? account.user : null;
  const [sheet, setSheet] = useState<MeSheet | null>(null);
  const appearance = useAppearanceSummary(locale);
  const friends = props.progress.feats.friends;
  const testTools = useTestToolsUnlocked();
  const usageOn = useUsageDataEnabled();
  const taps = useRef({ count: 0, at: 0 });
  const tapSignature = () => {
    const now = Date.now();
    taps.current = { count: now - taps.current.at < 1000 ? taps.current.count + 1 : 1, at: now };
    if (taps.current.count >= TAPS_TO_UNLOCK) unlockTestTools();
  };
  return (
    <View style={styles.flex}>
      <PageTop
        locale={locale}
        title={PAGE_TITLE[page](locale)}
        onBack={page === MePage.Overview ? props.onBack : () => setPage(MePage.Overview)}
        right={page === MePage.Lines ? <MapButton locale={locale} onPress={() => setMapOpen(true)} /> : undefined}
      />
      <ScrollView key={page} contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
        {page === MePage.Overview && (
          <>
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
                onAuth={() => setSheet(MeSheet.Auth)}
                onSettings={() => setSheet(MeSheet.Settings)}
              />
            )}
            <StatsRow progress={props.progress} />
            <AchievementsCard progress={props.progress} onOpen={() => setPage(MePage.Achievements)} />
            <MenuGroup>
              <MenuRow
                first
                icon={<TicketMark />}
                title={MEMBERSHIP_TITLE[locale]}
                detail={MEMBERSHIP_ROW_DETAIL[locale]}
                onPress={() => setPage(MePage.Membership)}
              />
              <MenuRow
                icon={<BrandGlyph size={18} />}
                title={MY_LINES_TITLE[locale]}
                detail={linesSummary(line, goals, locale)}
                onPress={() => setPage(MePage.Lines)}
              />
              <MenuRow
                icon={<PeopleMark />}
                title={st(locale, 'inviteRow')}
                detail={friends > 0 ? st(locale, 'inviteRowJoined', { n: friends }) : st(locale, 'inviteRowSub')}
                onPress={() => setSheet(MeSheet.Invite)}
              />
              {appearance && (
                <MenuRow
                  icon={<PaletteMark />}
                  title={APPEARANCE_STRINGS.title[locale]}
                  detail={appearance}
                  onPress={() => setPage(MePage.Appearance)}
                />
              )}
            </MenuGroup>
            <MenuGroup>
              <MenuRow
                first
                icon={<GlobeMark />}
                title={LANGUAGE_COPY.title[locale]}
                detail={LANGUAGE_COPY.detail[locale]}
                trailing={<LocaleSwitch locale={locale} onLocale={props.onLocale} />}
              />
              <MenuRow
                icon={<InfoMark />}
                title={RELEASE_COPY.title[locale]}
                detail={releaseRowDetail(locale)}
                onPress={() => setPage(MePage.Release)}
              />
              <MenuRow
                icon={<ShieldMark />}
                title={PRIVACY_COPY.title[locale]}
                detail={privacyRowDetail(usageOn, locale)}
                onPress={() => setPage(MePage.Privacy)}
              />
            </MenuGroup>
            {testTools && (
              <MenuGroup>
                <MenuRow
                  first
                  icon={<WrenchMark />}
                  title={TEST_COPY.row[locale]}
                  detail={TEST_COPY.rowDetail[locale]}
                  onPress={() => setPage(MePage.Testing)}
                />
              </MenuGroup>
            )}
            {/* Tapping the signature a few times in a row reveals the testing tools. */}
            <Pressable accessibilityElementsHidden onPress={tapSignature} style={styles.signature}>
              <BrandSignature />
            </Pressable>
          </>
        )}
        {page === MePage.Membership && (
          <MembershipPage
            locale={locale}
            signedIn={user !== null}
            onSignIn={() => setSheet(MeSheet.Auth)}
            onInvite={() => setSheet(MeSheet.Invite)}
          />
        )}
        {page === MePage.Achievements && (
          <TrophyRoom progress={props.progress} />
        )}
        {page === MePage.Lines && (
          <MyLines line={line} goals={goals} locale={locale} onGoals={props.onGoals} onOpen={props.onLine} />
        )}
        {page === MePage.Appearance && <ThemePicker locale={locale} />}
        {page === MePage.Release && <ReleaseNotes locale={locale} />}
        {page === MePage.Privacy && <PrivacyPage locale={locale} />}
        {page === MePage.Testing && (
          <TestTools
            progress={props.progress}
            signedIn={user !== null}
            onProgress={props.onTestProgress}
            onCelebrate={props.onCelebrate}
            onStartOver={() => setSheet(MeSheet.StartOver)}
            onHidden={() => setPage(MePage.Overview)}
          />
        )}
      </ScrollView>
      {/* The sign-in sheet closes itself by disappearing once someone is signed in; settings need someone signed in. */}
      {sheet === MeSheet.Auth && !user && <AuthSheet locale={locale} google onClose={() => setSheet(null)} />}
      {sheet === MeSheet.Settings && user && (
        <AccountSheet
          locale={locale}
          user={user}
          referral={props.progress.referral}
          onHideProgress={props.onHideProgress}
          onClose={() => setSheet(null)}
        />
      )}
      {sheet === MeSheet.StartOver && <StartOverSheet locale={locale} signedIn={user !== null} onClose={() => setSheet(null)} />}
      {sheet === MeSheet.Invite && (
        <InviteSheet
          progress={props.progress}
          user={user}
          onSignIn={() => setSheet(MeSheet.Auth)}
          onShared={props.onShared}
          onFriends={props.onFriends}
          onClose={() => setSheet(null)}
        />
      )}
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
  synced: { key: 'synced', bg: UI.goodSoft, ink: UI.goodInk },
  syncing: { key: 'syncing', bg: UI.skySoft, ink: COLORS.skyEdge },
  offline: { key: 'offline', bg: UI.goldSoft, ink: COLORS.goldEdge },
};

/**
 * ProfileHero tops the Me tab and is where the account lives. A guest sees a blank avatar, a note
 * that progress stays on this device, and the whole row opens sign-in. A signed-in learner sees
 * their avatar, name, email and sync state, with the row (and its gear) opening account settings.
 */
function ProfileHero(props: {
  user: AccountUser | null;
  sync: SyncState | null;
  xp: number;
  locale: Locale;
  onAuth: () => void;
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
      {/* The whole row is the account button: a guest signs in from it, a signed-in learner opens settings. */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={at(locale, user ? 'accountTitle' : 'authCta')}
        onPress={user ? props.onSettings : props.onAuth}
        style={({ pressed }) => [styles.heroBody, !refined && styles.heroBodyUnderBanner, pressed && styles.pressed]}
      >
        <View style={[styles.avatar, refined && styles.avatarQuiet, !refined && styles.avatarRing]}>
          {user ? (
            <Text style={[styles.avatarText, refined && { color: UI.primaryInk }]}>
              {displayName(user, locale).slice(0, 1).toUpperCase()}
            </Text>
          ) : refined ? (
            <GuestMark size={34} />
          ) : (
            <Panda size={56} mood="happy" />
          )}
          {!user && (
            <View style={styles.avatarPlus}>
              <Text style={styles.avatarPlusText}>+</Text>
            </View>
          )}
        </View>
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
            <>
              <Text style={styles.authHint}>{at(locale, 'authCta')}</Text>
              <View style={styles.localNote}>
                <View style={styles.localDot} />
                <Text style={styles.localText}>{at(locale, 'guestNote')}</Text>
              </View>
            </>
          )}
        </View>
        <View style={[styles.gear, !user && styles.centered]}>{user ? <GearMark /> : <ChevronMark />}</View>
      </Pressable>
      <View style={styles.heroLevel}>
        <LevelBar xp={props.xp} locale={locale} />
      </View>
    </View>
  );
}

const displayName = (user: AccountUser, locale: Locale) => user.name ?? user.email?.split('@')[0] ?? at(locale, 'learner');

/** AccountSheet holds the signed-in learner's account settings: who they are signed in as, sign-out and account deletion. */
function AccountSheet(props: {
  locale: Locale;
  user: AccountUser;
  referral: Progress['referral'];
  onHideProgress: (hidden: boolean) => void;
  onClose: () => void;
}) {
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
      {/* Only a learner who came through a friend's link has someone to show their progress to. */}
      {props.referral && (
        <View style={styles.toggle}>
          <Text style={styles.toggleText}>{st(locale, 'shareMine')}</Text>
          <Toggle value={!props.referral.hidden} onChange={(on) => props.onHideProgress(!on)} label={st(locale, 'shareMine')} />
        </View>
      )}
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


/** TEST_COPY is the wording of the hidden testing tools on Me. */
const TEST_COPY = {
  row: { en: 'Testing tools', id: 'Alat uji coba' },
  rowDetail: { en: 'Progress presets, celebrations, start over', id: 'Preset kemajuan, perayaan, mulai dari awal' },
  title: { en: 'Start over on this device?', id: 'Mulai dari awal di perangkat ini?' },
  body: {
    en: 'This removes your progress, settings and choices saved on this device, signs you out, and opens the app as if for the first time.',
    id: 'Ini menghapus kemajuan, pengaturan, dan pilihan yang tersimpan di perangkat ini, mengeluarkanmu dari akun, lalu membuka aplikasi seperti pertama kali.',
  },
  cloud: {
    en: 'Your account and its synced progress are not deleted. Sign in again to get them back.',
    id: 'Akun dan kemajuan yang tersinkron tidak dihapus. Masuk lagi untuk mendapatkannya kembali.',
  },
  guest: {
    en: 'You are a guest, so this progress cannot be recovered.',
    id: 'Kamu masih tamu, jadi kemajuan ini tidak bisa dikembalikan.',
  },
  confirm: { en: 'Clear and start over', id: 'Hapus dan mulai lagi' },
} satisfies Record<string, Gloss>;

/** StartOverSheet asks once more before the testing reset wipes this device and restarts the app. */
function StartOverSheet(props: { locale: Locale; signedIn: boolean; onClose: () => void }) {
  const { locale } = props;
  const [busy, setBusy] = useState(false);
  return (
    <BottomSheet locale={locale} onClose={props.onClose}>
      <Text style={styles.title} accessibilityRole="header">
        {TEST_COPY.title[locale]}
      </Text>
      <Text style={styles.sheetBody}>{TEST_COPY.body[locale]}</Text>
      <Text style={styles.sheetBody}>{(props.signedIn ? TEST_COPY.cloud : TEST_COPY.guest)[locale]}</Text>
      <Button
        label={TEST_COPY.confirm[locale]}
        tone={ButtonTone.Bad}
        disabled={busy}
        onPress={() => {
          setBusy(true);
          void startOver(locale, props.signedIn);
        }}
      />
      <View style={styles.links}>
        <Link label={at(locale, 'cancel')} tone="muted" onPress={props.onClose} />
      </View>
    </BottomSheet>
  );
}

/** WrenchMark is the testing tools row's icon. */
function WrenchMark() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24">
      <Path
        d="M14.7 6.3a4 4 0 005 5L21 13a6 6 0 01-7.6 1.4L6.5 21.3a2 2 0 01-2.8-2.8l6.9-6.9A6 6 0 0112 4l1.7-1.3a4 4 0 001 3.6z"
        stroke={UI.primaryEdge}
        strokeWidth={1.7}
        fill="none"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** TicketMark is the Membership row's icon: a ticket, as for a ride on the lines. */
function TicketMark() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24">
      <Path
        d="M4 7h16v3a2 2 0 000 4v3H4v-3a2 2 0 000-4V7z"
        stroke={UI.primaryEdge}
        strokeWidth={1.7}
        fill="none"
        strokeLinejoin="round"
      />
      <Path d="M14 7v10" stroke={UI.primaryEdge} strokeWidth={1.7} strokeDasharray="2 2" />
    </Svg>
  );
}

/** GlobeMark is the App language row's icon: a globe. */
function GlobeMark() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24">
      <Circle cx={12} cy={12} r={9} stroke={UI.primaryEdge} strokeWidth={1.7} fill="none" />
      <Path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3z" stroke={UI.primaryEdge} strokeWidth={1.5} strokeLinejoin="round" fill="none" />
    </Svg>
  );
}

/** InfoMark is the Software version row's icon: an "i" in a circle. */
function InfoMark() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24">
      <Circle cx={12} cy={12} r={9} stroke={UI.primaryEdge} strokeWidth={1.7} fill="none" />
      <Path d="M12 11v6M12 7.5v.01" stroke={UI.primaryEdge} strokeWidth={2} strokeLinecap="round" fill="none" />
    </Svg>
  );
}

/** ShieldMark is the Privacy row's icon: a shield with a tick. */
function ShieldMark() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24">
      <Path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z" stroke={UI.primaryEdge} strokeWidth={1.7} strokeLinejoin="round" fill="none" />
      <Path d="M8.8 12.2l2.2 2.2 4.2-4.4" stroke={UI.primaryEdge} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </Svg>
  );
}

/** PaletteMark is the Appearance row's icon: a painter's palette. */
function PaletteMark() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24">
      <Path
        d="M12 3a9 9 0 100 18c1.1 0 1.7-.8 1.7-1.6 0-.5-.2-.8-.4-1.1-.3-.3-.4-.6-.4-1 0-.9.7-1.5 1.6-1.5H16a5 5 0 005-5c0-4.3-4-7.8-9-7.8z"
        stroke={UI.primaryEdge}
        strokeWidth={1.7}
        fill="none"
        strokeLinejoin="round"
      />
      <Circle cx={7.5} cy={11.5} r={1.3} fill={UI.primaryEdge} />
      <Circle cx={10.5} cy={7.5} r={1.3} fill={UI.primaryEdge} />
      <Circle cx={15} cy={8} r={1.3} fill={UI.primaryEdge} />
    </Svg>
  );
}

function ChevronMark() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24">
      <Path d="M9 5l7 7-7 7" stroke={UI.muted} strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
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
  center: { alignItems: 'center', justifyContent: 'center', gap: SPACE.md, paddingVertical: SPACE.xxl },
  page: { padding: SPACE.lg, paddingBottom: 28, gap: 14, maxWidth: 480, width: '100%', alignSelf: 'center' },
  hero: {
    borderRadius: RADIUS.xxl,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: UI.line,
    backgroundColor: UI.surface,
    overflow: 'hidden',
  },
  banner: { height: 76, backgroundColor: UI.primary, overflow: 'hidden' },
  bubble: { position: 'absolute', borderRadius: RADIUS.pill, backgroundColor: 'rgba(255,255,255,.14)' },
  bubbleBig: { width: 150, height: 150, right: -30, top: -70 },
  bubbleSmall: { width: 70, height: 70, left: 40, top: 30 },
  bannerGlyph: { position: 'absolute', right: 22, top: 6, fontSize: 52, fontWeight: '900', color: 'rgba(255,255,255,.22)' },
  heroBody: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: SPACE.lg, paddingTop: SPACE.lg },
  heroBodyUnderBanner: { alignItems: 'flex-start', marginTop: -40, paddingTop: 0 },
  heroNamesUnderBanner: { marginTop: 44 },
  heroLevel: { padding: SPACE.lg, paddingTop: SPACE.md },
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
    borderRadius: RADIUS.md,
    backgroundColor: UI.primary,
    borderWidth: 2,
    borderColor: UI.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarPlusText: { color: '#fff', fontSize: 15, lineHeight: 18, fontWeight: '800' },
  localNote: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  localDot: { width: 7, height: 7, borderRadius: RADIUS.xs, backgroundColor: COLORS.gold },
  localText: { flex: 1, fontSize: 13, lineHeight: 18, color: UI.muted },
  gear: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', alignSelf: 'flex-start', marginTop: SPACE.xxs },
  authHint: { fontSize: 15, fontWeight: '700', color: UI.primaryInk },
  pressed: { opacity: 0.7 },
  centered: { alignSelf: 'center', marginTop: 0 },
  sync: { alignSelf: 'flex-start', borderRadius: RADIUS.pill, paddingHorizontal: 10, paddingVertical: 3, marginTop: SPACE.xxs },
  syncText: { fontSize: 13, fontWeight: '700' },
  whoBox: { gap: SPACE.xxs, padding: 14, borderRadius: RADIUS.md, borderWidth: 1, borderColor: UI.line, backgroundColor: UI.surface },
  who: { fontSize: 15, fontWeight: '700', color: UI.ink },
  links: { alignItems: 'center', gap: SPACE.md, paddingTop: SPACE.xs },
  signature: { alignItems: 'center', gap: SPACE.xxs },
  sheetBody: { fontSize: 15, lineHeight: 21, color: UI.ink },
  toggle: { flexDirection: 'row', alignItems: 'center', gap: SPACE.md, padding: 14, borderRadius: RADIUS.md, borderWidth: 1, borderColor: UI.line, backgroundColor: UI.surface },
  toggleText: { flex: 1, fontSize: 14, lineHeight: 20, color: UI.ink },
  danger: { gap: 10, padding: 14, borderRadius: RADIUS.lg, backgroundColor: UI.badSoft },
  dangerText: { fontSize: 14, fontWeight: '600', color: UI.badInk },
});
