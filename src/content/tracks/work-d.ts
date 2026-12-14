import type { Unit } from '../types';
import { WORK_D_COMPARE } from './work-d-compare';
import { WORK_D_DEAL } from './work-d-deal';
import { WORK_D_SERVICE } from './work-d-service';
import { WORK_D_WELCOME } from './work-d-welcome';

/** WORK_D_UNITS lists the built units of the work line's role pack D, 门店销售 (Store sales, Jakarta EV showroom), in order. */
export const WORK_D_UNITS: readonly Unit[] = [WORK_D_WELCOME, WORK_D_COMPARE, WORK_D_DEAL, WORK_D_SERVICE];
