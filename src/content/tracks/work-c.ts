import type { Unit } from '../types';
import { WORK_C_CHECKIN } from './work-c-checkin';
import { WORK_C_HOTEL } from './work-c-hotel';
import { WORK_C_SHOP } from './work-c-shop';
import { WORK_C_COMPLAINT } from './work-c-complaint';

/** WORK_C_UNITS lists the built units of the work line's role pack C, 旅游酒店与零售 (Hotel & retail, Bali), in order. */
export const WORK_C_UNITS: readonly Unit[] = [WORK_C_CHECKIN, WORK_C_HOTEL, WORK_C_SHOP, WORK_C_COMPLAINT];
