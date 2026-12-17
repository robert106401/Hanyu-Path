# UPER Education data feed

UPER Education keeps the data the app shows in Explore: live HSK classes (Courses) and the study
library (Study in China: scholarships, universities, admission news). UPER maintains it; the app
only reads it. The guide we send UPER (for Hui to forward) is the Claude Doc
“Mandarin Lines × UPER Education: data sheet guide”: https://claude.ai/artifact/CiZdcXgLhuBGJwg78J3qtk.
This file is the developer side of the same rules; keep the two in step.

## Where the app reads it

`src/partners/uperFeed.ts`, constant `UPER_FEED_SOURCE`:

- `{ kind: FeedKind.Off }` (now): the app shows the bundled class snapshot (`src/partners/uperClasses.ts`)
  and the empty library, exactly as before the feed existed.
- `{ kind: FeedKind.Sheet, tabs: { classes, scholarships, universities, news } }`: one published CSV
  link per tab (Google Sheets › File › Share › Publish to web › pick the tab › CSV).
- `{ kind: FeedKind.Json, url }`: one JSON object `{ classes, scholarships, universities, news }`, each
  a list of objects with the same field names as the columns. Arrays, `true`/`false` and `null` are
  allowed. The server must send `Access-Control-Allow-Origin: *` for the web app.

Switching on is a one-line change to that constant, and is a learner-visible change: it goes through
both review gates and gets a release note.

The app reads at start when its cached copy is older than an hour, then hourly while open; it keeps the
last good copy in AsyncStorage (`mandarinlines.uperFeed`) and shows it offline. A tab that fails to load
fails the whole read, so the last good copy stays. A row that does not parse is skipped and logged
(`console.warn('UPER feed: skipped rows', …)`, with tab and sheet row number); the rest still shows.

## Columns

Row 1 holds the column names, lower case. Extra columns are ignored. `_en` / `_id` pairs: an empty
Indonesian cell shows the English. Dates are `YYYY-MM-DD`; numbers are plain digits.

| Tab | Columns |
|---|---|
| `classes` | `level` 1–6 · `size` standard/small/one-to-one · `teacher_from_china` yes/no · `starts` (empty for one-to-one) · `schedule` e.g. `Mon, Thu 19:00-20:30; Sat 15:00-16:30` (WIB; empty for one-to-one) · `lessons` (45 min) · `price` (rupiah, what the learner pays) · `standard_price` (optional; when above `price` the card shows it struck through and the saving) · `url` (must be on `https://uperedu.com/`) |
| `scholarships` | `id` · `name_en/_id` · `sponsor_en/_id` · `degrees` bachelor, master, doctorate, language · `covers_en/_id` · `min_hsk` (empty = none/unconfirmed) · `deadline` date, `rolling`, or empty = not announced · `url` · `checked` |
| `universities` | `id` · `name_zh` · `name_en/_id` · `city_en/_id` · `majors_en/_id` (semicolons) · `teaching_en/_id` · `min_hsk` · `url` · `checked` |
| `news` | `id` · `date` · `title_en/_id` · `summary_en/_id` · `source` (required: news without an official source is not shown) |

`checked` shows on every library card; the library footer date is the latest `checked`/news date. The
Courses note date becomes the day of the last good read.

Run `npm run check:uper-feed` after touching the reader: it writes the bundled classes as a sheet and
reads them back, parses the guide's examples and the JSON form, and checks bad rows are reported.
