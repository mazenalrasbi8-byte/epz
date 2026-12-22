/* Gate Rush · Obstacle Lab (epz-patch:obstacles) — a test course with every stage 2 obstacle, in the order a student meets them.
   Hidden from the map list unless the page address contains "grlab" (for example .../index.html?grlab), so the teacher can try the
   new obstacles on a phone before they appear in the new maps. Loaded after maps-w1.js, whose decorations it borrows. */
(function () {
  var GR = (window.GR = window.GR || {}); GR.maps = GR.maps || {};
  GR.maps.lab = {
    id: "lab", n: 0, world: 1, topic: "mixed", title: "Test course", name: "Obstacle Lab", icon: "🧪", color: "#27C3C3", gates: 6,
    blurb: "Every new obstacle in one course: logs, lasers, bounce pads, a fan, crushers, a falling bridge, a big wheel and wrecking balls.",
    env: { gate: ["#2A2F36", "#27C3C3"], sky: "#8FD3F4", ground: "#5B6670", fx: "dust", hemi: ["#FFFFFF", "#5B6670", 1.0], sun: ["#FFF4E0", 1.15], fogK: 1 },
    build: function (B, o) {
      var K = GR.kits.w1, kit = K ? { side: K.side(["gear", "tower", "dish", "light"], ["#9AA4AE", "#5B6670"]), arch: K.arch("#27C3C3") } : {};
      var C = GR.course(B, o, kit, { deck: "#D9DDE2", deck2: "#9AA4AE", under: "#3B4252", trim: "#27C3C3", rail: "#5B6670", plat: "#27C3C3", plat2: "#FFB454", low: "#E5484D" });
      C.start();
      // 1 · spinning logs, then lasers (a low one to jump)
      C.rollers(4);
      C.lasers(3, { low: [1] });
      C.gate();
      // 2 · bounce pads across a drop, then a fan that lifts you to a higher floor
      C.bounces(3);
      C.deck(8);
      C.updraft(4);
      C.gate();
      // 3 · crushers, then a bridge that falls away behind you
      C.crushers(3);
      C.collapse(22);
      C.gate();
      // 4 · the big wheel up to a high ledge
      C.deck(6);
      C.wheel();
      C.gate();
      // 5 · twin wrecking balls, then the rolling log
      C.wrecks(2, { pair: true });
      C.logrun(26);
      C.gate();
      // 6 · a faster falling bridge; then the finale: a big wrecking ball and lasers on a belt
      C.collapse(14, { delay: .26 });
      C.gate();
      C.wrecks(1);
      C.lasers(2, { belt: { vf: -1.5 } });
      C.finish();
    }
  };
})();
