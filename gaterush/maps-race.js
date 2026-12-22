/* Gate Rush · World 3 · Challenge Park (epz-patch:racemaps, stage 6) — four new race maps, practice only.
   Questions are grammar and vocabulary at the student's level (no single topic). Each map has six question gates.
     r01 — Factory (Easy): conveyor belts that turn round, a crossing cart, punchers, crushers, sliding walls.
     r02 — Rotating Stadium (Medium): spinning discs, a big wheel, a spin bar, sweepers, flipping tiles and a timed shortcut.
     r03 — Water Course (Hard): log runs, rollers, bounce pads, boats crossing, a collapsing pier, wind, wet (icy) decks.
     r04 — Vertical Tower (Special): climb the tower: lifts, stairs, fans, jump pads, then every special event at the top.
   Special events (one second of warning: blinking lamps and a beep): reversing belts, crossing carts, timed shortcuts
   and collapsing bridges. Loaded after course.js and maps-w1.js (decorations). */
(function () {
  var GR = (window.GR = window.GR || {}); GR.maps = GR.maps || {};
  function kit(list, isle, archCol) { var K = GR.kits.w1; return K ? { side: K.side(list, isle), arch: K.arch(archCol) } : {}; }

  // pieces shared by the four maps, built on the course cursor
  function events(B, o, C) {
    var E = o && o.easy ? 1.15 : 1, SP = 1 / E, P = C.P, X = {};
    // a conveyor that turns round every period seconds (v: its speed; vf < 0 pushes you back)
    X.revbelt = function (len, d) {
      d = d || {}; var f0 = C.f;
      B.revbelt({ x0: -5, x1: 5, f0: f0, f1: f0 + len, top: C.y, th: 3, vf: (d.vf === undefined ? -3.2 : d.vf) * SP, vx: (d.vx || 0) * SP, color: P.belt, stripe: P.stripe, period: (d.period || 6) * E, phase: d.phase || 0 });
      B.block(-5.6, -5, f0, f0 + len, C.y, C.y + 1.15, P.rail); B.block(5, 5.6, f0, f0 + len, C.y, C.y + 1.15, P.rail);
      (d.lows || []).forEach(function (k, i) { B.slider({ cx: 0, amp: 2.4, w: 5.5, h: .9, y: C.y, f: f0 + len * k, speed: 2 * SP, phase: i * 2, color: P.low }); });
      C.coins(f0 + 3, f0 + len - 3, Math.round(len / 5), 0); C.f = f0 + len;
    };
    // a deck with a cart crossing it (or a boat, on the water map)
    X.crossing = function (n, d) {
      d = d || {}; var f0 = C.deck(10 + n * 12);
      for (var i = 0; i < n; i++) B.cart({ f: f0 + 9 + i * 12, y: C.y, period: (d.period || 6.5) * E, cross: (d.cross || 2.8) * E, phase: i * (d.stagger === undefined ? 2.4 : d.stagger) + (d.phase || 0), w: d.w || 4, h: d.h, color: d.color });
      C.coins(f0 + 3, f0 + 10 + n * 12 - 3, n + 2, -3);
    };
    // two ways: the left lane is slow (platforms to jump across), the right lane is a straight bridge that is only out some of the time
    X.shortcut = function (len, d) {
      d = d || {}; var f0 = C.f, y = C.y, f1 = f0 + len, gp = (o && o.easy ? 2.2 : 2.7);
      C.deck(4, { decor: false }); f0 = C.f; f1 = f0 + len;
      for (var f = f0, i = 0; f < f1; i++) { var l = i % 2 ? 3.2 : 4.2; l = Math.min(l, f1 - f); B.block(-5, 1.6, f, f + l, y - 3, y, i % 2 ? P.plat : P.plat2); f += l + (f + l < f1 ? gp : 0); }
      if (d.hammer) B.hammer({ x: -1.7, y: y, f: f0 + len / 2, piv: 6.8, len: 5.4, amp: 0.55, speed: 1.8 * SP, phase: 0 });
      B.block(1.6, 2.4, f0, f1, y - 3, y + 1.15, P.rail);                 // the divider
      B.shortcut({ x0: 2.4, x1: 5, f0: f0, f1: f1, y: y, period: (d.period || 11) * E, open: (d.open || 5) * E, phase: d.phase || 0, color: "#3DDC84", slideX: 3 });
      B.block(5, 5.6, f0, f1, y - 3, y + 1.15, P.rail);
      C.coins(f0 + 2, f1 - 2, Math.round(len / 4), 3.7);
      C.f = f1; C.deck(6); C.cp(C.f - 3);
    };
    return X;
  }

  GR.maps.r01 = {
    id: "r01", n: 1, world: 3, topic: "mixed", title: "Easy", name: "Factory", icon: "🏭", color: "#E8590C", gates: 6,
    blurb: "Conveyor belts that turn round, a crossing cart, punchers, crushers and sliding walls.",
    env: { gate: ["#5B6670", "#E8590C"], sky: "#D7DEE5", ground: "#5B6670", fx: "sparks", hemi: ["#FFF6EC", "#5B6670", 1.05], sun: ["#FFE9C9", 1.2] },
    build: function (B, o) {
      var C = GR.course(B, o, kit(["gear", "tower", "light", "signal"], ["#9AA4AE", "#5B6670"], "#E8590C"), { deck: "#C9CED4", deck2: "#9AA4AE", under: "#5B6670", trim: "#E8590C", rail: "#7A838C", plat: "#E8590C", plat2: "#F2B632", belt: "#2A2F36", stripe: "#F2B632", low: "#E5484D", wall: "#7C5CFA" });
      var X = events(B, o, C);
      C.start();
      X.revbelt(26, { period: 6 }); C.deck(4); C.cp(C.f - 3);   // the first belt: forward and back
      C.gate();
      X.crossing(1); C.cp(C.f - 3);
      C.punchers(2);
      C.gate();
      C.crushers(2); C.cp(C.f - 3);
      C.belt(22, { vx: 2 }); C.deck(4);
      C.gate();
      X.crossing(2, { period: 7.5, stagger: 0.5 }); C.cp(C.f - 3);   /* both carts come almost together: one long clear gap */
      C.walls({ n: 2, low: [1] });
      C.gate();
      X.revbelt(30, { period: 5, lows: [0.5] }); C.deck(4); C.cp(C.f - 3);
      C.gate();
      C.crushers(2, { period: 2.8 }); C.deck(4);
      X.crossing(1, { period: 5.5, phase: 1 });
      C.gate();
      C.finish();
    }
  };

  GR.maps.r02 = {
    id: "r02", n: 2, world: 3, topic: "mixed", title: "Medium", name: "Rotating Stadium", icon: "🏟️", color: "#2F6FDE", gates: 6,
    blurb: "Spinning discs, a big wheel, a spin bar, sweepers, flipping tiles and a timed shortcut.",
    env: { gate: ["#13232F", "#2F6FDE"], sky: "#BFD7FF", ground: "#2E7D4F", fx: "confetti", hemi: ["#FFFFFF", "#2E7D4F", 1.05], sun: ["#FFF4E0", 1.2] },
    build: function (B, o) {
      var SP = o && o.easy ? 1 / 1.15 : 1;
      var C = GR.course(B, o, kit(["trophy", "light", "camera", "screen"], ["#9AA4AE", "#5B6670"], "#2F6FDE"), { deck: "#E6ECF5", deck2: "#B9C7DE", under: "#2E3B55", trim: "#2F6FDE", rail: "#2F6FDE", plat: "#2F6FDE", plat2: "#F2B632", low: "#E5484D", tile: ["#9BC2FF", "#7FA8F0"] });
      var X = events(B, o, C);
      C.start();
      C.spins(3);
      C.gate();
      C.wheel();
      C.gate();
      var f0 = C.deck(26); B.spinbar({ x: 0, f: f0 + 13, y: C.y, len: 4.8, h: 0.5, wfn: function () { return 1.25 * SP; }, color: "#E5484D", force: 9 }); C.coins(f0 + 4, f0 + 22, 4, 4); C.cp(C.f - 3);
      C.gate();
      X.shortcut(30, { period: 11, open: 5, hammer: true });
      C.sweepers([1.3, -1.4]); C.cp(C.f - 3);
      C.gate();
      C.flips(4); C.deck(4); C.cp(C.f - 3);
      C.spins(2, { w: 1.4 });
      C.gate();
      var f1 = C.deck(30); B.spinbar({ x: 0, f: f1 + 9, y: C.y, len: 4.8, h: 0.5, wfn: function () { return -1.4 * SP; }, color: "#7C5CFA", force: 9 }); B.spinbar({ x: 0, f: f1 + 21, y: C.y, len: 4.8, h: 0.5, wfn: function () { return 1.5 * SP; }, phase: 1.6, color: "#E5484D", force: 9 });
      C.coins(f1 + 4, f1 + 26, 5, -4);
      C.gate();
      C.finish();
    }
  };

  GR.maps.r03 = {
    id: "r03", n: 3, world: 3, topic: "mixed", title: "Hard", name: "Water Course", icon: "🌊", color: "#0FA3B1", gates: 6,
    blurb: "Log runs, rollers, bounce pads, boats crossing, a collapsing pier, wind and wet decks.",
    env: { gate: ["#0B5563", "#0FA3B1"], sky: "#BDEBF2", ground: "#1F8FA8", fx: "bubbles", hemi: ["#F0FFFF", "#1F8FA8", 1.05], sun: ["#FFF6DE", 1.25] },
    build: function (B, o) {
      var C = GR.course(B, o, kit(["rock", "tree", "dish", "windsock"], ["#E9DFC9", "#C9B48A"], "#0FA3B1"), { deck: "#E9DFC9", deck2: "#C9B48A", under: "#8A6A4A", trim: "#0FA3B1", rail: "#B08A5A", plat: "#0FA3B1", plat2: "#FFB454", belt: "#1F6F8A", stripe: "#BDEBF2", low: "#E5484D" });
      var X = events(B, o, C);
      C.start();
      C.logrun(18); C.deck(6); C.cp(C.f - 3);
      C.gate();
      C.rollers(3); C.deck(4); C.cp(C.f - 3);
      X.crossing(2, { period: 6, cross: 2.6, color: "#F2F2F2", w: 4.6, h: 1.6 });   // boats
      C.gate();
      C.collapse(20); C.deck(6); C.cp(C.f - 3);
      C.bounces(2); C.deck(6); C.cp(C.f - 3);
      C.gate();
      C.ice(24); C.wind(24, { fx: 3 }); C.cp(C.f - 3);
      C.gate();
      X.revbelt(28, { period: 5, vf: -3.6 }); C.deck(4); C.cp(C.f - 3);   // a water slide that turns
      C.logrun(16, { left: true }); C.deck(4);
      C.gate();
      X.crossing(2, { period: 5.5, cross: 2.4, color: "#F2F2F2", w: 4.6, h: 1.6, phase: 1.3 });
      C.balls(30); C.cp(C.f - 3);
      C.gate();
      C.finish();
    }
  };

  GR.maps.r04 = {
    id: "r04", n: 4, world: 3, topic: "mixed", title: "Special", name: "Vertical Tower", icon: "🗼", color: "#8B5CF6", gates: 6,
    blurb: "Climb the tower on lifts, stairs, fans and jump pads, then face every special event at the top.",
    env: { gate: ["#2A2147", "#8B5CF6"], sky: "#2B2147", ground: "#1E1A2E", fx: "stars", clouds: false, hemi: ["#F4EEFF", "#3B2A6B", 1.25], sun: ["#FFF3D6", 1.35], fogK: 1.1 },
    build: function (B, o) {
      var C = GR.course(B, o, kit(["tower", "signal", "light", "bolt"], ["#4A4068", "#2A2147"], "#8B5CF6"), { deck: "#D9D2F0", deck2: "#A99BD6", under: "#4A4068", trim: "#8B5CF6", rail: "#6B4FC2", plat: "#8B5CF6", plat2: "#F2B632", belt: "#2A2147", stripe: "#F2B632", low: "#E5484D" });
      var X = events(B, o, C);
      C.start();
      C.stairs(5, 1.0);                       // jump up the steps
      C.lift(6); C.deck(6); C.cp(C.f - 3);
      C.gate();
      C.updraft(7); C.deck(4); C.cp(C.f - 3);
      C.movers(3);
      C.gate();
      C.pad({ up: 2 }); C.deck(6); C.pad({ up: 2 }); C.deck(8); C.cp(C.f - 3);
      C.stairs(4, 1.0);
      X.revbelt(24, { period: 5 }); C.deck(4); C.cp(C.f - 3);
      C.gate();
      C.lift(6); C.deck(6); C.cp(C.f - 3);
      X.shortcut(28, { period: 10, open: 5 });
      C.gate();
      X.crossing(2, { period: 6 }); C.cp(C.f - 3);
      C.collapse(18); C.deck(6); C.cp(C.f - 3);
      C.gate();
      C.updraft(6); C.deck(4); C.cp(C.f - 3);
      C.lasers(2, { low: [0] }); C.deck(4);
      C.gate();
      C.finish();
    }
  };
})();
