import { StatusBar } from 'expo-status-bar';
import './src/webFonts';
import { Suspense, use, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { COURSE } from './src/content/course';
import { findItem, lessonItems, type SessionItem } from './src/content/lookup';
import type { Lesson } from './src/content/types';
import { accounts, AccountStatus, useAccount } from './src/account/account';
import { AudioHelpSheet, VolumeHint } from './src/components/AudioHelpSheet';
import { ReviewSwitch } from './src/components/ReviewSwitch';
import { isReviewTab, Tab, TabBar } from './src/components/TabBar';
import type { ExamPaper } from './src/exam/types';
import { AccountScreen } from './src/screens/AccountScreen';
import { CelebrationScreen, playMomentSound } from './src/screens/CelebrationScreen';
import { ExamScreen } from './src/screens/ExamScreen';
import { CSCA_SHELF, ExamsScreen, type ExamShelf } from './src/screens/ExamsScreen';
import { CscaExamScreen } from './src/screens/CscaExamScreen';
import type { CscaPaper } from './src/exam/csca/types';
import { reportHandIn } from './src/exam/stats';
import { ExploreScreen, ExploreSection } from './src/screens/ExploreScreen';
import { TalkScreen } from './src/screens/TalkScreen';
import { speakItems } from './src/talk/sentences';
import { CheckReport, learnerFacts, ScholarshipCheck } from './src/screens/explore/ScholarshipCheck';
import { StudyPage, useStudyLibrary } from './src/screens/explore/StudyInChina';
import { chineseBandFor, LibraryKind, type CheckResult } from './src/partners/studyAdvice';
import { LineId } from './src/content/lines';
import { VideosScreen } from './src/screens/VideosScreen';
import { grammarPoint } from './src/grammar/book';
import { GrammarDetail } from './src/grammar/GrammarDetail';
import { GrammarScreen } from './src/grammar/GrammarScreen';
import { MistakesScreen } from './src/screens/MistakesScreen';
import { FirstRun, type LevelSlot } from './src/screens/onboarding/FirstRun';
import { PathScreen } from './src/screens/PathScreen';
import { AfterSession, SessionMode, SessionScreen, type SessionResult } from './src/screens/SessionScreen';
import { WordsScreen } from './src/screens/WordsScreen';
import { OnboardingFlow } from './src/screens/onboarding/OnboardingFlow';
import { TestScreen, type SkipChoice } from './src/screens/placement/TestScreen';
import { currentLevel, nextLessonAfter, passedLessons, unitsToSkip, wordsToConfirm } from './src/state/course';
import type { TestSpec } from './src/state/testRun';
import type { Invite } from './src/sharing/card';
import { browserLocale, takeInvite } from './src/sharing/invite';
import { LandingScreen } from './src/sharing/LandingScreen';
import {
  loadProgress,
  localDay,
  mergeProgress,
  progressReducer,
  reviewableWords,
  saveProgress,
  type Progress,
  type ProgressAction,
} from './src/state/progress';
import { momentsBetween, type Moment } from './src/state/achievements';
import { changesBetween, type Changes } from './src/state/changes';
import { buildConfirm, buildReview, CHECK_UNIT_MAX, CONFIRM_PER_REVIEW, dueWords, wordOfSrsKey } from './src/state/srs';
import { skippedChecks, type SkippedCheck } from './src/screens/words/wordShelves';
import { startWeakRound, weakRound, weakSpots, type WeakRoundStart } from './src/state/weakSpots';
import { grammarTag, typeTag, type Tag } from './src/content/grammarTags';
import { COLORS, UI } from './src/theme';
import { EventName, Practice, StartMode, type AnalyticsEvent } from './src/analytics/events';
import { eventOfAction, learnerOf } from './src/analytics/progressEvents';
import { screenOf } from './src/analytics/screens';
import { usageData } from './src/analytics/usageData';

/** Started once at module load so the first render can suspend on it instead of using an effect. */
const savedProgress = loadProgress();
void savedProgress.then((p) => usageData.noteLearner(learnerOf(p, accounts.snapshot().account.status === AccountStatus.SignedIn)));

/** invite is what a shared link carried, read once as the app starts and then cleared from the address. */
const invite = takeInvite();

/** Route is the screen currently shown; a session knows whether it is a lesson or a mistake review. */
type Route =
  /** changes is what the session just finished changed, for the screen it returns to to show once. */
  | { screen: 'home'; tab: Tab; section?: ExploreSection; studyPage?: StudyPage; shelf?: ExamShelf; point?: number; changes?: Changes }
  /** scholarshipCheck runs Explore's free self-check, or shows the report of a finished one. */
  | { screen: 'scholarshipCheck'; result: CheckResult | null; attempt: number }
  | { screen: 'lesson'; lesson: Lesson; attempt: number }
  | { screen: 'review'; items: readonly SessionItem[]; attempt: number }
  /** grammarPractice drills one grammar book point and comes back to its page. */
  | { screen: 'grammarPractice'; point: number; items: readonly SessionItem[]; attempt: number }
  /** speakPractice is a read-aloud round started from Talk, and comes back to Talk. */
  | { screen: 'speakPractice'; items: readonly SessionItem[]; attempt: number }
  /** checking groups the skipped words this review checks by unit, for the results' report. */
  | { screen: 'srs'; items: readonly SessionItem[]; checking: readonly SkippedCheck[]; attempt: number }
  | { screen: 'weak'; round: WeakRoundStart; attempt: number }
  /** celebrate plays what a session earned, then goes on to the next lesson when the learner chose it, or home. */
  | { screen: 'celebrate'; moments: readonly Moment[]; tab: Tab; next?: Lesson; changes?: Changes }
  | { screen: 'exam'; paper: ExamPaper; attempt: number }
  | { screen: 'cscaExam'; paper: CscaPaper; attempt: number }
  | { screen: 'test'; spec: TestSpec; attempt: number }
  | { screen: 'placement' }
  | { screen: 'firstRun' }
  | { screen: 'landing'; invite: Invite };

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.root}>
        <StatusBar style="dark" />
        <Suspense fallback={<Loading />}>
          <Main />
        </Suspense>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

