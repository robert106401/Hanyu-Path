import { Suspense, use, useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { accounts, type AccountUser, type Friend } from '../account/account';
import { Text } from '../components/Text';
import { Button, ButtonTone, useCardShape } from '../components/ui';
import { LineId, LINES } from '../content/lines';
import type { Locale } from '../content/types';
import { BottomSheet, Link } from '../screens/account/AuthPanel';
import { canShareImages, copyLink, saveImage, sendToWhatsApp, shareImage, ShareOutcome } from '../share';
import { BADGES } from '../state/achievements';
import { localDay, type Progress } from '../state/progress';
import { COLORS, UI } from '../theme';
import { CardFormat, CardStyle, inviteCard, shareLink } from './card';
import { drawCard } from './render';
import { caption } from './ShareSheet';
import { st } from './strings';

/** FRIEND_BADGES are the badges earned by friends joining, in the order the sheet shows them. */
const FRIEND_BADGES = ['friends-1', 'friends-3', 'friends-10'].flatMap((id) => BADGES.filter((b) => b.id === id));

/**
 * InviteRow sits on the Me page under the learner's numbers. It opens the invite sheet and, once
 * friends have joined, says how many.
 */
export function InviteRow(props: { friends: number; locale: Locale; onPress: () => void }) {
  const { locale, friends } = props;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={props.onPress}
      style={({ pressed }) => [styles.row, useCardShape(), styles.rowTint, pressed && styles.pressed]}
    >
      <View style={styles.rowIcon}>
        <PeopleMark />
      </View>
      <View style={styles.flex}>
        <Text style={styles.rowTitle}>{st(locale, 'inviteRow')}</Text>
        <Text style={styles.rowSub} numberOfLines={1}>
          {friends > 0 ? st(locale, 'inviteRowJoined', { n: friends }) : st(locale, 'inviteRowSub')}
        </Text>
      </View>
      <Chevron />
    </Pressable>
  );
}

/** CardImage is the drawn invite card: the PNG to share and a URL the preview can show. */
type CardImage = { blob: Blob; uri: string } | null;

/**
 * InviteSheet is where a learner asks friends along. On top: their own invite card (where they
 * are on the line, and what the app gives a friend) with WhatsApp as the main way to send it.
 * Scrolling down: the friends who joined through their link and the badges that brings. A guest
 * can share too, but only a signed-in learner's link is counted.
 */
export function InviteSheet(props: {
  progress: Progress;
  user: AccountUser | null;
  onSignIn: () => void;
  onShared: () => void;
  onFriends: (count: number) => void;
  onClose: () => void;
}) {
  const { progress, user } = props;
  const locale = progress.locale;
  const [card] = useState(() => inviteCard(progress));
  const [image] = useState(() =>
    drawCard(card, CardFormat.Story, CardStyle.Route, locale, '').then((blob): CardImage => (blob ? { blob, uri: URL.createObjectURL(blob) } : null)),
  );
  // The list is fetched once per opening; a count above the one saved earns the friend badges.
  const [friends] = useState(() =>
    user
      ? accounts.friends().then(
          (list) => {
            if (list.length > progress.feats.friends) props.onFriends(list.length);
            return list;
          },
          () => null,
        )
      : null,
  );
  const [notice, setNotice] = useState<ShareOutcome | null>(null);
  const link = shareLink(null, '', user?.inviteCode ?? null);
  const text = caption(card, locale);
  const finish = (outcome: ShareOutcome) => {
    setNotice(outcome);
    if (outcome !== ShareOutcome.Failed && outcome !== ShareOutcome.Cancelled) props.onShared();
  };

  return (
    <BottomSheet locale={locale} onClose={props.onClose}>
      <Text style={styles.title} accessibilityRole="header">
        {st(locale, 'inviteTitle')}
      </Text>
      <Text style={styles.sub}>{st(locale, 'inviteSub')}</Text>
      <Suspense fallback={<Preview label={st(locale, 'drawing')} />}>
        <CardPreview promise={image} />
      </Suspense>
      <Button label={st(locale, 'sendWhatsApp')} onPress={() => finish(sendToWhatsApp(text, link))} />
      <View style={styles.pair}>
        <View style={styles.flex}>
          <Button label={st(locale, 'copyLink')} tone={ButtonTone.Quiet} onPress={async () => finish(await copyLink(link))} />
        </View>
        <View style={styles.flex}>
          <Button
            label={st(locale, 'more')}
            tone={ButtonTone.Quiet}
            onPress={async () => {
              const drawn = await image;
              if (!drawn) return finish(await copyLink(link));
              finish(canShareImages() ? await shareImage(drawn.blob, text, link) : saveImage(drawn.blob));
            }}
          />
        </View>
      </View>
      <Text style={styles.notice}>
        {notice === ShareOutcome.Copied ? st(locale, 'linkCopied') : notice === ShareOutcome.Saved ? st(locale, 'imageSaved') : ' '}
      </Text>

      <View style={styles.divider} />
      <Text style={styles.section}>{st(locale, 'joinedTitle')}</Text>
      {friends ? (
        <Suspense fallback={<Text style={styles.muted}>{st(locale, 'joinedLoading')}</Text>}>
          <Friends promise={friends} locale={locale} />
        </Suspense>
      ) : (
        <View style={styles.guest}>
          <Text style={styles.muted}>{st(locale, 'joinedGuest')}</Text>
          <Link label={st(locale, 'signInShort')} onPress={props.onSignIn} />
        </View>
      )}
      <Text style={styles.section}>{st(locale, 'badgesTitle')}</Text>
      <FriendBadges count={progress.feats.friends} locale={locale} />
    </BottomSheet>
  );
}

