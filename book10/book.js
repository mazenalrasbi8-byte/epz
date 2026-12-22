/* EPZ Grade 10 Book: English for Me, Grade 10, Semester B (Classbook). GRADE 10 ONLY.
   Shown on the Book tab (#book) when the student's grade is 10. Grade 9 keeps its own Book path in index.html.

   - Every Classbook section is its own lesson (Overview, Reading and Understanding, Grammar and Vocabulary,
     Listening and Speaking, Writing, Project), in the book's order. Lessons are never merged.
   - A lesson is a list of stages (learn, vocabulary, practice) and a final assessment.
   - Lesson content lives in book10/data/<lesson id>.js (for example book10/data/u1-1.js) and is loaded only
     when the student opens that lesson. A lesson goes live when its file exists and its id is in B.READY.
   - Progress is kept inside the student's saved state (state.b10), per grade and class, like the Easy course.
     Nothing here ever clears or rewrites other progress.
   - The final assessment is a normal EPZ round (recordRound, id b10-<lesson>), so points, ranking and the
     Teacher panel work as for every other activity. Stages are logged with epzLog (mode "book10"). */
(function () {
  var B = (window.EPZ_B10 = window.EPZ_B10 || {});
  B.lessons = B.lessons || {};
  B.add = function (l) { B.lessons[l.id] = l; };

  /* ---------------------------------------------------------------- the Classbook (English for Me 10B), in the book's order */
  var SECTIONS = ["Overview", "Reading and Understanding", "Grammar and Vocabulary", "Listening and Speaking", "Writing", "Project"];
  function unit(n, name, first, c, d, subs) {
    return { n: n, name: name, c: c, d: d, lessons: SECTIONS.map(function (t, i) {
      var p = first + i * 2;
      return { id: "u" + n + "-" + (i + 1), unit: n, n: i + 1, title: t, sub: (subs && subs[i]) || "", pages: p + "–" + (p + 1) };
    }) };
  }
  B.UNITS = [
    unit(1, "Stories", 2, "#B4236F", "#7E164C", ["What makes a story", "How the Bear Lost its Tail · Space Waste!", "Past tenses for storytelling · Synonyms, similes and metaphors", "Storytelling techniques", "The Kraken · The parts of a plot", "A comic strip"]),
    unit(2, "Healthy Lifestyle", 14, "#0B8F63", "#076447", ["What is a healthy lifestyle?", "Healthy Living for Teens", "Forming questions · Illnesses and symptoms", "At the doctor's · Question intonation", "A survey report", "A healthy living event"]),
    unit(3, "The Future of Transport", 26, "#1D5FD6", "#123F94", ["Transport now and in the future", "Hyperloop, self-driving car, jetpack, flying car", "Predicting the future · Idioms", "The hyperloop · Giving opinions", "An opinion essay: Flying Cars", "Present a new means of transport"]),
    unit(4, "Entrepreneurship", 38, "#C2410C", "#7C2D12", ["Business words · What is entrepreneurship?", "Entrepreneurship: definition, importance, types", "Indefinite pronouns · Compound adjectives", "An app entrepreneur · Persuasive language", "A formal request email", "Present a business pitch"])
  ];
  // lessons whose content is written and checked against the Classbook (the rest show "Coming soon")
  B.READY = { "u1-1": true, "u1-2": true, "u1-3": true, "u1-4": true, "u1-5": true, "u1-6": true, "u2-1": true, "u2-2": true, "u2-3": true, "u2-4": true, "u2-5": true, "u2-6": true, "u3-1": true, "u3-2": true, "u3-3": true, "u3-4": true, "u3-5": true, "u3-6": true, "u4-1": true, "u4-2": true, "u4-3": true, "u4-4": true, "u4-5": true, "u4-6": true };
  var ALL = [];
  B.UNITS.forEach(function (u) { u.lessons.forEach(function (l) { l.u = u; ALL.push(l); }); });
  var meta = function (id) { return ALL.filter(function (l) { return l.id === id; })[0] || null; };
  B.meta = meta;
  B.title = function (id) { var m = meta(id); return m ? "Unit " + m.unit + " · Lesson " + m.n + ": " + m.title : ""; };

  var PASS = 70;                     // assessment % that counts the lesson as ready for class
  var UNLOCK_ALL = /[?&]unlock=all\b/.test(location.search);

  var H = null;                      // the page's helpers (set by init)
  B.init = function (helpers) { H = helpers; addCss(); };

  /* ---------------------------------------------------------------- small helpers */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  // **bold** and *italic* in lesson text
  function fmt(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>").replace(/_{3,}/g, '<span class="blank">_____</span>'); }
  var plural = function (n, w) { return n + " " + w + (n === 1 ? "" : "s"); };
  var shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var now = function () { return new Date().toISOString(); };
  function mins(sec) { sec = Math.round(sec || 0); if (sec < 60) return sec ? "under 1 min" : "0 min"; var m = Math.round(sec / 60); return m < 60 ? m + " min" : Math.floor(m / 60) + " h " + (m % 60) + " min"; }
  function log(fn, a, b, c, d, e) { try { if (window.epzLog) window.epzLog(fn, a, b, c, d, e); } catch (err) {} }

  /* ---------------------------------------------------------------- progress: state.b10.p[grade-class][lesson id] */
  function pkey() { var s = H.state(); return s.grade === "guest" ? "guest-" + (s.practice || "10") : (s.grade || "") + "-" + (s.cls || ""); }
  function store() {
    var s = H.state();
    if (!s.b10 || typeof s.b10 !== "object") s.b10 = { p: {} };
    if (!s.b10.p) s.b10.p = {};
    var k = pkey();
    return s.b10.p[k] || (s.b10.p[k] = {});
  }
  function rec(id, make) {
    var p = store();
    if (!p[id] && make) p[id] = { t0: now(), sec: 0, st: {}, voc: { c: 0, n: 0 }, a: null };
    return p[id] || null;
  }
  B.rec = function (id) { return rec(id, false); };
  function stagesDone(l, r) { return r ? l.stages.filter(function (s) { return r.st[s.id] && r.st[s.id].d; }).length : 0; }
  // 0-100: the stages count for 80%, a passed assessment for the last 20%
  function pct(l, r) {
    if (!r) return 0;
    var s = stagesDone(l, r) / l.stages.length * 80;
    return Math.round(s + (r.a && r.a.best >= PASS ? 20 : 0));
  }
  function stageOpen(l, r, i) { return UNLOCK_ALL || i === 0 || !!(r && r.st[l.stages[i - 1].id] && r.st[l.stages[i - 1].id].d); }
  function testOpen(l, r) { return UNLOCK_ALL || stagesDone(l, r) === l.stages.length; }

  /* time spent learning: counted every 5 s while a lesson page is open, visible and used */
  var timer = null, lastUse = Date.now(), timeId = null, sinceSave = 0;
  ["pointerdown", "keydown", "touchstart", "scroll"].forEach(function (e) { window.addEventListener(e, function () { lastUse = Date.now(); }, { passive: true, capture: true }); });
  function startTime(id) {
    stopTime();
    timeId = id;
    timer = setInterval(function () {
      if (document.hidden || Date.now() - lastUse > 90000) return;
      var r = rec(timeId, true); r.sec = (r.sec || 0) + 5; sinceSave += 5;
      if (sinceSave >= 30) { sinceSave = 0; H.save(); }
    }, 5000);
  }
  function stopTime() { if (timer) { clearInterval(timer); timer = null; if (sinceSave) { sinceSave = 0; try { H.save(); } catch (e) {} } } timeId = null; }

  /* ---------------------------------------------------------------- loading a lesson's content */
  var loading = {};
  function loadLesson(id) {
    if (B.lessons[id]) return Promise.resolve(B.lessons[id]);
    return loading[id] || (loading[id] = new Promise(function (ok, bad) {
      var s = document.createElement("script");
      s.src = "book10/data/" + id + ".js?v=" + window.EPZ_VERSION;
      s.onload = function () { B.lessons[id] ? ok(B.lessons[id]) : bad(new Error("empty")); };
      s.onerror = function () { delete loading[id]; bad(new Error("load")); };
      document.head.appendChild(s);
    }));
  }

  /* ---------------------------------------------------------------- routes: #book, #book/u1-1, #book/u1-1/s2, #book/u1-1/test, #book/u1-1/report, #book/u1-1/words */
  B.route = function (h) {
    var parts = String(h || "book").split("/"), id = parts[1], sub = parts[2];
    stopTime();
    if (!id) { home(); return; }
    var m = meta(id);
    if (!m || !B.READY[id]) { location.replace("#book"); return; }
    H.app.innerHTML = '<section class="block b10-loading"><p class="muted">Loading the lesson…</p></section>';
    loadLesson(id).then(function (l) {
      l.meta = m;
      if (!sub) lessonPage(l);
      else if (sub === "words") wordBank(l);
      else if (sub === "report") report(l, null);
      else if (sub === "test") { var r = rec(id, false); testOpen(l, r) ? play(l, null) : location.replace("#book/" + id); }
      else {
        var i = l.stages.map(function (s) { return s.id; }).indexOf(sub);
        if (i < 0) { location.replace("#book/" + id); return; }
        stageOpen(l, rec(id, false), i) ? play(l, l.stages[i]) : location.replace("#book/" + id);
      }
    }).catch(function () {
      H.app.innerHTML = '<section class="block" style="text-align:center;padding:30px 12px"><h2>Book</h2><p>Could not load this lesson. Check your connection and try again.</p><a class="btn btn-primary" href="#book/' + esc(id) + '">Try again</a></section>';
    });
  };

  /* ---------------------------------------------------------------- the Book page: units and lessons */
  function home() {
    window.scrollTo(0, 0);
    var p = store(), ready = ALL.filter(function (l) { return B.READY[l.id]; }), doneN = 0, sec = 0, scores = [];
    ALL.forEach(function (l) { var r = p[l.id]; if (!r) return; sec += r.sec || 0; if (r.a) scores.push(r.a.best); if (r.done) doneN++; });
    var units = B.UNITS.map(function (u) {
      var live = u.lessons.filter(function (l) { return B.READY[l.id]; });
      var rows = u.lessons.map(function (l) {
        var r = p[l.id], on = !!B.READY[l.id], st = "", bar = 0;
        if (!on) st = '<span class="b10-chip soon">Coming soon</span>';
        else if (r && r.done) { st = '<span class="b10-chip ok">' + H.icon("check", 14) + " Ready for class</span>"; bar = 100; }
        else if (r) { bar = r.pc || 0; st = '<span class="b10-chip now">' + bar + "% done</span>"; }
        else st = '<span class="b10-chip new">Start</span>';
        var inner = '<span class="b10-ln">' + l.n + '</span><span class="b10-lt"><b>' + esc(l.title) + "</b>" + (l.sub ? "<small>" + esc(l.sub) + "</small>" : "") + '<small class="b10-pg">Classbook pages ' + esc(l.pages) + "</small>" + (on && r && !r.done ? '<span class="b10-bar"><i style="width:' + bar + '%"></i></span>' : "") + "</span>" + st;
        return on ? '<a class="b10-lrow" href="#book/' + l.id + '">' + inner + "</a>" : '<div class="b10-lrow off" aria-disabled="true">' + inner + "</div>";
      }).join("");
      return '<section class="b10-unit" style="--u:' + u.c + ";--ud:" + u.d + '"><div class="b10-ucover"><span class="b10-unum">' + u.n + '</span><div><span class="b10-ulbl">Unit ' + u.n + "</span><h2>" + esc(u.name) + "</h2><small>" + (live.length ? plural(live.length, "lesson") + " ready to learn" : "Lessons coming soon") + "</small></div></div>" + rows + "</section>";
    }).join("");
    var avg = scores.length ? Math.round(scores.reduce(function (a, b) { return a + b; }, 0) / scores.length) : null;
    H.app.innerHTML = H.top() +
      '<section class="b10-hero"><span class="b10-eyebrow">' + H.icon("bookpath", 16) + " English for Me · Grade 10B</span><h1>My Book</h1>" +
      "<p>Get ready for your English lessons <b>before</b> class: learn the new words, understand the lesson and practise, so you can take part from the start.</p>" +
      '<div class="b10-stats"><div><b>' + doneN + "/" + ready.length + "</b><span>lessons ready for class</span></div><div><b>" + mins(sec) + "</b><span>time learning</span></div><div><b>" + (avg == null ? "–" : avg + "%") + "</b><span>assessment average</span></div></div></section>" +
      units + '<footer class="foot">Open the lesson your teacher will teach next. Each lesson follows your Classbook. New lessons are added one at a time.</footer>';
  }

  /* ---------------------------------------------------------------- one lesson: its stages, the assessment and progress */
  function lessonPage(l) {
    window.scrollTo(0, 0);
    var r = rec(l.id, false), m = l.meta, u = m.u, done = stagesDone(l, r), nextI = -1;
    for (var i = 0; i < l.stages.length; i++) if (!(r && r.st[l.stages[i].id] && r.st[l.stages[i].id].d)) { nextI = i; break; }
    var a = r && r.a, goTo = nextI >= 0 ? "#book/" + l.id + "/" + l.stages[nextI].id : "#book/" + l.id + "/test";
    var goLbl = !r ? "Start the lesson" : nextI >= 0 ? "Continue: Stage " + (nextI + 1) : a ? "Take the assessment again" : "Take the final assessment";
    var steps = l.stages.map(function (s, i) {
      var sr = r && r.st[s.id], d = !!(sr && sr.d), open = stageOpen(l, r, i), cur = i === nextI;
      var cls = "b10-stage" + (d ? " done" : cur ? " now" : open ? "" : " locked");
      var score = sr && sr.n ? '<span class="b10-sc">' + sr.c + "/" + sr.n + " first try</span>" : "";
      var body = '<span class="b10-sn">' + (d ? H.icon("check", 18) : open ? i + 1 : H.icon("lock", 16)) + '</span><span class="b10-stx"><small>Stage ' + (i + 1) + "</small><b>" + esc(s.title) + "</b><span>" + esc(s.about) + "</span>" + score + "</span>";
      return open ? '<a class="' + cls + '" href="#book/' + l.id + "/" + s.id + '">' + body + "</a>" : '<div class="' + cls + '" aria-disabled="true">' + body + "</div>";
    }).join("");
    var tOpen = testOpen(l, r);
    var test = '<' + (tOpen ? 'a href="#book/' + l.id + '/test"' : 'div aria-disabled="true"') + ' class="b10-stage test' + (r && r.done ? " done" : tOpen ? " now" : " locked") + '"><span class="b10-sn">' + H.icon(tOpen ? "flag" : "lock", 18) + '</span><span class="b10-stx"><small>Final</small><b>Lesson assessment</b><span>' + plural(l.assess.qs.length, "question") + " on the whole lesson. Score " + PASS + "% or more to be ready for class.</span>" + (a ? '<span class="b10-sc">Best ' + a.best + "% · last " + a.last + "% · " + plural(a.n, "try") + "</span>" : "") + "</span></" + (tOpen ? "a" : "div") + ">";
    var weak = r && r.a && r.a.weak && r.a.weak.length ? '<section class="block b10-weak"><h3>' + H.icon("target", 18) + " Practise these again</h3><ul>" + r.a.weak.map(function (t) { var T = l.assess.topics[t], k = topicLink(l, t); return T && k ? '<li><a href="' + k.href + '">' + esc(T.name) + "</a><br><small class=\"muted\">→ " + esc(k.label) + "</small></li>" : ""; }).join("") + "</ul></section>" : "";
    H.app.innerHTML = H.top() +
      '<a class="b10-back" href="#book">' + H.icon("back", 18) + " My Book</a>" +
      '<section class="b10-lhero" style="--u:' + u.c + ";--ud:" + u.d + '"><span class="b10-eyebrow">Unit ' + u.n + ": " + esc(u.name) + " · Lesson " + m.n + " · Classbook pages " + esc(m.pages) + "</span><h1>" + esc(l.title) + "</h1><p>" + fmt(l.intro) + "</p>" +
      '<div class="b10-ring" style="--p:' + pct(l, r) + '"><b>' + pct(l, r) + "%</b></div>" +
      '<div class="b10-lstats"><span class="b10-pcchip" style="display:none">' + pct(l, r) + "% done</span><span>" + H.icon("check", 15) + " " + done + "/" + l.stages.length + " stages</span><span>" + H.icon("clock", 15) + " " + mins(r && r.sec) + "</span>" + (r && r.voc && r.voc.n ? "<span>" + H.icon("vocabulary", 15) + " Words " + Math.round(100 * r.voc.c / r.voc.n) + "%</span>" : "") + (a ? "<span>" + H.icon("medal", 15) + " Best " + a.best + "%</span>" : "") + "</div>" +
      '<a class="btn btn-big b10-go" href="' + goTo + '">' + H.icon("play", 20) + " " + goLbl + "</a></section>" +
      '<section class="block b10-goals"><h3>' + H.icon("target", 18) + " By the end you will be ready to</h3><ul>" + l.goals.map(function (g) { return "<li>" + fmt(g) + "</li>"; }).join("") + "</ul></section>" +
      weak +
      '<div class="b10-stages">' + steps + test + "</div>" +
      '<div class="b10-links"><a class="btn btn-ghost" href="#book/' + l.id + '/words">' + H.icon("vocabulary", 18) + " Word bank (" + Object.keys(l.words).length + ")</a>" + (a ? '<a class="btn btn-ghost" href="#book/' + l.id + '/report">' + H.icon("list", 18) + " My last assessment</a>" : "") + "</div>" +
      H.foot();
    if (r) startTime(l.id);
    H.setCleanup(stopTime);
  }
  function stageIndex(l, sid) { return l.stages.map(function (s) { return s.id; }).indexOf(sid); }
  // where to practise a topic again: one of the stages, or the word bank ("words")
  function topicLink(l, t) {
    var T = l.assess.topics[t]; if (!T) return null;
    if (T.stage === "words") return { href: "#book/" + l.id + "/words", label: "Word bank: listen to and read every word again" };
    var i = stageIndex(l, T.stage);
    return i < 0 ? null : { href: "#book/" + l.id + "/" + T.stage, label: "Stage " + (i + 1) + ": " + l.stages[i].title };
  }

  /* ---------------------------------------------------------------- vocabulary card */
  var SRC = { book: "New word in your Classbook", text: "Key word in this lesson", extra: "Helpful extra word (not a new word in the book)" };
  function wordCard(w) {
    return '<article class="b10-word"><div class="b10-wpic" aria-hidden="true">' + esc(w.pic || "📖") + '</div><div class="b10-wmain"><span class="b10-src ' + esc(w.src || "book") + '">' + esc(SRC[w.src || "book"]) + "</span>" +
      '<h2>' + esc(w.w) + ' <button class="icon-btn b10-say" type="button" data-say="' + esc(w.w) + '" aria-label="Listen to ' + esc(w.w) + '">' + H.icon("volume", 20) + "</button></h2>" +
      '<p class="b10-ipa">/' + esc(w.ipa) + '/ · <i>' + esc(w.pos) + "</i></p>" +
      '<p class="b10-def">' + fmt(w.def) + "</p>" +
      '<p class="b10-ar" lang="ar" dir="rtl">' + esc(w.ar) + "</p>" +
      '<p class="b10-ex">' + H.icon("play", 14) + " " + fmt(w.ex) + ' <button class="b10-sayx" type="button" data-say="' + esc(w.ex.replace(/\*/g, "")) + '" aria-label="Listen to the example">' + H.icon("volume", 16) + "</button></p>" +
      (w.note ? '<p class="b10-wnote">' + fmt(w.note) + "</p>" : "") + "</div></article>";
  }
  function bindSay(root) {
    root.querySelectorAll("[data-say]").forEach(function (b) { b.addEventListener("click", function () { H.speak(b.dataset.say, 0.85); }); });
  }
  function wordBank(l) {
    window.scrollTo(0, 0);
    var r = rec(l.id, false), seen = {};
    l.stages.forEach(function (s) { if (r && r.st[s.id]) s.steps.forEach(function (st) { if (st.k === "words") st.ids.forEach(function (w) { seen[w] = 1; }); }); });
    var ws = Object.keys(l.words).map(function (k) { return l.words[k]; });
    H.app.innerHTML = H.top() + '<a class="b10-back" href="#book/' + l.id + '">' + H.icon("back", 18) + " " + esc(l.title) + "</a>" +
      '<section class="block b10-goals"><p class="b10-wbl">Word bank · Unit ' + l.meta.unit + " Lesson " + l.meta.n + "</p><h1 class=\"b10-h1\">Words in this lesson</h1>" +
      '<p class="muted">Tap the speaker button to hear a word or an example.</p><ul class="b10-ul muted"><li><b>New word in your Classbook</b>: a word in bold in your book.</li><li><b>Key word in this lesson</b>: an important word from the text or the activities on these pages.</li><li><b>Helpful extra word</b>: it helps you understand, but it is not one of the book\'s words.</li></ul></section>' +
      '<div class="b10-words">' + ws.map(wordCard).join("") + "</div>" + H.foot();
    bindSay(H.app);
    startTime(l.id);
    H.setCleanup(stopTime);
  }

  /* ---------------------------------------------------------------- lesson content blocks */
  function blocks(list) {
    return (list || []).map(function (b) {
      if (typeof b === "string") return "<p>" + fmt(b) + "</p>";
      if (b.ul) return '<ul class="b10-ul">' + b.ul.map(function (x) { return "<li>" + fmt(x) + "</li>"; }).join("") + "</ul>";
      if (b.ex) return '<div class="b10-exbox">' + b.ex.map(function (x) { return "<p>" + fmt(x) + "</p>"; }).join("") + "</div>";
      if (b.note) return '<p class="b10-note">' + H.icon("star", 16) + "<span>" + fmt(b.note) + "</span></p>";
      if (b.svg) return '<div class="b10-svg">' + b.svg + "</div>";
      if (b.table) return '<div class="b10-tblw"><table class="b10-tbl">' + b.table.map(function (row, i) { return "<tr>" + row.map(function (c) { return i ? "<td>" + fmt(c) + "</td>" : "<th>" + fmt(c) + "</th>"; }).join("") + "</tr>"; }).join("") + "</table></div>";
      if (b.cards) return '<div class="b10-cards">' + b.cards.map(function (c) { return '<div class="b10-card"><span aria-hidden="true">' + esc(c[0]) + "</span><b>" + fmt(c[1]) + "</b><small>" + fmt(c[2]) + "</small></div>"; }).join("") + "</div>";
      return "";
    }).join("");
  }

  /* ---------------------------------------------------------------- extra question types (the rest use the site's own question player) */
  // sort: tap (or drag) each word into the right group
  function sortQ(q, area, ctx) {
    var items = [], placed = {}, sel = null, locked = false;
    q.groups.forEach(function (g, gi) { g.items.forEach(function (t) { items.push({ t: t, g: gi }); }); });
    items = shuffle(items).map(function (x, i) { x.i = i; return x; });
    area.innerHTML = '<p class="q-label">' + H.icon("list", 18) + " Tap a word, then tap its group. You can also drag it.</p>" + (q.prompt ? '<h2 class="q-prompt small-prompt">' + fmt(q.prompt) + "</h2>" : "") +
      '<div class="b10-pool" id="b10-pool"></div><div class="b10-groups">' + q.groups.map(function (g, gi) { return '<div class="b10-group" data-g="' + gi + '"><b>' + fmt(g.name) + '</b><div class="b10-gin" data-gin="' + gi + '"></div></div>'; }).join("") + "</div>";
    var pool = area.querySelector("#b10-pool");
    function chip(x, res) { return '<button type="button" class="b10-chipw' + (sel === x.i ? " sel" : "") + (res ? " " + res : "") + '" data-i="' + x.i + '">' + esc(x.t) + "</button>"; }
    function draw(results) {
      pool.innerHTML = items.filter(function (x) { return placed[x.i] == null; }).map(function (x) { return chip(x); }).join("") || '<span class="muted small">All words are in groups. Press Check.</span>';
      area.querySelectorAll("[data-gin]").forEach(function (box) {
        var gi = +box.dataset.gin;
        box.innerHTML = items.filter(function (x) { return placed[x.i] === gi; }).map(function (x) { return chip(x, results ? (x.g === gi ? "correct" : "wrong") : ""); }).join("");
      });
      ctx.setReady(Object.keys(placed).length === items.length);
    }
    function put(i, gi) { if (gi == null) delete placed[i]; else placed[i] = gi; sel = null; draw(); }
    area.addEventListener("click", function (e) {
      if (locked || dragMoved) return;
      var c = e.target.closest(".b10-chipw"), g = e.target.closest(".b10-group");
      if (c) { var i = +c.dataset.i; if (placed[i] != null && sel !== i) { put(i, null); return; } sel = sel === i ? null : i; draw(); return; }
      if (g && sel != null) put(sel, +g.dataset.g);
    });
    // drag and drop with pointer events (works with a finger and a mouse)
    var drag = null, dragMoved = false;
    area.addEventListener("pointerdown", function (e) {
      var c = e.target.closest(".b10-chipw"); if (!c || locked) return;
      drag = { i: +c.dataset.i, x: e.clientX, y: e.clientY, el: null, src: c }; dragMoved = false;
    });
    window.addEventListener("pointermove", onMove, { passive: false });
    window.addEventListener("pointerup", onUp);
    function onMove(e) {
      if (!drag) return;
      if (!drag.el) {
        if (Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) < 10) return;
        dragMoved = true;
        drag.el = drag.src.cloneNode(true); drag.el.classList.add("b10-ghost"); document.body.appendChild(drag.el);
        drag.src.style.opacity = ".35";
      }
      e.preventDefault();
      drag.el.style.left = e.clientX + "px"; drag.el.style.top = e.clientY + "px";
      area.querySelectorAll(".b10-group").forEach(function (g) { g.classList.remove("over"); });
      var t = document.elementFromPoint(e.clientX, e.clientY), g = t && t.closest && t.closest(".b10-group");
      if (g && area.contains(g)) g.classList.add("over");
    }
    function onUp(e) {
      if (!drag) return;
      var d = drag; drag = null;
      if (d.el) {
        d.el.remove();
        var t = document.elementFromPoint(e.clientX, e.clientY), g = t && t.closest && t.closest(".b10-group"), p = t && t.closest && t.closest("#b10-pool");
        area.querySelectorAll(".b10-group").forEach(function (x) { x.classList.remove("over"); });
        if (g && area.contains(g)) put(d.i, +g.dataset.g); else if (p) put(d.i, null); else draw();
        setTimeout(function () { dragMoved = false; }, 0);
      }
    }
    draw();
    var correct = function () { return q.groups.map(function (g) { return g.name.replace(/\*/g, "") + ": " + g.items.join(", "); }).join(" · "); };
    return {
      cleanup: function () { window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerup", onUp); },
      evaluate: function () {
        locked = true; draw(true);
        var wrong = items.filter(function (x) { return placed[x.i] !== x.g; });
        return { ok: !wrong.length, correctText: correct(), given: wrong.map(function (x) { return x.t + " → " + (placed[x.i] != null ? q.groups[placed[x.i]].name.replace(/\*/g, "") : "?"); }).join(", ") };
      }
    };
  }
  // find: tap the word (or words) in a short text
  function findQ(q, area, ctx) {
    var toks = q.text.split(/(\s+)/), sel = null, locked = false, clean = function (s) { return s.toLowerCase().replace(/[^a-z'\-]/g, ""); };
    area.innerHTML = '<p class="q-label">' + H.icon("search", 18) + " Tap the word in the text.</p>" + '<h2 class="q-prompt small-prompt">' + fmt(q.prompt) + "</h2>" +
      '<div class="b10-find">' + toks.map(function (t, i) { return /\s+/.test(t) ? t : '<button type="button" class="b10-tok" data-i="' + i + '">' + esc(t) + "</button>"; }).join("") + "</div>";
    area.addEventListener("click", function (e) {
      var b = e.target.closest(".b10-tok"); if (!b || locked) return;
      area.querySelectorAll(".b10-tok").forEach(function (x) { x.classList.remove("sel"); });
      sel = +b.dataset.i; b.classList.add("sel"); ctx.setReady(true);
    });
    var ans = [].concat(q.answer).map(clean);
    return {
      evaluate: function () {
        locked = true;
        var ok = sel != null && ans.indexOf(clean(toks[sel])) > -1;
        area.querySelectorAll(".b10-tok").forEach(function (b) { if (ans.indexOf(clean(toks[+b.dataset.i])) > -1) b.classList.add("correct"); });
        if (sel != null && !ok) area.querySelector('.b10-tok[data-i="' + sel + '"]').classList.add("wrong");
        return { ok: ok, correctText: [].concat(q.answer)[0], given: sel != null ? clean(toks[sel]) : "" };
      }
    };
  }
  // spot: tap the word that is wrong in the sentence
  function spotQ(q, area, ctx) {
    var toks = q.sentence.split(" "), sel = null, locked = false;
    area.innerHTML = '<p class="q-label">' + H.icon("correction", 18) + " Tap the word that is wrong.</p>" + (q.prompt ? '<h2 class="q-prompt small-prompt">' + fmt(q.prompt) + "</h2>" : "") +
      '<div class="b10-find b10-spot">' + toks.map(function (t, i) { return '<button type="button" class="b10-tok" data-i="' + i + '">' + esc(t) + "</button>"; }).join(" ") + "</div>";
    area.addEventListener("click", function (e) {
      var b = e.target.closest(".b10-tok"); if (!b || locked) return;
      area.querySelectorAll(".b10-tok").forEach(function (x) { x.classList.remove("sel"); });
      sel = +b.dataset.i; b.classList.add("sel"); ctx.setReady(true);
    });
    return {
      evaluate: function () {
        locked = true;
        var ok = sel === q.wrong;
        area.querySelector('.b10-tok[data-i="' + q.wrong + '"]').classList.add("correct");
        if (sel != null && !ok) area.querySelector('.b10-tok[data-i="' + sel + '"]').classList.add("wrong");
        return { ok: ok, correctText: "“" + toks[q.wrong].replace(/[.,!?]/g, "") + "” should be “" + q.fix + "”", given: sel != null ? toks[sel] : "" };
      }
    };
  }
  // the site's question shapes: the first option is always the right one (the player shuffles)
  function toSite(q) {
    var o = { type: q.type, prompt: q.prompt, explanation: "" };
    if (q.img) o.image = q.img;
    if (q.text) o.text = q.text;
    if (q.listen) o.audio = q.listen;
    if (q.hint) o.hint = q.hint;
    if (q.type === "mcq") { o.options = q.options; o.answer = q.options[0]; }
    else if (q.type === "truefalse") o.answer = q.answer ? "True" : "False";
    else if (q.type === "fill" || q.type === "correct" || q.type === "build") o.answer = q.answer;
    else if (q.type === "match") o.pairs = q.pairs.map(function (p) { return { left: p[0], right: p[1] }; });
    else if (q.type === "order") o.items = q.items;
    return o;
  }
  function mountQ(q, area, ctx) {
    if (q.type === "sort") return sortQ(q, area, ctx);
    if (q.type === "find") return findQ(q, area, ctx);
    if (q.type === "spot") return spotQ(q, area, ctx);
    var c = H.mountQuestion(toSite(q), area, ctx);
    // the site's player prints prompts as plain text: show this lesson's **bold** and *italic* marks
    if (q.prompt) area.querySelectorAll(".q-prompt").forEach(function (el) { el.innerHTML = fmt(q.prompt); });
    if (q.hint) area.querySelectorAll(".muted.small").forEach(function (el) { if (el.textContent.indexOf("Hint:") > -1) el.innerHTML = H.icon("star", 14) + " Hint: " + fmt(q.hint); });
    // the site's tile questions (order, build) have no Listen button: add one for listening questions
    if (q.listen && !area.querySelector(".q-audio")) {
      var p = area.querySelector(".q-prompt"), b = document.createElement("button");
      b.type = "button"; b.className = "btn btn-ghost btn-sm q-audio"; b.innerHTML = H.icon("volume", 16) + " Listen";
      b.addEventListener("click", function () { H.speak(q.listen); });
      if (p) p.insertAdjacentElement("afterend", b); else area.insertBefore(b, area.firstChild);
    }
    return c;
  }

  /* ---------------------------------------------------------------- the player: one stage, or the final assessment (stage = null) */
  function play(l, stage) {
    var r = rec(l.id, true), m = l.meta, u = m.u, isTest = !stage, title = isTest ? "Lesson assessment" : stage.title;
    var steps = isTest ? l.assess.qs.map(function (q) { return { k: "q", q: q }; }) : expand(l, stage.steps);
    var total = steps.length, pos = 0, queue = steps.slice(), cur = null, ctrl = null, answered = false, over = false;
    var first = [], skills = {}, mistakes = [];
    var hdr = isTest ? "Final assessment" : "Stage " + (stageIndex(l, stage.id) + 1) + " of " + l.stages.length;
    log("begin", { mode: "book10", aid: isTest ? "b10-" + l.id : "", topic: l.id + (isTest ? "" : "/" + stage.id), skill: isTest ? l.skill : stage.skill || l.skill, level: "medium", title: "Book 10B · " + B.title(l.id) + (isTest ? " · Assessment" : " · " + title) });
    document.body.classList.add("playing");
    window.scrollTo(0, 0);
    H.app.innerHTML =
      '<div class="play b10-play" style="--c:' + u.c + '">' +
      '<div class="play-bar"><button class="icon-btn" id="b10-quit" aria-label="Stop and go back to the lesson">' + H.icon("x", 24) + '</button><div class="pbar" role="progressbar" aria-label="Progress" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="0"><span id="b10-fill"></span></div><span class="b10-count" id="b10-count"></span></div>' +
      '<p class="b10-where"><b>' + esc(hdr) + "</b> · " + esc(title) + "</p>" +
      '<section class="qarea" id="b10-area" aria-live="polite"></section></div>' +
      '<div class="play-foot" id="b10-foot" style="--c:' + u.c + '"><div class="foot-inner"><div class="feedback" id="b10-fb" role="status" hidden></div>' +
      '<button class="btn btn-primary btn-big" id="b10-check" disabled>Check</button><button class="btn btn-big btn-next" id="b10-next" hidden>Continue ' + H.icon("next", 20) + "</button></div></div>";
    var $ = function (s) { return H.app.querySelector(s); }, area = $("#b10-area"), foot = $("#b10-foot"), fb = $("#b10-fb"), checkBtn = $("#b10-check"), nextBtn = $("#b10-next");
    function bar() { $("#b10-fill").style.width = 100 * pos / total + "%"; $(".pbar").setAttribute("aria-valuenow", pos); $("#b10-count").textContent = Math.min(pos + 1, total) + " / " + total; }
    function show() {
      if (ctrl && ctrl.cleanup) ctrl.cleanup();
      cur = queue.shift(); answered = false; ctrl = null;
      foot.className = "play-foot"; fb.hidden = true; nextBtn.hidden = true; checkBtn.hidden = false; checkBtn.disabled = true; bar();
      area.classList.remove("enter"); void area.offsetWidth; area.classList.add("enter");
      window.scrollTo(0, 0);
      if (cur.k === "q") {
        var q = cur.q;
        var pre = (cur.retry ? '<p class="b10-again">' + H.icon("refresh", 15) + " Another one like this</p>" : "") + (q.read ? '<details class="passage" open><summary>' + H.icon("reading", 18) + " " + esc(q.read.title) + '</summary><div class="passage-text">' + blocks(q.read.body) + "</div></details>" : "");
        var host = document.createElement("div");
        area.innerHTML = pre; area.appendChild(host);
        ctrl = mountQ(q, host, { setReady: function (v) { checkBtn.disabled = !v; }, submitNow: function () { check(); } });
        checkBtn.hidden = !!ctrl.autoCheck;
        return;
      }
      checkBtn.hidden = true; nextBtn.hidden = false; nextBtn.className = "btn btn-primary btn-big"; nextBtn.innerHTML = (queue.length ? "Continue " : "Finish ") + H.icon(queue.length ? "next" : "flag", 20);
      if (cur.k === "learn") area.innerHTML = '<article class="b10-learn">' + (cur.tag ? '<span class="b10-tag">' + esc(cur.tag) + "</span>" : "") + "<h2>" + fmt(cur.h) + "</h2>" + blocks(cur.body) + "</article>";
      else if (cur.k === "word") { area.innerHTML = (cur.first ? '<p class="b10-wgrp">' + H.icon("vocabulary", 16) + " New words: " + cur.of + "</p>" : "") + wordCard(cur.w); bindSay(area); }
      else if (cur.k === "tip") area.innerHTML = '<article class="b10-learn b10-tip"><span class="b10-tag warn">Common mistake</span><h2>' + fmt(cur.h) + '</h2><p class="b10-wrong">' + H.icon("x", 16) + " " + fmt(cur.wrong) + '</p><p class="b10-right">' + H.icon("check", 16) + " " + fmt(cur.right) + "</p>" + blocks(cur.body) + "</article>";
      else if (cur.k === "read") { area.innerHTML = '<article class="b10-learn b10-read"><span class="b10-tag">' + esc(cur.tag || "Read") + "</span><h2>" + fmt(cur.h) + "</h2>" + blocks(cur.body) + (cur.src ? '<p class="b10-srcn">' + fmt(cur.src) + "</p>" : "") + "</article>"; }
      else if (cur.k === "write") writeStep();
    }
    // a short writing task: the student writes, then sees a checklist and a model answer (practice, not scored)
    function writeStep() {
      checkBtn.hidden = false; checkBtn.disabled = true; nextBtn.hidden = true;
      area.innerHTML = '<article class="b10-learn"><span class="b10-tag">Writing practice</span><h2>' + fmt(cur.h) + "</h2>" + blocks(cur.body) + '<label class="field answer-field"><span class="sr-only">Your answer</span><textarea rows="4" class="answer-input" id="b10-wr" spellcheck="true" placeholder="Write here…"></textarea></label><p class="muted small" id="b10-wc">0 words</p></article>';
      var ta = area.querySelector("#b10-wr"), wc = area.querySelector("#b10-wc");
      ta.addEventListener("input", function () { var n = (ta.value.trim().match(/\S+/g) || []).length; wc.textContent = plural(n, "word"); checkBtn.disabled = n < 3; });
      ctrl = { write: true, evaluate: function () {
        ta.disabled = true;
        var v = ta.value, n = (v.trim().match(/\S+/g) || []).length;
        var checks = cur.checks.map(function (c) { var ok = c.min ? n >= c.min : new RegExp(c.re, "i").test(v); return '<li class="' + (ok ? "ok" : "no") + '">' + H.icon(ok ? "check" : "x", 14) + " " + esc(c.t) + "</li>"; }).join("");
        return { ok: true, html: '<ul class="b10-checks">' + checks + '</ul><p class="small"><b>A model answer:</b> ' + fmt(cur.model) + "</p>" };
      } };
    }
    function check() {
      if (answered || over || !ctrl) return;
      answered = true;
      var res = ctrl.evaluate(), q = cur.q, msg;
      checkBtn.hidden = true; nextBtn.hidden = false; nextBtn.className = "btn btn-big btn-next"; nextBtn.innerHTML = (queue.length ? "Continue " : "Finish ") + H.icon(queue.length ? "next" : "flag", 20);
      if (ctrl.write) {
        foot.className = "play-foot good";
        fb.innerHTML = '<span class="fb-ic">' + H.icon("edit", 22) + '</span><div class="fb-txt"><strong>Well done for writing!</strong>' + res.html + "</div>";
        fb.hidden = false; nextBtn.focus({ preventScroll: true });
        return;
      }
      var sk = q.sk || l.skill;
      log("answer", res.ok, toSite(q), res.given || "", res.correctText || "", sk);
      if (!cur.retry) {
        first.push({ q: q, ok: res.ok, given: res.given || "", right: res.correctText || "" });
        var k = skills[sk] || (skills[sk] = [0, 0]); k[1]++; if (res.ok) k[0]++;
        if (!res.ok) mistakes.push(q);
      }
      var why = !res.ok && q.why && res.given && q.why[res.given] ? q.why[res.given] : !res.ok && q.whyAll ? q.whyAll : !res.ok ? wordWhy(l, res.given) : "";
      msg = res.ok ? pickPraise() : "Not quite";
      foot.className = "play-foot " + (res.ok ? "good" : "bad");
      fb.innerHTML = '<span class="fb-ic">' + H.icon(res.ok ? "check" : "x", 22) + '</span><div class="fb-txt"><strong>' + esc(msg) + "</strong>" +
        (!res.ok && why ? '<p class="small">' + fmt(why) + "</p>" : "") +
        (!res.ok && res.correctText ? "<p>Answer: <b>" + esc(res.correctText) + "</b></p>" : "") +
        (q.ex ? '<p class="small">' + (res.ok ? "" : "<b>Remember:</b> ") + fmt(q.ex) + "</p>" : "") +
        (!res.ok && q.retry && !isTest && !cur.retry ? '<p class="small b10-later">' + H.icon("refresh", 14) + " Next, try one more like this.</p>" : "") + "</div>";
      fb.hidden = false;
      if (!res.ok && q.retry && !isTest && !cur.retry) { queue.unshift({ k: "q", q: q.retry, retry: true }); total++; }
      try { H.sfx(res.ok); } catch (e) {}
      nextBtn.focus({ preventScroll: true });
    }
    function next() {
      if (over) return;
      if (cur.k === "q" || (cur.k === "write" && !answered)) { if (!answered) return; }
      H.stopSpeaking();
      pos++;
      queue.length ? show() : finish();
    }
    function quit() { over = true; cleanup(); log("end", "quit"); location.hash = "#book/" + l.id; }
    function cleanup() { if (ctrl && ctrl.cleanup) ctrl.cleanup(); document.removeEventListener("keydown", onKey); stopTime(); document.body.classList.remove("playing"); }
    var onKey = function (e) {
      if (over || document.querySelector(".modal-backdrop")) return;
      var tag = (e.target.tagName || "").toLowerCase();
      if (e.key === "Enter" && !e.shiftKey && tag !== "textarea") {
        if (!nextBtn.hidden) { e.preventDefault(); next(); }
        else if (!checkBtn.hidden && !checkBtn.disabled && tag !== "button") { e.preventDefault(); check(); }
      }
    };
    document.addEventListener("keydown", onKey);
    $("#b10-quit").addEventListener("click", function () {
      if (!first.length && pos < 2) { quit(); return; }
      var m2 = H.openModal('<h2 class="modal-title">Stop here?</h2><p class="muted">' + (isTest ? "This assessment will not count." : "You can come back to this stage at any time. You will start it from the beginning.") + '</p><div class="sheet-actions"><button class="btn btn-primary btn-big" data-close>Keep going</button><button class="btn btn-ghost btn-big" id="b10-stop">Stop</button></div>');
      m2.el.querySelector("#b10-stop").addEventListener("click", function () { m2.close(); quit(); });
    });
    checkBtn.addEventListener("click", check);
    nextBtn.addEventListener("click", next);
    H.setCleanup(function () { if (!over) { over = true; cleanup(); } });
    startTime(l.id);
    show();

    function finish() {
      over = true;
      var c = first.filter(function (x) { return x.ok; }).length, n = first.length;
      // vocabulary results (first tries on vocabulary questions)
      var v = skills.vocabulary;
      if (v) { r.voc = r.voc || { c: 0, n: 0 }; r.voc.c += v[0]; r.voc.n += v[1]; }
      if (isTest) { cleanup(); finishTest(l, r, first, skills); return; }
      var sr = r.st[stage.id] || (r.st[stage.id] = { c: 0, n: 0, tries: 0 });
      sr.tries = (sr.tries || 0) + 1; sr.c = c; sr.n = n; sr.d = sr.d || now(); sr.at = now();
      sr.miss = mistakes.map(function (q) { return q.topic; }).filter(Boolean);
      r.pc = pct(l, r);
      log("end", "done", { correct: c, wrong: n - c, extra: { stage: stage.id } });
      H.save();
      cleanup();
      var i = stageIndex(l, stage.id), nx = l.stages[i + 1];
      var pc = n ? Math.round(100 * c / n) : 100;
      var topics = {}; mistakes.forEach(function (q) { if (q.topic && l.assess.topics[q.topic]) topics[q.topic] = 1; });
      window.scrollTo(0, 0);
      H.app.innerHTML = '<section class="results b10-res" style="--c:' + u.c + '"><div class="b10-medal">' + H.icon(pc >= 70 ? "check" : "refresh", 48) + "</div>" +
        "<h1>Stage " + (i + 1) + " done!</h1><p class=\"muted\">" + esc(stage.title) + "</p>" +
        (n ? '<p class="b10-big">' + c + " / " + n + '<small>right first time (' + pc + "%)</small></p>" : "") +
        (pc < 60 && n ? '<p class="b10-adv">' + H.icon("target", 16) + " Read the explanations in this stage again, then try it once more before you go on.</p>" : "") +
        (Object.keys(topics).length ? '<div class="block b10-weak"><h3>Look again at</h3><ul>' + Object.keys(topics).map(function (t) { return "<li>" + esc(l.assess.topics[t].name) + "</li>"; }).join("") + "</ul></div>" : "") +
        '<div class="res-actions">' + (nx ? '<a class="btn btn-primary btn-big" href="#book/' + l.id + "/" + nx.id + '">' + H.icon("next", 20) + " Next: Stage " + (i + 2) + "</a>" : '<a class="btn btn-primary btn-big" href="#book/' + l.id + '/test">' + H.icon("flag", 20) + " Take the final assessment</a>") +
        '<a class="btn btn-ghost btn-big" href="#book/' + l.id + "/" + stage.id + '" id="b10-again">' + H.icon("refresh", 20) + " Do this stage again</a>" +
        '<a class="btn btn-ghost btn-big" href="#book/' + l.id + '">' + H.icon("bookpath", 20) + " Back to the lesson</a></div></section>";
      var ag = H.app.querySelector("#b10-again");
      ag.addEventListener("click", function (e) { if (location.hash === "#book/" + l.id + "/" + stage.id) { e.preventDefault(); B.route("book/" + l.id + "/" + stage.id); } });
      if (pc >= 70) H.confetti(40);
    }
  }
  // a wrong choice that is one of the lesson's words: say what that word really means
  function wordWhy(l, given) {
    var g = String(given || "").toLowerCase().trim().replace(/^(a|an|the)\s+/, "");
    var w = l.words[g] || l.words[g.replace(/s$/, "")] || l.words[g.replace(/ies$/, "y")];
    return w ? "**" + String(given).trim() + "** is not right here. " + w.w.charAt(0).toUpperCase() + w.w.slice(1) + " means: " + w.def + "." : "";
  }
  var PRAISE = ["Correct!", "Well done!", "Great!", "Exactly!", "Nice work!", "That's right!"];
  function pickPraise() { return PRAISE[Math.floor(Math.random() * PRAISE.length)]; }

  // a stage's steps, with each group of words turned into one card per word
  function expand(l, steps) {
    var out = [];
    steps.forEach(function (s) {
      if (s.k === "words") s.ids.forEach(function (id, i) { out.push({ k: "word", w: l.words[id], first: i === 0, of: s.ids.map(function (x) { return l.words[x].w; }).join(", ") }); });
      else out.push(s);
    });
    return out;
  }

  /* ---------------------------------------------------------------- the final assessment: score, topics and advice */
  function finishTest(l, r, first, skills) {
    var c = first.filter(function (x) { return x.ok; }).length, n = first.length, pc = n ? Math.round(100 * c / n) : 0;
    var by = {};
    first.forEach(function (x) { var t = x.q.topic || "other", o = by[t] || (by[t] = [0, 0]); o[1]++; if (x.ok) o[0]++; });
    var ok = [], weak = [];
    Object.keys(by).forEach(function (t) { (by[t][0] === by[t][1] ? ok : weak).push(t); });
    var res = H.recordRound({ aid: "b10-" + l.id, skill: l.skill, level: "medium", c: c, i: n - c, sk: skills });
    var a = r.a || { best: 0, n: 0, hist: [] };
    a.n = (a.n || 0) + 1; a.last = pc; a.best = Math.max(a.best || 0, pc); a.at = now(); a.ok = ok; a.weak = weak;
    a.hist = (a.hist || []).concat([{ at: a.at, p: pc }]).slice(-10);
    a.review = first.map(function (x) { return { p: x.q.prompt || "", ok: x.ok ? 1 : 0, g: x.given, r: x.right, t: x.q.topic || "" }; });
    r.a = a;
    if (pc >= PASS && !r.done) r.done = now();
    r.pc = pct(l, r);
    H.save();
    report(l, res);
  }
  function report(l, res) {
    window.scrollTo(0, 0);
    var r = rec(l.id, false), a = r && r.a, u = l.meta.u;
    if (!a) { location.replace("#book/" + l.id); return; }
    var c = a.review.filter(function (x) { return x.ok; }).length, n = a.review.length, pass = a.last >= PASS;
    var T = l.assess.topics, rows = function (list) { return list.filter(function (t) { return T[t]; }).map(function (t) { return "<li>" + esc(T[t].name) + "</li>"; }).join(""); };
    var recs = a.weak.filter(function (t) { return T[t] && topicLink(l, t); }).map(function (t) { var k = topicLink(l, t); return '<a class="b10-recl" href="' + k.href + '">' + H.icon("refresh", 16) + " <span><b>" + esc(k.label) + "</b><small>" + esc(T[t].name) + "</small></span></a>"; });
    var seen = {}; recs = recs.filter(function (h) { if (seen[h]) return false; seen[h] = 1; return true; });
    H.app.innerHTML = '<section class="results b10-res" style="--c:' + u.c + '"><div class="b10-medal' + (pass ? "" : " sad") + '">' + H.icon(pass ? "trophy" : "target", 48) + "</div>" +
      "<h1>" + (pass ? "You are ready for class!" : "Nearly ready") + '</h1><p class="muted">Unit ' + l.meta.unit + " · Lesson " + l.meta.n + ": " + esc(l.title) + "</p>" +
      '<div class="b10-score"><div><b>' + c + "/" + n + "</b><span>score</span></div><div><b>" + a.last + "%</b><span>percentage</span></div><div><b>" + c + "</b><span>correct</span></div><div><b>" + (n - c) + "</b><span>incorrect</span></div></div>" +
      (res ? '<p class="b10-pts">' + H.icon("star", 16) + " +" + res.points + " points" + (res.repeat ? " (played before: half points)" : "") + (res.bonus ? " · includes +" + res.bonus + " perfect bonus" : "") + "</p>" : "") +
      (a.ok.length ? '<div class="block b10-good"><h3>' + H.icon("check", 18) + " You understand</h3><ul>" + rows(a.ok) + "</ul></div>" : "") +
      (a.weak.length ? '<div class="block b10-weak"><h3>' + H.icon("target", 18) + " Needs more practice</h3><ul>" + rows(a.weak) + "</ul><p class=\"small muted\">Go back to these stages, read the explanations again, then take the assessment again.</p>" + recs.join("") + "</div>" : "") +
      (pass ? '<p class="b10-adv">' + H.icon("star", 16) + " " + fmt(l.ready) + "</p>" : '<p class="b10-adv">' + H.icon("target", 16) + " You need " + PASS + "% to be ready for class. Review the stages above and try again.</p>") +
      '<details class="block b10-review"><summary>' + H.icon("list", 18) + " See every answer</summary><ol>" + a.review.map(function (x) { return '<li class="' + (x.ok ? "ok" : "no") + '"><span>' + H.icon(x.ok ? "check" : "x", 14) + "</span><div><p>" + fmt(x.p) + "</p>" + (x.ok ? "" : '<p class="small">Your answer: ' + esc(x.g || "–") + "<br>Right answer: <b>" + esc(x.r) + "</b></p>") + "</div></li>"; }).join("") + "</ol></details>" +
      '<div class="res-actions"><a class="btn btn-primary btn-big" href="#book/' + l.id + '">' + H.icon("bookpath", 20) + " Back to the lesson</a><a class=\"btn btn-ghost btn-big\" href=\"#book\">" + H.icon("home", 20) + " My Book</a></div></section>";
    if (res && pass) H.confetti(80);
    if (res && res.newBadges && res.newBadges.length) H.toast("New badge!", "success");
  }

  /* ---------------------------------------------------------------- styles (EPZ theme variables only) */
  function addCss() {
    if (document.getElementById("b10-css")) return;
    var s = document.createElement("style"); s.id = "b10-css";
    s.textContent = [
      ".b10-hero,.b10-lhero{position:relative;display:flex;flex-direction:column;gap:8px;padding:16px 14px;border-radius:14px;color:var(--chalk);background-color:var(--board);border:6px solid var(--wood);box-shadow:inset 0 0 36px rgb(0 0 0 / .22),0 4px 0 color-mix(in srgb,var(--wood) 58%,#000);margin-bottom:14px}",
      ".b10-hero h1,.b10-lhero h1{font-family:var(--hand);font-size:2.1rem;line-height:1.1;margin:0;color:var(--chalk)}",
      ".b10-hero p,.b10-lhero p{margin:0;color:var(--chalk-dim)} .b10-hero p b{color:var(--chalk)}",
      ".b10-eyebrow{display:flex;align-items:center;gap:6px;color:var(--sun);font-weight:700;font-size:.84rem}",
      ".b10-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:4px}.b10-stats div{background:rgb(255 255 255 / .08);border-radius:10px;padding:8px;display:flex;flex-direction:column;align-items:center;text-align:center}.b10-stats b{font-size:1.15rem;color:var(--chalk)}.b10-stats span{font-size:.74rem;color:var(--chalk-dim);line-height:1.25}",
      ".b10-unit{background:var(--surface);border:2px solid var(--line);border-radius:var(--r);margin-bottom:14px;overflow:hidden;box-shadow:var(--shadow)}",
      ".b10-ucover{display:flex;align-items:center;gap:12px;padding:12px 14px;background:linear-gradient(135deg,var(--u),var(--ud));color:#fff}.b10-ucover h2{margin:0;font-size:1.25rem;color:#fff}.b10-ucover small{opacity:.9;font-weight:600}",
      ".b10-unum{width:44px;height:44px;border-radius:12px;background:#fff;color:var(--u);font-weight:900;font-size:1.5rem;display:grid;place-items:center;flex-shrink:0}.b10-ulbl{font-size:.78rem;font-weight:700;opacity:.9;text-transform:uppercase;letter-spacing:.06em}",
      ".b10-lrow{display:flex;align-items:center;gap:10px;padding:11px 14px;border-top:1px solid var(--line);text-decoration:none;color:var(--ink)}.b10-lrow:active{background:var(--surface-2)}.b10-lrow.off{opacity:.55}",
      ".b10-ln{width:30px;height:30px;border-radius:50%;border:2px solid var(--u);color:var(--u);font-weight:800;display:grid;place-items:center;flex-shrink:0}",
      ".b10-lt{flex:1;min-width:0;display:flex;flex-direction:column}.b10-lt b{line-height:1.25}.b10-lt small{color:var(--muted);line-height:1.3}.b10-pg{font-size:.74rem}",
      ".b10-bar{display:block;height:6px;border-radius:9px;background:var(--surface-2);margin-top:5px;overflow:hidden}.b10-bar i{display:block;height:100%;background:var(--u,var(--brand));border-radius:9px}",
      ".b10-chip{font-size:.74rem;font-weight:800;padding:4px 9px;border-radius:999px;white-space:nowrap;display:inline-flex;align-items:center;gap:4px}.b10-chip.ok{background:var(--good-bg);color:var(--good-ink)}.b10-chip.now{background:color-mix(in srgb,var(--u) 16%,var(--surface));color:var(--u)}.b10-chip.new{background:var(--u);color:#fff}.b10-chip.soon{background:var(--surface-2);color:var(--muted)}",
      ".b10-back{display:inline-flex;align-items:center;gap:6px;color:var(--brand);font-weight:700;text-decoration:none;margin:0 0 10px}",
      ".b10-lhero{background:linear-gradient(135deg,var(--u),var(--ud));border:0;box-shadow:var(--shadow);color:#fff;padding-right:110px}.b10-lhero .b10-eyebrow{color:#FFE9A8}.b10-lhero h1{color:#fff}.b10-lhero p{color:#fff;opacity:.95}",
      ".b10-ring{position:absolute;right:14px;top:16px;width:82px;height:82px;border-radius:50%;background:conic-gradient(var(--sun) calc(var(--p)*1%),rgb(255 255 255 / .25) 0);display:grid;place-items:center}.b10-ring::before{content:'';position:absolute;inset:8px;border-radius:50%;background:var(--ud)}.b10-ring b{position:relative;font-size:1.2rem;color:#fff}",
      ".b10-lstats{display:flex;flex-wrap:wrap;gap:6px}.b10-lstats span{display:inline-flex;align-items:center;gap:4px;background:rgb(255 255 255 / .16);padding:4px 9px;border-radius:999px;font-size:.8rem;font-weight:700}",
      ".b10-go{background:var(--sun);color:var(--sun-ink);box-shadow:0 3px 0 #B9801A;align-self:flex-start;margin-top:4px}",
      ".b10-goals ul,.b10-weak ul,.b10-good ul{margin:6px 0 0;padding-left:20px}.b10-goals li,.b10-weak li,.b10-good li{margin:3px 0}.b10-goals h3,.b10-weak h3,.b10-good h3{display:flex;align-items:center;gap:6px;margin:0;font-size:1.02rem}",
      ".b10-goals,.b10-weak,.b10-good,.b10-review,.b10-loading{padding:12px 14px;margin-bottom:12px}",
      ".b10-weak{border-left:5px solid var(--sun)}.b10-good{border-left:5px solid var(--good)}",
      ".b10-stages{display:flex;flex-direction:column;gap:10px;margin:14px 0}",
      ".b10-stage{display:flex;gap:12px;align-items:flex-start;padding:12px 14px;border-radius:var(--r);background:var(--surface);border:2px solid var(--line);text-decoration:none;color:var(--ink);box-shadow:var(--shadow)}.b10-stage.locked{opacity:.55}.b10-stage.now{border-color:var(--brand);box-shadow:0 3px 0 var(--brand)}.b10-stage.done{border-color:color-mix(in srgb,var(--good) 45%,var(--line))}",
      ".b10-sn{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-weight:900;flex-shrink:0;background:var(--surface-2);color:var(--muted)}.b10-stage.now .b10-sn{background:var(--brand);color:var(--on-brand)}.b10-stage.done .b10-sn{background:var(--good);color:var(--on-state)}.b10-stage.test .b10-sn{background:var(--sun);color:var(--sun-ink)}",
      ".b10-stx{display:flex;flex-direction:column;min-width:0}.b10-stx small{color:var(--muted);font-weight:700;font-size:.74rem;text-transform:uppercase;letter-spacing:.05em}.b10-stx b{line-height:1.25}.b10-stx>span{color:var(--muted);font-size:.88rem;line-height:1.35}.b10-sc{color:var(--good)!important;font-weight:700;font-size:.8rem!important;margin-top:3px}",
      ".b10-links{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}",
      ".b10-play .qarea>.b10-learn,.b10-play .qarea>.b10-word{border:0;box-shadow:none;padding:0;background:none}",
      ".b10-where{margin:2px 0 8px;color:var(--muted);font-size:.88rem}.b10-count{font-weight:800;font-size:.85rem;color:var(--muted);white-space:nowrap}",
      ".b10-learn{background:var(--surface);border:2px solid var(--line);border-radius:var(--r);padding:16px;box-shadow:var(--shadow)}.b10-learn h2{margin:4px 0 10px;font-size:1.3rem;line-height:1.25}.b10-learn p{margin:0 0 10px}",
      ".b10-tag{display:inline-block;font-size:.74rem;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:var(--c,var(--brand));background:color-mix(in srgb,var(--c,var(--brand)) 12%,var(--surface));padding:3px 8px;border-radius:999px}.b10-tag.warn{color:var(--bad-ink);background:var(--bad-bg)}",
      ".b10-ul{margin:0 0 10px;padding-left:20px}.b10-ul li{margin:4px 0}",
      ".b10-exbox{background:var(--surface-2);border-left:4px solid var(--c,var(--brand));border-radius:8px;padding:10px 12px;margin:0 0 10px}.b10-exbox p{margin:3px 0}",
      ".b10-note{background:color-mix(in srgb,var(--sun) 22%,var(--surface));border-radius:10px;padding:9px 12px;display:flex;gap:6px;align-items:flex-start}.b10-note svg{flex-shrink:0;margin-top:3px}",
      ".b10-svg{margin:0 0 10px}.b10-svg svg{width:100%;height:auto;max-height:260px;display:block}",
      ".b10-tblw{overflow-x:auto;margin:0 0 10px}.b10-tbl{border-collapse:collapse;width:100%;font-size:.92rem}.b10-tbl th,.b10-tbl td{border:1px solid var(--line);padding:6px 8px;text-align:left;vertical-align:top}.b10-tbl th{background:var(--surface-2)}",
      ".b10-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin:0 0 10px}.b10-card{background:var(--surface-2);border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:2px;text-align:center;align-items:center}.b10-card span{font-size:1.9rem}.b10-card small{color:var(--muted);line-height:1.3}",
      ".b10-tip .b10-wrong{color:var(--bad-ink);background:var(--bad-bg);padding:8px 10px;border-radius:8px;display:flex;gap:6px}.b10-tip .b10-right{color:var(--good-ink);background:var(--good-bg);padding:8px 10px;border-radius:8px;display:flex;gap:6px}.b10-tip svg{flex-shrink:0;margin-top:4px}",
      ".b10-srcn{font-size:.8rem;color:var(--muted)}",
      ".b10-word{display:flex;gap:14px;background:var(--surface);border:2px solid var(--line);border-radius:var(--r);padding:16px;box-shadow:var(--shadow)}.b10-wpic{font-size:3.2rem;line-height:1;width:74px;height:74px;border-radius:16px;background:var(--surface-2);display:grid;place-items:center;flex-shrink:0}",
      ".b10-wmain{min-width:0;flex:1}.b10-wmain h2{margin:2px 0;font-size:1.6rem;display:flex;align-items:center;gap:6px}.b10-ipa{margin:0;color:var(--muted)}.b10-def{margin:8px 0 4px;font-weight:600}.b10-ar{margin:0 0 8px;font-size:1.1rem;color:var(--brand-deep);font-family:'Noto Naskh Arabic','Segoe UI',Tahoma,sans-serif}",
      ".b10-ex{margin:0;background:var(--surface-2);border-radius:10px;padding:8px 10px}.b10-ex svg{color:var(--brand)}.b10-sayx{border:0;background:none;color:var(--brand);cursor:pointer;vertical-align:middle;padding:2px}.b10-wnote{margin:8px 0 0;font-size:.88rem;color:var(--muted)}",
      ".b10-src{display:inline-block;font-size:.7rem;font-weight:800;padding:2px 8px;border-radius:999px;background:var(--good-bg);color:var(--good-ink)}.b10-src.text{background:color-mix(in srgb,var(--brand) 14%,var(--surface));color:var(--brand-deep)}.b10-src.extra{background:var(--surface-2);color:var(--muted)}",
      ".b10-wgrp{margin:0 0 8px;font-weight:700;color:var(--muted);display:flex;gap:6px;align-items:center}",
      ".b10-words{display:flex;flex-direction:column;gap:12px;margin-bottom:14px}.b10-h1{margin:4px 0 6px;font-size:1.5rem}",
      ".b10-again{display:inline-flex;align-items:center;gap:6px;font-weight:800;color:var(--sun-ink);background:var(--sun);padding:4px 10px;border-radius:999px;margin:0 0 8px}",
      ".b10-pool{display:flex;flex-wrap:wrap;gap:8px;min-height:46px;padding:8px;border:2px dashed var(--line);border-radius:12px;margin-bottom:10px}",
      ".b10-groups{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.b10-group{border:2px solid var(--line);border-radius:12px;padding:8px;min-height:90px;background:var(--surface);cursor:pointer}.b10-group>b{display:block;font-size:.9rem;margin-bottom:6px}.b10-group.over{border-color:var(--brand);background:color-mix(in srgb,var(--brand) 8%,var(--surface))}",
      ".b10-gin{display:flex;flex-wrap:wrap;gap:6px}",
      ".b10-chipw{border:2px solid var(--line);background:var(--surface);color:var(--ink);border-radius:10px;padding:7px 11px;font:inherit;font-weight:700;cursor:grab;touch-action:none;min-height:40px}.b10-chipw.sel{border-color:var(--brand);background:color-mix(in srgb,var(--brand) 14%,var(--surface))}.b10-chipw.correct{border-color:var(--good);background:var(--good-bg);color:var(--good-ink)}.b10-chipw.wrong{border-color:var(--bad);background:var(--bad-bg);color:var(--bad-ink)}",
      ".b10-ghost{position:fixed;z-index:9999;pointer-events:none;transform:translate(-50%,-50%) scale(1.06);box-shadow:0 8px 20px rgb(0 0 0 / .2)}",
      ".b10-find{background:var(--surface);border:2px solid var(--line);border-radius:12px;padding:12px;line-height:2.1}.b10-tok{border:0;background:none;font:inherit;color:var(--ink);padding:2px 3px;border-radius:6px;cursor:pointer}.b10-tok.sel{background:color-mix(in srgb,var(--brand) 20%,var(--surface));outline:2px solid var(--brand)}.b10-tok.correct{background:var(--good-bg);color:var(--good-ink);outline:2px solid var(--good)}.b10-tok.wrong{background:var(--bad-bg);color:var(--bad-ink);outline:2px solid var(--bad)}",
      ".b10-spot{font-size:1.1rem}",
      ".b10-checks{list-style:none;padding:0;margin:6px 0}.b10-checks li{display:flex;gap:6px;align-items:center}.b10-checks li.no{opacity:.8}",
      ".b10-later{display:flex;gap:6px;align-items:center}.b10-wgrp{font-size:.9rem}",
      ".b10-res{text-align:center;padding-left:12px;padding-right:12px}.b10-res .block{box-shadow:none}.b10-medal{width:88px;height:88px;border-radius:50%;margin:6px auto 8px;display:grid;place-items:center;background:var(--good);color:#fff}.b10-medal.sad{background:var(--sun);color:var(--sun-ink)}",
      ".b10-big{font-size:2rem;font-weight:900;margin:6px 0;display:flex;flex-direction:column}.b10-big small{font-size:.9rem;font-weight:600;color:var(--muted)}",
      ".b10-score{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:12px 0}.b10-score div{background:var(--surface);border:2px solid var(--line);border-radius:12px;padding:8px 4px;display:flex;flex-direction:column}.b10-score b{font-size:1.3rem}.b10-score span{font-size:.76rem;color:var(--muted)}",
      ".b10-pts{font-weight:800;color:var(--brand-deep);display:flex;align-items:center;justify-content:center;gap:6px}",
      ".b10-res .block{text-align:left;margin:10px 0}.b10-adv{background:color-mix(in srgb,var(--sun) 22%,var(--surface));border-radius:12px;padding:10px 12px;text-align:left;display:flex;gap:8px;align-items:flex-start}.b10-adv svg{flex-shrink:0;margin-top:3px}",
      ".b10-recl{display:flex;gap:10px;align-items:center;text-decoration:none;color:var(--ink);border:2px solid var(--line);border-radius:12px;padding:9px 12px;margin-top:8px;background:var(--surface)}.b10-recl span{display:flex;flex-direction:column}.b10-recl small{color:var(--muted)}.b10-recl svg{color:var(--brand)}",
      ".b10-review summary{cursor:pointer;font-weight:800;display:flex;align-items:center;gap:6px}.b10-review ol{list-style:none;padding:0;margin:8px 0 0}.b10-review li{display:flex;gap:8px;padding:8px 0;border-top:1px solid var(--line)}.b10-review li>span{flex-shrink:0;margin-top:2px}.b10-review li.ok>span{color:var(--good)}.b10-review li.no>span{color:var(--bad)}.b10-review p{margin:0}",
      ".b10-res .res-actions{display:flex;flex-direction:column;gap:8px;margin-top:12px}",
      ".b10-wbl{margin:0;font-weight:800;font-size:.8rem;text-transform:uppercase;letter-spacing:.06em;color:var(--brand)}",
      "@media (min-width:700px){.b10-groups{grid-template-columns:repeat(4,minmax(0,1fr))}}",
      "@media (min-width:960px){.b10-words{display:grid;grid-template-columns:1fr 1fr}}",
      "@media (max-width:380px){.b10-lhero{padding-right:14px}.b10-ring{display:none}.b10-pcchip{display:inline-flex!important}.b10-score{grid-template-columns:repeat(2,1fr)}.b10-word{flex-direction:column}}"
    ].join("\n");
    document.head.appendChild(s);
  }
})();