function Loading() {
  return (
    <View style={styles.loading}>
      <ActivityIndicator color={COLORS.red} size="large" />
    </View>
  );
}

function Main() {
  const saved = use(savedProgress);
  // A brand-new learner (no goals asked yet, nothing learned) starts with the first-run flow,
  // or, when a friend's link brought them, with the landing page in their browser's language.
  const fresh = !saved.placed && saved.goals.length === 0;
  const landing = fresh ? invite : null;
  // The inviter's code from the link is kept, so the friend is counted once they have learned something.
  const [progress, setProgress] = useState<Progress>(
    landing
      ? { ...saved, locale: browserLocale(), referral: landing.ref ? { code: landing.ref, hidden: false } : saved.referral }
      : saved,
  );
  const [route, setRoute] = useState<Route>(() => {
    const first: Route = landing ? { screen: 'landing', invite: landing } : fresh ? { screen: 'firstRun' } : { screen: 'home', tab: Tab.Learn };
    // The first screen is timed like any other, though it is not counted as a view (docs/analytics.md).
    const event = eventOfRoute(first);
    const screen = event && screenOf(event, saved.line);
    if (screen) usageData.enterScreen(screen);
    return first;
  });
  // Every move between screens goes through go, which also counts it as a usage event (docs/analytics.md).
  const go = (next: Route) => {
    const event = eventOfRoute(next);
    if (event) usageData.track(event);
    setRoute(next);
  };
  // A friend who tried a lesson straight from the landing page meets the first-run questions afterwards.
  const [firstRunPending, setFirstRunPending] = useState(landing !== null);
  const goHome = (tab: Tab, changes?: Changes) => go(firstRunPending ? { screen: 'firstRun' } : { screen: 'home', tab, changes });
  const today = () => localDay(new Date());
  const studyLibrary = useStudyLibrary();

  // Signing in merges cloud progress and signing out clears it; adopt each new revision once, during render.
  const session = useAccount();
  const [adopted, setAdopted] = useState(session.revision);
  if (session.revision !== adopted) {
    setAdopted(session.revision);
    const incoming = session.progress;
    const signedIn = session.account.status === AccountStatus.SignedIn;
    // A returning learner who signs in at the first-run front door goes straight to their path.
    if (incoming && signedIn && route.screen === 'firstRun' && incoming.placed) {
      setFirstRunPending(false);
      setRoute({ screen: 'home', tab: Tab.Learn });
    }
    if (incoming)
      setProgress((p) => {
        const next = signedIn ? mergeProgress(p, incoming) : incoming;
        saveProgress(next);
        accounts.push(next);
        return next;
      });
  }

  const signedIn = session.account.status === AccountStatus.SignedIn;
  const apply = (action: ProgressAction) => {
    const event = eventOfAction(action);
    if (event) usageData.track(event);
    setProgress((p) => {
      const next = progressReducer(p, action);
      saveProgress(next);
      accounts.push(next);
      usageData.noteLearner(learnerOf(next, signedIn));
      return next;
    });
  };

  const onAnswer = (key: string, correct: boolean) => apply({ type: 'answered', key, correct, today: today() });

  /**
   * Finishing a session saves it, then plays whatever it earned (a unit, a level, badges, the streak) before going
   * home; then, when given, replaces going home when nothing was earned (another weak-spot round).
   */
  const finishSession = (action: ProgressAction, tab: Tab, then?: (next: Progress) => void, nextLesson?: Lesson) => {
    const next = progressReducer(progress, action);
    const moments = momentsBetween(progress, next);
    const changes = changesBetween(progress, next, action);
    apply(action);
    if (moments.length === 0) return then ? then(next) : goHome(tab, changes);
    playMomentSound(moments[0]);
    go({ screen: 'celebrate', moments, tab, next: nextLesson, changes });
  };
  const startLesson = (lesson: Lesson) => go({ screen: 'lesson', lesson, attempt: Date.now() });

  // A weak-spot round is built from the progress it starts from; with no questions to ask it stays on the mistakes page.
  const startWeak = (from: Progress, tags: readonly Tag[]) => {
    const round = startWeakRound(from, tags, today());
    go(round.items.length === 0 ? { screen: 'home', tab: Tab.Mistakes } : { screen: 'weak', round, attempt: Date.now() });
  };

  // A placed learner's result: tested-out units are saved with the words they showed they know.
  const placedAction = (choice: SkipChoice): ProgressAction =>
    choice.units.length === 0 ? { type: 'startChosen' } : { type: 'testPassed', units: choice.units, known: choice.known, now: new Date() };

  // The first run asks the level only of a learner who had no start when it opened; stepping back keeps the question there.
  const [firstRunAsksLevel] = useState(!saved.placed && landing === null);

  const placement = (next: () => void, slot?: Omit<LevelSlot, 'next'>) => (
    <OnboardingFlow
      progress={progress}
      onBack={slot?.back}
      step={slot?.step}
      onLocale={(locale) => apply({ type: 'localeChanged', locale })}
      onStartAt={(units) => {
        apply({ type: 'levelChosen', units });
        next();
      }}
      onPlaced={(choice) => {
        // Starting from zero ends here too; it is counted as a beginner start by its startChosen action.
        const action = placedAction(choice);
        if (action.type === 'testPassed') usageData.track({ name: EventName.StartSet, item: StartMode.Test, value: choice.units.length });
        apply(action);
        next();
      }}
    />
  );

  // The audio help sheet floats over every screen, so the screens are chosen first.
  const screen = (() => {
    if (route.screen === 'test') {
      const { spec } = route;
      return (
        <TestScreen
          key={route.attempt}
          spec={spec}
          progress={progress}
          locale={progress.locale}
          onLeave={() => go({ screen: 'home', tab: Tab.Learn })}
          onRetry={() =>
            go({ screen: 'test', spec: spec.kind === 'jump' ? { ...spec, units: unitsToSkip(progress, spec.target) } : spec, attempt: Date.now() })
          }
          onAccept={(choice) => {
            usageData.track({ name: EventName.TestDone, item: spec.kind, value: choice.units.length });
            if (choice.units.length === 0) go({ screen: 'home', tab: Tab.Learn });
            else finishSession(placedAction(choice), Tab.Learn);
          }}
        />
      );
    }

    if (route.screen === 'firstRun')
      return (
        <FirstRun
          locale={progress.locale}
          passed={passedLessons(progress)}
          intro={!firstRunPending}
          onLocale={(locale) => apply({ type: 'localeChanged', locale })}
          onGoals={(goals, line) => apply({ type: 'goalsChosen', goals, line })}
          level={firstRunAsksLevel ? ({ next, ...slot }) => placement(next, slot) : undefined}
          onLevelReopened={() => apply({ type: 'levelReopened' })}
          onDone={() => {
            setFirstRunPending(false);
            go({ screen: 'home', tab: Tab.Learn });
          }}
        />
      );

    if (route.screen === 'placement') return placement(() => go({ screen: 'firstRun' }));

    if (route.screen === 'landing')
      return (
        <LandingScreen
          invite={route.invite}
          locale={progress.locale}
          onLocale={(locale) => apply({ type: 'localeChanged', locale })}
          onBeginner={() => {
            apply({ type: 'startChosen' });
            go({ screen: 'lesson', lesson: COURSE[0].lessons[0], attempt: Date.now() });
          }}
          onSomeChinese={() => go({ screen: 'placement' })}
          onSignIn={() => {
            setFirstRunPending(false);
            go({ screen: 'home', tab: Tab.Me });
          }}
        />
      );

    // A learner who chose goals before placement existed is asked their level once, on its own.
    if (!progress.placed) return placement(() => undefined);

    if (route.screen === 'scholarshipCheck') {
      const facts = learnerFacts(progress);
      const toStudy = (studyPage?: StudyPage) => go({ screen: 'home', tab: Tab.Explore, section: ExploreSection.Study, studyPage });
      if (!route.result)
        return (
          <ScholarshipCheck
            key={route.attempt}
            locale={progress.locale}
            facts={facts}
            band={chineseBandFor(facts.passedLevel)}
            onLeave={() => toStudy()}
            onDone={(result) => {
              apply({ type: 'scholarshipChecked', result });
              go({ screen: 'scholarshipCheck', result, attempt: route.attempt });
            }}
          />
        );
      return (
        <CheckReport
          locale={progress.locale}
          result={route.result}
          facts={facts}
          library={studyLibrary}
          onClose={() => toStudy()}
          onRetake={() => go({ screen: 'scholarshipCheck', result: null, attempt: Date.now() })}
          onHsk={() => {
            apply({ type: 'lineChanged', line: LineId.Hsk });
            go({ screen: 'home', tab: Tab.Learn });
          }}
          onCsca={() => go({ screen: 'home', tab: Tab.Exams, shelf: CSCA_SHELF })}
          onScholarships={() => toStudy(LibraryKind.Scholarships)}
          onAdvice={() => toStudy(StudyPage.Advice)}
        />
      );
    }

    if (route.screen === 'celebrate') {
      const tab = route.tab;
      return (
        <CelebrationScreen
          moments={route.moments}
          progress={progress}
          onShared={() => apply({ type: 'shared' })}
          onDone={() => (route.next && !firstRunPending ? startLesson(route.next) : goHome(tab, route.changes))}
        />
      );
    }

    if (route.screen === 'lesson') {
      const next = nextLessonAfter({ ...progress, completed: [...progress.completed, route.lesson.id] }, route.lesson);
      return (
        <SessionScreen
          key={`${route.lesson.id}-${route.attempt}`}
          items={lessonItems(route.lesson)}
          mode={SessionMode.Lesson}
          locale={progress.locale}
          totalXp={progress.xp}
          weakTags={weakSpots(progress, today()).map((s) => s.tag)}
          next={firstRunPending ? null : next}
          onExit={(left) => {
            usageData.track({ name: EventName.LessonQuit, item: route.lesson.id, value: left.at, props: { of: left.of, key: left.key, failed: left.failed } });
            goHome(Tab.Learn);
          }}
          onAnswer={onAnswer}
          onComplete={(r: SessionResult) => {
            usageData.track({ name: EventName.LessonDone, item: route.lesson.id, value: seconds(r), props: { n: r.keys.length, missed: r.missed } });
            const goNext = r.after === AfterSession.Next && next ? next : undefined;
            finishSession(
              {
                type: 'lessonFinished',
                lessonId: route.lesson.id,
                teaches: reviewableWords(route.lesson),
                xp: r.xp,
                perfect: r.missed.length === 0,
                ms: r.ms,
                today: today(),
                now: new Date(),
              },
              r.after === AfterSession.WeakSpots ? Tab.Mistakes : Tab.Learn,
              goNext && (() => startLesson(goNext)),
              goNext,
            );
          }}
        />
      );
    }

    if (route.screen === 'review') {
      return (
        <SessionScreen
          key={`review-${route.attempt}`}
          items={route.items}
          mode={SessionMode.Review}
          locale={progress.locale}
          totalXp={progress.xp}
          onExit={() => go({ screen: 'home', tab: Tab.Mistakes })}
          onAnswer={onAnswer}
          onComplete={(r: SessionResult) => {
            usageData.track(practiceDone(Practice.Mistakes, r));
            const mastered = r.keys.filter((k) => !r.missed.includes(k));
            finishSession({ type: 'reviewFinished', mastered, xp: r.xp, today: today(), now: new Date() }, Tab.Mistakes);
          }}
        />
      );
    }

    if (route.screen === 'weak') {
      const { round } = route;
      return (
        <SessionScreen
          key={`weak-${route.attempt}`}
          items={round.items}
          mode={SessionMode.Weak}
          weak={round}
          locale={progress.locale}
          totalXp={progress.xp}
          onExit={() => go({ screen: 'home', tab: Tab.Mistakes })}
          onAnswer={onAnswer}
          onComplete={(r: SessionResult) => {
            usageData.track(practiceDone(Practice.Weak, r));
            const mastered = r.keys.filter((k) => !r.missed.includes(k));
            const again = r.after === AfterSession.Again ? (next: Progress) => startWeak(next, round.focus.map((f) => f.tag)) : undefined;
            finishSession({ type: 'reviewFinished', mastered, xp: r.xp, today: today(), now: new Date() }, Tab.Mistakes, again);
            }}
          />
        );
      }

    if (route.screen === 'grammarPractice') {
      const point = route.point;
      return (
        <SessionScreen
          key={`grammar-${route.attempt}`}
          items={route.items}
          mode={SessionMode.Review}
          locale={progress.locale}
          totalXp={progress.xp}
          onExit={() => go({ screen: 'home', tab: Tab.Grammar, point })}
          onAnswer={onAnswer}
          onComplete={(r: SessionResult) => {
            usageData.track(practiceDone(Practice.Grammar, r));
            const mastered = r.keys.filter((k) => !r.missed.includes(k));
            finishSession({ type: 'reviewFinished', mastered, xp: r.xp, today: today(), now: new Date() }, Tab.Grammar);
          }}
        />
      );
    }

    if (route.screen === 'speakPractice') {
      return (
        <SessionScreen
          key={`speak-${route.attempt}`}
          items={route.items}
          mode={SessionMode.Review}
          locale={progress.locale}
          totalXp={progress.xp}
          onExit={() => go({ screen: 'home', tab: Tab.Talk })}
          onAnswer={onAnswer}
          onComplete={(r: SessionResult) => {
            usageData.track(practiceDone(Practice.Speak, r));
            const mastered = r.keys.filter((k) => !r.missed.includes(k));
            finishSession({ type: 'reviewFinished', mastered, xp: r.xp, today: today(), now: new Date() }, Tab.Talk);
          }}
        />
      );
    }

    if (route.screen === 'cscaExam') {
      return (
        <CscaExamScreen
          key={`${route.paper.id}-${route.attempt}`}
          paper={route.paper}
          locale={progress.locale}
          onExit={() => go({ screen: 'home', tab: Tab.Exams, shelf: CSCA_SHELF })}
          onRetry={() => go({ screen: 'cscaExam', paper: route.paper, attempt: Date.now() })}
          onHandedIn={(attempt) => {
            apply({ type: 'examFinished', paperId: route.paper.id, attempt });
            reportHandIn(route.paper.id, attempt.total);
          }}
        />
      );
    }

    if (route.screen === 'exam') {
      return (
        <ExamScreen
          key={`${route.paper.id}-${route.attempt}`}
          paper={route.paper}
          locale={progress.locale}
          onExit={() => go({ screen: 'home', tab: Tab.Exams, shelf: route.paper.level })}
          onRetry={() => go({ screen: 'exam', paper: route.paper, attempt: Date.now() })}
          onHandedIn={(attempt) => {
            apply({ type: 'examFinished', paperId: route.paper.id, attempt });
            reportHandIn(route.paper.id, attempt.total);
          }}
          practisable={(skill) => weakRound(progress, [typeTag(skill)]).length > 0}
          onPractise={(skill) => startWeak(progress, [typeTag(skill)])}
        />
      );
    }

    if (route.screen === 'srs') {
      return (
        <SessionScreen
          key={`srs-${route.attempt}`}
          items={route.items}
          mode={SessionMode.Srs}
          checking={route.checking}
          locale={progress.locale}
          totalXp={progress.xp}
          onExit={() => go({ screen: 'home', tab: Tab.Words })}
          onComplete={(r: SessionResult) => {
            usageData.track(practiceDone(Practice.Words, r));
            const results = r.keys.map((k) => ({ word: wordOfSrsKey(k), remembered: !r.missed.includes(k) }));
            finishSession({ type: 'wordsReviewed', results, xp: r.xp, today: today(), now: new Date() }, Tab.Words);
          }}
        />
      );
    }

    const tab = route.tab;
    const section = route.section ?? ExploreSection.Courses;
    const due = dueWords(progress.deck, new Date()).length;
    // A grammar book page covers the Review page (and the bar) while the list keeps its place underneath.
    const openPoint = tab === Tab.Grammar && route.point ? grammarPoint(route.point) : undefined;
    return (
      <View style={styles.home}>
        <View style={styles.home}>
          {tab === Tab.Learn && (
            <PathScreen
              progress={progress}
              arrived={route.changes?.arrived}
              streakFrom={route.changes?.streakFrom}
              onLine={(line) => apply({ type: 'lineChanged', line })}
              onStart={(lesson) => startLesson(lesson)}
              onExplore={() => go({ screen: 'home', tab: Tab.Explore, section: ExploreSection.Study })}
              onMe={
                session.account.status === AccountStatus.Off
                  ? undefined
                  : () => {
                      // Fetch the sign-in code when Me opens, so Google's popup is not blocked for being slow.
                      accounts.prefetch();
                      go({ screen: 'home', tab: Tab.Me });
                    }
              }
              onJumpTest={(stage) =>
                go({ screen: 'test', spec: { kind: 'jump', target: stage, units: unitsToSkip(progress, stage) }, attempt: Date.now() })
              }
            />
          )}
          {isReviewTab(tab) && (
            <ReviewSwitch
              tab={tab}
              locale={progress.locale}
              due={due}
              mistakes={Object.keys(progress.mistakes).length}
              onChange={(next) => go({ screen: 'home', tab: next })}
            />
          )}
          {tab === Tab.Words && (
            <WordsScreen
              completed={progress.completed}
              line={progress.line}
              deck={progress.deck}
              skipped={progress.skipped}
              toConfirm={wordsToConfirm(progress)}
              locale={progress.locale}
              onReview={() => {
                const skipped = wordsToConfirm(progress);
                const checking = skippedChecks(skipped.slice(0, CONFIRM_PER_REVIEW), skipped);
                go({ screen: 'srs', items: buildReview(progress.deck, new Date(), skipped), checking, attempt: Date.now() });
              }}
              onConfirm={(words) => {
                const checking = skippedChecks(words.slice(0, CHECK_UNIT_MAX), wordsToConfirm(progress));
                go({ screen: 'srs', items: buildConfirm(progress.deck, words), checking, attempt: Date.now() });
              }}
            />
          )}
          {tab === Tab.Grammar && (
            <GrammarScreen
              record={progress}
              locale={progress.locale}
              startLevel={route.point ? (grammarPoint(route.point)?.level ?? currentLevel(progress)) : currentLevel(progress)}
              onOpen={(point) => go({ screen: 'home', tab: Tab.Grammar, point })}
            />
          )}
          {tab === Tab.Talk && (
            <TalkScreen
              locale={progress.locale}
              completed={progress.completed}
              waiting={progress.talkWaitlist}
              signedIn={session.account.status === AccountStatus.SignedIn}
              onNotify={() => apply({ type: 'talkWaitlistJoined' })}
              onPractise={() => go({ screen: 'home', tab: Tab.Learn })}
              onSpeak={(lines) => go({ screen: 'speakPractice', items: speakItems(lines), attempt: Date.now() })}
            />
          )}
          {tab === Tab.Videos && <VideosScreen locale={progress.locale} />}
          {tab === Tab.Mistakes && (
            <MistakesScreen
              progress={progress}
              locale={progress.locale}
              today={today()}
              cleared={route.changes?.cleared}
              onPractiseWeak={(tags) => startWeak(progress, tags)}
              onPractiseMistakes={(keys) => {
                const items = keys.flatMap((k) => findItem(k)?.item ?? []);
                go({ screen: 'review', items, attempt: Date.now() });
              }}
            />
          )}
          {tab === Tab.Exams && (
            <ExamsScreen
              locale={progress.locale}
              exams={progress.exams}
              course={progress}
              shelf={route.shelf ?? currentLevel(progress)}
              onStart={(paper) => go({ screen: 'exam', paper, attempt: Date.now() })}
              onStartCsca={(paper) => go({ screen: 'cscaExam', paper, attempt: Date.now() })}
            />
          )}
          {tab === Tab.Explore && (
            <ExploreScreen
              key={`${section}-${route.studyPage ?? ''}`}
              section={section}
              page={route.studyPage}
              locale={progress.locale}
              facts={learnerFacts(progress)}
              lastCheck={progress.scholarshipCheck}
              onCheck={() => go({ screen: 'scholarshipCheck', result: null, attempt: Date.now() })}
              onReport={() => go({ screen: 'scholarshipCheck', result: progress.scholarshipCheck, attempt: Date.now() })}
            />
          )}
          {tab === Tab.Me && (
            <AccountScreen
              progress={progress}
              onLocale={(locale) => apply({ type: 'localeChanged', locale })}
              onLine={(line) => {
                apply({ type: 'lineChanged', line });
                go({ screen: 'home', tab: Tab.Learn });
              }}
              onGoals={(goals) => apply({ type: 'goalsChosen', goals, line: progress.line })}
              onBack={() => go({ screen: 'home', tab: Tab.Learn })}
              onShared={() => apply({ type: 'shared' })}
              onFriends={(count) => apply({ type: 'friendsCounted', count, now: new Date() })}
              onHideProgress={(hidden) => apply({ type: 'referralHidden', hidden })}
              onTestProgress={(next) => apply({ type: 'replacedForTesting', progress: next })}
              onCelebrate={(moments) => go({ screen: 'celebrate', moments, tab: Tab.Learn })}
            />
          )}
        </View>
        <TabBar
          tab={tab}
          locale={progress.locale}
          mistakes={Object.keys(progress.mistakes).length}
          due={due}
          onChange={(next) => go({ screen: 'home', tab: next })}
        />
        {openPoint && (
          <View style={StyleSheet.absoluteFill}>
            <GrammarDetail
              point={openPoint}
              locale={progress.locale}
              record={progress}
              onBack={() => go({ screen: 'home', tab: Tab.Grammar })}
              onPractise={() => {
                const items = weakRound(progress, [grammarTag(openPoint.id)]);
                go({ screen: 'grammarPractice', point: openPoint.id, items, attempt: Date.now() });
              }}
            />
          </View>
        )}
      </View>
    );
  })();

  return (
    <>
      {screen}
      <VolumeHint locale={progress.locale} />
      <AudioHelpSheet locale={progress.locale} />
    </>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: UI.bg },
  home: { flex: 1 },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});

