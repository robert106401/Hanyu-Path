import type { Unit } from '../types';
import { WORK_B_LIFE } from './work-b-life';
import { WORK_B_REPAIR } from './work-b-repair';
import { WORK_B_SAFETY } from './work-b-safety';
import { WORK_B_SHIFT } from './work-b-shift';

/** WORK_B_UNITS lists the built units of the work line's role pack B, 工业园与工厂 (Industrial park, Sulawesi factory), in order. */
export const WORK_B_UNITS: readonly Unit[] = [WORK_B_SAFETY, WORK_B_SHIFT, WORK_B_REPAIR, WORK_B_LIFE];
