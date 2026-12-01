/* Gate Rush · World 2 (Grammar Kingdom): the kit and its ten maps in one file, loaded only when a World 2 map is played (epz-patch:maps). */
/* Gate Rush — World 2 (Grammar Kingdom) kit: castle decorations every Grammar map draws from (epz-patch:maps).
   Plain boxes merged into one batch, like World 1. Props stand on small stone islands beside the course; each map picks its own. */
(function () {
  var GR = (window.GR = window.GR || {}); GR.kits = GR.kits || {};
  function hash(n) { var x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); }
  var D = function (B, x0, x1, f0, f1, y0, y1, c) { B.deco(x0, x1, f0, f1, y0, y1, c); };
  var STONE = "#B8B2A6", STONE2 = "#9C958A", ROOF = ["#3E5BA9", "#B3262A", "#2A9D8F", "#7C5CFA"];
  var P = {
    // a round-ish castle tower with battlements and a pointed roof
    tower: function (B, x, f, y) {
      var h = 9 + hash(f) * 4, c = ROOF[Math.floor(hash(f + 1) * 4)];
      D(B, x - 2, x + 2, f - 2, f + 2, y, y + h, STONE); D(B, x - 2.3, x + 2.3, f - 2.3, f + 2.3, y + h, y + h + .7, STONE2);
      [[-1.8, -1.8], [1.8, -1.8], [-1.8, 1.8], [1.8, 1.8]].forEach(function (k) { D(B, x + k[0] - .5, x + k[0] + .5, f + k[1] - .5, f + k[1] + .5, y + h + .7, y + h + 1.6, STONE2); });
      for (var i = 0; i < 4; i++) { var w = 1.9 - i * .45; D(B, x - w, x + w, f - w, f + w, y + h + .7 + i * .9, y + h + 1.6 + i * .9, c); }
      D(B, x - .5, x + .5, f + 1.95, f + 2.1, y + h * .55, y + h * .55 + 1.4, "#2A2F36");
    },
    // a tall pole with a long hanging banner
    banner: function (B, x, f, y) {
      var c = ROOF[Math.floor(hash(f) * 4)];
      D(B, x - .15, x + .15, f - .15, f + .15, y, y + 9, "#5A3A22"); D(B, x - .2, x + .2, f - 1.4, f + 1.4, y + 8.6, y + 9, "#C9A227");
      D(B, x - .1, x + .1, f - 1.2, f + 1.2, y + 4, y + 8.6, c); D(B, x - .12, x + .12, f - .5, f + .5, y + 6, y + 7.4, "#F2B632");
    },
    // a stretch of castle wall with crenellations
    wall: function (B, x, f, y) {
      D(B, x - 1.2, x + 1.2, f - 4, f + 4, y, y + 5, STONE);
      for (var k = -4; k < 4; k += 2) D(B, x - 1.2, x + 1.2, f + k, f + k + 1, y + 5, y + 6, STONE2);
    },
    // a market stall with a striped awning
    stall: function (B, x, f, y) {
      var c = ["#E5484D", "#27C3C3", "#F2B632", "#8B5CF6"][Math.floor(hash(f) * 4)];
      D(B, x - 2, x + 2, f - 1.6, f + 1.6, y, y + 1.6, "#8A5A2B");
      [[-1.9, -1.5], [1.9, -1.5], [-1.9, 1.5], [1.9, 1.5]].forEach(function (k) { D(B, x + k[0] - .12, x + k[0] + .12, f + k[1] - .12, f + k[1] + .12, y + 1.6, y + 3.6, "#5A3A22"); });
      for (var i = 0; i < 4; i++) D(B, x - 2.3 + i * 1.15, x - 1.15 + i * 1.15, f - 2, f + 2, y + 3.6, y + 4.1, i % 2 ? "#FFFFFF" : c);
      [-1.2, 0, 1.2].forEach(function (k, j) { D(B, x + k - .4, x + k + .4, f - .4, f + .4, y + 1.6, y + 2.3, ["#E5484D", "#F2B632", "#6BBE5A"][j]); });
    },
    // a tall framed mirror that catches the sky
    mirror: function (B, x, f, y) {
      D(B, x - .3, x + .3, f - 1.9, f + 1.9, y, y + 7, "#C9A227"); D(B, x - .35, x + .35, f - 1.5, f + 1.5, y + .4, y + 6.6, "#CFE9F7");
      D(B, x - .4, x + .4, f - .9, f - .5, y + 1, y + 6, "#FFFFFF"); D(B, x - 1, x + 1, f - 1, f + 1, y - .2, y + .2, "#8A5A2B");
    },
    // a painter's easel with a bright canvas
    easel: function (B, x, f, y) {
      D(B, x - .15, x + .15, f - 1.2, f - .9, y, y + 5, "#8A5A2B"); D(B, x - .15, x + .15, f + .9, f + 1.2, y, y + 5, "#8A5A2B");
      D(B, x - .3, x + .3, f - 1.6, f + 1.6, y + 2, y + 5.2, "#FFFFFF");
      [["#E5484D", 2.4], ["#27C3C3", 3.3], ["#F2B632", 4.2]].forEach(function (k, j) { D(B, x - .35, x + .35, f - 1.2 + j * .5, f - .2 + j * .5, y + k[1] - .4, y + k[1] + .4, k[0]); });
    },
    // a giant paint pot with a splash
    paint: function (B, x, f, y) {
      var c = ["#E5484D", "#27C3C3", "#F2B632", "#8B5CF6"][Math.floor(hash(f) * 4)];
      D(B, x - 1.5, x + 1.5, f - 1.5, f + 1.5, y, y + 2.6, "#D9DDE2"); D(B, x - 1.4, x + 1.4, f - 1.4, f + 1.4, y + 2.6, y + 2.8, c);
      D(B, x - 1.55, x - 1.45, f - .6, f + .6, y + .6, y + 2.6, c);
    },
    // a straw training dummy on a post
    dummy: function (B, x, f, y) {
      D(B, x - .2, x + .2, f - .2, f + .2, y, y + 3, "#5A3A22"); D(B, x - .8, x + .8, f - .6, f + .6, y + 3, y + 5.2, "#E3C08A");
      D(B, x - .2, x + .2, f - 1.8, f + 1.8, y + 4.2, y + 4.6, "#C9A227"); D(B, x - .55, x + .55, f - .55, f + .55, y + 5.2, y + 6.2, "#E3C08A");
      D(B, x - .6, x + .6, f - .65, f + .65, y + 3.8, y + 4, "#B3262A");
    },
    // a weapon rack with shields
    shield: function (B, x, f, y) {
      D(B, x - .2, x + .2, f - 2, f + 2, y, y + 3.2, "#5A3A22");
      [-1.2, 1.2].forEach(function (k, j) { D(B, x - .3, x + .3, f + k - .8, f + k + .8, y + 1, y + 3, j ? "#3E5BA9" : "#B3262A"); D(B, x - .35, x + .35, f + k - .2, f + k + .2, y + 1.3, y + 2.7, "#F2B632"); });
    },
    // a factory press: a frame with a heavy block and a chimney
    press: function (B, x, f, y) {
      D(B, x - 2, x + 2, f - 2, f + 2, y, y + 1, "#3B4252"); D(B, x - 2, x - 1.4, f - 2, f + 2, y + 1, y + 7, "#2A2F36"); D(B, x + 1.4, x + 2, f - 2, f + 2, y + 1, y + 7, "#2A2F36");
      D(B, x - 2, x + 2, f - 2, f + 2, y + 7, y + 7.8, "#2A2F36"); D(B, x - 1.3, x + 1.3, f - 1.6, f + 1.6, y + 3.4 + hash(f) * 2, y + 5.4 + hash(f) * 2, "#E8590C");
      D(B, x - .5, x + .5, f + 2.2, f + 3.2, y, y + 11, "#8A5A2B"); D(B, x - .6, x + .6, f + 2.1, f + 3.3, y + 11, y + 11.5, "#2A2F36");
    },
    // a crate stack
    crates: function (B, x, f, y) {
      D(B, x - 1.6, x + 1.6, f - 1.6, f + 1.6, y, y + 2.4, "#B07A45"); D(B, x - 1, x + 1.2, f - 1.2, f + 1, y + 2.4, y + 4.4, "#C98F5A");
      D(B, x - 1.65, x + 1.65, f - .15, f + .15, y + .2, y + 2.2, "#8A5A2B");
    },
    // a tall red canyon rock
    canyon: function (B, x, f, y) {
      var h = 6 + hash(f) * 6; D(B, x - 2.4, x + 2.4, f - 2.2, f + 2.2, y, y + h * .5, "#C0643A"); D(B, x - 1.7, x + 1.8, f - 1.6, f + 1.5, y + h * .5, y + h, "#D9804F");
      D(B, x - 2.5, x + 2.5, f - 2.3, f + 2.3, y + h * .3, y + h * .3 + .3, "#A4512D");
    },
    // a festival tent with a pennant on top
    festent: function (B, x, f, y) {
      var c = ["#E5484D", "#3E5BA9", "#2A9D8F", "#8B5CF6"][Math.floor(hash(f) * 4)];
      for (var k = 0; k < 5; k++) D(B, x - 2.6 + k * .55, x + 2.6 - k * .55, f - 2.6 + k * .55, f + 2.6 - k * .55, y + k * .9, y + k * .9 + .9, k % 2 ? "#FFFFFF" : c);
      D(B, x - .08, x + .08, f - .08, f + .08, y + 4.5, y + 6.5, "#5A3A22"); D(B, x - .06, x + .06, f, f + 1.2, y + 5.8, y + 6.5, "#F2B632");
    },
    // a stone podium with a golden ball on top (for the games festival)
    podium: function (B, x, f, y) {
      [[-1.8, 1.4, "#C9A227"], [0, 2.2, "#F2B632"], [1.8, 1, "#B07A45"]].forEach(function (k) { D(B, x - .9, x + .9, f + k[0] - .9, f + k[0] + .9, y, y + k[1], k[2]); });
      D(B, x - .5, x + .5, f - .5, f + .5, y + 2.2, y + 3.2, "#FFD83D");
    },
    tree: function (B, x, f, y) { D(B, x - .3, x + .3, f - .3, f + .3, y, y + 2.6, "#7A4B2A"); D(B, x - 1.6, x + 1.6, f - 1.6, f + 1.6, y + 2.4, y + 4, "#3E9B4F"); D(B, x - 1.1, x + 1.1, f - 1.1, f + 1.1, y + 4, y + 5.2, "#4CAF50"); },
    // a castle-style lamp post
    torch: function (B, x, f, y) { D(B, x - .2, x + .2, f - .2, f + .2, y, y + 5, "#2A2F36"); D(B, x - .5, x + .5, f - .5, f + .5, y + 5, y + 5.4, "#2A2F36"); D(B, x - .3, x + .3, f - .3, f + .3, y + 5.4, y + 6.2, "#FFB454"); }
  };
  GR.kits.w2 = {
    props: P,
    // decorations on stone islands beside the course: one every 15 units, alternating sides, picked from the map's list
    side: function (list, isle) {
      isle = isle || ["#8FBF6A", STONE2];
      return function (B, f0, f1, y, w) {
        for (var f = Math.ceil(f0 / 15) * 15 + 4; f < f1 - 2; f += 15) {
          [-1, 1].forEach(function (s, i) {
            var r = hash(f * 3 + i), x = s * (w + 6 + r * 4), name = list[Math.floor(r * list.length * .999)], top = y - 1 - Math.floor(hash(f + i) * 3);
            if (hash(f * 7 + i) < .2) return;
            D(B, x - 3.4, x + 3.4, f - 3.4, f + 3.4, top - 10, top - .6, isle[1]); D(B, x - 3.4, x + 3.4, f - 3.4, f + 3.4, top - .6, top, isle[0]);
            P[name] && P[name](B, x, f, top);
          });
        }
      };
    },
    // the start arch: a castle gatehouse with battlements and a golden crown on top
    arch: function (col) {
      return function (B, f, y, pal) {
        var c = col || pal.trim;
        D(B, -6.4, -4.4, f, f + 2.4, y, y + 10, STONE); D(B, 4.4, 6.4, f, f + 2.4, y, y + 10, STONE);
        D(B, -6.4, 6.4, f, f + 2.4, y + 8, y + 10, STONE2); D(B, -5, 5, f + 2.3, f + 2.5, y + 8.2, y + 9.6, c);
        for (var k = -6.4; k < 6.4; k += 1.6) D(B, k, k + .8, f, f + 2.4, y + 10, y + 10.8, STONE2);
        D(B, -1.6, 1.6, f + .6, f + 1.8, y + 10.8, y + 11.6, "#F2B632");
        [-1.4, 0, 1.4].forEach(function (k) { D(B, k - .3, k + .3, f + .7, f + 1.7, y + 11.6, y + (k ? 12.4 : 12.9), "#F2B632"); });
        D(B, -.2, .2, f + .5, f + 1.9, y + 11.9, y + 12.3, "#E5484D");
      };
    }
  };
})();

