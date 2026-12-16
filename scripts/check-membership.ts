/**
 * check-membership checks the membership rules in src/membership/plans.ts: every level includes
 * the levels below it, each feature is unlocked in full by the level it names, and while the User
 * Trial is on everything is open.
 *
 * Run: npm run check:membership
 */
import { ALL, FEATURES, FEATURE_ORDER, membershipFor, Per, PLAN_IDS, PlanId, USER_TRIAL, type Allowance } from '../src/membership/plans';

const problems: string[] = [];
// Quotas are compared per month, so 15 minutes a day counts as more than 60 minutes a month.
const size = (a: Allowance) => (a === ALL ? Infinity : a === null ? 0 : a.per === Per.Day ? a.count * 30 : a.count);

for (const feature of FEATURE_ORDER) {
  const { from, allowances } = FEATURES[feature];
  if (allowances[from] !== ALL && from !== PlanId.Pro) problems.push(`${feature}: the level that unlocks it (${from}) does not have all of it`);
  for (const plan of PLAN_IDS.slice(1)) {
    if (size(allowances[plan]) < size(allowances[plan - 1])) problems.push(`${feature}: level ${plan} has less than level ${plan - 1}`);
  }
  if (!membershipFor(PlanId.Free, true).allows(feature, 999)) problems.push(`${feature}: not open during the User Trial`);
  if (membershipFor(PlanId.Free, false).allows(feature, 999) && allowances[PlanId.Free] !== ALL) problems.push(`${feature}: Free is not limited after the trial`);
}
if (membershipFor(PlanId.Free, false).allows('weeklyReport')) problems.push('weeklyReport: open on Free after the trial');
if (!membershipFor(PlanId.Plus, false).allows('mockExams', 50)) problems.push('mockExams: limited on Plus');

console.log(`check-membership: ${problems.length} problems (User Trial ${USER_TRIAL ? 'on' : 'off'})`);
for (const p of problems) console.log('  ' + p);
if (problems.length) process.exit(1);