/** PREVIEW_HEIGHT is how tall the invite card stands in the sheet. */
const PREVIEW_HEIGHT = 300;

function CardPreview(props: { promise: Promise<CardImage> }) {
  const image = use(props.promise);
  return <Preview uri={image?.uri} />;
}

/** Preview shows the tall card on a soft panel, or an empty frame of the same size while it draws. */
function Preview(props: { uri?: string; label?: string }) {
  const frame = { height: PREVIEW_HEIGHT, width: (PREVIEW_HEIGHT * 9) / 16 };
  return (
    <View style={styles.panel}>
      {props.uri ? (
        <Image source={{ uri: props.uri }} style={[styles.card, frame]} accessibilityIgnoresInvertColors />
      ) : (
        <View style={[styles.card, styles.placeholder, frame]}>
          <Text style={styles.muted}>{props.label ?? ''}</Text>
        </View>
      )}
    </View>
  );
}

/** Friends lists who joined: one row per friend sharing their progress, and a line for those who keep it private. */
function Friends(props: { promise: Promise<readonly Friend[] | null>; locale: Locale }) {
  const { locale } = props;
  const list = use(props.promise);
  if (!list) return <Text style={styles.muted}>{st(locale, 'joinedOffline')}</Text>;
  if (list.length === 0) return <Text style={styles.muted}>{st(locale, 'joinedNone')}</Text>;
  const shown = list.flatMap((f) => (f.shown ? [f] : []));
  const hidden = list.length - shown.length;
  return (
    <>
      <Text style={styles.muted}>{list.length === 1 ? st(locale, 'joinedOne') : st(locale, 'joinedCount', { n: list.length })}</Text>
      {shown.length > 0 && (
        <View style={[styles.list, useCardShape()]}>
          {shown.map((f, i) => (
            <View key={i} style={[styles.friend, i > 0 && styles.friendLine]}>
              <View style={[styles.initial, { backgroundColor: lineSoft(f.line) }]}>
                <Text style={[styles.initialText, { color: lineColor(f.line) }]}>{f.initial || '·'}</Text>
              </View>
              <Text style={styles.friendText} numberOfLines={1}>
                {friendLine(f, locale)}
              </Text>
            </View>
          ))}
        </View>
      )}
      {hidden > 0 && <Text style={styles.muted}>{st(locale, 'joinedPrivate', { n: hidden })}</Text>}
      <Text style={styles.small}>{st(locale, 'joinedPrivacy')}</Text>
    </>
  );
}

const lineOf = (id: LineId) => LINES.find((l) => l.id === id);
const lineColor = (id: LineId) => lineOf(id)?.color ?? COLORS.red;
const lineSoft = (id: LineId) => lineOf(id)?.soft ?? UI.badSoft;

/** friendLine says where a friend is and whether they are keeping it up, e.g. "HSK 1 · 5-day streak". */
function friendLine(f: Extract<Friend, { shown: true }>, locale: Locale): string {
  const where = f.line === LineId.Hsk ? `HSK ${f.level}` : (lineOf(f.line)?.name[locale] ?? `HSK ${f.level}`);
  const today = localDay(new Date());
  const yesterday = localDay(new Date(Date.now() - 86_400_000));
  const pace =
    f.lastDay === today
      ? st(locale, 'friendToday')
      : f.lastDay === yesterday && f.streak > 1
        ? st(locale, 'friendStreak', { days: f.streak })
        : '';
  return pace ? `${where} · ${pace}` : where;
}