/* Gate Rush · World 2 (Grammar Kingdom) · Map 11: Subject–Verb Agreement — Twin Bridges Keep (epz-patch:maps) */
(function () {
  var GR = (window.GR = window.GR || {}); GR.maps = GR.maps || {};
  GR.maps.t11 = {
    id: "t11", n: 11, world: 2, topic: "subject-verb-agreement", title: "Subject–Verb Agreement", name: "Twin Bridges Keep", icon: "🌉", color: "#3E5BA9", gates: 6,
    blurb: "A keep over a moat where everything comes in pairs: twin bridges, twin sliding walls and sweeping arms.",
    env: { gate: ["#C9C2B4", "#3E5BA9"], sky: "#BFD9F2", ground: "#3E7CB1", fx: "leaves", hemi: ["#F4F7FF", "#7A8A6A", 1], sun: ["#FFF1D6", 1.3] },
    build: function (B, o) {
      var K = GR.kits.w2, C = GR.course(B, o, { side: K.side(["tower", "banner", "wall", "tree", "banner"]), arch: K.arch("#3E5BA9") }, { deck: "#D8D1C2", deck2: "#B8B0A0", under: "#8C8578", trim: "#3E5BA9", rail: "#9C958A", plat: "#3E5BA9", plat2: "#F2B632", wall: "#5B6FB8", low: "#E5484D", belt: "#3B4252", stripe: "#F2B632", tile: ["#C9D8F2", "#AFC4E8"] });
      // Bridges and pairs: narrow bridges over the moat, walls that slide in pairs, then both together.
      C.start();
      // 1 · meet the bridge: a narrow plank over the moat
      C.plank(22);
      C.gate();
      // 2 · twin walls slide across the floor: wait for the gap
      C.walls({ n: 2 });
      C.gate();
      // 3 · the twin bridges: two narrow lanes of stepping stones, or the plain lane on the right
      C.lanes(28, { k: "stones", n: 3 }, { k: "deck" });
      C.gate();
      // 4 · one sweeping arm, then a longer bridge
      C.sweepers([1.6]);
      C.plank(20, { w: 2.2 });
      C.gate();
      // 5 · walls again, now one of them low: jump that one
      C.walls({ n: 2, low: [1] });
      C.gate();
      // 6 · two sweepers that turn opposite ways
      C.sweepers([1.8, -2]);
      C.gate();
      // 7 · finale: a bridge, three walls (the middle one low) and a last bridge to the keep
      C.plank(18);
      C.walls({ n: 3, low: [1] });
      C.plank(16);
      C.finish();
    }
  };
})();

