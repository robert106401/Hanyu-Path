import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '../components/Text';
import { Section } from '../components/Section';
import { Coin, Flame, useCardShape } from '../components/ui';
import { COURSE } from '../content/course';
import type { HskLevel } from '../content/types';
import {
  BADGES,
  badgeProgress,
  levelComplete,
  levelUnits,
  unitComplete,
} from '../state/achievements';
import type { Progress } from '../state/progress';
import { COLORS, UI, SPACE, RADIUS } from '../theme';
import { BadgeSeal, BADGE_TONES, levelTone, Medal, Trophy } from './art';
import { ct } from './strings';

/** TROPHY_LEVELS are the HSK levels that have a trophy to collect. */
const TROPHY_LEVELS: readonly HskLevel[] = [1, 2, 3, 4];

/**
 * StatsRow is the Me tab's three headline numbers: the streak (days in a row, with the learner's
 * best run under it so the two read as one fact), XP and words learned.
 */
export function StatsRow(props: { progress: Progress }) {
  const { locale, streak, xp, deck, feats } = props.progress;
  return (
    <View style={styles.stats}>
      <Stat
        icon={<Flame lit={streak.days > 0} size={26} />}
        value={streak.days}
        label={ct(locale, 'daysInARow')}
        note={ct(locale, 'yourBest', { n: Math.max(feats.bestStreak, streak.days) })}
      />
      <Stat icon={<Coin size={24} />} value={xp} label={ct(locale, 'totalXp')} />
      <Stat icon={<Text style={styles.glyph}>字</Text>} value={Object.keys(deck).length} label={ct(locale, 'wordsLearned')} />
    </View>
  );
}

/** PREVIEW_BADGES is how many badges the Me page's achievements card shows before "See all". */
const PREVIEW_BADGES = 5;

/**
 * AchievementsCard is the Me page's short form of the trophy room: how many badges, trophies and
 * medals the learner has, and a strip of their latest badges (topped up with the ones closest to
 * being earned). The whole card opens the full trophy room.
 */
export function AchievementsCard(props: { progress: Progress; onOpen: () => void }) {
  const { progress } = props;
  const { locale, feats } = progress;
  const earned = BADGES.filter((b) => feats.badges.includes(b.id));
  const latest = [...earned].sort((a, b) => feats.badges.indexOf(b.id) - feats.badges.indexOf(a.id));
  const closest = BADGES.filter((b) => !feats.badges.includes(b.id))
    .map((b) => {
      const goal = badgeProgress(progress, b);
      return { badge: b, share: goal ? goal.value / goal.target : 0 };
    })
    .sort((a, b) => b.share - a.share)
    .map((c) => c.badge);
  const strip = [...latest, ...closest].slice(0, PREVIEW_BADGES);
  const counts = [
    { label: ct(locale, 'badges'), value: `${earned.length}/${BADGES.length}` },
    { label: ct(locale, 'trophiesShort'), value: `${TROPHY_LEVELS.filter((l) => levelComplete(progress, l)).length}/${TROPHY_LEVELS.length}` },
    { label: ct(locale, 'medalsShort'), value: `${COURSE.filter((u) => unitComplete(progress, u)).length}/${COURSE.length}` },
  ];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={ct(locale, 'achievements')}
      onPress={props.onOpen}
      style={({ pressed }) => [styles.summary, useCardShape(), pressed && styles.pressed]}
    >
      <View style={styles.summaryHead}>
        <Text style={styles.summaryTitle}>{ct(locale, 'achievements')}</Text>
        <Text style={styles.seeAll}>{ct(locale, 'seeAll')} ›</Text>
      </View>
      <View style={styles.strip}>
        {strip.map((b) => (
          <BadgeSeal key={b.id} id={b.id} glyph={b.glyph} tone={b.tone} size={44} locked={!feats.badges.includes(b.id)} />
        ))}
      </View>
      <View style={styles.counts}>
        {counts.map((c) => (
          <View key={c.label} style={styles.count}>
            <Text style={styles.countValue}>{c.value}</Text>
            <Text style={styles.countLabel}>{c.label}</Text>
          </View>
        ))}
      </View>
    </Pressable>
  );
}

