# Placement and jump tests: how each question is shown

A test question checks **one skill**. A lesson gives help (pinyin, sound, pictures, a character
asking, tap-a-word cards); a test takes away every help that would let the learner answer with a
different skill than the one being checked.

The code: `testReadingFor(level)` in `src/components/readingMode.ts` sets the reading mode for every
question in `src/screens/placement/TestScreen.tsx`. Exercises read `useReading().test` and
`PinyinMode.Off` to drop their helps.

## Pinyin

| Level of the question | Pinyin |
| --- | --- |
| HSK 1–2 | Shown over the hanzi, never hidden behind a tap. The course teaches HSK 1–2 with pinyin always on, and the HSK 1–2 papers print it too. |
| HSK 3 and up | None, and nothing to tap to reveal it (`PinyinMode.Off`), as on the HSK 3+ papers. |

## Question types used in tests

| Type | Skill checked | Shown | Not shown |
| --- | --- | --- | --- |
| Choose meaning (`choose_meaning`) | Reading a word | The hanzi, large, alone (pinyin by the rule above) | Play button, character avatar, tap-to-reveal |
| Choose hanzi (`choose_hanzi`) | Recognising the written word for a meaning | The meaning; hanzi answers (pinyin by the rule above) | Word pictures |
| Listen (`listen`) | Listening | Play and slow-play buttons; hanzi answers | The word's text and pinyin (pinyin would make it a sound-to-spelling match) |
| Build a sentence (`build`) | Writing order / grammar | The sentence to translate, as plain text; hanzi tiles (pinyin by the rule above) | Character avatar |
| Respond (`respond`) | Reading a line and choosing a reply | The line as text (pinyin by the rule above) | Play button, “show text” toggle, character avatar |
| Cloze (`cloze`) | Reading in context | Hanzi only | — |
| Read passage (`read_passage`) | Reading a passage | The passage (pinyin by the rule above) | Tap-a-word cards with meaning and sound |

After a question is graded, the feedback may say the answer aloud: the skill has already been checked.

## The test frame

- The level page always offers the test (“Not sure? Take a 10-min test”), before or after a level is
  picked. Before a pick it starts at HSK 2; the walk steps down to HSK 1 if that is too high.
- The top label says “Question n of about 20 · Checking HSK n”. The test adapts, so 20 is an estimate;
  past 20 the label drops “of about”.
- The first question carries one line of expectation: the test finds the level in as few questions as
  possible, usually about 20.

New question types added to tests must get a row here and follow the one-skill rule.