/* Gate Rush · World 2 (Grammar Kingdom) · Map 12: Articles — Royal Market Square (epz-patch:maps) */
(function () {
  var GR = (window.GR = window.GR || {}); GR.maps = GR.maps || {};
  GR.maps.t12 = {
    id: "t12", n: 12, world: 2, topic: "articles", title: "Articles", name: "Royal Market Square", icon: "🏪", color: "#E8590C", gates: 6,
    blurb: "A busy market of stalls and awnings: bounce off the bumper posts, dodge rolling barrels and sweeping signs.",
    env: { gate: ["#E9D4AE", "#E8590C"], sky: "#FFE3B8", ground: "#C79B5A", fx: "confetti", hemi: ["#FFF4E0", "#B98A5A", 1], sun: ["#FFE7BF", 1.35], cloud: "#FFF6E6" },
    build: function (B, o) {
      var K = GR.kits.w2, C = GR.course(B, o, { side: K.side(["stall", "banner", "crates", "stall", "tree"], ["#E3C08A", "#B07A45"]), arch: K.arch("#E8590C") }, { deck: "#E9D4AE", deck2: "#CDB48A", under: "#9C7A4A", trim: "#E8590C", rail: "#B07A45", plat: "#27C3C3", plat2: "#E5484D", wall: "#8B5CF6", low: "#E5484D", belt: "#3B4252", stripe: "#F2B632" });
      // Market bumpers: posts that bounce you away (no stun), so a careless line costs time rather than a hit. Then barrels and signs.
      C.start();
      // 1 · meet the bumpers: a staggered field of posts; weave through
      C.bumpers(26);
      C.gate();
      // 2 · barrels roll down four slow lanes
      C.balls(28, { lanes: [[-3.4, 5.5, 0], [-1.15, 5.5, .5], [1.15, 5.5, .25], [3.4, 5.5, .75]] });
      C.gate();
      // 3 · one sweeping shop sign, then more bumpers that drift off line
      C.sweepers([1.6]);
      C.bumpers(22, { drift: true });
      C.gate();
      // 4 · choice: a lane with barrels rolling down it, or the plain lane
      C.lanes(28, { k: "balls", n: 2, speed: 7 }, { k: "deck" });
      C.gate();
      // 5 · bumpers on a floor that carries you forward: steer through them, you cannot stop and wait
      C.bumpers(26, { belt: { vf: 1.5 } });
      C.gate();
      // 6 · two sweeping signs that turn opposite ways
      C.sweepers([1.8, -1.8]);
      C.gate();
      // 7 · finale: the barrel rush, then a last field of bumpers before the finish
      C.balls(30, { lanes: [[-3.5, 8, 0], [-1.75, 8.5, .15], [0, 8, .35], [1.75, 8.5, .85], [3.5, 8, .7]] });
      C.bumpers(22, { drift: true });
      C.finish();
    }
  };
})();