/** NEXT_UP_SHOWN is how many nearest badges Next up lists. */
const NEXT_UP_SHOWN = 3;

/**
 * TrophyRoom lists every badge (earned in colour, the rest grey with how far
 * along they are), a cup per HSK level and a medal per unit, each in its own card.
 */
export function TrophyRoom(props: { progress: Progress }) {
  const { progress } = props;
  const { locale, completed, feats } = progress;
  const earned = BADGES.filter((b) => feats.badges.includes(b.id)).length;
  // Medals are shown for every HSK level the learner has begun, plus the first one.
  const started = new Set(COURSE.filter((u) => u.lessons.some((l) => completed.includes(l.id))).map((u) => u.level));
  const medalUnits = COURSE.filter((u) => u.level === 1 || started.has(u.level));
  const medalLevels = [...new Set(medalUnits.map((u) => u.level))];

  // Next up: the unearned count badges the learner is closest to, so the page starts with a goal (Hui 12-18, E1).
  const nextUp = BADGES.filter((b) => !feats.badges.includes(b.id))
    .map((b) => ({ badge: b, goal: badgeProgress(progress, b) }))
    .filter((n): n is { badge: (typeof BADGES)[number]; goal: { value: number; target: number } } => n.goal !== null)
    .sort((a, b) => b.goal.value / b.goal.target - a.goal.value / a.goal.target || a.goal.target - b.goal.target)
    .slice(0, NEXT_UP_SHOWN);

  return (
    <View style={styles.panel}>
      {nextUp.length > 0 && (
        <Section title={ct(locale, 'nextUp')}>
          {nextUp.map(({ badge: b, goal }) => (
            <View key={b.id} style={styles.nextRow}>
              <BadgeSeal id={b.id} glyph={b.glyph} tone={b.tone} size={40} locked />
              <View style={styles.nextText}>
                <Text style={styles.nextName} numberOfLines={1}>
                  {b.title[locale]}
                </Text>
                <Text style={styles.nextDetail} numberOfLines={1}>
                  {b.detail[locale]}
                </Text>
                <View style={styles.goalTrack}>
                  <View style={[styles.goalFill, { width: `${(goal.value / goal.target) * 100}%` }]} />
                </View>
              </View>
              <Text style={styles.goalText}>
                {goal.value}/{goal.target}
              </Text>
            </View>
          ))}
        </Section>
      )}
      <Section title={ct(locale, 'badges')} count={`${earned} / ${BADGES.length}`}>
        <View style={styles.grid}>
          {BADGES.map((b) => {
            const has = feats.badges.includes(b.id);
            const goal = has ? null : badgeProgress(progress, b);
            return (
              <View key={b.id} style={styles.badge}>
                <BadgeSeal id={b.id} glyph={b.glyph} tone={b.tone} size={64} locked={!has} />
                <Text style={[styles.badgeName, has && { color: BADGE_TONES[b.tone].edge }]} numberOfLines={1}>
                  {b.title[locale]}
                </Text>
                {goal ? (
                  <View style={styles.goal}>
                    <View style={styles.goalTrack}>
                      <View style={[styles.goalFill, { width: `${(goal.value / goal.target) * 100}%` }]} />
                    </View>
                    <Text style={styles.goalText}>
                      {goal.value}/{goal.target}
                    </Text>
                  </View>
                ) : (
                  <Text style={styles.badgeDetail} numberOfLines={2}>
                    {b.detail[locale]}
                  </Text>
                )}
              </View>
            );
          })}
        </View>
      </Section>

      <Section title={ct(locale, 'trophies')}>
        <View style={styles.trophies}>
          {TROPHY_LEVELS.map((l) => (
            <View key={l} style={styles.trophy}>
              <Trophy level={l} size={62} locked={!levelComplete(progress, l)} />
            </View>
          ))}
        </View>
      </Section>

      <Section
        title={ct(locale, 'unitMedals')}
        count={`${COURSE.filter((u) => unitComplete(progress, u)).length} / ${COURSE.length}`}
      >
        {medalLevels.map((l) => (
          <View key={l} style={styles.medalLevel}>
            <Text style={[styles.medalLevelTitle, { color: levelTone(l).edge }]}>HSK {l}</Text>
            <View style={styles.medals}>
              {levelUnits(l).map((u) => (
                <Medal key={u.id} emblem={u.emblem} tone={levelTone(u.level)} size={46} locked={!unitComplete(progress, u)} />
              ))}
            </View>
          </View>
        ))}
      </Section>
    </View>
  );
}

