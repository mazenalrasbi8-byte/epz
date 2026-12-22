/* Gate Rush — the race score, time format, Book lesson questions, and the one-time collection of old weekly prizes (gate-rush.sql).
   Since the weekly race was removed (Dec 2026, epz-patch:levels) the game keeps everything on this phone. */
(function () {
  var GR = (window.GR = window.GR || {});
  var H = function () { return window.GR_HOST; };
  var DEFAULT_CFG = { per_correct: 100, fast_s: 90, time_max: 300, time_per_s: 2, coin: 2, coin_cap: 100, hit_pen: 10 };   /* the race score on every level (fixed: it no longer comes from the server) */
  var net = (GR.net = { cfg: DEFAULT_CFG, state: "idle", info: null });

  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }
  function rnd(n) { var a = new Uint8Array(n); try { crypto.getRandomValues(a); } catch (e) { for (var i = 0; i < n; i++) a[i] = Math.floor(Math.random() * 256); } return Array.prototype.map.call(a, function (b) { return b.toString(16).padStart(2, "0"); }).join(""); }
  // Gate Rush has its own id and secret (the site's public ids are visible in the old board, so they are not reused)
  net.pid = function () { var v = ls("gr-pid"); if (!v) { v = rnd(10); ls("gr-pid", v); } return v; };
  net.secret = function () { var v = ls("gr-secret"); if (!v) { v = rnd(24); ls("gr-secret", v); } return v; };

  net.who = function () {
    var h = H(), s = h.me();
    return { p_pid: net.pid(), p_secret: net.secret(), p_name: s.name || "", p_grade: s.grade || "", p_cls: s.cls || "", p_avatar: h.avatarCfg() };
  };
  net.canCompete = function () { var g = H().me().grade; return g === "9" || g === "10" || g === "11" || g === "12"; };

  net.rpc = async function (name, body) {
    var h = H(), ctl = new AbortController(), t = setTimeout(function () { ctl.abort(); }, 10000);
    try {
      var r = await fetch(h.sbUrl + "/rest/v1/rpc/" + name, { method: "POST", headers: { apikey: h.sbKey, Authorization: "Bearer " + h.sbKey, "Content-Type": "application/json" }, body: JSON.stringify(body || {}), signal: ctl.signal });
      if (!r.ok) {
        var txt = ""; try { txt = await r.text(); } catch (e) {}
        var err = new Error("HTTP " + r.status + " " + txt.slice(0, 200)); err.status = r.status;
        if (r.status === 404 || /Could not find the function|PGRST202/.test(txt)) net.state = "missing";
        throw err;
      }
      net.state = net.state === "missing" ? "missing" : "ok";
      return await r.json();
    } finally { clearTimeout(t); }
  };

  net.fmtTime = function (ms) {
    ms = Math.max(0, ms | 0); var m = Math.floor(ms / 60000), s = Math.floor(ms % 60000 / 1000), c = Math.floor(ms % 1000 / 10);
    return m + ":" + String(s).padStart(2, "0") + "." + String(c).padStart(2, "0");
  };

  /* ---------- the race score of a level: right answers, a speed bonus, coins, minus obstacle hits ---------- */
  net.score = function (r, cfg) {
    cfg = cfg || net.cfg;
    var tb = Math.max(0, cfg.time_max - Math.max(0, Math.floor(r.timeMs / 1000) - cfg.fast_s) * cfg.time_per_s);
    return Math.max(0, r.correct * cfg.per_correct + tb + Math.min(r.coins, cfg.coin_cap) * cfg.coin - r.hits * cfg.hit_pen);
  };

  /* ---------- epz-patch:levels — the weekly race was removed (Dec 2026). gr_sync and gr_claim are used once per phone, to hand out prizes
     already won in finished weeks and the outfit packs owned on the server (see GR.ui.closeWeekly). Nothing else is sent. ---------- */
  net.sync = async function () {
    if (!net.canCompete()) { net.state = "guest"; return null; }
    try {
      var d = await net.rpc("gr_sync", net.who());
      net.info = d;
      return d;
    } catch (e) { if (net.state !== "missing") net.state = "offline"; return null; }
  };
  net.claim = function () { return net.rpc("gr_claim", { p_pid: net.pid(), p_secret: net.secret() }); };

  /* ---------- questions: the levels and game modes take theirs from gaterush/questions.js (Grammar and Vocabulary at the student's level).
     This file keeps only Book mode: the chosen Book 9A lesson's grammar and vocabulary questions, three answers each. ---------- */
  function shuffled(a, rng) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function toGate(q, rng) {
    var wrong = shuffled(q.options.filter(function (o) { return o !== q.answer; }), rng).slice(0, 2); if (wrong.length < 2) return null;
    var opts = shuffled([q.answer].concat(wrong), rng); return { prompt: q.prompt, options: opts, correct: opts.indexOf(q.answer), explanation: q.explanation || "", id: q.id };
  }
  // Book mode: the chosen lesson's three-choice questions, topped up from the rest of its unit
  net.bookUnits = function () { var b = H().book && H().book(); return b && b.units ? b.units : []; };
  net.pickLesson = function (unitId, lessonId, n) {
    var u = net.bookUnits().find(function (x) { return x.id === unitId; }); if (!u) return [];
    var ok = function (q) { return q && q.type === "mcq" && q.options && q.options.length >= 3 && q.options.indexOf(q.answer) > -1 && String(q.prompt || "").length <= 120 && !q.passage && (!q.sk || q.sk === "grammar" || q.sk === "vocabulary"); };   // epz-patch:grvq grammar and vocabulary only
    var les = u.lessons.find(function (l) { return l.id === lessonId; }), rng = Math.random;
    var first = shuffled((les ? les.qs || [] : []).filter(ok), rng), rest = shuffled([].concat.apply([], u.lessons.filter(function (l) { return l !== les; }).map(function (l) { return (l.qs || []).filter(ok); })), rng);
    var out = [], seenP = {};
    first.concat(rest).forEach(function (q) { if (out.length >= n || seenP[q.prompt]) return; seenP[q.prompt] = 1; var g = toGate(q, rng); if (g) { g.skill = q.sk || "grammar"; out.push(g); } });
    return out;
  };
})();
