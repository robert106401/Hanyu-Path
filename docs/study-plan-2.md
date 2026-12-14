# Brief: write study-line (留学线) units for Mandarin Lines

Six parallel threads write the remaining 20 units of the "Study in China" line (product name Mandarin Lines).
Start your branch from `claude/project-thread-uivzwz` (it has Character.Professor). Open a draft PR with base
`claude/project-thread-uivzwz`, don't merge it; report it to the lead thread "制作留学线后续站点", which merges all six,
builds screenshots for Hui, and only then merges to main.

## Setup
- `npm ci`.
- Checks: `npx tsc --noEmit -p .` and `npm run -s check:content` must be green.
- Auto-play your units in a browser before you finish: `npm run build:preview` (writes dist/single.html; takes a few minutes),
  then `npx tsx e2e/dump-tracks.ts <filter> > /tmp/<you>-steps.json` and
  `node e2e/tracks.mjs /tmp/<you>-steps.json dist/single.html 390x844 /tmp/<you>-shots`.
  Read e2e/dump-tracks.ts and e2e/tracks.mjs to see how the filter / section tabs work. Zero errors, no CTA off-screen.
  
## Read first (in repo)
- `docs/study-plan.md` — rules and unit cards for stations 1–2 (follow the SAME rules and structure).
- Built examples: `src/content/tracks/study-arrive-courses.ts`, `study-arrive-halal.ts`, `study-apply-test.ts`, and a work-line HSK 4 unit
  in `src/content/tracks/work-*.ts`. Types in `src/content/types.ts`. Scene exercise kinds in `src/exercises/SceneExercises.tsx`.
- `src/content/lines.ts` — STUDY line; the planned stops for sections `class`, `academic`, `csca` are there with ids/titles.
  Wire your unit in: import it and pass it as the 5th arg of its `stop(...)` (keep the id; you may refine titles).
- `src/content/vocab/study.ts` (names + scene words), `src/components/scenes/study.tsx` (pictures for taught words, needed for level ≤ 4 units).
- `scripts/check-content.ts` — what is enforced.
- For HSK 5 units also read `docs/hsk5-6-writing-guide.md` (tokenisation pitfalls: 只_zhi, 过_guo, 上海 splits, 、 is not a token, etc.).

## Story & people
Rizky 里兹基 (learner plays him; from Surabaya, engineering/computing) and Ayu 阿玉 (Medan, Chinese-Indonesian, international trade/economics)
study a bachelor's degree at the made-up 海川大学 in 杭州. People: `Character.Advisor` 周老师 (international college), `Character.Roommate` 努尔兰
(Kazakh, Muslim), `Character.Friend` 林晓 (Chinese study buddy, economics 2nd year, talks fast; speaker label shows 朋友, call her 林晓 in text),
`Character.Professor` 刘教授 (Rizky's major teacher; in station 4 becomes his supervisor — say 指导老师/刘教授, NOT 导师 which is HSK 6),
`Character.Ayu`, `Character.Staff`. Professor was just added to types/reading/characters; the proper-name word 刘教授 does NOT exist yet:
the worker who writes `study-class-first` adds `刘教授` to vocab/study.ts (proper, level 4) with a picture and teaches it; other workers may
use 刘教授 in sentences and should add the same entry only if missing in their worktree (the lead dedupes on merge — use exactly:
`刘教授: { hanzi: '刘教授', pinyin: 'Liú jiàoshòu', level: 4, proper: true, gloss: { en: 'Professor Liu', id: 'Profesor Liu' } }`).
Story arc: Rizky barely follows his first major class; Ayu gets pulled into group work by Lin Xiao; both pass finals; in station 4 Rizky joins
Professor Liu's lab and Ayu asks her first question in Chinese at a lecture; year ends with them recording advice for next year's Indonesian students.

## Hard rules (owner insists)
- Levels: station 3 `class` units are `level: 4` (only HSK 1–4 words). Station 4 `academic` and `csca` units are `level: 5`
  (HSK 1–5 words; 宿舍/论文/实验/报告/讲座/发言/观点/分析/结论/提交/物理/化学/计算机/教材/学分 are fine at level 5).
  NEVER use a word above the unit's level. HSK 6 words (导师, 截止, 必修, 选修, 文科, 理科, 学位) — rephrase.
  Station 3 must avoid level-5 words: 论文→作业/文章, 报告→介绍/讲, 讲座→(don't), 发言→说/回答, 宿舍→留学生楼, 提交→交.
- Scene words: ≤ 6 per unit, marked `scene: true`, must be absent from the 1–6 syllabus and not splittable (checker enforces). Prefer 0–3.
  Never use an HSK-6 word as a "scene word" to sneak it in. Already-taught scene words (see vocab/study.ts, vocab/life.ts, vocab/work*.ts) may be reused, not re-taught.
  Subject terms in CSCA units (函数, 方程…) count as scene words only if the checker accepts them.
- CSCA facts: ONLY these verified facts — run by CSC (国家留学基金委), first sitting 2025-12-21, from 2026 five sittings a year (Jan/Mar/Apr/Jun/Dec);
  专业中文 90 min, 80 objective multiple-choice questions, scored out of 100, Chinese only, humanities and science versions;
  maths/physics/chemistry 60 min / 48 questions each; mostly home-based online test for now. Third-party: six question types
  (识解汉字, 选词填空, 辨析词语, 选词成段, 补全语句, 阅读理解). Never copy official questions; all items original; don't claim
  question counts per type or score conversions. Culture cards say "check the official CSCA notice".
- Facts about Chinese universities: general practice only, remind to follow the school's notice. No real school names.
- UPER Education may only be called "official partner"; don't invent other institutions. You likely don't need either.
- Style: mature, not cutesy. Pictures in scenes/study.tsx follow the existing flat mature style there.
- Text is original. English + Indonesian glosses for everything (Indonesian natural, not literal).
- Each unit: 4 lessons — warm-up (new words + picture + match/build) → understand (realistic material Spot + Overhear + culture card) →
  speak (Chat with branches; every wrong option has a `reaction` where the other person follows up or misunderstands; Respond; Speak) →
  challenge (no hints; mix). Material ≤ 5 rows. Unit has `goal`. Doc-comment the exported unit const like the examples.
- Keep exported names `STUDY_<SECTION>_<NAME>` and file `src/content/tracks/study-<section>-<name>.ts`.

## Split (unit cards: planning doc https://claude.ai/artifact/MPAnprBvBvYZwNj9Uue3RN sections 4–5)
- A: study-class-first (teaches 刘教授), -ask, -email, -group (level 4)
- B: study-class-library, -exams, -talk (level 4)
- C: study-academic-lecture, -textbook, -lab, -article (level 5)
- D: study-academic-discuss, -paper, -advisor, -final (level 5)
- E: csca-chinese-hanzi, -words, -logic (level 5)
- F: csca-chinese-reading, -timed (level 5)
Only edit your own unit files plus additive entries in lines.ts / vocab/study.ts / scenes/study.tsx, to keep merges easy.
If the checker requires 刘教授 to be taught before use in your units, teach it in your first unit and say so (lead dedupes).

## When done
Report to the lead thread: PR link, units written (id, one-line summary), scene words/names added, anything you changed in
shared files (lines.ts, vocab/study.ts, scenes/study.tsx, types, checker, e2e), check results, and pitfalls found. Keep it short.
