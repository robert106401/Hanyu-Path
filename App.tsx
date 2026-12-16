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
import { TabIntro } from './src/components/TabIntro';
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
import { buildConfirm, buildReview, dueWords, wordOfSrsKey } from './src/state/srs';
import { startWeakRound, weakRound, weakSpots, type WeakRoundStart } from './src/state/weakSpots';
import { grammarTag, typeTag, type Tag } from './src/content/grammarTags';
import { COLORS, UI } from './src/theme';

/** Started once at module load so the first render can suspend on it instead of using an effect. */
const savedProgress = loadProgress();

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
  | { screen: 'srs'; items: readonly SessionItem[]; attempt: number }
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
  const [route, setRoute] = useState<Route>(
    landing ? { screen: 'landing', invite: landing } : fresh ? { screen: 'firstRun' } : { screen: 'home', tab: Tab.Learn },
  );
  // A friend who tried a lesson straight from the landing page meets the first-run questions afterwards.
  const [firstRunPending, setFirstRunPending] = useState(landing !== null);
  const goHome = (tab: Tab, changes?: Changes) => setRoute(firstRunPending ? { screen: 'firstRun' } : { screen: 'home', tab, changes });
  const today = () => localDay(new Date());
  // The last scholarship check is kept for the session so Explore can show its report again.
  const [lastCheck, setLastCheck] = useState<CheckResult | null>(null);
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

  const apply = (action: ProgressAction) =>
    setProgress((p) => {
      const next = progressReducer(p, action);
      saveProgress(next);
      accounts.push(next);
      return next;
    });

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
    setRoute({ screen: 'celebrate', moments, tab, next: nextLesson, changes });
  };
  const startLesson = (lesson: Lesson) => setRoute({ screen: 'lesson', lesson, attempt: Date.now() });

  // A weak-spot round is built from the progress it starts from; with no questions to ask it stays on the mistakes page.
  const startWeak = (from: Progress, tags: readonly Tag[]) => {
    const round = startWeakRound(from, tags, today());
    setRoute(round.items.length === 0 ? { screen: 'home', tab: Tab.Mistakes } : { screen: 'weak', round, attempt: Date.now() });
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
        apply(placedAction(choice));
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
          onLeave={() => setRoute({ screen: 'home', tab: Tab.Learn })}
          onRetry={() =>
            setRoute({ screen: 'test', spec: spec.kind === 'jump' ? { ...spec, units: unitsToSkip(progress, spec.target) } : spec, attempt: Date.now() })
          }
          onAccept={(choice) =>
            choice.units.length === 0 ? setRoute({ screen: 'home', tab: Tab.Learn }) : finishSession(placedAction(choice), Tab.Learn)
          }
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
            setRoute({ screen: 'home', tab: Tab.Learn });
          }}
        />
      );

    if (route.screen === 'placement') return placement(() => setRoute({ screen: 'firstRun' }));

    if (route.screen === 'landing')
      return (
        <LandingScreen
          invite={route.invite}
          locale={progress.locale}
          onLocale={(locale) => apply({ type: 'localeChanged', locale })}
          onBeginner={() => {
            apply({ type: 'startChosen' });
            setRoute({ screen: 'lesson', lesson: COURSE[0].lessons[0], attempt: Date.now() });
          }}
          onSomeChinese={() => setRoute({ screen: 'placement' })}
          onSignIn={() => {
            setFirstRunPending(false);
            setRoute({ screen: 'home', tab: Tab.Me });
          }}
        />
      );

    // A learner who chose goals before placement existed is asked their level once, on its own.
    if (!progress.placed) return placement(() => undefined);

    if (route.screen === 'scholarshipCheck') {
      const facts = learnerFacts(progress);
      const toStudy = (studyPage?: StudyPage) => setRoute({ screen: 'home', tab: Tab.Explore, section: ExploreSection.Study, studyPage });
      if (!route.result)
        return (
          <ScholarshipCheck
            key={route.attempt}
            locale={progress.locale}
            facts={facts}
            band={chineseBandFor(facts.passedLevel)}
            onLeave={() => toStudy()}
            onDone={(result) => {
              setLastCheck(result);
              setRoute({ screen: 'scholarshipCheck', result, attempt: route.attempt });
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
          onRetake={() => setRoute({ screen: 'scholarshipCheck', result: null, attempt: Date.now() })}
          onHsk={() => {
            apply({ type: 'lineChanged', line: LineId.Hsk });
            setRoute({ screen: 'home', tab: Tab.Learn });
          }}
          onCsca={() => setRoute({ screen: 'home', tab: Tab.Exams, shelf: CSCA_SHELF })}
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
          onExit={() => goHome(Tab.Learn)}
          onAnswer={onAnswer}
          onComplete={(r: SessionResult) => {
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
          onExit={() => setRoute({ screen: 'home', tab: Tab.Mistakes })}
          onAnswer={onAnswer}
          onComplete={(r: SessionResult) => {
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
          onExit={() => setRoute({ screen: 'home', tab: Tab.Mistakes })}
          onAnswer={onAnswer}
          onComplete={(r: SessionResult) => {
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
          onExit={() => setRoute({ screen: 'home', tab: Tab.Grammar, point })}
          onAnswer={onAnswer}
          onComplete={(r: SessionResult) => {
            const mastered = r.keys.filter((k) => !r.missed.includes(k));
            finishSession({ type: 'reviewFinished', mastered, xp: r.xp, today: today(), now: new Date() }, Tab.Grammar);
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
          onExit={() => setRoute({ screen: 'home', tab: Tab.Exams, shelf: CSCA_SHELF })}
          onRetry={() => setRoute({ screen: 'cscaExam', paper: route.paper, attempt: Date.now() })}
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
          onExit={() => setRoute({ screen: 'home', tab: Tab.Exams, shelf: route.paper.level })}
          onRetry={() => setRoute({ screen: 'exam', paper: route.paper, attempt: Date.now() })}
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
          locale={progress.locale}
          totalXp={progress.xp}
          onExit={() => setRoute({ screen: 'home', tab: Tab.Words })}
          onComplete={(r: SessionResult) => {
            const results = r.keys.map((k) => ({ word: wordOfSrsKey(k), remembered: !r.missed.includes(k) }));
            finishSession({ type: 'wordsReviewed', results, xp: r.xp, today: today(), now: new Date() }, Tab.Words);
          }}
        />
      );
    }

    const tab = route.tab;
    const section = route.section ?? ExploreSection.Study;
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
              onLocale={(locale) => apply({ type: 'localeChanged', locale })}
              onLine={(line) => apply({ type: 'lineChanged', line })}
              onStart={(lesson) => startLesson(lesson)}
              onExplore={() => setRoute({ screen: 'home', tab: Tab.Explore, section: ExploreSection.Study })}
              onMe={
                session.account.status === AccountStatus.Off
                  ? undefined
                  : () => {
                      // Fetch the sign-in code when Me opens, so Google's popup is not blocked for being slow.
                      accounts.prefetch();
                      setRoute({ screen: 'home', tab: Tab.Me });
                    }
              }
              onJumpTest={(stage) =>
                setRoute({ screen: 'test', spec: { kind: 'jump', target: stage, units: unitsToSkip(progress, stage) }, attempt: Date.now() })
              }
            />
          )}
          {isReviewTab(tab) && (
            <ReviewSwitch
              tab={tab}
              locale={progress.locale}
              due={due}
              mistakes={Object.keys(progress.mistakes).length}
              onChange={(next) => setRoute({ screen: 'home', tab: next })}
            />
          )}
          {tab === Tab.Words && (
            <WordsScreen
              completed={progress.completed}
              line={progress.line}
              deck={progress.deck}
              toConfirm={wordsToConfirm(progress)}
              locale={progress.locale}
              onReview={() => setRoute({ screen: 'srs', items: buildReview(progress.deck, new Date(), wordsToConfirm(progress)), attempt: Date.now() })}
              onConfirm={(words) => setRoute({ screen: 'srs', items: buildConfirm(progress.deck, words), attempt: Date.now() })}
            />
          )}
          {tab === Tab.Grammar && (
            <GrammarScreen
              record={progress}
              locale={progress.locale}
              startLevel={route.point ? (grammarPoint(route.point)?.level ?? currentLevel(progress)) : currentLevel(progress)}
              onOpen={(point) => setRoute({ screen: 'home', tab: Tab.Grammar, point })}
            />
          )}
          {tab === Tab.Talk && (
            <TalkScreen
              locale={progress.locale}
              waiting={progress.talkWaitlist}
              signedIn={session.account.status === AccountStatus.SignedIn}
              onNotify={() => apply({ type: 'talkWaitlistJoined' })}
              onPractise={() => setRoute({ screen: 'home', tab: Tab.Learn })}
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
                setRoute({ screen: 'review', items, attempt: Date.now() });
              }}
            />
          )}
          {tab === Tab.Exams && (
            <ExamsScreen
              locale={progress.locale}
              exams={progress.exams}
              course={progress}
              shelf={route.shelf ?? currentLevel(progress)}
              onStart={(paper) => setRoute({ screen: 'exam', paper, attempt: Date.now() })}
              onStartCsca={(paper) => setRoute({ screen: 'cscaExam', paper, attempt: Date.now() })}
            />
          )}
          {tab === Tab.Explore && (
            <ExploreScreen
              key={`${section}-${route.studyPage ?? ''}`}
              section={section}
              page={route.studyPage}
              locale={progress.locale}
              facts={learnerFacts(progress)}
              lastCheck={lastCheck}
              onCheck={() => setRoute({ screen: 'scholarshipCheck', result: null, attempt: Date.now() })}
              onReport={() => setRoute({ screen: 'scholarshipCheck', result: lastCheck, attempt: Date.now() })}
            />
          )}
          {tab === Tab.Me && (
            <AccountScreen
              progress={progress}
              onLine={(line) => {
                apply({ type: 'lineChanged', line });
                setRoute({ screen: 'home', tab: Tab.Learn });
              }}
              onGoals={(goals) => apply({ type: 'goalsChosen', goals, line: progress.line })}
              onBack={() => setRoute({ screen: 'home', tab: Tab.Learn })}
              onShared={() => apply({ type: 'shared' })}
              onFriends={(count) => apply({ type: 'friendsCounted', count, now: new Date() })}
              onHideProgress={(hidden) => apply({ type: 'referralHidden', hidden })}
              onTestProgress={(next) => apply({ type: 'replacedForTesting', progress: next })}
              onCelebrate={(moments) => setRoute({ screen: 'celebrate', moments, tab: Tab.Learn })}
            />
          )}
          <TabIntro tab={tab} locale={progress.locale} />
        </View>
        <TabBar
          tab={tab}
          locale={progress.locale}
          mistakes={Object.keys(progress.mistakes).length}
          due={due}
          onChange={(next) => setRoute({ screen: 'home', tab: next })}
        />
        {openPoint && (
          <View style={StyleSheet.absoluteFill}>
            <GrammarDetail
              point={openPoint}
              locale={progress.locale}
              record={progress}
              onBack={() => setRoute({ screen: 'home', tab: Tab.Grammar })}
              onPractise={() => {
                const items = weakRound(progress, [grammarTag(openPoint.id)]);
                setRoute({ screen: 'grammarPractice', point: openPoint.id, items, attempt: Date.now() });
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
