import type { Unit } from '../types';
import { WORK_A_DOCS } from './work-a-docs';
import { WORK_A_MINUTES } from './work-a-minutes';
import { WORK_A_EMAIL } from './work-a-email';
import { WORK_A_INTERPRET } from './work-a-interpret';

/** WORK_A_UNITS lists the built units of the work line's role pack A, 办公室与翻译 (Office & interpreting, Jakarta office), in order. */
export const WORK_A_UNITS: readonly Unit[] = [WORK_A_DOCS, WORK_A_MINUTES, WORK_A_EMAIL, WORK_A_INTERPRET];