/* Gate Rush · World 2 (Grammar Kingdom) · Map 13: Prepositions — In-On-Under Fortress (epz-patch:maps) */
(function () {
  var GR = (window.GR = window.GR || {}); GR.maps = GR.maps || {};
  GR.maps.t13 = {
    id: "t13", n: 13, world: 2, topic: "prepositions", title: "Prepositions", name: "In-On-Under Fortress", icon: "🏰", color: "#2A9D8F", gates: 6,
    blurb: "A fortress of over and under: jump over low walls, fly over gaps on jump pads, climb up ramps and cross on beams.",
    env: { gate: ["#CFC8B8", "#2A9D8F"], sky: "#C6EBE4", ground: "#2A7F8F", fx: "leaves", hemi: ["#F0FFF8", "#6E8A6A", 1], sun: ["#FFF3D6", 1.3] },
    build: function (B, o) {
      var K = GR.kits.w2, C = GR.course(B, o, { side: K.side(["tower", "wall", "torch", "banner", "tree"]), arch: K.arch("#2A9D8F") }, { deck: "#D2CBBB", deck2: "#B5AD9C", under: "#8C8578", trim: "#2A9D8F", rail: "#9C958A", plat: "#2A9D8F", plat2: "#F2B632", wall: "#5B6FB8", low: "#E5484D", belt: "#3B4252", stripe: "#F2B632" });
      // Over, on, up and across: low walls to jump over, jump pads over gaps, ramps up and beams across.
      C.start();
      // 1 · over: two low walls sliding across the floor
      C.lows(2);
      C.gate();
      // 2 · across: a jump pad throws you over a long gap
      C.pad();
      C.deck(6);
      C.gate();
      // 3 · up and on: a ramp up, then a beam across the moat
      C.stairs(4, .4);
      C.plank(20);
      C.gate();
      // 4 · over again: three low walls, quicker now
      C.lows(3);
      C.gate();
      // 5 · up: a jump pad to a higher floor, then down a step
      C.pad({ up: 2 });
      C.deck(5);
      C.gap(1.5); C.drop(1.2);
      C.deck(5);
      C.gate();
      // 6 · a long beam, then steps up that need a jump
      C.plank(22, { w: 2.2 });
      C.stairs(3, 1);
      C.gate();
      // 7 · finale: low walls on a push-back floor, a pad over the moat and a last beam
      C.lows(2, { belt: { vf: -1.5 } });
      C.pad();
      C.deck(5);
      C.plank(16);
      C.finish();
    }
  };
})();

