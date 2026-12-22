/* Gate Rush · match-mode maps (epz-patch:modes, stage 3) — new content for the Survival and Elimination modes only.
   Survival arenas: everyone starts on one floor; the waves get harder for 90 s; fall off and you are out.
     spin  — Spin Cycle: a bar sweeps round the middle and speeds up; a second bar joins; the outer floor drops away.
     yard  — Crusher Yard: crushers over every tile slam in patterns; a hit throws you toward the edge; the outer floor drops.
   Elimination race courses (no question gates; the questions come between rounds):
     e1    — Rush Hour: hammers, jumps, sweepers, spinning logs, lasers and a wrecking ball.
     e2    — Slam Lane: crushers, a falling bridge, bounce pads, lasers and twin wrecking balls.
   Special events (a one-second banner first) happen only on these maps. Loaded after maps-w1.js, whose decorations e1/e2 borrow. */
(function () {
  var GR = (window.GR = window.GR || {}); GR.maps = GR.maps || {};
  var ENV = {
    spin: { gate: ["#2A2540", "#FF7A59"], sky: "#FFC9A8", ground: "#5A3E73", fx: "confetti", hemi: ["#FFFFFF", "#7A5C8F", 1.0], sun: ["#FFF1E0", 1.15], fogK: 1 },
    yard: { gate: ["#2A2F36", "#F2B632"], sky: "#BFD9E8", ground: "#4A5560", fx: "dust", hemi: ["#FFFFFF", "#5B6670", 1.0], sun: ["#FFF4E0", 1.2], fogK: 1 }
  };
  var AF = 40;   // arena centre (distance along the course); the arena sits round x = 0
  function rnd(n) { return Math.floor(Math.random() * n); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  // a square floor of n x n tiles of size s; ring tiles (the outer row) can drop away at the times in drops: [[t, every k-th tile]]
  function arenaFloor(B, n, s, cols, drops) {
    var half = n * s / 2, ring = [], tiles = [];
    for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) {
      var x = -half + s * (i + .5), f = AF - half + s * (j + .5), outer = i === 0 || j === 0 || i === n - 1 || j === n - 1, col = cols[(i + j) % 2];
      if (outer) ring.push({ x: x, f: f, i: i, j: j, col: col }); else { B.block(x - s / 2, x + s / 2, f - s / 2, f + s / 2, -1, 0, col); tiles.push({ x: x, f: f, i: i, j: j }); }
    }
    // the ring drops in groups, in an order that goes round the arena so a safe side always remains for a while
    var order = ring.slice().sort(function (a, b) { return Math.atan2(a.f - AF, a.x) - Math.atan2(b.f - AF, b.x); }), per = Math.ceil(order.length / drops.length);
    order.forEach(function (t, k) { var g = Math.min(drops.length - 1, Math.floor(k / per)); t.at = drops[g]; B.droptile({ x: t.x, f: t.f, y: 0, w: s, d: s, at: t.at, color: t.col }); tiles.push(t); });
    // a dark rim under the floor so its edge reads clearly
    B.deco(-half, half, AF - half, AF + half, -6, -1.02, "#2A2540");
    return { half: half, tiles: tiles };
  }
  function arenaStart(B, half) {
    B.start(0, 0, AF - half + 3.2);   // you start at the near edge, looking across the arena
    B.checkpoint(AF - half + 3.2, 0, 0);
    for (var k = 0; k < 7; k++) { var a = Math.PI / 2 + (k + 1) * (Math.PI * 2 / 8), r = half - 3; B.spawn(Math.cos(a) * r, 0, AF - Math.sin(a) * r); }
    B.finish(9999, 0);
  }
  function scenery(B, half, col, col2) {
    // stands round the arena (decoration only), far below the floor so a fall is clear
    for (var k = 0; k < 4; k++) {
      var a = k * Math.PI / 2, r = half + 9, x = Math.cos(a) * r, f = AF + Math.sin(a) * r, w = half + 4;
      if (k % 2) B.deco(x - w, x + w, f - 2, f + 2, -14, -2.5, k === 1 ? col : col2); else B.deco(x - 2, x + 2, f - w, f + w, -14, -2.5, col2);
    }
    for (var p = 0; p < 8; p++) { var b = p * Math.PI / 4 + Math.PI / 8, rr = half + 7; if (Math.sin(b) < -0.2) continue; B.deco(Math.cos(b) * rr - .6, Math.cos(b) * rr + .6, AF + Math.sin(b) * rr - .6, AF + Math.sin(b) * rr + .6, -12, 9, col); B.flag(Math.cos(b) * rr, 9, AF + Math.sin(b) * rr, p % 2 ? "#F2B632" : col2); }
  }

  GR.maps.spin = {
    id: "spin", n: 0, world: 0, topic: "mixed", title: "Survival", name: "Spin Cycle", icon: "🌀", color: "#FF7A59", gates: 0, arena: { x: 0, f: AF, y: 0, r: 10 },
    blurb: "A bar sweeps round the middle and gets faster. Jump it! Later a second bar joins and the outer floor drops away.",
    env: ENV.spin,
    build: function (B, o) {
      var E = o && o.easy ? 0.85 : 1, A = arenaFloor(B, 7, 3, ["#FFE3C2", "#FFB98A"], [44, 60, 76]);
      arenaStart(B, A.half); scenery(B, A.half, "#7A5C8F", "#FF7A59");
      B.spinbar({ x: 0, f: AF, y: 0, len: A.half, h: .5, color: "#E5484D", wfn: function (t) { return E * (0.85 + Math.min(t, 90) * 0.013); } });
      B.spinbar({ x: 0, f: AF, y: 0, len: A.half - 3, h: .5, phase: Math.PI / 2, from: 30, color: "#7C5CFA", wfn: function (t) { return -E * (0.7 + Math.max(0, t - 30) * 0.011); } });
      var said = {};
      B.tick(function (t) {
        if (t > 28.6 && !said.a) { said.a = 1; B.alert("Second bar!", "A purple bar joins. It turns the other way."); }
        [44, 60, 76].forEach(function (d, i) { if (t > d - 2.6 && !said["d" + i]) { said["d" + i] = 1; B.alert("The floor is dropping!", "Get off the shaking tiles."); } });
      });
    }
  };

  GR.maps.yard = {
    id: "yard", n: 0, world: 0, topic: "mixed", title: "Survival", name: "Crusher Yard", icon: "🏭", color: "#F2B632", gates: 0, arena: { x: 0, f: AF, y: 0, r: 9 },
    blurb: "Crushers hang over every tile. Watch for the red shadow and step away. A hit throws you toward the edge.",
    env: ENV.yard,
    build: function (B, o) {
      var E = o && o.easy ? 1.2 : 1, n = 5, s = 3.6, A = arenaFloor(B, n, s, ["#D9DDE2", "#B8C0C8"], [50, 68]);
      arenaStart(B, A.half); scenery(B, A.half, "#5B6670", "#F2B632");
      var cr = A.tiles.map(function (t) { return { t: t, c: B.crusher({ x: t.x, f: t.f, y: 0, w: s - .3, d: s - .3, h: 10, manual: true, bare: true, force: 5.5, warn: 1.1 * E, away: true, cx: 0, cf: AF }) }; });
      function live(t) { return cr.filter(function (k) { return !(k.t.at && t > k.t.at - 0.5); }); }
      var next = 3.5, said = {};
      B.tick(function (t) {
        if (t <= 0 || t < next) return;
        var L = live(t), ev = null;
        if (t > 26 && !said.x) { said.x = 1; ev = "cross"; } else if (t > 56 && !said.y) { said.y = 1; ev = "ring"; } else if (t > 80 && !said.z) { said.z = 1; ev = "cross"; }
        if (ev) {
          B.alert(ev === "cross" ? "Cross slam!" : "Ring slam!", ev === "cross" ? "The middle row and column. Get to a corner!" : "Every tile round the middle. Go to the centre!");
          var mid = Math.floor(n / 2);
          L.forEach(function (k) { var i = k.t.i, j = k.t.j, hit = ev === "cross" ? (i === mid || j === mid) : (Math.max(Math.abs(i - mid), Math.abs(j - mid)) === 1); if (hit) setTimeout(function () { k.c.fire(); }, 1000); });
          next = t + 4.5; return;
        }
        // ordinary waves: more crushers, closer together, but never every tile
        var cnt = Math.min(L.length - 3, Math.round((3 + t / 12) / E)), gap = Math.max(1.5, 3.2 - t / 40) * E;
        shuffle(L.filter(function (k) { return !k.c.busy(); })).slice(0, Math.max(1, cnt)).forEach(function (k) { k.c.fire(); });
        next = t + gap;
      });
    }
  };

  // ---------- elimination race courses: short, with checkpoints instead of question gates
  function kitW1(col) { var K = GR.kits.w1; return K ? { side: K.side(["gear", "tower", "light"], ["#9AA4AE", "#5B6670"]), arch: K.arch(col) } : {}; }
  GR.maps.e1 = {
    id: "e1", n: 0, world: 0, topic: "mixed", title: "Elimination race", name: "Rush Hour", icon: "🏁", color: "#3DDC84", gates: 0,
    blurb: "Hammers, jumps, sweepers, spinning logs and lasers. Only the fastest go through.",
    env: { gate: ["#13232F", "#3DDC84"], sky: "#9FE3C9", ground: "#3F6B5A", fx: "leaves", hemi: ["#FFFFFF", "#3F6B5A", 1.0], sun: ["#FFF4E0", 1.15], fogK: 1 },
    build: function (B, o) {
      var C = GR.course(B, o, kitW1("#3DDC84"), { deck: "#E6F2EA", deck2: "#B9D6C4", under: "#3F6B5A", trim: "#3DDC84", rail: "#2F8F5F", plat: "#3DDC84", plat2: "#FFB454", low: "#E5484D" });
      C.start();
      C.hammers(2); C.cp(C.f - 3);
      C.deck(4); C.gap(2.6); C.deck(5); C.gap(2.8); C.deck(5); C.gap(2.6); C.deck(8); C.cp(C.f - 3);
      C.sweepers([1.3, -1.5]); C.cp(C.f - 3);
      C.rollers(3); C.deck(6);
      C.lasers(3, { low: [0, 2] }); C.cp(C.f - 3);
      C.wrecks(1);
      C.finish();
    }
  };
  GR.maps.e2 = {
    id: "e2", n: 0, world: 0, topic: "mixed", title: "Elimination race", name: "Slam Lane", icon: "⚡", color: "#8B5CF6", gates: 0,
    blurb: "Crushers, a falling bridge, bounce pads and twin wrecking balls. Keep moving!",
    env: { gate: ["#13232F", "#8B5CF6"], sky: "#C9B8F5", ground: "#4B3F73", fx: "stars", hemi: ["#FFFFFF", "#4B3F73", 1.0], sun: ["#FFF4E0", 1.1], fogK: 1 },
    build: function (B, o) {
      var C = GR.course(B, o, kitW1("#8B5CF6"), { deck: "#EDE6FA", deck2: "#C9B8F5", under: "#4B3F73", trim: "#8B5CF6", rail: "#6B4FC2", plat: "#8B5CF6", plat2: "#FFB454", low: "#E5484D" });
      C.start();
      C.crushers(3); C.cp(C.f - 3);
      C.collapse(18); C.deck(6); C.cp(C.f - 3);
      C.bounces(2); C.deck(8); C.cp(C.f - 3);
      C.lasers(2, { low: [1] }); C.deck(4);
      C.wrecks(2, { pair: true });
      C.finish();
    }
  };
})();
