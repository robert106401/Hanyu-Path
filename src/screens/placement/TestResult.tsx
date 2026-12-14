import { COURSE, unitNumber } from '../../content/course';
import { STAGES } from '../../content/stages';
import type { HskLevel, Locale, Unit } from '../../content/types';
import { getWord, type WordId } from '../../content/words';
import { Button } from '../../components/ui';
import { t } from '../../i18n';
import { currentStageIndex, unitsToSkip } from '../../state/course';
import { jumpPartial, knownWords, passMark, placementResult } from '../../state/levelTest';
import type { Progress } from '../../state/progress';
import type { TestRun, TestSpec } from '../../state/testRun';
import { pt } from './copy';
import { LevelRow, Note, PageFrame, PageHead, RowTone, stageName, TextLink, unitRange } from './parts';
import type { SkipChoice } from './TestScreen';

type Props = {
  run: TestRun;
  spec: TestSpec;
  progress: Pick<Progress, 'completed' | 'skipped' | 'deck'>;
  locale: Locale;
  onAccept: (choice: SkipChoice) => void;
  onLeave: () => void;
  onRetry: () => void;
};

/**
 * Verdict is what a finished test means for the learner: start at a later stage (with the units
 * that skips), start where they are, or, for a jump test, not this time.
 */
type Verdict =
  | { kind: 'skip'; target: number; units: readonly Unit[]; partial: boolean }
  | { kind: 'stay' }
  | { kind: 'fail' };

function verdictOf(props: Props): Verdict {
  const { run, progress } = props;
  const here = currentStageIndex(progress);
  if (run.mode.kind === 'placement') {
    const target = placementResult(run.mode.walk);
    return target > here ? { kind: 'skip', target, units: unitsToSkip(progress, target), partial: false } : { kind: 'stay' };
  }
  const right = run.answers.filter((a) => a.correct).length;
  if (right >= passMark(run.answers.length)) return { kind: 'skip', target: run.mode.target, units: run.mode.units, partial: false };
  const reach = jumpPartial(run.answers);
  if (reach !== null && reach > here) return { kind: 'skip', target: reach, units: unitsToSkip(progress, reach), partial: true };
  return { kind: 'fail' };
}

/** newWordsIn lists the words skipped units teach that the learner is not tracking yet. */
const newWordsIn = (units: readonly Unit[], deck: Progress['deck']): WordId[] => [
  ...new Set(units.flatMap((u) => u.lessons.flatMap((l) => l.teaches)).filter((w) => !getWord(w).proper && !(w in deck))),
];