/* Gate Rush · World 2 (Grammar Kingdom) · Map 14: Pronouns — Hall of Mirrors (epz-patch:maps) */
(function () {
  var GR = (window.GR = window.GR || {}); GR.maps = GR.maps || {};
  GR.maps.t14 = {
    id: "t14", n: 14, world: 2, topic: "pronouns", title: "Pronouns", name: "Hall of Mirrors", icon: "🪞", color: "#8B5CF6", gates: 6,
    blurb: "A glittering hall where walls slide like reflections, floors spin and mirror tiles blink on and off.",
    env: { gate: ["#5A4E7A", "#C9A227"], sky: "#2E2747", ground: "#1F1A33", fx: "stars", clouds: false, hemi: ["#F4EEFF", "#4A3A7A", 1.25], sun: ["#FFF3D6", 1.3], fogK: 1.2 },
    build: function (B, o) {
      var K = GR.kits.w2, C = GR.course(B, o, { side: K.side(["mirror", "torch", "mirror", "banner"], ["#5A4E7A", "#3B3355"]), arch: K.arch("#C9A227") }, { deck: "#4A4068", deck2: "#3A3255", under: "#241E38", trim: "#C9A227", rail: "#6B5B9A", plat: "#C9A227", plat2: "#27C3C3", wall: "#B8A6F2", low: "#E5484D", belt: "#2A2440", stripe: "#C9A227", tile: ["#CFE9F7", "#A9D6EE"] });
      // Mirrors: sliding walls that move in mirrored pairs, spinning floors and timed mirror tiles, then all three mixed.
      C.start();
      // 1 · meet the mirror walls: pairs that slide apart and together
      C.walls({ n: 2 });
      C.gate();
      // 2 · mirror tiles: rows that blink on and off; at least two stay on in every row
      C.tiles(3);
      C.deck(3);
      C.gate();
      // 3 · two spinning floors
      C.spins(2);
      C.gate();
      // 4 · choice: blinking tiles (quick) or a floor that pushes you back
      C.lanes(28, { k: "tiles" }, { k: "belt", vf: -1.5 });
      C.gate();
      // 5 · mirror walls, the second one low
      C.walls({ n: 2, low: [1] });
      C.gate();
      // 6 · three spinning floors, faster
      C.spins(3, { w: 1.3 });
      C.gate();
      // 7 · finale: four rows of tiles, then the mirror walls once more
      C.tiles(4);
      C.deck(3);
      C.walls({ n: 2 });
      C.finish();
    }
  };
})();

