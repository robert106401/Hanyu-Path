import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '../components/Text';
import { Coin, Flame } from '../components/ui';
import { COURSE } from '../content/course';
import type { HskLevel } from '../content/types';
import {
  BADGES,
  badgeProgress,
  learnerLevel,
  levelComplete,
  levelUnits,
  unitComplete,
} from '../state/achievements';
import type { Progress } from '../state/progress';
import { COLORS } from '../theme';
import { BadgeSeal, BADGE_TONES, levelTone, Medal, Trophy } from './art';
import { LevelBar } from './LevelBar';
import { ct } from './strings';

/** TROPHY_LEVELS are the HSK levels that have a trophy to collect. */
const TROPHY_LEVELS: readonly HskLevel[] = [1, 2, 3, 4];

/**
 * AchievementsPanel is the trophy room at the top of the Me tab: the learner's
 * level, headline numbers, every badge (earned in colour, the rest grey with
 * how far along they are), a medal per unit and a cup per HSK level.
 */
export function AchievementsPanel(props: { progress: Progress }) {
  const { progress } = props;
  const { locale, streak, xp, deck, completed, feats } = progress;
  const level = learnerLevel(xp).level;
  const earned = BADGES.filter((b) => feats.badges.includes(b.id)).length;
  // Medals are shown for every HSK level the learner has begun, plus the first one.
  const started = new Set(COURSE.filter((u) => u.lessons.some((l) => completed.includes(l.id))).map((u) => u.level));
  const medalUnits = COURSE.filter((u) => u.level === 1 || started.has(u.level));
  const medalLevels = [...new Set(medalUnits.map((u) => u.level))];

  return (
    <View style={styles.panel}>
      <View style={styles.levelCard}>
        <View style={styles.levelRing}>
          <Text style={styles.levelLv}>LV</Text>
          <Text style={styles.levelNum}>{level}</Text>
        </View>
        <View style={styles.flex}>
          <LevelBar xp={xp} locale={locale} />
        </View>
      </View>

      <View style={styles.stats}>
        <Stat icon={<Flame lit={streak.days > 0} size={26} />} value={streak.days} label={ct(locale, 'dayStreak')} />
        <Stat icon={<Flame lit size={26} />} value={Math.max(feats.bestStreak, streak.days)} label={ct(locale, 'bestStreak')} />
        <Stat icon={<Coin size={24} />} value={xp} label={ct(locale, 'totalXp')} />
        <Stat icon={<Text style={styles.glyph}>字</Text>} value={Object.keys(deck).length} label={ct(locale, 'wordsLearned')} />
      </View>

      <Section title={ct(locale, 'badges')} count={`${earned} / ${BADGES.length}`}>
        <View style={styles.grid}>
          {BADGES.map((b) => {
            const has = feats.badges.includes(b.id);
            const goal = has ? null : badgeProgress(progress, b);
            return (
              <View key={b.id} style={styles.badge}>
                <BadgeSeal glyph={b.glyph} tone={b.tone} size={64} locked={!has} />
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

function Section(props: { title: string; count?: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHead}>
        <Text style={styles.sectionTitle}>{props.title}</Text>
        {props.count && <Text style={styles.sectionCount}>{props.count}</Text>}
      </View>
      {props.children}
    </View>
  );
}

function Stat(props: { icon: ReactNode; value: number; label: string }) {
  return (
    <View style={styles.stat}>
      <View style={styles.statIcon}>{props.icon}</View>
      <View style={styles.flex}>
        <Text style={styles.statValue}>{props.value}</Text>
        <Text style={styles.statLabel} numberOfLines={1}>
          {props.label}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { gap: 14 },
  flex: { flex: 1 },
  levelCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
    borderRadius: 18,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: COLORS.line,
    backgroundColor: COLORS.card,
  },
  levelRing: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: COLORS.sky,
    borderWidth: 4,
    borderColor: COLORS.skySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  levelLv: { color: '#fff', fontWeight: '900', fontSize: 10, letterSpacing: 1.5, marginBottom: -4 },
  levelNum: { color: '#fff', fontWeight: '900', fontSize: 24 },
  stats: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  stat: {
    flexBasis: '47%',
    flexGrow: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 2,
    borderColor: COLORS.line,
    borderRadius: 16,
    padding: 12,
    backgroundColor: COLORS.card,
  },
  statIcon: { width: 28, alignItems: 'center' },
  glyph: { fontSize: 20, fontWeight: '900', color: COLORS.red },
  statValue: { fontSize: 20, fontWeight: '900' },
  statLabel: { fontSize: 12, fontWeight: '700', color: COLORS.muted },
  section: { gap: 10, marginTop: 4 },
  sectionHead: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  sectionTitle: { fontSize: 20, fontWeight: '900' },
  sectionCount: { fontSize: 14, fontWeight: '800', color: COLORS.muted },
  grid: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 14 },
  badge: { width: '33.33%', alignItems: 'center', gap: 4, paddingHorizontal: 4 },
  badgeName: { fontSize: 13, fontWeight: '900', color: COLORS.muted, textAlign: 'center' },
  badgeDetail: { fontSize: 11, fontWeight: '700', color: COLORS.muted, textAlign: 'center', lineHeight: 14 },
  goal: { alignSelf: 'stretch', alignItems: 'center', gap: 2, paddingHorizontal: 8 },
  goalTrack: { alignSelf: 'stretch', height: 6, borderRadius: 3, backgroundColor: COLORS.locked, overflow: 'hidden' },
  goalFill: { height: '100%', backgroundColor: COLORS.gold, borderRadius: 3 },
  goalText: { fontSize: 11, fontWeight: '800', color: COLORS.muted },
  trophies: { flexDirection: 'row', justifyContent: 'space-around' },
  trophy: { alignItems: 'center' },
  medalLevel: { gap: 6 },
  medalLevelTitle: { fontSize: 13, fontWeight: '900', letterSpacing: 0.5 },
  medals: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});
