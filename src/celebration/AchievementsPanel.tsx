import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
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
import { COLORS, UI } from '../theme';
import { BadgeSeal, BADGE_TONES, levelTone, Medal, Trophy } from './art';
import { ct } from './strings';

/** TROPHY_LEVELS are the HSK levels that have a trophy to collect. */
const TROPHY_LEVELS: readonly HskLevel[] = [1, 2, 3, 4];

/** StatsRow is the Me tab's four headline numbers: streak, best streak, XP and words learned. */
export function StatsRow(props: { progress: Progress }) {
  const { locale, streak, xp, deck, feats } = props.progress;
  return (
    <View style={styles.stats}>
      <Stat icon={<Flame lit={streak.days > 0} size={26} />} value={streak.days} label={ct(locale, 'dayStreak')} />
      <Stat icon={<Flame lit size={26} />} value={Math.max(feats.bestStreak, streak.days)} label={ct(locale, 'bestStreak')} />
      <Stat icon={<Coin size={24} />} value={xp} label={ct(locale, 'totalXp')} />
      <Stat icon={<Text style={styles.glyph}>字</Text>} value={Object.keys(deck).length} label={ct(locale, 'wordsLearned')} />
    </View>
  );
}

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

  return (
    <View style={styles.panel}>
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

function Stat(props: { icon: ReactNode; value: number; label: string }) {
  return (
    <View style={[styles.stat, useCardShape()]}>
      <View style={styles.statIcon}>{props.icon}</View>
      <Text style={styles.statValue}>{props.value}</Text>
      <Text style={styles.statLabel} numberOfLines={2}>
        {props.label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { gap: 14 },
  flex: { flex: 1 },
  stats: { flexDirection: 'row', gap: 8 },
  stat: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
    paddingVertical: 12,
    paddingHorizontal: 4,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: UI.line,
    borderRadius: 18,
    backgroundColor: UI.surface,
  },
  statIcon: { height: 30, alignItems: 'center', justifyContent: 'center' },
  glyph: { fontSize: 20, fontWeight: '900', color: UI.primary },
  statValue: { fontSize: 20, fontWeight: '900' },
  statLabel: { fontSize: 11, fontWeight: '700', color: UI.muted, textAlign: 'center', lineHeight: 13 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 14 },
  badge: { width: '33.33%', alignItems: 'center', gap: 4, paddingHorizontal: 4 },
  badgeName: { fontSize: 13, fontWeight: '900', color: UI.muted, textAlign: 'center' },
  badgeDetail: { fontSize: 11, fontWeight: '700', color: UI.muted, textAlign: 'center', lineHeight: 14 },
  goal: { alignSelf: 'stretch', alignItems: 'center', gap: 2, paddingHorizontal: 8 },
  goalTrack: { alignSelf: 'stretch', height: 6, borderRadius: 3, backgroundColor: UI.locked, overflow: 'hidden' },
  goalFill: { height: '100%', backgroundColor: COLORS.gold, borderRadius: 3 },
  goalText: { fontSize: 11, fontWeight: '800', color: UI.muted },
  trophies: { flexDirection: 'row', justifyContent: 'space-around' },
  trophy: { alignItems: 'center' },
  medalLevel: { gap: 6 },
  medalLevelTitle: { fontSize: 13, fontWeight: '900', letterSpacing: 0.5 },
  medals: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});