/* Gate Rush · World 2 (Grammar Kingdom) · Map 15: Adjectives & Adverbs — Painters' Workshop Tower (epz-patch:maps) */
(function () {
  var GR = (window.GR = window.GR || {}); GR.maps = GR.maps || {};
  GR.maps.t15 = {
    id: "t15", n: 15, world: 2, topic: "adjectives-adverbs", title: "Adjectives & Adverbs", name: "Painters' Workshop Tower", icon: "🎨", color: "#E5484D", gates: 6,
    blurb: "A colourful workshop: canvas tiles flip over, paint belts carry you and jump pads splash you across the gaps.",
    env: { gate: ["#F4ECD8", "#E5484D"], sky: "#FFE1EC", ground: "#8B5CF6", fx: "confetti", hemi: ["#FFF4F8", "#9A7AB8", 1.05], sun: ["#FFF0E0", 1.3] },
    build: function (B, o) {
      var K = GR.kits.w2, C = GR.course(B, o, { side: K.side(["easel", "paint", "tower", "easel", "paint"], ["#F4ECD8", "#C9B8A0"]), arch: K.arch("#E5484D") }, { deck: "#F4ECD8", deck2: "#D9CDB4", under: "#A8987A", trim: "#E5484D", rail: "#C98F5A", plat: "#27C3C3", plat2: "#F2B632", wall: "#8B5CF6", low: "#E5484D", belt: "#3B3355", stripe: "#F2B632", tile: ["#FFB454", "#27C3C3"] });
      // Flip tiles: canvases over a drop that tip over on a hinge and swing back. You can watch them turn, so you time each jump.
      C.start();
      // 1 · meet the flip tiles: three rows
      C.flips(3);
      C.deck(4);
      C.gate();
      // 2 · paint belts: one carries you, one pushes back
      C.belt(16, { vf: 2.5 });
      C.deck(3);
      C.belt(14, { vf: -2 });
      C.gate();
      // 3 · a jump pad over a long gap
      C.pad();
      C.deck(5);
      C.gate();
      // 4 · four rows of flip tiles
      C.flips(4);
      C.deck(4);
      C.gate();
      // 5 · choice: the express belt with low walls, or a slow belt
      C.lanes(28, { k: "belt", vf: 3, lows: [.4, .75] }, { k: "belt", vf: -1.5 });
      C.gate();
      // 6 · a pad up to the next floor, then flip tiles at the top
      C.pad({ up: 2 });
      C.deck(4);
      C.flips(3);
      C.deck(4);
      C.gate();
      // 7 · finale: a cross-belt pushes you sideways, then the widest flip tiles
      C.belt(18, { vf: 0, vx: 2.2 });
      C.flips(4, { wide: true });
      C.deck(4);
      C.finish();
    }
  };
})();

/* Gate Rush · World 2 (Grammar Kingdom) · Map 16: Comparatives & Superlatives — Tallest Tower Climb (epz-patch:maps) */
(function () {
  var GR = (window.GR = window.GR || {}); GR.maps = GR.maps || {};
  GR.maps.t16 = {
    id: "t16", n: 16, world: 2, topic: "comparatives-superlatives", title: "Comparatives & Superlatives", name: "Tallest Tower Climb", icon: "🗼", color: "#C9A227", gates: 6,
    blurb: "Higher, higher, the highest: climb the tallest tower on rising pillars, lifts, ramps and crumbling ledges.",
    env: { gate: ["#D8D1C2", "#C9A227"], sky: "#AFD6F5", ground: "#5E8FC2", fx: "leaves", hemi: ["#F4F7FF", "#7A8A9A", 1], sun: ["#FFF1D6", 1.35] },
    build: function (B, o) {
      var K = GR.kits.w2, C = GR.course(B, o, { side: K.side(["tower", "tower", "banner", "wall"]), arch: K.arch("#C9A227") }, { deck: "#D8D1C2", deck2: "#B8B0A0", under: "#8C8578", trim: "#C9A227", rail: "#9C958A", plat: "#C9A227", plat2: "#3E5BA9", wall: "#5B6FB8", low: "#E5484D", belt: "#3B4252", stripe: "#F2B632" });
      // The climb: every section ends higher than it started. Pillars, lifts, ramps and crumbling ledges, then all of them.
      C.start();
      // 1 · rising pillars: jump on while they are high
      C.pillars(3);
      C.deck(4);
      C.gate();
      // 2 · a lift to the next floor
      C.lift(4);
      C.deck(5);
      C.gate();
      // 3 · a ramp up, then crumbling ledges that climb
      C.stairs(4, .4);
      C.fallers(3, { rise: .6 });
      C.deck(4);
      C.gate();
      // 4 · four pillars, a little quicker
      C.pillars(4, { speed: 1.3 });
      C.deck(4);
      C.gate();
      // 5 · another lift, then steps that need a jump
      C.lift(4);
      C.deck(4);
      C.stairs(3, 1);
      C.gate();
      // 6 · a longer climb of crumbling ledges
      C.fallers(4, { rise: .8 });
      C.deck(4);
      C.gate();
      // 7 · finale: pillars, the tallest lift and the last ledges to the top
      C.pillars(3);
      C.deck(4);
      C.lift(4);
      C.deck(4);
      C.fallers(5, { rise: .7 });
      C.deck(3);
      C.finish();
    }
  };
})();

