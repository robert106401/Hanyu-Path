import type { Gloss } from '../content/types';

/**
 * plans.ts is the single source of the membership rules Hui set on 2026-12-16: three levels, what
 * each one gives, and how much of it. Screens ask a Membership whether something may be used; the
 * membership page reads the same rules to draw its comparison, so the two never disagree.
 *
 * No payment is wired yet: everyone is on Free, and while USER_TRIAL is on every feature is open.
 */

/** USER_TRIAL is on while Mandarin Lines recruits founding testers: every feature is open to everyone, whatever their plan. */
export const USER_TRIAL = true;

/** PlanId names the membership levels, lowest first; each includes everything in the levels below it. */
export const PlanId = { Free: 0, Plus: 1, Pro: 2 } as const;
export type PlanId = (typeof PlanId)[keyof typeof PlanId];

/** PLAN_IDS lists the levels lowest first. */
export const PLAN_IDS: readonly PlanId[] = [PlanId.Free, PlanId.Plus, PlanId.Pro];

/** Feature names each thing a membership level can give. */
export const Feature = {
  HskCourse: 'hskCourse',
  DailyLife: 'dailyLife',
  WorkStudy: 'workStudy',
  MockExams: 'mockExams',
  Videos: 'videos',
  WeakDrills: 'weakDrills',
  AiSpeaking: 'aiSpeaking',
  Pronunciation: 'pronunciation',
  WeeklyReport: 'weeklyReport',
} as const;
export type Feature = (typeof Feature)[keyof typeof Feature];

/** Per says what a quota is counted against. */
export const Per = { Day: 'day', Month: 'month', Level: 'level', Series: 'series', Line: 'line', Ever: 'ever' } as const;
export type Per = (typeof Per)[keyof typeof Per];

/** Unit says what a quota counts: uses (a set, a video, a drill) or minutes, or stations of a line. */
export const Unit = { Use: 'use', Minute: 'minute', Station: 'station' } as const;
export type Unit = (typeof Unit)[keyof typeof Unit];

/** Quota is a limited amount of a feature: count units per period. */
export type Quota = { count: number; unit: Unit; per: Per };

/** ALL marks a feature a level has without limit. */
export const ALL = 'all';

/** Allowance is how much of a feature a level has: all of it, a quota, or none (null). */
export type Allowance = typeof ALL | Quota | null;

/** FeatureRule is one feature's place in the plans: the level that unlocks it in full, and each level's allowance, lowest first. */
export type FeatureRule = { from: PlanId; allowances: readonly [Allowance, Allowance, Allowance] };

const quota = (count: number, unit: Unit, per: Per): Quota => ({ count, unit, per });

/** FEATURES are the rules, in the order the levels unlock them. */
export const FEATURES: Readonly<Record<Feature, FeatureRule>> = {
  [Feature.HskCourse]: { from: PlanId.Free, allowances: [ALL, ALL, ALL] },
  [Feature.DailyLife]: { from: PlanId.Free, allowances: [ALL, ALL, ALL] },
  [Feature.WorkStudy]: { from: PlanId.Plus, allowances: [quota(1, Unit.Station, Per.Line), ALL, ALL] },
  [Feature.MockExams]: { from: PlanId.Plus, allowances: [quota(1, Unit.Use, Per.Level), ALL, ALL] },
  [Feature.Videos]: { from: PlanId.Plus, allowances: [quota(3, Unit.Use, Per.Series), ALL, ALL] },
  [Feature.WeakDrills]: { from: PlanId.Plus, allowances: [quota(1, Unit.Use, Per.Day), ALL, ALL] },
  [Feature.AiSpeaking]: {
    from: PlanId.Pro,
    allowances: [quota(1, Unit.Use, Per.Ever), quota(60, Unit.Minute, Per.Month), quota(15, Unit.Minute, Per.Day)],
  },
  [Feature.Pronunciation]: {
    from: PlanId.Pro,
    allowances: [quota(1, Unit.Use, Per.Day), quota(30, Unit.Use, Per.Day), quota(60, Unit.Use, Per.Day)],
  },
  [Feature.WeeklyReport]: { from: PlanId.Pro, allowances: [null, null, ALL] },
};

/** FEATURE_ORDER lists the features in the order the levels unlock them. */
export const FEATURE_ORDER = Object.keys(FEATURES) as Feature[];

/**
 * Membership answers what one learner's plan lets them use. allows takes how much of the feature
 * they have already used in the quota's period (or, for Work & Study, the station they are opening,
 * counted from 1), so a screen can ask before starting.
 */
export interface Membership {
  readonly plan: PlanId;
  /** trial is true while the User Trial opens everything. */
  readonly trial: boolean;
  allowance(feature: Feature): Allowance;
  allows(feature: Feature, used?: number): boolean;
}

/** membershipFor gives the rules for a plan. Everyone is on Free until payment is wired. */
export function membershipFor(plan: PlanId = PlanId.Free, trial: boolean = USER_TRIAL): Membership {
  return new PlanMembership(plan, trial);
}

class PlanMembership implements Membership {
  constructor(
    readonly plan: PlanId,
    readonly trial: boolean,
  ) {}

  allowance(feature: Feature): Allowance {
    return FEATURES[feature].allowances[this.plan];
  }

  allows(feature: Feature, used = 0): boolean {
    if (this.trial) return true;
    const allowance = this.allowance(feature);
    if (allowance === ALL) return true;
    if (allowance === null) return false;
    return used < allowance.count;
  }
}

/** QUOTA_WORDS is how a quota reads in a sentence. */
const QUOTA_WORDS = {
  firstStation: { en: '1st stop', id: 'Stasiun 1' },
  once: { en: '1 try', id: '1 kali' },
  minutes: { en: '{n} min', id: '{n} mnt' },
  [Per.Day]: { en: '{n} a day', id: '{n} sehari' },
  [Per.Month]: { en: '{n} a month', id: '{n} sebulan' },
  [Per.Level]: { en: '{n} a level', id: '{n} per level' },
  [Per.Series]: { en: '{n} a series', id: '{n} per seri' },
} satisfies Record<string, Gloss>;

/** quotaText says a quota in a few words, such as "3 a series" or "15 min a day". */
export function quotaText(q: Quota, locale: keyof Gloss): string {
  if (q.unit === Unit.Station) return QUOTA_WORDS.firstStation[locale];
  if (q.per === Per.Ever || q.per === Per.Line) return QUOTA_WORDS.once[locale];
  const amount = q.unit === Unit.Minute ? QUOTA_WORDS.minutes[locale].replace('{n}', String(q.count)) : String(q.count);
  return QUOTA_WORDS[q.per][locale].replace('{n}', amount);
}
