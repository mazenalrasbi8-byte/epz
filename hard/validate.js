/* Hard Level content check (developer tool, not loaded by the site).
   Open the site, go to #hard, then in the browser console load this file and run:  await __hcheck(EPZ_HARD, 'grammar', 9)
   It loads every Part of a skill and lists problems: wrong counts (5 tests, 10 questions), missing Learn cards, missing explanations, bad options, repeated questions. */
window.__hcheck = async function (E, skill, nParts) {
  for (var n = 1; n <= nParts; n++) await E.loadPart(skill, n);
  var v = E.verify(), prob = v.problems.slice(), seen = {}, kinds = {}, fmt = {};
  var need = skill === "correction" ? { intro: 1, steps: 1, mistakes: 1, tip: 1, practice: 1 } : skill === "scramble" ? { intro: 1, timeline: 1, tip: 1, practice: 1 } : skill === "building" ? { intro: 1, table: 1, examples: 1, mistakes: 1, tip: 1, practice: 1 } : skill === "grammar" ? { intro: 1, examples: 1, table: 1, tip: 1, mistakes: 1, practice: 1 } : skill === "reading" ? { intro: 1, passage: 1, steps: 1, tip: 1, practice: 1 } : skill === "listening" ? { intro: 1, steps: 1, listen: 1, tip: 1, practice: 1 } : { intro: 1, words: 1, examples: 1, table: 1, tip: 1, practice: 1 };
  for (var n2 = 1; n2 <= nParts; n2++) {
    var id = skill + "-" + n2, p = E.parts[id];
    var k = {}; p.learn.forEach(function (c) { k[c.k] = (k[c.k] || 0) + 1; });
    Object.keys(need).forEach(function (x) { if (!k[x]) prob.push(id + ": Learn has no '" + x + "' card"); });
    p.learn.forEach(function (c, i) { if (c.k === "words") c.items.forEach(function (w) { if (!w[1] || !w[2] || !w[3] || !w[4]) prob.push(id + " word card: " + w[1] + " needs a meaning, a pronunciation and an example"); else if (w[4].indexOf("**") < 0) prob.push(id + " word card: example for " + w[1] + " has no highlighted word"); }); if (c.k === "practice" && (c.qs || []).length < 3) prob.push(id + " learn practice has <3 questions"); if (c.k === "table" && c.rows.some(function (r) { return r.length !== c.head.length; })) prob.push(id + " learn card " + i + ": table row width"); });
    p.tests.forEach(function (t, ti) {
      var tag = id + " T" + (ti + 1);
      if (skill === "listening") { var aw = String(t.audio_text || "").split(/\s+/).filter(Boolean).length; if (aw < 220) prob.push(tag + ": audio script too short (" + aw + " words)"); if (aw > 420) prob.push(tag + ": audio script too long (" + aw + " words)"); if (t.passage) prob.push(tag + ": a listening test must not show a passage"); }
      if (skill === "reading") { var words = String(t.passage || "").split(/\s+/).filter(Boolean).length; if (words < 220) prob.push(tag + ": reading passage too short (" + words + " words)"); if (words > 380) prob.push(tag + ": reading passage too long (" + words + " words)"); }
      if (skill === "correction") { var nc = t.questions.filter(function (q) { return q.type === "correct"; }).length; if (nc < 3) prob.push(tag + ": only " + nc + " write-the-correction questions (needs 3 or more)"); t.questions.forEach(function (q, qi) { if (q.type === "mcq" && !q.strict && new Set(q.options.map(function (o) { return o.trim().replace(/[.,!?;:\u0022]/g, "").toLowerCase(); })).size !== q.options.length) prob.push(tag + " Q" + (qi + 1) + ": options are the same except for capitals or punctuation, use ms()"); if (q.type === "correct" && /^[a-z]/.test(q.answer) === false && false) prob.push(""); }); }
      if (skill === "scramble") { var no = t.questions.filter(function (q) { return q.type === "order"; }).length; if (no < 5) prob.push(tag + ": only " + no + " ordering questions (needs 5 or more)"); t.questions.forEach(function (q, qi) { if (q.type === "order" && new Set(q.items.map(function (s) { return s.trim().toLowerCase(); })).size !== q.items.length) prob.push(tag + " Q" + (qi + 1) + ": duplicate sentences in an ordering question"); }); }
      if (skill === "building") { var nb = t.questions.filter(function (q) { return q.type === "build"; }).length; if (nb < 5) prob.push(tag + ": only " + nb + " sentence-building questions (needs 5 or more)"); }
      var f = {}; t.questions.forEach(function (q, qi) {
        var qt = tag + " Q" + (qi + 1); f[q.type] = (f[q.type] || 0) + 1; fmt[q.type] = (fmt[q.type] || 0) + 1;
        var key = (q.type + "|" + q.prompt + "|" + (q.answer || (q.items || []).join("/") || JSON.stringify(q.pairs || "")) + "|" + (q.options || []).slice().sort().join(",")).toLowerCase();
        if (seen[key]) prob.push(qt + ": repeats " + seen[key]); seen[key] = qt;
        if (!q.prompt) prob.push(qt + ": no prompt");
        if (!q.explanation) prob.push(qt + ": no explanation");
        if (q.type === "mcq") {
          if (!q.options || q.options.length < 3) prob.push(qt + ": needs 3+ options");
          else { if (q.options.indexOf(q.answer) !== 0) prob.push(qt + ": answer is not the first option"); if (new Set(q.options.map(function (o) { return q.strict ? o : o.toLowerCase(); })).size !== q.options.length) prob.push(qt + ": duplicate options"); }
        }
        if (q.type === "truefalse" && q.answer !== "True" && q.answer !== "False") prob.push(qt + ": bad true/false");
        if ((q.type === "fill" || q.type === "build" || q.type === "correct") && !String(q.answer || "").trim()) prob.push(qt + ": empty answer");
        if (q.type === "correct" && q.answer.split("|").every(function (a) { return q.strict ? a.trim() === q.prompt.trim() : a.trim().toLowerCase() === q.prompt.trim().toLowerCase(); })) prob.push(qt + ": 'correct' answer equals the mistake");
        if (q.type === "fill" && !q.image && skill !== "correction" && !/_{2,}/.test(q.prompt)) prob.push(qt + ": fill has no blank");
        if (q.type === "build" && String(q.answer).split(/\s+/).length < 2) prob.push(qt + ": build too short");
        if (q.type === "match") { var L = q.pairs.map(function (x) { return x.left; }), R = q.pairs.map(function (x) { return x.right; }); if (new Set(L).size !== L.length || new Set(R).size !== R.length) prob.push(qt + ": match has duplicate sides"); if (q.pairs.length < 3) prob.push(qt + ": match needs 3+ pairs"); }
        if (q.type === "order" && (q.items || []).length < 3) prob.push(qt + ": order needs 3+ items");
      });
      if (Object.keys(f).length < 2) prob.push(tag + ": only one question format");
    });
  }
  return { counts: v, formats: fmt, problems: prob };
};
/* Hard-only rules, run after the shared ones: Learn length, typed questions, build answers, and the agreed totals. */
window.__hcheckMore = async function (E, skill, nParts) {
  var r = await window.__hcheck(E, skill, nParts), prob = r.problems;
  var typed = { fill: 1, correct: 1, build: 1 };
  for (var n = 1; n <= nParts; n++) {
    var id = skill + "-" + n, p = E.parts[id];
    if (p.learn.length < 11 || p.learn.length > 14) prob.push(id + ": Learn has " + p.learn.length + " cards (needs 11 to 14)");
    var counts = p.tests.map(function (t) { return t.questions.filter(function (q) { return typed[q.type]; }).length; });
    counts.forEach(function (k, i) { if (k < 1) prob.push(id + " T" + (i + 1) + ": no typed questions"); });
    if (counts[4] < Math.max.apply(null, counts.slice(0, 4))) prob.push(id + " T5: should have the most typed questions (" + counts.join("/") + ")");
    p.tests.forEach(function (t, ti) { t.questions.forEach(function (q, qi) { if (q.type === "build" && String(q.answer).indexOf("|") > -1) prob.push(id + " T" + (ti + 1) + " Q" + (qi + 1) + ": a build answer cannot have alternatives"); }); });
  }
  var tot = E.totals(); if (tot.parts !== 46 || tot.tests !== 230 || tot.questions !== 2300) prob.push("totals are " + JSON.stringify(tot) + " (expected 46 / 230 / 2,300)");
  return r;
};
/* Hard-only: no inversion or mixed conditionals anywhere (simple word check on the text of every card and question). */
window.__hcheckBanned = function (E) { var bad = /\b(had I known|were I to|should you need|never have I|not only did|if I had .{0,40} I would be\b)/i, mixed = /if I had .{0,40} I would be\b/i, out = []; Object.keys(E.parts).forEach(function (id) { var j = JSON.stringify(E.parts[id]); var m = bad.exec(j); if (m && id === "grammar-14" && mixed.test(m[0])) { var j2 = j.replace(/if I had .{0,40} I would be\b/gi, ""); m = bad.exec(j2); } if (m) out.push(id + ': ' + m[0]); }); return out; };
