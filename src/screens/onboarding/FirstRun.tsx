import { useState, type ReactNode } from 'react';
import { EventName } from '../../analytics/events';
import { usageData } from '../../analytics/usageData';
import type { LineId } from '../../content/lines';
import type { Locale } from '../../content/types';
import { startingLine } from '../lines/LineHome';
import { AccountStatus, useAccount } from '../../account/account';
import { AccountStep } from './AccountStep';
import { GoalStep } from './GoalStep';
import { IntroStep } from './IntroStep';
import { LinesTourStep } from './LinesTourStep';
import { type StepCount } from './parts';
import { LocaleSwitch } from '../../components/LocaleSwitch';

/**
 * FirstRunStep is where a new learner is in the first-run flow. Every step after the intro
 * carries the goals picked so far, so stepping back keeps them ticked.
 */
type FirstRunStep =
  | { kind: 'intro' }
  | { kind: 'account' }
  | { kind: 'goal'; goals: readonly LineId[] }
  | { kind: 'level'; goals: readonly LineId[] }
  | { kind: 'tour'; goals: readonly LineId[] };

/** LevelSlot is what the placement step needs from the first run: where to go next or back, and its place in the run. */
export type LevelSlot = { next: () => void; back: () => void; step: StepCount };

/**
 * FirstRun greets a new learner: a short swipeable intro to the app, the account front door
 * (sign up, sign in, or carry on as a guest), what they want Chinese for,
 * then the line map with where they start and how to switch. The level question from the
 * placement work slots in between them. Each question can step back to the one before.
 */
export function FirstRun(props: {
  locale: Locale;
  /** passed holds the lessons behind the learner, including any a placement test skipped. */
  passed: readonly string[];
  /** intro opens the flow with the product pages; a learner who came through a friend's landing page has seen its pitch already. */
  intro: boolean;
  onLocale: (locale: Locale) => void;
  onGoals: (goals: readonly LineId[], line: LineId) => void;
  /** level renders the placement step between goals and the tour. */
  level?: (slot: LevelSlot) => ReactNode;
  /** onLevelReopened clears the start the level step saved, before the learner answers it again. */
  onLevelReopened: () => void;
  onDone: () => void;
}) {
  const { account } = useAccount();
  // The front door shows only where accounts exist and nobody is signed in yet; signing in there moves straight on.
  const askAccount = account.status === AccountStatus.Guest;
  const [chosen, setChosen] = useState<FirstRunStep>(props.intro ? { kind: 'intro' } : { kind: 'goal', goals: [] });
  // Each step reached is counted, so the dashboard shows where new learners stop (docs/analytics.md).
  const setStep = (next: FirstRunStep) => {
    usageData.track({ name: EventName.OnboardStep, item: next.kind });
    setChosen(next);
  };
  const step: FirstRunStep = chosen.kind === 'account' && !askAccount ? { kind: 'goal', goals: [] } : chosen;
  const top = <LocaleSwitch locale={props.locale} onLocale={props.onLocale} />;
  // The questions are counted without the intro and the account: goals, the level when it is asked, and the line map.
  const of = props.level ? 3 : 2;
  const toAccount = () => setStep(askAccount ? { kind: 'account' } : { kind: 'goal', goals: [] });
  const goalBack = props.intro ? () => setStep(askAccount ? { kind: 'account' } : { kind: 'intro' }) : undefined;

  if (step.kind === 'intro')
    return (
      <IntroStep
        locale={props.locale}
        top={top}
        onDone={toAccount}
      />
    );

  if (step.kind === 'account')
    return (
      <AccountStep
        locale={props.locale}
        top={top}
        onBack={() => setStep({ kind: 'intro' })}
        onGuest={() => setStep({ kind: 'goal', goals: [] })}
      />
    );

  if (step.kind === 'goal')
    return (
      <GoalStep
        locale={props.locale}
        step={{ at: 1, of }}
        initial={step.goals}
        onBack={goalBack}
        top={top}
        onPick={(goals) => setStep(props.level ? { kind: 'level', goals } : { kind: 'tour', goals })}
      />
    );

  const { goals } = step;
  const toGoal = () => setStep({ kind: 'goal', goals });
  if (step.kind === 'level' && props.level)
    return props.level({ next: () => setStep({ kind: 'tour', goals }), back: toGoal, step: { at: 2, of } });

  // The starting line depends on the placement result, so it is settled when the learner reaches the tour.
  const line = startingLine(goals, props.passed);
  return (
    <LinesTourStep
      locale={props.locale}
      step={{ at: of, of }}
      onBack={() => {
        if (!props.level) return setStep({ kind: 'goal', goals });
        props.onLevelReopened();
        setStep({ kind: 'level', goals });
      }}
      line={line}
      goals={goals}
      passed={props.passed}
      top={top}
      onDone={() => {
        props.onGoals(goals, line);
        props.onDone();
      }}
    />
  );
}