/** seconds is how long a finished session took, rounded to whole seconds. */
const seconds = (r: SessionResult): number => Math.round(r.ms / 1000);

/** practiceDone is the usage event for a finished practice session that is not a course lesson. */
const practiceDone = (item: Practice, r: SessionResult): AnalyticsEvent => ({
  name: EventName.PracticeDone,
  item,
  value: seconds(r),
  props: { n: r.keys.length, missed: r.missed.length },
});

/** eventOfRoute is the usage event for arriving at a screen: a tab opened, or a lesson, practice, test or exam started. */
function eventOfRoute(route: Route): AnalyticsEvent | null {
  switch (route.screen) {
    case 'home':
      if (route.tab === Tab.Grammar && route.point !== undefined) return { name: EventName.GrammarOpen, item: String(route.point) };
      return { name: EventName.View, item: route.tab === Tab.Explore ? `explore.${route.section ?? ExploreSection.Study}` : route.tab };
    case 'lesson':
      return { name: EventName.LessonStart, item: route.lesson.id };
    case 'review':
      return { name: EventName.PracticeStart, item: Practice.Mistakes, value: route.items.length };
    case 'weak':
      return { name: EventName.PracticeStart, item: Practice.Weak, value: route.round.items.length };
    case 'grammarPractice':
      return { name: EventName.PracticeStart, item: Practice.Grammar, value: route.items.length };
    case 'speakPractice':
      return { name: EventName.PracticeStart, item: Practice.Speak, value: route.items.length };
    case 'srs':
      return { name: EventName.PracticeStart, item: Practice.Words, value: route.items.length };
    case 'exam':
    case 'cscaExam':
      return { name: EventName.ExamStart, item: route.paper.id };
    case 'test':
      return { name: EventName.TestStart, item: route.spec.kind };
    case 'scholarshipCheck':
      return route.result ? { name: EventName.View, item: 'check.report' } : { name: EventName.CheckStart };
    case 'placement':
    case 'firstRun':
    case 'landing':
      return { name: EventName.View, item: route.screen };
    case 'celebrate':
      return null;
  }
}