/* Gate Rush · World 2 (Grammar Kingdom) · Map 17: Modal Verbs — Knight Training Yard (epz-patch:maps) */
(function () {
  var GR = (window.GR = window.GR || {}); GR.maps = GR.maps || {};
  GR.maps.t17 = {
    id: "t17", n: 17, world: 2, topic: "modal-verbs", title: "Modal Verbs", name: "Knight Training Yard", icon: "🛡️", color: "#B3262A", gates: 6,
    blurb: "You must train like a knight: punching walls, swinging hammers and sweeping lances in the castle yard.",
    env: { gate: ["#D9C9A8", "#B3262A"], sky: "#F2D9B8", ground: "#8A6A4A", fx: "dust", hemi: ["#FFF4E0", "#9A7A5A", 1], sun: ["#FFE6BF", 1.35] },
    build: function (B, o) {
      var K = GR.kits.w2, C = GR.course(B, o, { side: K.side(["dummy", "shield", "banner", "dummy", "tower"], ["#C9B48A", "#8A6A4A"]), arch: K.arch("#B3262A") }, { deck: "#D9C9A8", deck2: "#BFA982", under: "#8A6A4A", trim: "#B3262A", rail: "#8A5A2B", plat: "#B3262A", plat2: "#F2B632", wall: "#6B5B4A", low: "#E5484D", belt: "#3B4252", stripe: "#F2B632" });
      // Training drills: wall punchers shoot out from the sides and pull back slowly; pass while they are back. Then hammers and lances.
      C.start();
      // 1 · meet the punchers: three, taking turns sides
      C.punchers(3);
      C.gate();
      // 2 · two swinging hammers
      C.hammers(2);
      C.gate();
      // 3 · one sweeping lance, then a narrow beam with a hammer over it
      C.sweepers([1.6]);
      C.plank(22, { hammers: [1.6] });
      C.gate();
      // 4 · four punchers, quicker
      C.punchers(4, { period: 2.3 });
      C.gate();
      // 5 · two lances that turn opposite ways
      C.sweepers([1.8, -2]);
      C.gate();
      // 6 · punchers on a floor that pushes you back: you cannot stand and wait for long
      C.punchers(3, { belt: { vf: -1.5 } });
      C.gate();
      // 7 · finale: hammers over a forward belt, then the last punchers
      C.hammers(2, { belt: { vf: 2 } });
      C.punchers(3, { period: 2.3 });
      C.finish();
    }
  };
})();

/* Gate Rush · World 2 (Grammar Kingdom) · Map 18: Passive Voice — Royal Factory (epz-patch:maps) */
(function () {
  var GR = (window.GR = window.GR || {}); GR.maps = GR.maps || {};
  GR.maps.t18 = {
    id: "t18", n: 18, world: 2, topic: "passive-voice", title: "Passive Voice", name: "Royal Factory", icon: "🏭", color: "#5B6670", gates: 6,
    blurb: "Things are made here: you are carried by belts, pushed by presses and shot at by ball cannons.",
    env: { gate: ["#7A828C", "#F2B632"], sky: "#C9D1D9", ground: "#4A525C", fx: "sparks", hemi: ["#F4F7FB", "#5A626C", 1.1], sun: ["#FFF0D6", 1.3], cloud: "#E3E7EC" },
    build: function (B, o) {
      var K = GR.kits.w2, C = GR.course(B, o, { side: K.side(["press", "crates", "press", "torch"], ["#7A828C", "#4A525C"]), arch: K.arch("#F2B632") }, { deck: "#9AA4AE", deck2: "#7A848E", under: "#4A525C", trim: "#F2B632", rail: "#5B6670", plat: "#F2B632", plat2: "#E8590C", wall: "#E8590C", low: "#E5484D", belt: "#2A2F36", stripe: "#F2B632" });
      // The production line: ball cannons fire across the floor, presses punch from the sides, and belts move you while you wait.
      C.start();
      // 1 · meet the cannons: two, one from each side; cross between the shots
      C.cannons(2);
      C.gate();
      // 2 · a forward belt, then two presses
      C.belt(14, { vf: 2.5 });
      C.punchers(2);
      C.gate();
      // 3 · cannons over a belt that pushes you back
      C.cannons(3, { belt: { vf: -1.5 } });
      C.gate();
      // 4 · presses over a forward belt: you are carried into them
      C.punchers(3, { belt: { vf: 2 } });
      C.gate();
      // 5 · choice: the express belt with low walls, or a slow belt
      C.lanes(28, { k: "belt", vf: 3, lows: [.3, .65] }, { k: "belt", vf: -1.5 });
      C.gate();
      // 6 · three faster cannons
      C.cannons(3, { speed: 10 });
      C.gate();
      // 7 · finale: presses over a push-back belt, then cannons over a forward belt
      C.punchers(3, { belt: { vf: -2 } });
      C.cannons(2, { belt: { vf: 2 } });
      C.finish();
    }
  };
})();

