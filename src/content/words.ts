import type { WordEntry } from './types';
import { HSK1_ALL_WORDS } from './vocab/hsk1-all';
import { HSK3_ALL_WORDS } from './vocab/hsk3-all';
import { HSK4_ALL_WORDS } from './vocab/hsk4-all';
import { HSK5_ALL_WORDS } from './vocab/hsk5-all';
import { HSK6_ALL_WORDS } from './vocab/hsk6-all';
import { TRACK_WORDS } from './vocab/tracks';
import { LIFE_WORDS } from './vocab/life';
import { LIFE_EAT_WORDS } from './vocab/life-eat';
import { LIFE_GO_WORDS } from './vocab/life-go';
import { LIFE_SHOP_COMPOUNDS, LIFE_SHOP_WORDS } from './vocab/life-shop';
import { LIFE_FRIENDS_WORDS } from './vocab/life-friends';
import { LIFE_STAY_WORDS } from './vocab/life-stay';
import { LIFE_CARE_WORDS } from './vocab/life-care';
import { WORK_WORDS } from './vocab/work';
import { WORK_2F_WORDS } from './vocab/work-2f';
import { WORK_3F_WORDS } from './vocab/work-3f';
import { WORK_A_WORDS } from './vocab/work-a';
import { WORK_B_WORDS } from './vocab/work-b';
import { WORK_C_WORDS } from './vocab/work-c';
import { WORK_D_WORDS } from './vocab/work-d';
import { EXAM_NAMES } from './vocab/exam-names';
import { STUDY_WORDS } from './vocab/study';
import { HSK1_CORE_WORDS } from './vocab/hsk1-core';
import { HSK1_U6_WORDS } from './vocab/hsk1-u6';
import { HSK1_U7_WORDS } from './vocab/hsk1-u7';
import { HSK1_U8_WORDS } from './vocab/hsk1-u8';
import { HSK1_U9_WORDS } from './vocab/hsk1-u9';
import { HSK1_U10_WORDS } from './vocab/hsk1-u10';
import { HSK1_U11_WORDS } from './vocab/hsk1-u11';
import { HSK1_U12_WORDS } from './vocab/hsk1-u12';
import { HSK1_U13_WORDS } from './vocab/hsk1-u13';
import { HSK1_U15_WORDS } from './vocab/hsk1-u15';
import { HSK1_U14_WORDS } from './vocab/hsk1-u14';
import { HSK2_U1_WORDS } from './vocab/hsk2-u1';
import { HSK2_U2_WORDS } from './vocab/hsk2-u2';
import { HSK2_U3_WORDS } from './vocab/hsk2-u3';
import { HSK2_U4_WORDS } from './vocab/hsk2-u4';
import { HSK2_U5_WORDS } from './vocab/hsk2-u5';
import { HSK2_U6_WORDS } from './vocab/hsk2-u6';
import { HSK2_U7_WORDS } from './vocab/hsk2-u7';
import { HSK2_U8_WORDS } from './vocab/hsk2-u8';
import { HSK2_U9_WORDS } from './vocab/hsk2-u9';
import { HSK2_U10_WORDS } from './vocab/hsk2-u10';
import { HSK2_U11_WORDS } from './vocab/hsk2-u11';
import { HSK2_U12_WORDS } from './vocab/hsk2-u12';
import { HSK2_U13_WORDS } from './vocab/hsk2-u13';
import { HSK4_U7_WORDS } from './vocab/hsk4-u7';
import { HSK4_U4_WORDS } from './vocab/hsk4-u4';
import { HSK4_U28_WORDS } from './vocab/hsk4-u28';
import { HSK4_U27_WORDS } from './vocab/hsk4-u27';
import { HSK3_U3_WORDS } from './vocab/hsk3-u3';
import { HSK4_U22_WORDS } from './vocab/hsk4-u22';
import { HSK4_U24_WORDS } from './vocab/hsk4-u24';
import { HSK3_U2_WORDS } from './vocab/hsk3-u2';
import { HSK4_U26_WORDS } from './vocab/hsk4-u26';
import { HSK4_U25_WORDS } from './vocab/hsk4-u25';
import { HSK3_U16_WORDS } from './vocab/hsk3-u16';
import { HSK3_U19_WORDS } from './vocab/hsk3-u19';
import { HSK3_U20_WORDS } from './vocab/hsk3-u20';
import { HSK3_U21_WORDS } from './vocab/hsk3-u21';
import { HSK3_U17_WORDS } from './vocab/hsk3-u17';
import { HSK3_U4_WORDS } from './vocab/hsk3-u4';
import { HSK3_U6_WORDS } from './vocab/hsk3-u6';
import { HSK3_U5_WORDS } from './vocab/hsk3-u5';
import { HSK3_U7_WORDS } from './vocab/hsk3-u7';
import { HSK3_U1_WORDS } from './vocab/hsk3-u1';
import { HSK3_U10_WORDS } from './vocab/hsk3-u10';
import { HSK3_U11_WORDS } from './vocab/hsk3-u11';
import { HSK3_U12_WORDS } from './vocab/hsk3-u12';
import { HSK4_U13_WORDS } from './vocab/hsk4-u13';
import { HSK4_U14_WORDS } from './vocab/hsk4-u14';
import { HSK4_U1_WORDS } from './vocab/hsk4-u1';
import { HSK4_U37_WORDS } from './vocab/hsk4-u37';
import { HSK3_U8_WORDS } from './vocab/hsk3-u8';
import { HSK3_U18_WORDS } from './vocab/hsk3-u18';
import { HSK4_U33_WORDS } from './vocab/hsk4-u33';
import { HSK4_U21_WORDS } from './vocab/hsk4-u21';
import { HSK3_U13_WORDS } from './vocab/hsk3-u13';
import { HSK3_U14_WORDS } from './vocab/hsk3-u14';
import { HSK3_U15_WORDS } from './vocab/hsk3-u15';
import { HSK4_U23_WORDS } from './vocab/hsk4-u23';
import { HSK4_U34_WORDS } from './vocab/hsk4-u34';
import { HSK4_U35_WORDS } from './vocab/hsk4-u35';
import { HSK4_U36_WORDS } from './vocab/hsk4-u36';
import { HSK3_U9_WORDS } from './vocab/hsk3-u9';
import { HSK4_U38_WORDS } from './vocab/hsk4-u38';
import { HSK4_U2_WORDS } from './vocab/hsk4-u2';
import { HSK4_U29_WORDS } from './vocab/hsk4-u29';
import { HSK4_U39_WORDS } from './vocab/hsk4-u39';
import { HSK4_U3_WORDS } from './vocab/hsk4-u3';
import { HSK4_U20_WORDS } from './vocab/hsk4-u20';
import { HSK4_U19_WORDS } from './vocab/hsk4-u19';
import { HSK4_U18_WORDS } from './vocab/hsk4-u18';
import { HSK4_U17_WORDS } from './vocab/hsk4-u17';
import { HSK5_U1_WORDS } from './vocab/hsk5-u1';
import { HSK5_U2_WORDS } from './vocab/hsk5-u2';
import { HSK5_U3_WORDS } from './vocab/hsk5-u3';
import { HSK5_U4_WORDS } from './vocab/hsk5-u4';
import { HSK5_U5_WORDS } from './vocab/hsk5-u5';
import { HSK5_U6_WORDS } from './vocab/hsk5-u6';
import { HSK5_U7_WORDS } from './vocab/hsk5-u7';
import { HSK5_U8_WORDS } from './vocab/hsk5-u8';
import { HSK5_U9_WORDS } from './vocab/hsk5-u9';
import { HSK5_U10_WORDS } from './vocab/hsk5-u10';
import { HSK5_U11_WORDS } from './vocab/hsk5-u11';
import { HSK6_U33_WORDS } from './vocab/hsk6-u33';
import { HSK6_U32_WORDS } from './vocab/hsk6-u32';
import { HSK6_U31_WORDS } from './vocab/hsk6-u31';
import { HSK6_U30_WORDS } from './vocab/hsk6-u30';
import { HSK6_U29_WORDS } from './vocab/hsk6-u29';
import { HSK6_U28_WORDS } from './vocab/hsk6-u28';
import { HSK6_U27_WORDS } from './vocab/hsk6-u27';
import { HSK6_U34_WORDS } from './vocab/hsk6-u34';
import { HSK6_U35_WORDS } from './vocab/hsk6-u35';
import { HSK6_U36_WORDS } from './vocab/hsk6-u36';
import { HSK6_U37_WORDS } from './vocab/hsk6-u37';
import { HSK6_U38_WORDS } from './vocab/hsk6-u38';
import { HSK6_U39_WORDS } from './vocab/hsk6-u39';
import { HSK6_U40_WORDS } from './vocab/hsk6-u40';
import { HSK6_U41_WORDS } from './vocab/hsk6-u41';
import { HSK6_U42_WORDS } from './vocab/hsk6-u42';
import { HSK6_U43_WORDS } from './vocab/hsk6-u43';
import { HSK6_U44_WORDS } from './vocab/hsk6-u44';
import { HSK5_U12_WORDS } from './vocab/hsk5-u12';
import { HSK5_U13_WORDS } from './vocab/hsk5-u13';
import { HSK5_U14_WORDS } from './vocab/hsk5-u14';
import { HSK5_U15_WORDS } from './vocab/hsk5-u15';
import { HSK5_U16_WORDS } from './vocab/hsk5-u16';
import { HSK5_U17_WORDS } from './vocab/hsk5-u17';
import { HSK5_U18_WORDS } from './vocab/hsk5-u18';
import { HSK5_U19_WORDS } from './vocab/hsk5-u19';
import { HSK5_U20_WORDS } from './vocab/hsk5-u20';
import { HSK5_U21_WORDS } from './vocab/hsk5-u21';
import { HSK6_U12_WORDS } from './vocab/hsk6-u12';
import { HSK6_U13_WORDS } from './vocab/hsk6-u13';
import { HSK6_U14_WORDS } from './vocab/hsk6-u14';
import { HSK6_U15_WORDS } from './vocab/hsk6-u15';
import { HSK6_U16_WORDS } from './vocab/hsk6-u16';
import { HSK6_U17_WORDS } from './vocab/hsk6-u17';
import { HSK6_U18_WORDS } from './vocab/hsk6-u18';
import { HSK6_U19_WORDS } from './vocab/hsk6-u19';
import { HSK6_U20_WORDS } from './vocab/hsk6-u20';
import { HSK6_U21_WORDS } from './vocab/hsk6-u21';
import { HSK6_U22_WORDS } from './vocab/hsk6-u22';
import { HSK5_U22_WORDS } from './vocab/hsk5-u22';
import { HSK5_U23_WORDS } from './vocab/hsk5-u23';
import { HSK5_U24_WORDS } from './vocab/hsk5-u24';
import { HSK5_U25_WORDS } from './vocab/hsk5-u25';
import { HSK5_U26_WORDS } from './vocab/hsk5-u26';
import { HSK5_U27_WORDS } from './vocab/hsk5-u27';
import { HSK5_U28_WORDS } from './vocab/hsk5-u28';
import { HSK5_U29_WORDS } from './vocab/hsk5-u29';
import { HSK5_U30_WORDS } from './vocab/hsk5-u30';
import { HSK5_U31_WORDS } from './vocab/hsk5-u31';
import { HSK6_U23_WORDS } from './vocab/hsk6-u23';
import { HSK6_U24_WORDS } from './vocab/hsk6-u24';
import { HSK6_U25_WORDS } from './vocab/hsk6-u25';
import { HSK6_U26_WORDS } from './vocab/hsk6-u26';
import { HSK5_U39_WORDS } from './vocab/hsk5-u39';
import { HSK5_U38_WORDS } from './vocab/hsk5-u38';
import { HSK5_U37_WORDS } from './vocab/hsk5-u37';
import { HSK5_U36_WORDS } from './vocab/hsk5-u36';
import { HSK5_U35_WORDS } from './vocab/hsk5-u35';
import { HSK5_U34_WORDS } from './vocab/hsk5-u34';
import { HSK5_U33_WORDS } from './vocab/hsk5-u33';
import { HSK5_U32_WORDS } from './vocab/hsk5-u32';
import { HSK6_U1_WORDS } from './vocab/hsk6-u1';
import { HSK6_U2_WORDS } from './vocab/hsk6-u2';
import { HSK6_U3_WORDS } from './vocab/hsk6-u3';
import { HSK6_U4_WORDS } from './vocab/hsk6-u4';

