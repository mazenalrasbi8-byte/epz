/* EPZ Practice pages: one shared layout for the Easy, Medium and Hard courses.
   #skills                         the Practice page: level switch + the seven skill cards (progress of the selected level)
   #practice/<level>/<skill>        a skill page: the level's Parts, each with Learn and Test shortcuts
   #practice/<level>/<skill>/<n>[/learn|/test]   a Part page with two separate tabs: Learn and Test
   The content, the Learn card viewer, the tests, scoring and saved progress all stay in the course engines
   (easy/, medium/, hard/course.js). This file only reads them (E.SKILLS, E.stats, E.loadPart, E.testId) and links to them. */
(function () {
  var P = (window.EPZ_PRACTICE = window.EPZ_PRACTICE || {});
  var H = null, css = false, token = 0;
  var LV = [
    { k: "easy", name: "Easy", site: "easy", dot: "#16A34A" },
    { k: "medium", name: "Medium", site: "medium", dot: "#EA8A0B" },
    { k: "hard", name: "Hard", site: "challenge", dot: "#7E22CE" }
  ];
  var ORDER = ["grammar", "vocabulary", "reading", "listening", "building", "scramble", "correction"];
  // one line per skill for each level, so switching level visibly changes the cards
  var DESC = {
    easy: { grammar: "Be, present, past and future tenses, pronouns, articles, quantifiers", vocabulary: "Family, food, animals, school and jobs", reading: "Short texts about people, places and routines", listening: "Greetings, numbers, directions and instructions", building: "Word order, questions and negatives", scramble: "First, next, then: simple stories in order", correction: "Spelling, capitals, verb forms, punctuation" },
    medium: { grammar: "Perfect tenses, question tags, modals, conditionals", vocabulary: "Technology, environment, travel, phrasal verbs", reading: "Purpose, context, fact or opinion, inference", listening: "Interviews, news, podcasts, problem-solving", building: "Complex sentences, conjunctions, transformation", scramble: "Paragraphs, cause and effect, narratives", correction: "Tense consistency, agreement, prepositions" },
    hard: { grammar: "Future perfect, all conditionals, wishes, passive, modals", vocabulary: "Synonyms, idioms, collocations, academic words", reading: "Critical reading, tone, argument, hidden meaning", listening: "Long conversations, debates, accents, attitude", building: "Transformation, complex and conditional sentences", scramble: "Flashbacks, consequences, paragraph order", correction: "Advanced errors, punctuation, proofreading" }
  };
  var LEARN_C = "#0E7490", TEST_C = "#B45309";

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function lvOf(k) { return LV.filter(function (l) { return l.k === k; })[0]; }
  function curLv() { var s = H.level(); return (LV.filter(function (l) { return l.site === s; })[0] || LV[0]).k; }
  function setLv(k) { var l = lvOf(k); if (l && H.level() !== l.site) H.setLevel(l.site); }
  function app() { return H.app; }
  function pct(a, b) { return b ? Math.round(100 * a / b) : 0; }
  function plural(n, w) { return n + " " + w + (n === 1 ? "" : "s"); }
  function skillMeta(sk) { return H.SKILLS2[sk]; }
  function partsOf(E, sk) { var S = E.SKILLS.filter(function (s) { return s.k === sk; })[0]; return S ? S.parts : []; }
  // the order students see (file numbers): addresses and saved progress use the file number, the "Part N" label uses the position in this list
  function orderOf(E, sk) { return E.order ? E.order(sk) : partsOf(E, sk).map(function (_, i) { return i + 1; }); }

  /* progress of one skill in one level: a Part counts as completed when its Learn is finished AND all 5 tests have been taken */
  function skillStats(E, sk) {
    var parts = partsOf(E, sk), o = { parts: parts.length, partsDone: 0, learned: 0, tests: parts.length * E.TESTS, testsDone: 0, sum: 0 };
    parts.forEach(function (_, i) { var s = E.stats(sk, i + 1); o.testsDone += s.done; o.sum += s.avg * s.done; if (s.learn) o.learned++; if (s.learn && s.done === E.TESTS) o.partsDone++; });
    o.avg = o.testsDone ? Math.round(o.sum / o.testsDone) : 0;
    // the bar moves with every Learn finished and every test taken (each Part = 1 Learn + 5 tests)
    o.pc = pct(o.learned + o.testsDone, o.parts * (1 + E.TESTS));
    return o;
  }

  /* ------------------------------------------------------------ styles: EPZ navy, yellow/gold, skill colours, rounded cards */
  var CSS = "\
.px{display:flex;flex-direction:column;gap:16px;padding-bottom:12px}\
.px-top{display:flex;align-items:center;gap:8px}.px-top h1{flex:1;min-width:0;margin:0;font-size:1.3rem;line-height:1.2}\
.px-kick{font-size:.72rem;font-weight:900;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}\
.px-title h1{margin:2px 0 0;font-size:1.55rem;line-height:1.15}\
.px-seg{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:4px;border-radius:16px;background:#17224D;box-shadow:0 4px 0 #0B1230}\
.px-seg button,.px-seg a{text-decoration:none;appearance:none;border:0;border-radius:12px;min-height:46px;background:transparent;color:#C9D2EC;font:800 1rem var(--display,inherit);display:flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;transition:background .15s,color .15s}\
.px-seg i{width:9px;height:9px;border-radius:50%;background:var(--d)}\
.px-seg [aria-selected=true]{background:#FFD83D;color:#17224D;box-shadow:0 3px 0 #B9801A}\
@media(min-width:760px){.px>.px-seg{width:100%;max-width:460px}}\
.px-seg.sm{border-radius:14px;box-shadow:0 3px 0 #0B1230}.px-seg.sm button,.px-seg.sm a{min-height:38px;font-size:.9rem}\
.px-sum{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:var(--r);background:var(--surface);border:2px solid var(--line);box-shadow:0 3px 0 var(--line)}\
.px-sum .tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px}.px-sum b{font-family:var(--display);font-size:1.02rem}.px-sum small{color:var(--muted);font-weight:700}\
.px-ring{--p:0;width:52px;height:52px;border-radius:50%;flex:none;display:grid;place-items:center;background:conic-gradient(#FFD83D calc(var(--p)*1%),var(--surface-2) 0);position:relative}\
.px-ring:before{content:'';position:absolute;inset:6px;border-radius:50%;background:var(--surface)}.px-ring span{position:relative;font:800 .8rem var(--display)}\
.px-bar{height:8px;border-radius:99px;background:var(--surface-2);border:1px solid var(--line);overflow:hidden}.px-bar i{display:block;height:100%;width:0;border-radius:99px;background:var(--c,#17224D);transition:width .4s}\
.px-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\
@media(max-width:340px){.px-grid{grid-template-columns:1fr}}@media(min-width:560px){.px-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(min-width:960px){.px-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}\
.px-card{position:relative;display:flex;flex-direction:column;gap:8px;padding:14px;border-radius:18px;text-decoration:none;color:var(--ink);background:var(--surface);border:2px solid #17224D;box-shadow:0 5px 0 #17224D;min-height:178px;overflow:hidden;transition:transform .1s,box-shadow .1s}\
.px-card:before{content:'';position:absolute;left:0;right:0;top:0;height:6px;background:var(--c)}\
.px-card:active{transform:translateY(3px);box-shadow:0 2px 0 #17224D}\
@media(hover:hover){.px-card:hover{transform:translateY(-2px);box-shadow:0 7px 0 #17224D}}\
.px-ic{width:44px;height:44px;border-radius:13px;display:grid;place-items:center;color:#fff;background:var(--c);flex:none;margin-top:4px}\
.px-name{font-family:var(--display);font-weight:800;font-size:1.08rem;line-height:1.15}\
.px-desc{color:var(--muted);font-weight:700;font-size:.8rem;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.6em}\
.px-meta{display:flex;justify-content:space-between;gap:6px;font-size:.76rem;font-weight:800;color:var(--muted);flex-wrap:wrap}.px-meta b{color:var(--ink)}\
.px-go{position:absolute;right:10px;top:16px;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:color-mix(in srgb,var(--c) 14%,var(--surface));color:var(--c)}\
.px-card.loading{opacity:.55}\
.px-hero{border-radius:20px;padding:16px;color:#fff;background:linear-gradient(135deg,var(--c),color-mix(in srgb,var(--c) 55%,#17224D));box-shadow:0 5px 0 #17224D;display:flex;flex-direction:column;gap:12px}\
.px-hero .row{display:flex;align-items:center;gap:12px}.px-hero .px-ic{background:rgb(255 255 255 / .2);width:50px;height:50px;margin:0}\
.px-hero h2{margin:0;color:#fff;font-size:1.35rem;line-height:1.15}.px-hero p{margin:2px 0 0;opacity:.92;font-weight:700;font-size:.88rem}\
.px-chip{display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:99px;font-size:.74rem;font-weight:900;background:#FFD83D;color:#17224D;white-space:nowrap}\
.px-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.px-stats div{background:rgb(255 255 255 / .16);border-radius:12px;padding:8px 2px;text-align:center}\
.px-stats b{display:block;font:800 1.1rem var(--display);line-height:1.1}.px-stats span{font-size:.66rem;font-weight:800;opacity:.92}\
.px-hero .px-bar{background:rgb(255 255 255 / .25);border-color:transparent}.px-hero .px-bar i{background:#FFD83D}\
.px-h{font-family:var(--display);font-size:1.12rem;margin:4px 2px 0}\
.px-parts{display:grid;grid-template-columns:1fr;gap:10px}@media(min-width:760px){.px-parts{grid-template-columns:repeat(2,minmax(0,1fr))}}\
.px-part{display:flex;flex-direction:column;gap:10px;padding:12px;border-radius:16px;background:var(--surface);border:2px solid var(--line);box-shadow:0 3px 0 var(--line)}\
.px-part.done{border-color:color-mix(in srgb,var(--good,#16A34A) 60%,var(--line))}\
.px-part-main{display:grid;grid-template-columns:40px minmax(0,1fr) auto;gap:12px;align-items:center;text-decoration:none;color:var(--ink)}\
.px-no{width:40px;height:40px;border-radius:12px;background:var(--c);color:#fff;display:grid;place-items:center;font:800 1rem var(--display)}\
.px-part b{display:block;line-height:1.25}.px-part small{display:block;color:var(--muted);font-weight:700;font-size:.78rem;margin-top:2px}\
.px-dots{display:flex;gap:4px;margin-top:5px}.px-dots i{width:16px;height:7px;border-radius:99px;background:var(--surface-2);border:1px solid var(--line)}.px-dots i.d{background:var(--c);border-color:var(--c)}.px-dots i.g{background:var(--good,#16A34A);border-color:var(--good,#16A34A)}\
.px-tick{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:var(--good,#16A34A);color:#fff}\
.px-acts{display:grid;grid-template-columns:1fr 1fr;gap:8px}\
.px-btn{display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;border-radius:12px;text-decoration:none;font-weight:900;font-size:.92rem;border:2px solid var(--k);color:var(--k);background:color-mix(in srgb,var(--k) 9%,var(--surface));box-shadow:0 3px 0 color-mix(in srgb,var(--k) 55%,#17224D)}\
.px-btn.fill{background:var(--k);color:#fff}.px-btn:active{transform:translateY(2px);box-shadow:0 1px 0 color-mix(in srgb,var(--k) 55%,#17224D)}\
.px-btn.big{min-height:54px;font-size:1.05rem;border-radius:14px}\
.px-tabs{display:grid;grid-template-columns:1fr 1fr;gap:10px}\
.px-tab{appearance:none;cursor:pointer;display:flex;align-items:center;gap:10px;padding:12px;border-radius:16px;border:2px solid var(--line);background:var(--surface);color:var(--ink);text-align:left;box-shadow:0 3px 0 var(--line);font:inherit}\
.px-tab .ti{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;flex:none;color:var(--k);background:color-mix(in srgb,var(--k) 12%,var(--surface))}\
.px-tab b{display:block;font:800 1.08rem var(--display)}.px-tab small{display:block;color:var(--muted);font-weight:800;font-size:.74rem}\
.px-tab[aria-selected=true]{border-color:var(--k);background:color-mix(in srgb,var(--k) 9%,var(--surface));box-shadow:0 4px 0 var(--k)}.px-tab[aria-selected=true] .ti{background:var(--k);color:#fff}\
.px-panel{border-radius:20px;border:2px solid var(--k);background:var(--surface);box-shadow:0 5px 0 color-mix(in srgb,var(--k) 70%,#17224D);padding:16px;display:flex;flex-direction:column;gap:14px}\
.px-panel-h{display:flex;align-items:center;gap:10px}.px-panel-h .ti{width:44px;height:44px;border-radius:13px;display:grid;place-items:center;background:var(--k);color:#fff;flex:none}\
.px-panel-h b{display:block;font:800 1.15rem var(--display)}.px-panel-h small{display:block;color:var(--muted);font-weight:800}\
.px-panel .px-bar i{background:var(--k)}\
.px-toc{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr;gap:6px}@media(min-width:560px){.px-toc{grid-template-columns:1fr 1fr}}\
.px-toc li{display:grid;grid-template-columns:26px minmax(0,1fr);gap:8px;align-items:center;font-weight:700;font-size:.9rem;padding:6px 8px;border-radius:10px;background:var(--surface-2)}\
.px-toc li span{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-size:.75rem;font-weight:900;background:var(--surface);border:2px solid var(--line);color:var(--muted)}\
.px-toc li.d span{background:var(--k);border-color:var(--k);color:#fff}\
.px-tests{display:flex;flex-direction:column;gap:10px}\
.px-test{display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:12px;align-items:center;padding:12px;border-radius:14px;background:var(--surface-2);border:2px solid var(--line)}\
.px-test .tn{width:44px;height:44px;border-radius:12px;display:grid;place-items:center;font:800 1rem var(--display);background:var(--surface);border:2px solid var(--k);color:var(--k)}\
.px-test.done .tn{background:var(--k);color:#fff}.px-test.perfect .tn{background:var(--good,#16A34A);border-color:var(--good,#16A34A);color:#fff}\
.px-test b{display:block;line-height:1.25}.px-test small{display:block;color:var(--muted);font-weight:700;font-size:.78rem;margin-top:2px}\
.px-test .px-btn{min-height:40px;padding:0 14px}\
.px-note{font-weight:700;color:var(--muted);font-size:.86rem;margin:0}\
.px-pn{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}.px-pn a{font-weight:800;color:var(--brand,#17224D);text-decoration:none}\
@media(max-width:380px){.px-stats b{font-size:.98rem}.px-test{grid-template-columns:38px minmax(0,1fr);gap:4px 10px;padding:10px}.px-test .tn{width:38px;height:38px}.px-test .px-btn{grid-column:2;justify-self:start;min-height:36px;padding:0 16px;font-size:.86rem}}\
";
  function injectCss() { if (css) return; css = true; var s = document.createElement("style"); s.id = "px-css"; s.textContent = CSS; document.head.appendChild(s); }

  function top(title, back, label, extra) {
    return '<header class="top px-top"><a class="icon-btn" href="#' + back + '" aria-label="' + esc(label) + '">' + H.icon("back", 24) + '</a><h1>' + esc(title) + '</h1>' + (extra || '<span class="icon-btn" aria-hidden="true"></span>') + '</header>';
  }
  function seg(sel, small, href) {
    return '<div class="px-seg' + (small ? " sm" : "") + '" role="tablist" aria-label="Level">' + LV.map(function (l) {
      var on = l.k === sel; return href ? '<a role="tab" aria-selected="' + on + '" href="' + href(l.k) + '" style="--d:' + l.dot + '" class="px-segl">' + segIn(l) + '</a>' : '<button type="button" role="tab" aria-selected="' + on + '" data-lv="' + l.k + '" style="--d:' + l.dot + '">' + segIn(l) + '</button>';
    }).join("") + '</div>';
  }
  function segIn(l) { return '<i></i>' + l.name; }
  function shell(inner, wide) {
    var a = app(); a.dataset.tab = "skills"; a.classList.toggle("wide", !!wide);
    a.innerHTML = '<div class="px">' + inner + '</div>' + (H.foot ? H.foot() : "");
  }
  function fail(back) {
    shell(top("Practice", back || "skills", "Back") + '<section class="block" style="text-align:center"><p>Could not load this page. Check your connection and try again.</p><a class="btn btn-primary" href="#' + esc(location.hash.slice(1)) + '" onclick="location.reload()">Try again</a></section>');
  }

  /* ------------------------------------------------------------ 1. the Practice page */
  function hub() {
    var lv = curLv();
    shell((H.topbar ? H.topbar() : "") + '<div class="px-title"><span class="px-kick">Practice</span><h1>Choose your level</h1></div>' + seg(lv) +
      '<section class="px-sum" id="px-sum"><span class="px-ring"><span>…</span></span><span class="tx"><b>Loading…</b><small>&nbsp;</small></span></section>' +
      '<div class="px-grid" id="px-grid">' + ORDER.map(function (sk) { var m = skillMeta(sk); return '<div class="px-card loading" style="--c:' + m.color + '"><span class="px-ic">' + H.icon(m.icon, 22) + '</span><span class="px-name">' + esc(m.name) + '</span><span class="px-desc">&nbsp;</span></div>'; }).join("") + '</div>', true);
    app().querySelectorAll(".px-seg [data-lv]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (b.getAttribute("aria-selected") === "true") return;
        setLv(b.dataset.lv);
        app().querySelectorAll(".px-seg [data-lv]").forEach(function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); });
        fillHub(b.dataset.lv);
      });
    });
    fillHub(lv);
  }
  function fillHub(lv) {
    var my = ++token, grid = app().querySelector("#px-grid");
    grid && grid.querySelectorAll(".px-card").forEach(function (c) { c.classList.add("loading"); });
    H.eng(lv).then(function (E) {
      if (my !== token || !app().querySelector("#px-grid")) return;
      var L = lvOf(lv), tot = { parts: 0, partsDone: 0, tests: 0, testsDone: 0, learned: 0 };
      var cards = ORDER.map(function (sk) {
        var m = skillMeta(sk), st = skillStats(E, sk);
        tot.parts += st.parts; tot.partsDone += st.partsDone; tot.tests += st.tests; tot.testsDone += st.testsDone; tot.learned += st.learned;
        return '<a class="px-card" href="#practice/' + lv + '/' + sk + '" style="--c:' + m.color + '" aria-label="' + esc(m.name + ", " + L.name + ": " + st.partsDone + " of " + st.parts + " Parts completed") + '">' +
          '<span class="px-go" aria-hidden="true">' + H.icon("next", 16) + '</span><span class="px-ic">' + H.icon(m.icon, 22) + '</span>' +
          '<span class="px-name">' + esc(m.name) + '</span><span class="px-desc">' + esc(DESC[lv][sk]) + '</span>' +
          '<span class="px-bar"><i style="width:' + st.pc + '%"></i></span>' +
          '<span class="px-meta"><span><b>' + st.partsDone + '/' + st.parts + '</b> Parts</span><span><b>' + st.testsDone + '/' + st.tests + '</b> tests</span></span></a>';
      });
      grid.innerHTML = cards.join("");
      var p = pct(tot.learned + tot.testsDone, tot.parts * (1 + E.TESTS));
      app().querySelector("#px-sum").innerHTML = '<span class="px-ring" style="--p:' + p + '"><span>' + p + '%</span></span><span class="tx"><b>' + L.name + ' level</b><small>' + plural(tot.partsDone, "Part") + ' of ' + tot.parts + ' completed · ' + tot.testsDone + ' of ' + tot.tests + ' tests taken</small></span>';
    }).catch(function () { if (my === token) fail("home"); });
  }

  /* ------------------------------------------------------------ 2. a skill page */
  function skillPage(lv, sk) {
    var m = skillMeta(sk), L = lvOf(lv);
    setLv(lv);
    shell(top(m.name, "skills", "Back to Practice") + '<p class="px-note" style="text-align:center">Loading…</p>', true);
    H.eng(lv).then(function (E) {
      if (location.hash.slice(1).indexOf("practice/" + lv + "/" + sk) !== 0) return;
      var parts = partsOf(E, sk), st = skillStats(E, sk);
      var rows = orderOf(E, sk).map(function (n, i) {
        var name = parts[n - 1], s = E.stats(sk, n), done = s.learn && s.done === E.TESTS, dots = s.tests.map(function (t) { return '<i class="' + (t ? (t.best >= 8 ? "g" : "d") : "") + '"></i>'; }).join("");
        var status = (s.learn ? "Learn ✓" : s.learnStep ? "Learn: step " + (s.learnStep + 1) : "Learn not started") + " · " + s.done + "/" + E.TESTS + " tests" + (s.done ? " · " + s.avg + "%" : "");
        var base = "#practice/" + lv + "/" + sk + "/" + n;
        return '<div class="px-part' + (done ? " done" : "") + '"><a class="px-part-main" href="' + base + '"><span class="px-no">' + (i + 1) + '</span><span><b>' + esc(name) + '</b><small>' + esc(status) + '</small><span class="px-dots">' + dots + '</span></span>' + (done ? '<span class="px-tick" title="Completed">' + H.icon("check", 16) + '</span>' : '<span></span>') + '</a>' +
          '<div class="px-acts"><a class="px-btn' + (s.learn ? "" : " fill") + '" style="--k:' + LEARN_C + '" href="' + base + '/learn">' + H.icon("book", 16) + ' Learn</a><a class="px-btn' + (s.learn && s.done < E.TESTS ? " fill" : "") + '" style="--k:' + TEST_C + '" href="' + base + '/test">' + H.icon("target", 16) + ' Test ' + s.done + '/' + E.TESTS + '</a></div></div>';
      }).join("");
      shell(top(m.name, "skills", "Back to Practice") +
        '<section class="px-hero" style="--c:' + m.color + '"><div class="row"><span class="px-ic">' + H.icon(m.icon, 26) + '</span><div style="flex:1;min-width:0"><h2>' + esc(m.name) + ' · ' + L.name + '</h2><p>' + esc(DESC[lv][sk]) + '</p></div></div>' +
        '<div class="px-bar"><i style="width:' + st.pc + '%"></i></div>' +
        '<div class="px-stats"><div><b>' + st.partsDone + '/' + st.parts + '</b><span>Parts done</span></div><div><b>' + st.learned + '/' + st.parts + '</b><span>Learn</span></div><div><b>' + st.testsDone + '/' + st.tests + '</b><span>tests</span></div><div><b>' + (st.testsDone ? st.avg + "%" : "–") + '</b><span>average</span></div></div></section>' +
        seg(lv, true, function (k) { return "#practice/" + k + "/" + sk; }) +
        '<h2 class="px-h">' + plural(parts.length, "Part") + '</h2><div class="px-parts" style="--c:' + m.color + '">' + rows + '</div>', true);
    }).catch(function () { fail("skills"); });
  }

  /* ------------------------------------------------------------ 3. a Part page: Learn and Test, two separate tabs */
  function partPage(lv, sk, n, tab) {
    var m = skillMeta(sk), L = lvOf(lv);
    setLv(lv);
    shell(top(m.name + " · " + L.name, "practice/" + lv + "/" + sk, "Back to " + m.name) + '<p class="px-note" style="text-align:center">Loading…</p>', true);
    H.eng(lv).then(function (E) {
      var parts = partsOf(E, sk); if (!(n >= 1 && n <= parts.length)) { location.replace("#practice/" + lv + "/" + sk); return null; }
      return E.loadPart(sk, n).then(function (part) { return { E: E, part: part, parts: parts }; });
    }).then(function (o) {
      if (!o || location.hash.slice(1).indexOf("practice/" + lv + "/" + sk + "/" + n) !== 0) return;
      var E = o.E, part = o.part, parts = o.parts, s = E.stats(sk, n), steps = part.learn.length;
      if (tab !== "learn" && tab !== "test") tab = s.learn ? "test" : "learn";
      var base = "practice/" + lv + "/" + sk + "/" + n, learnHref = "#" + lv + "/learn/" + sk + "/" + n;
      var lp = s.learn ? 100 : pct(s.learnStep, steps), lStatus = s.learn ? "Finished ✓ You can review it any time." : s.learnStep ? "Step " + (s.learnStep + 1) + " of " + steps : "Not started yet";
      var learn = '<section class="px-panel" id="px-learn" style="--k:' + LEARN_C + '"' + (tab === "learn" ? "" : " hidden") + '>' +
        '<div class="px-panel-h"><span class="ti">' + H.icon("book", 22) + '</span><span><b>Learn</b><small>' + steps + ' short steps · ' + esc(lStatus) + '</small></span></div>' +
        '<div class="px-bar"><i style="width:' + lp + '%"></i></div>' +
        '<a class="px-btn fill big" style="--k:' + LEARN_C + '" href="' + learnHref + '">' + H.icon(s.learn ? "refresh" : "play", 20) + ' ' + (s.learn ? "Review the lesson" : s.learnStep ? "Continue the lesson" : "Start the lesson") + '</a>' +
        '<p class="px-note">In this lesson</p><ol class="px-toc">' + part.learn.map(function (c, i) { var t = c.h || c.kick || ("Step " + (i + 1)); return '<li class="' + (s.learn || i < s.learnStep ? "d" : "") + '"><span>' + (i + 1) + '</span>' + esc(t) + '</li>'; }).join("") + '</ol></section>';
      var tests = '<section class="px-panel" id="px-test" style="--k:' + TEST_C + '"' + (tab === "test" ? "" : " hidden") + '>' +
        '<div class="px-panel-h"><span class="ti">' + H.icon("target", 22) + '</span><span><b>Test</b><small>' + s.done + ' of ' + E.TESTS + ' tests done' + (s.done ? ' · average ' + s.avg + '%' : ' · 10 questions each') + '</small></span></div>' +
        '<div class="px-bar"><i style="width:' + pct(s.done, E.TESTS) + '%"></i></div>' +
        (!s.learn ? '<p class="px-note">Tip: finish Learn first, then take the tests.</p>' : "") +
        '<div class="px-tests">' + part.tests.map(function (T, i) {
          var r = s.tests[i], t = i + 1;
          return '<div class="px-test' + (r ? (r.best === 10 ? " perfect" : " done") : "") + '"><span class="tn">' + (r && r.best === 10 ? H.icon("check", 18) : t) + '</span><span><b>Test ' + t + ': ' + esc(T.title) + '</b><small>' + esc(T.instructions) + '</small><small>' + (r ? 'Best ' + r.best + '/10 · last ' + r.last + '/10 · ' + plural(r.tries, "try") : 'Not tried yet') + '</small></span>' +
            '<a class="px-btn' + (r ? "" : " fill") + '" style="--k:' + TEST_C + '" href="#play-' + E.testId(sk, n, t) + '">' + (r ? "Try again" : "Start") + '</a></div>';
        }).join("") + '</div></section>';
      var ord = orderOf(E, sk), pos = ord.indexOf(n) + 1, prev = pos > 1 ? ord[pos - 2] : 0, next = pos && pos < ord.length ? ord[pos] : 0;
      shell(top(m.name + " · " + L.name, "practice/" + lv + "/" + sk, "Back to " + m.name) +
        '<section class="px-hero" style="--c:' + m.color + '"><div class="row"><span class="px-ic">' + H.icon(m.icon, 26) + '</span><div style="flex:1;min-width:0"><p style="margin:0">Part ' + pos + ' of ' + parts.length + ' · ' + esc(m.name) + ' · ' + L.name + '</p><h2>' + esc(parts[n - 1]) + '</h2></div>' + (s.learn && s.done === E.TESTS ? '<span class="px-chip">' + H.icon("check", 14) + ' Done</span>' : "") + '</div></section>' +
        '<div class="px-tabs" role="tablist" aria-label="Learn or Test">' +
        '<button type="button" role="tab" class="px-tab" data-tab="learn" style="--k:' + LEARN_C + '" aria-selected="' + (tab === "learn") + '"><span class="ti">' + H.icon("book", 22) + '</span><span><b>Learn</b><small>' + (s.learn ? "Finished ✓" : s.learnStep ? "Step " + (s.learnStep + 1) + " of " + steps : "Study the lesson") + '</small></span></button>' +
        '<button type="button" role="tab" class="px-tab" data-tab="test" style="--k:' + TEST_C + '" aria-selected="' + (tab === "test") + '"><span class="ti">' + H.icon("target", 22) + '</span><span><b>Test</b><small>' + s.done + '/' + E.TESTS + ' done' + (s.done ? ' · ' + s.avg + '%' : '') + '</small></span></button></div>' +
        learn + tests +
        '<div class="px-pn">' + (prev ? '<a href="#practice/' + lv + '/' + sk + '/' + prev + '">‹ Part ' + (pos - 1) + '</a>' : '<span></span>') + '<a href="#practice/' + lv + '/' + sk + '">All ' + esc(m.name) + ' Parts</a>' + (next ? '<a href="#practice/' + lv + '/' + sk + '/' + next + '">Part ' + (pos + 1) + ' ›</a>' : '<span></span>') + '</div>', false);
      app().querySelectorAll(".px-tab").forEach(function (b) {
        b.addEventListener("click", function () {
          var t = b.dataset.tab;
          app().querySelectorAll(".px-tab").forEach(function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); });
          app().querySelector("#px-learn").hidden = t !== "learn"; app().querySelector("#px-test").hidden = t !== "test";
          try { history.replaceState(null, "", "#" + base + "/" + t); } catch (e) {}
        });
      });
    }).catch(function () { fail("practice/" + lv + "/" + sk); });
  }

  /* ------------------------------------------------------------ routing */
  P.init = function (host) { H = host; };
  P.route = function (hash) {
    injectCss(); window.scrollTo(0, 0);
    var p = hash.split("/");
    if (p[0] !== "practice" || !lvOf(p[1])) return hub();
    if (ORDER.indexOf(p[2]) < 0) { setLv(p[1]); location.replace("#skills"); return; }
    if (!p[3]) return skillPage(p[1], p[2]);
    return partPage(p[1], p[2], +p[3], p[4]);
  };
  // old course addresses (#easy, #medium/grammar, #hard/grammar/3, .../tests) → the new pages; Learn (#hard/learn/...) is not redirected
  P.redirect = function (hash) {
    var p = hash.split("/"), lv = p[0];
    if (!p[1]) { setLv(lv); return "skills"; }
    return "practice/" + lv + "/" + p[1] + (p[2] ? "/" + p[2] + (p[3] === "tests" ? "/test" : "") : "");
  };
})();