/* Gate Rush · World 2 (Grammar Kingdom) · Map 19: Reported Speech — Echo Canyon Castle (epz-patch:maps) */
(function () {
  var GR = (window.GR = window.GR || {}); GR.maps = GR.maps || {};
  GR.maps.t19 = {
    id: "t19", n: 19, world: 2, topic: "reported-speech", title: "Reported Speech", name: "Echo Canyon Castle", icon: "🏜️", color: "#C0643A", gates: 6,
    blurb: "A castle in a red canyon where the wind echoes: crosswinds, rocking seesaws and rope bridges.",
    env: { gate: ["#E0B48A", "#C0643A"], sky: "#F7D2B0", ground: "#B5562F", fx: "sand", hemi: ["#FFF1E0", "#B9785A", 1], sun: ["#FFE0B8", 1.35], cloud: "#FFF0E0" },
    build: function (B, o) {
      var K = GR.kits.w2, C = GR.course(B, o, { side: K.side(["canyon", "canyon", "tower", "banner"], ["#D9804F", "#A4512D"]), arch: K.arch("#C0643A") }, { deck: "#E0B48A", deck2: "#C4966A", under: "#9A5A3A", trim: "#C0643A", rail: "#8A5A2B", plat: "#C0643A", plat2: "#F2B632", wall: "#8B5CF6", low: "#E5484D", belt: "#3B4252", stripe: "#F2B632" });
      // The echo: wind blows you one way and later back the other way. Seesaws rock, and rope bridges cross the canyon.
      C.start();
      // 1 · meet the wind: a narrow floor without rails while it pushes you sideways
      C.wind(22);
      C.deck(3);
      C.gate();
      // 2 · two seesaws
      C.seesaws(2);
      C.gate();
      // 3 · a rope bridge across the canyon
      C.plank(22);
      C.gate();
      // 4 · the echo: the wind comes back the other way, in gusts
      C.wind(24, { fx: -3.5, gust: true });
      C.deck(3);
      C.gate();
      // 5 · three seesaws
      C.seesaws(3);
      C.gate();
      // 6 · a bridge, then a narrower windy floor
      C.plank(18);
      C.wind(20, { w: 6 });
      C.deck(3);
      C.gate();
      // 7 · finale: seesaws and the last gusty crossing
      C.seesaws(2);
      C.wind(24, { fx: -3, gust: true });
      C.deck(3);
      C.finish();
    }
  };
})();

/* Gate Rush · World 2 (Grammar Kingdom) · Map 20: Gerunds & Infinitives — Royal Games Festival (epz-patch:maps) */
(function () {
  var GR = (window.GR = window.GR || {}); GR.maps = GR.maps || {};
  GR.maps.t20 = {
    id: "t20", n: 20, world: 2, topic: "gerunds-infinitives", title: "Gerunds & Infinitives", name: "Royal Games Festival", icon: "🎪", color: "#2A9D8F", gates: 6,
    blurb: "The kingdom's games day: running, jumping and bouncing through rolling balls, bumpers and spinning stages.",
    env: { gate: ["#F4ECD8", "#2A9D8F"], sky: "#BDEBF2", ground: "#4CAF50", fx: "confetti", hemi: ["#F4FFF8", "#7A9A6A", 1], sun: ["#FFF1D6", 1.35] },
    build: function (B, o) {
      var K = GR.kits.w2, C = GR.course(B, o, { side: K.side(["festent", "podium", "banner", "festent", "tree"], ["#7BC043", "#8A6A4A"]), arch: K.arch("#2A9D8F") }, { deck: "#F4ECD8", deck2: "#D9CDB4", under: "#A8987A", trim: "#2A9D8F", rail: "#C98F5A", plat: "#E5484D", plat2: "#3E5BA9", wall: "#8B5CF6", low: "#E5484D", belt: "#3B4252", stripe: "#F2B632" });
      // The festival: every World 2 game in one day. Bumpers, rolling balls, spinning stages and jump pads, then mixed together.
      C.start();
      // 1 · the bumper field
      C.bumpers(24);
      C.gate();
      // 2 · two spinning stages
      C.spins(2);
      C.gate();
      // 3 · the ball run: four slow lanes
      C.balls(28, { lanes: [[-3.4, 6, 0], [-1.15, 6, .5], [1.15, 6, .25], [3.4, 6, .75]] });
      C.gate();
      // 4 · a jump pad, then bumpers that drift off line
      C.pad();
      C.deck(5);
      C.bumpers(22, { drift: true });
      C.gate();
      // 5 · three spinning stages, faster
      C.spins(3, { w: 1.3 });
      C.gate();
      // 6 · choice: a lane with balls rolling down it, or blinking tiles
      C.lanes(28, { k: "balls", n: 2, speed: 7.5 }, { k: "tiles" });
      C.gate();
      // 7 · finale: a pad up to the top stage, the fast ball run and a last spin
      C.pad({ up: 2 });
      C.deck(4);
      C.balls(30, { lanes: [[-3.5, 8, .1], [-1.75, 8.5, .6], [0, 8, .3], [1.75, 8.5, .9], [3.5, 8, .5]] });
      C.spins(2);
      C.finish();
    }
  };
})();
