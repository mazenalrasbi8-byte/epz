# EPZ (English Practice Zone): notes for Claude

## Every change must raise the site version

Students' phones only fetch new files when the site version goes up. On every change to any site file:

1. Raise `window.EPZ_VERSION` near the top of `index.html` (format `YYYY.MM.DD.NN`, e.g. `2026.12.01.01`, then `.02` for a second release that day).
2. Put the same value in `version.json` (`{"v":"2026.12.01.01"}`).

Both must match. Every script and data file is loaded with `?v=<EPZ_VERSION>`, so there are no per-file version numbers to bump.
Open pages check `version.json` (never cached) and update themselves when it is newer; see `epz-patch:update` in `index.html`.

## Never clear students' saved progress

Progress lives in `localStorage` on each phone (`epz-simple-v1`, `epz-learn-v1` and other `epz-*` keys). Never call `localStorage.clear()` or delete these keys to fix an update or cache problem.

## Delivery

The owner uploads changed files to GitHub by hand from a phone. When delivering, list each file with the folder it goes in, and always include `version.json` and `index.html`.

## Activity log (Teacher panel analytics)

Every activity is logged for the Teacher panel by `epz-patch:log` in `index.html` (records go to Supabase through `epz-analytics.sql`).

- A new activity or game must call `epzLog("begin", {...})` when it starts, `epzLog("answer", ok, question, given, right, skill)` for each answer and `epzLog("end", "done" | "fail" | "quit", {...})` when it ends. Rounds that go through `recordRound()` end automatically.
- `epzLog` never throws, so logging can never break an activity. The logger only reads the student's state; it must never change or clear it.
- Gate Rush logs from `gaterush/ui.js` (see `epz-patch:log` there).
- The Teacher panel is `t-69487315.html`; its analytics screens are in `teacher-analytics.js`. Add new mode names to `MODES` in that file.
