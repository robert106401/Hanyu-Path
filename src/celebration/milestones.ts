import { STREAK_MILESTONES } from '../sharing/card';
import type { Moment } from '../state/achievements';

/**
 * isMilestone says whether a moment earns a full-screen celebration: a unit or an HSK level finished, or a
 * streak length worth a share card. Everything else (a new learner level, badges, an ordinary streak day) is
 * named on the session's summary page, so an ordinary lesson ends on one screen (docs/design-system.md, G9).
 */
export function isMilestone(moment: Moment): boolean {
  if (moment.kind === 'unit' || moment.kind === 'hsk') return true;
  return moment.kind === 'streak' && STREAK_MILESTONES.includes(moment.days);
}