/** TestResult is the page after a placement or jump test: where the learner starts now, and what happens to the skipped words. */
export function TestResult(props: Props) {
  const { locale, run } = props;
  const verdict = verdictOf(props);
  const known = knownWords(run.answers);

  if (verdict.kind === 'skip') {
    const words = newWordsIn(verdict.units, props.progress.deck);
    const knownHere = words.filter((w) => known.includes(w)).length;
    const note = pt(locale, 'wordsNote', { all: words.length, known: knownHere, rest: words.length - knownHere });
    const accept = () => props.onAccept({ units: verdict.units.map((u) => u.id), known });
    if (run.mode.kind === 'placement') return <PlacementSkip target={verdict.target} note={note} locale={locale} onAccept={accept} onDecline={() => props.onAccept({ units: [], known: [] })} />;
    const right = run.answers.filter((a) => a.correct).length;
    const score = pt(locale, 'score', { n: right, total: run.answers.length });
    const target = stageName(locale, verdict.target);
    return (
      <PageFrame
        footer={
          <>
            <Button label={verdict.partial ? pt(locale, 'skipTo', { target }) : t(locale, 'continue')} onPress={accept} />
            {verdict.partial && <TextLink label={pt(locale, 'keepStudying')} onPress={props.onLeave} />}
          </>
        }
      >
        <PageHead
          kicker={score}
          title={verdict.partial ? pt(locale, 'almostTitle') : pt(locale, 'passedTitle')}
          hint={
            verdict.partial
              ? pt(locale, 'almostHint', { need: passMark(run.answers.length), target })
              : pt(locale, 'passedHint', { skipped: unitRange(locale, verdict.units), target })
          }
        />
        <Note>{note}</Note>
      </PageFrame>
    );
  }

  if (run.mode.kind === 'placement') {
    const here = currentStageIndex(props.progress);
    const fresh = here === 0;
    return (
      <PageFrame footer={<Button label={pt(locale, 'startNow')} onPress={() => props.onAccept({ units: [], known: [] })} />}>
        <PageHead
          kicker={pt(locale, 'yourResult')}
          title={fresh ? pt(locale, 'fromStart') : pt(locale, 'alreadyPast')}
          hint={fresh ? pt(locale, 'fromStartHint') : pt(locale, 'alreadyPastHint')}
        />
      </PageFrame>
    );
  }

  const right = run.answers.filter((a) => a.correct).length;
  const where = STAGES[currentStageIndex(props.progress)];
  return (
    <PageFrame
      footer={
        <>
          <Button label={pt(locale, 'keepStudying')} onPress={props.onLeave} />
          <TextLink label={pt(locale, 'tryAgain')} onPress={props.onRetry} />
        </>
      }
    >
      <PageHead
        kicker={pt(locale, 'score', { n: right, total: run.answers.length })}
        title={pt(locale, 'notYetTitle')}
        hint={pt(locale, 'notYetHint', { need: passMark(run.answers.length), where: where ? `HSK ${where.level}` : pt(locale, 'theEnd') })}
      />
    </PageFrame>
  );
}

/**
 * PlacementSkip is the placement result when the learner starts past the beginning: a ladder
 * of levels (passed by test, start here, ahead) and what happens to the skipped words.
 */
function PlacementSkip(props: { target: number; note: string; locale: Locale; onAccept: () => void; onDecline: () => void }) {
  const { locale, target } = props;
  const start = STAGES[target];
  const levels = [...new Set(STAGES.map((s) => s.level))];
  const startLevel: HskLevel = start?.level ?? levels[levels.length - 1];
  const firstUnit = start?.units[0];
  const unitsOf = (lv: HskLevel) => COURSE.filter((u) => u.level === lv).length;
  const rows = levels.filter((lv) => lv <= startLevel + 1);
  return (
    <PageFrame
      footer={
        <>
          <Button label={pt(locale, 'startLevel', { n: startLevel })} onPress={props.onAccept} />
          <TextLink label={pt(locale, 'startFromScratch')} onPress={props.onDecline} />
        </>
      }
    >
      <PageHead
        kicker={pt(locale, 'yourResult')}
        title={start ? pt(locale, 'startAt', { n: startLevel }) : pt(locale, 'passedTitle')}
        hint={firstUnit ? `${pt(locale, 'unitN', { n: unitNumber(firstUnit) ?? 1 })} · ${firstUnit.title[locale]}` : undefined}
      />
      {rows.map((lv) => {
        if (lv < startLevel)
          return (
            <LevelRow
              key={lv}
              tone={RowTone.Passed}
              marker=""
              title={`HSK ${lv} · ${unitsOf(lv)} ${pt(locale, 'units')}`}
              detail={pt(locale, 'passedByTest')}
              tag={pt(locale, 'skippedTag')}
            />
          );
        if (lv === startLevel)
          return (
            <LevelRow
              key={lv}
              tone={RowTone.Start}
              marker={String(lv)}
              title={`HSK ${lv} · ${pt(locale, 'stage', { n: start?.number ?? 1 })}`}
              detail={pt(locale, 'startHere')}
            />
          );
        return <LevelRow key={lv} tone={RowTone.Ahead} marker={String(lv)} title={`HSK ${lv}`} detail={pt(locale, 'jumpAnyTime')} />;
      })}
      <Note>{props.note}</Note>
    </PageFrame>
  );
}

