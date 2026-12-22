/* Gate Rush — questions (epz-patch:grvq): Grammar and Vocabulary only, at the student's level.
   There is no Gate Rush question bank. Every gate question is read at run time from content EPZ already has:
     - Grammar: the grammar Parts of the student's level course (easy/, medium/, hard/ data files)
     - Vocabulary: the vocabulary Parts of that course, plus Word of the Day words of the same level
   The level is the one the student chose on the Practice page (state.level: easy, medium, challenge = Hard).
   Each 6-gate race asks 3 grammar and 3 vocabulary questions in a mixed order.
   A topic map (for example Present Simple) asks 2 of its 3 grammar questions on that topic when the student's level
   teaches it; otherwise all 3 come from the level's whole grammar course.
   Recently seen questions are avoided (a short list per level, in "gr-seen-gv-<level>"; only question keys, never progress).
   This file only reads course data and the word list. It never changes the student's saved state. */
(function () {
  var GR = (window.GR = window.GR || {});
  var H = function () { return window.GR_HOST; };
  var Q = (GR.qs = {});

  /* ---------------------------------------------------------------- levels */
  var LV = { easy: { eng: "easy", w: "B", name: "Easy" }, medium: { eng: "medium", w: "I", name: "Medium" }, challenge: { eng: "hard", w: "A", name: "Hard" } };
  Q.level = function () { var h = H(), s = ""; try { s = h.level ? h.level() : h.me().level; } catch (e) {} return LV[s] ? s : "easy"; };
  Q.levelName = function () { return LV[Q.level()].name; };

  /* ---------------------------------------------------------------- map topic -> the level's grammar Parts on that topic (by Part name) */
  var TENSE = /present|past|future|mixed tenses|used to/i;
  var FOCUS = {
    "present-simple": /^present simple/i, "present-continuous": /^present continuous/i, "past-simple": /^past simple/i, "past-continuous": /^past continuous/i,
    "present-perfect": /^present perfect$/i, "past-perfect": /^past perfect/i, "future-simple": /future simple|future forms|future continuous/i, "future-forms": /future/i,
    "present-perfect-continuous": /perfect continuous/i, "mixed-tenses": TENSE,
    "subject-verb-agreement": /subject.verb/i, "articles": /article/i, "prepositions": /preposition/i, "pronouns": /pronoun/i,
    "adjectives-adverbs": /too and enough|quantifier|comparative/i, "comparatives-superlatives": /comparative|superlative/i, "modal-verbs": /modal/i,
    "passive-voice": /passive/i, "reported-speech": /reported|indirect questions/i, "gerunds-infinitives": /gerund|infinitive/i
  };
  function partsOf(E, sk) { var S = E.SKILLS.filter(function (s) { return s.k === sk; })[0]; return S ? S.parts : []; }
  // file numbers of the grammar Parts on a map's topic at this level (empty when the level does not teach it)
  function focusParts(E, topic) { var re = FOCUS[topic], out = []; if (!re) return out; partsOf(E, "grammar").forEach(function (name, i) { if (re.test(name)) out.push(i + 1); }); return out; }
  Q.focusName = function (topic) {   // what the map card shows, from the course engine if it is already loaded
    var E = engNow(); if (!E) return null; var ps = focusParts(E, topic); if (!ps.length) return null;
    return topic === "mixed-tenses" ? "Mixed Tenses" : topic === "future-forms" && ps.length > 1 ? "Future Forms" : partsOf(E, "grammar")[ps[0] - 1];
  };
  function engNow() { var k = LV[Q.level()].eng; return k === "hard" ? window.EPZ_HARD : k === "medium" ? window.EPZ_MEDIUM : window.EPZ_EASY; }
  Q.engine = function () { var h = H(), k = LV[Q.level()].eng; return h.eng ? h.eng(k) : Promise.reject(new Error("no course engine")); };

  /* ---------------------------------------------------------------- small helpers */
  function rng() { return Math.random(); }
  function shuffled(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pickN(a, n) { return shuffled(a).slice(0, n); }
  var MAXP = 110, MAXO = 34;
  var fits = function (p, opts) { return p.length >= 4 && p.length <= MAXP && opts.every(function (o) { return o && String(o).length <= MAXO; }); };
  function seenKey() { return "gr-seen-gv-" + Q.level(); }
  function seenGet() { try { return JSON.parse(localStorage.getItem(seenKey()) || "[]"); } catch (e) { return []; } }
  function seenAdd(keys) { try { localStorage.setItem(seenKey(), JSON.stringify(seenGet().concat(keys).slice(-160))); } catch (e) {} }

  /* ---------------------------------------------------------------- course Parts -> gate questions */
  // a few prompts lean on their test's instruction ("important" in a synonyms test): the instruction is put in front of them
  function promptOf(q, T) {
    var p = String(q.prompt || "").trim();
    if (!/___|\?/.test(p) && p.split(/\s+/).length <= 4 && T && T.instructions) {
      var ins = String(T.instructions).replace(/\s*\.\s*$/, "").split(/\.\s+/)[0];
      if (ins.length + p.length + 2 <= MAXP) p = ins + ": " + p;
    }
    return p;
  }
  function fromPart(part, sk, lvl, partNo) {
    var out = [];
    (part && part.tests || []).forEach(function (T) {
      (T.questions || []).forEach(function (q) {
        if (!q || q.type !== "mcq" || q.image || q.passage || q.audio_text || !q.options || q.options.length < 3 || q.options.indexOf(q.answer) < 0) return;
        var p = promptOf(q, T); if (!fits(p, q.options)) return;
        out.push({ key: lvl + ":" + sk[0] + partNo + ":" + p.slice(0, 60), skill: sk, prompt: p, options: q.options.map(String), answer: String(q.answer), explanation: q.explanation || "" });
      });
    });
    return out;
  }
  function loadParts(E, sk, nums) {
    return Promise.all(nums.map(function (n) { return E.loadPart(sk, n).then(function (p) { return fromPart(p, sk, Q.level(), n); }).catch(function () { return []; }); }))
      .then(function (lists) { return lists; });
  }

  /* ---------------------------------------------------------------- Word of the Day words -> vocabulary gate questions */
  var cap = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };
  function wotdQs(count) {
    var h = H(), all = []; try { all = h.words ? h.words() || [] : []; } catch (e) {}
    var lv = LV[Q.level()].w, mine = all.filter(function (w) { return w && w.lv === lv && w.w; });
    if (mine.length < 6) return [];
    var related = function (a, b) { var r = [a.w].concat(a.syn || [], a.ant || []); return r.indexOf(b.w) > -1 || (b.syn || []).some(function (s) { return r.indexOf(s) > -1; }); };
    var others = function (w, n, val) {   // n other words of the same part of speech that are not linked to w
      var pool = mine.filter(function (x) { return x !== w && x.pos === w.pos && !related(w, x); }); if (pool.length < n) pool = mine.filter(function (x) { return x !== w && !related(w, x); });
      var seen = {}, out = []; shuffled(pool).forEach(function (x) { var v = val(x); if (v && !seen[v] && out.length < n) { seen[v] = 1; out.push(v); } }); return out;
    };
    var blank = function (s, word) { var re = new RegExp("\\b" + word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i"); return re.test(s) ? s.replace(re, "___") : null; };
    var makers = {
      meaning: function (w) { return { prompt: 'Which word means "' + w.d + '"?', answer: w.w, wrong: others(w, 2, function (x) { return x.w; }), ex: cap(w.w) + " means " + w.d + "." }; },
      synonym: function (w) { var s = (w.syn || [])[0]; return s && { prompt: 'Which word has a similar meaning to "' + w.w + '"?', answer: s, wrong: others(w, 2, function (x) { return x.w; }), ex: cap(s) + " and " + w.w + " have a similar meaning." }; },
      antonym: function (w) { var a = (w.ant || [])[0]; return a && { prompt: 'Which word is the opposite of "' + w.w + '"?', answer: a, wrong: [].concat(w.syn || []).slice(0, 1).concat(others(w, 2, function (x) { return x.w; })).slice(0, 2), ex: cap(a) + " is the opposite of " + w.w + "." }; },
      complete: function (w) { return w.gap && (w.gx || []).length >= 2 && { prompt: "Complete: " + w.gap, answer: w.w, wrong: pickN(w.gx, 2), ex: "The missing word is " + w.w + "." }; },
      context: function (w) { var s = w.ex && blank(w.ex, w.w); return s && (w.gx || []).length >= 2 && { prompt: "Choose the correct word: " + s, answer: w.w, wrong: pickN(w.gx, 2), ex: w.ex }; }
    };
    var kinds = Object.keys(makers), seen = seenGet(), out = [];
    var order = shuffled(mine), fresh = order.filter(function (w) { return seen.indexOf("w:" + w.w) < 0; });
    (fresh.length >= count ? fresh : order).some(function (w) {
      var ks = shuffled(kinds);
      for (var i = 0; i < ks.length; i++) {
        var m = makers[ks[i]](w); if (!m || m.wrong.length < 2) continue;
        var opts = [m.answer].concat(m.wrong); if (!fits(m.prompt, opts) || opts.some(function (o, j) { return opts.indexOf(o) !== j; })) continue;
        out.push({ key: "w:" + w.w, skill: "vocabulary", prompt: m.prompt, options: opts, answer: m.answer, explanation: m.ex, wotd: 1 }); break;
      }
      return out.length >= count;
    });
    return out;
  }

  /* ---------------------------------------------------------------- one race: 3 grammar + 3 vocabulary (for 6 gates) */
  function toGate(q) {
    var wrong = shuffled(q.options.filter(function (o) { return o !== q.answer; })).slice(0, 2); if (wrong.length < 2) return null;
    var opts = shuffled([q.answer].concat(wrong));
    return { prompt: q.prompt, options: opts, correct: opts.indexOf(q.answer), explanation: q.explanation, id: q.key, skill: q.skill };
  }
  // take n questions from a list, unseen ones first, never two with the same prompt
  function take(list, n, used) {
    var seen = seenGet(), ok = list.filter(function (q) { return !used[q.prompt]; });
    var fresh = shuffled(ok.filter(function (q) { return seen.indexOf(q.key) < 0; })), old = shuffled(ok.filter(function (q) { return seen.indexOf(q.key) > -1; }));
    var out = []; fresh.concat(old).some(function (q) { if (used[q.prompt]) return false; used[q.prompt] = 1; out.push(q); return out.length >= n; }); return out;
  }
  // n gate questions (topic: a map topic such as "present-simple", or null for mixed grammar: Gate Fort, Challenge Park, karts, sky, game modes)
  Q.pick = function (n, topic) {
    return Q.engine().then(function (E) {
      var nG = Math.ceil(n / 2), nV = n - nG;
      var gAll = partsOf(E, "grammar").map(function (_, i) { return i + 1; }), vAll = partsOf(E, "vocabulary").map(function (_, i) { return i + 1; });
      var focus = topic ? focusParts(E, topic) : [], nFocus = focus.length ? Math.min(nG - 1, 2) || nG : 0;
      // a few Parts per race keeps downloads small on phones; a different few each race keeps questions fresh
      var gNums = pickN(focus, 3).concat(pickN(gAll.filter(function (x) { return focus.indexOf(x) < 0; }), 3)), vNums = pickN(vAll, 3);
      var nW = rng() < 0.5 ? 1 : 2; nW = Math.min(nW, nV);
      return Promise.all([loadParts(E, "grammar", gNums), loadParts(E, "vocabulary", vNums)]).then(function (r) {
        var g = r[0], used = {}, flat = function (lists) { return [].concat.apply([], lists); };
        var gFocus = flat(g.slice(0, Math.min(focus.length, 3))), gOther = flat(g.slice(Math.min(focus.length, 3)));
        var gram = take(gFocus, nFocus, used); gram = gram.concat(take(gOther, nG - gram.length, used)); if (gram.length < nG) gram = gram.concat(take(gFocus, nG - gram.length, used));
        var words = take(wotdQs(nW + 2), nW, used), voc = words.concat(take(flat(r[1]), nV - words.length, used));
        if (voc.length < nV) voc = voc.concat(take(wotdQs(nV + 3), nV - voc.length, used));
        // mixed order: grammar and vocabulary take turns, starting with either
        var a = shuffled(gram), b = shuffled(voc), out = [], first = rng() < 0.5;
        while (a.length || b.length) { var x = (first ? a : b).shift() || (first ? b : a).shift(); x && out.push(x); first = !first; }
        out = out.map(toGate).filter(Boolean).slice(0, n);
        seenAdd(out.map(function (q) { return q.id; }));
        return out;
      });
    });
  };
})();