/** FriendBadges shows the three friend badges: earned ones in colour, the next one with how many friends to go. */
function FriendBadges(props: { count: number; locale: Locale }) {
  const { count, locale } = props;
  const shape = useCardShape();
  return (
    <View style={styles.badges}>
      {FRIEND_BADGES.map((b) => {
        const target = b.rule.kind === 'count' ? b.rule.target : 0;
        const earned = count >= target;
        return (
          <View key={b.id} style={[styles.badge, shape, !earned && styles.badgeLocked]}>
            <View style={[styles.medal, earned && styles.medalOn]}>
              <Text style={[styles.glyph, earned && styles.glyphOn]}>{b.glyph}</Text>
            </View>
            <Text style={styles.badgeName} numberOfLines={1}>
              {b.title[locale]}
            </Text>
            <Text style={styles.small}>{earned ? '✓' : st(locale, 'toGo', { n: target - count })}</Text>
          </View>
        );
      })}
    </View>
  );
}

function PeopleMark() {
  return (
    <Svg width={22} height={22} viewBox="0 0 22 22">
      <Circle cx={8} cy={7} r={3.4} fill="none" stroke={UI.primaryEdge} strokeWidth={1.7} />
      <Path d="M2 19c0-3.6 2.7-6 6-6s6 2.4 6 6" fill="none" stroke={UI.primaryEdge} strokeWidth={1.7} strokeLinecap="round" />
      <Path d="M15 4.5a3.2 3.2 0 0 1 0 6.2M17 13.4c2 .8 3.3 2.8 3.3 5.6" fill="none" stroke={UI.primaryEdge} strokeWidth={1.7} strokeLinecap="round" />
    </Svg>
  );
}

function Chevron() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24">
      <Path d="M9 5l7 7-7 7" stroke={UI.muted} strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  pressed: { opacity: 0.7 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: UI.line,
    backgroundColor: UI.surface,
  },
  rowTint: { borderColor: UI.primaryLine },
  rowIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: UI.primarySoft, alignItems: 'center', justifyContent: 'center' },
  rowTitle: { fontSize: 16.5, fontWeight: '600', color: UI.ink },
  rowSub: { fontSize: 13.5, color: UI.muted, marginTop: 2 },
  title: { fontSize: 21, fontWeight: '700', color: UI.ink },
  sub: { fontSize: 14.5, lineHeight: 20, color: UI.muted, marginTop: -4 },
  panel: { alignItems: 'center', paddingVertical: 16, borderRadius: 16, backgroundColor: UI.locked, marginVertical: 4 },
  card: { borderRadius: 12 },
  placeholder: { alignItems: 'center', justifyContent: 'center', backgroundColor: UI.surface },
  pair: { flexDirection: 'row', gap: 10 },
  notice: { fontSize: 12.5, color: UI.muted, textAlign: 'center', minHeight: 17 },
  divider: { height: 1, backgroundColor: UI.line, marginVertical: 4 },
  section: { fontSize: 17, fontWeight: '600', color: UI.ink, marginTop: 6 },
  muted: { fontSize: 14, lineHeight: 20, color: UI.muted },
  small: { fontSize: 12.5, lineHeight: 18, color: UI.muted },
  guest: { gap: 8, alignItems: 'flex-start' },
  list: { borderRadius: 16, borderWidth: 1, borderColor: UI.line, backgroundColor: UI.surface },
  friend: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 12 },
  friendLine: { borderTopWidth: 1, borderTopColor: UI.line },
  initial: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  initialText: { fontSize: 15, fontWeight: '600' },
  friendText: { flex: 1, fontSize: 15, color: UI.ink },
  badges: { flexDirection: 'row', gap: 10, paddingBottom: 8 },
  badge: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
    paddingVertical: 14,
    paddingHorizontal: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: UI.line,
    backgroundColor: UI.surface,
  },
  badgeLocked: { opacity: 0.75 },
  medal: { width: 42, height: 42, borderRadius: 21, borderWidth: 1.5, borderColor: UI.lineEdge, alignItems: 'center', justifyContent: 'center' },
  medalOn: { borderColor: UI.primary },
  glyph: { fontSize: 19, color: UI.muted },
  glyphOn: { color: UI.primaryEdge },
  badgeName: { fontSize: 13, color: UI.ink, marginTop: 4 },
});