import { HSK6_U5_WORDS } from './vocab/hsk6-u5';
import { HSK6_U6_WORDS } from './vocab/hsk6-u6';
import { HSK6_U7_WORDS } from './vocab/hsk6-u7';
import { HSK6_U8_WORDS } from './vocab/hsk6-u8';
import { HSK6_U9_WORDS } from './vocab/hsk6-u9';
import { HSK6_U10_WORDS } from './vocab/hsk6-u10';
import { HSK6_U11_WORDS } from './vocab/hsk6-u11';
/**
 * WORDS is the vocabulary used by the prototype, keyed by the word itself.
 * Levels follow the HSK 3.0 syllabus (2025); a teaching researcher should
 * confirm each tag against the official word list before release.
 */
export const WORDS = {
  ...HSK1_ALL_WORDS,
  ...HSK3_ALL_WORDS,
  ...HSK4_ALL_WORDS,
  ...HSK5_ALL_WORDS,
  ...HSK6_ALL_WORDS,
  ...TRACK_WORDS,
  ...LIFE_WORDS,
  ...LIFE_EAT_WORDS,
  ...LIFE_GO_WORDS,
  ...LIFE_SHOP_WORDS,
  ...LIFE_SHOP_COMPOUNDS,
  ...LIFE_FRIENDS_WORDS,
  ...LIFE_STAY_WORDS,
  ...LIFE_CARE_WORDS,
  ...WORK_WORDS,
  ...WORK_2F_WORDS,
  ...WORK_3F_WORDS,
  ...WORK_A_WORDS,
  ...WORK_B_WORDS,
  ...WORK_C_WORDS,
  ...WORK_D_WORDS,
  ...EXAM_NAMES,
  ...STUDY_WORDS,
  ...HSK1_CORE_WORDS,
  ...HSK1_U6_WORDS,
  ...HSK1_U7_WORDS,
  ...HSK1_U8_WORDS,
  ...HSK1_U9_WORDS,
  ...HSK1_U10_WORDS,
  ...HSK1_U11_WORDS,
  ...HSK1_U12_WORDS,
  ...HSK1_U13_WORDS,
  ...HSK1_U15_WORDS,
  ...HSK1_U14_WORDS,
  ...HSK2_U1_WORDS,
  ...HSK2_U2_WORDS,
  ...HSK2_U3_WORDS,
  ...HSK2_U4_WORDS,
  ...HSK2_U5_WORDS,
  ...HSK2_U6_WORDS,
  ...HSK2_U7_WORDS,
  ...HSK2_U8_WORDS,
  ...HSK2_U9_WORDS,
  ...HSK2_U10_WORDS,
  ...HSK2_U11_WORDS,
  ...HSK2_U12_WORDS,
  ...HSK2_U13_WORDS,
  ...HSK4_U4_WORDS,
  ...HSK4_U28_WORDS,
  ...HSK4_U27_WORDS,
  ...HSK3_U3_WORDS,
  ...HSK4_U22_WORDS,
  ...HSK4_U24_WORDS,
  ...HSK3_U2_WORDS,
  ...HSK4_U26_WORDS,
  ...HSK4_U25_WORDS,
  ...HSK3_U16_WORDS,
  ...HSK3_U19_WORDS,
  ...HSK3_U20_WORDS,
  ...HSK3_U21_WORDS,
  ...HSK3_U17_WORDS,
  ...HSK3_U4_WORDS,
  ...HSK3_U6_WORDS,
  ...HSK3_U5_WORDS,
  ...HSK3_U7_WORDS,
  ...HSK3_U1_WORDS,
  ...HSK3_U10_WORDS,
  ...HSK3_U11_WORDS,
  ...HSK3_U12_WORDS,
  ...HSK4_U13_WORDS,
  ...HSK4_U14_WORDS,
  ...HSK4_U1_WORDS,
  ...HSK4_U37_WORDS,
  ...HSK3_U8_WORDS,
  ...HSK3_U18_WORDS,
  ...HSK4_U33_WORDS,
  ...HSK4_U21_WORDS,
  ...HSK3_U13_WORDS,
  ...HSK3_U14_WORDS,
  ...HSK3_U15_WORDS,
  ...HSK4_U23_WORDS,
  ...HSK4_U34_WORDS,
  ...HSK4_U35_WORDS,
  ...HSK4_U36_WORDS,
  ...HSK3_U9_WORDS,
  ...HSK4_U38_WORDS,
  ...HSK4_U2_WORDS,
  ...HSK4_U29_WORDS,
  ...HSK4_U39_WORDS,
  ...HSK4_U7_WORDS,
  ...HSK4_U3_WORDS,
  ...HSK4_U20_WORDS,
  ...HSK4_U19_WORDS,
  ...HSK4_U18_WORDS,
  ...HSK4_U17_WORDS,
  ...HSK5_U1_WORDS,
  ...HSK5_U2_WORDS,
  ...HSK5_U3_WORDS,
  ...HSK5_U4_WORDS,
  ...HSK5_U5_WORDS,
  ...HSK5_U6_WORDS,
  ...HSK5_U7_WORDS,
  ...HSK5_U8_WORDS,
  ...HSK5_U9_WORDS,
  ...HSK5_U10_WORDS,
  ...HSK5_U11_WORDS,
  ...HSK6_U34_WORDS,
  ...HSK6_U35_WORDS,
  ...HSK6_U36_WORDS,
  ...HSK6_U37_WORDS,
  ...HSK6_U38_WORDS,
  ...HSK6_U39_WORDS,
  ...HSK6_U40_WORDS,
  ...HSK6_U41_WORDS,
  ...HSK6_U42_WORDS,
  ...HSK6_U43_WORDS,
  ...HSK6_U44_WORDS,
  ...HSK5_U12_WORDS,
  ...HSK5_U13_WORDS,
  ...HSK5_U14_WORDS,
  ...HSK5_U15_WORDS,
  ...HSK5_U16_WORDS,
  ...HSK5_U17_WORDS,
  ...HSK5_U18_WORDS,
  ...HSK5_U19_WORDS,
  ...HSK5_U20_WORDS,
  ...HSK5_U21_WORDS,
  ...HSK6_U12_WORDS,
  ...HSK6_U13_WORDS,
  ...HSK6_U14_WORDS,
  ...HSK6_U15_WORDS,
  ...HSK6_U16_WORDS,
  ...HSK6_U17_WORDS,
  ...HSK6_U18_WORDS,
  ...HSK6_U19_WORDS,
  ...HSK6_U20_WORDS,
  ...HSK6_U21_WORDS,
  ...HSK6_U22_WORDS,
  ...HSK5_U22_WORDS,
  ...HSK5_U23_WORDS,
  ...HSK5_U24_WORDS,
  ...HSK5_U25_WORDS,
  ...HSK5_U26_WORDS,
  ...HSK5_U27_WORDS,
  ...HSK5_U28_WORDS,
  ...HSK5_U29_WORDS,
  ...HSK5_U30_WORDS,
  ...HSK5_U31_WORDS,
  ...HSK6_U23_WORDS,
  ...HSK6_U24_WORDS,
  ...HSK6_U25_WORDS,
  ...HSK6_U26_WORDS,
  ...HSK6_U27_WORDS,
  ...HSK6_U28_WORDS,
  ...HSK6_U29_WORDS,
  ...HSK6_U30_WORDS,
  ...HSK6_U31_WORDS,
  ...HSK6_U32_WORDS,
  ...HSK6_U33_WORDS,
  ...HSK5_U39_WORDS,
  ...HSK5_U38_WORDS,
  ...HSK5_U37_WORDS,
  ...HSK5_U36_WORDS,
  ...HSK5_U35_WORDS,
  ...HSK5_U34_WORDS,
  ...HSK5_U33_WORDS,
  ...HSK5_U32_WORDS,
  ...HSK6_U1_WORDS,
  ...HSK6_U2_WORDS,
  ...HSK6_U3_WORDS,
  ...HSK6_U4_WORDS,
  ...HSK6_U5_WORDS,
  ...HSK6_U6_WORDS,
  ...HSK6_U7_WORDS,
  ...HSK6_U8_WORDS,
  ...HSK6_U9_WORDS,
  ...HSK6_U10_WORDS,
  ...HSK6_U11_WORDS,
} as const satisfies Record<string, WordEntry>;

/** WordId is any key of the vocabulary list, checked at compile time. */
export type WordId = keyof typeof WORDS;

/** getWord returns a word entry widened to the shared WordEntry shape. */
export const getWord = (id: WordId): WordEntry => WORDS[id];

/** isWordId tells a word token from punctuation, so a sentence can be drawn word by word. */
export const isWordId = (token: string): token is WordId => token in WORDS;
