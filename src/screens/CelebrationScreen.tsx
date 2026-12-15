import { useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { BounceIn, FadeIn, FadeInDown, ZoomIn } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { Panda } from '../components/characters';
import { useCompact } from '../components/ExerciseLayout';
import { Text } from '../components/Text';
import { Button, ButtonTone, Chip, Flame, useCardShape } from '../components/ui';
import { BadgeSeal, BADGE_TONES, levelTone, Medal, Trophy } from '../celebration/art';
import { Burst, Confetti, Odometer, Pulse, Rays } from '../celebration/effects';
import { ct, formatMinutes, weekday } from '../celebration/strings';
import { unitNumber } from '../content/course';
import type { HskLevel, Locale, Unit } from '../content/types';
import { t } from '../i18n';
import { playSound, SoundEffect } from '../sfx';
import { levelCard, STREAK_MILESTONES, streakCard, unitCard, type ShareCard } from '../sharing/card';
import { ShareSheet } from '../sharing/ShareSheet';
import { levelUnits, unitStudyMs, unitWords, type Badge, type Moment } from '../state/achievements';
import type { Progress } from '../state/progress';
import { COLORS, UI, FONT } from '../theme';

/** MOMENT_SOUND is the sound each celebration opens with. */
const MOMENT_SOUND: Record<Moment['kind'], SoundEffect> = {
  unit: SoundEffect.Fanfare,
  hsk: SoundEffect.Triumph,
  levelUp: SoundEffect.Complete,
  badges: SoundEffect.Badge,
  streak: SoundEffect.Streak,
};

/**
 * playMomentSound plays a celebration's opening sound. Call it from the tap
 * that opens the celebration, so browsers allow the audio.
 */
export const playMomentSound = (moment: Moment) => playSound(MOMENT_SOUND[moment.kind]);

type Props = { moments: readonly Moment[]; progress: Progress; onShared: () => void; onDone: () => void };

/**
 * CelebrationScreen plays the celebrations earned by a session one after
 * another, each a full screen with its own art and sound: a finished unit,
 * a finished HSK level, a new learner level, new badges, the day's streak.
 */
export function CelebrationScreen(props: Props) {
  const [index, setIndex] = useState(0);
  const moment = props.moments[index];
  const next = () => {
    const following = props.moments[index + 1];
    if (!following) return props.onDone();
    playMomentSound(following);
    setIndex(index + 1);
  };
  return <MomentView key={index} moment={moment} progress={props.progress} onShared={props.onShared} onContinue={next} />;
}

function MomentView(props: { moment: Moment; progress: Progress; onShared: () => void; onContinue: () => void }) {
  const { moment, progress, onShared, onContinue } = props;
  switch (moment.kind) {
    case 'unit':
      return <UnitMoment unit={moment.unit} progress={progress} onShared={onShared} onContinue={onContinue} />;
    case 'hsk':
      return <HskMoment level={moment.level} byTest={moment.byTest} progress={progress} onShared={onShared} onContinue={onContinue} />;
    case 'levelUp':
      return <LevelUpMoment level={moment.level} locale={progress.locale} onContinue={onContinue} />;
    case 'badges':
      return <BadgesMoment badges={moment.badges} locale={progress.locale} onContinue={onContinue} />;
    case 'streak':
      return <StreakMoment days={moment.days} progress={progress} onShared={onShared} onContinue={onContinue} />;
  }
}

/**
 * Stage is the frame every celebration shares: a coloured backdrop, the art and
 * words centred in the space left, and the buttons pinned to the bottom so they
 * never fall off a short screen.
 */
function Stage(props: { bg: string; children: ReactNode; footer: ReactNode; effects?: ReactNode }) {
  return (
    <View style={[styles.stage, { backgroundColor: props.bg }]}>
      {props.effects}
      <View style={styles.content}>{props.children}</View>
      <View style={styles.footer}>{props.footer}</View>
    </View>
  );
}

/** Hero is the art area at the top of a celebration, with a turning sunburst behind it. */
function Hero(props: { children: ReactNode; rays: string; raysOpacity?: number }) {
  const compact = useCompact();
  const size = compact ? 260 : 340;
  return (
    <View style={[styles.hero, { height: compact ? 190 : 250 }]}>
      <Rays size={size} color={props.rays} opacity={props.raysOpacity} />
      {props.children}
    </View>
  );
}

/**
 * ShareFooter is Continue plus, when the moment has a card, a Share button that
 * opens the share sheet with that card.
 */
function ShareFooter(props: {
  locale: Locale;
  card: ShareCard | null;
  onShared: () => void;
  onContinue: () => void;
  tone?: ButtonTone;
}) {
  const [sharing, setSharing] = useState(false);
  return (
    <>
      <Button label={t(props.locale, 'continue')} tone={props.tone} onPress={props.onContinue} />
      {props.card && <Button label={ct(props.locale, 'share')} tone={ButtonTone.Quiet} onPress={() => setSharing(true)} />}
      {props.card && sharing && (
        <ShareSheet card={props.card} locale={props.locale} onShared={props.onShared} onClose={() => setSharing(false)} />
      )}
    </>
  );
}

/** StatRow lays out a celebration's numbers as small cards that drop in one after another. */
function StatRow(props: { stats: readonly { label: string; value: string }[]; light?: boolean }) {
  const cardShape = useCardShape();
  return (
    <View style={styles.statRow}>
      {props.stats.map((s, i) => (
        <Animated.View
          key={s.label}
          entering={FadeInDown.delay(700 + i * 120).springify()}
          style={[styles.stat, cardShape, props.light && styles.statLight]}
        >
          <Text style={[styles.statValue, props.light && { color: '#fff' }]}>{s.value}</Text>
          <Text style={[styles.statLabel, props.light && { color: '#FFE3DC' }]} numberOfLines={1}>
            {s.label}
          </Text>
        </Animated.View>
      ))}
    </View>
  );
}

function UnitMoment(props: { unit: Unit; progress: Progress; onShared: () => void; onContinue: () => void }) {
  const { unit, progress } = props;
  const { locale } = progress;
  const compact = useCompact();
  const words = unitWords(unit);
  const ms = unitStudyMs(progress, unit);
  const tone = levelTone(unit.level);
  const stats = [
    { label: ct(locale, 'words'), value: String(words) },
    ...(ms > 0 ? [{ label: ct(locale, 'time'), value: formatMinutes(ms) }] : []),
    { label: ct(locale, 'lessons'), value: String(unit.lessons.length) },
  ];
  return (
    <Stage
      bg={UI.bg}
      effects={
        <>
          <Confetti />
          <Burst x="18%" y="14%" color={COLORS.red} delay={350} />
          <Burst x="84%" y="10%" color={COLORS.sky} delay={800} />
          <Burst x="74%" y="34%" color={COLORS.jade} delay={1300} radius={50} />
        </>
      }
      footer={<ShareFooter locale={locale} card={unitCard(unit, progress)} onShared={props.onShared} onContinue={props.onContinue} />}
    >
      <Hero rays={COLORS.gold}>
        <Animated.View entering={ZoomIn.delay(100).springify().damping(9)}>
          <Medal emblem={unit.emblem} tone={tone} size={compact ? 130 : 168} />
        </Animated.View>
        <Animated.View entering={BounceIn.delay(700)} style={styles.sidePanda}>
          <Panda size={compact ? 70 : 92} mood="cheer" decorative />
        </Animated.View>
      </Hero>
      <Animated.View entering={FadeInDown.delay(300)} style={styles.words}>
        <Chip label={`HSK ${unit.level} · ${t(locale, 'unit')} ${unitNumber(unit) ?? ''}`} bg={tone.soft} ink={tone.edge} />
        <Text style={[styles.title, { color: UI.goldInk }]}>{ct(locale, 'unitComplete')}</Text>
        <Text style={styles.subtitle}>{unit.title[locale]}</Text>
        <Text style={styles.cheer}>太好了！</Text>
      </Animated.View>
      <StatRow stats={stats} />
    </Stage>
  );
}

function HskMoment(props: { level: HskLevel; byTest: boolean; progress: Progress; onShared: () => void; onContinue: () => void }) {
  const { level, progress } = props;
  const { locale } = progress;
  const compact = useCompact();
  const units = levelUnits(level);
  const words = units.reduce((sum, u) => sum + unitWords(u), 0);
  const ms = units.reduce((sum, u) => sum + unitStudyMs(progress, u), 0);
  const stats = [
    { label: ct(locale, 'words'), value: String(words) },
    { label: ct(locale, 'units'), value: String(units.length) },
    ...(ms > 0 ? [{ label: ct(locale, 'time'), value: formatMinutes(ms) }] : []),
  ];
  const opensNext = levelUnits(level + 1).length > 0;
  return (
    <Stage
      bg={UI.primary}
      effects={
        <>
          <Confetti count={56} />
          <Burst x="16%" y="12%" color="#fff" delay={200} radius={80} repeat />
          <Burst x="82%" y="9%" color={COLORS.gold} delay={700} radius={90} repeat />
          <Burst x="70%" y="30%" color={COLORS.skySoft} delay={1200} radius={60} repeat />
          <Burst x="26%" y="32%" color={COLORS.gold} delay={1600} radius={60} repeat />
        </>
      }
      footer={
        <ShareFooter
          locale={locale}
          card={levelCard(level, progress, props.byTest)}
          onShared={props.onShared}
          onContinue={props.onContinue}
          tone={ButtonTone.Reward}
        />
      }
    >
      <Hero rays="#fff" raysOpacity={0.45}>
        <Animated.View entering={ZoomIn.delay(150).springify().damping(8)}>
          <Trophy level={level} size={compact ? 140 : 180} />
        </Animated.View>
      </Hero>
      <Animated.View entering={FadeInDown.delay(400)} style={styles.words}>
        <Text style={[styles.title, styles.titleBig, { color: '#fff' }]}>{ct(locale, props.byTest ? 'hskPassed' : 'hskComplete', { n: level })}</Text>
        <Text style={[styles.cheer, { color: COLORS.gold }]}>太好了！</Text>
        <Text style={[styles.hint, { color: '#FFE3DC' }]}>{ct(locale, props.byTest ? 'hskPassedHint' : 'hskCompleteHint', { n: level })}</Text>
      </Animated.View>
      <StatRow stats={stats} light />
      {opensNext && (
        <Animated.View entering={FadeIn.delay(1200)}>
          <Chip label={ct(locale, 'nextLevel', { n: level + 1 })} bg="#ffffff26" ink="#fff" />
        </Animated.View>
      )}
    </Stage>
  );
}

function LevelUpMoment(props: { level: number; locale: Locale; onContinue: () => void }) {
  const { level, locale } = props;
  const compact = useCompact();
  const ring = compact ? 130 : 160;
  return (
    <Stage
      bg={UI.bg}
      effects={
        <>
          <Burst x="22%" y="16%" color={COLORS.sky} delay={300} />
          <Burst x="80%" y="20%" color={COLORS.gold} delay={700} />
        </>
      }
      footer={<Button label={t(locale, 'continue')} onPress={props.onContinue} />}
    >
      <Hero rays={COLORS.sky} raysOpacity={0.4}>
        <Animated.View entering={ZoomIn.springify().damping(9)}>
          <Pulse scale={1.05}>
            <View style={[styles.ring, { width: ring, height: ring, borderRadius: ring / 2 }]}>
              <Text style={styles.ringLabel}>LV</Text>
              <Odometer from={level - 1} to={level} size={compact ? 50 : 62} color="#fff" delay={400} />
            </View>
          </Pulse>
        </Animated.View>
      </Hero>
      <Animated.View entering={FadeInDown.delay(300)} style={styles.words}>
        <Text style={[styles.title, { color: COLORS.skyEdge }]}>{ct(locale, 'levelUp')}</Text>
        <Text style={styles.hint}>{ct(locale, 'levelUpHint', { n: level })}</Text>
      </Animated.View>
      <Animated.View entering={BounceIn.delay(600)}>
        <Panda size={compact ? 80 : 110} mood="cheer" decorative />
      </Animated.View>
    </Stage>
  );
}

function BadgesMoment(props: { badges: readonly Badge[]; locale: Locale; onContinue: () => void }) {
  const { badges, locale } = props;
  const compact = useCompact();
  const shown = badges.slice(0, 3);
  const size = (shown.length === 1 ? 150 : shown.length === 2 ? 112 : 92) * (compact ? 0.8 : 1);
  const lead = BADGE_TONES[shown[0].tone];
  return (
    <Stage
      bg={UI.bg}
      effects={
        <>
          <Burst x="20%" y="14%" color={lead.main} delay={300} />
          <Burst x="80%" y="18%" color={COLORS.gold} delay={650} />
        </>
      }
      footer={<Button label={t(locale, 'continue')} onPress={props.onContinue} />}
    >
      <Hero rays={lead.main} raysOpacity={0.4}>
        <View style={styles.badgeRow}>
          {shown.map((b, i) => (
            <Animated.View key={b.id} entering={ZoomIn.delay(150 + i * 220).springify().damping(8)}>
              <BadgeSeal id={b.id} glyph={b.glyph} tone={b.tone} size={size} />
            </Animated.View>
          ))}
        </View>
      </Hero>
      <Animated.View entering={FadeInDown.delay(400)} style={styles.words}>
        <Text style={[styles.title, { color: lead.edge }]}>
          {badges.length === 1 ? ct(locale, 'newBadge') : ct(locale, 'newBadges', { n: badges.length })}
        </Text>
      </Animated.View>
      <View style={styles.badgeList}>
        {badges.map((b, i) => (
          <Animated.View key={b.id} entering={FadeInDown.delay(600 + i * 120)} style={styles.badgeLine}>
            <Text style={[styles.badgeName, { color: BADGE_TONES[b.tone].edge }]}>{b.title[locale]}</Text>
            <Text style={styles.badgeDetail}>{b.detail[locale]}</Text>
          </Animated.View>
        ))}
      </View>
    </Stage>
  );
}

const DAY_MS = 86_400_000;

function StreakMoment(props: { days: number; progress: Progress; onShared: () => void; onContinue: () => void }) {
  const { days, progress } = props;
  const { locale } = progress;
  const compact = useCompact();
  const today = progress.streak.lastDay ? new Date(`${progress.streak.lastDay}T12:00:00`) : new Date();
  const week = Array.from({ length: 7 }, (_, i) => {
    const back = 6 - i;
    return { day: new Date(today.getTime() - back * DAY_MS).getDay(), lit: back < days, isToday: back === 0 };
  });
  return (
    <Stage
      bg={UI.bg}
      footer={
        <ShareFooter
          locale={locale}
          card={STREAK_MILESTONES.includes(days) ? streakCard(days, progress) : null}
          onShared={props.onShared}
          onContinue={props.onContinue}
        />
      }
    >
      <Hero rays={COLORS.flame} raysOpacity={0.35}>
        <Animated.View entering={ZoomIn.springify().damping(7)}>
          <Pulse scale={1.1}>
            <Flame lit size={compact ? 120 : 150} />
          </Pulse>
        </Animated.View>
      </Hero>
      <View style={styles.streakNumber}>
        <Odometer from={Math.max(days - 1, 0)} to={days} size={compact ? 56 : 68} color={COLORS.flame} delay={350} />
        <Text style={styles.streakLabel}>{ct(locale, 'dayStreak')}</Text>
      </View>
      <View style={styles.week}>
        {week.map((d, i) => (
          <View key={i} style={styles.weekDay}>
            <Text style={[styles.weekLabel, d.isToday && { color: COLORS.flame }]}>{weekday(locale, d.day)}</Text>
            <Animated.View
              entering={d.isToday ? ZoomIn.delay(900).springify().damping(7) : FadeIn.delay(200 + i * 60)}
              style={[styles.weekDot, d.lit && styles.weekDotLit]}
            >
              {d.lit && (
                <Svg width={16} height={16} viewBox="0 0 24 24">
                  <Path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth={3.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </Svg>
              )}
            </Animated.View>
          </View>
        ))}
      </View>
      <Animated.View entering={FadeInDown.delay(600)}>
        <Text style={styles.hint}>{ct(locale, days === 1 ? 'streakStarted' : 'streakGoing')}</Text>
      </Animated.View>
    </Stage>
  );
}

const styles = StyleSheet.create({
  stage: { flex: 1, width: '100%', overflow: 'hidden' },
  content: {
    flex: 1,
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    gap: 12,
  },
  footer: { width: '100%', maxWidth: 520, alignSelf: 'center', paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16, gap: 10 },
  hero: { alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center' },
  sidePanda: { position: 'absolute', right: 0, bottom: -6 },
  words: { alignItems: 'center', gap: 4 },
  title: { fontSize: 30, fontWeight: '900', textAlign: 'center' },
  titleBig: { fontSize: 34 },
  subtitle: { fontSize: 20, fontWeight: '900', textAlign: 'center' },
  cheer: { fontFamily: FONT.hanzi, fontSize: 18, fontWeight: '800', color: UI.primary },
  hint: { fontSize: 16, fontWeight: '700', color: UI.muted, textAlign: 'center', lineHeight: 22 },
  statRow: { flexDirection: 'row', gap: 10, alignSelf: 'stretch', justifyContent: 'center' },
  stat: {
    flex: 1,
    maxWidth: 130,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: UI.line,
    borderBottomWidth: 4,
    backgroundColor: UI.surface,
  },
  statLight: { backgroundColor: '#ffffff1f', borderColor: '#ffffff40' },
  statValue: { fontSize: 22, fontWeight: '900' },
  statLabel: { fontSize: 12, fontWeight: '800', color: UI.muted, textTransform: 'uppercase', letterSpacing: 0.5 },
  ring: {
    backgroundColor: COLORS.sky,
    borderWidth: 6,
    borderColor: UI.skySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringLabel: { color: '#fff', fontWeight: '900', fontSize: 16, letterSpacing: 2, marginBottom: -8 },
  badgeRow: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  badgeList: { alignSelf: 'stretch', gap: 8 },
  badgeLine: { alignItems: 'center' },
  badgeName: { fontSize: 18, fontWeight: '900', textAlign: 'center' },
  badgeDetail: { fontSize: 14, fontWeight: '700', color: UI.muted, textAlign: 'center' },
  streakNumber: { alignItems: 'center', marginTop: -8 },
  streakLabel: { fontSize: 20, fontWeight: '900', color: COLORS.flame, marginTop: -6 },
  week: {
    flexDirection: 'row',
    gap: 6,
    padding: 12,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: UI.line,
    backgroundColor: UI.surface,
  },
  weekDay: { alignItems: 'center', gap: 6, width: 36 },
  weekLabel: { fontSize: 12, fontWeight: '900', color: UI.muted },
  weekDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: UI.locked,
    alignItems: 'center',
    justifyContent: 'center',
  },
  weekDotLit: { backgroundColor: COLORS.flame },
});
