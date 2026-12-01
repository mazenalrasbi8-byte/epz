/* EPZ Teacher panel — analytics (Dashboard, Games, Learning, the student profile, CSV reports).
   Loaded by the Teacher panel page (t-69487315.html), which hands over its helpers as window.EPZT.
   The numbers come from the activity log (epz-analytics.sql): real records only. Records exist from the day the log was
   switched on; real results that phones had saved before that are marked "phone history" (they have no duration). */
(function () {
  "use strict";
  var T = function () { return window.EPZT; };
  var A = (window.EPZA = {});
  var esc = function (s) { return T().esc(s); }, num = function (n) { return T().num(n); };
  var pct = function (a, b) { return b ? Math.round(100 * a / b) : 0; };
  var RK = "epz-teacher-range";

  // ---------------------------------------------------------------- names
  var MODES = {
    easy: ["Easy course", "\u{1F7E2}", "learn"], medium: ["Medium course", "\u{1F7E1}", "learn"], hard: ["Hard course", "\u{1F534}", "learn"],
    skills: ["Skill practice", "\u{1F4DA}", "learn"], quick: ["Quick round", "⚡", "learn"], book: ["Book lessons", "\u{1F4D6}", "learn"],
    word: ["Word of the Day", "\u{1F4C5}", "learn"], gaterush: ["Gate Rush", "\u{1F3C3}", "game"], boss: ["Boss Battle", "\u{1F47E}", "game"],
    bookrush: ["Boss Rush (Book)", "\u{1F409}", "game"], box: ["Lucky Box", "\u{1F381}", "game"]
  };
  var COURSES = ["easy", "medium", "hard"];
  var modeName = function (m) { return (MODES[m] || [m || "Other"])[0]; };
  var modeIc = function (m) { return (MODES[m] || ["", "•"])[1]; };
  var isGame = function (m) { return (MODES[m] || [])[2] === "game"; };
  var SKN = function () { return T().SKN; };
  var skillName = function (k) { var r = SKN().filter(function (x) { return x[0] === k; })[0]; return r ? r[1] : k === "mix" ? "Mixed" : k === "other" || !k ? "Other" : k.charAt(0).toUpperCase() + k.slice(1); };
  var courseLib = { easy: "EPZ_EASY", medium: "EPZ_MEDIUM", hard: "EPZ_HARD" }, libsP = null;
  function loadLibs() {
    if (libsP) return libsP;
    var v = window.EPZ_VERSION || Date.now();
    libsP = Promise.all(COURSES.map(function (lv) {
      return new Promise(function (ok) { if (window[courseLib[lv]]) return ok(); var s = document.createElement("script"); s.src = lv + "/course.js?v=" + v; s.onload = ok; s.onerror = ok; document.head.appendChild(s); });
    }));
    return libsP;
  }
  var titles = {};
  function topicName(mode, topic) {
    if (!topic) return "";
    var m = /^([a-z]+)-(\d+)$/.exec(topic), L = courseLib[mode] && window[courseLib[mode]];
    if (m && L && L.SKILLS) { var S = L.SKILLS.filter(function (x) { return x.k === m[1]; })[0]; if (S && S.parts[+m[2] - 1]) return S.parts[+m[2] - 1]; }
    if (m && courseLib[mode]) return skillName(m[1]) + " · Part " + m[2];
    return titles[mode + ":" + topic] || topic;
  }
  var fmtDur = function (s) {
    s = Math.round(s || 0); if (s < 60) return s ? s + " s" : "0 min";
    var m = Math.round(s / 60); if (m < 60) return m + " min";
    return Math.floor(m / 60) + " h " + (m % 60 ? (m % 60) + " min" : "");
  };

  // ---------------------------------------------------------------- the date range (shared by every analytics screen)
  var R = { k: "7" };
  try { var r0 = JSON.parse(localStorage.getItem(RK) || "null"); if (r0 && r0.k) R = r0; } catch (e) {}
  var RANGES = [["today", "Today"], ["yday", "Yesterday"], ["7", "Last 7 days"], ["30", "Last 30 days"], ["all", "All time"], ["custom", "Custom"]];
  var dayStart = function (key) { return Date.parse(key + "T00:00:00+04:00"); };
  function bounds() {
    var t = T().todayKey(), sh = T().shiftDay, end = dayStart(t) + 864e5;
    if (R.k === "today") return [dayStart(t), end];
    if (R.k === "yday") return [dayStart(t) - 864e5, dayStart(t)];
    if (R.k === "30") return [dayStart(sh(t, -29)), end];
    if (R.k === "all") return [dayStart("2024-01-01"), end];
    if (R.k === "custom" && R.from && R.to) { var a = dayStart(R.from), b = dayStart(R.to) + 864e5; return a < b ? [a, b] : [b - 864e5, a + 864e5]; }
    return [dayStart(sh(t, -6)), end];
  }
  function rangeLabel() {
    var r = RANGES.filter(function (x) { return x[0] === R.k; })[0];
    if (R.k === "custom") { var b = bounds(); return T().dayLabel(T().dayOf(b[0])) + " – " + T().dayLabel(T().dayOf(b[1] - 1)); }
    return r ? r[1] : "Last 7 days";
  }
  A.rangeLabel = rangeLabel;
  function setRange(k, from, to) { if (A.state === "error") A.state = "idle"; R = { k: k, from: from || R.from, to: to || R.to }; try { localStorage.setItem(RK, JSON.stringify(R)); } catch (e) {} }
  A.rangeBar = function (id) {
    var t = T().todayKey();
    return '<div class="an-range" id="' + (id || "an-range") + '"><div class="chips" role="group" aria-label="Period">' + RANGES.map(function (o) { return '<button class="chip" type="button" data-rk="' + o[0] + '" aria-pressed="' + (R.k === o[0]) + '">' + o[1] + '</button>'; }).join("") + '</div>' +
      (R.k === "custom" ? '<div class="an-dates"><label>From <input type="date" data-rd="from" value="' + esc(R.from || T().shiftDay(t, -13)) + '" max="' + t + '"></label><label>To <input type="date" data-rd="to" value="' + esc(R.to || t) + '" max="' + t + '"></label></div>' : '') + '</div>';
  };
  A.wireRange = function (root, after) {
    root.querySelectorAll("[data-rk]").forEach(function (b) {
      b.onclick = function () { var k = b.getAttribute("data-rk"), t = T().todayKey(); setRange(k, k === "custom" ? (R.from || T().shiftDay(t, -13)) : R.from, k === "custom" ? (R.to || t) : R.to); after(); };
    });
    root.querySelectorAll("[data-rd]").forEach(function (i) { i.onchange = function () { if (!i.value) return; var o = {}; o[i.getAttribute("data-rd")] = i.value; setRange("custom", o.from, o.to); after(); }; });
  };

  // ---------------------------------------------------------------- loading and adding up
  var model = null, modelKey = "", loadP = null;
  A.state = "idle";   // idle | loading | ok | missing | error
  function iso(ms) { return new Date(ms).toISOString(); }
  A.ensure = function (force) {
    var b = bounds(), key = b.join("-");
    if (!force && model && modelKey === key && Date.now() - model.at < 60000) return Promise.resolve(model);
    if (loadP && loadP.key === key) return loadP;
    A.state = model && modelKey === key ? "ok" : "loading";
    var p = Promise.all([T().rpc("epz_an_summary", { p_code: T().code(), p_from: iso(b[0]), p_to: iso(b[1]) }), loadLibs()]).then(function (res) {
      loadP = null; var d = res[0];
      if (!d || !d.ok) { A.state = "error"; return null; }
      model = build(d); modelKey = key; A.state = "ok"; return model;
    }, function (e) { loadP = null; A.state = e && e.status === 404 ? "missing" : "error"; return null; });
    p.key = key; loadP = p; return p;
  };
  function blank(sid) { return { sid: sid, n: 0, done: 0, fail: 0, quit: 0, dur: 0, c: 0, w: 0, score: 0, modes: {}, skills: {}, topics: [], visits: {}, rewards: {}, time: 0, sessions: 0, days: {}, last: null, tests: 0, parts: {} }; }
  function addM(m, r) { m.n += r.n; m.done += r.done; m.fail += r.fail; m.quit += r.quit; m.dur += r.dur; m.score += r.score; m.best = Math.max(m.best, r.best); m.c += r.c; m.w += r.w; m.coins += r.coins; m.hits += r.hits; m.fin += r.fin; m.stage = Math.max(m.stage, r.stage); if (!m.last || r.last > m.last) m.last = r.last; }
  var newM = function () { return { n: 0, done: 0, fail: 0, quit: 0, dur: 0, score: 0, best: 0, c: 0, w: 0, coins: 0, hits: 0, fin: 0, stage: 0, last: null }; };
  function build(d) {
    var M = { at: Date.now(), since: d.since, by: {}, info: {}, days: {} };
    titles = d.titles || {};
    (d.students || []).forEach(function (s) { M.info[s[0]] = { name: s[1], grade: s[2], cls: s[3], first: s[4], last: s[5], hist: s[6] }; });
    var S = function (sid) { return M.by[sid] || (M.by[sid] = blank(sid)); };
    (d.rows || []).forEach(function (a) {
      var r = { sid: a[0], kind: a[1], mode: a[2], skill: a[3], topic: a[4], n: +a[5] || 0, done: +a[6] || 0, fail: +a[7] || 0, quit: +a[8] || 0, dur: +a[9] || 0, score: +a[10] || 0, best: +a[11] || 0, c: +a[12] || 0, w: +a[13] || 0, coins: +a[14] || 0, hits: +a[15] || 0, fin: +a[16] || 0, stage: +a[17] || 0, last: a[18] };
      var s = S(r.sid);
      if (r.kind === "visit") { s.visits[r.mode] = (s.visits[r.mode] || 0) + r.c; return; }
      if (r.kind === "reward") { var rw = s.rewards[r.mode] || (s.rewards[r.mode] = { n: 0, score: 0 }); rw.n += r.n; rw.score += r.score; return; }
      if (r.kind !== "run") return;
      addM(s.modes[r.mode] || (s.modes[r.mode] = newM()), r);
      s.n += r.n; s.done += r.done; s.fail += r.fail; s.quit += r.quit; s.dur += r.dur; s.c += r.c; s.w += r.w; s.score += r.score;
      if (!s.last || r.last > s.last) s.last = r.last;
      s.topics.push(r);
      if (COURSES.indexOf(r.mode) >= 0) { s.tests += r.done; s.parts[r.mode + ":" + r.topic] = 1; }
    });
    (d.skills || []).forEach(function (a) { var s = S(a[0]), k = a[1], o = s.skills[k] || (s.skills[k] = { c: 0, t: 0 }); o.c += +a[2] || 0; o.t += +a[3] || 0; });
    (d.days || []).forEach(function (a) {
      var s = S(a[0]), day = a[1], kind = a[2], mode = a[3], n = +a[4] || 0, dur = +a[5] || 0;
      s.days[day] = 1;
      if (kind === "session") { s.time += dur; s.sessions += n; }
      var D = M.days[day] || (M.days[day] = { st: {}, modes: {}, time: 0, c: 0, w: 0 });
      D.st[a[0]] = 1;
      if (kind === "session") D.time += dur;
      else { var dm = D.modes[mode] || (D.modes[mode] = { n: 0, st: {} }); dm.n += n; dm.st[a[0]] = 1; D.c += +a[6] || 0; D.w += +a[7] || 0; }
    });
    return M;
  }
  // load once for the current period, then redraw (never loops on an error)
  A.need = function (redraw) { if (A.model() || A.state === "loading" || A.state === "error" || A.state === "missing") return; A.ensure().then(function () { redraw(); }); };
  // the analytics of one student for the selected period (or null before it is loaded)
  A.stat = function (sid) { if (!model || modelKey !== bounds().join("-")) return null; return model.by[sid] || blank(sid); };
  A.model = function () { return model && modelKey === bounds().join("-") ? model : null; };

  // ---------------------------------------------------------------- shared bits
  function accOf(s) { return s.c + s.w ? pct(s.c, s.c + s.w) : null; }
  function topMode(s) { var best = null; Object.keys(s.modes).forEach(function (m) { if (!best || s.modes[m].n > s.modes[best].n) best = m; }); return best; }
  function gamesPlayed(s) { var n = 0; Object.keys(s.modes).forEach(function (m) { if (isGame(m)) n += s.modes[m].n; }); return n; }
  function skillRows(s) {
    return SKN().map(function (k) { var o = s.skills[k[0]] || { c: 0, t: 0 }; return { k: k[0], name: k[1], c: o.c, t: o.t, w: o.t - o.c, p: o.t ? pct(o.c, o.t) : null }; });
  }
  // reasons a student needs the teacher's attention (from real records only)
  function attention(st, s) {
    var why = [];
    if (st.idle) why.push(st.played ? "Away 7+ days" : "Has not played yet");
    if (!s) return why;
    var acc = accOf(s);
    if (acc != null && s.c + s.w >= 20 && acc < 50) why.push("Low accuracy " + acc + "%");
    skillRows(s).forEach(function (r) { if (r.t >= 10 && r.p < 40) why.push(r.name + " " + r.p + "%"); });
    if (s.quit >= 3 && s.quit >= s.done) why.push("Leaves activities (" + s.quit + " of " + s.n + ")");
    return why;
  }
  A.attention = function (st) { return attention(st, A.stat(st.id)); };
  function scopeList() { var t = T(); return t.students().filter(function (s) { return t.inScope(s) && s.name; }); }
  function wait(box, redraw) {
    if (A.state === "missing") return '<div class="card an-setup"><h2>One step left: switch on the activity log</h2><p>Open Supabase → SQL Editor → New query, paste the whole file <b>epz-analytics.sql</b> and press Run. It only adds new tables; nothing that exists is changed.</p><p>Students\' activity is recorded from then on. Real past results saved on each phone are sent once, the next time that student opens EPZ.</p></div>';
    if (A.state === "error") return '<div class="card empty">Could not load the analytics. <button class="btn-link" data-an-retry type="button">Try again</button></div>';
    return '<div class="card empty">Loading…</div>';
  }
  function hbar(label, val, max, right, sub, low) {
    return '<div class="hb' + (low ? " low" : "") + '"><span>' + label + '</span><span class="tr"><i style="width:' + (max ? Math.round(100 * val / max) : 0) + '%"></i></span><b>' + right + '</b>' + (sub ? "<small>" + sub + "</small>" : "") + "</div>";
  }
  function table(head, rows, cls) {
    return '<div class="scroll-x"><table class="ctab ' + (cls || "") + '"><tr>' + head.map(function (h) { return "<th>" + h + "</th>"; }).join("") + "</tr>" + rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") + "</table></div>";
  }
  function dayKeys(limit) {
    var b = bounds(), t = T(), out = [], k = t.dayOf(b[1] - 1), first = t.dayOf(b[0]);
    if (model && model.since && R.k === "all") { var s0 = t.dayOf(model.since); Object.keys(model.days).forEach(function (d) { if (d < s0) s0 = d; }); first = s0; }
    while (k >= first && out.length < (limit || 60)) { out.unshift(k); k = t.shiftDay(k, -1); }
    return out;
  }
  function dayLbl(k) { return new Date(k + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }); }
  function chart(id, points, aria, h) { (window.__charts = window.__charts || []).push([id, points]); return T().barChart(id, points, { aria: aria, h: h || 180 }); }
  function sinceNote() {
    if (!model) return "";
    var b = bounds(), t = T(), n = "";
    if (!model.since) n = "The activity log has no records yet. They appear as students use EPZ.";
    else if (Date.parse(model.since) > b[0]) n = "Recorded since " + esc(t.dayLabel(t.dayOf(model.since))) + " " + t.fmtTime(model.since) + ". Earlier days only show real results the phones had saved (no time spent).";
    return n ? '<p class="note">' + n + "</p>" : "";
  }

  // ---------------------------------------------------------------- CSV
  function csv(name, head, rows) {
    var q = function (v) { v = v == null ? "" : String(v); return /[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
    var text = "﻿" + [head].concat(rows).map(function (r) { return r.map(q).join(","); }).join("\r\n");
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: "text/csv;charset=utf-8" }));
    a.download = name.replace(/[^\w.-]+/g, "-") + ".csv"; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    T().toast("Downloaded " + a.download);
  }
  var fileTag = function () { var b = bounds(), t = T(); return t.dayOf(b[0]) + "_to_" + t.dayOf(b[1] - 1); };
  var scopeTag = function () { return T().scopeLabel().replace(/\s+/g, "-"); };
  var dt = function (d) { return d ? new Date(d).toLocaleString("en-GB", { timeZone: "Asia/Muscat", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }) : ""; };
  function studentRow(st) {
    var s = A.stat(st.id) || blank(st.id), acc = accOf(s), tm = topMode(s), gr = s.modes.gaterush;
    return [st.name, st.grade || "", st.cls || "", st.pts || 0, st.rank || "", dt(st.played || st.seen), s.sessions, Math.round(s.time / 60), Object.keys(s.days).length, st.streak || 0,
      s.c + s.w, s.c, s.w, acc == null ? "" : acc, s.n, gamesPlayed(s), tm ? modeName(tm) : "", gr ? gr.n : 0, s.tests, s.quit, attention(st, s).join("; ")];
  }
  var STUDENT_HEAD = ["Name", "Grade", "Class", "Total points", "Rank in grade", "Last activity", "Sessions", "Minutes on EPZ", "Days active", "Streak", "Questions", "Correct", "Incorrect", "Accuracy %", "Activities", "Games played", "Most used mode", "Gate Rush plays", "Tests completed", "Left unfinished", "Needs attention"];
  A.exportStudents = function () { csv("EPZ-students_" + scopeTag() + "_" + fileTag(), STUDENT_HEAD, scopeList().map(studentRow)); };
  function groupRows(key) {
    var g = {};
    scopeList().forEach(function (st) {
      var k = key(st), o = g[k] || (g[k] = { k: k, n: 0, active: 0, c: 0, w: 0, pts: 0, time: 0, modes: {}, skills: {}, runs: 0 }), s = A.stat(st.id) || blank(st.id);
      o.n++; o.pts += st.pts || 0; o.time += s.time; o.c += s.c; o.w += s.w; o.runs += s.n; if (s.n) o.active++;
      Object.keys(s.modes).forEach(function (m) { o.modes[m] = (o.modes[m] || 0) + s.modes[m].n; });
      Object.keys(s.skills).forEach(function (k2) { var a = o.skills[k2] || (o.skills[k2] = { c: 0, t: 0 }); a.c += s.skills[k2].c; a.t += s.skills[k2].t; });
    });
    return Object.keys(g).sort().map(function (k) {
      var o = g[k], top = Object.keys(o.modes).sort(function (a, b) { return o.modes[b] - o.modes[a]; })[0];
      var sk = Object.keys(o.skills).filter(function (x) { return o.skills[x].t >= 5 && x !== "other" && x !== "mix"; });
      var most = sk.slice().sort(function (a, b) { return o.skills[b].t - o.skills[a].t; })[0], weak = sk.slice().sort(function (a, b) { return o.skills[a].c / o.skills[a].t - o.skills[b].c / o.skills[b].t; })[0];
      o.acc = o.c + o.w ? pct(o.c, o.c + o.w) : null; o.top = top; o.most = most; o.weak = weak; o.avgPts = o.n ? Math.round(o.pts / o.n) : 0;
      return o;
    });
  }
  var classKey = function (st) { return st.grade === "guest" ? "Guests" : st.cls || (st.grade ? "Grade " + st.grade + " (no class)" : "No class yet"); };
  var gradeKey = function (st) { return st.grade === "guest" ? "Guests" : st.grade ? "Grade " + st.grade : "No grade yet"; };
  var GROUP_HEAD = ["Students", "Active in period", "Inactive in period", "Average accuracy %", "Average points", "Activities", "Most played mode", "Most practised skill", "Weakest skill", "Minutes on EPZ"];
  var groupLine = function (o) { return [o.k, o.n, o.active, o.n - o.active, o.acc == null ? "" : o.acc, o.avgPts, o.runs, o.top ? modeName(o.top) : "", o.most ? skillName(o.most) : "", o.weak ? skillName(o.weak) : "", Math.round(o.time / 60)]; };
  A.exportClasses = function () { csv("EPZ-classes_" + scopeTag() + "_" + fileTag(), ["Class"].concat(GROUP_HEAD), groupRows(classKey).map(groupLine)); };
  A.exportGrades = function () { csv("EPZ-grades_" + scopeTag() + "_" + fileTag(), ["Grade"].concat(GROUP_HEAD), groupRows(gradeKey).map(groupLine)); };
  A.exportModes = function () {
    csv("EPZ-game-modes_" + scopeTag() + "_" + fileTag(), ["Mode", "Plays", "Students", "Completed", "Lost", "Left unfinished", "Completion %", "Average minutes", "Average score", "Best score", "Accuracy %", "Coins", "Hearts lost", "Reached finish"],
      modeTotals().map(function (m) { return [modeName(m.mode), m.n, m.students, m.done, m.fail, m.quit, pct(m.done, m.n), m.n ? (m.dur / m.n / 60).toFixed(1) : 0, m.n ? Math.round(m.score / m.n) : 0, m.best, m.c + m.w ? pct(m.c, m.c + m.w) : "", m.coins, m.hits, m.fin]; }));
  };
  A.exportLearning = function () {
    var rows = [];
    scopeList().forEach(function (st) {
      var s = A.stat(st.id) || blank(st.id);
      skillRows(s).forEach(function (r) { if (r.t) rows.push([st.name, st.grade || "", st.cls || "", "Skill", r.name, "", r.t, r.c, r.w, r.p]); });
      s.topics.forEach(function (t) { if (t.c + t.w) rows.push([st.name, st.grade || "", st.cls || "", modeName(t.mode), skillName(t.skill), topicName(t.mode, t.topic), t.c + t.w, t.c, t.w, pct(t.c, t.c + t.w)]); });
    });
    csv("EPZ-learning_" + scopeTag() + "_" + fileTag(), ["Name", "Grade", "Class", "Where", "Skill", "Topic", "Answers", "Correct", "Incorrect", "Accuracy %"], rows);
  };
  var EV_HEAD = ["Name", "Grade", "Class", "Type", "Mode", "Skill", "Topic", "Detail", "Start", "End", "Seconds", "Score", "Correct", "Incorrect", "Status", "Source", "Wrong answers saved", "Coins", "Hearts lost"];
  A.exportEvents = function (only) {
    var list = only ? [only] : scopeList(), by = {}, b = bounds();
    list.forEach(function (s) { by[s.id] = s; });
    T().toast("Preparing the file…");
    T().rpc("epz_an_events", { p_code: T().code(), p_from: iso(b[0]), p_to: iso(b[1]), p_sids: Object.keys(by), p_limit: 50000 }).then(function (d) {
      if (!d || !d.ok) return T().toast("Could not export.");
      csv("EPZ-activity_" + (only ? only.name : scopeTag()) + "_" + fileTag(), EV_HEAD, (d.rows || []).map(function (r) {
        var st = by[r[0]] || {};
        return [st.name || "", st.grade || "", st.cls || "", r[1], modeName(r[2]), r[3] ? skillName(r[3]) : "", topicName(r[2], r[4]), r[17] || r[5] || "", dt(r[6]), dt(r[7]), r[8], r[9], r[10], r[11], r[12], r[13], r[14], r[15] || "", r[16] || ""];
      }));
    }, function () { T().toast("No connection. Try again."); });
  };
  function exportsHtml() {
    return '<section class="sec"><div class="sec-h"><h2>Download reports (CSV)</h2><small>' + esc(T().scopeLabel()) + " · " + esc(rangeLabel()) + '</small></div><div class="an-dl">' +
      [["students", "Students"], ["classes", "Classes"], ["grades", "Grades"], ["modes", "Game modes"], ["learning", "Learning (skills and topics)"], ["events", "Activity history"]].map(function (o) { return '<button class="btn btn-ghost" type="button" data-dl="' + o[0] + '">⬇ ' + o[1] + "</button>"; }).join("") +
      '</div><p class="an-small">Opens in Excel or Google Sheets. Uses the grade, class and period selected above.</p></section>';
  }
  function wireExports(root) {
    var fn = { students: A.exportStudents, classes: A.exportClasses, grades: A.exportGrades, modes: A.exportModes, learning: A.exportLearning, events: function () { A.exportEvents(); } };
    root.querySelectorAll("[data-dl]").forEach(function (b) { b.onclick = function () { fn[b.getAttribute("data-dl")](); }; });
  }

  // ---------------------------------------------------------------- totals per game mode, for the students in scope
  function modeTotals(only) {
    var o = {}, list = scopeList();
    list.forEach(function (st) {
      var s = A.stat(st.id); if (!s) return;
      Object.keys(s.modes).forEach(function (m) { if (only && m !== only) return; var t = o[m] || (o[m] = Object.assign(newM(), { mode: m, students: 0, visits: 0 })); addM(t, s.modes[m]); t.students++; });
      Object.keys(s.visits).forEach(function (m) { if (o[m]) o[m].visits += s.visits[m]; });
    });
    return Object.keys(o).map(function (k) { return o[k]; }).sort(function (a, b) { return b.n - a.n; });
  }

  // ---------------------------------------------------------------- Dashboard
  A.view = function (name, redraw) {
    var m = A.model();
    if (!m) { A.need(redraw); return A.rangeBar() + wait(); }
    if (A.state === "ok" && Date.now() - m.at > 120000) A.ensure(true).then(function (x) { if (x) redraw(); });
    if (name === "dash") return dashboard();
    if (name === "games") return games();
    if (name === "learn") return learning();
    return "";
  };
  A.wire = function (root, redraw) {
    A.wireRange(root, function () { A.ensure().then(redraw); redraw(); });
    wireExports(root);
    var r = root.querySelector("[data-an-retry]"); if (r) r.onclick = function () { A.ensure(true).then(redraw); redraw(); };
    root.querySelectorAll("[data-mode]").forEach(function (b) { b.onclick = function () { gameSel = b.getAttribute("data-mode"); if (b.hasAttribute("data-go-games")) { T().setView("games"); return; } redraw(); var d = document.getElementById("an-gd"); if (d) d.scrollIntoView({ block: "start", behavior: "smooth" }); }; });
    root.querySelectorAll("[data-gsort]").forEach(function (b) { b.onclick = function () { gSort = b.getAttribute("data-gsort"); redraw(); }; });
    var ms = root.querySelector("#an-mis"); if (ms) loadMistakes(ms);
  };
  function dashboard() {
    var t = T(), list = scopeList(), stats = list.map(function (st) { return { st: st, s: A.stat(st.id) }; });
    var played = stats.filter(function (x) { return x.s.n > 0; }), weekAgo = t.nowMs() - 7 * 864e5;
    var activeWeek = list.filter(function (st) { return st.played && Date.parse(st.played) >= weekAgo; }).length, idle = list.filter(function (st) { return st.idle; }).length;
    var tot = { n: 0, c: 0, w: 0, time: 0, sessions: 0, games: 0 }, modes = {};
    stats.forEach(function (x) { var s = x.s; tot.n += s.n; tot.c += s.c; tot.w += s.w; tot.time += s.time; tot.sessions += s.sessions; tot.games += gamesPlayed(s); Object.keys(s.modes).forEach(function (k) { modes[k] = (modes[k] || 0) + s.modes[k].n; }); });
    var topM = Object.keys(modes).sort(function (a, b) { return modes[b] - modes[a]; })[0];
    var cls = groupRows(classKey), topC = cls.filter(function (o) { return o.runs; }).sort(function (a, b) { return b.runs / b.n - a.runs / a.n; })[0];
    var attn = list.map(function (st) { return { st: st, why: attention(st, A.stat(st.id)) }; }).filter(function (x) { return x.why.length; });
    var acc = tot.c + tot.w ? pct(tot.c, tot.c + tot.w) : null;
    var k = function (v, label, sub, cls2, go) { return '<' + (go ? 'button type="button" data-go="' + go + '"' : "div") + ' class="kpi' + (cls2 ? " " + cls2 : "") + (go ? " click" : "") + '"><b>' + v + "</b><span>" + label + "</span>" + (sub ? "<small>" + sub + "</small>" : "") + "</" + (go ? "button" : "div") + ">"; };
    var days = dayKeys(60), pts = days.map(function (d) { var D = model.days[d], n = 0; if (D) Object.keys(D.st).forEach(function (sid) { if (list.some(function (st) { return st.id === sid; })) n++; }); return { label: dayLbl(d), value: n, tip: t.dayLabel(d) + ": " + n + (n === 1 ? " student" : " students") }; });
    var mt = modeTotals(), mx = mt.length ? mt[0].n : 0;
    var classTable = table(["Class", "Students", "Active", "Accuracy", "Avg points", "Activities", "Most played", "Most practised", "Weakest", "Time"], cls.map(function (o) {
      return [esc(o.k), o.n, o.active + " / " + o.n, o.acc == null ? "—" : o.acc + "%", num(o.avgPts), num(o.runs), o.top ? modeIc(o.top) + " " + esc(modeName(o.top)) : "—", o.most ? esc(skillName(o.most)) : "—", o.weak ? esc(skillName(o.weak)) : "—", fmtDur(o.time)];
    }));
    var accPts = cls.filter(function (o) { return o.acc != null; }).map(function (o) { return { label: o.k.replace(/^Grade /, "G"), value: o.acc, tip: o.k + ": " + o.acc + "% correct · " + num(o.c + o.w) + " answers" }; });
    var timePts = cls.filter(function (o) { return o.time; }).map(function (o) { var mins = Math.round(o.time / 60); return { label: o.k.replace(/^Grade /, "G"), value: mins, tip: o.k + ": " + fmtDur(o.time) + " on EPZ · " + o.active + " active" }; });
    return A.rangeBar() + sinceNote() +
      '<div class="kpis six an-kpis">' +
      k(list.length, "Student profiles", t.scopeLabel()) +
      k(played.length, "Played", esc(rangeLabel()), "good", "students:today") +
      k(list.length - played.length, "Did not play", esc(rangeLabel()), "warn") +
      k(activeWeek, "Active this week", "played in the last 7 days") +
      k(idle, "Away 7+ days", "need a reminder", "warn", "students:idle") +
      k(num(tot.sessions), "Learning sessions", fmtDur(tot.time) + " in total") +
      k(num(tot.n), "Activities", num(tot.games) + " games") +
      k(num(tot.c + tot.w), "Questions answered", num(tot.c) + " right · " + num(tot.w) + " wrong") +
      k(acc == null ? "—" : acc + "%", "Average accuracy", "all answers") +
      k(fmtDur(tot.time), "Time learning", tot.sessions ? "about " + fmtDur(tot.time / Math.max(1, played.length)) + " per student" : "") +
      k(topM ? modeIc(topM) + " " + esc(modeName(topM)) : "—", "Most played", topM ? num(modes[topM]) + " plays" : "") +
      k(topC ? esc(topC.k) : "—", "Most active class", topC ? (topC.runs / topC.n).toFixed(1) + " activities per student" : "") +
      k(attn.length, "Need attention", "see the list below", attn.length ? "warn" : "", "students:attn") +
      "</div>" +
      '<div class="grid two" style="margin-top:14px"><div class="grid">' +
      '<section class="sec"><div class="sec-h"><h2>Students who played</h2><small>per day · tap a bar</small></div>' + chart("an-days", pts, "Students who played each day") + "</section>" +
      '<section class="sec"><div class="sec-h"><h2>What they played</h2><small>activities · tap one for details</small></div>' + (mt.length ? '<div class="hbars">' + mt.map(function (m) { return '<button class="an-hbb" type="button" data-mode="' + m.mode + '" data-go-games="1">' + hbar(modeIc(m.mode) + " " + esc(modeName(m.mode)), m.n, mx, num(m.n), m.students + (m.students === 1 ? " student" : " students") + " · " + pct(m.done, m.n) + "% completed · " + fmtDur(m.dur)) + "</button>"; }).join("") + "</div>" : '<p class="empty">Nothing played in this period.</p>') + "</section>" +
      '<section class="sec"><div class="sec-h"><h2>Classes</h2><small>' + esc(rangeLabel()) + "</small></div>" + (cls.length ? classTable : '<p class="empty">No students.</p>') +
      (accPts.length > 1 ? '<h3 class="an-h3">Accuracy by class (%)</h3>' + chart("an-cacc", accPts, "Accuracy by class", 170) : "") +
      (timePts.length > 1 ? '<h3 class="an-h3">Minutes on EPZ by class</h3>' + chart("an-ctime", timePts, "Minutes on EPZ by class", 170) : "") + "</section>" +
      "</div><div class=\"grid\">" +
      '<section class="sec"><div class="sec-h"><h2>Needs attention</h2><small>' + attn.length + "</small></div>" + (attn.length ? '<ul class="mini">' + attn.slice(0, 15).map(function (x) { return '<li><button class="who nm" data-who="' + esc(x.st.id) + '" type="button"><b>' + esc(x.st.name) + "</b><small>" + esc(t.classOf(x.st)) + "</small></button><span class=\"an-why\">" + x.why.map(function (w) { return '<span class="tag bad">' + esc(w) + "</span>"; }).join("") + "</span></li>"; }).join("") + "</ul>" + (attn.length > 15 ? '<button class="btn-link" data-go="students:attn" type="button">See all ' + attn.length + "</button>" : "") : '<p class="empty">Nobody right now.</p>') + "</section>" +
      exportsHtml() + "</div></div>";
  }

  // ---------------------------------------------------------------- Games
  var gameSel = null, gSort = "n";
  function games() {
    var t = T(), mt = modeTotals(), mx = mt.length ? mt[0].n : 0;
    if (!gameSel || !mt.some(function (m) { return m.mode === gameSel; })) gameSel = mt.some(function (m) { return m.mode === "gaterush"; }) ? "gaterush" : mt[0] && mt[0].mode;
    var rows = mt.map(function (m) {
      return ['<button class="btn-link" type="button" data-mode="' + m.mode + '">' + modeIc(m.mode) + " " + esc(modeName(m.mode)) + "</button>", num(m.n), m.students, m.n ? fmtDur(m.dur / m.n) : "—", pct(m.done, m.n) + "%", m.n ? num(Math.round(m.score / m.n)) : "—", m.c + m.w ? pct(m.c, m.c + m.w) + "%" : "—", m.visits ? num(m.visits) : "—"];
    });
    var unused = Object.keys(MODES).filter(function (k) { return !mt.some(function (m) { return m.mode === k; }); });
    var html = A.rangeBar() + sinceNote() +
      '<section class="sec"><div class="sec-h"><h2>Game modes</h2><small>' + esc(t.scopeLabel()) + " · " + esc(rangeLabel()) + "</small></div>" +
      (mt.length ? table(["Mode", "Plays", "Students", "Avg time", "Completed", "Avg score", "Accuracy", "Page visits"], rows) +
        '<p class="an-small">Most popular: <b>' + esc(modeName(mt[0].mode)) + "</b>" + (mt.length > 1 ? " · least used: <b>" + esc(modeName(mt[mt.length - 1].mode)) + "</b>" : "") + (unused.length ? " · not used: " + unused.map(function (k) { return esc(modeName(k)); }).join(", ") : "") + "</p>" : '<p class="empty">Nothing played in this period.</p>') + "</section>";
    if (gameSel) html += gameDetail(gameSel);
    return html + exportsHtml();
  }
  function gameDetail(mode) {
    var t = T(), list = scopeList(), gr = mode === "gaterush";
    var days = dayKeys(60), pts = days.map(function (d) { var D = model.days[d], dm = D && D.modes[mode], n = 0, u = 0; if (dm) { Object.keys(dm.st).forEach(function (sid) { if (list.some(function (st) { return st.id === sid; })) u++; }); n = dm.n; } return { label: dayLbl(d), value: n, tip: t.dayLabel(d) + ": " + n + " plays · " + u + " students" }; });
    var weeks = {}; days.forEach(function (d, i) { var w = Math.floor((days.length - 1 - i) / 7); weeks[w] = (weeks[w] || 0) + pts[i].value; });
    var per = list.map(function (st) { var s = A.stat(st.id), m = s && s.modes[mode]; return m ? { st: st, m: m } : null; }).filter(Boolean);
    var sorters = { n: function (a, b) { return b.m.n - a.m.n; }, best: function (a, b) { return b.m.best - a.m.best; }, acc: function (a, b) { return pct(b.m.c, b.m.c + b.m.w) - pct(a.m.c, a.m.c + a.m.w); }, time: function (a, b) { return b.m.dur - a.m.dur; } };
    per.sort(sorters[gSort] || sorters.n);
    var head = ["Student", "Class", "Plays", "Completed", gr ? "Left" : "Lost / left", "Time", "Best", "Avg score", "Accuracy"].concat(gr ? ["Coins", "Hearts lost", "Finish line", "Best stage"] : []);
    var rows = per.map(function (x) {
      var m = x.m;
      return ['<button class="btn-link" data-who="' + esc(x.st.id) + '" type="button">' + esc(x.st.name) + "</button>", esc(t.classOf(x.st)), m.n, m.done, gr ? m.quit : m.fail + " / " + m.quit, fmtDur(m.dur), num(m.best), num(Math.round(m.score / m.n)), m.c + m.w ? pct(m.c, m.c + m.w) + "%" : "—"]
        .concat(gr ? [num(m.coins), m.hits, m.fin, m.stage ? m.stage + " / 10" : "—"] : []);
    });
    var tot = modeTotals(mode)[0] || newM(), wk = Object.keys(weeks).length > 1 ? Object.keys(weeks).sort(function (a, b) { return b - a; }).map(function (w) { return weeks[w]; }) : null;
    var topics = {};
    per.forEach(function (x) { (A.stat(x.st.id).topics || []).forEach(function (r) { if (r.mode !== mode) return; var k = r.topic || "—", o = topics[k] || (topics[k] = { n: 0, c: 0, w: 0, st: {} }); o.n += r.n; o.c += r.c; o.w += r.w; o.st[x.st.id] = 1; }); });
    var tk = Object.keys(topics).sort(function (a, b) { return topics[b].n - topics[a].n; }).slice(0, 12);
    return '<section class="sec" id="an-gd"><div class="sec-h"><h2>' + modeIc(mode) + " " + esc(modeName(mode)) + "</h2><small>" + num(tot.n) + " plays · " + (tot.students || 0) + " students</small></div>" +
      '<div class="sgrid an-sg">' +
      "<div><b>" + num(tot.n) + "</b><span>Plays</span></div><div><b>" + pct(tot.done, tot.n) + "%</b><span>Completed</span></div><div><b>" + (tot.n ? fmtDur(tot.dur / tot.n) : "—") + "</b><span>Average time</span></div><div><b>" + (tot.c + tot.w ? pct(tot.c, tot.c + tot.w) + "%" : "—") + "</b><span>Accuracy</span></div>" +
      "<div><b>" + (tot.n ? num(Math.round(tot.score / tot.n)) : "—") + "</b><span>Average score</span></div><div><b>" + num(tot.best) + "</b><span>Best score</span></div><div><b>" + num(tot.quit) + "</b><span>Left unfinished</span></div><div><b>" + num(tot.fail) + "</b><span>Lost</span></div>" +
      (gr ? "<div><b>" + num(tot.coins) + "</b><span>Coins collected</span></div><div><b>" + num(tot.hits) + "</b><span>Hearts lost</span></div><div><b>" + num(tot.fin) + "</b><span>Reached the finish</span></div><div><b>" + num(tot.c + tot.w) + "</b><span>Questions</span></div>" : "") +
      "</div>" +
      '<h3 class="an-h3">Plays per day</h3>' + chart("an-gdays", pts, "Plays per day of " + modeName(mode), 160) +
      (wk ? '<p class="an-small">Plays per week (newest first): ' + wk.join(" · ") + "</p>" : "") +
      (tk.length > 1 || (tk.length && tk[0] !== "—") ? '<h3 class="an-h3">' + (gr ? "Maps and races" : "Topics") + '</h3><div class="hbars">' + tk.map(function (k) { var o = topics[k]; return hbar(esc(topicName(mode, k)), o.n, topics[tk[0]].n, o.n, Object.keys(o.st).length + " students" + (o.c + o.w ? " · " + pct(o.c, o.c + o.w) + "% correct" : "")); }).join("") + "</div>" : "") +
      '<h3 class="an-h3">Students</h3><div class="chips" role="group" aria-label="Sort">' + [["n", "Most plays"], ["best", "Best score"], ["acc", "Accuracy"], ["time", "Most time"]].map(function (o) { return '<button class="chip" type="button" data-gsort="' + o[0] + '" aria-pressed="' + (gSort === o[0]) + '">' + o[1] + "</button>"; }).join("") + "</div>" +
      (rows.length ? table(head, rows) : '<p class="empty">Nobody in this group played it in this period.</p>') + "</section>";
  }

  // ---------------------------------------------------------------- Learning (skills, courses, topics, mistakes)
  function learning() {
    var t = T(), list = scopeList(), sk = {}, played = 0, lv = {};
    list.forEach(function (st) {
      var s = A.stat(st.id); if (!s || !s.n) return; played++;
      SKN().forEach(function (k) { var o = sk[k[0]] || (sk[k[0]] = { c: 0, t: 0, st: 0, avoid: [] }), x = s.skills[k[0]]; if (x && x.t) { o.c += x.c; o.t += x.t; o.st++; } else o.avoid.push(st); });
      COURSES.forEach(function (c) { var m = s.modes[c]; if (!m) return; var o = lv[c] || (lv[c] = { st: 0, tests: 0, parts: {}, c: 0, w: 0, dur: 0, visits: 0, quit: 0, skills: {} }); o.st++; o.tests += m.done; o.c += m.c; o.w += m.w; o.dur += m.dur; o.quit += m.quit;
        s.topics.forEach(function (r) { if (r.mode !== c) return; o.parts[r.topic] = 1; var q = o.skills[r.skill] || (o.skills[r.skill] = { tests: 0, c: 0, w: 0, parts: {} }); q.tests += r.done; q.c += r.c; q.w += r.w; q.parts[r.topic] = 1; }); });
      COURSES.forEach(function (c) { if (s.visits[c] && lv[c]) lv[c].visits += s.visits[c]; else if (s.visits[c]) (lv[c] = lv[c] || { st: 0, tests: 0, parts: {}, c: 0, w: 0, dur: 0, visits: 0, quit: 0, skills: {} }).visits += s.visits[c]; });
    });
    var rows = SKN().map(function (k) { var o = sk[k[0]] || { c: 0, t: 0, st: 0, avoid: [] }; return { k: k[0], name: k[1], c: o.c, t: o.t, st: o.st, avoid: o.avoid, p: o.t ? pct(o.c, o.t) : null }; });
    var withData = rows.filter(function (r) { return r.t; }).sort(function (a, b) { return a.p - b.p; });
    var skillHtml = withData.length ? '<div class="hbars">' + withData.map(function (r, i) { return hbar(esc(r.name), r.p, 100, r.p + "%", num(r.t) + " answers · " + r.st + " of " + played + " students" + (i === 0 && withData.length > 1 ? " · weakest" : i === withData.length - 1 && withData.length > 1 ? " · strongest" : ""), r.p < 60); }).join("") + "</div>" : '<p class="empty">No answers in this period.</p>';
    var avoid = rows.filter(function (r) { return r.avoid.length && played; }).sort(function (a, b) { return b.avoid.length - a.avoid.length; });
    var avoidHtml = avoid.length ? '<ul class="mini">' + avoid.map(function (r) { return "<li><span class=\"nm\"><b>" + esc(r.name) + "</b><small>" + r.avoid.length + " of " + played + " students who played did not practise it</small></span><details class=\"an-det\"><summary>Who</summary>" + r.avoid.slice(0, 40).map(function (st) { return '<button class="tag" data-who="' + esc(st.id) + '" type="button">' + esc(st.name) + "</button>"; }).join(" ") + "</details></li>"; }).join("") + "</ul>" : '<p class="empty">Every student who played practised every skill.</p>';
    var courseRows = [];
    COURSES.forEach(function (c) {
      var o = lv[c]; if (!o) { courseRows.push([modeIc(c) + " " + modeName(c), "—", "—", "—", "—", "—", "—", "—"]); return; }
      courseRows.push(["<b>" + modeIc(c) + " " + modeName(c) + "</b>", o.visits, o.st, Object.keys(o.parts).length, num(o.tests), o.c + o.w ? pct(o.c, o.c + o.w) + "%" : "—", fmtDur(o.dur), o.quit]);
      SKN().forEach(function (k) { var q = o.skills[k[0]]; if (!q) return; courseRows.push(['<span class="an-ind">' + esc(k[1]) + "</span>", "", "", Object.keys(q.parts).length, q.tests, q.c + q.w ? pct(q.c, q.c + q.w) + "%" : "—", "", ""]); });
    });
    var tp = {};
    list.forEach(function (st) { var s = A.stat(st.id); if (!s) return; s.topics.forEach(function (r) { if (!r.topic || r.c + r.w === 0 || ["gaterush", "box", "boss", "bookrush"].indexOf(r.mode) >= 0) return; var k = r.mode + "|" + r.topic, o = tp[k] || (tp[k] = { mode: r.mode, topic: r.topic, skill: r.skill, c: 0, w: 0, st: {} }); o.c += r.c; o.w += r.w; o.st[st.id] = 1; }); });
    var tl = Object.keys(tp).map(function (k) { var o = tp[k]; o.t = o.c + o.w; o.p = pct(o.c, o.t); return o; }).filter(function (o) { return o.t >= 10; });
    var line = function (o) { return hbar(esc(topicName(o.mode, o.topic)), o.p, 100, o.p + "%", esc(modeName(o.mode)) + (o.skill && o.skill !== "mix" ? " · " + esc(skillName(o.skill)) : "") + " · " + num(o.t) + " answers · " + Object.keys(o.st).length + " students", o.p < 60); };
    var low = tl.slice().sort(function (a, b) { return a.p - b.p; }).slice(0, 8), high = tl.slice().sort(function (a, b) { return b.p - a.p; }).slice(0, 5);
    var gw = function (k) { return tl.filter(function (o) { return o.skill === k; }).sort(function (a, b) { return a.p - b.p; }).slice(0, 5); };
    return A.rangeBar() + sinceNote() +
      '<div class="grid two"><div class="grid">' +
      '<section class="sec"><div class="sec-h"><h2>Skills</h2><small>correct answers · ' + esc(rangeLabel()) + "</small></div>" + skillHtml + "</section>" +
      '<section class="sec"><div class="sec-h"><h2>Practice courses</h2><small>Easy · Medium · Hard</small></div>' + table(["", "Visits", "Students", "Parts tried", "Tests done", "Accuracy", "Time", "Left"], courseRows) + "</section>" +
      '<section class="sec"><div class="sec-h"><h2>Weakest topics</h2><small>at least 10 answers</small></div>' + (low.length ? '<div class="hbars">' + low.map(line).join("") + "</div>" : '<p class="empty">Not enough answers yet.</p>') + "</section>" +
      '<section class="sec"><div class="sec-h"><h2>Weakest grammar and vocabulary topics</h2></div>' + [["grammar", "Grammar"], ["vocabulary", "Vocabulary"]].map(function (g) { var l = gw(g[0]); return '<h3 class="an-h3">' + g[1] + "</h3>" + (l.length ? '<div class="hbars">' + l.map(line).join("") + "</div>" : '<p class="an-small">Not enough answers yet.</p>'); }).join("") + "</section>" +
      "</div><div class=\"grid\">" +
      '<section class="sec"><div class="sec-h"><h2>Skills students avoid</h2><small>no answers in this period</small></div>' + avoidHtml + "</section>" +
      '<section class="sec"><div class="sec-h"><h2>Strongest topics</h2></div>' + (high.length ? '<div class="hbars">' + high.map(line).join("") + "</div>" : '<p class="empty">Not enough answers yet.</p>') + "</section>" +
      '<section class="sec"><div class="sec-h"><h2>Most repeated mistakes</h2><small>questions answered wrongly most often</small></div><div id="an-mis"><p class="empty">Loading…</p></div></section>' +
      exportsHtml() + "</div></div>";
  }
  var misCache = {};
  function loadMistakes(box) {
    var list = scopeList(), b = bounds(), key = b.join("-") + "|" + T().scopeLabel();
    var show = function (rows) {
      if (!box.isConnected) return;
      box.innerHTML = rows.length ? '<ol class="an-mis">' + rows.slice(0, 25).map(function (r) {
        return "<li><b>" + esc(r[0] || "(question)") + "</b><small>Right answer: <span class=\"ok\">" + esc(r[1] || "—") + "</span>" + (r[6] && r[6].filter(Boolean).length ? " · they wrote: " + r[6].filter(function (g, i, a) { return g && a.indexOf(g) === i; }).map(function (g) { return '<span class="no">' + esc(g) + "</span>"; }).join(", ") : "") + "</small><span class=\"tags\"><span class=\"tag bad\">wrong " + r[4] + "×</span><span class=\"tag\">" + r[5] + (r[5] === 1 ? " student" : " students") + "</span><span class=\"tag\">" + esc(skillName(r[2])) + "</span><span class=\"tag\">" + esc(modeName(r[3])) + "</span></span></li>";
      }).join("") + "</ol>" : '<p class="empty">No wrong answers saved in this period.</p>';
    };
    if (misCache[key]) return show(misCache[key]);
    T().rpc("epz_an_mistakes", { p_code: T().code(), p_from: iso(b[0]), p_to: iso(b[1]), p_sids: list.map(function (s) { return s.id; }) }).then(function (d) { if (d && d.ok) { misCache[key] = d.rows || []; show(misCache[key]); } else box.innerHTML = '<p class="empty">Could not load.</p>'; }, function () { box.innerHTML = '<p class="empty">Could not load.</p>'; });
  }

  // ---------------------------------------------------------------- the student profile (inside the student sheet)
  var evFilter = "all", evDay = "all", evMax = 40;
  A.student = function (st, box) {
    evMax = 40;
    var draw = function () { box.innerHTML = A.rangeBar("an-srange") + '<div id="an-sbody"><p class="empty">Loading…</p></div>'; A.wireRange(box, draw); load(); };
    var load = function () {
      var b = bounds();
      Promise.all([T().rpc("epz_an_student", { p_code: T().code(), p_sid: st.id, p_from: iso(b[0]), p_to: iso(b[1]) }), A.ensure(), loadLibs()]).then(function (res) {
        var body = box.querySelector("#an-sbody"); if (!body) return;
        var d = res[0];
        if (!d || !d.ok) { body.innerHTML = '<p class="empty">Could not load.</p>'; return; }
        render(body, st, d.events || []);
      }, function (e) {
        var body = box.querySelector("#an-sbody"); if (!body) return;
        body.innerHTML = e && e.status === 404 ? '<p class="note">Detailed activity shows after <b>epz-analytics.sql</b> is run in Supabase.</p>' : '<p class="empty">Could not load. Check the connection.</p>';
      });
    };
    draw();
  };
  function evObj(a) { return { kind: a[0], mode: a[1], skill: a[2], topic: a[3], level: a[4], at: a[5], end: a[6], dur: +a[7] || 0, score: +a[8] || 0, c: +a[9] || 0, w: +a[10] || 0, status: a[11], x: a[12] || {}, src: a[13] }; }
  function render(body, st, raw) {
    var t = T(), ev = raw.map(evObj), runs = ev.filter(function (e) { return e.kind === "run"; }), sess = ev.filter(function (e) { return e.kind === "session"; });
    var s = A.stat(st.id) || blank(st.id);
    var tot = { c: 0, w: 0 }; runs.forEach(function (e) { tot.c += e.c; tot.w += e.w; });
    var acc = tot.c + tot.w ? pct(tot.c, tot.c + tot.w) : null, time = sess.reduce(function (a, e) { return a + e.dur; }, 0);
    var days = {}; ev.forEach(function (e) { days[t.dayOf(e.at)] = 1; });
    var modes = {}; runs.forEach(function (e) { var m = modes[e.mode] || (modes[e.mode] = newM()); addM(m, { n: 1, done: e.status === "done" ? 1 : 0, fail: e.status === "fail" ? 1 : 0, quit: e.status === "quit" || e.status === "interrupted" ? 1 : 0, dur: e.dur, score: e.score, best: e.score, c: e.c, w: e.w, coins: +e.x.coins || 0, hits: +e.x.hits || 0, fin: e.x.finish ? 1 : 0, stage: +e.x.stage || 0, last: e.at }); });
    var ml = Object.keys(modes).sort(function (a, b) { return modes[b].n - modes[a].n; });
    var games = ml.filter(isGame).reduce(function (a, m) { return a + modes[m].n; }, 0);
    // skills: right / total per skill (mixed rounds split into their skills)
    var sk = {}; runs.forEach(function (e) {
      var per = e.x.skc || e.x.sk; if (per && typeof per === "object") Object.keys(per).forEach(function (k) { var v = per[k]; if (!Array.isArray(v)) return; var o = sk[k] || (sk[k] = { c: 0, t: 0 }); o.c += +v[0] || 0; o.t += +v[1] || 0; });
      else if (e.c + e.w) { var k = e.skill || "other", o = sk[k] || (sk[k] = { c: 0, t: 0 }); o.c += e.c; o.t += e.c + e.w; }
    });
    var skr = SKN().map(function (k) { var o = sk[k[0]] || { c: 0, t: 0 }; return { k: k[0], name: k[1], c: o.c, t: o.t, p: o.t ? pct(o.c, o.t) : null }; });
    var rated = skr.filter(function (r) { return r.t >= 5; }).sort(function (a, b) { return b.p - a.p; });
    var strong = rated[0], weak = rated.length > 1 ? rated[rated.length - 1] : null, need = rated.filter(function (r) { return r.p < 60; }), none = skr.filter(function (r) { return !r.t; });
    var skTable = '<table class="sk-t"><tr><th>Skill</th><th>Answers</th><th>Correct</th><th>Wrong</th><th>%</th></tr>' + skr.map(function (r) {
      return "<tr><td>" + esc(r.name) + (strong && r.k === strong.k && rated.length > 1 ? ' <span class="tag on">strongest</span>' : "") + (weak && r.k === weak.k ? ' <span class="tag bad">weakest</span>' : "") + "</td><td>" + (r.t || "—") + '</td><td class="ok">' + (r.t ? r.c : "") + '</td><td class="no">' + (r.t ? r.t - r.c : "") + "</td><td>" + (r.p == null ? "—" : r.p + "%") + "</td></tr>";
    }).join("") + "</table>" +
      '<p class="an-small">' + (need.length ? "Needs more practice: <b>" + need.map(function (r) { return esc(r.name) + " (" + r.p + "%)"; }).join(", ") + "</b>. " : rated.length ? "No skill under 60%. " : "") + (none.length && runs.length ? "Not practised in this period: " + none.map(function (r) { return esc(r.name); }).join(", ") + "." : "") + "</p>";
    // topics
    var tp = {}; runs.forEach(function (e) { if (!e.topic || e.c + e.w === 0 || isGame(e.mode)) return; var k = e.mode + "|" + e.topic, o = tp[k] || (tp[k] = { mode: e.mode, topic: e.topic, skill: e.skill, c: 0, w: 0, n: 0, done: 0 }); o.c += e.c; o.w += e.w; o.n++; if (e.status === "done") o.done++; });
    var tl = Object.keys(tp).map(function (k) { var o = tp[k]; o.t = o.c + o.w; o.p = pct(o.c, o.t); return o; }).filter(function (o) { return o.t >= 5; });
    var tline = function (o) { return hbar(esc(topicName(o.mode, o.topic)), o.p, 100, o.p + "%", esc(modeName(o.mode)) + " · " + o.t + " answers · " + o.n + (o.n === 1 ? " try" : " tries"), o.p < 60); };
    var topHi = tl.slice().sort(function (a, b) { return b.p - a.p || b.t - a.t; }).slice(0, 4), topLo = tl.slice().sort(function (a, b) { return a.p - b.p || b.t - a.t; }).slice(0, 4);
    // mistakes made more than once (the same question)
    var mis = {}; runs.forEach(function (e) { (e.x.m || []).forEach(function (m) { var k = m.q + "|" + m.r, o = mis[k] || (mis[k] = { q: m.q, r: m.r, s: m.s, n: 0, a: [] }); o.n++; if (m.a && o.a.indexOf(m.a) < 0) o.a.push(m.a); }); });
    var ml2 = Object.keys(mis).map(function (k) { return mis[k]; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 12);
    // courses
    var cr = COURSES.map(function (c) {
      var rs = runs.filter(function (e) { return e.mode === c; }), parts = {}, done = 0, cc = 0, ww = 0, dur = 0;
      rs.forEach(function (e) { parts[e.topic] = 1; if (e.status === "done") done++; cc += e.c; ww += e.w; dur += e.dur; });
      return [modeIc(c) + " " + modeName(c), s.visits[c] || 0, Object.keys(parts).length, done, cc + ww ? pct(cc, cc + ww) + "%" : "—", fmtDur(dur), Object.keys(parts).map(function (p) { return esc(topicName(c, p)); }).slice(0, 6).join(", ") || "—"];
    });
    // progress over time: accuracy per day or week
    var span = (bounds()[1] - bounds()[0]) / 864e5, byP = {}, keyOf = function (at) { var d = t.dayOf(at); if (span <= 14) return d; var dd = new Date(d + "T12:00:00Z"); dd.setUTCDate(dd.getUTCDate() - dd.getUTCDay()); return dd.toISOString().slice(0, 10); };
    runs.forEach(function (e) { if (!(e.c + e.w)) return; var k = keyOf(e.at), o = byP[k] || (byP[k] = { c: 0, t: 0 }); o.c += e.c; o.t += e.c + e.w; });
    var pk = Object.keys(byP).sort(), prog = pk.map(function (k) { return { label: (span <= 14 ? "" : "wk ") + dayLbl(k), value: pct(byP[k].c, byP[k].t), tip: (span <= 14 ? t.dayLabel(k) : "Week of " + dayLbl(k)) + ": " + pct(byP[k].c, byP[k].t) + "% of " + byP[k].t + " answers" }; });
    var trend = "";
    if (pk.length >= 2) {
      var half = Math.floor(pk.length / 2), a1 = { c: 0, t: 0 }, a2 = { c: 0, t: 0 };
      pk.forEach(function (k, i) { var o = i < half ? a1 : a2; o.c += byP[k].c; o.t += byP[k].t; });
      if (a1.t >= 10 && a2.t >= 10) { var p1 = pct(a1.c, a1.t), p2 = pct(a2.c, a2.t); trend = '<p class="an-trend ' + (p2 - p1 >= 5 ? "up" : p1 - p2 >= 5 ? "down" : "") + '">' + (p2 - p1 >= 5 ? "Improving" : p1 - p2 >= 5 ? "Going down" : "Steady") + ": " + p1 + "% → " + p2 + "% correct (first half → second half of the period)</p>"; }
    }
    var grm = modes.gaterush;
    var grHtml = grm ? '<section><h3 class="an-h3">\u{1F3C3} Gate Rush</h3><div class="sgrid">' +
      "<div><b>" + grm.n + "</b><span>Races</span></div><div><b>" + grm.done + "</b><span>Completed</span></div><div><b>" + grm.quit + "</b><span>Left</span></div><div><b>" + fmtDur(grm.dur) + "</b><span>Playing time</span></div>" +
      "<div><b>" + num(grm.best) + "</b><span>Best score</span></div><div><b>" + num(Math.round(grm.score / grm.n)) + "</b><span>Average score</span></div><div><b>" + (grm.c + grm.w ? pct(grm.c, grm.c + grm.w) + "%" : "—") + "</b><span>Accuracy (" + (grm.c + grm.w) + " q.)</span></div><div><b>" + (grm.stage ? grm.stage + "/10" : "—") + "</b><span>Best stage</span></div>" +
      "<div><b>" + num(grm.coins) + "</b><span>Coins</span></div><div><b>" + grm.hits + "</b><span>Hearts lost</span></div><div><b>" + grm.fin + "</b><span>Finish line</span></div><div><b>" + grm.c + " / " + grm.w + "</b><span>Right / wrong</span></div></div></section>" : "";
    var hist = runs.some(function (e) { return e.src === "history"; });
    body.innerHTML =
      '<div class="sgrid">' +
      "<div><b>" + fmtDur(time) + "</b><span>Time on EPZ</span></div><div><b>" + sess.length + "</b><span>Sessions</span></div><div><b>" + Object.keys(days).length + "</b><span>Days active</span></div><div><b>" + runs.length + "</b><span>Activities</span></div>" +
      "<div><b>" + num(tot.c + tot.w) + "</b><span>Questions</span></div><div><b>" + num(tot.c) + " / " + num(tot.w) + "</b><span>Right / wrong</span></div><div><b>" + (acc == null ? "—" : acc + "%") + "</b><span>Accuracy</span></div><div><b>" + games + "</b><span>Games played</span></div>" +
      "<div><b>" + (ml[0] ? modeIc(ml[0]) : "—") + "</b><span>" + (ml[0] ? esc(modeName(ml[0])) : "Most used") + "</span></div><div><b>" + runs.filter(function (e) { return COURSES.indexOf(e.mode) >= 0 && e.status === "done"; }).length + "</b><span>Tests completed</span></div><div><b>" + runs.filter(function (e) { return e.status === "quit" || e.status === "interrupted"; }).length + "</b><span>Left unfinished</span></div><div><b>" + esc(ev[0] ? t.ago(ev[0].end || ev[0].at) : "—") + "</b><span>Last activity</span></div>" +
      "</div>" +
      (hist ? '<p class="an-small">Includes real results saved on the phone before the log started (no time recorded for those).</p>' : "") +
      (ml.length ? '<section><h3 class="an-h3">Game modes</h3>' + table(["Mode", "Plays", "Completed", "Lost", "Left", "Time", "Best", "Accuracy"], ml.map(function (m) { var o = modes[m]; return [modeIc(m) + " " + esc(modeName(m)), o.n, o.done, o.fail, o.quit, fmtDur(o.dur), num(o.best), o.c + o.w ? pct(o.c, o.c + o.w) + "%" : "—"]; })) + "</section>" : '<p class="empty">No activity in this period.</p>') +
      grHtml +
      (runs.length ? '<section><h3 class="an-h3">Skills</h3>' + skTable + "</section>" : "") +
      '<section><h3 class="an-h3">Practice courses</h3>' + table(["Level", "Visits", "Parts tried", "Tests done", "Accuracy", "Time", "Parts"], cr) + "</section>" +
      (tl.length ? '<section><h3 class="an-h3">Topics</h3><div class="an-two"><div><small class="an-lab">Highest accuracy</small><div class="hbars">' + topHi.map(tline).join("") + '</div></div><div><small class="an-lab">Lowest accuracy</small><div class="hbars">' + topLo.map(tline).join("") + "</div></div></div></section>" : "") +
      (prog.length >= 2 ? '<section><h3 class="an-h3">Accuracy over time</h3>' + T().barChart("an-sprog", prog, { aria: "Accuracy over time", h: 150 }) + trend + "</section>" : "") +
      (ml2.length ? '<section><h3 class="an-h3">Mistakes</h3><ol class="an-mis">' + ml2.map(function (m) { return "<li><b>" + esc(m.q || "(question)") + "</b><small>Right: <span class=\"ok\">" + esc(m.r || "—") + "</span>" + (m.a.length ? " · wrote: " + m.a.slice(0, 3).map(function (g) { return '<span class="no">' + esc(g) + "</span>"; }).join(", ") : "") + "</small><span class=\"tags\">" + (m.n > 1 ? '<span class="tag bad">wrong ' + m.n + "×</span>" : "") + '<span class="tag">' + esc(skillName(m.s)) + "</span></span></li>"; }).join("") + "</ol></section>" : "") +
      '<section><div class="sec-h"><h3>Timeline</h3><small>' + ev.length + " records</small></div><div id=\"an-tl\"></div></section>" +
      '<div class="an-dl"><button class="btn btn-ghost" type="button" id="an-s-csv">⬇ Student report (CSV)</button><button class="btn btn-ghost" type="button" id="an-s-ev">⬇ Activity history (CSV)</button></div>';
    if (prog.length >= 2) T().wireChart("an-sprog", prog);
    timeline(body.querySelector("#an-tl"), ev);
    body.querySelector("#an-s-ev").onclick = function () { A.exportEvents(st); };
    body.querySelector("#an-s-csv").onclick = function () {
      var rows = [["Summary", "Time on EPZ (min)", Math.round(time / 60)], ["Summary", "Sessions", sess.length], ["Summary", "Days active", Object.keys(days).length], ["Summary", "Activities", runs.length], ["Summary", "Questions", tot.c + tot.w], ["Summary", "Correct", tot.c], ["Summary", "Incorrect", tot.w], ["Summary", "Accuracy %", acc == null ? "" : acc], ["Summary", "Total points", st.pts || 0]];
      ml.forEach(function (m) { var o = modes[m]; rows.push(["Mode", modeName(m), o.n, o.done, o.fail, o.quit, Math.round(o.dur / 60), o.best, o.c + o.w ? pct(o.c, o.c + o.w) : ""]); });
      skr.forEach(function (r) { rows.push(["Skill", r.name, r.t, r.c, r.t - r.c, r.p == null ? "" : r.p]); });
      tl.forEach(function (o) { rows.push(["Topic", modeName(o.mode) + " · " + topicName(o.mode, o.topic), o.t, o.c, o.w, o.p]); });
      ml2.forEach(function (m) { rows.push(["Mistake", m.q, m.n, m.r, m.a.join(" / ")]); });
      csv("EPZ-student_" + st.name + "_" + fileTag(), ["Section", "Item", "Value / plays / answers", "Completed / correct", "Lost / incorrect", "Left / %", "Minutes", "Best", "Accuracy %"], rows);
    };
  }
  function evText(e) {
    var tn = topicName(e.mode, e.topic), sk = e.skill && e.skill !== "mix" && e.skill !== "other" ? skillName(e.skill) : "";
    if (e.kind === "session") return { ic: "\u{1F4F1}", tx: "Opened EPZ", sub: "used it for " + fmtDur(e.dur) };
    if (e.kind === "reward") return { ic: "\u{1F381}", tx: e.mode === "box" ? "Opened a Lucky Box" + (e.x.tier ? ": " + e.x.tier : "") : "Prize: " + tn, sub: e.score ? "+" + num(e.score) + " pts" : "" };
    var what = modeName(e.mode) + (e.mode === "word" ? " · " + tn + (e.level ? " (" + e.level + ")" : "") : (sk && COURSES.indexOf(e.mode) >= 0 ? " · " + sk : "") + (tn && e.mode !== "word" ? " · " + tn : "") + (e.x.test ? " · Test " + e.x.test : "") + (e.level && ["gaterush", "bookrush"].indexOf(e.mode) >= 0 ? " · " + e.level : ""));
    var st = { done: "", fail: e.mode === "boss" || e.mode === "bookrush" ? "Lost" : "Out of hearts", quit: "Left before the end", interrupted: "Closed in the middle" }[e.status] || "";
    var bits = [];
    if (e.c + e.w) bits.push(e.c + " right, " + e.w + " wrong (" + pct(e.c, e.c + e.w) + "%)");
    if (e.score) bits.push("+" + num(e.score) + " pts");
    if (e.dur) bits.push(fmtDur(e.dur));
    if (e.mode === "gaterush") { if (e.x.coins != null) bits.push(e.x.coins + " coins"); if (e.x.hits != null) bits.push(e.x.hits + " hearts lost"); if (e.x.finish) bits.push("reached the finish"); }
    if (e.mode === "boss" && e.x.hits != null) bits.push(e.x.hits + " hearts lost");
    if (e.src === "history") bits.push("from phone history");
    return { ic: modeIc(e.mode), tx: what, sub: bits.join(" · "), st: st };
  }
  function timeline(box, ev) {
    var t = T(), dayList = []; ev.forEach(function (e) { var d = t.dayOf(e.at); if (dayList.indexOf(d) < 0) dayList.push(d); });
    var types = [["all", "Everything"], ["learn", "Learning"], ["game", "Games"], ["session", "Opened EPZ"], ["reward", "Rewards"], ["miss", "Left unfinished"]];
    var modesIn = []; ev.forEach(function (e) { if (e.kind === "run" && modesIn.indexOf(e.mode) < 0) modesIn.push(e.mode); });
    var draw = function () {
      if (evDay !== "all" && dayList.indexOf(evDay) < 0) evDay = "all";
      var list = ev.filter(function (e) {
        if (evDay !== "all" && t.dayOf(e.at) !== evDay) return false;
        if (evFilter === "all") return true;
        if (evFilter === "learn") return e.kind === "run" && !isGame(e.mode);
        if (evFilter === "game") return e.kind === "run" && isGame(e.mode);
        if (evFilter === "session") return e.kind === "session";
        if (evFilter === "reward") return e.kind === "reward";
        if (evFilter === "miss") return e.status === "quit" || e.status === "interrupted";
        return e.mode === evFilter;
      });
      var html = '<div class="tools an-tlf"><select id="an-ef" aria-label="Type">' + types.concat(modesIn.map(function (m) { return [m, modeName(m)]; })).map(function (o) { return '<option value="' + o[0] + '"' + (evFilter === o[0] ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("") + '</select><select id="an-ed" aria-label="Day"><option value="all">All days</option>' + dayList.map(function (d) { return '<option value="' + d + '"' + (evDay === d ? " selected" : "") + ">" + esc(t.dayLabel(d)) + "</option>"; }).join("") + "</select></div>";
      if (!list.length) html += '<p class="empty">Nothing here.</p>';
      var cur = "", shown = 0;
      list.slice(0, evMax).forEach(function (e) {
        var d = t.dayOf(e.at); if (d !== cur) { cur = d; html += '<h4 class="day-h">' + esc(t.dayLabel(d)) + "</h4>"; }
        var o = evText(e); shown++;
        html += '<div class="ev an-ev"><span class="ic">' + o.ic + '</span><div class="tx"><b>' + esc(o.tx) + "</b>" + (o.st ? ' <span class="tag bad">' + esc(o.st) + "</span>" : "") + (o.sub ? "<small>" + esc(o.sub) + "</small>" : "") +
          (e.x.m && e.x.m.length ? '<details class="an-det"><summary>' + e.x.m.length + " wrong answer" + (e.x.m.length === 1 ? "" : "s") + "</summary><ul>" + e.x.m.map(function (m) { return "<li>" + esc(m.q) + ' <span class="no">' + esc(m.a || "—") + '</span> → <span class="ok">' + esc(m.r || "") + "</span></li>"; }).join("") + "</ul></details>" : "") +
          '</div><span class="t">' + t.fmtTime(e.at) + (e.kind === "run" && e.end && e.end !== e.at ? "–" + t.fmtTime(e.end) : "") + "</span></div>";
      });
      if (list.length > evMax) html += '<button class="btn btn-ghost an-more" type="button" id="an-more">Show more (' + (list.length - evMax) + ' older)</button>';
      box.innerHTML = html;
      box.querySelector("#an-ef").onchange = function () { evFilter = this.value; evMax = 40; draw(); };
      var mb = box.querySelector("#an-more"); if (mb) mb.onclick = function () { evMax += 60; draw(); };
      box.querySelector("#an-ed").onchange = function () { evDay = this.value; evMax = 40; draw(); };
    };
    draw();
  }

  // ---------------------------------------------------------------- styles
  var css = document.createElement("style");
  css.textContent =
    ".an-range{margin-bottom:6px}.an-dates{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 10px}.an-dates label{display:flex;align-items:center;gap:6px;font-size:.85rem;color:var(--muted)}.an-dates input{font:inherit;font-weight:800;padding:7px 10px;border-radius:12px;border:2px solid var(--line);background:var(--surface);color:var(--ink)}" +
    ".an-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}@media(min-width:560px){.an-kpis{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(min-width:900px){.an-kpis{grid-template-columns:repeat(5,minmax(0,1fr))!important}}.an-kpis .kpi{min-width:0}.an-kpis .kpi b{font-size:1.7rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}" +
    ".an-h3{margin:14px 0 8px;font-size:1rem}.an-small{color:var(--muted);font-size:.8rem;margin:8px 0 0}.an-dl{display:flex;flex-wrap:wrap;gap:8px}.an-dl .btn{flex:1 1 150px}" +
    ".an-hbb{display:block;width:100%;background:none;border:0;padding:0;font:inherit;color:inherit;text-align:left;cursor:pointer}.an-hbb:hover .tr i{background:var(--green-d)}" +
    ".hb{grid-template-columns:minmax(90px,150px) 1fr 52px}.an-why{display:flex;flex-wrap:wrap;gap:4px;justify-content:flex-end;max-width:55%}" +
    ".an-mis{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:9px}.an-mis li{font-size:.9rem}.an-mis b{display:block;font-weight:800}.an-mis small{display:block;color:var(--muted);font-size:.8rem}.ok{color:var(--green)}.no{color:var(--bad)}" +
    ".an-det summary{cursor:pointer;color:var(--green);font-weight:900;font-size:.82rem}.an-det{margin-top:4px}.an-det ul{margin:4px 0 0;padding-left:18px;font-size:.84rem;color:var(--muted)}.an-det .tag{cursor:pointer;margin:2px}" +
    ".an-ind{padding-left:14px;color:var(--muted);font-weight:700}.an-two{display:grid;gap:12px}@media(min-width:560px){.an-two{grid-template-columns:1fr 1fr}}.an-lab{display:block;color:var(--muted);font-weight:800;margin-bottom:6px}" +
    ".an-trend{font-weight:900;font-size:.88rem;margin:6px 0 0}.an-trend.up{color:var(--green)}.an-trend.down{color:var(--bad)}.an-ev{margin-bottom:6px}.an-more{width:100%;margin-top:6px}.an-tlf select{flex:1}" +
    ".an-setup h2{margin-bottom:8px}.an-setup p{color:var(--muted);margin:6px 0}.an-sg{margin-bottom:6px}.modal .sgrid{margin:4px 0}";
  document.head.appendChild(css);
})();
