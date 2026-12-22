/* Gate Rush · kart tracks (epz-patch:kart, stage 4) — driven in the go-kart, not run.
   The track is a wide grass strip with walls at the sides; the road is painted on it along a curve (driving on the grass is slow).
   Five answer lanes per track: the road splits into lanes A, B and C under the answers; the right lane gives a boost, a wrong one spins you out.
     k1 — Sunny Circuit: S-bends, a cone slalom, a jump pad over the river, sweepers, a chicane, an ice patch and sliding walls.
     k2 — Canyon Rally: a narrower road, two jumps, boulders, bumpers, a wrecking ball, crushers and a long boost straight.
   Easy parkour: obstacles 15% slower, the kart's top speed a little lower, jumps a little shorter. Loaded after maps-w1.js (decorations). */
(function () {
  var GR = (window.GR = window.GR || {}); GR.maps = GR.maps || {};
  var HW = 15;   // half the width of the grass strip; walls stand just outside it

  // a tiny builder for kart tracks: ground pieces, gaps, the road, and the pieces placed along it
  function track(B, o, P) {
    var E = o && o.easy ? 1.15 : 1, SP = 1 / E, K = GR.kits.w1;
    var side = K ? K.side(P.decor || ["tree", "tower", "light"], P.decorCol || ["#9AA4AE", "#5B6670"]) : null;
    var T = { SP: SP, E: E, gates: 0, gaps: [] };
    // ground from f0 to f1, leaving out the gaps
    T.ground = function (f0, f1) {
      var cuts = T.gaps.filter(function (g) { return g[1] > f0 && g[0] < f1; }).sort(function (a, b) { return a[0] - b[0]; }), from = f0;
      cuts.concat([[f1, f1]]).forEach(function (g) {
        for (var a = from; a < Math.min(g[0], f1); a += 24) {
          var b = Math.min(a + 24, g[0], f1);
          B.slab(-HW, HW, a, b, 0, 3, (Math.floor(a / 24) % 2) ? P.grass : P.grass2);
          B.block(-HW - 0.7, -HW, a, b, 0, 1.3, P.wall); B.block(HW, HW + 0.7, a, b, 0, 1.3, P.wall);
          B.deco(-HW - 0.75, -HW + 0.05, a, b, 1.3, 1.5, P.trim); B.deco(HW - 0.05, HW + 0.75, a, b, 1.3, 1.5, P.trim);
          if (side) side(B, a, b, 0, HW + 0.7, { deck2: P.wall, trim: P.trim });
        }
        from = Math.max(from, g[1]);
      });
    };
    T.gap = function (f0, f1) { T.gaps.push([f0, f1]); for (var x = -HW; x < HW; x += 6) B.deco(x, x + 3, f0 + 0.5, f1 - 0.5, -12.5, -12.3, "#8FD3F4"); };
    T.lanes = function (f) { B.lanegate(f, 0); B.checkpoint(f + 6, 0, 0); T.gates++; };
    T.boost = function (x, f) { B.boostpad(x, f, 0); };
    T.cones = function (f0, f1, xs) { for (var f = f0, i = 0; f < f1; f += 7, i++) B.cone(xs[i % xs.length], f, 0); };
    T.coins = function (x0, f0, x1, f1, n) { B.coinLine(x0, 1.1, f0, x1, 1.1, f1, n); };
    T.air = function (f0, f1, n) { B.coinLine(0, 3.6, f0, 0, 3.6, f1, n); };   /* coins along the jump arc */
    T.pad = function (f, x) { var s = B.pad({ x: x || 0, y: 0.08, f: f, w: 7, d: 2.6 }); s.walk = true; };
    T.start = function () {
      B.start(0, 0, 6); B.checkpoint(10, 0, 0);
      for (var r = 0; r < 2; r++) for (var c = -4; c <= 4; c++) B.deco(c - 0.5, c + 0.5, 12 + r, 13 + r, 0, 0.06, (c + r) % 2 ? "#13232F" : "#FFFFFF");
      [-1, 1].forEach(function (k) { B.deco(k * 6.2 - 0.4, k * 6.2 + 0.4, 12, 13, 0, 7, P.trim); }); B.deco(-6.6, 6.6, 12, 13, 6.4, 7.4, "#F2B632");
    };
    T.finish = function (f) {
      for (var c = -5; c < 5; c++) for (var r = 0; r < 2; r++) B.deco(c, c + 1, f + r, f + r + 1, 0, 0.07, (c + r) % 2 ? "#13232F" : "#FFFFFF");
      B.deco(-6.4, -5.4, f - 0.5, f + 0.5, 0, 9, P.trim); B.deco(5.4, 6.4, f - 0.5, f + 0.5, 0, 9, P.trim); B.deco(-6.4, 6.4, f - 0.5, f + 0.5, 8, 9.6, "#F2B632");
      for (var k = -6; k < 6; k++) B.deco(k, k + 1, f - 0.6, f - 0.4, 6.6, 7.8, (k % 2) ? "#FFFFFF" : "#13232F");
      B.flag(-9, 0, f, "#F2B632"); B.flag(9, 0, f, P.trim); B.finish(f, 0);
    };
    return T;
  }

  GR.maps.k1 = {
    id: "k1", n: 0, world: 0, topic: "mixed", title: "Kart track", name: "Sunny Circuit", icon: "🏎️", color: "#F2B632", gates: 5, kart: true,
    blurb: "S-bends, a cone slalom, a jump over the river, sweepers, a chicane, ice and sliding walls.",
    env: { gate: ["#2A2F36", "#F2B632"], sky: "#BFE3FF", ground: "#3FB6C9", fx: "leaves", hemi: ["#FFF6E0", "#6E8F4E", 1], sun: ["#FFE9C2", 1.3] },
    build: function (B, o) {
      var T = track(B, o, { grass: "#7FB069", grass2: "#74A35F", wall: "#C79B5A", trim: "#F2B632", decor: ["tree", "tower", "light"], decorCol: ["#9AA4AE", "#5B6670"] }), SP = T.SP;
      T.gap(328, 334);
      T.ground(-8, 776);
      B.kroad({ w: 10, pts: [[-8, 0], [40, 0], [70, 6], [100, -6], [128, 0], [178, 0], [205, 7], [238, 7], [262, 0], [450, 0], [470, -6.5], [495, 6.5], [520, 0], [776, 0]] });
      T.start();
      T.coins(0, 22, 0, 36, 4);
      T.coins(6, 64, 6, 76, 3); T.coins(-6, 94, -6, 106, 3);
      T.lanes(152);                                         // 1
      T.boost(0, 170);
      T.cones(196, 240, [4, 10, 4, 10, 4, 10, 4]);         // slalom on the bend
      T.coins(7, 200, 7, 236, 5);
      T.lanes(298);                                         // 2
      T.pad(322); T.air(327, 333, 3);              // jump over the river
      [365, 385].forEach(function (f, i) { B.sweeper({ x: 0, y: 0, f: f, len: 5.4, speed: (i ? -1.3 : 1.2) * SP, phase: i * 1.6 }); });
      T.coins(-8, 360, -8, 392, 4);
      T.lanes(428);                                         // 3
      T.boost(-5, 470); T.boost(5, 495);
      B.ice(-5, 5, 530, 552, 0, 1); T.coins(0, 532, 0, 550, 3);
      T.lanes(580);                                         // 4
      [610, 628, 646].forEach(function (f, i) { B.slider({ cx: 0, amp: 4.2, w: 4, h: 1.2, y: 0, f: f, speed: 1.6 * SP, phase: i * 2.1, color: "#7C5CFA" }); });
      T.coins(0, 604, 0, 652, 5);
      T.lanes(692);                                         // 5
      T.boost(0, 712);
      T.finish(735);
    }
  };

  GR.maps.k2 = {
    id: "k2", n: 0, world: 0, topic: "mixed", title: "Kart track", name: "Canyon Rally", icon: "🏜️", color: "#E76F51", gates: 5, kart: true,
    blurb: "A narrower canyon road, two jumps, boulders, bumpers, a wrecking ball, crushers and a long boost straight.",
    env: { gate: ["#5A3A22", "#E76F51"], sky: "#FFD9B0", ground: "#C9874B", fx: "sand", hemi: ["#FFF1DC", "#A0623A", 1], sun: ["#FFE0B8", 1.3] },
    build: function (B, o) {
      var T = track(B, o, { grass: "#D9A866", grass2: "#CF9C5C", wall: "#A0623A", trim: "#E76F51", decor: ["cactus", "rock", "dune"], decorCol: ["#E0B072", "#A0623A"] }), SP = T.SP;
      T.gap(210, 216); T.gap(509, 515);
      T.ground(-8, 876);
      B.kroad({ w: 9, color: "#6B5A4A", edge: "#E76F51", pts: [[-8, 0], [30, 0], [55, -7], [85, 7], [110, -5], [130, 0], [190, 0], [240, 0], [262, 8], [292, 8], [318, 0], [392, 0], [420, -7], [446, -7], [470, 0], [600, 0], [625, 7], [650, -7], [676, 0], [876, 0]] });
      T.start();
      T.coins(0, 22, 0, 34, 3); T.coins(-6, 50, -6, 60, 3); T.coins(6, 80, 6, 90, 3);
      T.lanes(155);                                         // 1
      T.pad(204); T.air(209, 215, 3);              // jump 1
      [[-3, 0], [0, .45], [3, .8]].forEach(function (l) { B.ball({ x: l[0] + 0, y: 0, f0: 236, f1: 262, r: 1.1, speed: 7 * SP, phase: l[1] }); });
      T.cones(266, 292, [11, 5, 11, 5]);
      T.lanes(348);                                         // 2
      for (var f = 370; f < 392; f += 7) [-3, 0, 3].forEach(function (x, j) { if ((j + f) % 2) B.bumper({ x: x, y: 0, f: f, r: 0.85, color: "#E76F51" }); });
      T.boost(-7, 432); T.coins(-7, 424, -7, 446, 4);
      T.lanes(494);                                         // 3
      T.pad(503); T.air(508, 514, 3);              // jump 2
      B.wreck({ x: 0, y: 0, f: 548, piv: 8.5, len: 7, r: 1.4, amp: 1.05, speed: 1.5 * SP, phase: 0, color: "#5B6670" });
      [568, 578].forEach(function (f, i) { B.crusher({ x: i ? 2.4 : -2.4, f: f, y: 0, w: 4.4, d: 4, h: 4.2, period: 2.6 * T.E, phase: i * 1.3 }); });
      T.lanes(596);                                         // 4
      T.boost(7, 625); T.boost(-7, 650);
      T.coins(0, 690, 0, 760, 8);
      [700, 720, 740, 760].forEach(function (f) { T.boost(0, f); });   // the long boost straight
      T.lanes(800);                                         // 5
      T.finish(835);
    }
  };
})();
