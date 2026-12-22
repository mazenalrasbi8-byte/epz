# epz

English Practice Zone — a static site (`index.html`) with Supabase for the shared class ranking.

## Gate Rush (replaces the Challenge tab)

A 3D parkour race with English question doors. One map ("Sunrise Fort Run").

- Code: `gaterush/*.js`, loaded only when a student opens the Gate Rush tab (Three.js from the CDN, no model files).
- Questions (`gaterush/questions.js`): Grammar and Vocabulary only, at the level the student chose on the Practice page (Easy, Medium or Hard). Each 6-gate race asks 3 grammar and 3 vocabulary questions, read from that level's grammar and vocabulary Parts (`easy/`, `medium/`, `hard/` data) and the Word of the Day words of the same level. Topic maps ask 2 of the 3 grammar questions on their topic when the level teaches it. Book mode asks the chosen Book 9A lesson's grammar and vocabulary questions. There is no separate Gate Rush question bank.
- Shared weekly leaderboard, prizes and champions: run `gate-rush.sql` **once** in the Supabase SQL editor
  (change the teacher key in it first). Without it the game still works and keeps results on the phone.
- The card duel is unchanged and reachable from the Gate Rush screen (`#duel`).
- More maps later: add a file that registers `GR.maps.<id>` (see `gaterush/map-fort.js`); the engine does not change.
- Map check (developer tool, not linked from the site): serve the folder and open `gaterush/check-maps.html`. It builds every map in Normal and Easy parkour and reports whether the finish can be reached, how hard the hardest required jump is in each stretch between gates, whether any question gate can be skipped, fairness warnings, and obstacles that repeat across maps. Run it after every map change.

## Grade 10 Book (`#book`, Grade 10 only)

Lessons that follow the Grade 10 Classbook *English for Me 10B*, so students can prepare before the teacher's lesson. Grade 10 students (and guests practising Grade 10) see it on the Book tab. Grade 9 keeps its own Book path; Grades 11 and 12 are unchanged.

- Code: `book10/book.js` (units and lessons, lesson page, stage player, final assessment and report, progress), loaded only when a Grade 10 student opens the Book tab.
- Content: `book10/data/<lesson>.js` (for example `u1-1.js` = Unit 1, Lesson 1). Each Classbook section is its own lesson: Overview, Reading and Understanding, Grammar and Vocabulary, Listening and Speaking, Writing, Project. A lesson goes live when its file exists and its id is in `B.READY` in `book10/book.js`.
- A lesson = learning stages (explanations, new words with IPA, Arabic and an example, practice with immediate feedback and a second question after a mistake) and a final assessment (score, percentage, topics understood, topics to practise, links back to the right stage).
- Progress: `state.b10`, per grade and class (lesson started, stages done, word results, assessment scores, time). The assessment is a normal round (`b10-<lesson>`), so points and ranking work as usual. The Teacher panel shows stages and assessments as "Grade 10 Book lessons".
- Written so far: all of Unit 1 (Stories, pages 2–13): Overview, Reading and Understanding, Grammar and Vocabulary, Listening and Speaking, Writing and Project. All of Unit 2 (Healthy Lifestyle, pages 14–25): Overview, Reading and Understanding, Grammar and Vocabulary, Listening and Speaking, Writing and Project. All of Unit 3 (The Future of Transport, pages 26–37): Overview, Reading and Understanding, Grammar and Vocabulary, Listening and Speaking, Writing and Project. Unit 4 (Entrepreneurship): Lesson 1 (Overview, pages 38–39), Lesson 2 (Reading and Understanding, pages 40–41), Lesson 3 (Grammar and Vocabulary, pages 42–43), Lesson 4 (Listening and Speaking, pages 44–45) and Lesson 5 (Writing, pages 46–47).

## Easy Level course (`#easy`)

7 skills, 45 topics, 225 tests, 2,250 questions: one shared curriculum for Grades 9 to 12, with progress kept per grade and class (`state.easy`).

- Code: `easy/course.js` (curriculum, screens, Learn viewer, scoring), loaded only when a student opens the course.
- Content: `easy/data/<skill>-<n>.js`, one file per Part (a Learn section and exactly 5 tests of 10 questions). Loaded when that Part opens.
- A skill goes live when its files exist and it is added to `E.READY` in `easy/course.js`. Written so far: Grammar (12), Vocabulary (8), Reading (5), Listening (5), Build Sentences (5), Story Order (5) and Fix the Mistake (5): all 7 skills, 45 topics, 225 tests, 2,250 questions.
- Check content before merging: see `easy/validate.js`.
- Grammar at all three levels (Easy 12, Medium 14, Hard 15 topics) covers all 12 tenses and all five conditionals. Topics added later keep new file numbers (saved progress is stored by file number), and `E.ORDER` in each `course.js` sets the order students see; the "Part N" label follows that order. Check all Grammar topics with `check-grammar.html` (serve the folder and open it).
- Tests are normal EPZ activities (ids `ez-<skill>-<part>-<test>`), so points, streaks, badges and the ranking work as before. Retakes only earn points for answers that beat the best score.
## Updates reach every phone

The site version is `window.EPZ_VERSION` in `index.html` and must match `version.json`. Raise both on every change (see CLAUDE.md). Open pages check `version.json` and update themselves at a safe moment (never during a game); saved progress is never touched. The version is shown at the bottom of the home screen.

## Teacher panel analytics

The Teacher panel (`t-69487315.html`) has Dashboard, Games and Learning tabs, a full profile for each student (time on EPZ, game modes, skills, topics, mistakes, timeline) and CSV reports. They read the activity log that every phone sends (`epz-patch:log` in `index.html`).

One-time setup: in Supabase open SQL Editor, paste the whole `epz-analytics.sql` and press Run. It only adds new tables and functions and uses the existing teacher code. Until then, phones keep their records (up to 600) and send them later. Records start on the day the log goes live; real results already saved on a phone are sent once and marked "phone history".
