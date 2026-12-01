/* Gate Rush map checker (developer tool, not loaded by the site).
   Open gaterush/check-maps.html in a browser. It builds every map (Normal and Easy parkour) against a recording stand-in for the
   engine's builder B — no 3D, no WebGL — and reports, for each map:
     • can the finish be reached, and how hard is the hardest jump the easiest route needs (and where it is);
     • can any question gate be skipped (a route to the finish that never passes through a gate's doors);
     • fairness warnings: hazards next to checkpoints or crowding a gate, very fast belts or wind, short tile windows;
     • the course length and the obstacle sequence, plus obstacle sequences that repeat across maps.
   The physics numbers below are copied from engine.js; if those change, change them here too.

   Jump difficulty ("share of a perfect jump"): the edge-to-edge gap divided by the longest gap a full-speed jump can clear at that
   height difference (the runner's radius lets you take off and land a little over an edge). A tall step up also counts: rising
   to the very top of a jump is scored 0.75 even with no gap. The course builder's own rule (gaps up to 3.2 on the flat) scores 0.43.
     ≤ 0.55  fine for a Grade 9 student          0.55–0.70  tight (OK for a final section or a shortcut)          > 0.70  too risky */
(function () {
  "use strict";
  var PR = 0.34, MAXSP = 9.5, GRAV = 34, JUMP_V = 12.2, PAD_V = 20, STEP = 0.45, HEAD = 1.7, CELL = 0.5;
  var DOORX = [-3.1, 0, 3.1], DW = 2.7, DH = 4.2;
  var FINE = 0.55, TIGHT = 0.7, MAXR = 11;
  var APEX = JUMP_V * JUMP_V / (2 * GRAV);
  var CONNECT = { deck: 1, gap: 1, cp: 1, drop: 1, start: 1, finish: 1, coins: 1 };

  function reach(dy, v) { var disc = v * v - 2 * GRAV * dy; if (disc < 0) return -1; return MAXSP * (v + Math.sqrt(disc)) / GRAV; }
  // difficulty of a jump with an edge-to-edge gap `gap` and a height change dy (target minus source)
  function hardness(gap, dy, pad) {
    var v = pad ? PAD_V : JUMP_V, R = reach(dy, v); if (R < 0) return 9;
    var g = Math.max(0, gap) / (R + 2 * PR), h = dy > 0 ? dy / (v * v / (2 * GRAV)) * 0.75 : 0;
    return Math.max(g, h);
  }

  /* ---------------- 1. record a map ---------------- */
  function record(map, easy) {
    var W = { map: map, easy: easy, solids: [], movers: [], hazards: [], zones: [], gates: [], cps: [], coins: 0, start: null, finish: null, finishTop: 0, steps: [] };
    var seed = 20261201;
    function rnd() { seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
    function solid(x0, x1, f0, f1, y0, y1, k) { var s = { x0: Math.min(x0, x1), x1: Math.max(x0, x1), f0: Math.min(f0, f1), f1: Math.max(f0, f1), y0: Math.min(y0, y1), y1: Math.max(y0, y1), k: k || "floor" }; W.solids.push(s); return s; }
    var B = {
      time: function () { return 0; }, rnd: rnd,
      block: function (x0, x1, f0, f1, y0, y1, c, noSolid) { return noSolid ? {} : solid(x0, x1, f0, f1, y0, y1); },
      slab: function (x0, x1, f0, f1, top, th) { return solid(x0, x1, f0, f1, top - th, top); },
      deco: function () {}, flag: function () {}, palm: function () {}, lamp: function () {},
      mover: function (d) {
        var smp = []; for (var i = 0; i <= 120; i++) { var p = d.fn(i * 0.1); smp.push({ x: p[0], f: p[1], y: p.length > 2 ? p[2] : d.y }); }
        var m = { w: d.w, d: d.d, th: d.th, s: smp, k: "mover" }; W.movers.push(m); return m;
      },
      tiles: function (d) { var s = solid(d.x - d.w / 2, d.x + d.w / 2, d.f - d.d / 2, d.f + d.d / 2, d.y - d.th, d.y, "tile"); s.on = d.on; s.period = d.period; return s; },
      faller: function (d) { return solid(d.x - d.w / 2, d.x + d.w / 2, d.f - d.d / 2, d.f + d.d / 2, d.y - d.th, d.y, "faller"); },
      pad: function (d) { return solid(d.x - d.w / 2, d.x + d.w / 2, d.f - d.d / 2, d.f + d.d / 2, d.y - 0.5, d.y, "pad"); },   // the map sets .walk on it for a walk-on pad
      sweeper: function (d) { W.hazards.push({ k: "sweeper", f: d.f, x: d.x, y: d.y, r: d.len, period: 2 * Math.PI / Math.abs(d.speed || 1) }); return {}; },
      hammer: function (d) { W.hazards.push({ k: "hammer", f: d.f, x: d.x, y: d.y, r: d.len * Math.sin(Math.abs(d.amp)), period: 2 * Math.PI / Math.abs(d.speed || 1) }); },
      ball: function (d) { W.hazards.push({ k: "ball", f: (d.f0 + d.f1) / 2, f0: d.f0, f1: d.f1, x: d.x, y: d.y, speed: d.speed, br: d.r || 1 }); },
      bumper: function (d) { W.hazards.push({ k: "bumper", f: d.f, x: d.x, y: d.y, r: d.r }); },
      cannon: function (d) { W.hazards.push({ k: "cannon", f: d.f, x: 0, y: d.y, r: 6, period: 20 / Math.abs(d.speed || 1) }); },
      slider: function (d) { W.hazards.push({ k: d.h < 1.1 ? "low wall" : "wall", f: d.f, x: d.cx, y: d.y, r: d.amp + d.w / 2, period: 2 * Math.PI / Math.abs(d.speed || 1) }); return {}; },
      belt: function (d) { var s = solid(d.x0, d.x1, d.f0, d.f1, d.top - (d.th || 1), d.top, "belt"); s.vf = d.vf || 0; s.vx = d.vx || 0; return s; },
      ice: function (x0, x1, f0, f1, top, th) { return solid(x0, x1, f0, f1, top - (th || 1), top, "ice"); },
      spin: function (d) { var r = d.r; var s = solid(d.x - r, d.x + r, d.f - r, d.f + r, (d.y || 0) - 0.8, d.y || 0, "spin"); s.w = d.w; return s; },
      wind: function (d) { W.zones.push({ f0: d.f0, f1: d.f1, fx: d.fx || 0, fb: d.fb || 0, gust: !!d.on }); },
      coin: function () { W.coins++; }, coinLine: function (a, b, c, e, g, h, n) { W.coins += n; },
      checkpoint: function (f, x, y) { W.cps.push({ f: f, x: x || 0, y: y }); },
      gate: function (f, top) {
        var g = { f: f, top: top, idx: W.gates.length }; W.gates.push(g);
        // the frame, as engine.js buildGate() makes it: side towers, two pillars between the doors, the lintel
        [-1, 1].forEach(function (k) { solid(k * 4.5, k * 9, f - 0.7, f + 0.7, top, top + 8.6, "gate"); });
        [-1.55, 1.55].forEach(function (x) { solid(x - 0.25, x + 0.25, f - 0.6, f + 0.6, top, top + DH + 0.3, "gate"); });
        solid(-9, 9, f - 0.8, f + 0.8, top + DH, top + 8.6, "gate");
        return g;
      },
      finish: function (f, top) { W.finish = f; W.finishTop = top; B.finishTop = top; },
      start: function (x, y, f) { W.start = { x: x, y: y, f: f }; }
    };
    // log the course-builder steps a topic map calls (only the top-level ones, not the steps a step uses itself)
    var orig = window.GR.course;
    window.GR.course = function (b, o, kit, pal) {
      var C = orig(b, o, kit, pal), depth = 0;
      Object.keys(C).forEach(function (k) {
        var fn = C[k]; if (typeof fn !== "function" || k === "coins") return;
        C[k] = function () { var top = depth === 0, f0 = C.f; depth++; try { return fn.apply(this, arguments); } finally { depth--; if (top) W.steps.push({ k: k, f0: f0, f1: C.f }); } };
      });
      return C;
    };
    try { map.build(B, { easy: easy }); } finally { window.GR.course = orig; }
    return W;
  }

  /* ---------------- 2. the walkable graph ---------------- */
  function buildGraph(W) {
    var S = W.solids, X0 = -30, F0 = Math.min(W.start.f, 0) - 20, F1 = W.finish + 60, NX = Math.round(60 / CELL), NF = Math.ceil((F1 - F0) / CELL);
    // solids bucketed by f, for "is this point inside something" questions
    var BK = 4, bucket = {};
    S.forEach(function (s) { for (var b = Math.floor(s.f0 / BK); b <= Math.floor(s.f1 / BK); b++) (bucket[b] || (bucket[b] = [])).push(s); });
    function inside(x, f, y, skip) {
      var l = bucket[Math.floor(f / BK)]; if (!l) return null;
      for (var i = 0; i < l.length; i++) { var s = l[i]; if (s !== skip && x > s.x0 && x < s.x1 && f > s.f0 && f < s.f1 && y > s.y0 && y < s.y1) return s; }
      return null;
    }
    // nodes: one per (cell, standing height)
    var nx = [], nf = [], ny = [], ns = [], cellNodes = {};
    S.forEach(function (s) {
      var i0 = Math.max(0, Math.ceil((s.x0 - X0) / CELL - 0.5)), i1 = Math.min(NX - 1, Math.floor((s.x1 - X0) / CELL - 0.5));
      var j0 = Math.max(0, Math.ceil((s.f0 - F0) / CELL - 0.5)), j1 = Math.min(NF - 1, Math.floor((s.f1 - F0) / CELL - 0.5));
      for (var i = i0; i <= i1; i++) for (var j = j0; j <= j1; j++) {
        var x = X0 + (i + 0.5) * CELL, f = F0 + (j + 0.5) * CELL, y = s.y1;
        if (inside(x, f, y + 0.05, s) || inside(x, f, y + HEAD * 0.5, s) || inside(x, f, y + HEAD, s)) continue;   // no head room (a wall, a rail, a pillar stands here)
        var key = i * NF + j, list = cellNodes[key] || (cellNodes[key] = []), dup = false;
        for (var q = 0; q < list.length; q++) if (Math.abs(ny[list[q]] - y) < 0.05) { dup = true; if (s.k === "pad") ns[list[q]] = s; break; }
        if (dup) continue;
        list.push(nx.length); nx.push(x); nf.push(f); ny.push(y); ns.push(s);
      }
    });
    var N = nx.length, adj = new Array(N), edge = new Uint8Array(N);
    for (var n = 0; n < N; n++) adj[n] = [];
    function cellOf(n) { return [Math.round((nx[n] - X0) / CELL - 0.5), Math.round((nf[n] - F0) / CELL - 0.5)]; }
    // walking: neighbouring cells within a step's height
    for (n = 0; n < N; n++) {
      var c = cellOf(n), open = 0;
      for (var di = -1; di <= 1; di++) for (var dj = -1; dj <= 1; dj++) {
        if (!di && !dj) continue; var l = cellNodes[(c[0] + di) * NF + c[1] + dj], hit = false;
        if (l) for (var q = 0; q < l.length; q++) if (Math.abs(ny[l[q]] - ny[n]) <= STEP) { adj[n].push(l[q], 0); hit = true; }
        if (hit) open++;
      }
      if (open < 8 || ns[n].k === "pad") edge[n] = 1;   // an edge of a floor: jumps start and land here
    }
    // jumps between floor edges, checked against walls along the arc
    var edges = []; for (n = 0; n < N; n++) if (edge[n]) edges.push(n);
    var eb = {}; edges.forEach(function (e) { var c = cellOf(e), k = Math.floor(c[0] / 8) + "," + Math.floor(c[1] / 8); (eb[k] || (eb[k] = [])).push(e); });
    var blockedCount = 0;
    function arcClear(x0, f0, y0, x1, f1, y1, v, sa, sb) {
      var dy = y1 - y0, disc = v * v - 2 * GRAV * dy; if (disc < 0) return false;
      var T = (v + Math.sqrt(disc)) / GRAV, d = Math.hypot(x1 - x0, f1 - f0), k = Math.max(2, Math.ceil(d / 0.4));
      for (var i = 1; i < k; i++) {
        var s = i / k, t = s * T, x = x0 + (x1 - x0) * s, f = f0 + (f1 - f0) * s, feet = y0 + v * t - GRAV / 2 * t * t;
        var hit = inside(x, f, feet + 0.2, null) || inside(x, f, feet + 1.5, null);
        if (hit && hit !== sa && hit !== sb) return false;
      }
      return true;
    }
    edges.forEach(function (a) {
      var c = cellOf(a), pad = ns[a].k === "pad", R = Math.ceil(MAXR / CELL / 8);
      for (var bi = Math.floor(c[0] / 8) - R; bi <= Math.floor(c[0] / 8) + R; bi++) for (var bj = Math.floor(c[1] / 8) - R; bj <= Math.floor(c[1] / 8) + R; bj++) {
        var l = eb[bi + "," + bj]; if (!l) continue;
        for (var q = 0; q < l.length; q++) {
          var b = l[q]; if (b === a) continue;
          var dy = ny[b] - ny[a]; if (dy > (pad ? 5.8 : APEX) || dy < -14) continue;
          var d = Math.hypot(nx[b] - nx[a], nf[b] - nf[a]); if (d > MAXR || (d < 0.75 && Math.abs(dy) <= STEP)) continue;
          var hd;
          if (pad) {
            // a pad throws you on its own: holding forward is all it takes, so it is easy if the flight covers the gap.
            // A walk-on pad (topic maps) fires the moment you step on it, so measure from the edge you step on at.
            var ps = ns[a], pf = ps.walk ? (nf[b] > ps.f1 ? ps.f0 : nf[b] < ps.f0 ? ps.f1 : nf[a]) : nf[a];
            var full = hardness(Math.hypot(nx[b] - nx[a], nf[b] - pf) - (ps.walk ? CELL / 2 : CELL), dy, true);
            hd = full <= 0.92 ? 0.25 : full;
          } else hd = hardness(d - CELL, dy, false);
          if (hd > 1) continue;
          if (!arcClear(nx[a], nf[a], ny[a], nx[b], nf[b], ny[b], pad ? PAD_V : JUMP_V, ns[a], ns[b])) { blockedCount++; continue; }
          adj[a].push(b, hd);
        }
      }
    });
    // moving platforms: one node each; you can ride it and jump on or off whenever it is closest
    var M0 = N;
    W.movers.forEach(function (m, mi) {
      var id = M0 + mi; adj[id] = []; var hw = Math.max(0, m.w / 2 - 0.25), hd2 = Math.max(0, m.d / 2 - 0.25);
      var fmin = 1e9, fmax = -1e9; m.s.forEach(function (p) { fmin = Math.min(fmin, p.f); fmax = Math.max(fmax, p.f); }); m.fmin = fmin - m.d / 2; m.fmax = fmax + m.d / 2;
      var best = {};
      edges.forEach(function (a) {
        if (nf[a] < m.fmin - MAXR || nf[a] > m.fmax + MAXR) return;
        var pad = ns[a].k === "pad", on = 9, off = 9;
        m.s.forEach(function (p) {
          var dx = Math.max(0, Math.abs(nx[a] - p.x) - hw), df = Math.max(0, Math.abs(nf[a] - p.f) - hd2), d = Math.hypot(dx, df);
          if (d > MAXR) return;
          on = Math.min(on, hardness(d - 0.5, p.y - ny[a], pad)); off = Math.min(off, hardness(d - 0.5, ny[a] - p.y, false));
        });
        if (on <= 1) adj[a].push(id, on);
        if (off <= 1) adj[id].push(a, off);
      });
      m.id = id; m.hw = hw; m.hd = hd2;
    });
    W.movers.forEach(function (m) {
      W.movers.forEach(function (o) {
        if (o === m || o.fmin > m.fmax + MAXR || o.fmax < m.fmin - MAXR) return;
        var h = 9;
        for (var i = 0; i < m.s.length; i++) {
          var p = m.s[i], r = o.s[Math.min(o.s.length - 1, i + 6)];   // you land about 0.6 s after you leave
          var dx = Math.max(0, Math.abs(p.x - r.x) - m.hw - o.hw), df = Math.max(0, Math.abs(p.f - r.f) - m.hd - o.hd);
          h = Math.min(h, hardness(Math.hypot(dx, df) - 0.5, r.y - p.y, false));
        }
        if (h <= 1) adj[m.id].push(o.id, h);
      });
    });
    var G = { N: N + W.movers.length, adj: adj, nx: nx, nf: nf, ny: ny, ns: ns, blocked: blockedCount, inside: inside };
    G.pos = function (n) { if (n < N) return { x: nx[n], f: nf[n], y: ny[n] }; var m = W.movers[n - N], p = m.s[0]; return { x: p.x, f: p.f, y: p.y, mover: true }; };
    // where to start and what counts as the finish
    var st = -1, sd = 1e9; for (n = 0; n < N; n++) { var dd = Math.hypot(nx[n] - W.start.x, nf[n] - W.start.f) + Math.abs(ny[n] - W.start.y) * 3; if (dd < sd) { sd = dd; st = n; } }
    G.nearest = function (x, f, y) { var b = -1, bd = 1e9; for (var i = 0; i < N; i++) { var d = Math.hypot(nx[i] - x, nf[i] - f) + Math.abs(ny[i] - y) * 3; if (d < bd) { bd = d; b = i; } } return b; };
    G.start = st; G.isFinish =function (n) { return n < N && nf[n] >= W.finish && Math.abs(ny[n] - W.finishTop) < 0.6; };
    return G;
  }

  /* ---------------- 3. searches ---------------- */
  // the route whose hardest jump is the easiest possible (minimax); ties go to the route with the gentlest jumps overall,
  // so the jumps it lists are ones the runner really has to make
  function easiestRoute(G, from, isGoal) {
    from = from === undefined ? G.start : from; isGoal = isGoal || G.isFinish;
    var best = new Float64Array(G.N).fill(Infinity), sum = new Float64Array(G.N).fill(Infinity), prev = new Int32Array(G.N).fill(-1), heap = [[0, 0, from]]; best[from] = 0; sum[from] = 0;
    function less(a, b) { return a[0] < b[0] - 1e-9 || (Math.abs(a[0] - b[0]) <= 1e-9 && a[1] < b[1]); }
    function push(it) { heap.push(it); var i = heap.length - 1; while (i > 0) { var p = (i - 1) >> 1; if (!less(heap[i], heap[p])) break; var t = heap[p]; heap[p] = heap[i]; heap[i] = t; i = p; } }
    function pop() { var top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; var i = 0; for (;;) { var l = 2 * i + 1, r = l + 1, m = i; if (l < heap.length && less(heap[l], heap[m])) m = l; if (r < heap.length && less(heap[r], heap[m])) m = r; if (m === i) break; var t = heap[m]; heap[m] = heap[i]; heap[i] = t; i = m; } } return top; }
    var goal = -1;
    while (heap.length) {
      var it = pop(), c = it[0], cs = it[1], u = it[2]; if (c > best[u] + 1e-9 || (Math.abs(c - best[u]) <= 1e-9 && cs > sum[u])) continue;
      if (isGoal(u)) { goal = u; break; }
      var a = G.adj[u]; for (var k = 0; k < a.length; k += 2) {
        var v = a[k], h = a[k + 1], w = Math.max(c, h), s = cs + h * h + 0.001;
        if (w < best[v] - 1e-9 || (Math.abs(w - best[v]) <= 1e-9 && s < sum[v])) { best[v] = w; sum[v] = s; prev[v] = u; push([w, s, v]); }
      }
    }
    if (goal < 0) {   // not reachable: report how far the runner gets
      var far = -1e9; for (var n = 0; n < G.N; n++) if (best[n] < 1.01) far = Math.max(far, G.pos(n).f);
      return { ok: false, far: far };
    }
    var path = [], n2 = goal; while (n2 >= 0) { path.push(n2); n2 = prev[n2]; } path.reverse();
    var jumps = []; for (var i = 1; i < path.length; i++) {
      var u2 = path[i - 1], v2 = path[i], a2 = G.adj[u2], h = 9;
      for (var k2 = 0; k2 < a2.length; k2 += 2) if (a2[k2] === v2) h = Math.min(h, a2[k2 + 1]);
      if (h > 0.05) jumps.push({ h: h, from: G.pos(u2), to: G.pos(v2) });
    }
    return { ok: true, worst: best[goal], jumps: jumps };
  }
  // can the finish be reached without passing through this gate's doors?
  function bypasses(G, g) {
    var seen = new Uint8Array(G.N), q = [G.start]; seen[G.start] = 1;
    function crosses(a, b) {
      var pa = G.pos(a), pb = G.pos(b);
      if (pa.mover || pb.mover) { if ((pa.f - g.f) * (pb.f - g.f) > 0) return false; }
      else if ((pa.f - g.f) * (pb.f - g.f) > 0 && Math.abs(pa.f - g.f) > 0.3 && Math.abs(pb.f - g.f) > 0.3) return false;
      var s = Math.abs(pb.f - pa.f) < 1e-6 ? 0 : (g.f - pa.f) / (pb.f - pa.f), x = pa.x + (pb.x - pa.x) * Math.max(0, Math.min(1, s));
      return Math.abs(x) <= 9 && Math.min(pa.y, pb.y) < g.top + 8.6;
    }
    while (q.length) {
      var u = q.pop(); if (G.isFinish(u)) return true;
      var a = G.adj[u]; for (var k = 0; k < a.length; k += 2) { var v = a[k]; if (seen[v] || a[k + 1] > 1) continue; if (crosses(u, v)) continue; seen[v] = 1; q.push(v); }
    }
    return false;
  }

  /* ---------------- 4. fairness rules ---------------- */
  function fairness(W) {
    var out = [];
    // a boulder run should leave no line a runner can hold (along a rail or between two lanes) and never meet a boulder
    var runs = {};
    W.hazards.forEach(function (h) { if (h.k === "ball") { var k = h.f0.toFixed(1) + "," + h.f1.toFixed(1) + "," + h.y.toFixed(1); (runs[k] || (runs[k] = [])).push(h); } });
    Object.keys(runs).forEach(function (k) {
      var bs = runs[k], b0 = bs[0], fm = (b0.f0 + b0.f1) / 2;
      var floor = W.solids.filter(function (s) { return fm > s.f0 && fm < s.f1 && Math.abs(s.y1 - b0.y) < 0.05 && s.x0 <= b0.x && s.x1 >= b0.x; }).sort(function (a, b) { return (b.x1 - b.x0) - (a.x1 - a.x0); })[0];
      if (!floor) return;
      var lo = floor.x0 + PR, hi = floor.x1 - PR, iv = bs.map(function (b) { var r = b.br + PR - 0.05; return [b.x - r, b.x + r]; }).sort(function (a, b) { return a[0] - b[0]; });
      var at = lo, safe = [];
      iv.forEach(function (v) { if (v[0] > at + 0.05) safe.push([at, Math.min(v[0], hi)]); at = Math.max(at, v[1]); });
      if (at < hi - 0.05) safe.push([at, hi]);
      safe = safe.filter(function (s) { return s[1] - s[0] > 0.05; });
      // a boulder hit throws you about 7 units back: there must be floor behind the point where the boulders stop
      var back = bs.some(function (b) {
        for (var k = 1; k <= 8; k++) { var ff = b.f0 - k; if (!W.solids.some(function (s) { return b.x >= s.x0 && b.x <= s.x1 && ff >= s.f0 && ff <= s.f1 && Math.abs(s.y1 - b.y) < 0.5; })) return true; }
        return false;
      });
      // how many boulders a runner meets in one lane per second: (run speed + boulder speed) / loop length. The original maps sat
      // near 0.5; above 0.8 the run becomes a wall you cannot slip through
      var meet = Math.max.apply(null, bs.map(function (b) { return (MAXSP + Math.abs(b.speed || 0)) / Math.max(0.1, b.f1 - b.f0); }));
      if (meet > 0.8) out.push("boulders at f " + b0.f0.toFixed(0) + " meet a runner " + meet.toFixed(2) + " times a second in each lane (too dense; above 0.8 — make the run longer or slower)");
      if (back) out.push("a boulder hit at the start of the run at f " + b0.f0.toFixed(0) + " can knock a runner back into a pit (leave 8 units of floor behind it)");
      if (safe.length) out.push("the boulder run at f " + b0.f0.toFixed(0) + "–" + b0.f1.toFixed(0) + " can be passed without dodging by keeping to x " + safe.map(function (s) { return s[0].toFixed(1) + "…" + s[1].toFixed(1); }).join(" or "));
    });
    W.hazards.forEach(function (h) {
      var near = function (f) { return h.k === "ball" ? f >= h.f0 - 2 && f <= h.f1 + 2 : Math.abs(f - h.f) < 3 + (h.r || 0) * 0.3; };
      W.cps.forEach(function (c) { if (near(c.f) && Math.abs(c.y - h.y) < 2) out.push("a " + h.k + " is right next to the checkpoint at f " + c.f.toFixed(0) + " (you respawn into it)"); });
      W.gates.forEach(function (g) { if ((h.k === "ball" ? (g.f >= h.f0 - 5 && g.f <= h.f1 + 5) : Math.abs(g.f - h.f) < 5) && Math.abs(g.top - h.y) < 2) out.push("a " + h.k + " crowds gate " + (g.idx + 1) + " (reading the question and dodging at once)"); });
      if (h.period && h.period < 1.6 && h.k !== "low wall") out.push("a " + h.k + " at f " + h.f.toFixed(0) + " cycles every " + h.period.toFixed(1) + " s (little time to react)");
    });
    W.solids.forEach(function (s) {
      if (s.k === "belt" && Math.max(Math.abs(s.vf), Math.abs(s.vx)) >= 4.5) out.push("a belt at f " + s.f0.toFixed(0) + " moves at " + Math.max(Math.abs(s.vf), Math.abs(s.vx)).toFixed(1) + " (half the run speed or more)");
      if (s.k === "tile" && s.on - 0.12 < 2) out.push("blinking tiles at f " + s.f0.toFixed(0) + " stay up for only " + (s.on - 0.12).toFixed(1) + " s");
    });
    // a hammer or sweeper hit throws you sideways: over a floor with no rail on a side, a hit becomes a fall
    W.hazards.forEach(function (h) {
      if (h.k !== "hammer" && h.k !== "sweeper") return;
      var fl = W.solids.filter(function (s) { return h.x >= s.x0 && h.x <= s.x1 && h.f >= s.f0 && h.f <= s.f1 && Math.abs(s.y1 - h.y) < 0.05; })[0];
      if (!fl || fl.x1 - fl.x0 < 4) return;   // a narrow bridge is a deliberate balance test; a walkway 4+ wide should have rails
      var rail = function (side) { return W.solids.some(function (s) { return h.f >= s.f0 && h.f <= s.f1 && s.y0 >= h.y - 0.05 && s.y1 >= h.y + 1 && (side < 0 ? Math.abs(s.x1 - fl.x0) < 0.7 : Math.abs(s.x0 - fl.x1) < 0.7); }); };
      if (!rail(-1) || !rail(1)) out.push("a " + h.k + " at f " + h.f.toFixed(0) + " stands over a floor with no rail on " + (!rail(-1) && !rail(1) ? "either side" : "one side") + ": a hit throws you off (a fall, not just a knock)");
    });
    // a full-speed jump from the end of a floor travels about 6.8: if that lands in the next gap (a short stepping stone),
    // the jump only works as a careful short hop
    var floors = W.solids.filter(function (s) { return s.x1 - s.x0 >= 1.5 && /floor|faller|ice|belt|spin/.test(s.k); });
    function onFloor(x, f, y) { return floors.some(function (s) { return x >= s.x0 && x <= s.x1 && f >= s.f0 - PR && f <= s.f1 + PR && Math.abs(s.y1 - y) < 0.6; }); }
    floors.forEach(function (s) {
      var x = (s.x0 + s.x1) / 2, y = s.y1;
      if (onFloor(x, s.f1 + 0.6, y) || s.f1 - s.f0 < 1) return;   // no gap after this floor
      if (!floors.some(function (o) { return x >= o.x0 && x <= o.x1 && o.f0 > s.f1 && o.f0 < s.f1 + 4.5 && Math.abs(o.y1 - y) < 0.6; })) return;   // nothing level to jump to straight ahead
      var lands = [6.3, 6.8, 7.2].every(function (dd) { return onFloor(x, s.f1 + dd, y); });
      if (!lands) out.push("a full-speed jump from the edge at f " + s.f1.toFixed(1) + " (x " + x.toFixed(1) + ") comes down in a gap: the next platform is too short to land on without a short hop");
    });
    W.zones.forEach(function (z) { if (Math.abs(z.fx) >= 4 || Math.abs(z.fb) >= 4) out.push("wind at f " + z.f0.toFixed(0) + " pushes at " + Math.max(Math.abs(z.fx), Math.abs(z.fb)).toFixed(1)); });
    return out.filter(function (x, i, a) { return a.indexOf(x) === i; });
  }

  /* ---------------- 5. what each map is made of ---------------- */
  function sectionOf(W, f) { var s = 0; W.gates.forEach(function (g) { if (f > g.f) s++; }); return s; }
  function makeup(W) {
    if (W.steps.length) {
      // a stretch made only of floors and gaps (a map's own helper, like the train cars) shows as "gaps"
      var seq = [], had = false, gaps = false;
      W.steps.forEach(function (s) {
        if (s.k === "gate" || s.k === "finish") { if (!had && gaps) seq.push("gaps"); if (s.k === "gate") seq.push("|"); had = gaps = false; }
        else if (s.k === "gap") gaps = true;
        else if (!CONNECT[s.k]) { seq.push(s.k); had = true; }
      });
      return seq;
    }
    // a hand-built map: the obstacle kinds in each stretch between gates
    var kinds = {}; function add(f, k) { var s = sectionOf(W, f); (kinds[s] || (kinds[s] = {}))[k] = 1; }
    W.hazards.forEach(function (h) { add(h.f, h.k); }); W.movers.forEach(function (m) { add(m.s[0].f, "mover"); });
    W.solids.forEach(function (s) { if (/tile|faller|pad|belt|ice|spin/.test(s.k)) add((s.f0 + s.f1) / 2, s.k); });
    W.zones.forEach(function (z) { add(z.f0, "wind"); });
    var seq = []; for (var i = 0; i <= W.gates.length; i++) { if (i) seq.push("|"); seq.push(Object.keys(kinds[i] || {}).sort().join("+") || "floor"); }
    return seq;
  }

  /* ---------------- 6. run everything ---------------- */
  function checkMap(map, easy) {
    var t0 = performance.now(), W = record(map, easy), G = buildGraph(W), route = easiestRoute(G);
    var skip = route.ok ? W.gates.filter(function (g) { return bypasses(G, g); }).map(function (g) { return g.idx + 1; }) : [];
    var problems = [];
    if (!W.finish) problems.push("no finish line");
    if (W.gates.length !== (map.gates || 6)) problems.push(W.gates.length + " gates (expected " + (map.gates || 6) + ")");
    if (!route.ok) problems.push("the finish cannot be reached — the runner gets stuck around f " + route.far.toFixed(0));
    else if (route.worst > TIGHT) problems.push("the easiest route needs a jump scored " + route.worst.toFixed(2) + " (too risky)");
    if (skip.length) problems.push("gate " + skip.join(", ") + " can be skipped");
    // each stretch on its own (start → gate 1, gate 1 → gate 2, … gate 6 → finish): its hardest required jump, and the tight ones
    var hard = [], sections = [];
    if (route.ok) for (var s = 0; s <= W.gates.length; s++) {
      var pg = W.gates[s - 1], ng = W.gates[s];
      var from = s === 0 ? G.start : G.nearest(0, pg.f + 3, pg.top);
      var goal = ng ? function (n) { return n < G.nf.length && G.nf[n] > ng.f - 3.5 && G.nf[n] < ng.f - 1.2 && Math.abs(G.nx[n]) < 4.5 && Math.abs(G.ny[n] - ng.top) < 0.6; } : G.isFinish;
      var r = easiestRoute(G, from, goal);
      sections.push(r.ok ? +r.worst.toFixed(2) : null);
      if (r.ok) r.jumps.forEach(function (j) { if (j.h > FINE) hard.push({ h: +j.h.toFixed(2), f: +j.from.f.toFixed(1), x: +j.from.x.toFixed(1), dy: +(j.to.y - j.from.y).toFixed(2), section: s, mover: !!(j.from.mover || j.to.mover) }); });
    }
    return {
      id: map.id, name: map.name, easy: easy, length: +(W.finish - W.start.f).toFixed(1), gates: W.gates.length, coins: W.coins,
      reachable: route.ok, worst: route.ok ? +route.worst.toFixed(2) : null, sections: sections, hardJumps: hard, skippableGates: skip,
      problems: problems, warnings: fairness(W), makeup: makeup(W), nodes: G.N, ms: Math.round(performance.now() - t0)
    };
  }
  function repetition(rows) {
    var uses = {}, pairs = {};
    rows.forEach(function (r) {
      var seq = r.makeup.filter(function (x) { return x !== "|"; }), mine = {};
      seq.forEach(function (k) { (uses[k] || (uses[k] = {}))[r.id] = ((uses[k] || {})[r.id] || 0) + 1; });
      for (var i = 1; i < seq.length; i++) { var p = seq[i - 1] + " → " + seq[i]; if (!mine[p]) { mine[p] = 1; (pairs[p] || (pairs[p] = [])).push(r.id); } }
    });
    var shared = Object.keys(pairs).filter(function (p) { return pairs[p].length > 1; }).map(function (p) { return { pair: p, maps: pairs[p] }; }).sort(function (a, b) { return b.maps.length - a.maps.length; });
    var within = []; rows.forEach(function (r) { Object.keys(uses).forEach(function (k) { if ((uses[k][r.id] || 0) > 1) within.push({ map: r.id, step: k, times: uses[k][r.id] }); }); });
    var spread = Object.keys(uses).map(function (k) { return { step: k, maps: Object.keys(uses[k]).length }; }).sort(function (a, b) { return b.maps - a.maps; });
    return { shared: shared, within: within, spread: spread };
  }

  window.GRCheck = { record: record, checkMap: checkMap, repetition: repetition, FINE: FINE, TIGHT: TIGHT,
    run: function (ids) {
      var maps = window.GR.maps, list = ids || Object.keys(maps).sort(function (a, b) { return a === "fort" ? -1 : b === "fort" ? 1 : a < b ? -1 : 1; });
      var rows = []; list.forEach(function (id) { [false, true].forEach(function (e) { rows.push(checkMap(maps[id], e)); }); });
      var rep = repetition(rows.filter(function (r) { return !r.easy; }));
      return { when: new Date().toISOString(), rows: rows, repetition: rep, ok: rows.every(function (r) { return !r.problems.length; }) };
    }
  };
})();
