/* Gate Rush · sky courses (epz-patch:sky, stage 5) — flown with the glider, not run.
   The course floats high above the sea: rock spires, floating islands, walls with windows, fans that blow you up,
   green boost hoops and obstacles in the air. Five answer rings per course: fly through the ring with the right answer.
     s1 — Cloud Hop: spires to weave through, a wall with a window, sweepers in the air, sliding walls, hammers and hoops.
     s2 — Storm Peaks: a spire forest, a crosswind, a high wall, hammers, sliding walls, sweepers and a climb on the fans.
   Easy parkour: obstacles 15% slower and the glider a little slower. Loaded after maps-w1.js. */
(function () {
  var GR = (window.GR = window.GR || {}); GR.maps = GR.maps || {};

  function sky(B, o, P) {
    var E = o && o.easy ? 1.15 : 1, T = { SP: 1 / E, E: E };
    // scenery: floating islands far off to the sides (not solid), with trees
    T.scenery = function (len) {
      for (var f = 20, i = 0; f < len; f += 34, i++) {
        var s = i % 2 ? 1 : -1, x = s * (24 + (i * 37 % 17)), y = -2 + (i * 53 % 14), w = 5 + (i * 29 % 5);
        B.deco(x - w, x + w, f - w, f + w, y - 0.8, y, P.grass); B.deco(x - w + 1, x + w - 1, f - w + 1, f + w - 1, y - 3.5, y - 0.8, P.rock); B.deco(x - w + 2.4, x + w - 2.4, f - w + 2.4, f + w - 2.4, y - 6, y - 3.5, P.rock2);
        if (i % 3 !== 2) { B.deco(x - 0.25, x + 0.25, f - 0.25, f + 0.25, y, y + 1.6, "#6B4A2E"); B.deco(x - 1.2, x + 1.2, f - 1.2, f + 1.2, y + 1.6, y + 3.4, P.leaf); }
      }
    };
    T.rings = function (f, y) { B.ringgate(f, y); B.checkpoint(f + 6, 0, y - 1); };
    T.cp = function (f, y) { B.checkpoint(f, 0, y); };
    T.coins = function (x0, y0, f0, x1, y1, f1, n) { B.coinLine(x0, y0, f0, x1, y1, f1, n); };
    // a wall across the course with a window (x0..x1, y0..y1) to fly through; you can also go over the top
    T.wall = function (f, top, win, color) {
      var c = color || P.wall, d = 1.6;
      B.block(-16, win[0], f, f + d, -14, top, c); B.block(win[1], 16, f, f + d, -14, top, c);
      B.block(win[0], win[1], f, f + d, -14, win[2], c); B.block(win[0], win[1], f, f + d, win[3], top, c);
      B.deco(-16.2, 16.2, f - 0.1, f + d + 0.1, top, top + 0.3, "#FFFFFF");
      B.deco(win[0] - 0.2, win[1] + 0.2, f - 0.12, f - 0.02, win[2] - 0.25, win[2], "#F2B632"); B.deco(win[0] - 0.2, win[1] + 0.2, f - 0.12, f - 0.02, win[3], win[3] + 0.25, "#F2B632");
    };
    T.start = function (y) {
      B.island(-6, 6, -6, 14, y - 1, P.grass); B.start(0, y, 6); B.checkpoint(10, 0, y);
      B.deco(-6.6, -5.4, 12, 13, y - 1, y + 7, P.trim); B.deco(5.4, 6.6, 12, 13, y - 1, y + 7, P.trim); B.deco(-6.6, 6.6, 12, 13, y + 6.4, y + 7.6, "#F2B632");
    };
    T.finish = function (f, y) {
      [-1, 1].forEach(function (k) { B.deco(k * 7 - 0.6, k * 7 + 0.6, f - 0.6, f + 0.6, y - 9, y + 8, P.trim); });
      B.deco(-7.6, 7.6, f - 0.6, f + 0.6, y + 7, y + 8.6, "#F2B632");
      for (var k = -6; k < 6; k++) B.deco(k, k + 1, f - 0.7, f - 0.5, y + 5.6, y + 6.8, k % 2 ? "#FFFFFF" : "#13232F");
      B.island(-9, 9, f + 4, f + 40, y - 6, P.grass); B.flag(-6, y - 6, f + 10, "#F2B632"); B.flag(6, y - 6, f + 10, P.trim); B.finish(f, y);
    };
    return T;
  }

  GR.maps.s1 = {
    id: "s1", n: 0, world: 0, topic: "mixed", title: "Sky course", name: "Cloud Hop", icon: "🪂", color: "#5EB8FF", gates: 5, sky: true, skyTop: 22,
    blurb: "Weave through rock spires, fly through a window, duck sweepers in the air and ride the fans.",
    env: { gate: ["#2A2F36", "#5EB8FF"], sky: "#9ED4FF", ground: "#4FB3D9", fx: "leaves", hemi: ["#FFFFFF", "#7FA8C9", 1.1], sun: ["#FFF1D6", 1.3] },
    build: function (B, o) {
      var T = sky(B, o, { grass: "#7FB069", rock: "#8A6A4A", rock2: "#6E5238", leaf: "#3E9B4F", trim: "#5EB8FF", wall: "#B9C4CF" }), SP = T.SP;
      T.scenery(740);
      T.start(9);
      T.coins(0, 9, 22, 0, 8, 46, 5);
      B.hoop(0, 8, 64);
      B.spire(-3.5, 92, 14); B.spire(3.5, 110, 14); B.spire(-2.5, 128, 14); B.spire(4.5, 140, 12);
      T.coins(2, 8, 88, -2, 8, 132, 6);
      T.rings(170, 8);                                         // 1
      B.updraft({ x: 0, f: 205, y: 1, y1: 15, w: 4.5 }); T.coins(0, 9, 203, 0, 14, 210, 4);
      T.wall(236, 13, [-2.6, 2.6, 4.5, 9]);                    // a window, or over the top
      B.hoop(0, 15.5, 238);
      T.cp(250, 10);
      T.rings(285, 10);                                        // 2
      B.sweeper({ x: 0, y: 5.5, f: 322, len: 6.5, speed: 1.2 * SP, phase: 0 });
      B.sweeper({ x: 0, y: 10.5, f: 346, len: 6.5, speed: -1.1 * SP, phase: 1.4 });
      T.coins(-5, 9, 318, 5, 8, 350, 5);
      T.rings(395, 9);                                         // 3
      [430, 452, 474].forEach(function (f, i) { B.slider({ cx: 0, amp: 5, w: 6, h: 5, y: 5.5, f: f, speed: 1.4 * SP, phase: i * 2.1, color: "#7C5CFA" }); });
      T.coins(0, 11.5, 426, 0, 11.5, 478, 5);
      T.rings(520, 8);                                         // 4
      B.hammer({ x: 0, y: 3.5, f: 552, piv: 9, len: 6.5, amp: 1, speed: 1.6 * SP, phase: 0 });
      B.hammer({ x: 0, y: 3.5, f: 574, piv: 9, len: 6.5, amp: 1, speed: 1.6 * SP, phase: 3.14 });
      B.hoop(-4, 8, 600); B.hoop(4, 9, 616);
      T.rings(650, 9);                                         // 5
      T.coins(0, 9, 664, 0, 8, 690, 4);
      T.finish(700, 8);
    }
  };

  GR.maps.s2 = {
    id: "s2", n: 0, world: 0, topic: "mixed", title: "Sky course", name: "Storm Peaks", icon: "⛰️", color: "#7C5CFA", gates: 5, sky: true, skyTop: 26,
    blurb: "A forest of rock spires, a crosswind, a high wall, hammers, sliding walls and a climb on the fans.",
    env: { gate: ["#2A2F36", "#7C5CFA"], sky: "#B8B3D9", ground: "#5E6A8A", fx: "snow", hemi: ["#F4F1FF", "#6A6290", 1.15], sun: ["#FFF3E0", 1.25], fogK: 1.1 },
    build: function (B, o) {
      var T = sky(B, o, { grass: "#E8EEF5", rock: "#7A7484", rock2: "#5C566A", leaf: "#4F7F5E", trim: "#7C5CFA", wall: "#9C97AE" }), SP = T.SP;
      T.scenery(840);
      T.start(12);
      T.coins(0, 12, 22, 0, 11, 40, 4);
      [[-4, 52, 16], [3, 64, 17], [-1, 78, 15], [5, 90, 16], [-5, 100, 17], [1, 114, 15], [-3, 128, 16], [4, 138, 17]].forEach(function (s) { B.spire(s[0], s[1], s[2], 2.6, "#7A7484"); });
      T.coins(0, 11, 50, 0, 11, 140, 6);
      T.rings(165, 11);                                        // 1
      B.wind({ x0: -16, x1: 16, f0: 190, f1: 250, y0: 4, y1: 30, fx: 5.5, color: "#D9DDE2" });
      B.spire(-5, 205, 15, 3); B.spire(1, 222, 15, 3); B.spire(-3, 240, 15, 3);
      T.coins(-6, 11, 196, -6, 11, 246, 5);
      T.cp(256, 11);
      B.updraft({ x: 0, f: 274, y: 2, y1: 19, w: 5 }); T.coins(0, 12, 272, 0, 18, 278, 4);
      T.wall(300, 17, [-2.2, 2.2, 9, 13]);
      B.hoop(0, 19, 302);
      T.rings(332, 15);                                        // 2
      B.hammer({ x: 0, y: 6, f: 362, piv: 10, len: 7, amp: 1, speed: 1.8 * SP, phase: 0 });
      B.hammer({ x: 0, y: 6, f: 380, piv: 10, len: 7, amp: 1, speed: 1.8 * SP, phase: 3.14 });
      B.hammer({ x: 0, y: 6, f: 398, piv: 10, len: 7, amp: 1, speed: 1.8 * SP, phase: 1.57 });
      T.rings(432, 11);                                        // 3
      [[462, 6], [482, 10.5], [502, 6], [522, 10.5]].forEach(function (s, i) { B.slider({ cx: 0, amp: 5, w: 6.5, h: 4, y: s[1], f: s[0], speed: 1.5 * SP, phase: i * 1.7, color: "#E5484D" }); });
      B.hoop(0, 9, 540);
      T.rings(568, 9);                                         // 4
      B.sweeper({ x: 0, y: 6, f: 600, len: 7, speed: 1.3 * SP, phase: 0 });
      B.sweeper({ x: 0, y: 9.5, f: 620, len: 7, speed: -1.3 * SP, phase: 0.8 });
      B.sweeper({ x: 0, y: 6, f: 640, len: 7, speed: 1.4 * SP, phase: 2 });
      B.updraft({ x: 0, f: 676, y: 2, y1: 20, w: 5 }); B.hoop(0, 15, 690); B.hoop(0, 17, 706);
      T.coins(0, 13, 674, 0, 17, 712, 5);
      T.rings(740, 16);                                        // 5
      T.finish(792, 14);
    }
  };
})();
