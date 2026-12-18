/**
 * events.ts lists every usage event the app records. Each one is anonymous: it says what was
 * done (a lesson finished, a tab opened), never who did it. docs/analytics.md explains which
 * metric each event feeds; add a new event there and in functions/api/events.ts (EVENT_NAMES)
 * in the same change.
 */

/** EventName is the wire name of each event, kept short and snake_case for the database. */
export const EventName = {
  FirstOpen: 'first_open',
  SessionStart: 'session_start',
  View: 'view',
  GoalsChosen: 'goals_chosen',
  StartSet: 'start_set',
  LessonStart: 'lesson_start',
  LessonDone: 'lesson_done',
  LessonQuit: 'lesson_quit',
  PracticeStart: 'practice_start',
  PracticeDone: 'practice_done',
  ExamStart: 'exam_start',
  ExamDone: 'exam_done',
  TestStart: 'test_start',
  TestDone: 'test_done',
  CheckStart: 'check_start',
  CheckDone: 'check_done',
  LinkOpen: 'link_open',
  PlanPick: 'plan_pick',
  Share: 'share',
  TalkWaitlist: 'talk_waitlist',
  SignIn: 'sign_in',
  LineChange: 'line_change',
  LocaleChange: 'locale_change',
  ScreenTime: 'screen_time',
  LevelView: 'level_view',
  GrammarOpen: 'grammar_open',
  WordOpen: 'word_open',
  VideoPlay: 'video_play',
  ExamPart: 'exam_part',
  OnboardStep: 'onboard_step',
  ThemeChange: 'theme_change',
} as const;
export type EventName = (typeof EventName)[keyof typeof EventName];

/** Practice names the kinds of practice that are not a course lesson. */
export const Practice = { Mistakes: 'mistakes', Weak: 'weak', Words: 'words', Grammar: 'grammar', Speak: 'speak' } as const;
export type Practice = (typeof Practice)[keyof typeof Practice];

/** StartMode is how a new learner set where they begin: from zero, by saying their level, or by a test. */
export const StartMode = { Beginner: 'beginner', Self: 'self', Test: 'test' } as const;
export type StartMode = (typeof StartMode)[keyof typeof StartMode];

/** LevelArea names the screens that have an HSK level switch, for level_view. */
export const LevelArea = { Learn: 'learn', Exams: 'exams' } as const;
export type LevelArea = (typeof LevelArea)[keyof typeof LevelArea];

/** Outbound names the links that leave the app, mostly to partners, so their clicks can be counted. */
export const Outbound = {
  UperCourses: 'uper_courses',
  UperClass: 'uper_class',
  UperCourseAdvice: 'uper_course_advice',
  UperAdvisor: 'uper_advisor',
  UperWhatsApp: 'uper_whatsapp',
  PathwayEnrol: 'pathway_enrol',
  PathwayAdvisor: 'pathway_advisor',
  StudyLibrary: 'study_library',
  TesterGroup: 'tester_group',
} as const;
export type Outbound = (typeof Outbound)[keyof typeof Outbound];

/**
 * AnalyticsEvent is one thing a learner did. item is the main subject (a lesson id, a paper id,
 * a screen) and value its one number (seconds spent, a score), so the dashboard can count and
 * average without unpacking props; props holds the rest.
 */
export type AnalyticsEvent =
  /** first_open is the first visit on this device; item is where the learner came from (utm_source, invite, a referring site, direct). */
  | { name: typeof EventName.FirstOpen; item: string }
  /** session_start opens a visit (a gap of 30 minutes starts a new one); value is the learner's streak in days. */
  | { name: typeof EventName.SessionStart; value: number }
  /** view is a screen or page opened: a tab, an Explore section or a Me page, e.g. "explore.courses" or "me.membership". */
  | { name: typeof EventName.View; item: string }
  | { name: typeof EventName.GoalsChosen; item: string; props: { goals: readonly string[] } }
  /** start_set records how a new learner set their starting point; value is how many units they skipped. */
  | { name: typeof EventName.StartSet; item: StartMode; value: number }
  | { name: typeof EventName.LessonStart; item: string }
  /** lesson_done: value is seconds taken; missed lists the question keys answered wrongly at least once. */
  | { name: typeof EventName.LessonDone; item: string; value: number; props: { n: number; missed: readonly string[] } }
  /** lesson_quit: value is the question the learner left on (0-based), key that question; failed means out of hearts. */
  | { name: typeof EventName.LessonQuit; item: string; value: number; props: { of: number; key: string; failed: boolean } }
  | { name: typeof EventName.PracticeStart; item: Practice; value: number }
  /** practice_done: value is seconds taken. */
  | { name: typeof EventName.PracticeDone; item: Practice; value: number; props: { n: number; missed: number } }
  | { name: typeof EventName.ExamStart; item: string }
  /** exam_done: value is the total score. */
  | { name: typeof EventName.ExamDone; item: string; value: number; props: { max: number } }
  /** test_start / test_done: item is jump (skip ahead) or placement; done's value is units skipped. */
  | { name: typeof EventName.TestStart; item: string }
  | { name: typeof EventName.TestDone; item: string; value: number }
  /** check_start / check_done are the scholarship self-check in Explore. */
  | { name: typeof EventName.CheckStart }
  | { name: typeof EventName.CheckDone }
  | { name: typeof EventName.LinkOpen; item: Outbound }
  /** plan_pick is a tap on a plan on the membership page; item is the plan's name. */
  | { name: typeof EventName.PlanPick; item: string }
  | { name: typeof EventName.Share }
  | { name: typeof EventName.TalkWaitlist }
  /** sign_in: item is the method; created is true for a new account. */
  | { name: typeof EventName.SignIn; item: string; props: { created: boolean } }
  | { name: typeof EventName.LineChange; item: string }
  | { name: typeof EventName.LocaleChange; item: string }
  /**
   * screen_time is time spent on one screen during a visit, summed on the device and sent when the
   * app is put away: item is the screen's key (src/analytics/screens.ts), value seconds, n how many times it was opened.
   */
  | { name: typeof EventName.ScreenTime; item: string; value: number; props: { n: number } }
  /** level_view is a tap on an HSK level tab; value is the level. */
  | { name: typeof EventName.LevelView; item: LevelArea; value: number }
  /** grammar_open is a grammar point opened in the handbook; item is its syllabus number. */
  | { name: typeof EventName.GrammarOpen; item: string }
  /** word_open is a word card opened on the Words page; item is the word id. */
  | { name: typeof EventName.WordOpen; item: string }
  /** video_play is a video watched; value is the seconds it stayed open. */
  | { name: typeof EventName.VideoPlay; item: string; value: number }
  /** exam_part is one part of a mock paper (listening, reading, writing); value is the seconds it took. */
  | { name: typeof EventName.ExamPart; item: string; value: number; props: { part: string; at: number } }
  /** onboard_step is a step of the first-run flow reached: intro, account, goal, level or tour. */
  | { name: typeof EventName.OnboardStep; item: string }
  /** theme_change is a new look picked under Me › Appearance. */
  | { name: typeof EventName.ThemeChange; item: string };

/**
 * Learner is what every event is sent with: the interface language, the current line and level,
 * whether signed in, and the learning goals picked on the first run (joined with "+"). The look in
 * use is added by usageData, which hears of it from the appearance store.
 */
export type Learner = { lang: string; line: string; level: number; signedIn: boolean; streak: number; goals: string };