function Stat(props: { icon: ReactNode; value: number; label: string; note?: string }) {
  return (
    <View style={[styles.stat, useCardShape()]}>
      <View style={styles.statIcon}>{props.icon}</View>
      <Text style={styles.statValue}>{props.value}</Text>
      <Text style={styles.statLabel} numberOfLines={2}>
        {props.label}
      </Text>
      {props.note && <Text style={styles.statNote}>{props.note}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { gap: 14 },
  flex: { flex: 1 },
  stats: { flexDirection: 'row', gap: SPACE.sm },
  stat: {
    flex: 1,
    alignItems: 'center',
    gap: SPACE.xxs,
    paddingVertical: SPACE.md,
    paddingHorizontal: SPACE.xs,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: UI.line,
    borderRadius: RADIUS.xl,
    backgroundColor: UI.surface,
  },
  statIcon: { height: 30, alignItems: 'center', justifyContent: 'center' },
  glyph: { fontSize: 20, fontWeight: '900', color: UI.primaryInk },
  statValue: { fontSize: 20, fontWeight: '900' },
  statLabel: { fontSize: 11, fontWeight: '700', color: UI.muted, textAlign: 'center', lineHeight: 13 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 14 },
  badge: { width: '33.33%', alignItems: 'center', gap: SPACE.xs, paddingHorizontal: SPACE.xs },
  badgeName: { fontSize: 13, fontWeight: '900', color: UI.muted, textAlign: 'center' },
  badgeDetail: { fontSize: 11, fontWeight: '700', color: UI.muted, textAlign: 'center', lineHeight: 14 },
  goal: { alignSelf: 'stretch', alignItems: 'center', gap: SPACE.xxs, paddingHorizontal: SPACE.sm },
  goalTrack: { alignSelf: 'stretch', height: 6, borderRadius: 3, backgroundColor: UI.locked, overflow: 'hidden' },
  goalFill: { height: '100%', backgroundColor: COLORS.gold, borderRadius: 3 },
  goalText: { fontSize: 11, fontWeight: '800', color: UI.muted },
  nextRow: { flexDirection: 'row', alignItems: 'center', gap: SPACE.md },
  nextText: { flex: 1, gap: SPACE.xxs },
  nextName: { fontSize: 15, fontWeight: '700', color: UI.ink },
  nextDetail: { fontSize: 13, color: UI.muted },
  trophies: { flexDirection: 'row', justifyContent: 'space-around' },
  trophy: { alignItems: 'center' },
  medalLevel: { gap: 6 },
  medalLevelTitle: { fontSize: 13, fontWeight: '900', letterSpacing: 0.5 },
  medals: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACE.sm },
  statNote: { fontSize: 11, color: UI.muted, textAlign: 'center', marginTop: SPACE.xxs },
  pressed: { opacity: 0.85 },
  summary: { gap: SPACE.md, padding: SPACE.lg, borderRadius: RADIUS.xxl, borderWidth: 2, borderBottomWidth: 4, borderColor: UI.line, backgroundColor: UI.surface },
  summaryHead: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  summaryTitle: { fontSize: 17, fontWeight: '900' },
  seeAll: { fontSize: 14, fontWeight: '700', color: UI.primaryInk },
  strip: { flexDirection: 'row', justifyContent: 'space-between' },
  counts: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: UI.line, paddingTop: 10 },
  count: { flex: 1, alignItems: 'center', gap: 1 },
  countValue: { fontSize: 15, fontWeight: '800', color: UI.ink },
  countLabel: { fontSize: 13, color: UI.muted },
});
