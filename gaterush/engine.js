/* Gate Rush — game engine: renderer, voxel batching, physics, camera, input, doors, particles, HUD, audio.
   The course itself lives in a map file (GR.maps.<id>.build(B)); the engine knows nothing about a particular map,
   so more maps can be added later without touching this file. Course direction: forward = -Z, right = +X. */
(function () {
  var GR = (window.GR = window.GR || {});
  GR.maps = GR.maps || {};

  var PR = 0.34, PH = 0.85, MAXSP = 9.5, GRAV = 34, JUMP_V = 12.2, STEP = 0.45, CELL = 12;
  // dive (second jump press in the air): forward burst, small pop, belly landing and a short get-up
  var DIVE_SP = 13.5, DIVE_VY = 5.2, DIVE_REC = 0.35;
  // wrong door: about 2 units of backward stagger, control back after 0.35 s
  var KNOCK_V = 7, STG_T = 0.5;
  // movement feel (stage 1): leaving a moving platform keeps some of its motion (capped, fades in the air);
  // a big drop costs a short stumble; a hit sends you tumbling and you land flat, then get up (same control loss as before)
  var CARRY_MAX = 6, CARRY_DECAY = 2.2, HARD_LAND = 21, STUMBLE_T = 0.24, STUMBLE_K = 0.6;
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var damp = function (a, b, k, dt) { return a + (b - a) * (1 - Math.exp(-k * dt)); };
  var toward = function (a, b, d) { return a < b ? Math.min(a + d, b) : Math.max(a - d, b); };
  var smooth = function (x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
  var angDiff = function (a, b) { var d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };

  /* =====================================================================================  AUDIO */
  function Sfx(on) {
    var ctx = null, master = null, enabled = on;
    function init() {
      if (ctx) return ctx;
      try { var AC = window.AudioContext || window.webkitAudioContext; ctx = new AC(); master = ctx.createGain(); master.gain.value = 0.35; master.connect(ctx.destination); } catch (e) { ctx = null; }
      return ctx;
    }
    function tone(f, dur, type, vol, slide, delay) {
      if (!enabled || !init()) return; var t = ctx.currentTime + (delay || 0), o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type || "square"; o.frequency.setValueAtTime(f, t); slide && o.frequency.exponentialRampToValueAtTime(Math.max(30, slide), t + dur);
      g.gain.setValueAtTime(vol || 0.2, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur); o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.02);
    }
    function noise(dur, vol, freq) {
      if (!enabled || !init()) return; var n = Math.floor(ctx.sampleRate * dur), buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0);
      for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
      var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = buf; f.type = "lowpass"; f.frequency.value = freq || 1800;
      g.gain.value = vol || 0.3; s.connect(f); f.connect(g); g.connect(master); s.start();
    }
    return {
      unlock: function () { if (init() && ctx.state === "suspended") ctx.resume(); },
      set: function (v) { enabled = v; }, get: function () { return enabled; },
      jump: function () { tone(330, 0.16, "square", 0.12, 760); },
      dive: function () { noise(0.16, 0.16, 1500); tone(520, 0.14, "triangle", 0.12, 240); },
      land: function () { noise(0.07, 0.12, 700); },
      coin: function () { tone(988, 0.07, "square", 0.12); tone(1319, 0.14, "square", 0.12, null, 0.06); },
      correct: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.18, "triangle", 0.2, null, i * 0.07); }); },
      smash: function () { noise(0.35, 0.5, 2600); tone(120, 0.25, "sawtooth", 0.2, 50); },
      wrong: function () { tone(190, 0.3, "sawtooth", 0.22, 110); tone(150, 0.3, "sawtooth", 0.2, 80, 0.12); },
      hit: function () { noise(0.15, 0.4, 900); tone(160, 0.2, "square", 0.18, 70); },
      pad: function () { tone(280, 0.3, "sine", 0.25, 900); },
      beep: function (hi) { tone(hi ? 880 : 520, hi ? 0.4 : 0.15, "square", 0.18); },
      fall: function () { tone(500, 0.6, "sine", 0.18, 90); },
      finish: function () { [523, 659, 784, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.22, "triangle", 0.22, null, i * 0.11); }); },
      close: function () { try { ctx && ctx.close(); } catch (e) {} }
    };
  }

  /* =====================================================================================  GAME */
  GR.Game = function (o) {
    var T = o.T, host = o.host, el = o.container, map = o.map || GR.maps.fort, questions = o.questions || [];
    var disposed = false, raf = 0, listeners = [], timers = [];
    var sfx = Sfx(host.soundOn());
    function on(t, ev, fn, opt) { t.addEventListener(ev, fn, opt); listeners.push([t, ev, fn, opt]); }

    /* ---------- renderer, quality ---------- */
    var mobile = false; try { mobile = matchMedia("(pointer: coarse)").matches || innerWidth < 700; } catch (e) {}
    var Q = mobile ? 1 : 2, QCFG = [
      { dpr: 1, shadow: 0, parts: 0.4, fog: [40, 150] },
      { dpr: Math.min(window.devicePixelRatio || 1, 1.5), shadow: 1024, parts: 0.7, fog: [55, 200] },
      { dpr: Math.min(window.devicePixelRatio || 1, 2), shadow: 2048, parts: 1, fog: [70, 260] }
    ];
    var renderer = new T.WebGLRenderer({ antialias: !mobile, alpha: false, powerPreference: "high-performance" });
    renderer.outputColorSpace = T.SRGBColorSpace; renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
    var canvas = renderer.domElement; canvas.className = "grx-canvas"; el.appendChild(canvas);
    var scene = new T.Scene(), camera = new T.PerspectiveCamera(62, 1, 0.3, 420);
    // the map's world: sky, fog, light, the ground far below, drifting particles (epz-patch:maps). Sunrise Fort has none, so it looks as before.
    var ENV = map.env || {}, FOGK = ENV.fogK || 1;
    var HORIZON = new T.Color(ENV.sky || "#CDE9F2"); scene.background = HORIZON; scene.fog = new T.Fog(HORIZON, 55, 200);
    var hemi = new T.HemisphereLight(ENV.hemi ? ENV.hemi[0] : "#DFF0FF", ENV.hemi ? ENV.hemi[1] : "#B79A6A", ENV.hemi ? ENV.hemi[2] : 0.95); scene.add(hemi);
    var sun = new T.DirectionalLight(ENV.sun ? ENV.sun[0] : "#FFF1D0", ENV.sun ? ENV.sun[1] : 1.25); sun.castShadow = true; scene.add(sun, sun.target);
    var sc = sun.shadow.camera; sc.left = -26; sc.right = 26; sc.top = 26; sc.bottom = -26; sc.near = 1; sc.far = 90; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.04;

    function applyQuality(q) {
      Q = q; var c = QCFG[q]; renderer.setPixelRatio(c.dpr); resize();
      var shadowOn = c.shadow > 0; if (sun.castShadow !== shadowOn || (shadowOn && sun.shadow.mapSize.x !== c.shadow)) {
        sun.castShadow = shadowOn; if (shadowOn) { sun.shadow.mapSize.set(c.shadow, c.shadow); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } }
        scene.traverse(function (m) { if (m.material) (Array.isArray(m.material) ? m.material : [m.material]).forEach(function (x) { x.needsUpdate = true; }); });
      }
      scene.fog.near = c.fog[0] * FOGK; scene.fog.far = c.fog[1] * FOGK;
    }
    function resize() {
      var w = Math.max(2, el.clientWidth), h = Math.max(2, el.clientHeight); renderer.setSize(w, h, false);
      var asp = w / h; camera.aspect = asp; camera.fov = clamp(2 * Math.atan(Math.tan(0.78) / asp) * 180 / Math.PI, 56, 84); camera.updateProjectionMatrix();
      view.asp = asp;
    }
    var view = { asp: 1.7 };
    on(window, "resize", resize); on(window, "orientationchange", function () { timers.push(setTimeout(resize, 250)); });

    /* ---------- block texture + cached geometry / materials ---------- */
    var texs = [], geos = [], mats = {};
    var blockTex = (function () {
      var c = document.createElement("canvas"); c.width = c.height = 32; var g = c.getContext("2d");
      g.fillStyle = "#F2F2F2"; g.fillRect(0, 0, 32, 32);
      for (var i = 0; i < 46; i++) { g.fillStyle = "rgba(0,0,0," + (0.03 + Math.random() * 0.05) + ")"; g.fillRect(Math.floor(Math.random() * 16) * 2, Math.floor(Math.random() * 16) * 2, 2, 2); }
      g.fillStyle = "rgba(0,0,0,.20)"; g.fillRect(0, 0, 32, 1.5); g.fillRect(0, 0, 1.5, 32); g.fillStyle = "rgba(255,255,255,.22)"; g.fillRect(0, 30.5, 32, 1.5); g.fillRect(30.5, 0, 1.5, 32);
      var t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.magFilter = T.NearestFilter; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = 4; texs.push(t); return t;
    })();
    function matFor(color, extra) {
      var k = color + (extra ? JSON.stringify(extra) : ""); if (mats[k]) return mats[k];
      var p = Object.assign({ color: color, map: blockTex, vertexColors: true }, extra || {}); return (mats[k] = new T.MeshLambertMaterial(p));
    }
    var FACES = [
      { n: [1, 0, 0], v: [[1, -1, 1], [1, -1, -1], [1, 1, -1], [1, 1, 1]], u: 2, w: 1, s: 0.84 },
      { n: [-1, 0, 0], v: [[-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1]], u: 2, w: 1, s: 0.84 },
      { n: [0, 1, 0], v: [[-1, 1, 1], [1, 1, 1], [1, 1, -1], [-1, 1, -1]], u: 0, w: 2, s: 1 },
      { n: [0, -1, 0], v: [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]], u: 0, w: 2, s: 0.6 },
      { n: [0, 0, 1], v: [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]], u: 0, w: 1, s: 0.9 },
      { n: [0, 0, -1], v: [[1, -1, -1], [-1, -1, -1], [-1, 1, -1], [1, 1, -1]], u: 0, w: 1, s: 0.9 }
    ];
    function Batch() { this.p = []; this.n = []; this.c = []; this.u = []; this.i = []; this.col = new T.Color(); }
    Batch.prototype.box = function (cx, cy, cz, sx, sy, sz, color, jit) {
      var h = [sx / 2, sy / 2, sz / 2], c = [cx, cy, cz], col = this.col.set(color), j = 1 + (jit === undefined ? (Math.random() - 0.5) * 0.08 : jit);
      for (var f = 0; f < 6; f++) {
        var F = FACES[f], base = this.p.length / 3;
        for (var k = 0; k < 4; k++) {
          var w = [c[0] + F.v[k][0] * h[0], c[1] + F.v[k][1] * h[1], c[2] + F.v[k][2] * h[2]];
          this.p.push(w[0], w[1], w[2]); this.n.push(F.n[0], F.n[1], F.n[2]); this.c.push(col.r * F.s * j, col.g * F.s * j, col.b * F.s * j); this.u.push(w[F.u], w[F.w]);
        }
        this.i.push(base, base + 1, base + 2, base, base + 2, base + 3);
      }
    };
    Batch.prototype.mesh = function (material) {
      var g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(this.p, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(this.n, 3));
      g.setAttribute("color", new T.Float32BufferAttribute(this.c, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(this.u, 2)); g.setIndex(this.i); g.computeBoundingSphere(); geos.push(g);
      var m = new T.Mesh(g, material); m.receiveShadow = true; m.castShadow = true; return m;
    };
    var boxGeos = {};
    function boxGeo(sx, sy, sz) {
      var k = sx + "," + sy + "," + sz; if (boxGeos[k]) return boxGeos[k];
      var b = new Batch(); b.box(0, 0, 0, sx, sy, sz, "#FFFFFF", 0);
      var u = b.u; for (var i = 0; i < u.length; i += 2) { /* start texture at a corner so tiles line up */ u[i] += sx / 2 + 0; u[i + 1] += (sy > 0 ? sy / 2 : 0); }
      var g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(b.n, 3));
      g.setAttribute("color", new T.Float32BufferAttribute(b.c, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(b.u, 2)); g.setIndex(b.i); geos.push(g); return (boxGeos[k] = g);
    }
    function dynBox(sx, sy, sz, color, extra) { var m = new T.Mesh(boxGeo(sx, sy, sz), matFor(color, extra)); m.castShadow = true; m.receiveShadow = true; scene.add(m); return m; }

    /* ---------- world containers ---------- */
    var batch = new Batch(), solids = [], dyn = [], grid = {}, hazards = [], updaters = [], gates = [], coins = [], checkpoints = [], decoBatch = new Batch(), zones = [], dangers = [], spawns = [], sweeps = [], boosts = [], kpath = null, lifts = [], hoops = [];
    var simT = 0, finishF = 0, startPos = { x: 0, y: 0, z: 0 }, stamp = 0, S = null;
    function mkSolid(minx, maxx, miny, maxy, minz, maxz, extra) {
      var s = Object.assign({ minx: minx, maxx: maxx, miny: miny, maxy: maxy, minz: minz, maxz: maxz, on: true, dx: 0, dy: 0, dz: 0, vx: 0, vy: 0, vz: 0, stamp: 0 }, extra || {});
      s.cx = (minx + maxx) / 2; s.cy = (miny + maxy) / 2; s.cz = (minz + maxz) / 2; return s;
    }
    function gridAdd(s) { for (var c = Math.floor(s.minz / CELL); c <= Math.floor(s.maxz / CELL); c++) (grid[c] || (grid[c] = [])).push(s); }
    function roadX(f) { var P = kpath.pts; if (f <= P[0][0]) return P[0][1]; for (var i = 1; i < P.length; i++) if (f <= P[i][0]) { var k = (f - P[i - 1][0]) / (P[i][0] - P[i - 1][0]); k = k * k * (3 - 2 * k); return P[i - 1][1] + (P[i][1] - P[i - 1][1]) * k; } return P[P.length - 1][1]; }   /* road centre at f (eased between points) */
    function setBox(s, cx, cy, cz, hx, hy, hz) { s.minx = cx - hx; s.maxx = cx + hx; s.miny = cy - hy; s.maxy = cy + hy; s.minz = cz - hz; s.maxz = cz + hz; s.cx = cx; s.cy = cy; s.cz = cz; }

    /* ---------- the builder handed to the map ---------- */
    var B = {
      time: function () { return simT; },
      // static solid box. f is the distance along the course (z = -f).
      block: function (x0, x1, f0, f1, y0, y1, color, noSolid) {
        batch.box((x0 + x1) / 2, (y0 + y1) / 2, -(f0 + f1) / 2, x1 - x0, y1 - y0, f1 - f0, color);
        if (!noSolid) { var s = mkSolid(x0, x1, y0, y1, -f1, -f0); solids.push(s); gridAdd(s); return s; }
      },
      slab: function (x0, x1, f0, f1, top, th, color) { return B.block(x0, x1, f0, f1, top - th, top, color); },
      deco: function (x0, x1, f0, f1, y0, y1, color) { decoBatch.box((x0 + x1) / 2, (y0 + y1) / 2, -(f0 + f1) / 2, x1 - x0, y1 - y0, f1 - f0, color); },
      mover: function (d) {   // d: { x, y, f, w, d, th, color, fn: function(t) -> [x, f] (centre) }
        var m = dynBox(d.w, d.th, d.d, d.color), s = mkSolid(0, 1, 0, 1, 0, 1, { mesh: m, kind: "mover" });
        var upd = function () {
          var p = d.fn(simT), nx = p[0], nz = -p[1], ny = (p.length > 2 ? p[2] : d.y) - d.th / 2;
          var ox = s.cx, oy = s.cy, oz = s.cz; setBox(s, nx, ny, nz, d.w / 2, d.th / 2, d.d / 2); s.dx = s.cx - ox; s.dy = s.cy - oy; s.dz = s.cz - oz;
          if (ox === 0 && oy === 0 && oz === 0) { s.dx = s.dy = s.dz = 0; } m.position.set(nx, ny, nz);
        };
        updaters.push(upd); upd(); dyn.push(s); return s;
      },
      tiles: function (d) {   // disappearing floor tile: on for d.on seconds of every d.period
        var m = dynBox(d.w, d.th, d.d, d.color), s = mkSolid(d.x - d.w / 2, d.x + d.w / 2, d.y - d.th, d.y, -d.f - d.d / 2, -d.f + d.d / 2, { mesh: m, kind: "tile" });
        m.position.set(d.x, d.y - d.th / 2, -d.f); gridAdd(s); solids.push(s);
        updaters.push(function () {
          var t = (simT + d.phase) % d.period, vis = t < d.on, warn = vis && t > d.on - 0.9;
          s.on = vis && t < d.on - 0.12;
          if (d.flip) {   // epz-patch:maps (World 2) — a flipping tile tips over on its hinge and swings back, instead of vanishing
            var out = vis ? 0 : Math.min(1, (t - d.on) / 0.25), back = !vis && t > d.period - 0.3 ? (d.period - t) / 0.3 : 1;
            m.rotation.z = (vis ? (warn ? Math.sin(simT * 40) * 0.04 : 0) : out * Math.min(1, back) * 1.45) * (d.side || 1);
            m.position.y = d.y - d.th / 2; m.visible = true;
          } else {
            m.visible = vis && !(warn && Math.floor(t * 12) % 2 === 0);
            m.position.y = d.y - d.th / 2 + (warn ? Math.sin(simT * 60) * 0.03 : 0);
          }
        });
        return s;
      },
      faller: function (d) {  // falls shortly after it is stepped on, comes back later
        var m = dynBox(d.w, d.th, d.d, d.color), s = mkSolid(d.x - d.w / 2, d.x + d.w / 2, d.y - d.th, d.y, -d.f - d.d / 2, -d.f + d.d / 2, { mesh: m, kind: "faller" });
        var st = { s: "idle", t: 0, vy: 0, dy: 0 }; m.position.set(d.x, d.y - d.th / 2, -d.f); gridAdd(s); solids.push(s);
        updaters.push(function (dt) {
          if (st.s === "idle") { m.position.y = d.y - d.th / 2; m.scale.setScalar(Math.min(1, m.scale.x + dt * 5)); if (anyOn(s)) { st.s = "shake"; st.t = 0; } }
          else if (st.s === "shake") { st.t += dt; m.position.x = d.x + (Math.random() - 0.5) * 0.09; if (st.t > 0.6) { st.s = "fall"; st.t = 0; st.vy = 0; s.on = false; } }
          else if (st.s === "fall") { st.t += dt; st.vy -= 30 * dt; m.position.y += st.vy * dt; m.rotation.x += dt * 0.8; if (st.t > 2.4) { st.s = "gone"; st.t = 0; m.visible = false; } }
          else if (st.s === "gone") { st.t += dt; if (st.t > 2.2) { st.s = "idle"; s.on = true; m.visible = true; m.rotation.set(0, 0, 0); m.position.set(d.x, d.y - d.th / 2, -d.f); m.scale.setScalar(0.2); } }
        });
        return s;
      },
      pad: function (d) {
        var s = B.block(d.x - d.w / 2, d.x + d.w / 2, d.f - d.d / 2, d.f + d.d / 2, d.y - 0.5, d.y, "#3DDC84"); s.pad = true;
        decoBatch.box(d.x, d.y + 0.04, -d.f, d.w * 0.7, 0.08, d.d * 0.7, "#FFFFFF", 0); return s;
      },
      sweeper: function (d) { // spinning bar around a post
        var g = new T.Group(); g.position.set(d.x, d.y, -d.f); scene.add(g);
        var bar = dynBox(d.len * 2, 0.5, 0.5, "#E5484D"); bar.position.y = 0.5; g.add(bar); scene.remove(bar); g.add(bar);
        [-1, 1].forEach(function (k) { var cap = dynBox(0.9, 0.62, 0.62, "#FFFFFF"); scene.remove(cap); cap.position.set(k * (d.len - 0.45), 0.5, 0); g.add(cap); });
        var post = dynBox(0.7, 1.4, 0.7, "#2A2540"); scene.remove(post); post.position.y = 0.7; g.add(post);
        var hz = { x: d.x, z: -d.f, y: d.y, len: d.len, a: 0, kind: "sweeper" };
        updaters.push(function () { hz.a = d.phase + simT * d.speed; g.rotation.y = -hz.a; });
        hazards.push(function (p, out) {
          // bar spans from hub - dir*len to hub + dir*len; dir in the XZ plane at angle hz.a (g.rotation.y = -a means dir = (cos a, sin a))
          if (p.y - PH > hz.y + 0.9 || p.y + PH < hz.y + 0.1) return false;
          var dx = Math.cos(hz.a), dz = Math.sin(hz.a), rx = p.x - hz.x, rz = p.z - hz.z, t = clamp(rx * dx + rz * dz, -hz.len, hz.len);
          var nx = hz.x + dx * t, nz = hz.z + dz * t, ex = p.x - nx, ez = p.z - nz, dd = Math.sqrt(ex * ex + ez * ez);
          if (dd > PR + 0.28) return false;
          var l = dd || 1; out.x = ex / l * 0.6 + (-dz) * Math.sign(d.speed) * 0.4; out.z = ez / l * 0.6 + dx * Math.sign(d.speed) * 0.4; return true;
        });
        return hz;
      },
      hammer: function (d) {  // pendulum swinging across the lane
        var g = new T.Group(); g.position.set(d.x, d.y + d.piv, -d.f); scene.add(g);
        var arm = dynBox(0.35, d.len, 0.35, "#5A3A22"); scene.remove(arm); arm.position.y = -d.len / 2; g.add(arm);
        var head = dynBox(1.6, 1.5, 1.5, "#E5484D"); scene.remove(head); head.position.y = -d.len; g.add(head);
        var cap = dynBox(1.7, 0.35, 1.6, "#FFFFFF"); scene.remove(cap); cap.position.y = -d.len + 0.58; g.add(cap);
        decoBatch.box(d.x, d.y + d.piv + 0.4, -d.f, 0.8, 0.8, 0.8, "#2A2540"); decoBatch.box(d.x - 5.4, d.y + d.piv / 2 + 0.4, -d.f, 0.6, d.piv + 0.8, 0.6, "#2A2540"); decoBatch.box(d.x + 5.4, d.y + d.piv / 2 + 0.4, -d.f, 0.6, d.piv + 0.8, 0.6, "#2A2540"); decoBatch.box(d.x, d.y + d.piv + 0.9, -d.f, 11.4, 0.5, 0.6, "#2A2540");
        var hh = { x: 0, y: 0, z: -d.f };
        updaters.push(function () { var a = d.amp * Math.sin(simT * d.speed + d.phase); g.rotation.z = a; hh.x = d.x + d.len * Math.sin(a); hh.y = d.y + d.piv - d.len * Math.cos(a); });
        hazards.push(function (p, out) {
          var best = 1e9, py = clamp(hh.y, p.y - PH + 0.3, p.y + PH - 0.3), ex = p.x - hh.x, ey = p.y - hh.y, ez = p.z - hh.z; best = Math.sqrt(ex * ex + (py - hh.y) * (py - hh.y) + ez * ez);
          if (best > 0.85 + PR) return false; var l = Math.sqrt(ex * ex + ez * ez) || 1; out.x = ex / l * 0.5 + Math.cos(simT * d.speed + d.phase) * Math.sign(d.amp) * 0.5; out.z = ez / l * 0.3; return true;
        });
      },
      ball: function (d) {    // boulder rolling toward the runner along a lane
        var m = new T.Mesh(new T.IcosahedronGeometry(d.r, 1), new T.MeshLambertMaterial({ color: d.color || "#E58A2B", flatShading: true })); geos.push(m.geometry); m.castShadow = true; scene.add(m); mats["ball" + Math.random()] = m.material;
        var len = d.f1 - d.f0, b = { x: d.x, y: d.y + d.r, z: 0 };
        updaters.push(function () { var f = d.f1 - ((simT * d.speed + d.phase * len) % len); b.z = -f; m.position.set(b.x, b.y, b.z); m.rotation.x = -f / d.r * -1; });
        hazards.push(function (p, out) {
          var ex = p.x - b.x, ez = p.z - b.z, py = clamp(b.y, p.y - PH, p.y + PH), ey = py - b.y, dd = Math.sqrt(ex * ex + ey * ey + ez * ez);
          if (dd > d.r + PR - 0.05) return false; var l = Math.sqrt(ex * ex + ez * ez) || 1; out.x = ex / l * 0.7; out.z = 0.8; return true;
        });
      },
      // epz-patch:maps (World 2) — a round bumper post: it bounces you away (no stun, no penalty)
      bumper: function (d) {
        var g = new T.Group(); g.position.set(d.x, d.y, -d.f); scene.add(g);
        var body = new T.Mesh(new T.CylinderGeometry(d.r, d.r * 1.08, 1.3, 14), new T.MeshLambertMaterial({ color: d.color || "#E5484D" })); geos.push(body.geometry); mats["bump" + Math.random()] = body.material; body.position.y = 0.65; body.castShadow = true; g.add(body);
        var ring = new T.Mesh(new T.CylinderGeometry(d.r * 1.04, d.r * 1.04, 0.3, 14), new T.MeshLambertMaterial({ color: "#FFFFFF" })); geos.push(ring.geometry); mats["bumpr" + Math.random()] = ring.material; ring.position.y = 0.75; g.add(ring);
        var squash = 0; updaters.push(function (dt) { squash = Math.max(0, squash - dt * 4); g.scale.set(1 + squash * .18, 1 - squash * .15, 1 + squash * .18); });
        hazards.push(function (p, out) {
          if (p.y - PH > d.y + 1.4 || p.y + PH < d.y) return false;
          var ex = p.x - d.x, ez = p.z + d.f, dd = Math.sqrt(ex * ex + ez * ez); if (dd > d.r + PR) return false;
          var l = dd || 1; out.x = ex / l; out.z = ez / l; out.soft = true; squash = 1; return true;
        });
      },
      // epz-patch:maps (World 2) — a cannon at the side of the floor rolls a ball straight across it, again and again
      cannon: function (d) {
        var side = d.side || 1, r = d.r || 0.8, L = 20, m = new T.Mesh(new T.IcosahedronGeometry(r, 1), new T.MeshLambertMaterial({ color: d.color || "#3B4252", flatShading: true })); geos.push(m.geometry); mats["cb" + Math.random()] = m.material; m.castShadow = true; scene.add(m);
        decoBatch.box(side * 6.6, d.y + 1, -d.f, 1.6, 2, 2.2, "#2A2F36"); decoBatch.box(side * 5.9, d.y + 1.1, -d.f, 1.2, 1.1, 1.1, "#1B1B1F"); decoBatch.box(side * 6.6, d.y + .1, -d.f, 2, .3, 2.6, "#5A3A22");
        var b = { x: 0, y: d.y + r, z: -d.f };
        updaters.push(function () { var k = ((simT * d.speed / L) + (d.phase || 0)) % 1; b.x = side * (6 - k * L); m.visible = Math.abs(b.x) < 6.2; m.position.set(b.x, b.y, b.z); m.rotation.z = b.x / r; });
        hazards.push(function (p, out) {
          if (Math.abs(b.x) > 6) return false;
          var ex = p.x - b.x, ez = p.z - b.z, py = clamp(b.y, p.y - PH, p.y + PH), ey = py - b.y; if (Math.sqrt(ex * ex + ey * ey + ez * ez) > r + PR - 0.05) return false;
          out.x = -side * 0.9; out.z = 0.3; return true;
        });
      },
      slider: function (d) {  // wall sliding across the lane. h < 1.1 can be jumped over.
        var m = dynBox(d.w, d.h, 0.9, d.color || "#7C5CFA"), s = mkSolid(0, 1, 0, 1, 0, 1, { mesh: m, kind: "slider", hurt: true });
        var upd = function () {
          var nx = d.fn ? d.fn(simT) : d.cx + d.amp * Math.sin(simT * d.speed + d.phase), ox = s.cx, oy = s.cy, oz = s.cz;
          setBox(s, nx, d.y + d.h / 2, -d.f, d.w / 2, d.h / 2, 0.45); s.dx = s.cx - ox; s.dy = 0; s.dz = 0; s.vx = s.dx / Math.max(1 / 240, lastDt); if (ox === 0 && oz === 0) { s.dx = 0; s.vx = 0; } m.position.set(nx, d.y + d.h / 2, -d.f);
        };
        updaters.push(upd); upd(); dyn.push(s); return s;
      },
      // ---- epz-patch:maps building blocks -------------------------------------------------------------
      // conveyor floor: carries you along (vf forward, vx sideways, units per second); the stripes scroll
      belt: function (d) {
        var c = document.createElement("canvas"); c.width = 32; c.height = 32; var g = c.getContext("2d"); g.fillStyle = d.color || "#3B4252"; g.fillRect(0, 0, 32, 32); g.fillStyle = d.stripe || "#F2B632";
        for (var i = 0; i < 2; i++) { g.beginPath(); g.moveTo(4, 14 + i * 16); g.lineTo(16, 4 + i * 16); g.lineTo(28, 14 + i * 16); g.lineTo(28, 18 + i * 16); g.lineTo(16, 8 + i * 16); g.lineTo(4, 18 + i * 16); g.fill(); }
        var t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.NearestFilter; t.colorSpace = T.SRGBColorSpace; texs.push(t);
        var w = d.x1 - d.x0, len = d.f1 - d.f0, th = d.th || 1, ang = Math.atan2(-(d.vx || 0), d.vf || 0); t.repeat.set(w / 2, len / 2); t.center.set(.5, .5); t.rotation = ang;
        var topM = new T.MeshLambertMaterial({ map: t }); mats["belt" + Math.random()] = topM;
        // a stock box: it has one group per face, which this 6-material mesh needs (the merged boxGeo box has none, so the belt drew nothing);
        // white vertex colours because the side materials use vertexColors
        var bg = new T.BoxGeometry(w, th, len); bg.setAttribute("color", new T.Float32BufferAttribute(new Array(bg.attributes.position.count * 3).fill(1), 3)); geos.push(bg);
        var m = new T.Mesh(bg, [matFor("#2A2F36"), matFor("#2A2F36"), topM, matFor("#2A2F36"), matFor("#2A2F36"), matFor("#2A2F36")]); m.position.set((d.x0 + d.x1) / 2, d.top - th / 2, -(d.f0 + d.f1) / 2); m.receiveShadow = true; scene.add(m);
        var s = mkSolid(d.x0, d.x1, d.top - th, d.top, -d.f1, -d.f0, { belt: [d.vx || 0, -(d.vf || 0)] }); solids.push(s); gridAdd(s);
        var sp = Math.hypot(d.vx || 0, d.vf || 0) / 2; updaters.push(function (dt) { t.offset.y -= sp * dt * (s.rev || 1); });   /* s.rev: a reversing belt runs the arrows the other way */
        return s;
      },
      // slippery floor: little grip, you keep sliding
      ice: function (x0, x1, f0, f1, top, th, color) { var s = B.block(x0, x1, f0, f1, top - (th || 1), top, color || "#BFE8F5"); s.ice = true; B.deco(x0 + .2, x1 - .2, f0 + .2, f1 - .2, top, top + .02, "#E8F8FF"); return s; },
      // spinning disc: a square floor whose top turns and carries you round (w = turns per second x 2pi)
      spin: function (d) {
        var r = d.r, s = B.block(d.x - r, d.x + r, d.f - r, d.f + r, (d.y || 0) - .8, d.y || 0, d.base || "#2A2F36"); s.spin = { cx: d.x, cz: -d.f, w: d.w };
        var gr = new T.Group(); gr.position.set(d.x, (d.y || 0) + .06, -d.f); scene.add(gr);
        var top = dynBox(r * 2 - .1, .12, r * 2 - .1, d.color || "#27C3C3"); scene.remove(top); gr.add(top);
        [0, 1].forEach(function (k) { var st = dynBox(r * 1.9, .14, .35, d.stripe || "#FFFFFF"); scene.remove(st); st.rotation.y = k * Math.PI / 2; gr.add(st); });
        updaters.push(function () { gr.rotation.y = -simT * d.w; });
        return s;
      },
      // wind zone: pushes you sideways (fx) or back (fb) while you are inside it; fans and streaks show it
      wind: function (d) {
        zones.push({ x0: d.x0, x1: d.x1, z0: -d.f1, z1: -d.f0, y0: d.y0 === undefined ? -3 : d.y0, y1: d.y1 === undefined ? 8 : d.y1, fx: d.fx || 0, fz: d.fb || 0, on: d.on || null });
        var side = (d.fx || 0) > 0 ? d.x0 - 1.2 : d.x1 + 1.2, fan = new T.Group(); fan.position.set(side, 1.6 + (d.y0 || 0), -(d.f0 + d.f1) / 2); scene.add(fan);
        var hub = dynBox(.4, 2.6, 2.6, "#2A2F36"); scene.remove(hub); fan.add(hub);
        var blades = new T.Group(); fan.add(blades); [0, 1].forEach(function (k) { var b = dynBox(.12, 2.4, .4, d.color || "#D9DDE2"); scene.remove(b); b.rotation.x = k * Math.PI / 2; blades.add(b); });
        updaters.push(function (dt) { var live = !d.on || d.on(simT); blades.rotation.x += dt * (live ? 18 : 2); });
      },
      // ---- epz-patch:obstacles (stage 2) -----------------------------------------------------------------
      // wrecking ball: a heavy ball on a chain swinging ALONG the course; it is low (and dangerous) only at the bottom of its swing
      wreck: function (d) {   // d: { x, y, f, piv, len, r, amp, speed, phase, color }
        var g = new T.Group(); g.position.set(d.x, d.y + d.piv, -d.f); scene.add(g);
        var n = Math.max(3, Math.round(d.len / 0.8));
        for (var i = 0; i < n; i++) { var lk = dynBox(0.22, d.len / n * 0.8, 0.22, "#3B4252"); scene.remove(lk); lk.position.y = -(i + 0.5) * d.len / n; g.add(lk); }
        var ball = new T.Mesh(new T.DodecahedronGeometry(d.r, 0), new T.MeshLambertMaterial({ color: d.color || "#2A2F36", flatShading: true })); geos.push(ball.geometry); mats["wr" + Math.random()] = ball.material; ball.castShadow = true; ball.position.y = -d.len; g.add(ball);
        var band = dynBox(d.r * 2.05, 0.32, d.r * 2.05, "#F2B632"); scene.remove(band); band.position.y = -d.len; g.add(band);
        decoBatch.box(d.x, d.y + d.piv + 0.4, -d.f, 0.9, 0.8, 0.9, "#2A2540"); decoBatch.box(d.x, d.y + d.piv + 0.9, -d.f, 11.4, 0.5, 0.6, "#2A2540");
        decoBatch.box(-5.4, d.y + d.piv / 2 + 0.4, -d.f, 0.6, d.piv + 0.8, 0.6, "#2A2540"); decoBatch.box(5.4, d.y + d.piv / 2 + 0.4, -d.f, 0.6, d.piv + 0.8, 0.6, "#2A2540");
        var b = { y: 0, z: 0, dir: 1 };
        updaters.push(function () { var ph = simT * d.speed + d.phase, a = d.amp * Math.sin(ph); g.rotation.x = -a; b.y = d.y + d.piv - d.len * Math.cos(a); b.z = -d.f + d.len * Math.sin(a); b.dir = Math.cos(ph) * d.amp >= 0 ? 1 : -1; });
        hazards.push(function (p, out) {
          var ex = p.x - d.x, ez = p.z - b.z, ey = clamp(b.y, p.y - PH, p.y + PH) - b.y; if (Math.sqrt(ex * ex + ey * ey + ez * ez) > d.r + PR) return false;
          out.x = ex * 0.25; out.z = b.dir; out.f = 14; return true;   // knocked the way the ball is swinging
        });
      },
      // crusher: a heavy press over the floor: it waits up high, shakes (and its shadow turns red), slams down, rests, and rises again
      crusher: function (d) {   // d: { x, f, y, w, d, h, period, phase, color }
        var per = d.period, top = d.y + d.h, head = new T.Group(); scene.add(head);
        var hb = dynBox(d.w, 1.2, d.d, d.color || "#5B6670"); scene.remove(hb); hb.position.y = 0.6; head.add(hb);
        var st = dynBox(d.w + 0.06, 0.26, d.d + 0.06, "#F2B632"); scene.remove(st); st.position.y = 0.3; head.add(st);
        if (!d.bare) { var rod = dynBox(0.7, 30, 0.7, "#2A2F36"); scene.remove(rod); rod.position.y = 1.2 + 15; head.add(rod); }   /* d.bare: no rod or cap (arena crushers hang free so they do not hide the view) */
        var shm = new T.MeshBasicMaterial({ color: "#E5484D", transparent: true, opacity: 0, depthWrite: false }); mats["crs" + Math.random()] = shm;
        var shadow = new T.Mesh(boxGeo(d.w, 0.04, d.d), shm); shadow.position.set(d.x, d.y + 0.04, -d.f); scene.add(shadow);
        if (!d.bare) decoBatch.box(d.x, top + 2.6, -d.f, d.w + 0.8, 0.8, d.d + 0.8, "#2A2540");
        // d.manual: it waits until the map fires it (arenas), with a longer warning (d.warn seconds); otherwise it runs on its own period
        var c = { yb: top, live: false, fired: -1, e: -1 }, W = d.manual ? (d.warn || 1.1) : 0.6;
        updaters.push(function () {
          var e, yb;
          if (d.manual) { e = c.fired >= 0 ? simT - c.fired : -1; if (e > W + 1.0) { c.fired = -1; e = -1; } }
          else e = (simT + d.phase) % per - (per - 1.6);
          c.e = e;
          if (e < 0 || e >= W + 1.0) { yb = top; c.live = false; shm.opacity = 0; head.position.x = d.x; c.thud = false; }
          else if (e < W) { yb = top; c.live = false; shm.opacity = 0.25 + 0.25 * Math.sin(simT * 40); head.position.x = d.x + Math.sin(simT * 70) * 0.06; }   // warning
          else if (e < W + 0.15) { yb = top - (top - d.y) * (e - W) / 0.15; c.live = true; shm.opacity = 0.5; }   // slam
          else if (e < W + 0.6) { yb = d.y; c.live = true; shm.opacity = 0.3; if (S && !c.thud) { c.thud = true; if (Math.abs(S.z + d.f) < 18) burst(d.x, d.y + 0.2, -d.f, 8, ["#D9DDE2", "#FFFFFF"], 3, 0.2, 0.5, 2); } }
          else { yb = d.y + (top - d.y) * (e - W - 0.6) / 0.4; c.live = false; shm.opacity = 0; }
          c.yb = yb; head.position.set(head.position.x, yb, -d.f);
        });
        dangers.push({ x0: d.x - d.w / 2, x1: d.x + d.w / 2, z0: -d.f - d.d / 2, z1: -d.f + d.d / 2, act: function () { return c.e >= 0 && c.e < W + 0.6; } });
        hazards.push(function (p, out) {
          if (!c.live || p.x + PR < d.x - d.w / 2 || p.x - PR > d.x + d.w / 2 || p.z + PR < -d.f - d.d / 2 || p.z - PR > -d.f + d.d / 2) return false;
          if (p.y + PH < c.yb || p.y - PH > c.yb + 1.2) return false;
          // thrown toward the middle (of the course, or of an arena centred on d.cx, d.cf), never over the rail
          if (d.cf !== undefined) { out.x = d.cx - p.x; out.z = -d.cf - p.z; if (Math.abs(out.x) + Math.abs(out.z) < 0.5) { out.x = 1; out.z = 0; } if (d.away) { out.x = -out.x; out.z = -out.z; } }   /* d.away: an arena crusher throws you outward, toward the edge */
          else { out.x = d.x ? -Math.sign(d.x) : (p.x >= d.x ? 1 : -1); out.z = 0.35; }
          out.f = d.force || 9; return true;
        });
        return { fire: function () { if (c.fired < 0) c.fired = simT; }, busy: function () { return c.fired >= 0; } };
      },
      // collapsing bridge: once you step on it, the planks drop one after another from the start: keep running
      collapse: function (d) {   // d: { x, y, f0, n, w, seg, delay, color, color2 }
        var pl = [], st = { on: false, t: 0 };
        for (var i = 0; i < d.n; i++) {
          var fc = d.f0 + (i + 0.5) * d.seg, m = dynBox(d.w, 0.5, d.seg - 0.1, i % 2 ? (d.color2 || "#CFA96B") : (d.color || "#E8C98F"));
          var s = mkSolid(d.x - d.w / 2, d.x + d.w / 2, d.y - 0.5, d.y, -fc - d.seg / 2, -fc + d.seg / 2, { mesh: m, kind: "plank" }); m.position.set(d.x, d.y - 0.25, -fc); gridAdd(s); solids.push(s); pl.push({ s: s, m: m, fc: fc });
        }
        function reset() { st.on = false; pl.forEach(function (q) { q.s.on = true; q.m.visible = true; q.m.rotation.set(0, 0, 0); q.m.position.set(d.x, d.y - 0.25, -q.fc); }); }
        updaters.push(function (dt) {
          if (!st.on) { if (pl.some(function (q) { return anyOn(q.s); })) { st.on = true; st.t = 0; } return; }
          st.t += dt;
          pl.forEach(function (q, i) {
            var lt = st.t - i * d.delay;
            if (lt < 0) return;
            if (lt < 0.5) { q.m.position.x = d.x + (Math.random() - 0.5) * 0.08; q.m.rotation.z = Math.sin(lt * 50) * 0.02; return; }
            q.s.on = false; var ft = lt - 0.5; q.m.position.y = d.y - 0.25 - 15 * ft * ft; q.m.rotation.x = ft * (i % 2 ? 0.9 : -0.9); q.m.visible = ft < 2.2;
          });
          if (st.t > d.n * d.delay + 3.5) reset();
        });
      },
      // big wheel: level platforms going round a wheel that turns along the course; ride one up and step off at the top
      wheel: function (d) {   // d: { x, f, yc, R, n, w (rad/s), pw, pd, color, color2 }
        var g = new T.Group(); g.position.set(d.x, d.yc, -d.f); scene.add(g);
        var hub = dynBox(1.6, 1.6, 1.6, "#2A2F36"); scene.remove(hub); g.add(hub);
        // spokes on both sides of the platforms (never through them), an axle, and a stand on each side
        [-1, 1].forEach(function (sd) { for (var k = 0; k < d.n; k++) { var sp = dynBox(0.3, d.R * 2, 0.3, d.spoke || "#9AA4AE"); scene.remove(sp); sp.position.x = sd * (d.pw / 2 + 0.35); sp.rotation.x = k * Math.PI / d.n; g.add(sp); } });
        hub.scale.set((d.pw + 1.2) / 1.6, 0.5, 0.5);
        [-1, 1].forEach(function (sd) { decoBatch.box(d.x + sd * (d.pw / 2 + 0.9), d.yc - (d.R + 6) / 2, -d.f, 0.6, d.R + 6, 0.8, "#2A2540"); });
        updaters.push(function () { g.rotation.x = -(simT * d.w); });
        for (var i = 0; i < d.n; i++) (function (ph) {
          B.mover({ x: d.x, y: d.yc, f: d.f, w: d.pw, d: d.pd, th: 0.6, color: ph % 2 ? (d.color2 || "#FFB454") : (d.color || "#27C3C3"),
            fn: function (t) { var a = t * d.w + ph; return [d.x, d.f - d.R * Math.sin(a), d.yc - d.R * Math.cos(a)]; } });
        })(i * Math.PI * 2 / d.n);
      },
      // spinning log: a round log that turns all the time; its top carries you (back toward the start when it lies across the course,
      // sideways off the edge when it lies along it)
      roller: function (d) {   // d: { x, y (top), f, len, r, v, axis: "x" (across) | "z" (along), color }
        var across = d.axis !== "z", cg = new T.CylinderGeometry(d.r, d.r, d.len, 12), g = new T.Group(); geos.push(cg);
        var cyl = new T.Mesh(cg, new T.MeshLambertMaterial({ color: d.color || "#B07A45", flatShading: true })); mats["rl" + Math.random()] = cyl.material; cyl.castShadow = true; cyl.receiveShadow = true; g.add(cyl);
        for (var k = 0; k < 4; k++) { var sb = dynBox(0.3, d.len + 0.04, 0.3, "#F2B632"); scene.remove(sb); var a = k * Math.PI / 2; sb.position.set(Math.cos(a) * (d.r - 0.1), 0, Math.sin(a) * (d.r - 0.1)); g.add(sb); }
        var holder = new T.Group(); holder.add(g); holder.position.set(d.x, d.y - d.r, -d.f); scene.add(holder);
        if (across) holder.rotation.z = Math.PI / 2; else holder.rotation.x = Math.PI / 2;
        var hw = d.r * 0.8, s = across ? mkSolid(d.x - d.len / 2, d.x + d.len / 2, d.y - d.r * 2, d.y, -d.f - hw, -d.f + hw) : mkSolid(d.x - hw, d.x + hw, d.y - d.r * 2, d.y, -d.f - d.len / 2, -d.f + d.len / 2);
        s.belt = across ? [0, d.v] : [d.v, 0]; solids.push(s); gridAdd(s);
        var w = d.v / d.r; updaters.push(function () { g.rotation.y += lastDt * w * (across ? -1 : 1); });
        return s;
      },
      // timed laser: a beam across the floor that blinks as a warning, then switches on; touching it bounces you back (no stun, no penalty)
      laser: function (d) {   // d: { f, y, y0, y1, period, on, phase, color }
        var y0 = d.y + d.y0, y1 = d.y + d.y1, bm = new T.MeshBasicMaterial({ color: d.color || "#FF3B5C", transparent: true, opacity: 0.85 }); mats["lz" + Math.random()] = bm;
        var beams = [], nb = Math.max(1, Math.round((d.y1 - d.y0) / 0.45));
        for (var i = 0; i < nb; i++) { var m = new T.Mesh(boxGeo(10, 0.1, 0.1), bm); m.position.set(0, y0 + (nb === 1 ? (y1 - y0) / 2 : i * (y1 - y0) / (nb - 1)), -d.f); scene.add(m); beams.push(m); }
        [-1, 1].forEach(function (sd) { decoBatch.box(sd * 5.3, d.y + (d.y1 + 0.4) / 2, -d.f, 0.6, d.y1 + 0.4, 0.6, "#2A2F36"); decoBatch.box(sd * 5.05, y0 + (y1 - y0) / 2, -d.f, 0.12, y1 - y0 + 0.2, 0.3, "#FF8FA3", 0); });
        var L = { on: false, warn: false };
        dangers.push({ x0: -5, x1: 5, z0: -d.f - 0.5, z1: -d.f + 0.5, low: d.y1 < 1, act: function () { return L.on || L.warn; } });
        updaters.push(function () {
          var t = (simT + d.phase) % d.period, warn = t > d.period - 0.6; L.on = t < d.on; L.warn = warn;
          var vis = L.on || (warn && Math.floor(t * 10) % 2 === 0); bm.opacity = L.on ? 0.85 : 0.3;
          beams.forEach(function (m) { m.visible = vis; m.scale.y = m.scale.z = L.on ? 1 + Math.sin(simT * 30) * 0.15 : 0.6; });
        });
        hazards.push(function (p, out) {
          if (!L.on || Math.abs(p.z + d.f) > PR + 0.1 || p.y + PH < y0 - 0.05 || p.y - PH > y1 + 0.05) return false;
          out.x = 0; out.z = 1; out.back = true; return true;
        });
      },
      // bounce floor: a springy floor that throws you up every time you land on it (higher if you hold jump)
      bounce: function (d) {   // d: { x0, x1, f0, f1, top, color }
        var s = B.block(d.x0, d.x1, d.f0, d.f1, d.top - 0.6, d.top, d.color || "#FF6FB5"); s.bounce = true;
        for (var f = d.f0 + 0.6; f < d.f1 - 0.4; f += 1.2) B.deco(d.x0 + 0.3, d.x1 - 0.3, f, f + 0.4, d.top, d.top + 0.03, "#FFFFFF");
        return s;
      },
      // updraft: a fan in the floor blowing straight up; stand over it to float up to a higher floor
      updraft: function (d) {   // d: { x, f, y, hw, hd, top, fy, vmax }
        zones.push({ x0: d.x - d.hw, x1: d.x + d.hw, z0: -d.f - d.hd, z1: -d.f + d.hd, y0: d.y - 1, y1: d.top, fx: 0, fz: 0, fy: d.fy || 52, vmax: d.vmax || 9 });
        B.block(d.x - d.hw, d.x + d.hw, d.f - d.hd, d.f + d.hd, d.y - 0.6, d.y, "#2A2F36");
        for (var k = -2; k <= 2; k++) B.deco(d.x - d.hw + 0.2, d.x + d.hw - 0.2, d.f + k * d.hd / 2.6 - 0.1, d.f + k * d.hd / 2.6 + 0.1, d.y, d.y + 0.04, "#9AA4AE");
        var blades = new T.Group(); blades.position.set(d.x, d.y - 0.3, -d.f); scene.add(blades);
        [0, 1].forEach(function (k) { var bl = dynBox(d.hw * 1.8, 0.1, 0.4, "#D9DDE2"); scene.remove(bl); bl.rotation.y = k * Math.PI / 2; blades.add(bl); });
        var acc = 0; updaters.push(function (dt) {
          blades.rotation.y += dt * 16; acc += dt;
          if (acc > 0.12 && S && Math.abs(S.z + d.f) < 40) { acc = 0; spawn(d.x + (Math.random() - 0.5) * d.hw * 1.6, d.y + 0.2, -d.f + (Math.random() - 0.5) * d.hd * 1.6, 0, 7 + Math.random() * 3, 0, 0.12, "#FFFFFF", (d.top - d.y) / 8, 0); }
        });
      },
      // ---- epz-patch:arenas (stage 3) -------------------------------------------------------------------
      raceTime: function () { return R ? R.rawMs / 1000 : 0; },   // seconds since GO (0 before the race starts)
      alert: function (title, sub) { if (state === "race") { banner("bad", title, sub || "", 1.3); sfx.wrong(); } },   // a special event: one second of warning
      tick: function (fn) { updaters.push(function (dt) { fn(R ? R.rawMs / 1000 : 0, dt); }); },   // a map's own timeline (arena waves)
      // ---- epz-patch:events (stage 6): special events on the new race maps. Each one gives one second of warning:
      // its lamps blink and, when you are near, a beep sounds.
      warnLamp: function (x, y, f, color) {   /* a warning lamp: returns on(true|false) */
        B.deco(x - 0.12, x + 0.12, f - 0.12, f + 0.12, y, y + 2.6, "#2A2F36");
        var mat = new T.MeshLambertMaterial({ color: color || "#E5484D", emissive: color || "#E5484D", emissiveIntensity: 0.1 }); mats["lamp" + Math.random()] = mat;
        var m = new T.Mesh(new T.BoxGeometry(0.55, 0.55, 0.55), mat); geos.push(m.geometry); m.position.set(x, y + 2.85, -f); scene.add(m);
        return function (on) { mat.emissiveIntensity = on ? 1.2 : 0.1; };
      },
      // reversing conveyor: d like belt plus period (seconds each way); lamps on both sides blink for the last second before it turns
      revbelt: function (d) {
        var s = B.belt(d), base = s.belt.slice(), per = d.period || 6, warned = -1, cy = d.top;
        var L = [B.warnLamp(d.x0 - 1, cy, d.f0 + 1, "#F2B632"), B.warnLamp(d.x1 + 1, cy, d.f0 + 1, "#F2B632"), B.warnLamp(d.x0 - 1, cy, d.f1 - 1, "#F2B632"), B.warnLamp(d.x1 + 1, cy, d.f1 - 1, "#F2B632")];
        updaters.push(function () {
          var t = simT + (d.phase || 0), k = Math.floor(t / per), left = per - (t - k * per), sign = k % 2 ? -1 : 1, warn = left < 1;
          s.rev = sign; s.belt[0] = base[0] * sign; s.belt[1] = base[1] * sign;
          var on = warn && Math.floor(left * 8) % 2 === 0; L.forEach(function (fn) { fn(on); });
          if (warn && warned !== k) { warned = k; if (state === "race" && -p.z > d.f0 - 30 && -p.z < d.f1 + 4) sfx.beep(false); }
        });
        return s;
      },
      // crossing cart: a heavy cart runs across the course on rails every period seconds (cross = seconds to cross); it knocks you over.
      // Lamps at the crossing blink for one second before it comes.
      cart: function (d) {
        var per = d.period || 7, cross = d.cross || 2.8, ph = d.phase || 0, warned = -1, y = d.y, w = d.w || 4;
        var pos = function (t) { var c = (t + ph) % per; return c < cross ? -19 + 38 * c / cross : -26; };
        [-0.7, 0.7].forEach(function (o2) { B.deco(-14, 14, d.f + o2 - 0.12, d.f + o2 + 0.12, y, y + 0.06, "#5B6670"); });
        for (var x = -13; x <= 13; x += 2) B.deco(x - 0.3, x + 0.3, d.f - 1, d.f + 1, y, y + 0.04, "#8A6A4A");
        var L = [B.warnLamp(-6.4, y, d.f - 1.6, "#E5484D"), B.warnLamp(6.4, y, d.f - 1.6, "#E5484D")];
        var s = B.slider({ fn: pos, w: w, h: d.h || 1.9, y: y, f: d.f, color: d.color || "#E8590C" });
        var top = dynBox(w * 0.8, 0.5, 0.7, "#13232F"); updaters.push(function () { top.position.set(s.cx, y + (d.h || 1.9) + 0.25, -d.f); });
        updaters.push(function () {
          var t = simT + ph, k = Math.floor(t / per), left = per - (t - k * per), warn = left < 1;
          var on = warn && Math.floor(left * 8) % 2 === 0; L.forEach(function (fn) { fn(on); });
          if (warn && warned !== k) { warned = k; if (state === "race" && Math.abs(-p.z - d.f) < 30) sfx.beep(true); }
        });
        return s;
      },
      // timed shortcut: a bridge (x0..x1, f0..f1, top y) that is out for open seconds of every period; lamps blink green for the second
      // before it opens and red for the second before it slides away (stand on it then and you fall)
      shortcut: function (d) {
        var per = d.period || 11, open = d.open || 5, ph = d.phase || 0, w = d.x1 - d.x0, len = d.f1 - d.f0, th = 0.8, warned = -1;
        var m = dynBox(w, th, len, d.color || "#3DDC84"), s = mkSolid(d.x0, d.x1, d.y - th, d.y, -d.f1, -d.f0, { mesh: m, kind: "shortcut" }); solids.push(s); gridAdd(s);
        var L = [B.warnLamp(d.x1 + 0.6, d.y, d.f0 - 1, "#3DDC84"), B.warnLamp(d.x1 + 0.6, d.y, d.f1 + 1, "#3DDC84")];
        var mat = new T.MeshLambertMaterial({ color: "#E5484D", emissive: "#E5484D", emissiveIntensity: 0.1 }); mats["sc" + Math.random()] = mat;
        var red = new T.Mesh(new T.BoxGeometry(0.4, 0.4, 0.4), mat); geos.push(red.geometry); red.position.set(d.x1 + 0.6, d.y + 3.4, -(d.f0 - 1)); scene.add(red);
        var slide = 0;
        updaters.push(function (dt) {
          var c = (simT + ph) % per, isOpen = c < open, k = Math.floor((simT + ph) / per);
          var toOpen = per - c, toClose = open - c, warnOpen = !isOpen && toOpen < 1, warnClose = isOpen && toClose < 1;
          s.on = isOpen; slide = damp(slide, isOpen ? 0 : 1, 10, dt); m.position.set((d.x0 + d.x1) / 2 + slide * (d.slideX || -w), d.y - th / 2 - slide * 0.6, -(d.f0 + d.f1) / 2);
          if (warnClose && Math.floor(toClose * 8) % 2 === 0) m.position.x += (Math.random() - 0.5) * 0.08;
          var bl = function (on) { return on && Math.floor((warnOpen ? toOpen : toClose) * 8) % 2 === 0; };
          L.forEach(function (fn) { fn(isOpen && !warnClose || bl(warnOpen)); }); mat.emissiveIntensity = bl(warnClose) ? 1.2 : 0.1;
          var key = k * 2 + (warnClose ? 1 : 0); if ((warnOpen || warnClose) && warned !== key) { warned = key; if (state === "race" && -p.z > d.f0 - 25 && -p.z < d.f1) sfx.beep(warnOpen); }
        });
        return s;
      },
      spawn: function (x, y, f) { spawns.push({ x: x, y: y, z: -f }); },   // start spots for the bots
      // spin bar: a bar turning round a post, low enough to jump; d.wfn(t) gives its turn speed at race time t, d.from when it rises up
      spinbar: function (d) {   // d: { x, f, y, len, h, wfn, from, phase, color }
        var g = new T.Group(); g.position.set(d.x, d.y, -d.f); scene.add(g);
        var arm = new T.Group(), hh = d.h === undefined ? 0.5 : d.h; g.add(arm);
        var bar = dynBox(d.len * 2, 0.5, 0.5, d.color || "#E5484D"); scene.remove(bar); bar.position.y = hh; arm.add(bar);
        [-1, 1].forEach(function (k) { var cap = dynBox(0.9, 0.62, 0.62, "#FFFFFF"); scene.remove(cap); cap.position.set(k * (d.len - 0.45), hh, 0); arm.add(cap); });
        B.block(d.x - 0.6, d.x + 0.6, d.f - 0.6, d.f + 0.6, d.y, d.y + 1.6, "#2A2540");
        var hz = { a: d.phase || 0, live: !d.from, rise: d.from ? 0 : 1, w: 0, x: d.x, z: -d.f, y: d.y, len: d.len }; sweeps.push(hz);
        updaters.push(function (dt) {
          var t = R ? R.rawMs / 1000 : 0;
          if (!hz.live && t >= d.from) hz.live = true;
          hz.rise = hz.live ? Math.min(1, hz.rise + dt * 1.5) : 0; arm.scale.set(hz.rise || 0.001, hz.rise || 0.001, hz.rise || 0.001);
          hz.w = hz.live ? (d.wfn ? d.wfn(t) : 1) : 0; hz.a += hz.w * dt; arm.rotation.y = -hz.a;
        });
        hazards.push(function (p, out) {
          if (hz.rise < 0.9 || p.y - PH > d.y + hh + 0.4 || p.y + PH < d.y + hh - 0.4) return false;
          var dx = Math.cos(hz.a), dz = Math.sin(hz.a), rx = p.x - d.x, rz = p.z + d.f, t = clamp(rx * dx + rz * dz, -d.len, d.len);
          var ex = p.x - (d.x + dx * t), ez = p.z - (-d.f + dz * t), dd = Math.sqrt(ex * ex + ez * ez); if (dd > PR + 0.28) return false;
          var l = dd || 1, w = d.wfn ? Math.sign(d.wfn(R ? R.rawMs / 1000 : 0)) || 1 : 1; out.x = ex / l * 0.6 + (-dz) * w * 0.4; out.z = ez / l * 0.6 + dx * w * 0.4; out.f = d.force || 10; return true;
        });
        return hz;
      },
      // drop tile: an arena floor tile that shakes, then falls away for good at race time d.at
      droptile: function (d) {   // d: { x, f, y, w, d, th, at, color }
        var th = d.th || 1, m = dynBox(d.w - 0.06, th, d.d - 0.06, d.color || "#D9DDE2"), s = mkSolid(d.x - d.w / 2, d.x + d.w / 2, d.y - th, d.y, -d.f - d.d / 2, -d.f + d.d / 2, { mesh: m, kind: "drop" });
        m.position.set(d.x, d.y - th / 2, -d.f); gridAdd(s); solids.push(s); var fy = 0;
        dangers.push({ x0: d.x - d.w / 2, x1: d.x + d.w / 2, z0: -d.f - d.d / 2, z1: -d.f + d.d / 2, drop: true, act: function () { var t = R ? R.rawMs / 1000 : 0; return t > d.at - 2.2 && s.on; } });
        updaters.push(function (dt) {
          var t = R ? R.rawMs / 1000 : 0;
          if (t < d.at - 1.5) return;
          if (t < d.at) { m.position.x = d.x + (Math.random() - 0.5) * 0.08; m.position.y = d.y - th / 2 - (Math.floor(t * 8) % 2 ? 0.05 : 0); return; }
          if (s.on) { s.on = false; fy = 0; } fy -= 30 * dt; m.position.y += fy * dt; m.rotation.x += dt; if (m.position.y < d.y - 40) m.visible = false;
        });
        return s;
      },
      coin: function (x, y, f) { coins.push({ x: x, y: y, z: -f, got: false }); },
      coinLine: function (x0, y0, f0, x1, y1, f1, n) { for (var i = 0; i < n; i++) { var t = n === 1 ? 0 : i / (n - 1); B.coin(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, f0 + (f1 - f0) * t); } },
      checkpoint: function (f, x, y) { checkpoints.push({ f: f, x: x || 0, y: y, z: -f }); },
      gate: function (f, top) { gates.push({ f: f, top: top, idx: gates.length }); return gates[gates.length - 1]; },
      // ---- epz-patch:kart (stage 4): kart track pieces ----------------------------------------------------------------
      // answer lanes: the road splits into three lanes under answer signs; drive through the right one (the road is centred on x = 0 there)
      // ---- epz-patch:sky (stage 5): sky course pieces ------------------------------------------------------------------
      // answer rings: three rings side by side (x = -4.4, 0, 4.4) with their centres at height y; the question board above
      ringgate: function (f, y) { gates.push({ f: f, top: y - 2, ry: y, idx: gates.length, rings: true }); return gates[gates.length - 1]; },
      // a fan on a small floating platform: a column of rising air above it (up to y1)
      skyfan: function (d) {   /* named skyfan, not updraft: the runner's updraft (stage 2) has that name */
        var w = d.w || 4, y = d.y;
        lifts.push({ x0: d.x - w / 2, x1: d.x + w / 2, z0: -d.f - w / 2, z1: -d.f + w / 2, y0: y, y1: d.y1 || y + 14, v: d.v || 9 });
        B.block(d.x - w / 2 - 0.4, d.x + w / 2 + 0.4, d.f - w / 2 - 0.4, d.f + w / 2 + 0.4, y - 0.8, y, "#5B6670", true);
        var fan = new T.Group(); fan.position.set(d.x, y + 0.2, -d.f); scene.add(fan);
        var hub = dynBox(0.6, 0.3, 0.6, "#2A2F36"); scene.remove(hub); fan.add(hub);
        [0, 1].forEach(function (k) { var bl = dynBox(w * 0.85, 0.08, 0.45, "#D9DDE2"); scene.remove(bl); bl.rotation.y = k * Math.PI / 2; fan.add(bl); });
        var pt = 0; updaters.push(function (dt) { fan.rotation.y += dt * 14; pt -= dt; if (pt <= 0 && Math.abs(-d.f - p.z) < 70) { pt = 0.12; spawn(d.x + (Math.random() - 0.5) * w, y + 0.5, -d.f + (Math.random() - 0.5) * w, 0, 7, 0, 0.18, "#FFFFFF", 1.4, -2); } });
      },
      // boost hoop: a green ring in the air; flying through it gives a burst of speed
      hoop: function (x, y, f, r) {
        r = r || 1.8; var m = new T.Mesh(new T.TorusGeometry(r, 0.22, 6, 18), new T.MeshLambertMaterial({ color: "#3DDC84", emissive: "#0B5A33" })); geos.push(m.geometry); mats["hoop" + hoops.length] = m.material;
        m.position.set(x, y, -f); scene.add(m); hoops.push({ x: x, y: y, z: -f, r: r, m: m, got: 0 });
      },
      // a floating island (solid): grass on top, rock underneath; fly over, under or round it
      island: function (x0, x1, f0, f1, top, color) {
        var th = Math.max(1.5, Math.min(4, (x1 - x0) * 0.4));
        B.block(x0, x1, f0, f1, top - 0.7, top, color || "#7FB069");
        B.block(x0 + 0.5, x1 - 0.5, f0 + 0.5, f1 - 0.5, top - 0.7 - th, top - 0.7, "#8A6A4A");
        B.deco(x0 + 1.2, x1 - 1.2, f0 + 1.2, f1 - 1.2, top - 1.4 - th * 1.5, top - 0.7 - th, "#6E5238");
      },
      // a rock spire (solid), from below the course up to top
      spire: function (x, f, top, w, color) { w = w || 2.4; B.block(x - w / 2, x + w / 2, f - w / 2, f + w / 2, -14, top, color || "#8A7F74"); B.deco(x - w / 2 - 0.2, x + w / 2 + 0.2, f - w / 2 - 0.2, f + w / 2 + 0.2, top - 0.5, top + 0.15, "#FFFFFF"); },
      lanegate: function (f, top) { gates.push({ f: f, top: top, idx: gates.length, lanes: true }); return gates[gates.length - 1]; },
      // the road: painted on the ground along a curve (pts: [[f, x], ...], w wide); off the road the grass slows the kart
      kroad: function (d) {
        kpath = { pts: d.pts, w: d.w || 10 }; var y = d.y || 0, w = kpath.w;
        for (var f = d.pts[0][0]; f < d.pts[d.pts.length - 1][0]; f += 1) {
          var cx = roadX(f + 0.5), stripe = Math.floor(f / 2) % 2;
          decoBatch.box(cx, y + 0.02, -(f + 0.5), w, 0.04, 1.02, d.color || "#5B6670");
          [-1, 1].forEach(function (k) { decoBatch.box(cx + k * (w / 2 - 0.3), y + 0.04, -(f + 0.5), 0.6, 0.04, 1.02, stripe ? "#FFFFFF" : (d.edge || "#E5484D")); });
          if (Math.floor(f / 3) % 2 === 0) decoBatch.box(cx, y + 0.04, -(f + 0.5), 0.25, 0.04, 1.02, "#F2F2F2");
        }
      },
      // boost pad: arrows on the road; driving over it gives a burst of speed
      boostpad: function (x, f, y) {
        boosts.push({ x0: x - 1.6, x1: x + 1.6, z0: -f - 1.8, z1: -f + 1.8, y: y });
        decoBatch.box(x, y + 0.05, -f, 3.2, 0.05, 3.6, "#13232F");
        for (var i = 0; i < 3; i++) { decoBatch.box(x - 0.55, y + 0.08, -(f - 1.2 + i * 1.1), 1.1, 0.04, 0.35, "#3DDC84"); decoBatch.box(x + 0.55, y + 0.08, -(f - 1.2 + i * 1.1), 1.1, 0.04, 0.35, "#3DDC84"); decoBatch.box(x, y + 0.08, -(f - 1.35 + i * 1.1), 0.5, 0.04, 0.4, "#9BF2BF"); }
      },
      // traffic cone: a bump (no crash): it pushes you aside, slows you and tips over, then stands up again
      cone: function (x, f, y) {
        var g = new T.Group(); g.position.set(x, y, -f); scene.add(g);
        var c1 = dynBox(0.7, 0.18, 0.7, "#E8590C"); scene.remove(c1); c1.position.y = 0.09; g.add(c1);
        var c2 = dynBox(0.42, 0.5, 0.42, "#FF8A3D"); scene.remove(c2); c2.position.y = 0.43; g.add(c2);
        var c3 = dynBox(0.46, 0.12, 0.46, "#FFFFFF"); scene.remove(c3); c3.position.y = 0.5; g.add(c3);
        var st = { t: 0 };
        updaters.push(function (dt) { if (st.t > 0) { st.t -= dt; g.rotation.x = Math.min(1.4, (2.5 - st.t) * 4) * (st.t > 0.4 ? 1 : st.t / 0.4); } else g.rotation.x = 0; });
        hazards.push(function (p, out) {
          if (st.t > 0 || Math.abs(p.x - x) > 0.35 + (p.r || PR) || Math.abs(p.z + f) > 0.35 + (p.r || PR) || p.y - PH > y + 0.7) return false;
          st.t = 2.5; out.soft = true; out.cone = true; out.x = p.x >= x ? 1 : -1; out.z = 0; return true;
        });
      },
      finish: function (f, top) { finishF = f; B.finishTop = top; },
      start: function (x, y, f) { startPos = { x: x, y: y, z: -f }; },
      palm: function (x, y, f) {
        decoBatch.box(x, y + 1.4, -f, 0.5, 2.8, 0.5, "#8B5E34"); decoBatch.box(x + 0.15, y + 3.0, -f, 0.45, 1.0, 0.45, "#8B5E34");
        [[1.5, 0], [-1.5, 0], [0, 1.5], [0, -1.5]].forEach(function (a) { decoBatch.box(x + 0.3 + a[0], y + 3.7, -f + a[1], a[0] ? 2.2 : 0.7, 0.25, a[1] ? 2.2 : 0.7, "#2E9B4A"); });
      },
      lamp: function (x, y, f) { decoBatch.box(x, y + 1.1, -f, 0.3, 2.2, 0.3, "#3B2E22"); decoBatch.box(x, y + 2.4, -f, 0.7, 0.7, 0.7, "#FFD36B", 0); },
      flag: function (x, y, f, color) { decoBatch.box(x, y + 2, -f, 0.2, 4, 0.2, "#3B2E22"); decoBatch.box(x + 0.75, y + 3.4, -f, 1.3, 0.8, 0.12, color || "#0B7A63", 0); },
      rnd: function () { return Math.random(); }
    };
    var lastDt = 1 / 60;

    /* ---------- build the map ---------- */
    function buildWorld() {
      map.build(B, { gates: questions.length, easy: !!o.easy });
      // question gates (each frame is its own mesh so it can fade; their solids join the static collision grid)
      gates.forEach(function (g, i) { buildGate(g, questions[i] || null); });
      scene.add(batch.mesh(matFor("#FFFFFF"))); scene.add(decoBatch.mesh(matFor("#FFFFFF")));
      // sea far below (falling = splash), sky clouds
      var sea = new T.Mesh(new T.PlaneGeometry(900, 1400), new T.MeshLambertMaterial({ color: ENV.ground || "#2AA7B8", emissive: ENV.glow || "#000000" })); geos.push(sea.geometry); mats.sea = sea.material; sea.rotation.x = -Math.PI / 2; sea.position.set(0, -14.5, -finishF / 2); sea.receiveShadow = false; scene.add(sea);
      var cb = new Batch(); for (var i = 0; i < (ENV.clouds === false ? 0 : 34); i++) { var cx = (Math.random() < 0.5 ? -1 : 1) * (22 + Math.random() * 70), cz = -Math.random() * (finishF + 60), cy = 26 + Math.random() * 22; for (var k = 0; k < 4; k++) cb.box(cx + k * 3 - 4, cy + Math.random(), cz + (Math.random() - 0.5) * 3, 3 + Math.random() * 3, 1.6, 3 + Math.random() * 2, ENV.cloud || "#FFFFFF", 0); }
      if (ENV.stars) for (var st2 = 0; st2 < 160; st2++) { var a2 = Math.random() * 6.283, r2 = 90 + Math.random() * 60; cb.box(Math.cos(a2) * r2, 10 + Math.random() * 80, -Math.random() * (finishF + 80) + Math.sin(a2) * 40, .5, .5, .5, Math.random() < .2 ? "#FFE8A0" : "#FFFFFF", 0); }
      var cm = cb.mesh(new T.MeshLambertMaterial({ color: "#FFFFFF", vertexColors: true, map: null })); cm.castShadow = false; cm.receiveShadow = false; mats.cloud = cm.material; scene.add(cm);
      solids.forEach(function (s) { /* already gridded */ });
      // coins
      coinMesh = new T.InstancedMesh(coinGeo(), new T.MeshLambertMaterial({ color: "#FFC52E", emissive: "#6B4A00" }), Math.max(1, coins.length)); mats.coin = coinMesh.material; coinMesh.castShadow = false; coinMesh.frustumCulled = false; scene.add(coinMesh);
      checkpoints.sort(function (a, b) { return a.f - b.f; });
      // drifting particles of the map's world (leaves, sand, sparks, snow, confetti, bubbles, dust): one instanced mesh around the camera
      if (ENV.fx) {
        var FX = { leaves: [["#7BC043", "#F2B632", "#E8590C"], .22, -1.2, 1.6], sand: [["#E8C98F", "#D9B074"], .12, -.4, 4], sparks: [["#FFD36B", "#FF8A3D"], .12, 2.2, .6],
          snow: [["#FFFFFF", "#E3F2FF"], .16, -1.6, .5], confetti: [["#F2B632", "#27C3C3", "#E5484D", "#8B5CF6"], .18, -1.4, 1.2], bubbles: [["#BFE8F5", "#FFFFFF"], .16, 1.5, .4], dust: [["#C9B89A", "#FFFFFF"], .1, -.2, .8], stars: [["#FFFFFF", "#FFE8A0"], .1, 0, .2] }[ENV.fx] || null;
        if (FX) {
          var NF = Math.round(70 * QCFG[Q].parts) + 10, fm = new T.InstancedMesh(new T.BoxGeometry(FX[1], FX[1], FX[1] * .4), new T.MeshBasicMaterial({ color: "#FFFFFF" }), NF); geos.push(fm.geometry); mats.fx = fm.material; fm.frustumCulled = false;
          var fxP = []; for (var fi = 0; fi < NF; fi++) { fxP.push({ x: (Math.random() - .5) * 40, y: Math.random() * 16, z: -Math.random() * 50, s: Math.random() * 6 }); fm.setColorAt(fi, tmpC.set(FX[0][fi % FX[0].length])); }
          scene.add(fm); ambient = function (dt) {
            for (var i = 0; i < NF; i++) { var q = fxP[i]; q.y += FX[2] * dt; q.x += Math.sin(simT * .7 + q.s) * FX[3] * dt; q.s += dt;
              if (q.y < -2) q.y = 16; if (q.y > 18) q.y = -1; var zz = p.z + q.z + 18; if (zz > p.z + 22) q.z -= 50; if (zz < p.z - 30) q.z += 50;
              tmpO.position.set(p.x + q.x, p.y - 4 + q.y, p.z + q.z + 18); tmpO.rotation.set(q.s, q.s * .7, 0); tmpO.scale.setScalar(1); tmpO.updateMatrix(); fm.setMatrixAt(i, tmpO.matrix); }
            fm.instanceMatrix.needsUpdate = true;
          };
        }
      }
    }
    var ambient = null;
    var coinMesh = null; function coinGeo() { var g = new T.CylinderGeometry(0.36, 0.36, 0.09, 14); g.rotateX(Math.PI / 2); geos.push(g); return g; }

    /* ---------- question gates: three identical doors ---------- */
    var DOORX = [-3.1, 0, 3.1], DW = 2.7, DH = 4.2;
    function wrapText(g, text, maxW, lineH, maxLines) {
      var words = String(text).split(" "), lines = [], cur = "";
      words.forEach(function (w) { var t = cur ? cur + " " + w : w; if (g.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; });
      lines.push(cur); return lines.slice(0, maxLines);
    }
    function doorTexture(idx, text) {
      var c = document.createElement("canvas"); c.width = 192; c.height = 300; var g = c.getContext("2d");
      g.fillStyle = "#B07A45"; g.fillRect(0, 0, 192, 300);
      for (var i = 0; i < 6; i++) { g.fillStyle = i % 2 ? "#A56F3C" : "#BA824C"; g.fillRect(i * 32, 0, 32, 300); g.fillStyle = "rgba(0,0,0,.25)"; g.fillRect(i * 32, 0, 2, 300); }
      g.fillStyle = "#5A3A22"; g.fillRect(0, 0, 192, 12); g.fillRect(0, 288, 192, 12); g.fillRect(0, 0, 12, 300); g.fillRect(180, 0, 12, 300);
      g.fillStyle = "#FFF6E2"; g.beginPath(); g.arc(96, 58, 32, 0, 7); g.fill(); g.strokeStyle = "#5A3A22"; g.lineWidth = 5; g.stroke();
      g.fillStyle = "#2A2540"; g.font = "900 40px system-ui,sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("ABC"[idx], 96, 60);
      g.fillStyle = "rgba(255,246,226,.96)"; g.fillRect(16, 110, 160, 170); g.strokeStyle = "#5A3A22"; g.lineWidth = 4; g.strokeRect(16, 110, 160, 170);
      var fs = 30; g.fillStyle = "#2A2540"; g.textBaseline = "alphabetic"; var lines;
      for (; fs >= 17; fs -= 2) { g.font = "800 " + fs + "px system-ui,sans-serif"; lines = wrapText(g, text, 144, fs * 1.15, 6); if (lines.length * fs * 1.15 <= 150 && String(lines.join(" ")).length >= String(text).length - 1) break; }
      var y0 = 195 - (lines.length - 1) * fs * 0.58 + fs * 0.3; lines.forEach(function (ln, i) { g.fillText(ln, 96, y0 + i * fs * 1.15); });
      var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; texs.push(t); return t;
    }
    function boardTexture(text, label) {
      var c = document.createElement("canvas"); c.width = 1024; c.height = 220; var g = c.getContext("2d");
      g.fillStyle = "#13232F"; g.fillRect(0, 0, 1024, 220); g.strokeStyle = "#F2B632"; g.lineWidth = 10; g.strokeRect(8, 8, 1008, 204);
      g.fillStyle = "#F2B632"; g.font = "900 34px system-ui,sans-serif"; g.textAlign = "left"; g.fillText(label, 36, 56);
      g.fillStyle = "#FFFFFF"; var fs = 56, lines; for (; fs >= 30; fs -= 4) { g.font = "800 " + fs + "px system-ui,sans-serif"; lines = wrapText(g, text, 940, fs * 1.15, 3); if (lines.length * fs * 1.15 <= 140) break; }
      lines.forEach(function (ln, i) { g.fillText(ln, 36, 100 + fs * 0.9 + i * fs * 1.15 - (lines.length > 1 ? 14 : 0)); });
      var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; texs.push(t); return t;
    }
    var woodSide = null, doorGeo = new T.BoxGeometry(1, 1, 1); geos.push(doorGeo);   // a stock box: it has one group per face, which the 6-material door needs
    // ---- answer lanes (epz-patch:kart): three lanes, a sign over each, the question board on top
    var LANEX = [-3.35, 0, 3.35], LANEC = ["#F2B632", "#27C3C3", "#E5484D"], RINGX = [-4.4, 0, 4.4];
    function laneTexture(idx, text) {
      var c = document.createElement("canvas"); c.width = 320; c.height = 200; var g = c.getContext("2d");
      g.fillStyle = LANEC[idx]; g.fillRect(0, 0, 320, 200); g.fillStyle = "#FFF6E2"; g.fillRect(12, 12, 296, 176);
      g.fillStyle = LANEC[idx]; g.beginPath(); g.arc(160, 48, 30, 0, 7); g.fill(); g.strokeStyle = "#13232F"; g.lineWidth = 4; g.stroke();
      g.fillStyle = "#13232F"; g.font = "900 36px system-ui,sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("ABC"[idx], 160, 50);
      var fs = 34, lines; g.textBaseline = "alphabetic";
      for (; fs >= 16; fs -= 2) { g.font = "800 " + fs + "px system-ui,sans-serif"; lines = wrapText(g, text, 280, fs * 1.15, 3); if (lines.length * fs * 1.15 <= 104 && String(lines.join(" ")).length >= String(text).length - 1) break; }
      var y0 = 140 - (lines.length - 1) * fs * 0.58 + fs * 0.3; lines.forEach(function (ln, i) { g.fillText(ln, 160, y0 + i * fs * 1.15); });
      var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; texs.push(t); return t;
    }
    function buildLanes(g, q) {
      var z = -g.f, top = g.top, gb = new Batch(), post = (ENV.gate || [])[0] || "#2A2F36";
      var gblock = function (x0, x1, f0, f1, y0, y1, color, noSolid) { gb.box((x0 + x1) / 2, (y0 + y1) / 2, -(f0 + f1) / 2, x1 - x0, y1 - y0, f1 - f0, color); if (!noSolid) { var so = mkSolid(x0, x1, y0, y1, -f1, -f0); solids.push(so); gridAdd(so); } };
      [-1, 1].forEach(function (k) { gblock(k * 5.2 - 0.4, k * 5.2 + 0.4, g.f - 0.4, g.f + 0.4, top, top + 6.4, post); });
      gblock(-5.6, 5.6, g.f - 0.35, g.f + 0.35, top + 5.6, top + 6.2, post, true);
      // lane dividers: low walls from 12 before the line to 2 after it, with a striped bumper at the front
      [-1.68, 1.68].forEach(function (x) { gblock(x - 0.22, x + 0.22, g.f - 12, g.f + 2, top, top + 0.55, "#FFFFFF"); for (var s = 0; s < 3; s++) gb.box(x, top + 0.3, -(g.f - 12 + 0.25 + s * 0.6), 0.5, 0.62, 0.28, s % 2 ? "#13232F" : "#F2B632"); });
      // each lane painted in its answer colour before the line
      LANEX.forEach(function (x, i) { decoBatch.box(x, top + 0.06, -(g.f - 6), 2.6, 0.04, 9, LANEC[i]); decoBatch.box(x, top + 0.07, -(g.f - 6), 1.6, 0.04, 7.6, "#FFF6E2"); });
      g.frameMat = new T.MeshLambertMaterial({ color: "#FFFFFF", map: blockTex, vertexColors: true }); mats["gate" + g.idx] = g.frameMat;
      scene.add(gb.mesh(g.frameMat)); g.fade = 1; g.boardFade = 1;
      g.sideMat = new T.MeshLambertMaterial({ color: "#2A2F36" }); mats["gside" + g.idx] = g.sideMat;
      g.q = q; g.doors = []; g.signs = []; g.state = "wait"; g.first = -1; g.prepared = false;
      LANEX.forEach(function (x, i) {
        var sm = new T.MeshLambertMaterial({ color: LANEC[i] }); mats["sign" + g.idx + i] = sm;
        var m = new T.Mesh(new T.PlaneGeometry(3.1, 1.95), sm); geos.push(m.geometry); m.position.set(x, top + 4.5, z + 0.4); scene.add(m); g.signs.push(m);
      });
      var boardMat = new T.MeshBasicMaterial({ color: "#13232F" }); mats["board" + g.idx] = boardMat; g.boardMat = boardMat;
      var bm = new T.Mesh(new T.PlaneGeometry(10.4, 2.2), boardMat); geos.push(bm.geometry); bm.position.set(0, top + 7.5, z + 0.4); scene.add(bm); g.board = bm;
    }
    // ---- answer rings (epz-patch:sky): three big rings in the air, an answer sign over each, the question board on top
    function buildRings(g, q) {
      var z = -g.f, y = g.ry, gb = new T.Group(); scene.add(gb);
      g.frameMat = new T.MeshLambertMaterial({ color: "#FFFFFF" }); mats["gate" + g.idx] = g.frameMat;
      g.sideMat = new T.MeshLambertMaterial({ color: "#2A2F36" }); mats["gside" + g.idx] = g.sideMat;
      g.fade = 1; g.boardFade = 1; g.q = q; g.doors = []; g.signs = []; g.rings = []; g.state = "wait"; g.first = -1; g.prepared = false;
      var bar = new T.Mesh(new T.BoxGeometry(13.6, 0.35, 0.35), g.sideMat); geos.push(bar.geometry); bar.position.set(0, y + 3.95, z); gb.add(bar);
      RINGX.forEach(function (x, i) {
        var rm = new T.MeshLambertMaterial({ color: LANEC[i], emissive: LANEC[i], emissiveIntensity: 0.25 }); mats["ring" + g.idx + i] = rm;
        var ring = new T.Mesh(new T.TorusGeometry(1.95, 0.3, 8, 24), rm); geos.push(ring.geometry); ring.position.set(x, y, z); gb.add(ring); g.rings.push(ring);
        var hang = new T.Mesh(new T.BoxGeometry(0.12, 1.75, 0.12), g.sideMat); geos.push(hang.geometry); hang.position.set(x, y + 3.05, z); gb.add(hang);
        var sm = new T.MeshLambertMaterial({ color: LANEC[i] }); mats["sign" + g.idx + i] = sm;
        var m = new T.Mesh(new T.PlaneGeometry(3.1, 1.95), sm); geos.push(m.geometry); m.position.set(x, y + 5.2, z + 0.2); gb.add(m); g.signs.push(m);
      });
      var boardMat = new T.MeshBasicMaterial({ color: "#13232F" }); mats["board" + g.idx] = boardMat; g.boardMat = boardMat;
      var bm = new T.Mesh(new T.PlaneGeometry(10.4, 2.2), boardMat); geos.push(bm.geometry); bm.position.set(0, y + 7.6, z + 0.2); scene.add(bm); g.board = bm;
      updaters.push(function (dt) { g.rings.forEach(function (r, i) { r.rotation.z += dt * (i - 1 || 0.6) * 0.8; if (r.scale.x > 1) r.scale.setScalar(Math.max(1, r.scale.x - dt * 0.5)); }); });
    }
    function buildGate(g, q) {
      if (g.rings) return buildRings(g, q);
      if (g.lanes) return buildLanes(g, q);
      var z = -g.f, top = g.top, stone = (ENV.gate || [])[0] || "#D9C7A3", dark = (ENV.gate || [])[1] || "#8F7A55";
      // the frame gets its own mesh (same boxes, same solids as before) so it can turn see-through once the runner is past it
      var gb = new Batch();
      var gblock = function (x0, x1, f0, f1, y0, y1, color, noSolid) {
        gb.box((x0 + x1) / 2, (y0 + y1) / 2, -(f0 + f1) / 2, x1 - x0, y1 - y0, f1 - f0, color);
        if (!noSolid) { var so = mkSolid(x0, x1, y0, y1, -f1, -f0); solids.push(so); gridAdd(so); }
      };
      // frame: side towers, pillars between doors, lintel
      [-1, 1].forEach(function (k) { var x0 = Math.min(k * 4.5, k * 9), x1 = Math.max(k * 4.5, k * 9); gblock(x0, x1, g.f - 0.7, g.f + 0.7, top, top + 8.6, stone); gblock(x0, x1, g.f - 0.9, g.f + 0.9, top + 8.6, top + 9.4, dark, true); });
      [-1.55, 1.55].forEach(function (x) { gblock(x - 0.25, x + 0.25, g.f - 0.6, g.f + 0.6, top, top + DH + 0.3, stone); });
      gblock(-9, 9, g.f - 0.8, g.f + 0.8, top + DH, top + 8.6, stone);
      for (var b = -8; b <= 8; b += 2) gb.box(b, top + 9.1, z, 1.1, 0.8, 1.6, dark);
      g.frameMat = new T.MeshLambertMaterial({ color: "#FFFFFF", map: blockTex, vertexColors: true }); mats["gate" + g.idx] = g.frameMat;
      scene.add(gb.mesh(g.frameMat)); g.fade = 1; g.boardFade = 1;
      g.sideMat = new T.MeshLambertMaterial({ color: "#8E5E32" }); mats["gside" + g.idx] = g.sideMat;
      g.q = q; g.doors = []; g.state = "wait"; g.first = -1; g.prepared = false;
      if (!woodSide) woodSide = new T.MeshLambertMaterial({ color: "#8E5E32" }), mats.woodSide = woodSide;
      for (var i = 0; i < 3; i++) {
        var plain = new T.MeshLambertMaterial({ color: "#B07A45" }); mats["door" + g.idx + i] = plain;
        var mesh = new T.Mesh(doorGeo, [g.sideMat, g.sideMat, g.sideMat, g.sideMat, plain, g.sideMat]); mesh.scale.set(DW, DH, 0.5); mesh.position.set(DOORX[i], top + DH / 2, z); mesh.castShadow = true; mesh.receiveShadow = true; scene.add(mesh);
        var s = mkSolid(DOORX[i] - DW / 2, DOORX[i] + DW / 2, top, top + DH, z - 0.25, z + 0.25, { door: { gate: g, idx: i }, mesh: mesh }); solids.push(s); gridAdd(s); g.doors.push(s);
      }
      // question board over the doors
      var boardMat = new T.MeshBasicMaterial({ color: "#13232F" }); mats["board" + g.idx] = boardMat; g.boardMat = boardMat;
      var bm = new T.Mesh(new T.PlaneGeometry(8.6, 1.85), boardMat); geos.push(bm.geometry); bm.position.set(0, top + DH + 2.2, z + 0.82); scene.add(bm); g.board = bm;
    }
    function prepareGate(g) {
      if (g.prepared || !g.q) return; g.prepared = true;
      g.doors.forEach(function (s, i) { var m = s.mesh.material[4]; m.map = doorTexture(i, g.q.options[i]); m.color.set("#FFFFFF"); m.needsUpdate = true; });
      (g.signs || []).forEach(function (m, i) { m.material.map = laneTexture(i, g.q.options[i]); m.material.color.set("#FFFFFF"); m.material.needsUpdate = true; });
      g.boardMat.map = boardTexture(g.q.prompt, "QUESTION " + (g.idx + 1) + " OF " + gates.length); g.boardMat.color.set("#FFFFFF"); g.boardMat.needsUpdate = true;
    }

    // a gate the runner has gone through turns see-through while the camera is still behind it, so the wall and the
    // question board never hide the character or the path ahead; its board fades out for good once it is answered and passed
    function setFade(m, a) {
      var tr = a < 0.995; if (m.transparent !== tr) { m.transparent = tr; m.depthWrite = !tr; m.needsUpdate = true; } m.opacity = tr ? a : 1;
    }
    function updateGateFade(dt) {
      for (var i = 0; i < gates.length; i++) {
        var g = gates[i], passed = g.state === "done" && -p.z > g.f - 1, camBehind = camera.position.z > -g.f - 1.4;
        var tgt = passed && camBehind ? 0.15 : 1; if (g.fade === tgt && (!passed || g.boardFade === 0)) continue;
        g.fade = damp(g.fade, tgt, 9, dt); if (Math.abs(g.fade - tgt) < 0.003) g.fade = tgt;
        setFade(g.frameMat, g.fade); setFade(g.sideMat, g.fade); g.doors.forEach(function (d) { setFade(d.mesh.material[4], g.fade); }); (g.signs || []).forEach(function (m) { setFade(m.material, g.fade); });
        if (passed) { g.boardFade = Math.max(0, g.boardFade - dt / 0.3); setFade(g.boardMat, g.boardFade); if (g.boardFade === 0) g.board.visible = false; }
      }
    }

    /* ---------- particles (one instanced mesh) ---------- */
    var PN = 300, pm = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshLambertMaterial({ color: "#FFFFFF" }), PN); geos.push(pm.geometry); mats.part = pm.material; pm.frustumCulled = false; pm.castShadow = false; scene.add(pm);
    var P = { x: new Float32Array(PN), y: new Float32Array(PN), z: new Float32Array(PN), vx: new Float32Array(PN), vy: new Float32Array(PN), vz: new Float32Array(PN), life: new Float32Array(PN), max: new Float32Array(PN), sz: new Float32Array(PN), g: new Float32Array(PN), rx: new Float32Array(PN), ry: new Float32Array(PN) }, pHead = 0, tmpO = new T.Object3D(), tmpC = new T.Color();
    for (var pi = 0; pi < PN; pi++) { tmpO.scale.setScalar(0); tmpO.updateMatrix(); pm.setMatrixAt(pi, tmpO.matrix); pm.setColorAt(pi, tmpC.set("#fff")); }
    function spawn(x, y, z, vx, vy, vz, size, color, life, g) {
      var i = pHead; pHead = (pHead + 1) % PN; P.x[i] = x; P.y[i] = y; P.z[i] = z; P.vx[i] = vx; P.vy[i] = vy; P.vz[i] = vz; P.sz[i] = size; P.life[i] = P.max[i] = life; P.g[i] = g === undefined ? 24 : g; P.rx[i] = Math.random() * 6; P.ry[i] = Math.random() * 6; pm.setColorAt(i, tmpC.set(color)); pm.instanceColor.needsUpdate = true;
    }
    function burst(x, y, z, n, colors, speed, size, life, up, g) {
      n = Math.max(1, Math.round(n * QCFG[Q].parts));
      for (var i = 0; i < n; i++) { var a = Math.random() * 6.283, s = speed * (0.4 + Math.random() * 0.8); spawn(x + (Math.random() - 0.5) * 0.4, y, z + (Math.random() - 0.5) * 0.4, Math.cos(a) * s, up * (0.5 + Math.random()), Math.sin(a) * s, size * (0.6 + Math.random() * 0.8), colors[i % colors.length], life * (0.7 + Math.random() * 0.6), g); }
    }
    function updateParticles(dt) {
      for (var i = 0; i < PN; i++) {
        if (P.life[i] <= 0) continue; P.life[i] -= dt;
        if (P.life[i] <= 0) { tmpO.scale.setScalar(0); tmpO.updateMatrix(); pm.setMatrixAt(i, tmpO.matrix); continue; }
        P.vy[i] -= P.g[i] * dt; P.x[i] += P.vx[i] * dt; P.y[i] += P.vy[i] * dt; P.z[i] += P.vz[i] * dt;
        var k = P.life[i] / P.max[i]; tmpO.position.set(P.x[i], P.y[i], P.z[i]); tmpO.rotation.set(P.rx[i] + P.vz[i] * 0.5 * (1 - k) * 3, P.ry[i] + P.vx[i] * 0.5 * (1 - k) * 3, 0); tmpO.scale.setScalar(P.sz[i] * (k < 0.3 ? k / 0.3 : 1)); tmpO.updateMatrix(); pm.setMatrixAt(i, tmpO.matrix);
      }
      pm.instanceMatrix.needsUpdate = true;
    }

    /* ---------- the player ---------- */
    var av = GR.avatar(T, o.cfg, o.colors); scene.add(av.root);
    // landing marker: a soft round shadow on whatever is under the runner (always on, also when real shadows are off)
    var blob = (function () {
      var c = document.createElement("canvas"); c.width = c.height = 64; var g = c.getContext("2d"), gr = g.createRadialGradient(32, 32, 4, 32, 32, 31);
      gr.addColorStop(0, "rgba(19,35,47,.55)"); gr.addColorStop(0.7, "rgba(19,35,47,.35)"); gr.addColorStop(1, "rgba(19,35,47,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
      var t = new T.CanvasTexture(c); texs.push(t); var geo = new T.PlaneGeometry(1.3, 1.3); geo.rotateX(-Math.PI / 2); geos.push(geo);
      var m = new T.Mesh(geo, new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); mats.blob = m.material; m.renderOrder = 2; scene.add(m); return m;
    })();
    function placeBlob() {
      var feet = p.y - PH + 0.05, best = -1e9;
      near();
      for (var i = 0; i < cand.length; i++) { var s = cand[i]; if (s.on && !s.door && p.x > s.minx && p.x < s.maxx && p.z > s.minz && p.z < s.maxz && s.maxy <= feet && s.maxy > best) best = s.maxy; }
      if (best < -50) { blob.visible = false; return; }
      var hgt = feet - best, k = Math.max(0.45, 1 - hgt * 0.12); blob.visible = true; blob.position.set(p.x, best + 0.03, p.z); blob.scale.setScalar(k); blob.material.opacity = Math.max(0.35, 1 - hgt * 0.1);
    }
    var p = { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, grounded: false, gs: null, face: Math.PI, stun: 0, inv: 0, coyote: 0, jbuf: 0, jholding: false, wasGround: false, turn: 0, cp: -1, celebrate: 0, doorCd: 0, dive: false, canDive: false, rec: 0, stg: 0, kick: null, cvx: 0, cvz: 0, pvx: 0, pvz: 0, stb: 0, hitAir: false, down: 0, skid: 0, ice: false };
    S = p;
    var R = { correct: 0, wrong: 0, coins: 0, hits: 0, falls: 0, penaltyMs: 0, rawMs: 0, answers: [] };
    var state = "load", stateT = 0, hudAcc = 0, fade = 0, fadeDir = 0, nearGate = null;

    /* ---------- input ---------- */
    var keys = {}, joy = { x: 0, y: 0, id: null }, jumpHeld = false, jumpQueued = false, touchUI = mobile;
    function keyDown(e) {
      if (/^(INPUT|TEXTAREA|SELECT)$/.test((e.target || {}).tagName || "")) return; var k = e.code;
      if (/^(Arrow|Space|Key[WASD])/.test(k)) e.preventDefault();
      if (k === "Space" && !keys.Space) jumpQueued = true;
      if (k === "Escape" || k === "KeyP") { togglePause(); return; }
      keys[k] = true;
    }
    function keyUp(e) { keys[e.code] = false; }
    on(window, "keydown", keyDown); on(window, "keyup", keyUp); on(window, "blur", function () { keys = {}; });
    function axis() {
      var x = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0), y = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0);
      x += joy.x; y += joy.y; var l = Math.sqrt(x * x + y * y); if (l > 1) { x /= l; y /= l; } return { x: x, y: y };
    }

    /* ---------- HUD ---------- */
    var hud = document.createElement("div"); hud.className = "grx-hud"; hud.innerHTML =
      '<div class="grx-top"><div class="grx-prog" aria-label="Progress"><i class="grx-pf"></i><span class="grx-pm"></span><b class="grx-me"></b></div>' +
      '<div class="grx-stats"><span class="grx-time">0:00.00</span><span class="grx-pen" hidden>+0s</span><span class="grx-coins"><i></i><b>0</b></span><button class="grx-pause" type="button" aria-label="Pause">II</button></div></div>' +
      '<div class="grx-q" hidden></div><div class="grx-banner" hidden></div><div class="grx-count" hidden></div><div class="grx-fade"></div>' +
      '<div class="grx-touch"><div class="grx-joy"><div class="grx-knob"></div></div><button class="grx-jump" type="button" aria-label="Jump">JUMP</button></div>' +
      '<div class="grx-load"><div class="grx-spin"></div><b>Gate Rush</b><span>Building the course…</span></div>';
    el.appendChild(hud);
    var $ = function (s) { return hud.querySelector(s); };
    var elTime = $(".grx-time"), elPen = $(".grx-pen"), elCoins = $(".grx-coins b"), elQ = $(".grx-q"), elBanner = $(".grx-banner"), elCount = $(".grx-count"), elFade = $(".grx-fade"), elPF = $(".grx-pf"), elMe = $(".grx-me"), elLoad = $(".grx-load");
    // joystick + jump (pointer events, fixed positions, no page scroll)
    (function () {
      var joyEl = $(".grx-joy"), knob = $(".grx-knob"), jb = $(".grx-jump"), R2 = 52;
      function setKnob(x, y) { knob.style.transform = "translate(" + x + "px," + y + "px)"; }
      function jmove(e) { var r = joyEl.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, dx = e.clientX - cx, dy = e.clientY - cy, l = Math.sqrt(dx * dx + dy * dy) || 1, m = Math.min(l, R2); var nx = dx / l * m, ny = dy / l * m; setKnob(nx, ny); var mag = Math.max(0, (m / R2 - 0.12) / 0.88); joy.x = dx / l * mag; joy.y = -dy / l * mag; }
      joyEl.addEventListener("pointerdown", function (e) { e.preventDefault(); touchUI = true; joy.id = e.pointerId; try { joyEl.setPointerCapture(e.pointerId); } catch (x) {} jmove(e); sfx.unlock(); });
      joyEl.addEventListener("pointermove", function (e) { if (e.pointerId === joy.id) { e.preventDefault(); jmove(e); } });
      var jend = function (e) { if (e.pointerId === joy.id) { joy.id = null; joy.x = joy.y = 0; setKnob(0, 0); } };
      joyEl.addEventListener("pointerup", jend); joyEl.addEventListener("pointercancel", jend); joyEl.addEventListener("lostpointercapture", jend);
      jb.addEventListener("pointerdown", function (e) { e.preventDefault(); touchUI = true; jumpHeld = true; jumpQueued = true; jb.classList.add("on"); try { jb.setPointerCapture(e.pointerId); } catch (x) {} sfx.unlock(); });
      var jup = function () { jumpHeld = false; jb.classList.remove("on"); }; jb.addEventListener("pointerup", jup); jb.addEventListener("pointercancel", jup); jb.addEventListener("lostpointercapture", jup);
      ["touchmove", "touchstart"].forEach(function (ev) { hud.addEventListener(ev, function (e) { if (state !== "paused") e.preventDefault(); }, { passive: false }); });
      hud.addEventListener("contextmenu", function (e) { e.preventDefault(); });
      $(".grx-pause").addEventListener("click", function () { togglePause(); });
    })();
    function showTouch() { hud.classList.toggle("is-touch", touchUI); }
    // progress markers
    function buildProgress() { var pmk = $(".grx-pm"), h = ""; gates.forEach(function (g) { h += '<u style="left:' + (g.f / finishF * 100).toFixed(2) + '%"></u>'; }); h += '<s style="left:100%"></s>'; pmk.innerHTML = h; }

    var bannerT = 0;
    function banner(kind, title, sub, secs) {
      elBanner.className = "grx-banner " + kind; elBanner.innerHTML = "<b>" + title + "</b>" + (sub ? "<span>" + sub + "</span>" : ""); elBanner.hidden = false; elBanner.style.animation = "none"; void elBanner.offsetWidth; elBanner.style.animation = ""; bannerT = secs || 2.6;
    }
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
    function showQuestion(g) {
      if (!g || !g.q) { elQ.hidden = true; return; }
      elQ.innerHTML = '<em>Question ' + (g.idx + 1) + ' of ' + gates.length + '</em><b>' + esc(g.q.prompt) + '</b><div>' + g.q.options.map(function (t, i) { return '<span><i>' + "ABC"[i] + "</i>" + esc(t) + "</span>"; }).join("") + "</div>"; elQ.hidden = false;
    }
    function fmt(ms) { return GR.net.fmtTime(ms); }

    /* ---------- gameplay events ---------- */
    function addPenalty(ms) { R.penaltyMs += ms; elPen.hidden = false; elPen.textContent = "+" + (R.penaltyMs / 1000).toFixed(0) + "s"; elPen.classList.remove("pop"); void elPen.offsetWidth; elPen.classList.add("pop"); }
    function hurt(dirx, dirz, force) {
      if (KART) return kartHurt(dirx, dirz, force);
      if (SKY) return skyCrash(dirx || 0, dirz || 1);
      if (p.inv > 0 || state !== "race") return;
      var l = Math.sqrt(dirx * dirx + dirz * dirz) || 1; p.vx = dirx / l * force; p.vz = dirz / l * force; p.vy = 8.5; p.grounded = false; p.gs = null; p.dive = false; p.rec = 0; p.stg = 0; p.kick = null; p.stun = 0.95; p.inv = 1.7; R.hits++; p.hitAir = true; p.down = 0; p.stb = 0; p.cvx = p.cvz = 0; shake(0.35);
      av.mood("dizzy", 1.2); sfx.hit(); burst(p.x, p.y, p.z, 10, ["#FFD93B", "#FFFFFF"], 4, 0.18, 0.6, 6);
    }
    function onDoor(s) {
      var g = s.door.gate, idx = s.door.idx;
      if (g.first < 0) {
        g.first = idx; var ok = idx === g.q.correct; R.answers.push({ q: g.q.prompt, ok: ok, a: g.q.options[idx], r: g.q.options[g.q.correct] });
        if (ok) { R.correct++; } else { R.wrong++; }
      }
      if (idx === g.q.correct) {
        s.on = false; s.mesh.visible = false; g.state = "open"; sfx.smash();
        var wood = ["#B07A45", "#A56F3C", "#BA824C", "#8E5E32", "#5A3A22"];
        for (var i = 0; i < 46; i++) { var fx = (Math.random() - 0.5) * DW, fy = Math.random() * DH; spawn(s.cx + fx, s.miny + fy, s.cz, fx * 1.6 + p.vx * 0.2, 3 + Math.random() * 7, -6 - Math.random() * 8, 0.28 + Math.random() * 0.35, wood[i % 5], 1.5 + Math.random() * 0.8, 22); }
        burst(s.cx, s.miny + 2, s.cz, 16, ["#FFE08A", "#FFFFFF"], 5, 0.14, 0.8, 5, 8);
        if (g.first === idx) { sfx.correct(); av.mood("happy", 1.6); p.celebrate = 0.9; if (p.grounded) { p.vy = 7; p.grounded = false; } banner("ok", "Correct!", g.q.explanation ? esc(g.q.explanation) : "", 2.4); elQ.hidden = true; }
        else { banner("ok", "Door open!", "", 1.6); elQ.hidden = true; }
        g.state = "done"; splitAt(g);
        return "break";
      }
      if (p.doorCd <= 0) {
        p.doorCd = 0.9; if (!s.pen) { s.pen = true; addPenalty(2000); } sfx.wrong(); av.mood("sad", 1.8); p.dive = false; p.rec = 0; p.stun = 0.35; p.stg = STG_T; p.kick = [clamp((p.x - s.cx) * 1.5, -2.5, 2.5), KNOCK_V]; p.vy = 3.5; p.grounded = false; p.gs = null;
        burst(p.x, p.y, p.z - 0.4, 8, ["#B07A45", "#FFFFFF"], 3, 0.16, 0.6, 5);
        if (g.first === idx) banner("bad", "Not quite!", "The answer is <u>" + esc(g.q.options[g.q.correct]) + "</u>. " + (g.q.explanation ? esc(g.q.explanation) : "") + " Try another door!", 3.6);
        else banner("bad", "That door is locked", "Try another one.", 1.8);
      }
      return "bounce";
    }

    /* ---------- physics ---------- */
    var cand = [];
    // collision works for any runner b (the player p by default; the bots use the same rules, epz-patch:bots)
    function near(b) {
      b = b || p; cand.length = 0; stamp++;
      var c0 = Math.floor((b.z - 1) / CELL), c1 = Math.floor((b.z + 1) / CELL);
      for (var c = c0; c <= c1; c++) { var a = grid[c]; if (a) for (var i = 0; i < a.length; i++) { var s = a[i]; if (s.stamp !== stamp) { s.stamp = stamp; cand.push(s); } } }
      for (var j = 0; j < dyn.length; j++) cand.push(dyn[j]);
    }
    function overlaps(s, b) { b = b || p; var r = b.r || PR; return b.x + r > s.minx && b.x - r < s.maxx && b.y + PH > s.miny && b.y - PH < s.maxy && b.z + r > s.minz && b.z - r < s.maxz; }   /* b.r: a wider body (the kart) */
    function collide(axis, b) {
      var q = b || p, me = q === p, rr = q.r || PR;
      for (var i = 0; i < cand.length; i++) {
        var s = cand[i]; if (!s.on || !overlaps(s, q)) continue;
        if (s.door && me) { var r = onDoor(s); if (r === "break") continue; }
        if (s.hurt && axis !== 1) { if (me) hurt(q.x - s.cx, 0.0001, 11); else botHurt(q, q.x - s.cx, 0.0001, 11); }
        if (axis === 1) {
          if (q.y >= s.cy - 0.001 && (q.vy - s.vy <= 0.01 || q.y - PH > s.maxy - 0.6)) { q.y = s.maxy + PH; if (q.vy < 0) q.vy = 0; q.grounded = true; q.gs = s; }
          else { q.y = s.miny - PH; if (q.vy > 0) q.vy = 0; }
        } else {
          var feet = q.y - PH;
          if (!s.door && s.maxy - feet < 0.02) continue;   // the floor we stand on (feet a hair inside it) is never a wall: a hit that launches you up must not push you out sideways
          if (!s.door && s.maxy - feet <= STEP && s.maxy - feet > 0 && q.vy <= 0.5) { q.y = s.maxy + PH; q.grounded = true; q.gs = s; continue; }
          if (axis === 0) { if (q.x < s.cx) q.x = s.minx - rr; else q.x = s.maxx + rr; if (q.vx * (q.x - s.cx) > 0) q.vx = 0; }
          else { if (q.z < s.cz) q.z = s.minz - rr; else q.z = s.maxz + rr; if (q.vz * (q.z - s.cz) > 0) q.vz = 0; }
        }
      }
    }
    var kb = { x: 0, z: 0 };
    function simStep(h) {
      lastDt = h; simT += h;
      if (state === "race" || state === "finish" || state === "count" || state === "out") stepBots(h);
      updaters.forEach(function (u) { u(h); });
      p.inv = Math.max(0, p.inv - h); p.stun = Math.max(0, p.stun - h); p.doorCd = Math.max(0, p.doorCd - h); p.celebrate = Math.max(0, p.celebrate - h);
      if (state === "race" || state === "finish" || state === "count") {
        // ride the platform we stand on
        p.pvx = p.pvz = 0;
        if (p.gs && p.gs.on && p.grounded) { p.x += p.gs.dx; p.y += p.gs.dy; p.z += p.gs.dz;
          if (p.gs.kind === "mover" && h > 0) { p.pvx = clamp(p.gs.dx / h, -CARRY_MAX, CARRY_MAX); p.pvz = clamp(p.gs.dz / h, -CARRY_MAX, CARRY_MAX); }   // remembered in case we leave it
          if (p.gs.belt) { p.x += p.gs.belt[0] * h; p.z += p.gs.belt[1] * h; }
          if (p.gs.spin) { var sa = p.gs.spin.w * h, rx = p.x - p.gs.spin.cx, rz = p.z - p.gs.spin.cz; p.x = p.gs.spin.cx + rx * Math.cos(sa) - rz * Math.sin(sa); p.z = p.gs.spin.cz + rx * Math.sin(sa) + rz * Math.cos(sa); }
        }
        for (var zi = 0; zi < zones.length; zi++) { var zn = zones[zi]; if (p.x > zn.x0 && p.x < zn.x1 && p.z > zn.z0 && p.z < zn.z1 && p.y > zn.y0 && p.y < zn.y1 && (!zn.on || zn.on(simT))) { p.x += zn.fx * h; p.z += zn.fz * h; if (zn.fy && p.stun <= 0) { p.vy = Math.min(zn.vmax || 9, p.vy + zn.fy * h); p.padUp = true; p.canDive = true; } } }
        if (KART) { kartStep(h); return; }   /* the go-kart drives instead of running (epz-patch:kart) */
        if (SKY) { skyStep(h); return; }   /* the glider flies (epz-patch:sky) */
        var a = (state === "race" && p.stun <= 0) ? axis() : { x: 0, y: 0 }, mag = Math.sqrt(a.x * a.x + a.y * a.y);
        var tvx = a.x * MAXSP, tvz = -a.y * MAXSP, acc = p.grounded ? (p.gs && p.gs.ice ? 9 : mag > 0.05 ? 58 : 66) : 36;   // good steering in the air; ice has little grip
        if (p.stun > 0) acc = p.grounded ? 14 : 3;
        if (p.stb > 0 && p.grounded) { tvx *= STUMBLE_K; tvz *= STUMBLE_K; }   // short stumble after a big drop
        // a sharp turn at speed on the ground shows a skid (looks only: steering is unchanged)
        var spd = Math.sqrt(p.vx * p.vx + p.vz * p.vz), tl2 = Math.sqrt(tvx * tvx + tvz * tvz);
        p.skid = (p.grounded && p.stun <= 0 && spd > 6 && tl2 > 3 && (p.vx * tvx + p.vz * tvz) / (spd * tl2) < -0.25) ? Math.min(1, (p.skid || 0) + h * 8) : Math.max(0, (p.skid || 0) - h * 5);
        p.ice = !!(p.grounded && p.gs && p.gs.ice);
        if (state === "finish") { tvx = tvz = 0; acc = 45; p.face += angDiff(p.face, 0) * Math.min(1, 5 * h); }
        p.rec = Math.max(0, p.rec - h); p.stg = Math.max(0, p.stg - h); p.stb = Math.max(0, p.stb - h); p.down = Math.max(0, p.down - h);
        if (p.dive && !p.grounded) { tvx = p.ddx * DIVE_SP * 0.82 + a.x * 2.5; tvz = p.ddz * DIVE_SP * 0.82 - a.y * 2.5; acc = 5; }   // momentum carries the dive; only a light nudge
        else if (p.rec > 0 && p.grounded && p.stun <= 0) { tvx = tvz = 0; acc = 17; }   // belly slide, then get up
        p.vx = toward(p.vx, tvx, acc * h); p.vz = toward(p.vz, tvz, acc * h);
        // jump (buffered + coyote)
        if (p.grounded) p.coyote = 0.16; else p.coyote -= h;   // a little time to jump after running off an edge
        if (jumpQueued && state === "race" && !p.grounded && p.coyote <= 0 && p.canDive && !p.dive && p.stun <= 0 && p.rec <= 0) {
          // second press in the air: dive toward the held direction, or the way we face
          var dx = a.x, dz = -a.y, dl = Math.sqrt(dx * dx + dz * dz);
          if (dl < 0.2) { dx = Math.sin(p.face); dz = Math.cos(p.face); dl = 1; }
          p.ddx = dx / dl; p.ddz = dz / dl; p.dive = true; p.canDive = false; jumpQueued = false; p.jbuf = 0;
          var hs = Math.max(DIVE_SP, p.vx * p.ddx + p.vz * p.ddz); p.vx = p.ddx * hs; p.vz = p.ddz * hs; p.vy = DIVE_VY;
          sfx.dive(); av.mood("wow", 0.5); burst(p.x, p.y, p.z, 5, ["#FFFFFF", "#E9DFC9"], 1.8, 0.13, 0.35, 1.5, 4);
        }
        if (jumpQueued) { p.jbuf = 0.13; jumpQueued = false; } else p.jbuf -= h;
        var spaceHeld = keys.Space || jumpHeld;
        if (state === "race" && p.stun <= 0 && p.rec <= 0 && p.jbuf > 0 && p.coyote > 0) { p.vy = JUMP_V; p.canDive = true; p.grounded = false; p.gs = null; p.coyote = 0; p.jbuf = 0; sfx.jump(); burst(p.x, p.y - PH, p.z, 4, ["#FFFFFF", "#E9DFC9"], 1.6, 0.14, 0.4, 1.5, 4); }
        if (p.grounded) p.padUp = false;
        if (!spaceHeld && !p.dive && !p.padUp && p.vy > 3.5 && !p.grounded) p.vy -= 50 * h;   // let go early = shorter hop
        p.vy = Math.max(p.vy - GRAV * h, -32);
        // move axis by axis
        var preVy = p.vy, wasOnMover = !!(p.pvx || p.pvz); /* set by the ride step only while standing on a moving platform (a jump this step still counts) */ p.grounded = false; p.gs = null;
        near();
        // carried motion from a platform we left: added to the move, fades in the air
        var cf = Math.exp(-CARRY_DECAY * h); p.cvx *= cf; p.cvz *= cf; if (Math.abs(p.cvx) < 0.05) p.cvx = 0; if (Math.abs(p.cvz) < 0.05) p.cvz = 0;
        p.x += (p.vx + p.cvx) * h; collide(0);
        p.z += (p.vz + p.cvz) * h; collide(2);
        p.y += p.vy * h; collide(1);
        // anything that moved into us
        for (var i = 0; i < dyn.length; i++) { var s = dyn[i]; if (s.on && overlaps(s) && (p.gs !== s)) {
          // a platform rising under you (pillar, lift, seesaw) lifts you onto it instead of shoving you sideways
          if (s.kind === "mover" && Math.abs(s.dx) + Math.abs(s.dz) < 1e-4 && s.dy > 0 && p.y - PH > s.maxy - 0.5) { p.y = s.maxy + PH; if (p.vy < 0) p.vy = 0; p.grounded = true; p.gs = s; break; }
          collide(0); collide(2); break; } }
        if (p.kick) { p.vx = p.kick[0]; p.vz = p.kick[1]; p.kick = null; }   // door knockback, set after the push-out
        if (p.grounded) { p.cvx = p.cvz = 0; } else if (wasOnMover && !p.cvx && !p.cvz) { p.cvx = p.pvx; p.cvz = p.pvz; }
        if (p.grounded && !p.wasGround) {
          if (p.hitAir && p.stun > 0) { p.down = Math.max(0.2, p.stun); burst(p.x, p.y - PH, p.z, 8, ["#FFFFFF", "#E9DFC9"], 2.8, 0.17, 0.5, 1.5, 4); sfx.land(); shake(0.18); }   // knocked flat; up again when the stun ends
          else if (preVy < -HARD_LAND && !p.dive && !(p.gs && (p.gs.pad || p.gs.bounce)) && state === "race") { p.stb = STUMBLE_T; shake(0.12); }
          p.hitAir = false;
        }
        if (p.grounded) { p.canDive = true; if (p.dive) { p.dive = false; p.rec = DIVE_REC; av.land(0.55); sfx.land(); burst(p.x, p.y - PH, p.z, 7, ["#FFFFFF", "#E9DFC9"], 2.4, 0.16, 0.45, 1.5, 4); } }
        if (p.grounded && !p.wasGround) { if (p.gs && p.gs.pad) p.rec = 0; if (preVy < -5) { av.land(Math.min(1, -preVy / 20)); sfx.land(); burst(p.x, p.y - PH, p.z, 5, ["#FFFFFF", "#E9DFC9"], 2, 0.16, 0.4, 1.5, 4); } if (p.gs && p.gs.pad) { p.vy = 20; p.grounded = false; p.gs = null; sfx.pad(); burst(p.x, p.y - PH, p.z, 12, ["#3DDC84", "#FFFFFF"], 3, 0.18, 0.6, 4); } }
        // pads on the topic maps also launch you when you run onto them (Sunrise Fort's pad still needs a landing, as before)
        if (p.grounded && p.wasGround && p.gs && p.gs.pad && p.gs.walk && state === "race") { p.padUp = true; p.vy = 20; p.grounded = false; p.gs = null; sfx.pad(); burst(p.x, p.y - PH, p.z, 12, ["#3DDC84", "#FFFFFF"], 3, 0.18, 0.6, 4); }
        p.wasGround = p.grounded;
        // hazards
        // bounce floor: every landing throws you up again (higher when you come down harder or hold jump)
        if (p.grounded && p.gs && p.gs.bounce && state === "race") { var bv = clamp(-preVy, 12, 13) + ((keys.Space || jumpHeld) ? 1.5 : 0); /* nearly the same height every time, so pads can be spaced for it */ p.vy = bv; p.padUp = true; p.grounded = false; p.gs = null; p.canDive = true; p.dive = false; p.rec = 0; av.land(0.5); sfx.pad(); burst(p.x, p.y - PH, p.z, 6, ["#FF6FB5", "#FFFFFF"], 2.2, 0.14, 0.4, 2, 4); }
        if (state === "race") { for (var hi = 0; hi < hazards.length; hi++) { if (hazards[hi](p, kb)) { if (kb.back) { kb.back = false; if (p.bump <= 0 && p.inv <= 0) { p.dive = false; p.rec = 0; p.stun = 0.3; p.stg = STG_T; p.kick = null; p.vx = clamp(p.vx, -3, 3); p.vz = KNOCK_V * (kb.z >= 0 ? 1 : -1); p.vy = 3.5; p.grounded = false; p.gs = null; p.bump = 0.5; sfx.wrong(); burst(p.x, p.y, p.z - 0.3, 6, ["#FF3B5C", "#FFFFFF"], 2.5, 0.12, 0.4, 3); } } else if (kb.soft) { kb.soft = false; if (p.bump <= 0) { var sx = Math.abs(kb.x) < .5 ? (kb.x < 0 ? -.5 : .5) : kb.x; p.vx = sx * 10; p.vz = kb.z * 6;   /* a head-on hit glances you off to the side, so you are not bounced back again and again */ p.vy = Math.max(p.vy, 4); p.grounded = false; p.gs = null; p.dive = false; p.bump = 0.3; sfx.pad(); } } else { hurt(kb.x, kb.z, kb.f || 12); kb.f = 0; } break; } } }
        p.bump = Math.max(0, (p.bump || 0) - h);   // a bumper bounce counts once
        // void
        if (p.y < -13 && state === "race") { if (SURV) survFall(); else respawn(); }
        // facing
        if (state !== "finish" && (Math.abs(p.vx) > 0.6 || Math.abs(p.vz) > 0.6) && p.stun <= 0) { var want = Math.atan2(p.vx, p.vz), d = angDiff(p.face, want); p.turn = clamp(d * 2, -1, 1); p.face += d * Math.min(1, 16 * h); } else p.turn = damp(p.turn, 0, 10, h);
      }
    }
    function respawn() {
      var cp = checkpoints[Math.max(0, p.cp)] || { x: startPos.x, y: startPos.y, z: startPos.z };
      sfx.fall(); R.falls++; addPenalty(2000); banner("bad", "Splash!", "Back to the last checkpoint. +2s", 1.8);
      p.x = cp.x || 0; p.y = cp.y + PH + 0.3; p.z = cp.z; p.vx = p.vy = p.vz = 0; p.dive = false; p.canDive = false; p.rec = 0; p.stg = 0; p.kick = null; p.stun = 0.4; p.inv = 1.5; p.gs = null; p.grounded = false; p.cvx = p.cvz = p.pvx = p.pvz = 0; p.stb = 0; p.hitAir = false; p.down = 0; p.skid = 0; camSnap = true; fade = 1; fadeDir = -1; av.mood("wow", 0.8);
    }

    /* =====================================================================  match rules, bots, ghost (epz-patch:modes)
       o.rules: { kind: "race" | "survival", bots: [{ name, cfg, colors, color, skill 0..1 }], keep (qualifying places / survivors),
                  time (survival seconds), quiz: [race seconds] (survival questions), headStart (s the bots wait after GO),
                  record (keep this run's track), ghost: { step, frames: [[x, y, z, face]] }, splits: [ms at each gate] } */
    var RU = o.rules || {}, SURV = RU.kind === "survival", bots = [], finishers = [], kbB = { x: 0, z: 0 }, ghost = null, ghostMats = [];
    p.shield = RU.shield ? 1 : 0; R.track = []; R.splits = []; R.qi = 0; R.out = false;
    function anyOn(s) { if (S && S.gs === s) return true; for (var i = 0; i < bots.length; i++) if (bots[i].gs === s && !bots[i].out) return true; return false; }
    function nameTag(name, color) {
      var c = document.createElement("canvas"); c.width = 256; c.height = 64; var g = c.getContext("2d");
      g.font = "900 30px system-ui, sans-serif"; var w = Math.min(244, g.measureText(name).width + 28);
      g.fillStyle = color || "#2A2F36"; g.globalAlpha = 0.85; g.beginPath(); if (g.roundRect) g.roundRect(128 - w / 2, 10, w, 44, 14); else g.rect(128 - w / 2, 10, w, 44); g.fill(); g.globalAlpha = 1;
      g.fillStyle = "#FFFFFF"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(name, 128, 33);
      var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; texs.push(t);
      var m = new T.SpriteMaterial({ map: t, depthWrite: false, transparent: true }); mats["tag" + Math.random()] = m;
      var sp = new T.Sprite(m); sp.scale.set(1.9, 0.475, 1); return sp;
    }
    // a box whose faces use a list of materials is drawn once per face; for the bots, faces that share a material are put together
    // (same look, about 40% fewer draw calls for 7 extra runners on a phone). Geometries are shared between boxes with the same pattern.
    var regroupCache = {};
    function regroup(m) {
      var mm = m.material, g = m.geometry; if (!Array.isArray(mm) || !g.index || g.groups.length !== mm.length) return;
      var first = g.groups.map(function (gr) { var mi = gr.materialIndex; for (var j = 0; j < mm.length; j++) if (mm[j] === mm[mi]) return j; return mi; });
      var key = g.uuid + ":" + first.join(","); if (first.every(function (f, j) { return f === g.groups[j].materialIndex; })) return;
      var ng = regroupCache[key];
      if (!ng) {
        ng = g.clone(); var src = g.index.array, idx = [], order = [];
        first.forEach(function (f) { if (order.indexOf(f) < 0) order.push(f); });
        ng.clearGroups();
        order.forEach(function (f) { var start = idx.length; g.groups.forEach(function (gr, j) { if (first[j] === f) for (var k = gr.start; k < gr.start + gr.count; k++) idx.push(src[k]); }); ng.addGroup(start, idx.length - start, f); });
        ng.setIndex(idx); geos.push(ng); regroupCache[key] = ng;
      }
      m.geometry = ng;
    }
    function makeBot(d, i) {
      var a = GR.avatar(T, d.cfg || {}, d.colors || {}); a.root.traverse(function (m) { if (m.isMesh) { m.castShadow = false; regroup(m); } }); scene.add(a.root);
      var tag = nameTag(d.name, d.color); tag.position.y = 2.5; a.root.add(tag);
      var sk = clamp(d.skill === undefined ? 0.6 : d.skill, 0, 1);
      return { bot: true, i: i, name: d.name, sk: sk, av: a, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, grounded: false, gs: null, face: Math.PI, stun: 0, inv: 0, down: 0, hitAir: false, cp: -1,
        out: false, done: false, ms: 0, outMs: 0, lane: (Math.random() - 0.5) * 6, laneT: 1 + Math.random() * 2, jumpT: 0, jumpHold: 0, waitT: 0, stuckT: 0, bump: 0, hzT: 0, danger: false, coyote: 0,
        pvx: 0, pvz: 0, cvx: 0, cvz: 0, wasGround: false, goal: null, goalT: 0, respT: 0, padUp: false, maxsp: MAXSP * (0.86 + 0.13 * sk), turn: 0, ax: 0, ay: 0, dance: i % 4 };
    }
    function placeBots() {
      bots.forEach(function (b, i) {
        var sp = spawns.length ? spawns[i % spawns.length] : { x: [-3.3, -1.1, 1.1, 3.3][i % 4], y: startPos.y, z: startPos.z + 2 + Math.floor(i / 4) * 2 };
        b.x = sp.x; b.y = sp.y + PH + 0.05; b.z = sp.z; b.face = Math.PI; b.av.root.position.set(b.x, b.y - PH, b.z);
      });
    }
    // the highest floor under (x, z) that a runner at height feet could stand on or jump to
    function groundAt(x, z, feet) {
      var best = null, bs = null, c = grid[Math.floor(z / CELL)];
      function chk(s) { if (!s.on || s.door || s.hurt) return; if (x > s.minx - 0.05 && x < s.maxx + 0.05 && z > s.minz - 0.05 && z < s.maxz + 0.05 && s.maxy <= feet + 2.3 && s.maxy > feet - 4.5 && (best === null || s.maxy > best)) { best = s.maxy; bs = s; } }
      if (c) for (var i = 0; i < c.length; i++) chk(c[i]);
      for (var j = 0; j < dyn.length; j++) chk(dyn[j]);
      groundAt.s = bs;   /* the floor found, for callers that want its edges */
      return best;
    }
    function dangerAt(x, z) { for (var i = 0; i < dangers.length; i++) { var d = dangers[i]; if (x > d.x0 - PR && x < d.x1 + PR && z > d.z0 - PR && z < d.z1 + PR && d.act()) return d; } return null; }
    function botHurt(b, dx, dz, f) {
      if (b.inv > 0 || b.out) return; b.hits = (b.hits || 0) + 1; var l = Math.sqrt(dx * dx + dz * dz) || 1;
      b.vx = dx / l * f; b.vz = dz / l * f; b.vy = 8.5; b.grounded = false; b.gs = null; b.stun = 0.95; b.inv = 1.7; b.hitAir = true; b.down = 0; b.cvx = b.cvz = 0; b.jumpT = 0;
      if (Math.abs(b.z - p.z) < 25) { sfx.hit(); burst(b.x, b.y, b.z, 6, ["#FFD93B", "#FFFFFF"], 3, 0.15, 0.5, 5); }
    }
    function botThink(b, h) {
      var ax = 0, ay = 0, jump = false, feet = b.y - PH;
      if (SURV) {
        // wander between spots inside the arena, turning back from the edge
        var A = map.arena || { x: 0, f: -startPos.z, r: 8 };
        b.goalT -= h; if (!b.goal || b.goalT <= 0) { var ang = Math.random() * 6.283, rr = A.r * (0.25 + Math.random() * 0.55); b.goal = { x: A.x + Math.cos(ang) * rr, z: -A.f + Math.sin(ang) * rr }; if (groundAt(b.goal.x, b.goal.z, feet) === null || dangerAt(b.goal.x, b.goal.z)) { b.goal.x = A.x + Math.cos(ang) * rr * 0.4; b.goal.z = -A.f + Math.sin(ang) * rr * 0.4; } b.goalT = 1.2 + Math.random() * 2.5; }   /* never aim for a missing or shaking tile */
        var gx = b.goal.x - b.x, gz = b.goal.z - b.z, gl = Math.sqrt(gx * gx + gz * gz);
        if (gl > 0.6) { ax = gx / gl; ay = -gz / gl; }
        if (b.grounded && groundAt(b.x + ax * 1.5, b.z - ay * 1.5, feet) === null) { b.goalT = 0; ax = A.x - b.x; ay = -(-A.f - b.z); var l2 = Math.sqrt(ax * ax + ay * ay) || 1; ax /= l2; ay /= l2; }
      } else {
        ay = 1;
        var tx = b.lane;
        if (b.gs && b.grounded && b.gs.maxx - b.gs.minx < 4.5) tx = (b.gs.minx + b.gs.maxx) / 2;   // a plank or log: keep to its middle
        // look ahead for the floor we will land on; when there is none in our lane, steer to the nearest one (a pad, a plank, the other lane), aiming for its middle
        var look = b.grounded ? [2.5, 4, 5.5] : [1.2, 2.5, 4, 5.5];
        for (var li = 0; li < look.length; li++) {
          var zz = b.z - look[li], gh = groundAt(tx, zz, feet);
          if (gh !== null && gh > feet - 3) { var gs0 = groundAt.s; if (gs0 && gs0.maxx - gs0.minx < 6) tx = clamp(tx, gs0.minx + 0.7, gs0.maxx - 0.7); break; }
          var found = false;
          for (var k = 0.5; k <= 5 && !found; k += 0.5) for (var sg = -1; sg <= 1; sg += 2) { var cx2 = tx + sg * k, c1 = groundAt(cx2, zz, feet); if (c1 !== null && c1 > feet - 3) { var s1 = groundAt.s; tx = s1 && s1.maxx - s1.minx < 6 ? (s1.minx + s1.maxx) / 2 : cx2 + sg * 0.6; found = true; break; } }
          if (found) break;
        }
        ax = clamp((tx - b.x) * 0.7, -1, 1);
        b.laneT -= h; if (b.laneT <= 0) { b.lane = clamp(b.lane + (Math.random() - 0.5) * 3, -3.4, 3.4); b.laneT = 2 + Math.random() * 3; }
        if (b.grounded) {   // a gap or a step ahead
          var g1 = groundAt(b.x, b.z - 0.9 - Math.max(4, -b.vz) * 0.03, feet);
          if (g1 === null || g1 < feet - 0.6) {
            var land = false; for (var dd = 2; dd <= 7; dd++) { var gl2 = groundAt(b.x, b.z - dd, feet); if (gl2 !== null && gl2 > feet - 3 && gl2 < feet + 2.1) { land = true; break; } }
            if (land || b.waitT > 6) { jump = true; b.waitT = 0; } else { ay = 0; b.waitT += h; }   // a moving platform may be away, or a fallen bridge growing back: wait for it
          } else if (g1 > feet + STEP) jump = true;
        }
      }
      // crushers and lasers: step out, wait, or (low lasers) jump
      var fx = b.x + ax * 1.2, fz = b.z - ay * 1.6, dz = dangerAt(fx, fz), here = dangerAt(b.x, b.z);
      if (SURV && here) {   // arena: off a shaking tile toward the middle; out from under a crusher, away from its centre
        var A2 = map.arena || { x: 0, f: -startPos.z }, ox = here.drop ? A2.x - b.x : b.x - (here.x0 + here.x1) / 2, oz = here.drop ? -A2.f - b.z : b.z - (here.z0 + here.z1) / 2, ol = Math.sqrt(ox * ox + oz * oz) || 1;
        ax = ox / ol; ay = -oz / ol; b.goal = null;
      }
      else if (here && !here.low) { var cx = (here.x0 + here.x1) / 2; if (here.x1 - here.x0 > 9) { ax = 0; ay = SURV ? -ay : -0.7; } else { ax = b.x < cx ? -1 : 1; if (!SURV) ay = 0.3; } }
      else if (dz) { if (dz.low) { if (b.grounded && Math.abs(fz - (dz.z0 + dz.z1) / 2) < 1.4) jump = true; } else if (SURV) { ax = -ax; ay = -ay; } else ay = 0; }
      // swinging and rolling hazards: look a moment ahead and jump (a weaker bot notices less often)
      b.hzT -= h;
      if (b.hzT <= 0 && !SURV) {
        b.hzT = 0.08; var probe = { x: b.x + b.vx * 0.35, y: b.y, z: b.z + b.vz * 0.35 }, hit = false;
        for (var i = 0; i < hazards.length; i++) { if (hazards[i](probe, kbB)) { hit = !kbB.back; break; } }
        kbB.soft = kbB.back = false; kbB.f = 0; b.danger = hit && Math.random() < 0.4 + 0.5 * b.sk;
      }
      if (b.danger && b.grounded) jump = true;
      // spin bars: work out when the bar reaches this spot and jump just before (with a timing error that shrinks with skill)
      for (var si = 0; si < sweeps.length; si++) {
        var sw = sweeps[si]; if (!sw.w || sw.rise < 0.9 || !b.grounded) continue;
        var rx2 = b.x - sw.x, rz2 = b.z - sw.z, rr2 = Math.sqrt(rx2 * rx2 + rz2 * rz2); if (rr2 > sw.len + PR + 0.3 || Math.abs(feet - sw.y) > 0.6) continue;
        var om = rr2 > 0.3 ? (rx2 * b.vz - rz2 * b.vx) / (rr2 * rr2) : 0, rel = sw.w - om; if (Math.abs(rel) < 0.05) continue;   /* the bar's turn speed as seen by this runner */
        var phi = Math.atan2(rz2, rx2), dA = (((phi - sw.a) % Math.PI) + Math.PI) % Math.PI, tHit = rel > 0 ? dA / rel : (Math.PI - dA) / -rel;
        if (tHit < 0.7) { ax = 0; ay = 0; }   // a bar is coming: stand still and time the jump
        if (b.swT === undefined || b.swT <= 0) b.swE = Math.random() < (1 - b.sk) * 0.12 ? 0.5 : (Math.random() - 0.5) * 0.22 * (1.15 - b.sk);   /* now and then a bot misjudges the bar completely */
        tHit -= (PR + 0.28) / (Math.abs(rel) * Math.max(rr2, 0.5));   /* the bar touches you this long before its centre line reaches you */
        b.swT = 0.5; var at = 0.21 + (b.swE || 0); if (tHit < at && tHit > at - 0.1) jump = true;
      }
      b.swT = (b.swT || 0) - h;
      // stuck against something: hop
      if ((ax || ay) && b.grounded && Math.abs(b.vx) + Math.abs(b.vz) < 1) { b.stuckT += h; if (b.stuckT > 0.9) { jump = true; b.stuckT = 0; b.lane = (Math.random() - 0.5) * 6; } } else b.stuckT = 0;
      if (SURV && b.grounded && (ax || ay) && groundAt(b.x + ax * 1.3, b.z - ay * 1.3, feet) === null) {   // never step off the arena: slide toward the middle instead
        var A3 = map.arena || { x: 0, f: -startPos.z }, cx3 = A3.x - b.x, cz3 = -A3.f - b.z, l3 = Math.sqrt(cx3 * cx3 + cz3 * cz3) || 1; ax = cx3 / l3; ay = -cz3 / l3; b.goal = null;
      }
      b.ax = ax; b.ay = ay;
      if (jump && b.jumpT <= 0) b.jumpT = Math.random() < (1 - b.sk) * 0.3 ? 0.12 + Math.random() * 0.14 : 0.001;   // now and then a weaker bot jumps late
    }
    function stepBot(b, h) {
      if (SURV && (state === "finish" || state === "out")) return;   /* the round is over: nobody else can go out */
      if (b.out) return;
      b.inv = Math.max(0, b.inv - h); b.stun = Math.max(0, b.stun - h); b.down = Math.max(0, b.down - h); b.bump = Math.max(0, b.bump - h);
      if (b.respT > 0) { b.respT -= h; if (b.respT <= 0) botRespawn(b); return; }
      b.pvx = b.pvz = 0;
      if (b.gs && b.gs.on && b.grounded) {
        b.x += b.gs.dx; b.y += b.gs.dy; b.z += b.gs.dz;
        if (b.gs.kind === "mover" && h > 0) { b.pvx = clamp(b.gs.dx / h, -CARRY_MAX, CARRY_MAX); b.pvz = clamp(b.gs.dz / h, -CARRY_MAX, CARRY_MAX); }
        if (b.gs.belt) { b.x += b.gs.belt[0] * h; b.z += b.gs.belt[1] * h; }
        if (b.gs.spin) { var sa = b.gs.spin.w * h, rx = b.x - b.gs.spin.cx, rz = b.z - b.gs.spin.cz; b.x = b.gs.spin.cx + rx * Math.cos(sa) - rz * Math.sin(sa); b.z = b.gs.spin.cz + rx * Math.sin(sa) + rz * Math.cos(sa); }
      }
      for (var zi = 0; zi < zones.length; zi++) { var zn = zones[zi]; if (b.x > zn.x0 && b.x < zn.x1 && b.z > zn.z0 && b.z < zn.z1 && b.y > zn.y0 && b.y < zn.y1 && (!zn.on || zn.on(simT))) { b.x += zn.fx * h; b.z += zn.fz * h; if (zn.fy && b.stun <= 0) { b.vy = Math.min(zn.vmax || 9, b.vy + zn.fy * h); b.padUp = true; } } }
      var go = (state === "race" || state === "finish" || state === "out") && !b.done && R.rawMs / 1000 >= (RU.headStart || 0);
      if (go && b.stun <= 0) botThink(b, h); else { b.ax = b.ay = 0; }
      var tvx = b.ax * b.maxsp, tvz = -b.ay * b.maxsp, acc = b.grounded ? (b.gs && b.gs.ice ? 9 : 58) : 36; if (b.stun > 0) acc = b.grounded ? 14 : 3;
      b.vx = toward(b.vx, tvx, acc * h); b.vz = toward(b.vz, tvz, acc * h);
      if (b.grounded) b.coyote = 0.16; else b.coyote -= h;
      if (b.jumpT > 0) { b.jumpT -= h; if (b.jumpT <= 0 && b.coyote > 0 && b.stun <= 0) { b.vy = JUMP_V; b.grounded = false; b.gs = null; b.coyote = 0; b.jumpHold = 0.5; } }
      b.jumpHold -= h; if (b.jumpHold <= 0 && !b.padUp && b.vy > 3.5 && !b.grounded) b.vy -= 50 * h;
      b.vy = Math.max(b.vy - GRAV * h, -32);
      var preVy = b.vy, wasOnMover = !!(b.pvx || b.pvz); b.grounded = false; b.gs = null;
      near(b); var cf = Math.exp(-CARRY_DECAY * h); b.cvx *= cf; b.cvz *= cf;
      b.x += (b.vx + b.cvx) * h; collide(0, b); b.z += (b.vz + b.cvz) * h; collide(2, b); b.y += b.vy * h; collide(1, b);
      for (var i = 0; i < dyn.length; i++) { var s = dyn[i]; if (s.on && overlaps(s, b) && b.gs !== s) {
        if (s.kind === "mover" && Math.abs(s.dx) + Math.abs(s.dz) < 1e-4 && s.dy > 0 && b.y - PH > s.maxy - 0.5) { b.y = s.maxy + PH; if (b.vy < 0) b.vy = 0; b.grounded = true; b.gs = s; break; }
        collide(0, b); collide(2, b); break; } }
      if (b.grounded) { b.cvx = b.cvz = 0; b.padUp = false; } else if (wasOnMover && !b.cvx && !b.cvz) { b.cvx = b.pvx; b.cvz = b.pvz; }
      if (b.grounded && !b.wasGround) {
        if (b.hitAir && b.stun > 0) b.down = Math.max(0.2, b.stun); b.hitAir = false;
        if (preVy < -5) b.av.land(Math.min(1, -preVy / 20));
        if (b.gs && b.gs.pad) { b.vy = 20; b.grounded = false; b.gs = null; b.padUp = true; }
      }
      if (b.grounded && b.wasGround && b.gs && b.gs.pad && b.gs.walk) { b.vy = 20; b.grounded = false; b.gs = null; b.padUp = true; }
      b.wasGround = b.grounded;
      if (b.grounded && b.gs && b.gs.bounce) { b.vy = clamp(-preVy, 12, 13); b.padUp = true; b.grounded = false; b.gs = null; }
      if (state !== "count" && state !== "intro") for (var hi = 0; hi < hazards.length; hi++) {
        if (!hazards[hi](b, kbB)) continue;
        if (kbB.back) { if (b.bump <= 0 && b.inv <= 0) { b.stun = 0.3; b.vz = KNOCK_V * (kbB.z >= 0 ? 1 : -1); b.vx = clamp(b.vx, -3, 3); b.vy = 3.5; b.grounded = false; b.gs = null; b.bump = 0.5; } }
        else if (kbB.soft) { if (b.bump <= 0) { b.vx = (Math.abs(kbB.x) < .5 ? (kbB.x < 0 ? -.5 : .5) : kbB.x) * 10; b.vz = kbB.z * 6; b.vy = Math.max(b.vy, 4); b.grounded = false; b.gs = null; b.bump = 0.3; } }
        else botHurt(b, kbB.x, kbB.z, kbB.f || 12);
        kbB.back = kbB.soft = false; kbB.f = 0; break;
      }
      if (b.y < -13) botFell(b);
      if (!SURV) {
        for (var k = 0; k < checkpoints.length; k++) if (-b.z >= checkpoints[k].f && k > b.cp) b.cp = k;
        if (!b.done && finishF > 0 && -b.z >= finishF && state !== "count") { b.done = true; b.ms = R.rawMs + (R.postMs || 0); finishers.push(b); }   /* the race clock stops when you finish; bots behind you keep their own time */
      }
      if (b.stun <= 0 && (Math.abs(b.vx) > 0.6 || Math.abs(b.vz) > 0.6)) { var want = Math.atan2(b.vx, b.vz), d = angDiff(b.face, want); b.turn = clamp(d * 2, -1, 1); b.face += d * Math.min(1, 12 * h); } else b.turn *= 0.9;
      if (b.done) b.face += angDiff(b.face, 0) * Math.min(1, 5 * h);
    }
    function botFell(b) {
      if (SURV) { b.out = true; b.outMs = R.rawMs; b.av.root.visible = false; if (state === "race") banner("bad", esc(b.name) + " is out!", "", 1.2); return; }
      b.respT = 1.0; b.vx = b.vy = b.vz = 0; b.y = -14;
    }
    function botRespawn(b) {
      var cp = checkpoints[Math.max(0, b.cp)] || { x: startPos.x, y: startPos.y, z: startPos.z };
      b.x = (cp.x || 0) + (Math.random() - 0.5) * 4; b.y = cp.y + PH + 0.3; b.z = cp.z; b.vx = b.vy = b.vz = 0; b.cvx = b.cvz = 0; b.gs = null; b.grounded = false; b.stun = 0.3; b.inv = 1.2; b.down = 0; b.hitAir = false;
    }
    // runners bump into each other: push overlapping pairs apart (no damage)
    function separate() {
      var list = bots.filter(function (b) { return !b.out && b.respT <= 0; }); if (!R.out && state !== "finish") list.push(p);
      for (var i = 0; i < list.length; i++) for (var j = i + 1; j < list.length; j++) {
        var a = list[i], c = list[j], dx = c.x - a.x, dz = c.z - a.z; if (Math.abs(c.y - a.y) > 1.6) continue;
        var dd = dx * dx + dz * dz, m = PR * 2.1; if (dd >= m * m || dd < 1e-6) continue;
        var dl = Math.sqrt(dd), push = (m - dl) / 2, nx = dx / dl, nz = dz / dl; a.x -= nx * push; a.z -= nz * push; c.x += nx * push; c.z += nz * push;
      }
    }
    function runnersAhead() {   // the player's place right now
      var me = -p.z, n = 1; bots.forEach(function (b) { if (b.out) return; if (b.done && !R.finished) n++; else if (!b.done && !R.finished && -b.z > me) n++; }); return n;
    }
    function standings() {
      var all = bots.map(function (b) { return { name: b.name, i: b.i, bot: true, done: b.done, ms: b.ms, out: b.out, outMs: b.outMs, prog: -b.z, ord: finishers.indexOf(b) }; });
      all.push({ name: o.playerName || "You", me: true, done: !!R.finished, ms: R.finishMs || 0, out: R.out, outMs: R.outMs || 0, prog: -p.z, ord: finishers.indexOf(p) });
      if (SURV) all.sort(function (a, b) { return (a.out ? 1 : 0) - (b.out ? 1 : 0) || (b.outMs - a.outMs) || (a.me ? -1 : b.me ? 1 : 0); });
      else all.sort(function (a, b) { var ad = a.ord >= 0, bd = b.ord >= 0; if (ad && bd) return a.ord - b.ord; if (ad !== bd) return ad ? -1 : 1; return b.prog - a.prog; });
      all.forEach(function (r, i) { r.place = i + 1; }); return all;
    }
    // survival: falling is the end of your round, unless a shield saves you
    function survFall() {
      if (p.shield > 0) {
        p.shield = 0; var A = map.arena || { x: startPos.x, f: -startPos.z };
        p.x = A.x; p.y = (A.y || startPos.y) + PH + 4; p.z = -A.f; p.vx = p.vy = p.vz = 0; p.inv = 1.5; p.stun = 0.3; p.gs = null; p.grounded = false; camSnap = true; fade = 1; fadeDir = -1;
        banner("ok", "Shield saved you!", "Back in the middle.", 1.8); sfx.pad(); return;
      }
      R.out = true; R.outMs = R.rawMs; sfx.fall(); banner("bad", "You're out!", "You lasted " + (R.rawMs / 1000).toFixed(1) + " s.", 2.4); av.root.visible = false; setState("out");
    }
    function raceOut() { R.out = true; R.outMs = R.rawMs; banner("bad", "Eliminated!", "The top " + RU.keep + " places are taken.", 2.6); av.mood("sad", 3); setState("out"); }
    // survival question: the race pauses; a right answer gives a shield that saves you from one fall
    var quizEl = null, quizT = 0;
    function openQuiz() {
      var q = questions[R.qi]; R.qi++; if (!q) return;
      state = "quiz"; keys = {}; joy.x = joy.y = 0; jumpHeld = false;
      quizEl = document.createElement("div"); quizEl.className = "grx-quiz";
      quizEl.innerHTML = '<div><em>Answer for a shield</em><b>' + esc(q.prompt) + '</b><div class="grx-qo">' + q.options.map(function (t, i) { return '<button type="button" data-i="' + i + '"><i>' + "ABC"[i] + '</i>' + esc(t) + '</button>'; }).join("") + '</div><s><u></u></s></div>';
      hud.appendChild(quizEl); quizT = 15; var bar = quizEl.querySelector("u");
      function done(idx) {
        if (!quizEl) return; var ok = idx === q.correct; R.answers.push({ q: q.prompt, ok: ok, a: idx >= 0 ? q.options[idx] : "", r: q.options[q.correct] }); if (ok) R.correct++; else R.wrong++;
        quizEl.remove(); quizEl = null; state = "race"; last = performance.now();
        if (ok) { p.shield = 1; sfx.correct(); banner("ok", "Shield on!", "It saves you from one fall.", 2); }
        else { sfx.wrong(); banner("bad", "Not quite!", "The answer is <u>" + esc(q.options[q.correct]) + "</u>.", 2.6); }
      }
      quizEl.addEventListener("click", function (e) { var b = e.target.closest("[data-i]"); if (b) done(+b.dataset.i); });
      quizEl.tick = function (dt) { quizT -= dt; bar.style.transform = "scaleX(" + clamp(quizT / 15, 0, 1).toFixed(3) + ")"; if (quizT <= 0) done(-1); };
    }
    // shield bubble
    var shieldM = null;
    function shieldMesh() { if (shieldM) return shieldM; var g = new T.IcosahedronGeometry(1.15, 1); geos.push(g); var m = new T.MeshBasicMaterial({ color: "#5EF2E0", transparent: true, opacity: 0.22, depthWrite: false }); mats.shield = m; shieldM = new T.Mesh(g, m); scene.add(shieldM); return shieldM; }
    // ghost: your best run, see-through, replayed by race time
    function makeGhost() {
      if (!RU.ghost || !RU.ghost.frames || RU.ghost.frames.length < 3) return;
      var ga = GR.avatar(T, o.cfg, o.colors);
      ga.root.traverse(function (m) { if (!m.isMesh) return; m.castShadow = false; var arr = Array.isArray(m.material), mm = (arr ? m.material : [m.material]).map(function (x) { var c = x.clone(); c.transparent = true; c.opacity = 0.35; c.depthWrite = false; ghostMats.push(c); return c; }); m.material = arr ? mm : mm[0]; });
      scene.add(ga.root); ghost = { av: ga, f: RU.ghost.frames, st: RU.ghost.step || 0.1, px: 0, py: 0, pz: 0 };
      var f0 = ghost.f[0]; ga.root.position.set(f0[0], f0[1] - PH, f0[2]); ga.root.rotation.y = Math.PI;
    }
    function updateGhost(dt) {
      if (!ghost) return; var t = R.rawMs / 1000 / ghost.st, i = Math.floor(t), F = ghost.f;
      if (state === "count" || state === "intro") i = 0;
      if (i >= F.length - 1) { ghost.av.root.visible = t < F.length + 15; var L = F[F.length - 1]; ghost.av.root.position.set(L[0], L[1] - PH, L[2]); ghost.av.update({ speed: 0, vy: 0, ground: true, pose: "dance", dance: 1, turn: 0 }, dt); return; }
      var k = t - i, a = F[i], b = F[i + 1], x = a[0] + (b[0] - a[0]) * k, y = a[1] + (b[1] - a[1]) * k, z = a[2] + (b[2] - a[2]) * k;
      var sp = dt > 0 ? Math.min(1, Math.sqrt((x - ghost.px) * (x - ghost.px) + (z - ghost.pz) * (z - ghost.pz)) / dt / MAXSP) : 0, vy = dt > 0 ? (y - ghost.py) / dt : 0;
      ghost.px = x; ghost.py = y; ghost.pz = z;
      ghost.av.root.position.set(x, y - PH, z); ghost.av.root.rotation.y = a[3] + angDiff(a[3], b[3]) * k;
      ghost.av.update({ speed: sp, vy: vy, ground: Math.abs(vy) < 1.5, pose: "run", turn: 0 }, dt);
    }
    function recordTrack() {
      if (!RU.record || state !== "race") return; var due = R.track.length * 0.1 * 1000; if (R.rawMs < due) return;
      R.track.push([Math.round(p.x * 10) / 10, Math.round(p.y * 10) / 10, Math.round(p.z * 10) / 10, Math.round(p.face * 100) / 100]);   /* 0.1 units is plenty for a ghost and keeps it small on the phone */
    }
    function splitAt(g) {
      R.splits[g.idx] = Math.round(R.rawMs + R.penaltyMs);
      var best = RU.splits && RU.splits[g.idx]; if (!best || !elSplit) return;
      var d = (R.splits[g.idx] - best) / 1000; elSplit.className = "grx-split " + (d <= 0 ? "ok" : "bad"); elSplit.textContent = (d <= 0 ? "−" : "+") + Math.abs(d).toFixed(2) + " s"; elSplit.hidden = false;
      elSplit.style.animation = "none"; void elSplit.offsetWidth; elSplit.style.animation = ""; splitT = 2.4;
    }
    var elSplit = null, elMode = null, splitT = 0;
    function modeHud() {
      if (!RU.kind && !RU.ghost && !RU.record) return;
      elSplit = document.createElement("div"); elSplit.className = "grx-split"; elSplit.hidden = true; hud.appendChild(elSplit);
      if (bots.length || SURV) { elMode = document.createElement("div"); elMode.className = "grx-mode"; hud.appendChild(elMode); }
      if (SURV) hud.classList.add("grx-surv");
    }
    var modeAcc = 0;
    function updateModeHud(dt) {
      if (splitT > 0) { splitT -= dt; if (splitT <= 0 && elSplit) elSplit.hidden = true; }
      if (shieldM || p.shield) { var sm = shieldMesh(); sm.visible = p.shield > 0 && !R.out; sm.position.set(p.x, p.y, p.z); var k = 1 + Math.sin(simT * 5) * 0.04; sm.scale.set(k, k * 1.05, k); }
      modeAcc += dt; if (!elMode || modeAcc < 0.2) return; modeAcc = 0;
      if (SURV) { var alive = bots.filter(function (b) { return !b.out; }).length + (R.out ? 0 : 1); elMode.innerHTML = "<b>" + alive + "</b>/" + (bots.length + 1) + " left" + (RU.keep ? " · <span>top " + RU.keep + " go through</span>" : "") + (p.shield ? ' · <span class="sh">shield</span>' : ""); }
      else { var pl = R.finished ? finishers.indexOf(p) + 1 : runnersAhead(); elMode.innerHTML = "<b>" + ord(pl) + "</b> of " + (bots.length + 1) + (RU.keep ? " · <span>top " + RU.keep + " qualify</span>" : ""); }
    }
    function ord(n) { var s = ["th", "st", "nd", "rd"], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
    function stepBots(h) { if (!bots.length) return; for (var i = 0; i < bots.length; i++) stepBot(bots[i], h); separate(); }
    function drawBots(dt) {
      for (var i = 0; i < bots.length; i++) {
        var b = bots[i]; if (b.out) continue; var r = b.av.root; r.position.set(b.x, b.y - PH, b.z); r.rotation.y = b.face;
        if (Math.abs(b.z - p.z) > 80) continue;   // far away: skip the animation work
        var sp = Math.min(1, Math.sqrt(b.vx * b.vx + b.vz * b.vz) / MAXSP);
        b.av.update({ speed: sp, vy: b.vy, ground: b.grounded, pose: b.done ? "dance" : b.down > 0 ? "down" : b.stun > 0 && !b.grounded && b.hitAir ? "tumble" : b.stun > 0 ? "stun" : "run", dance: b.dance, down: b.down, turn: b.turn, rec: 0, stg: 0 }, dt);
      }
    }

    /* =====================================================================  go-kart (epz-patch:kart, stage 4)
       A map with kart: true is driven, not run. The kart goes forward by itself; steer left and right, pull back to brake,
       jump = hop. Hop while turning and keep holding jump to drift: let go after a drift for a speed boost (longer drift, bigger boost).
       Boost pads speed you up, grass slows you down, an obstacle spins you out. Answer lanes: the right lane gives a boost,
       a wrong lane spins you out. The student's character sits in the kart. */
    var KART = !!(map.kart || RU.kart), kart = null, KMAX = o.easy ? 15.5 : 17, judge = { last: -1 };
    if (KART) { p.r = 0.8; p.kh = Math.PI; p.ks = 0; p.spin = 0; p.drift = 0; p.dch = 0; p.boost = 0; p.hop = false; p.sparkT = 0; $(".grx-jump").textContent = "HOP"; $(".grx-jump").setAttribute("aria-label", "Hop and drift"); }
    function buildKart() {
      var top = (o.colors && (o.colors.top || o.colors.shirt)) || "#E5484D", g = new T.Group(), parts = { wheels: [], front: [] };
      function bx(w, h, d, c, x, y, z, parent) { var m = dynBox(w, h, d, c); scene.remove(m); m.position.set(x, y, z); (parent || g).add(m); return m; }
      bx(1.5, 0.36, 2.2, top, 0, 0.42, -0.05);                 // body
      bx(1.1, 0.3, 0.5, top, 0, 0.42, 1.25);                   // nose
      bx(1.56, 0.1, 2.26, "#13232F", 0, 0.24, -0.05);          // skirt
      bx(0.5, 0.06, 2.0, "#F2B632", 0, 0.62, -0.05);           // racing stripe
      bx(1.2, 0.18, 0.2, "#13232F", 0, 0.38, 1.55);            // front bumper
      bx(0.95, 0.72, 0.18, "#2A2F36", 0, 0.95, -0.62);         // seat back
      bx(1.7, 0.12, 0.45, "#13232F", 0, 1.12, -1.05);          // spoiler
      [-0.6, 0.6].forEach(function (x) { bx(0.1, 0.5, 0.12, "#13232F", x, 0.85, -1.05); });
      bx(0.12, 0.12, 0.55, "#2A2F36", 0, 0.78, 0.5).rotation.x = 0.5;   // steering column
      var wh = bx(0.62, 0.62, 0.08, "#13232F", 0, 0.98, 0.32); wh.rotation.x = -0.35; parts.wheel = wh;
      [[-0.88, 0.75], [0.88, 0.75], [-0.88, -0.78], [0.88, -0.78]].forEach(function (q, i) {
        var hub = new T.Group(); hub.position.set(q[0], 0.3, q[1]); g.add(hub);
        var t = bx(0.36, 0.6, 0.6, "#1D2228", 0, 0, 0, hub), rim = bx(0.38, 0.24, 0.24, "#D9DDE2", 0, 0, 0, hub);
        parts.wheels.push(hub); if (i < 2) parts.front.push(hub);
      });
      g.traverse(function (m) { if (m.isMesh) m.castShadow = true; });
      scene.add(g); return { g: g, parts: parts, roll: 0 };
    }
    function kartHurt(dx, dz, force) {   // a hit spins the kart out instead of knocking the runner over
      if (p.inv > 0 || state !== "race") return;
      p.spin = 1.0; p.inv = 1.8; p.ks *= 0.25; p.drift = 0; p.dch = 0; p.boost = 0; var l = Math.sqrt(dx * dx + dz * dz) || 1; p.vx += dx / l * 4; p.vz += dz / l * 2; p.vy = Math.max(p.vy, 4); p.grounded = false; p.gs = null;
      R.hits++; av.mood("dizzy", 1.2); sfx.hit(); shake(0.3); burst(p.x, p.y, p.z, 10, ["#FFD93B", "#FFFFFF"], 4, 0.18, 0.6, 5);
    }
    // a jump pad throws the kart at a set speed (forward 19, up 13.5: about 15 units), so every jump clears its gap whatever your speed
    function padLaunch() { var fx = Math.sin(p.kh), fz = Math.cos(p.kh), v = Math.max(19, p.ks); p.ks = v; p.vx = fx * v; p.vz = fz * v; p.vy = 13.5; p.grounded = false; p.gs = null; p.hop = false; p.drift = 0; sfx.pad(); burst(p.x, p.y - PH, p.z, 12, ["#3DDC84", "#FFFFFF"], 3, 0.18, 0.6, 4); }
    function giveBoost(t, big) { p.boost = Math.max(p.boost, t); p.ks = Math.max(p.ks, KMAX + (big ? 5 : 3)); sfx.pad(); burst(p.x, p.y - 0.4, p.z + 0.8, 8, ["#3DDC84", "#FFFFFF", "#9BF2BF"], 3, 0.16, 0.4, 2, 6); }
    function judgeLane(g) {
      g.state = "done"; var idx = p.x < -1.68 ? 0 : p.x > 1.68 ? 2 : 1, ok = idx === g.q.correct;
      R.answers.push({ q: g.q.prompt, ok: ok, a: g.q.options[idx], r: g.q.options[g.q.correct] }); if (ok) R.correct++; else R.wrong++;
      if (ok) { giveBoost(1.4, true); sfx.correct(); av.mood("happy", 1.6); banner("ok", "Correct!", g.q.explanation ? esc(g.q.explanation) : "Speed boost!", 2.4); }
      else { p.inv = 0; kartHurt(0, 0.001, 0); sfx.wrong(); banner("bad", "Not quite!", "The answer is <u>" + esc(g.q.options[g.q.correct]) + "</u>. " + (g.q.explanation ? esc(g.q.explanation) : ""), 3.6); }
      elQ.hidden = true; splitAt(g);
    }
    function kartStep(h) {
      var racing = state === "race", a = racing && p.spin <= 0 ? axis() : { x: 0, y: 0 }, spaceHeld = keys.Space || jumpHeld;
      p.spin = Math.max(0, p.spin - h); p.boost = Math.max(0, p.boost - h);
      // surface: grass off the road, ice, boost pads
      var off = false; if (kpath && p.grounded) { off = Math.abs(p.x - roadX(-p.z)) > kpath.w / 2 + 0.2; }
      var ice = p.grounded && p.gs && p.gs.ice;
      if (p.grounded && racing) for (var bi = 0; bi < boosts.length; bi++) { var bo = boosts[bi]; if (p.x > bo.x0 && p.x < bo.x1 && p.z > bo.z0 && p.z < bo.z1 && Math.abs(p.y - PH - bo.y) < 0.6) { if (p.boost < 0.6) giveBoost(1.1, false); else p.boost = Math.max(p.boost, 1.1); } }
      // speed: forward by itself, pull back to brake (and to back away from a wall)
      var top = KMAX * (off ? 0.55 : 1) + (p.boost > 0 ? 6 : 0), brake = a.y < -0.45;
      var target = !racing || p.spin > 0 ? 0 : brake ? (p.ks > 1 ? 0 : -5) : top;
      var accel = p.spin > 0 ? 9 : !racing ? 16 : brake ? (p.ks > 0 ? 26 : 9) : p.ks < target ? (p.boost > 0 ? 34 : 12) : off ? 18 : 5;
      if (!p.grounded) accel *= 0.2;
      p.ks = toward(p.ks, target, accel * h);
      // steering (stronger in a drift, in the drift's direction); a little steering even at low speed so you can always get going again
      var steer = a.x, rate = 2.35 * clamp(Math.abs(p.ks) / 5, 0.35, 1) * (p.ks < -0.5 ? -1 : 1);
      if (p.drift) rate = 2.7, steer = p.drift * 0.72 + a.x * 0.5;
      if (p.grounded || p.drift) p.kh -= steer * rate * h;
      // drift: hop with a turn held, keep jump held; charge builds while you slide; let go for the boost
      if (jumpQueued) { jumpQueued = false; if (racing && p.grounded && p.spin <= 0) { p.vy = 5.2; p.grounded = false; p.gs = null; p.hop = true; sfx.jump(); } }
      if (p.drift) {
        if (p.grounded) p.dch += h;
        p.sparkT -= h; if (p.sparkT <= 0 && p.grounded) { p.sparkT = 0.06; var bc = -Math.sin(p.kh) * 1.0, bz = -Math.cos(p.kh) * 1.0, col = p.dch > 1.3 ? ["#FF8A3D", "#FFD93B"] : p.dch > 0.6 ? ["#5EB8FF", "#FFFFFF"] : ["#FFFFFF", "#D9DDE2"]; burst(p.x + bc - p.drift * 0.6 * Math.cos(p.kh), p.y - PH + 0.15, p.z + bz, 2, col, 2, 0.12, 0.25, 1.5, 6); }
        if (!spaceHeld || Math.abs(p.ks) < 6 || p.spin > 0 || !racing) { if (p.dch > 0.6 && racing && p.spin <= 0) giveBoost(p.dch > 1.3 ? 1.2 : 0.7, p.dch > 1.3); p.drift = 0; p.dch = 0; }
      }
      // velocity follows the heading; grip decides how fast (ice and drifting slide more)
      var fx = Math.sin(p.kh), fz = Math.cos(p.kh), grip = !p.grounded ? 0.4 : ice ? 1.4 : p.drift ? 3.2 : 9;
      p.vx = damp(p.vx, fx * p.ks, grip, h); p.vz = damp(p.vz, fz * p.ks, grip, h);
      p.vy = Math.max(p.vy - GRAV * h, -32);
      var preVy = p.vy, wasG = p.wasGround; p.grounded = false; p.gs = null;
      near(); p.x += p.vx * h; collide(0); p.z += p.vz * h; collide(2); p.y += p.vy * h; collide(1);
      for (var i = 0; i < dyn.length; i++) { var s = dyn[i]; if (s.on && overlaps(s) && p.gs !== s) { if (s.kind === "mover" && Math.abs(s.dx) + Math.abs(s.dz) < 1e-4 && s.dy > 0 && p.y - PH > s.maxy - 0.5) { p.y = s.maxy + PH; if (p.vy < 0) p.vy = 0; p.grounded = true; p.gs = s; break; } collide(0); collide(2); break; } }
      // a wall takes the speed it stopped
      var along = p.vx * fx + p.vz * fz; if (p.ks > 0 && along < p.ks - 3 && p.grounded) { if (p.ks - along > 8) { shake(0.15); sfx.land(); burst(p.x + fx * 0.9, p.y, p.z + fz * 0.9, 5, ["#FFFFFF", "#D9DDE2"], 2, 0.14, 0.3, 2, 6); } p.ks = Math.max(0, along); }
      // landing: a hop with a turn held (and jump still held) starts a drift
      if (p.grounded && !wasG) {
        if (p.hop && spaceHeld && Math.abs(a.x) > 0.3 && p.ks > 8 && racing) { p.drift = a.x > 0 ? 1 : -1; p.dch = 0; }
        p.hop = false; if (preVy < -7) { av.land(Math.min(1, -preVy / 22)); sfx.land(); burst(p.x, p.y - PH, p.z, 6, ["#FFFFFF", "#E9DFC9"], 2.4, 0.16, 0.4, 1.5, 4); }
        if (p.gs && p.gs.pad) padLaunch();
        if (p.gs && p.gs.bounce) { p.vy = clamp(-preVy, 9, 11); p.grounded = false; p.gs = null; }
      }
      if (p.grounded && p.gs && p.gs.pad && racing) padLaunch();
      p.wasGround = p.grounded;
      if (off && p.grounded && Math.abs(p.ks) > 4 && Math.random() < 0.3) burst(p.x, p.y - PH + 0.1, p.z, 1, ["#7FB069", "#5E8C4A"], 1.5, 0.14, 0.35, 1.5, 6);   // grass flying up
      // obstacles: a bump pushes you aside, a laser bounces you back, anything else spins you out
      if (racing) for (var hi = 0; hi < hazards.length; hi++) {
        if (!hazards[hi](p, kb)) continue;
        if (kb.back) { if (p.bump <= 0) { p.ks = -5; p.vy = 3; p.bump = 0.5; p.drift = 0; sfx.wrong(); } }
        else if (kb.soft) { if (p.bump <= 0) { p.vx += (kb.x || 1) * 7; p.ks *= kb.cone ? 0.7 : 0.6; p.bump = 0.3; p.drift = 0; sfx.land(); } }
        else kartHurt(kb.x, kb.z, kb.f || 12);
        kb.back = kb.soft = kb.cone = false; kb.f = 0; break;
      }
      p.bump = Math.max(0, (p.bump || 0) - h);
      // answer lanes
      if (racing) for (var gi = 0; gi < gates.length; gi++) { var gg = gates[gi]; if (gg.lanes && gg.q && gg.state !== "done" && -p.z >= gg.f) judgeLane(gg); }
      if (p.y < -13 && racing) { respawn(); p.ks = 0; p.kh = Math.PI; p.spin = 0; p.drift = 0; p.boost = 0; p.vx = p.vz = 0; }
      p.face = p.kh; p.turn = damp(p.turn, clamp(steer * (p.ks > 2 ? 1 : 0), -1, 1), 8, h);
    }
    function drawKart(dt) {
      if (!kart) kart = buildKart();
      var g = kart.g, spinA = p.spin > 0 ? (1 - p.spin) * Math.PI * 4 : 0;
      kart.roll = damp(kart.roll, -(p.turn || 0) * 0.07 - p.drift * 0.08, 8, dt);
      g.position.set(p.x, p.y - PH, p.z); g.rotation.set(0, p.kh + spinA + p.drift * 0.35, kart.roll);
      var seat = new T.Vector3(0, 0.22, -0.3).applyEuler(g.rotation); av.root.position.set(p.x + seat.x, p.y - PH + seat.y, p.z + seat.z); av.root.rotation.set(0, g.rotation.y, kart.roll);
      kart.parts.wheels.forEach(function (w) { w.children.forEach(function (c) { c.rotation.x += p.ks * dt / 0.3; }); });
      kart.parts.front.forEach(function (w) { w.rotation.y = (p.turn || 0) * -0.45; }); kart.parts.wheel.rotation.z = (p.turn || 0) * 0.8;
      if (p.boost > 0 && Math.random() < 0.6) burst(p.x - Math.sin(p.kh) * 1.3, p.y - PH + 0.5, p.z - Math.cos(p.kh) * 1.3, 1, ["#FFB454", "#FFFFFF", "#3DDC84"], 1.2, 0.14, 0.3, 1, 0);
    }

    /* =====================================================================  glider (epz-patch:sky, stage 5)
       A map with sky: true is flown. The glider flies forward by itself and sinks slowly; steer left and right, push forward to dive
       (faster, but you lose height), jump = flap (a burst of height). Fans blow you up, green hoops boost you. Hitting a rock or an
       obstacle sends you tumbling; dropping below the course takes you back to the last checkpoint. Answer rings: fly through the
       ring with the right answer for a boost; a wrong ring (or no ring) makes the glider stall and drop. */
    var SKY = !!map.sky, glider = null, GSP = o.easy ? 11.5 : 13, SKYTOP = map.skyTop || 24;

    if (SKY) { p.r = 0.75; p.kh = Math.PI; p.ks = GSP; p.spin = 0; p.boost = 0; p.flapCd = 0; p.flapT = 0; $(".grx-jump").textContent = "FLAP"; $(".grx-jump").setAttribute("aria-label", "Flap"); }
    function skyCrash(dx, dz) {
      if (p.inv > 0 || state !== "race") return;
      p.spin = 0.9; p.inv = 1.8; p.ks = Math.min(p.ks, GSP * 0.35); p.boost = 0; var l = Math.sqrt(dx * dx + dz * dz) || 1; p.vx = dx / l * 3; p.vz = Math.max(0, dz / l) * 3 + 2; p.vy = 2.5;
      R.hits++; av.mood("dizzy", 1.2); sfx.hit(); shake(0.3); burst(p.x, p.y, p.z, 10, ["#FFD93B", "#FFFFFF"], 4, 0.18, 0.6, 5);
    }
    function skyBoost(t) { p.boost = Math.max(p.boost, t); p.ks = Math.max(p.ks, GSP + 6); sfx.pad(); burst(p.x, p.y, p.z + 1, 10, ["#3DDC84", "#FFFFFF", "#9BF2BF"], 3, 0.16, 0.45, 1, 2); }
    function judgeRing(g) {
      g.state = "done"; var best = -1, bd = 1e9;
      RINGX.forEach(function (x, i) { var d = Math.sqrt((p.x - x) * (p.x - x) + (p.y - g.ry) * (p.y - g.ry)); if (d < bd) { bd = d; best = i; } });
      var missed = bd > 3.4, ok = !missed && best === g.q.correct, given = missed ? "(no ring)" : g.q.options[best];
      R.answers.push({ q: g.q.prompt, ok: ok, a: given, r: g.q.options[g.q.correct] }); if (ok) R.correct++; else R.wrong++;
      if (ok) { skyBoost(1.5); sfx.correct(); av.mood("happy", 1.6); banner("ok", "Correct!", g.q.explanation ? esc(g.q.explanation) : "Speed boost!", 2.4); g.rings[best].scale.setScalar(1.25); }
      else { p.inv = 0; skyCrash(0, 0.001); sfx.wrong(); banner("bad", missed ? "Fly through a ring!" : "Not quite!", "The answer is <u>" + esc(g.q.options[g.q.correct]) + "</u>. " + (g.q.explanation ? esc(g.q.explanation) : ""), 3.6); }
      elQ.hidden = true; splitAt(g);
    }
    function skyStep(h) {
      var racing = state === "race", a = racing && p.spin <= 0 ? axis() : { x: 0, y: 0 };
      p.spin = Math.max(0, p.spin - h); p.boost = Math.max(0, p.boost - h); p.flapCd = Math.max(0, p.flapCd - h); p.flapT = Math.max(0, p.flapT - h);
      if (!racing && state !== "finish") { p.vx = p.vz = p.vy = 0; p.ks = GSP; jumpQueued = false; p.face = p.kh; return; }   /* hover on the start line until GO */
      // heading: steer, with a gentle pull back to straight ahead; never more than about 45 degrees off the course
      var yaw = p.kh - Math.PI; yaw -= a.x * 1.7 * h; if (Math.abs(a.x) < 0.2) yaw = damp(yaw, 0, 0.9, h); yaw = clamp(yaw, -0.8, 0.8); p.kh = Math.PI + yaw;
      // speed: dive (push forward) for more speed, boosts on top; after the finish the glider slows and hovers
      var dive = a.y > 0.45, target = !racing ? 0 : p.spin > 0 ? GSP * 0.4 : GSP + (dive ? 5 : 0) + (p.boost > 0 ? 7 : 0);
      p.ks = toward(p.ks, target, (p.ks < target ? (p.boost > 0 ? 30 : 7) : 6) * h);
      // lift: a slow glide; dive sinks faster; a flap gives a burst of height (short cooldown)
      if (jumpQueued) { jumpQueued = false; if (racing && p.flapCd <= 0 && p.spin <= 0) { p.vy = Math.max(p.vy, 0) + 5.6; p.flapCd = 0.3; p.flapT = 0.35; sfx.jump(); burst(p.x, p.y + 0.6, p.z + 0.6, 4, ["#FFFFFF", "#E3F2FF"], 1.6, 0.14, 0.3, -1, 2); } }
      var sink = dive ? -8 : p.spin > 0 ? -7 : -3.2;
      if (!racing) { p.vy = damp(p.vy, 0, 3, h); }
      else { p.vy -= (p.vy > sink ? 11 : 0) * h; if (p.vy < sink) p.vy = damp(p.vy, sink, 4, h); }
      // fans: a column of rising air
      for (var li = 0; li < lifts.length; li++) { var L = lifts[li]; if (p.x > L.x0 && p.x < L.x1 && p.z > L.z0 && p.z < L.z1 && p.y > L.y0 && p.y < L.y1) p.vy = toward(p.vy, L.v, 40 * h); }
      for (var zi = 0; zi < zones.length; zi++) { var zn = zones[zi]; if (p.x > zn.x0 && p.x < zn.x1 && p.z > zn.z0 && p.z < zn.z1 && p.y > zn.y0 && p.y < zn.y1 && (!zn.on || zn.on(simT))) { p.x += (zn.fx || 0) * 0.55 * h; } }   /* crosswind */
      if (p.y > SKYTOP && p.vy > 0) p.vy = damp(p.vy, -1, 6, h);   /* the ceiling: you cannot fly over the whole course */
      // boost hoops
      if (racing) for (var hi2 = 0; hi2 < hoops.length; hi2++) { var ho = hoops[hi2]; if (!ho.got && Math.abs(p.z - ho.z) < 0.9 && Math.hypot(p.x - ho.x, p.y - ho.y) < ho.r) { ho.got = 1.2; skyBoost(1.2); } if (ho.got) ho.got = Math.max(0, ho.got - h); }
      var fx = Math.sin(p.kh), fz = Math.cos(p.kh);
      p.vx = damp(p.vx, fx * p.ks, p.spin > 0 ? 1.5 : 6, h); p.vz = damp(p.vz, fz * p.ks, p.spin > 0 ? 1.5 : 6, h);
      p.grounded = false; p.gs = null;
      var x0 = p.x, z0 = p.z, want = (p.vx * fx + p.vz * fz) * h;
      near(); p.x += p.vx * h; collide(0); p.z += p.vz * h; collide(2); p.y += p.vy * h; collide(1);
      for (var i = 0; i < dyn.length; i++) { var s = dyn[i]; if (s.on && overlaps(s) && p.gs !== s) { collide(0); collide(2); break; } }
      // a wall or a rock in front: crash (sliding along the top of an island is fine)
      var moved = (p.x - x0) * fx + (p.z - z0) * fz; if (racing && want > 4 * h && moved < want * 0.45 && !p.grounded) skyCrash(-fx, -fz);   /* the collision stopped most of this step: a crash */
      if (p.grounded) { p.ks = Math.max(0, p.ks - 4 * h); if (Math.random() < 0.2) burst(p.x, p.y - PH, p.z, 1, ["#FFFFFF", "#D9DDE2"], 1.2, 0.12, 0.3, 1, 6); }
      if (racing) for (var hz = 0; hz < hazards.length; hz++) { if (!hazards[hz](p, kb)) continue; if (!kb.back) skyCrash(kb.x || 0, kb.z || 1); else { p.ks = 2; p.vz = 4; } kb.back = kb.soft = kb.cone = false; kb.f = 0; break; }
      if (racing) for (var gi = 0; gi < gates.length; gi++) { var gg = gates[gi]; if (gg.rings && gg.q && gg.state !== "done" && -p.z >= gg.f) judgeRing(gg); }
      if (p.y < (map.skyFloor || -8) && racing) { respawn(); p.y += 3; p.kh = Math.PI; p.ks = GSP * 0.6; p.vy = 2; p.spin = 0; p.boost = 0; }
      p.face = p.kh; p.turn = damp(p.turn || 0, clamp(a.x, -1, 1), 6, h);
    }
    function buildGlider() {
      var top = (o.colors && (o.colors.top || o.colors.shirt)) || "#2F6FDE", g = new T.Group();
      function bx(w, h, d, c, x, y, z, rz, ry) { var m = dynBox(w, h, d, c); scene.remove(m); m.position.set(x, y, z); if (rz) m.rotation.z = rz; if (ry) m.rotation.y = ry; g.add(m); return m; }
      // the wing: a wide arrow-shaped sail with a coloured middle, white tips and a stripe, a keel and the A-frame bar the pilot holds
      bx(1.6, 0.1, 2.3, top, 0, 2.05, 0.1);
      [-1, 1].forEach(function (k) {
        bx(2.3, 0.09, 1.7, k < 0 ? "#FFFFFF" : "#FFFFFF", k * 1.85, 1.98, -0.25, k * 0.1, k * 0.32);
        bx(1.1, 0.08, 1.0, top, k * 3.25, 1.9, -0.75, k * 0.16, k * 0.4);
        bx(0.08, 0.95, 0.08, "#2A2F36", k * 0.55, 1.55, 0.35, k * -0.35);
      });
      bx(0.25, 0.07, 2.2, "#F2B632", 0, 2.12, 0.1);
      bx(0.12, 0.12, 2.6, "#2A2F36", 0, 2.0, -0.1);          // keel
      bx(1.25, 0.08, 0.08, "#2A2F36", 0, 1.1, 0.35);         // the bar
      g.traverse(function (m) { if (m.isMesh) m.castShadow = true; });
      scene.add(g); return { g: g, roll: 0, pitch: 0 };
    }
    function drawGlider(dt) {
      if (!glider) glider = buildGlider();
      var g = glider.g, spinA = p.spin > 0 ? Math.sin((0.9 - p.spin) * 14) * 0.5 : 0;
      glider.roll = damp(glider.roll, -(p.turn || 0) * 0.45 + spinA, 6, dt); glider.pitch = damp(glider.pitch, clamp(p.vy * 0.04, -0.35, 0.3) + (p.flapT > 0 ? -0.15 : 0), 6, dt);
      g.position.set(p.x, p.y - PH, p.z); g.rotation.set(glider.pitch, p.kh, glider.roll, "YXZ");
      av.root.position.set(p.x - Math.sin(p.kh) * 0.6, p.y - PH - 0.15, p.z - Math.cos(p.kh) * 0.6); av.root.rotation.set(glider.pitch * 0.5, p.kh, glider.roll * 0.8, "YXZ");   /* hanging a little behind the wing centre */
      for (var i = 0; i < hoops.length; i++) { var ho = hoops[i]; ho.m.rotation.z += dt * 1.5; }
      if (p.boost > 0 && Math.random() < 0.6) burst(p.x, p.y + 1, p.z + 1.2, 1, ["#FFFFFF", "#9BF2BF"], 1, 0.12, 0.3, 0, 0);
    }

    /* ---------- camera ---------- */
    var cam = { x: 0, y: 6, z: 12, ly: 1, lx: 0, dist: 10.5, hgt: 5.6, ahead: 8 }, camSnap = true, orbit = 0;
    function updateCamera(dt) {
      var aspectK = clamp((1.3 - view.asp) / 0.9, 0, 1), tDist = 10.2 + aspectK * 4.5, tH = 5.5 + aspectK * 2.2, tAhead = 8;
      if (KART) { tDist += 2.2; tH += 0.3; tAhead = 13; }   /* a little further back at kart speed */
      if (SKY) { tDist += 1.6; tH = 2.6 + aspectK * 1.2; tAhead = 14; }   /* the glider: behind and only a little above, looking ahead */
      if (nearGate && nearGate.state !== "done") { tDist += 1.8; tH += 0.9; tAhead = 11; }
      var tx = KART || SKY ? p.x - Math.sin(p.kh) * tDist * 0.45 : p.x * 0.62, ty = p.y, tz = p.z + tDist;   /* the kart camera follows fully and swings a little behind the heading */
      if (state === "intro") { /* overview flies in */ }
      var yTarget = ty + tH, k = camSnap ? 1000 : 1;
      cam.dist = damp(cam.dist, tDist, 2 * k, dt); cam.hgt = damp(cam.hgt, tH, 2 * k, dt); cam.ahead = damp(cam.ahead, tAhead, 2 * k, dt);
      cam.x = damp(cam.x, tx, 4.2 * k, dt); cam.ly = damp(cam.ly, ty, (p.grounded ? 4.5 : 2.2) * k, dt); cam.lx = damp(cam.lx, KART || SKY ? p.x + Math.sin(p.kh) * tAhead * 0.6 : p.x * 0.8, 5 * k, dt);
      cam.z = p.z + cam.dist;
      var py = cam.ly + cam.hgt, lz = p.z - cam.ahead, ly = cam.ly + 1.1;
      if (state === "count" || state === "intro") {
        var u = smooth((stateT - (state === "intro" ? 0 : 0)) / (state === "intro" ? 1 : 1)), over = { x: 16, y: 20, z: p.z - 30, lx: 0, ly: 0, lz: p.z - 70 };
        var blend = state === "intro" ? 0 : smooth(stateT / 3.2); camera.position.set(over.x + (cam.x - over.x) * blend, over.y + (py - over.y) * blend, over.z + (cam.z - over.z) * blend); camera.lookAt(over.lx + (cam.lx - over.lx) * blend, over.ly + (ly - over.ly) * blend, over.lz + (lz - over.lz) * blend); return;
      }
      if (state === "finish") {
        orbit += dt * 0.55; var rr = 7, ang = orbit; var ox = p.x + Math.sin(ang) * rr * 0.55 - 0, oz = p.z + 3 + Math.cos(ang) * rr * 0.9;
        var bl = smooth(stateT / 1.4); camera.position.set(cam.x + (ox - cam.x) * bl, py - 1.4 * bl + 0.2, cam.z + (oz - cam.z) * bl); camera.lookAt(p.x, p.y + 0.4, p.z); return;
      }
      shakeT = Math.max(0, shakeT - dt); var sk = shakeT * shakeT * 1.6, sx = sk ? (Math.random() - 0.5) * sk : 0, sy = sk ? (Math.random() - 0.5) * sk : 0;
      camera.position.set(cam.x + sx, py + sy, cam.z); camera.lookAt(cam.lx + sx * 0.5, ly + sy * 0.5, lz); camSnap = false;
    }
    var shakeT = 0;
    function shake(v) { if (QCFG[Q] && QCFG[Q].parts < 0.5) v *= 0.6; shakeT = Math.max(shakeT, v); }

    /* ---------- state machine ---------- */
    function setState(s) { state = s; stateT = 0; }
    var countStep = -1;
    function updateState(dt) {
      stateT += dt;
      if (state === "intro") { if (stateT > 0.4) { setState("count"); countStep = -1; } }
      else if (state === "count") {
        var n = Math.floor(stateT / 0.85); if (n !== countStep) { countStep = n; if (n < 3) { elCount.hidden = false; elCount.textContent = String(3 - n); elCount.classList.remove("go"); sfx.beep(false); elCount.style.animation = "none"; void elCount.offsetWidth; elCount.style.animation = ""; } }
        if (stateT >= 2.7 + 0.05) { setState("race"); elCount.textContent = "GO!"; elCount.classList.add("go"); elCount.style.animation = "none"; void elCount.offsetWidth; elCount.style.animation = ""; sfx.beep(true); timers.push(setTimeout(function () { elCount.hidden = true; }, 700)); R.t0 = performance.now(); }
      }
      else if (state === "race") {
        R.rawMs += dt * 1000;
        recordTrack();
        if (SURV) {
          if (RU.quiz && R.qi < RU.quiz.length && R.rawMs / 1000 >= RU.quiz[R.qi] && questions[R.qi]) openQuiz();
          var alive = bots.filter(function (b) { return !b.out; }).length + 1;
          if (R.rawMs >= (RU.time || 90) * 1000 || (RU.keep && alive <= RU.keep)) { R.survived = true; finish(); }
        }
        else if (-p.z >= finishF) finish();
        else if (RU.keep && finishers.length >= RU.keep) raceOut();
      }
      else if (state === "out") { R.postMs = (R.postMs || 0) + dt * 1000; if (stateT > 2.4 && !R.sent) { R.sent = true; deliver(); } }
      else if (state === "finish") { R.postMs = (R.postMs || 0) + dt * 1000; if (stateT > 4.0 && !R.sent && (SURV || !bots.length || stateT > 25 || finishers.length >= Math.min(bots.length + 1, RU.keep || 3))) { R.sent = true; deliver(); } }   /* with bots, the results wait until the qualifying places (or a podium) are filled */   // the victory dance plays alone for 4 s, then the results
    }
    function finish() {
      R.finished = true; R.finishMs = R.rawMs; if (!SURV) finishers.push(p);
      setState("finish"); p.celebrate = 99; p.dance = Math.floor(Math.random() * 4); av.mood("happy", 99); sfx.finish(); banner("ok", SURV ? "YOU SURVIVED!" : RU.keep ? "QUALIFIED!" : "FINISH!", SURV || !bots.length ? "" : ord(finishers.indexOf(p) + 1) + " place", 2.5); elQ.hidden = true;
      var cols = ["#F2B632", "#27C3C3", "#E5484D", "#8B5CF6", "#FFFFFF", "#3DDC84"];
      for (var w = 0; w < 4; w++) timers.push(setTimeout(function () { if (!disposed) burst(p.x, p.y + 3.2, p.z, 26, cols, 6.5, 0.3, 2.2, 8, 9); }, w * 260));
    }
    function deliver() {
      var res = { timeMs: Math.round(R.rawMs + R.penaltyMs), rawMs: Math.round(R.rawMs), penaltyMs: R.penaltyMs, correct: R.correct, wrong: R.wrong, total: SURV ? R.correct + R.wrong : gates.length, coins: R.coins, coinsTotal: coins.length, hits: R.hits, falls: R.falls, answers: R.answers };
      // epz-patch:modes — what the match modes need: places, who went out, how long you lasted, your track for the ghost, gate splits
      res.mode = RU.kind || "race"; res.out = !!R.out; res.survivedMs = Math.round(R.out ? R.outMs : R.rawMs);
      if (bots.length) { res.standings = standings(); res.place = res.standings.filter(function (r) { return r.me; })[0].place; }
      if (RU.record && !R.out) { res.track = R.track; res.splits = R.splits; }
      o.onFinish && o.onFinish(res);
    }

    /* ---------- pause ---------- */
    var pausedFrom = null, pauseEl = null;
    function togglePause(force) {
      if (disposed) return;
      if (pausedFrom && (force === undefined || force === false)) { resumeGame(); return; }
      if (!pausedFrom && (state === "race" || state === "count") && force !== false) {
        pausedFrom = state; state = "paused"; keys = {}; joy.x = joy.y = 0; jumpHeld = false;
        pauseEl = document.createElement("div"); pauseEl.className = "grx-pausebox";
        pauseEl.innerHTML = '<div><h3>Paused</h3><button class="grx-btn pri" data-a="resume" type="button">Resume</button><button class="grx-btn" data-a="sound" type="button">Sound: ' + (sfx.get() ? "On" : "Off") + '</button><button class="grx-btn" data-a="restart" type="button">Restart race</button><button class="grx-btn" data-a="quit" type="button">Leave race</button></div>';
        hud.appendChild(pauseEl);
        pauseEl.addEventListener("click", function (e) { var b = e.target.closest("[data-a]"); if (!b) return; var a = b.dataset.a; if (a === "resume") resumeGame(); else if (a === "sound") { sfx.set(!sfx.get()); host.setSound && host.setSound(sfx.get()); b.textContent = "Sound: " + (sfx.get() ? "On" : "Off"); } else if (a === "restart") { o.onRestart && o.onRestart(); } else if (a === "quit") { o.onExit && o.onExit(); } });
      }
    }
    function resumeGame() { if (!pausedFrom) return; state = pausedFrom; pausedFrom = null; last = performance.now(); pauseEl && pauseEl.remove(); pauseEl = null; }
    on(document, "visibilitychange", function () { if (document.hidden) togglePause(true); });

    /* ---------- main loop ---------- */
    var last = 0, fpsAcc = 0, fpsN = 0, fpsT = 0, qLock = 0, tick = 0, coinT = 0;
    function frame(now) {
      if (disposed) return; raf = requestAnimationFrame(frame);
      var raw = Math.max(0, Math.min(0.1, (now - last) / 1000 || 0.016)); last = now;   /* the first frame can come with a time a little before "last": never step backwards */ var dt = Math.min(raw, 1 / 20);
      // adaptive quality: drop one step if the last 1.5 s averaged under ~42 fps
      if (state === "race" || state === "count") { fpsAcc += raw; fpsN++; fpsT += raw; if (fpsT > 1.6) { var avg = fpsAcc / fpsN; if (avg > 0.024 && Q > 0 && qLock <= 0) { applyQuality(Q - 1); qLock = 3; } qLock -= fpsT; fpsAcc = fpsN = fpsT = 0; } }
      if (state === "quiz" && quizEl) quizEl.tick(raw);
      if (state !== "paused" && state !== "load" && state !== "quiz") {
        var n = Math.max(1, Math.ceil(dt / (1 / 90))), h = dt / n;
        for (var i = 0; i < n; i++) simStep(h);
        updateState(dt);
        // coins
        if (state === "race") for (var c = 0; c < coins.length; c++) { var co = coins[c]; if (!co.got && Math.abs(co.z - p.z) < 1.2 && Math.abs(co.x - p.x) < 1.2 && Math.abs(co.y - (p.y)) < 1.7) { co.got = true; R.coins++; elCoins.textContent = R.coins; sfx.coin(); burst(co.x, co.y, co.z, 6, ["#FFD93B", "#FFFFFF"], 2.5, 0.12, 0.5, 3, 4); } }
        // gates ahead: prepare textures, show the question card
        nearGate = null; for (var g = 0; g < gates.length; g++) { var gg = gates[g], d = gg.f - (-p.z); if (d > -3 && d < 170) prepareGate(gg); if (gg.state !== "done" && d > -1 && (!nearGate || gg.f < nearGate.f)) nearGate = gg; }
        var showQ = nearGate && (nearGate.f - (-p.z)) < (KART ? 125 : SKY ? 95 : 62) && state === "race";   /* about 7 s of reading time at kart speed */ if (showQ) { if (elQ.dataset.g !== String(nearGate.idx)) { elQ.dataset.g = nearGate.idx; showQuestion(nearGate); } } else if (!elQ.hidden && (!nearGate || state !== "race")) { elQ.hidden = true; elQ.dataset.g = ""; }
        // checkpoints
        for (var k = 0; k < checkpoints.length; k++) if (-p.z >= checkpoints[k].f && k > p.cp) p.cp = k;
        // avatar
        av.root.position.set(p.x, p.y - PH, p.z); av.root.rotation.y = p.face; placeBlob();
        var sp = Math.min(1, Math.sqrt(p.vx * p.vx + p.vz * p.vz) / MAXSP);
        av.update({ speed: sp, vy: p.vy, ground: KART || SKY || p.grounded, spin: p.spin > 0, flap: p.flapT > 0, pose: KART ? "kart" : SKY ? "glide" : state === "finish" ? "dance" : p.celebrate > 0.05 && state !== "race" ? "celebrate" : p.stg > 0 ? "stagger" : p.down > 0 ? "down" : p.stun > 0 && !p.grounded && p.hitAir ? "tumble" : p.stun > 0 ? "stun" : p.dive ? "dive" : p.rec > 0 ? "recover" : p.stb > 0 ? "stumble" : "run", rec: p.rec / DIVE_REC, dance: p.dance, stg: p.stg / STG_T, turn: p.turn, down: p.down, stb: p.stb / STUMBLE_T, skid: p.skid, ice: p.ice }, dt);
        if (KART) drawKart(dt);   /* the kart, with the character placed on its seat */
        if (SKY) drawGlider(dt);   /* the glider, with the character hanging under the wing */
        if (p.celebrate > 0 && state === "race") av.root.position.y += 0;
        // coins spin (only the ones near)
        coinT += dt; if (coinMesh) { for (var ci = 0; ci < coins.length; ci++) { var cc = coins[ci]; if (cc.got) { tmpO.scale.setScalar(0); } else if (Math.abs(cc.z - p.z) < 90) { tmpO.position.set(cc.x, cc.y + Math.sin(coinT * 3 + ci) * 0.12, cc.z); tmpO.rotation.set(0, coinT * 3 + ci, 0); tmpO.scale.setScalar(1); } else { tmpO.scale.setScalar(1); tmpO.position.set(cc.x, cc.y, cc.z); tmpO.rotation.set(0, ci, 0); } tmpO.updateMatrix(); coinMesh.setMatrixAt(ci, tmpO.matrix); } coinMesh.instanceMatrix.needsUpdate = true; }
        drawBots(dt); updateGhost(dt); updateModeHud(dt);
        updateParticles(dt); updateCamera(dt); updateGateFade(dt); ambient && ambient(dt);
        // sun follows the runner (snapped, so shadows do not swim)
        var stp = 48 / (QCFG[Q].shadow || 1024) * 32, sx = Math.round(p.x / stp) * stp, sz = Math.round((p.z - 8) / stp) * stp;
        sun.position.set(sx - 16, 34, sz + 12); sun.target.position.set(sx, 0, sz); sun.target.updateMatrixWorld();
        // HUD
        elPF.style.transform = "scaleX(" + clamp(-p.z / finishF, 0, 1).toFixed(4) + ")"; elMe.style.left = (clamp(-p.z / finishF, 0, 1) * 100).toFixed(2) + "%";
        hudAcc += dt; if (hudAcc > 0.05) { hudAcc = 0; elTime.textContent = SURV ? fmt(Math.max(0, (RU.time || 90) * 1000 - R.rawMs)) : fmt(R.rawMs + R.penaltyMs); }
        if (bannerT > 0) { bannerT -= dt; if (bannerT <= 0) elBanner.hidden = true; }
        if (fadeDir) { fade = clamp(fade + fadeDir * dt * 2.2, 0, 1); elFade.style.opacity = fade; if (fade <= 0 || fade >= 1) fadeDir = 0; }
      }
      renderer.render(scene, camera);
    }

    /* ---------- start ---------- */
    function start() {
      applyQuality(Q); resize(); buildWorld(); buildProgress(); showTouch();
      p.x = startPos.x; p.y = startPos.y + PH + 0.05; p.z = startPos.z; p.cp = -1; p.face = Math.PI; camSnap = true;
      elMe.innerHTML = ""; renderer.compile(scene, camera);
      // warm up one frame so the first race frame is smooth
      (RU.bots || []).forEach(function (d, i) { bots.push(makeBot(d, i)); }); placeBots(); makeGhost(); modeHud();
      for (var i = 0; i < 4; i++) simStep(1 / 60);
      setState("intro"); last = performance.now(); raf = requestAnimationFrame(frame);
      timers.push(setTimeout(function () { elLoad.classList.add("done"); timers.push(setTimeout(function () { elLoad.remove(); }, 500)); }, 250));
    }
    function dispose() {
      if (disposed) return; disposed = true; cancelAnimationFrame(raf); timers.forEach(clearTimeout);
      listeners.forEach(function (l) { l[0].removeEventListener(l[1], l[2], l[3]); });
      try { av.dispose(); } catch (e) {} bots.forEach(function (b) { try { b.av.dispose(); } catch (e) {} }); try { ghost && ghost.av.dispose(); } catch (e) {} ghostMats.forEach(function (m) { m.dispose(); }); geos.forEach(function (g) { g.dispose(); }); texs.forEach(function (t) { t.dispose(); }); Object.keys(mats).forEach(function (k) { try { mats[k].dispose(); } catch (e) {} });
      scene.traverse(function (m) { if (m.geometry) m.geometry.dispose(); if (m.material) (Array.isArray(m.material) ? m.material : [m.material]).forEach(function (x) { x.map && x.map.dispose(); x.dispose(); }); });
      if (sun.shadow.map) sun.shadow.map.dispose(); pm.dispose && pm.dispose(); coinMesh && coinMesh.dispose();
      renderer.dispose(); try { renderer.forceContextLoss(); } catch (e) {} sfx.close();
      canvas.remove(); hud.remove();
    }
    return { start: start, dispose: dispose, sfx: sfx, scene: scene, camera: camera, renderer: renderer, p: p, state: function () { return state; }, debug: { p: p, R: R, gates: gates, roadX: function (f) { return kpath ? roadX(f) : 0; }, checkpoints: checkpoints, solids: solids, dyn: dyn, bots: bots, sweeps: sweeps, finishers: finishers, standings: standings, B: B, get Q() { return Q; }, get finishF() { return finishF; }, setState: setState } };
  };
})();
