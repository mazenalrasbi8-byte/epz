/* Gate Rush — screens: the level page (29 open levels), game modes, Book lessons, race launcher and results. The weekly race was removed in Dec 2026 (epz-patch:levels). */
(function () {
  var GR = (window.GR = window.GR || {});
  var H = function () { return window.GR_HOST; };
  var net = function () { return GR.net; };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var ui = (GR.ui = {});

  /* =====================================================================  CSS (injected once) */
  var CSS = "\
.gr-wrap{width:100%;max-width:960px;min-width:0;flex:1 1 0%;margin:0 auto;padding:0 0 28px;color:var(--gr-navy);overflow-x:clip}.gr-head{max-width:100%}.gr-wrap *{box-sizing:border-box}.gr-wrap .muted{color:var(--muted,#56618A)}\
.gr-head{position:relative;overflow:hidden;border-radius:22px;background:linear-gradient(135deg,var(--gr-teal) 0%,var(--gr-tealD) 100%);color:#fff;padding:18px 16px 16px;min-height:150px;box-shadow:var(--shadow)}\
.gr-head h1{margin:0;font-family:var(--gr-head,'Kalam','Lexend',sans-serif);font-size:2.2rem;line-height:1;letter-spacing:.5px;color:#fff}.gr-head h1 b{color:var(--gr-gold)}\
.gr-head p{margin:6px 0 0;font-weight:700;font-size:.92rem;max-width:62%;line-height:1.35;opacity:.95}\
.gr-fort{position:absolute;right:-4px;bottom:0;width:40%;max-width:190px;height:auto;pointer-events:none;opacity:.95}\
.gr-headrow{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:14px;position:relative}\
.gr-pill{display:inline-flex;align-items:center;gap:6px;background:rgba(255,255,255,.18);border-radius:999px;padding:5px 11px;font-weight:800;font-size:.78rem;white-space:nowrap}\
.gr-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 20px;font:inherit;font-weight:900;font-size:1rem;color:var(--gr-navy);background:var(--gr-gold);border:3px solid var(--gr-navy);border-radius:14px;box-shadow:0 4px 0 var(--gr-navy);cursor:pointer;transition:transform .12s,box-shadow .12s,filter .15s}\
.gr-btn:hover{filter:brightness(1.05)}.gr-btn:active{transform:translateY(3px);box-shadow:0 1px 0 var(--gr-navy)}.gr-btn.sm{min-height:40px;padding:0 14px;font-size:.88rem;box-shadow:0 3px 0 var(--gr-navy)}.gr-btn.ghost{background:#fff}.gr-btn.wide{width:100%}\
.gr-btn:focus-visible,.gr-lvl:focus-visible,.gr-seg button:focus-visible,.gr-back:focus-visible,.gr-opt:focus-visible,.gr-mapc:focus-visible,.gr-les:focus-visible{outline:3px solid var(--gr-teal);outline-offset:2px}\
.gr-sec{margin-top:18px}.gr-sec>h2{margin:0 0 4px;font-family:var(--gr-head,'Kalam','Lexend',sans-serif);font-size:1.3rem;line-height:1.2;color:var(--gr-navy)}\
.gr-sub{margin:0 0 10px;font-size:.86rem;font-weight:600;line-height:1.4;color:var(--muted,#56618A)}\
.gr-card{background:var(--surface,#fff);border-radius:18px;box-shadow:0 1px 3px rgb(23 34 77 / .12),0 6px 16px rgb(23 34 77 / .06);padding:14px;margin-top:12px;color:var(--gr-navy)}\
.gr-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0 0}.gr-stats div{background:var(--surface-2,#EEF2FA);border-radius:14px;padding:9px 4px;text-align:center;min-width:0}\
.gr-stats b{display:block;font-size:1.2rem;line-height:1.2}.gr-stats span{display:block;font-size:.68rem;font-weight:800;color:var(--muted,#56618A);line-height:1.2;margin-top:2px}\
.gr-card .gr-btn.wide{margin-top:14px;min-height:54px;font-size:1.1rem}\
.gr-how{margin-top:12px;background:var(--surface,#fff);border-radius:16px;box-shadow:0 1px 3px rgb(23 34 77 / .1);padding:0 14px}.gr-how summary{cursor:pointer;min-height:46px;display:flex;align-items:center;font-weight:800;font-size:.92rem;list-style:none}.gr-how summary::-webkit-details-marker{display:none}.gr-how summary:after{content:\"+\";margin-left:auto;font-size:1.3rem;font-weight:900}.gr-how[open] summary:after{content:\"–\"}\
.gr-how ul{margin:0 0 12px;padding-left:18px;font-size:.86rem;line-height:1.45;font-weight:600}.gr-how li{margin:4px 0}\
.gr-opts{display:grid;grid-template-columns:1fr 1fr;gap:8px}\
.gr-opt{display:flex;flex-direction:column;gap:3px;text-align:left;font:inherit;color:var(--gr-navy);background:var(--surface,#fff);border:2px solid transparent;border-radius:16px;padding:12px;min-height:84px;box-shadow:0 1px 3px rgb(23 34 77 / .14);cursor:pointer;transition:transform .12s,background .15s,border-color .15s}\
.gr-opt:active{transform:scale(.97)}.gr-opt b{font-size:.98rem;display:flex;align-items:center;gap:6px;line-height:1.2}.gr-opt span{font-size:.78rem;font-weight:600;line-height:1.35;color:var(--muted,#56618A)}\
.gr-opt.on{background:#fff;border-color:var(--gr-teal);box-shadow:0 0 0 3px rgb(43 65 196 / .18)}.gr-opt.on b:after{content:\"✓\";margin-left:auto;color:var(--gr-teal);font-weight:900}\
.gr-maps{display:grid;grid-template-columns:1fr;gap:8px}@media (min-width:480px){.gr-maps{grid-template-columns:1fr 1fr}}\
.gr-mapc{display:grid;grid-template-columns:52px minmax(0,1fr) auto;gap:10px;align-items:center;text-align:left;font:inherit;color:var(--gr-navy);background:var(--surface,#fff);border:0;border-radius:16px;padding:10px 12px 10px 10px;min-height:76px;box-shadow:0 1px 3px rgb(23 34 77 / .14);cursor:pointer;transition:transform .12s,box-shadow .15s}\
.gr-mapc:hover{box-shadow:0 4px 14px rgb(23 34 77 / .16)}.gr-mapc:active{transform:scale(.98)}\
.gr-mapc .mi{width:52px;height:52px;border-radius:14px;display:grid;place-items:center;font-size:1.6rem;background:linear-gradient(160deg,var(--mc),color-mix(in srgb,var(--mc) 55%,#17224D))}\
.gr-mapc .tx{min-width:0}.gr-mapc small{display:block;font-weight:800;font-size:.68rem;letter-spacing:.04em;text-transform:uppercase;color:var(--muted,#56618A)}.gr-mapc b{display:block;font-size:.98rem;line-height:1.2}\
.gr-mapc .tp{display:block;font-size:.78rem;font-weight:700;color:var(--gr-teal);line-height:1.25}\
.gr-tags{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}.gr-tag{font-size:.66rem;font-weight:800;padding:2px 8px;border-radius:999px;background:var(--surface-2,#EEF2FA);color:var(--gr-navy);white-space:nowrap}.gr-tag.ok{background:var(--good-bg,#DDF5E6);color:var(--good-ink,#0D5530)}\
.gr-play{flex:none;display:inline-flex;align-items:center;gap:4px;min-height:38px;padding:0 12px;border-radius:999px;background:var(--gr-gold);color:var(--gr-navy);font-weight:900;font-size:.82rem;border:2px solid var(--gr-navy)}\
.gr-unit{margin:16px 0 6px;font-size:.95rem;font-family:var(--gr-head,'Kalam','Lexend',sans-serif)}\
.gr-les{display:flex;align-items:center;gap:10px;width:100%;text-align:left;font:inherit;color:var(--gr-navy);background:var(--surface,#fff);border:0;border-radius:14px;box-shadow:0 1px 3px rgb(23 34 77 / .12);padding:10px 12px;margin:0 0 6px;min-height:52px;cursor:pointer;transition:transform .1s}.gr-les:active{transform:scale(.98)}\
.gr-les .em{font-size:1.3rem;flex:none}.gr-les .tx{flex:1;min-width:0}.gr-les b{display:block;font-size:.9rem;line-height:1.25}.gr-les small{display:block;font-size:.72rem;font-weight:700;color:var(--muted,#56618A)}\
.gr-av{width:44px;height:44px;border-radius:50%;overflow:hidden;background:var(--gr-sky,#E3EAF6);display:grid;place-items:center;flex:none}.gr-av svg{width:100%;height:100%}\
.gr-state{text-align:center;padding:26px 16px;background:var(--surface,#fff);border-radius:18px;box-shadow:0 1px 3px rgb(23 34 77 / .12);margin-top:12px}.gr-state .ico{width:52px;height:52px;border-radius:50%;margin:0 auto 10px;display:grid;place-items:center;background:var(--surface-2,#EEF2FA);color:var(--gr-teal)}\
.gr-state h3{margin:0 0 4px;font-size:1.05rem}.gr-state p{margin:0 auto 12px;max-width:34ch;font-size:.86rem;font-weight:600;line-height:1.45;color:var(--muted,#56618A)}\
.gr-pack{display:inline-block;margin:3px 3px 0 0;padding:2px 8px;border-radius:999px;color:#fff;font-size:.66rem;font-weight:800}\
.gr-prize{text-align:center}.gr-prize .gr-av{width:120px;height:120px;margin:6px auto}.gr-prize h2{font-size:1.7rem}\
.gr-go{display:flex;width:100%;align-items:center;justify-content:center;gap:10px;min-height:52px;font:inherit;font-weight:900;font-size:1.1rem;color:var(--gr-navy);background:var(--gr-gold);border:3px solid var(--gr-navy);border-radius:14px;box-shadow:0 4px 0 var(--gr-navy);cursor:pointer}.gr-go:active{transform:translateY(3px);box-shadow:0 1px 0 var(--gr-navy)}\
/* ---------- the level page (epz-patch:levels) ---------- */\
.gr-prog{position:relative;z-index:1;display:flex;align-items:center;gap:10px;margin-top:12px;max-width:min(100%,300px)}.gr-prog .gr-av{width:40px;height:40px;background:rgba(255,255,255,.9);border:2px solid #fff}.gr-prog b{font-weight:900;font-size:1rem;white-space:nowrap}\
.gr-pbar{flex:1;min-width:90px;height:12px;border-radius:99px;background:rgba(19,35,47,.35);overflow:hidden;border:2px solid rgba(255,255,255,.6)}.gr-pbar i{display:block;height:100%;background:var(--gr-gold);border-radius:99px}\
.gr-seg{display:inline-flex;align-items:center;gap:4px;background:var(--surface,#fff);border-radius:999px;padding:4px;box-shadow:0 1px 3px rgb(23 34 77 / .14)}.gr-seg span{font-weight:800;font-size:.8rem;padding:0 8px;color:var(--muted,#56618A)}\
.gr-seg button{font:inherit;font-weight:800;font-size:.85rem;min-height:36px;padding:0 14px;border:0;border-radius:999px;background:none;color:var(--gr-navy);cursor:pointer}.gr-seg button.on{background:var(--gr-navy);color:#fff}\
.gr-sec>h2 .gr-cnt{font-family:'Lexend',system-ui,sans-serif;font-size:.78rem;font-weight:800;color:var(--muted,#56618A);margin-left:6px}\
.gr-lvls{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr));gap:10px}\
.gr-lvl{display:grid;grid-template-columns:88px minmax(0,1fr) auto;gap:12px;align-items:center;text-align:left;font:inherit;color:var(--gr-navy);background:var(--surface,#fff);border:0;border-radius:18px;padding:10px 12px 10px 10px;box-shadow:0 1px 3px rgb(23 34 77 / .14);cursor:pointer;transition:transform .12s,box-shadow .15s}\
.gr-lvl:hover{box-shadow:0 4px 14px rgb(23 34 77 / .16)}.gr-lvl:active{transform:scale(.98)}.gr-lvl.done{background:linear-gradient(90deg,color-mix(in srgb,var(--mc) 10%,#fff),var(--surface,#fff) 60%)}\
.gr-lvl .pv{position:relative;width:88px;height:72px;border-radius:14px;overflow:hidden;background:linear-gradient(170deg,color-mix(in srgb,var(--mc) 35%,#fff),var(--mc));border:2px solid var(--gr-navy)}.gr-lvl .pv svg{position:absolute;inset:0;width:100%;height:100%}\
.gr-lvl .pv i{position:absolute;font-style:normal}.gr-lvl .num{left:4px;top:4px;min-width:24px;height:24px;padding:0 5px;border-radius:8px;background:var(--gr-navy);color:#fff;font-weight:900;font-size:.82rem;display:grid;place-items:center}\
.gr-lvl .ic{right:4px;top:2px;font-size:1.2rem}.gr-lvl .ok{right:4px;bottom:4px;width:22px;height:22px;border-radius:50%;background:#1F9D55;color:#fff;font-weight:900;font-size:.8rem;display:grid;place-items:center;border:2px solid #fff}\
.gr-lvl .tx{min-width:0}.gr-lvl small{display:flex;align-items:center;gap:6px;font-weight:800;font-size:.7rem;letter-spacing:.03em;text-transform:uppercase;color:var(--muted,#56618A)}.gr-lvl b{display:block;font-size:1rem;line-height:1.2;margin-top:2px}\
.gr-lvl .tp{display:block;font-size:.76rem;font-weight:700;color:var(--gr-teal);line-height:1.25}\
.gr-lvl .st{display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:5px;font-size:.72rem;font-weight:700;color:var(--muted,#56618A)}.gr-lvl .st b{display:inline;font-size:.78rem;color:var(--gr-navy);margin:0}\
.gr-dc{padding:1px 7px;border-radius:999px;font-size:.64rem;letter-spacing:.04em;color:#fff}.gr-dc.d-e{background:#1F9D55}.gr-dc.d-m{background:#2F6FDE}.gr-dc.d-h{background:#C2413B}.gr-dc.d-s{background:#7C3AED}\
.gr-top{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:6px 0 10px}.gr-top h2{margin:0;font-family:var(--gr-head,'Kalam','Lexend',sans-serif);font-size:1.5rem}\
.gr-back{font:inherit;font-weight:800;font-size:.88rem;min-height:40px;padding:0 14px;border:0;border-radius:999px;background:var(--surface,#fff);color:var(--gr-navy);box-shadow:0 1px 3px rgb(23 34 77 / .14);cursor:pointer}\
.gr-gm .gr-opt span{display:block}.grx-lvdone{display:inline-block;background:#1F9D55;color:#fff;font-weight:900;font-size:.8rem;padding:3px 12px;border-radius:99px;border:2px solid var(--gr-navy);margin-bottom:6px}\
.grx-acts .grx-btn{min-height:48px}\
@media (max-width:359px){.gr-head h1{font-size:1.9rem}.gr-head p{max-width:100%}.gr-fort{display:none}.gr-opts{grid-template-columns:1fr}.gr-lvl{grid-template-columns:72px minmax(0,1fr);gap:10px}.gr-lvl .pv{width:72px;height:62px}.gr-lvl .gr-play{grid-column:1/-1;justify-content:center}}\
@media (prefers-reduced-motion:reduce){.gr-skel{animation:none}.gr-btn,.gr-opt,.gr-mapc,.gr-les,.gr-lvl{transition:none}}\
/* ---------- fullscreen game stage ---------- */\
.grx-stage{position:fixed;inset:0;z-index:9000;background:#CDE9F2;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;overscroll-behavior:none;font-family:'Lexend',system-ui,sans-serif}\
body.grx-playing{overflow:hidden;overscroll-behavior:none}body.grx-playing .tabbar{display:none}\
.grx-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}\
.grx-hud{position:absolute;inset:0;pointer-events:none;color:#fff;overflow:hidden}.grx-hud button{pointer-events:auto}\
.grx-top{position:absolute;left:0;right:0;top:0;padding:max(10px,env(safe-area-inset-top)) 12px 0;display:flex;flex-direction:column;gap:8px}\
.grx-prog{position:relative;height:14px;border-radius:99px;background:rgba(19,35,47,.55);border:3px solid var(--gr-navy);margin:0 4px}.grx-pf{position:absolute;inset:0;background:linear-gradient(90deg,var(--gr-teal),var(--gr-gold));transform-origin:0 50%;transform:scaleX(0);border-radius:99px}\
.grx-pm{position:absolute;inset:0}.grx-pm u{position:absolute;top:-3px;width:6px;height:14px;margin-left:-3px;background:#fff;border:2px solid var(--gr-navy);border-radius:3px}.grx-pm s{position:absolute;top:-6px;width:12px;height:20px;margin-left:-12px;background:repeating-conic-gradient(#13232F 0 25%,#fff 0 50%) 0 0/8px 8px;border:2px solid var(--gr-navy)}\
.grx-me{position:absolute;top:-5px;width:20px;height:20px;margin-left:-10px;border-radius:50%;background:var(--gr-gold);border:3px solid var(--gr-navy)}\
.grx-stats{display:flex;gap:8px;align-items:center;justify-content:space-between}\
.grx-time{font-weight:900;font-size:1.25rem;font-variant-numeric:tabular-nums;background:rgba(19,35,47,.78);padding:4px 12px;border-radius:12px;border:3px solid var(--gr-navy)}\
.grx-pen{font-weight:900;background:var(--gr-red);padding:3px 9px;border-radius:10px;border:3px solid var(--gr-navy)}.grx-pen.pop{animation:grxpop .4s}\
.grx-coins{margin-left:auto;display:flex;align-items:center;gap:6px;font-weight:900;font-size:1.1rem;background:rgba(19,35,47,.78);padding:4px 12px;border-radius:12px;border:3px solid var(--gr-navy)}.grx-coins i{width:16px;height:16px;border-radius:50%;background:var(--gr-gold);border:2px solid #fff;display:block}\
.grx-pause{width:42px;height:38px;font:900 14px system-ui;letter-spacing:2px;color:#fff;background:rgba(19,35,47,.78);border:3px solid var(--gr-navy);border-radius:12px}\
.grx-q{position:absolute;left:50%;top:max(84px,calc(env(safe-area-inset-top) + 72px));transform:translateX(-50%);width:min(92vw,640px);background:rgba(19,35,47,.92);border:3px solid var(--gr-gold);border-radius:16px;padding:8px 12px 10px;animation:grxin .3s}\
.grx-q em{font-style:normal;font-size:.7rem;font-weight:800;color:var(--gr-gold);letter-spacing:.8px;text-transform:uppercase}.grx-q b{display:block;font-size:1.05rem;line-height:1.25;margin:2px 0 7px}\
.grx-q div{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.grx-q span{background:#FFF6E2;color:var(--gr-navy);border-radius:10px;padding:6px 6px;font-weight:800;font-size:.8rem;line-height:1.15;text-align:center;display:flex;flex-direction:column;align-items:center;gap:2px;word-break:break-word}\
.grx-q span i{font-style:normal;background:var(--gr-navy);color:#fff;width:20px;height:20px;border-radius:50%;display:grid;place-items:center;font-size:.72rem}\
.grx-banner{position:absolute;left:50%;top:34%;transform:translateX(-50%);width:min(88vw,460px);text-align:center;border:4px solid var(--gr-navy);border-radius:18px;padding:10px 14px;box-shadow:0 5px 0 var(--gr-navy);animation:grxpop .35s}\
.grx-banner b{display:block;font-size:1.7rem;font-family:'Kalam','Lexend',sans-serif}.grx-banner span{display:block;font-weight:700;font-size:.9rem;line-height:1.3}.grx-banner u{text-decoration:none;background:#fff;color:var(--gr-navy);padding:0 6px;border-radius:6px}\
.grx-banner.ok{background:#3DDC84;color:var(--gr-navy)}.grx-banner.bad{background:var(--gr-red);color:#fff}\
.grx-count{position:absolute;left:0;right:0;top:30%;text-align:center;font-weight:900;font-size:7rem;font-family:'Kalam','Lexend',sans-serif;color:#fff;text-shadow:0 6px 0 var(--gr-navy),4px 4px 0 var(--gr-navy),-4px 4px 0 var(--gr-navy),4px -3px 0 var(--gr-navy),-4px -3px 0 var(--gr-navy);animation:grxpop .5s}.grx-count.go{color:var(--gr-gold)}\
.grx-fade{position:absolute;inset:0;background:#fff;opacity:0}\
.grx-touch{display:none}.is-touch .grx-touch{display:block}\
.grx-joy{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:124px;height:124px;border-radius:50%;background:rgba(19,35,47,.38);border:4px solid rgba(255,255,255,.7);pointer-events:auto;touch-action:none;display:grid;place-items:center}\
.grx-knob{width:56px;height:56px;border-radius:50%;background:rgba(255,255,255,.9);border:4px solid var(--gr-navy);pointer-events:none;will-change:transform}\
.grx-jump{position:absolute;right:max(22px,env(safe-area-inset-right));bottom:max(30px,env(safe-area-inset-bottom));width:96px;height:96px;border-radius:50%;font:900 .95rem 'Lexend',system-ui;color:var(--gr-navy);background:var(--gr-gold);border:5px solid var(--gr-navy);box-shadow:0 5px 0 var(--gr-navy);touch-action:none;pointer-events:auto}.grx-jump.on{transform:translateY(4px);box-shadow:0 1px 0 var(--gr-navy);background:#FFD86B}\
.grx-load{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:linear-gradient(#13232F,#0B7A63);color:#fff;transition:opacity .45s;z-index:5}.grx-load.done{opacity:0}.grx-load b{font:900 2.4rem 'Kalam','Lexend',sans-serif;color:var(--gr-gold)}.grx-load span{font-weight:700;opacity:.85}\
.grx-spin{width:46px;height:46px;border:6px solid rgba(255,255,255,.25);border-top-color:var(--gr-gold);border-radius:50%;animation:grxspin .8s linear infinite}\
.grx-pausebox,.grx-results{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(19,35,47,.7);pointer-events:auto;padding:14px;overflow:auto;z-index:4}\
.grx-pausebox>div{background:#FFF6E2;color:var(--gr-navy);border:4px solid var(--gr-navy);border-radius:20px;padding:16px;display:flex;flex-direction:column;gap:10px;width:min(86vw,320px);box-shadow:0 6px 0 var(--gr-navy)}.grx-pausebox h3{margin:0;font:1.9rem 'Kalam','Lexend',sans-serif;text-align:center}\
.grx-btn{font:inherit;font-weight:900;font-size:1rem;padding:12px;border:3px solid var(--gr-navy);border-radius:14px;background:#fff;color:var(--gr-navy);box-shadow:0 4px 0 var(--gr-navy);cursor:pointer;pointer-events:auto}.grx-btn:active{transform:translateY(3px);box-shadow:0 1px 0 var(--gr-navy)}.grx-btn.pri{background:var(--gr-gold)}\
.grx-res{background:#FFF6E2;color:var(--gr-navy);border:4px solid var(--gr-navy);border-radius:22px;box-shadow:0 7px 0 var(--gr-navy);padding:16px;width:min(94vw,470px);animation:grxin .5s;text-align:center;margin:auto}\
.grx-res h2{margin:0;font:2.3rem 'Kalam','Lexend',sans-serif;line-height:1}.grx-res .tm{font-weight:900;font-size:2.6rem;font-variant-numeric:tabular-nums;margin:2px 0}\
.grx-res .pts{display:inline-block;background:var(--gr-navy);color:var(--gr-gold);font-weight:900;font-size:1.5rem;border-radius:14px;padding:4px 16px;margin:4px 0}\
.grx-res .badge{display:inline-block;background:var(--gr-red);color:#fff;font-weight:900;font-size:.8rem;padding:3px 10px;border-radius:99px;border:2px solid var(--gr-navy);margin-left:6px;animation:grxpop .6s}\
.grx-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin:10px 0}.grx-grid div{background:#fff;border:2px solid var(--gr-navy);border-radius:12px;padding:7px 2px}.grx-grid b{display:block;font-size:1.25rem}.grx-grid span{font-size:.68rem;font-weight:800;opacity:.75}\
.grx-rank{font-weight:800;margin:6px 0;font-size:.95rem}.grx-acts{display:flex;flex-direction:column;gap:8px;margin-top:10px}\
@keyframes grxpop{0%{transform:translateX(-50%) scale(.6);opacity:0}60%{transform:translateX(-50%) scale(1.08)}100%{transform:translateX(-50%) scale(1);opacity:1}}\
.grx-pen.pop{animation:grxpop2 .4s}@keyframes grxpop2{0%{transform:scale(1.6)}100%{transform:scale(1)}}\
.grx-res,.gr-prize{animation-name:grxin2}@keyframes grxin2{from{transform:translateY(24px) scale(.94);opacity:0}to{transform:none;opacity:1}}\
@keyframes grxin{from{opacity:0}to{opacity:1}}@keyframes grxspin{to{transform:rotate(360deg)}}\
.grx-count{transform:none}@keyframes grxcount{0%{transform:scale(.5);opacity:0}100%{transform:scale(1);opacity:1}}.grx-count{animation-name:grxcount}\
@media (prefers-reduced-motion:reduce){.grx-banner,.grx-count,.grx-res{animation:none}}\
.grx-split{position:absolute;right:12px;top:max(130px,calc(env(safe-area-inset-top) + 118px));font-weight:900;font-size:1.05rem;padding:4px 12px;border-radius:12px;border:3px solid var(--gr-navy);color:#fff;animation:grxin .25s}.grx-split.ok{background:#1F9D55}.grx-split.bad{background:#C2413B}\
.grx-mode{position:absolute;left:12px;top:max(130px,calc(env(safe-area-inset-top) + 118px));font-weight:800;font-size:.85rem;padding:4px 12px;border-radius:12px;border:3px solid var(--gr-navy);background:rgba(19,35,47,.78);color:#fff}.grx-mode b{font-size:1.15rem;color:var(--gr-gold)}.grx-mode span{color:#CFE3F0}.grx-mode .sh{color:#5EF2E0;font-weight:900}\
.grx-quiz{position:absolute;inset:0;display:grid;place-items:center;background:rgba(19,35,47,.55);z-index:5;pointer-events:auto;animation:grxin .25s}.grx-quiz>div{width:min(92vw,560px);background:#13232F;border:4px solid var(--gr-gold);border-radius:18px;padding:12px 14px 14px;color:#fff}\
.grx-quiz em{font-style:normal;font-size:.72rem;font-weight:800;color:var(--gr-gold);letter-spacing:.8px;text-transform:uppercase}.grx-quiz b{display:block;font-size:1.1rem;line-height:1.3;margin:4px 0 10px}\
.grx-qo{display:grid;gap:8px}.grx-qo button{display:flex;align-items:center;gap:10px;text-align:left;background:#FFF6E2;color:var(--gr-navy);border:3px solid var(--gr-navy);border-radius:12px;padding:9px 10px;font:800 .95rem 'Lexend',system-ui,sans-serif;cursor:pointer}\
.grx-qo button i{font-style:normal;background:var(--gr-navy);color:#fff;width:24px;height:24px;flex:none;border-radius:50%;display:grid;place-items:center;font-size:.78rem}\
.grx-quiz s{display:block;height:6px;border-radius:4px;background:rgba(255,255,255,.15);margin-top:10px;overflow:hidden}.grx-quiz u{display:block;height:100%;background:var(--gr-gold);transform-origin:left}\
.grx-surv .grx-prog{visibility:hidden}.gr-opts.gr-gm{grid-template-columns:1fr 1fr}.gr-gm .gr-opt{min-height:70px;padding:10px}\
.gr-steps{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:6px}.gr-steps li{display:flex;flex-direction:column;background:var(--surface,#fff);border-radius:12px;padding:8px 12px;box-shadow:0 1px 3px rgb(23 34 77 / .14)}.gr-steps b{font-weight:800}.gr-steps span{font-size:.85rem;opacity:.8}\
.grx-stand{list-style:none;margin:8px 0;padding:0;display:grid;gap:4px;text-align:left;max-height:34vh;overflow:auto}.grx-stand li{display:grid;grid-template-columns:28px 1fr auto;align-items:center;gap:8px;background:#fff;border:2px solid #D9DDE2;border-radius:10px;padding:4px 10px;font-size:.88rem}\
.grx-stand li.ok{border-color:#1F9D55;background:#E9F8EF}.grx-stand li.me{box-shadow:0 0 0 3px var(--gr-gold)}.grx-stand i{font-style:normal;font-weight:900}.grx-stand span{font-size:.78rem;opacity:.75}\
.grx-ask .grx-results{background:#13232F}.grx-ask-q{text-align:left;margin:12px 0 4px}.grx-ask-q em{font-style:normal;font-size:.72rem;font-weight:800;color:#B07A00;letter-spacing:.6px;text-transform:uppercase}.grx-ask-q b{display:block;font-size:1.1rem;line-height:1.3;margin:4px 0 10px}\
.grx-qo button.ok{background:#C8F0D8;border-color:#1F9D55}.grx-qo button.bad{background:#F8D0CD;border-color:#C2413B}.grx-ask-fb{font-weight:800;margin:6px 0 0}.grx-ask-fb.ok{color:#1F7A45}.grx-ask-fb.bad{color:#A3322D}\
@media (max-height:480px){.grx-q{top:62px}.grx-q b{font-size:.9rem}.grx-banner{top:24%}.grx-count{font-size:5rem;top:20%}}\
";
  function injectCss() { if (document.getElementById("gr-css")) return; var s = document.createElement("style"); s.id = "gr-css"; s.textContent = CSS; document.head.appendChild(s); }

  /* =====================================================================  small helpers */
  var ord = function (n) { var s = ["th", "st", "nd", "rd"], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); };
  var weekLabel = function (w) { try { var d = new Date(w + "T00:00:00Z"); return d.toLocaleDateString(undefined, { day: "numeric", month: "short", timeZone: "UTC" }); } catch (e) { return w; } };
  var packSpan = function (id) { var p = GR.PACKS[id - 1]; return p ? '<span class="gr-pack" style="background:' + p.col + '">' + esc(p.name) + "</span>" : ""; };
  var avHtml = function (cfg, size) { var h = H(); try { return h.avatarSvg(cfg || null, size || 44); } catch (e) { return ""; } };
  ui.packItems = function (id) { return ["hat:grcrown" + id, "extra:grcape" + id, "gl:grvisor" + id]; };

  /* =====================================================================  epz-patch:levels — the weekly race was removed (Dec 2026)
     Once, the first time a class student opens Gate Rush after the update, the old server is asked for prizes already won in
     finished weeks and for the outfit packs owned there. After that Gate Rush never calls the server: levels are saved on this phone. */
  var CLOSED = "gr-weekly-closed";
  ui.closeWeekly = async function () {
    var n = net(), h = H(), mark = function () { try { localStorage.setItem(CLOSED, String(Date.now())); } catch (e) {} };
    try { if (localStorage.getItem(CLOSED)) return; } catch (e) { return; }
    if (!n.canCompete()) { mark(); return; }
    var info = await n.sync();
    if (!info) { if (n.state === "missing") mark(); return; }   /* no connection: try again next time */
    var keys = []; (info.packs || []).forEach(function (id) { keys = keys.concat(ui.packItems(id)); }); keys.length && h.grantItems(keys);
    if (info.pending && info.pending.length) {
      var got = null; try { got = await n.claim(); } catch (e) { return; }
      if (got && got.length) {
        var pts = 0, packs = []; got.forEach(function (r) { pts += r.pts || 0; (r.packs || []).forEach(function (p) { packs.push(p); }); });
        pts > 0 && h.addPoints(pts, "Gate Rush weekly prize");
        packs.forEach(function (id) { h.grantItems(ui.packItems(id)); });
        ui.rewardModal(got, pts, packs);
      }
    }
    mark();
  };
  ui.rewardModal = function (got, pts, packs) {
    var h = H(), top = got.slice().sort(function (a, b) { return a.rank - b.rank; })[0], seen = {}, uniq = packs.filter(function (p) { return seen[p] ? false : (seen[p] = 1); });
    var wear = {}; if (uniq.length) { var id = uniq[0]; wear = { hat: "grcrown" + id, extra: "grcape" + id, gl: "grvisor" + id }; }
    var cfg = Object.assign({}, h.avatarCfg(), wear);
    var m = h.openModal('<div class="gr-prize"><h2>' + (top.rank <= 3 ? "🏆 You placed " + ord(top.rank) + "!" : "Your last weekly prize!") + '</h2><p>Gate Rush week of ' + esc(weekLabel(top.week)) + (got.length > 1 ? " and " + (got.length - 1) + " earlier week" + (got.length > 2 ? "s" : "") : "") + '</p><div class="gr-av">' + avHtml(cfg, 120) + '</div>' +
      '<p><b>+' + pts + ' points</b> added to your score</p>' + (uniq.length ? "<p>" + uniq.map(packSpan).join("") + '</p><p>New exclusive outfit' + (packs.length > 1 ? "s" : "") + " unlocked! Wear them in your avatar maker.</p>" : "") +
      '<p>Gate Rush is now a game of levels: every level is open, and every finished level adds points to your EPZ total.</p><button class="gr-go" type="button" id="gr-ok" style="margin-top:6px">Awesome!</button></div>');
    m.el.querySelector("#gr-ok").addEventListener("click", m.close); try { h.confetti(90); } catch (e) {}
  };

  /* =====================================================================  progress on this phone (epz-patch:levels)
     gr-levels-v1 = { v: 1, lv: { <key>: { plays, done, best, bestMs, q, c, w, pts, ms, perfect } }, packs: [ids shown] }
     <key> is a level id (t01, fort, r01, k1, s1 …), a game mode (m-time-<map>, m-surv-<arena>, m-elim-<round>) or a Book lesson (b-<unit>-<lesson>).
     It starts from the best times already saved in gr-pb-v1 and gr-modes-v1 (those keys are kept as they are). */
  var LKEY = "gr-levels-v1";
  function blankRec() { return { plays: 0, done: 0, best: 0, bestMs: 0, q: 0, c: 0, w: 0, pts: 0, ms: 0, perfect: 0 }; }
  function lstats() {
    try { var o = JSON.parse(localStorage.getItem(LKEY) || "null"); if (o && o.v === 1 && o.lv) { o.packs = o.packs || []; return o; } } catch (e) {}
    var s = { v: 1, lv: {}, packs: [] }, pb = pbs(), ms = mstats();
    Object.keys(pb).forEach(function (id) { if (pb[id] > 0) { var r = blankRec(); r.plays = r.done = 1; r.bestMs = pb[id]; s.lv[id] = r; } });
    ["kart", "sky"].forEach(function (kind) { var o = ms[kind] || {}; Object.keys(o).forEach(function (k) { var id = k.split(":")[0], x = o[k]; if (!x || !x.ms) return; var r = s.lv[id] || (s.lv[id] = blankRec()); r.plays = Math.max(r.plays, x.played || 1); r.done = Math.max(r.done, 1); if (!r.bestMs || x.ms < r.bestMs) r.bestMs = x.ms; }); });
    saveStats(s); return s;
  }
  function saveStats(s) { try { localStorage.setItem(LKEY, JSON.stringify(s)); } catch (e) {} }
  // an attempt counts when a race starts; playing time is added when it ends (finished or left)
  var runKey = null, runT0 = 0;
  function runStart(key) { runKey = key || "x"; runT0 = Date.now(); var s = lstats(), r = s.lv[runKey] || (s.lv[runKey] = blankRec()); r.plays++; saveStats(s); }
  function runEnd() { if (!runKey) return; var s = lstats(), r = s.lv[runKey] || (s.lv[runKey] = blankRec()); r.ms += Math.min(20 * 60e3, Math.max(0, Date.now() - runT0)); saveStats(s); }
  // EPZ points for a finished run, by the site's round rule: 10 per correct answer × the Practice level (Easy 1, Medium 1.5, Hard 2),
  // +20 for a first perfect run, half when the same level (mode, lesson) was finished before. Paid once per run into the EPZ total.
  var MULT = { easy: 1, medium: 1.5, challenge: 2 };
  function settle(key, res, score, note) {
    runEnd(); runKey = key;
    var s = lstats(), r = s.lv[key] || (s.lv[key] = blankRec()), mult = MULT[GR.qs.level()] || 1, c = res.correct || 0, t = res.total || 0;
    var repeat = r.done > 0, base = Math.round(c * 10 * mult), bonus = t > 0 && c === t && !r.perfect ? 20 : 0;
    if (repeat) base = Math.round(base / 2);
    var pts = base + bonus, newBest = score > r.best && r.done > 0;
    r.done++; r.q += t; r.c += c; r.w += res.wrong || 0; r.pts += pts; if (bonus) r.perfect = 1;
    if (score > r.best) r.best = score; if (res.timeMs && (!r.bestMs || res.timeMs < r.bestMs)) r.bestMs = res.timeMs;
    saveStats(s);
    if (pts > 0) try { H().addPoints(pts, note); } catch (e) {}
    var why = pts > 0 ? "+" + pts + " points added to your EPZ total" + (repeat ? " (replay: half points)" : "") + (bonus ? " · +20 for a perfect run" : "") : "No points this time: points come from right answers.";
    return { pts: pts, rec: r, newBest: newBest, note: why, repeat: repeat };
  }
  // the four outfit packs are rewards for finishing whole groups of levels (they used to be weekly prizes)
  var PACK_GOALS = [[1, "every World 1 level", function (L) { return L.world === 1; }], [2, "every World 2 level", function (L) { return L.world === 2; }], [3, "every Challenge Park level", function (L) { return L.world === 3; }], [4, "all " + 29 + " levels", function () { return true; }]];
  function packCheck(quiet) {
    var s = lstats(), h = H(), all = LEVELS(), won = [];
    PACK_GOALS.forEach(function (g) {
      if (s.packs.indexOf(g[0]) >= 0) return;
      var need = all.filter(g[2]); if (!need.every(function (L) { return s.lv[L.id] && s.lv[L.id].done > 0; })) return;
      s.packs.push(g[0]); won.push(g[0]); try { h.grantItems(ui.packItems(g[0])); } catch (e) {}
    });
    if (!won.length) return won;
    saveStats(s);
    if (!quiet) { var m = h.openModal('<div class="gr-prize"><h2>🏆 Outfit pack unlocked!</h2><div class="gr-av">' + avHtml(Object.assign({}, h.avatarCfg(), { hat: "grcrown" + won[0], extra: "grcape" + won[0], gl: "grvisor" + won[0] }), 120) + '</div><p>' + won.map(packSpan).join("") + '</p><p>You finished ' + esc(won.map(function (id) { return PACK_GOALS[id - 1][1]; }).join(" and ")) + '. Wear the crown, cape and visor in your avatar maker.</p><button class="gr-go" type="button" id="gr-ok">Awesome!</button></div>'); m.el.querySelector("#gr-ok").addEventListener("click", m.close); try { h.confetti(90); } catch (e) {} }
    return won;
  }
  function packNote(won) { return won && won.length ? '<div class="grx-rank">🏆 Outfit pack unlocked: ' + won.map(packSpan).join("") + ' Wear it in your avatar maker.</div>' : ""; }

  /* =====================================================================  the Gate Rush page: one screen of levels (no tabs) */
  var view = "levels";
  ui.mount = function () {
    injectCss(); var h = H(), app = h.app; window.scrollTo(0, 0);
    app.dataset.tab = "gaterush"; view = "levels"; draw(); packCheck();
    ui.closeWeekly().catch(function () {});
  };
  function stateHtml(icon, title, text) {
    return '<div class="gr-state"><div class="ico">' + H().icon(icon, 26) + '</div><h3>' + esc(title) + '</h3><p>' + esc(text) + '</p></div>';
  }
  function draw() {
    var h = H(), app = h.app;
    app.innerHTML = '<section class="gr-wrap">' + (view === "levels" ? levelsHtml() : view === "book" ? bookHtml() : modeHtml(view)) + '</section>';
    app.querySelectorAll("[data-back]").forEach(function (b) { b.addEventListener("click", function () { view = "levels"; draw(); window.scrollTo(0, 0); }); });
    app.querySelectorAll("[data-easy]").forEach(function (b) { b.addEventListener("click", function () { setPref("easy", b.dataset.easy === "1"); draw(); }); });
    if (view === "levels") bindLevels(app); else if (view === "book") bindBook(app); else bindModes(app);
  }
  function fortSvg() {
    return '<svg class="gr-fort" viewBox="0 0 240 150" aria-hidden="true"><g stroke="#17224D" stroke-width="4" stroke-linejoin="round"><rect x="10" y="70" width="60" height="80" fill="#D9C7A3"/><rect x="10" y="56" width="14" height="14" fill="#D9C7A3"/><rect x="34" y="56" width="14" height="14" fill="#D9C7A3"/><rect x="56" y="56" width="14" height="14" fill="#D9C7A3"/><rect x="90" y="30" width="70" height="120" fill="#E8C98F"/><rect x="90" y="16" width="16" height="14" fill="#E8C98F"/><rect x="116" y="16" width="16" height="14" fill="#E8C98F"/><rect x="144" y="16" width="16" height="14" fill="#E8C98F"/><path d="M110 150v-34a15 15 0 0 1 30 0v34z" fill="#B07A45"/><rect x="180" y="84" width="50" height="66" fill="#D9C7A3"/><rect x="180" y="70" width="12" height="14" fill="#D9C7A3"/><rect x="204" y="70" width="12" height="14" fill="#D9C7A3"/><path d="M125 16V-6l24 8-24 8" fill="#FFD83D"/></g></svg>';
  }
  /* ---------- topic maps (epz-patch:maps): World 1 and World 2, Topic mode and Book mode, personal bests on this phone ---------- */
  var MAPS = [["t01", "⏰", "Present Simple", "Daily Routine Town", "#F2B632"], ["t02", "🎬", "Present Continuous", "Live TV Studio", "#7C5CFA"], ["t03", "🦴", "Past Simple", "Dinosaur Dig Site", "#E8590C"],
    ["t04", "🚂", "Past Continuous", "Midnight Express", "#2B41C4"], ["t05", "🏆", "Present Perfect", "Hall of Achievements", "#C9A227"], ["t06", "🏛️", "Past Perfect", "Layers of the Ancient Ruins", "#4E9A57"],
    ["t07", "🚀", "Future Simple", "Rocket Launch Base", "#E5484D"], ["t08", "⛈️", "Future Forms", "Weather Forecast Tower", "#46617A"], ["t09", "⏳", "Present Perfect Continuous", "Hourglass Desert", "#C98F12"], ["t10", "🌀", "Mixed Tenses", "Time Portal Gauntlet", "#8B5CF6"],
    // World 2 · Grammar Kingdom
    ["t11", "🌉", "Subject–Verb Agreement", "Twin Bridges Keep", "#3E5BA9"], ["t12", "🏪", "Articles", "Royal Market Square", "#E8590C"], ["t13", "🏰", "Prepositions", "In-On-Under Fortress", "#2A9D8F"],
    ["t14", "🪞", "Pronouns", "Hall of Mirrors", "#8B5CF6"], ["t15", "🎨", "Adjectives & Adverbs", "Painters' Workshop Tower", "#E5484D"], ["t16", "🗼", "Comparatives & Superlatives", "Tallest Tower Climb", "#C9A227"],
    ["t17", "🛡️", "Modal Verbs", "Knight Training Yard", "#B3262A"], ["t18", "🏭", "Passive Voice", "Royal Factory", "#5B6670"], ["t19", "🏜️", "Reported Speech", "Echo Canyon Castle", "#C0643A"], ["t20", "🎪", "Gerunds & Infinitives", "Royal Games Festival", "#2A9D8F"]];
  // epz-patch:obstacles — the Obstacle Lab test course shows only when the page address contains "grlab"
  // epz-patch:racemaps (stage 6): World 3 · Challenge Park, four new practice maps (mixed grammar and vocabulary at the student's level)
  var RMAPS = [["r01", "🏭", "Easy", "Factory", "#E8590C"], ["r02", "🏟️", "Medium", "Rotating Stadium", "#2F6FDE"], ["r03", "🌊", "Hard", "Water Course", "#0FA3B1"], ["r04", "🗼", "Special", "Vertical Tower", "#8B5CF6"]];
  try { if (/grlab/.test(location.search + location.hash)) MAPS.push(["lab", "🧪", "Test course", "Obstacle Lab", "#27C3C3"]); } catch (e) {}
  var WORLDS = [[1, "World 1 · Tenses", "Ten maps for the English tenses."], [2, "World 2 · Grammar Kingdom", "Ten castle maps for grammar topics."], [3, "World 3 · Challenge Park", "Four new maps: Easy, Medium, Hard and Special."]];
  function worldOf(id) { return +String(id).slice(1) > 10 ? 2 : 1; }
  var TOPIC = { t01: "present-simple", t02: "present-continuous", t03: "past-simple", t04: "past-continuous", t05: "present-perfect", t06: "past-perfect", t07: "future-simple", t08: "future-forms", t09: "present-perfect-continuous", t10: "mixed-tenses",
    t11: "subject-verb-agreement", t12: "articles", t13: "prepositions", t14: "pronouns", t15: "adjectives-adverbs", t16: "comparatives-superlatives", t17: "modal-verbs", t18: "passive-voice", t19: "reported-speech", t20: "gerunds-infinitives", lab: "mixed-tenses" };
  function pref() { try { return JSON.parse(localStorage.getItem("gr-maps-pref") || "{}"); } catch (e) { return {}; } }
  function setPref(k, v) { try { var p = pref(); p[k] = v; localStorage.setItem("gr-maps-pref", JSON.stringify(p)); } catch (e) {} }
  function pbs() { try { return JSON.parse(localStorage.getItem("gr-pb-v1") || "{}"); } catch (e) { return {}; } }
  function lessonMap(l, i) {
    var t = (l.title || "").toLowerCase();
    return /present simple/.test(t) ? "t01" : /past simple/.test(t) ? "t03" : /future/.test(t) ? "t08" :
      /article/.test(t) ? "t12" : /compar|superlative/.test(t) ? "t16" : /preposition/.test(t) ? "t13" : /-ing|gerund|infinitive|advice|suggest/.test(t) ? "t20" :
      /passive/.test(t) ? "t18" : /reported/.test(t) ? "t19" : /modal|should|must/.test(t) ? "t17" : /pronoun/.test(t) ? "t14" : /adverb/.test(t) ? "t15" : MAPS[i % 10][0];
  }
  // epz-patch:grvq — the line under a map's name: its grammar focus at the student's level (when that level teaches it) + vocabulary
  var engWait = {};
  function topicLine(m) {
    var f = null; try { f = GR.qs.focusName(TOPIC[m[0]]); } catch (e) {}
    var lv = GR.qs.level(); if (f === null && !engWait[lv]) engWait[lv] = GR.qs.engine().then(function () { var h = H(); h.app.dataset.tab === "gaterush" && view === "levels" && !racing && draw(); }).catch(function () {});
    return (f || "Grammar") + " + Vocabulary";
  }
  // Book mode keeps only the grammar and vocabulary questions of a lesson
  var gvOnly = function (q) { return !q.sk || q.sk === "grammar" || q.sk === "vocabulary"; };
  /* =====================================================================  game modes (epz-patch:modes, stage 3; points since epz-patch:levels)
     Under the levels: Time Attack (any running level against a ghost of your best run), Survival (8 runners on an arena for 90 s)
     and Elimination (8 runners, 3 rounds). Right answers add EPZ points by the same rule as the levels.
     Saved on this phone: gr-ghost-v1:<map>:<0|1> (your best Time Attack run), gr-modes-v1 (mode bests) and gr-levels-v1 (attempts, points). */
  var GMODES = [["time", "⏱️", "Time Attack", "Race any level against the ghost of your best run."], ["surv", "🌀", "Survival", "Stay on the arena for 90 seconds."], ["elim", "👑", "Elimination", "8 runners, 3 rounds, 1 winner."]];
  var ARENAS = [["spin", "🌀", "Spin Cycle", "A bar sweeps round the middle and gets faster. Later a second bar joins and the outer floor drops.", "#FF7A59"], ["yard", "🏭", "Crusher Yard", "Crushers slam in patterns. Watch for the red shadow. A hit throws you toward the edge.", "#F2B632"]];
  var BOT_NAMES = ["Sara", "Omar", "Lina", "Yusuf", "Maya", "Adam", "Noor", "Zaid", "Huda", "Sami", "Rana", "Faris", "Dana", "Khalid", "Reem", "Tariq"];
  var BOT_TAGS = ["#E5484D", "#2F6FDE", "#0B7A63", "#6C4CE0", "#E8590C", "#C2185B", "#13232F", "#B07A00"];
  function mstats() { try { return JSON.parse(localStorage.getItem("gr-modes-v1") || "{}"); } catch (e) { return {}; } }
  function setMstat(fn) { try { var s = mstats(); fn(s); localStorage.setItem("gr-modes-v1", JSON.stringify(s)); } catch (e) {} }
  function ghostKey(id, easy) { return "gr-ghost-v1:" + id + ":" + (easy ? 1 : 0); }
  function ghostOf(id, easy) { try { return JSON.parse(localStorage.getItem(ghostKey(id, easy)) || "null"); } catch (e) { return null; } }
  function saveGhost(id, easy, g) { try { localStorage.setItem(ghostKey(id, easy), JSON.stringify(g)); return true; } catch (e) { return false; } }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  // seven computer runners with their own looks; their skill follows the parkour level (Easy: weaker bots)
  function makeBots(easy) {
    var h = H(), hair = ["short", "side", "fringe", "wavy", "curly", "spiky", "afro", "buzz"], cl = ["tee", "hoodie", "jersey", "shirt", "sweater", "dish", "tee"], hat = ["none", "cap", "none", "beanie", "none", "kumma1", "none"];
    return shuf(BOT_NAMES).slice(0, 7).map(function (nm, i) {
      var cfg = { skin: Math.floor(Math.random() * 12), hair: hair[(i * 3 + Math.floor(Math.random() * 3)) % hair.length], hc: Math.floor(Math.random() * 8), eyes: ["dots", "big", "happy", "wink"][i % 4], mouth: ["smile", "grin", "teeth", "o"][i % 4], gl: i === 3 ? "round" : i === 5 ? "sun" : "none", hat: hat[i], cl: cl[i], cc: (i + 1) % 8, bg: i % 8 };
      var colors = {}; try { colors = h.colors(cfg); } catch (e) {}
      return { name: nm, cfg: cfg, colors: colors, color: BOT_TAGS[i], skill: Math.max(0.2, Math.min(0.95, (easy ? 0.42 : 0.64) + (Math.random() - 0.5) * 0.24)) };
    });
  }
  function modeHtml(gm) {
    var h = H(), easy = !!pref().easy, n = net(), ms = mstats(), s = lstats(), diff = easy ? "Easy" : "Normal";
    var play = '<span class="gr-play">' + h.icon("play", 14) + ' Play</span>';
    if (gm === "time") {
      return backBar("Time Attack") + parkourRow() + '<p class="gr-sub" style="margin-top:10px">Race any level against a see-through ghost of your best run. At each gate you see if you are ahead (green) or behind (red). Wrong doors still cost 2 seconds.</p><div class="gr-maps">' + LEVELS().filter(function (L) { return L.kind === "run"; }).map(function (L) {
        var g = ghostOf(L.id, easy);
        return '<button type="button" class="gr-mapc" data-ta="' + L.id + '" style="--mc:' + L.col + '"><span class="mi" aria-hidden="true">' + L.ic + '</span><span class="tx"><small>Level ' + L.n + '</small><b>' + esc(L.name) + '</b><span class="gr-tags"><span class="gr-tag">' + diff + '</span>' + (g ? '<span class="gr-tag ok">👻 Ghost ' + esc(n.fmtTime(g.ms).slice(0, -3)) + '</span>' : '<span class="gr-tag">No ghost yet</span>') + '</span></span>' + play + '</button>';
      }).join("") + "</div>";
    }
    if (gm === "surv") {
      return backBar("Survival") + parkourRow() + '<p class="gr-sub" style="margin-top:10px">You and 7 computer runners on one arena. The waves get harder for 90 seconds. Fall off and you are out. Every 30 seconds a question appears: answer it right for a <b>shield</b> that saves you from one fall, and for points.</p><div class="gr-maps">' + ARENAS.map(function (a) {
        var sv = (ms.surv || {})[a[0] + (easy ? ":1" : ":0")];
        return '<button type="button" class="gr-mapc" data-sv="' + a[0] + '" style="--mc:' + a[4] + '"><span class="mi" aria-hidden="true">' + a[1] + '</span><span class="tx"><small>Arena</small><b>' + esc(a[2]) + '</b><span class="tp">' + esc(a[3]) + '</span><span class="gr-tags"><span class="gr-tag">' + diff + '</span>' + (sv ? '<span class="gr-tag ok">' + (sv.won ? "✓ Survived" : "Best " + Math.round(sv.ms / 1000) + " s") + '</span>' : '<span class="gr-tag">New</span>') + '</span></span>' + play + '</button>';
      }).join("") + "</div>";
    }
    var e = ms.elim || {}, ep = 0; Object.keys(s.lv).forEach(function (k) { if (/^m-elim-/.test(k)) ep += s.lv[k].pts; });
    return backBar("Elimination") + parkourRow() + '<p class="gr-sub" style="margin-top:10px">8 runners, 3 rounds. Before each round you answer one question: a right answer gives you a head start in a race, or a shield in the arena.</p>' +
      '<ol class="gr-steps"><li><b>Round 1 · Race</b><span>The first 5 to finish go through.</span></li><li><b>Round 2 · Survival arena</b><span>The last 3 standing go through.</span></li><li><b>Round 3 · Final race</b><span>The winner takes the crown.</span></li></ol>' +
      '<div class="gr-stats" style="margin:10px 0"><div><b>' + (e.played || 0) + '</b><span>Played</span></div><div><b>' + (e.wins || 0) + '</b><span>Wins</span></div><div><b>' + (e.best ? ["–", "Round 1", "Round 2", "Final"][e.best] : "–") + '</b><span>Best</span></div><div><b>' + ep + '</b><span>Points</span></div></div>' +
      '<button type="button" class="gr-btn wide" id="gr-elim">' + h.icon("play", 22) + ' Start Elimination</button>';
  }
  function bindModes(app) {
    app.querySelectorAll("[data-ta]").forEach(function (b) { b.addEventListener("click", function () { startTimeAttack(b.dataset.ta, !!pref().easy); }); });
    app.querySelectorAll("[data-sv]").forEach(function (b) { b.addEventListener("click", function () { startSurvival(b.dataset.sv, !!pref().easy); }); });
    var el = app.querySelector("#gr-elim"); el && el.addEventListener("click", function () { startElim(!!pref().easy); });
  }
  // results card shared by the modes
  function modeResults(title, big, badge, rows, extraHtml, acts) {
    var host = stage; if (!host) return null;
    var box = document.createElement("div"); box.className = "grx-results";
    box.innerHTML = '<div class="grx-res"><h2>' + esc(title) + '</h2>' + (big ? '<div class="tm">' + big + '</div>' : "") + (badge ? '<span class="badge">' + esc(badge) + '</span>' : "") +
      '<div class="grx-grid">' + rows.map(function (r) { return '<div><b>' + r[0] + '</b><span>' + esc(r[1]) + '</span></div>'; }).join("") + '</div>' + (extraHtml || "") +
      '<div class="grx-acts">' + acts.map(function (a, i) { return '<button class="grx-btn' + (i ? "" : " pri") + '" type="button" data-act="' + i + '">' + esc(a[0]) + '</button>'; }).join("") + '</div></div>';
    host.appendChild(box);
    box.querySelectorAll("[data-act]").forEach(function (b) { b.addEventListener("click", function () { acts[+b.dataset.act][1](); }); });
    return box;
  }
  function standHtml(st, keep, kind) {
    return '<ol class="grx-stand">' + st.map(function (r) {
      var through = kind === "survival" ? !r.out : keep ? r.place <= keep : r.place === 1;   /* in an arena everyone still standing goes on (or survived) */
      return '<li class="' + (r.me ? "me " : "") + (through ? "ok" : "") + '"><i>' + r.place + '</i><b>' + esc(r.name) + '</b><span>' + (kind === "survival" ? (r.out ? "out at " + Math.round(r.outMs / 1000) + " s" : "standing") : r.ord >= 0 ? (r.ms / 1000).toFixed(1) + " s" : "did not finish") + '</span></li>';
    }).join("") + '</ol>';
  }
  function ptsHtml(pay) { return '<div class="grx-rank">' + esc(pay.note) + '</div>'; }
  function leave() { exitStage(); }   /* back to the mode's own screen */
  function relaunch(fn) { disposeGame(); racing = false; stage && stage.remove(); stage = null; document.body.classList.remove("grx-playing"); fn(); }
  // ---- kart tracks (stage 4) and sky courses (stage 5) are levels 26–29; their maps are in maps-kart.js and maps-sky.js
  var KTRACKS = [["k1", "🏎️", "Sunny Circuit", "Kart · S-bends, a cone slalom and a jump over the river.", "#F2B632"], ["k2", "🏜️", "Canyon Rally", "Kart · A narrow canyon road, two jumps and boulders.", "#E76F51"]];
  var SCOURSES = [["s1", "🪂", "Cloud Hop", "Glider · Rock spires, a window and fans.", "#5EB8FF"], ["s2", "⛰️", "Storm Peaks", "Glider · A crosswind, a high wall and hammers.", "#7C5CFA"]];
  function startTimeAttack(id, easy) {
    var g = ghostOf(id, easy), key = "m-time-" + id;
    var opt = { map: id, topic: TOPIC[id] || null, easy: easy, match: "time", key: key, rules: { record: true, ghost: g ? { step: g.step || 0.1, frames: g.frames } : null, splits: g ? g.splits : null } };
    opt.onDone = function (res, map) {
      var n = net(), prev = g && g.ms, isNew = !prev || res.timeMs < prev, saved = false, score = n.score(res), pay = settle(key, res, score, "Gate Rush · Time Attack");
      if (isNew && res.track && res.track.length > 3) saved = saveGhost(id, easy, { ms: res.timeMs, step: 0.1, frames: res.track, splits: res.splits || [], at: Date.now() });
      logDone(res, score, "done", { match: "time", points: pay.pts });
      var diff = prev ? (res.timeMs - prev) / 1000 : 0;
      modeResults(map.name, n.fmtTime(res.timeMs), isNew ? (prev ? "NEW BEST! New ghost saved" : "Ghost saved") : "",
        [[res.total ? Math.round(100 * res.correct / res.total) + "%" : "–", "English accuracy"], [res.correct + "/" + res.total, "Correct"], [prev ? (diff <= 0 ? "−" : "+") + Math.abs(diff).toFixed(2) + " s" : "–", "Vs your ghost"], [res.coins + "/" + res.coinsTotal, "Coins"], [score, "Score"], ["+" + pay.pts, "Points"]],
        ptsHtml(pay) + '<div class="grx-rank">Time Attack' + (easy ? " · Easy parkour" : "") + (isNew && !saved && prev !== undefined ? " · Could not save the ghost (phone storage is full)" : "") + '</div>',
        [["Race the ghost again", function () { relaunch(function () { startTimeAttack(id, easy); }); }], ["Choose another level", leave]]);
    };
    opt.restart = function () { startTimeAttack(id, easy); };
    ui.startRace(opt);
  }
  function startSurvival(id, easy) {
    var key = "m-surv-" + id, opt = { map: id, topic: null, easy: easy, match: "survival", key: key, rules: { kind: "survival", time: 90, quiz: [30, 60], bots: makeBots(easy) } };
    opt.onDone = function (res, map) {
      var won = !res.out, k = id + (easy ? ":1" : ":0"), pay = settle(key, res, 0, "Gate Rush · Survival");
      setMstat(function (s) { s.surv = s.surv || {}; var o = s.surv[k] || { ms: 0, won: 0, played: 0 }; o.played++; o.ms = Math.max(o.ms, res.survivedMs); if (won) o.won = (o.won || 0) + 1; s.surv[k] = o; });
      logDone(res, 0, won ? "done" : "fail", { match: "survival", place: res.place, survived_ms: res.survivedMs, points: pay.pts });
      modeResults(won ? "You survived!" : "You're out!", Math.round(res.survivedMs / 1000) + " s", won ? "SURVIVOR" : "",
        [[ord(res.place), "Place of 8"], [res.correct + "/" + (res.correct + res.wrong), "Shield questions"], ["+" + pay.pts, "Points"]],
        standHtml(res.standings, 0, "survival") + ptsHtml(pay) + '<div class="grx-rank">' + esc(map.name) + ' · Survival' + (easy ? " · Easy parkour" : "") + '</div>',
        [["Play again", function () { relaunch(function () { startSurvival(id, easy); }); }], ["Choose another arena", leave]]);
    };
    opt.restart = function () { startSurvival(id, easy); };
    ui.startRace(opt);
  }
  // Elimination: round 1 race (top 5), round 2 survival arena (last 3), round 3 final race. One question before each round.
  async function startElim(easy) {
    var h = H(), qs = [];
    try { qs = await GR.qs.pick(3, null); } catch (e) { qs = []; }
    if (qs.length < 3) { h.toast("Not enough questions yet. Try again in a moment.", "error", 4000); return; }
    var courses = shuf(["e1", "e2"]), E = { easy: easy, bots: makeBots(easy), qs: qs, round: 0, plan: [{ map: courses[0], kind: "race", keep: 5 }, { map: shuf(["spin", "yard"])[0], kind: "survival", keep: 3 }, { map: courses[1], kind: "race", keep: 0 }] };
    setMstat(function (s) { s.elim = s.elim || {}; s.elim.played = (s.elim.played || 0) + 1; });
    elimAsk(E);
  }
  // the question before a round, on its own screen (the round loads after it)
  function elimAsk(E) {
    var R = E.plan[E.round], q = E.qs[E.round], wrap = document.createElement("div"); wrap.className = "grx-stage grx-ask"; document.body.appendChild(wrap); document.body.classList.add("grx-playing");
    var prize = R.kind === "survival" ? "a shield that saves you from one fall" : "a head start: the other runners wait 1.5 seconds";
    wrap.innerHTML = '<div class="grx-results"><div class="grx-res"><h2>Round ' + (E.round + 1) + '</h2><div class="grx-rank">' + (R.kind === "survival" ? "Survival arena · the last 3 standing go through" : R.keep ? "Race · the first " + R.keep + " to finish go through" : "Final race · the winner takes the crown") + ' · ' + (E.bots.length + 1) + ' runners</div>' +
      '<div class="grx-ask-q"><em>Answer right for ' + esc(prize) + '</em><b>' + esc(q.prompt) + '</b><div class="grx-qo">' + q.options.map(function (t, i) { return '<button type="button" data-i="' + i + '"><i>' + "ABC"[i] + '</i>' + esc(t) + '</button>'; }).join("") + '</div></div><p class="grx-ask-fb" hidden></p><div class="grx-acts"><button class="grx-btn" type="button" data-quit>Leave Elimination</button></div></div></div>';
    var done = false;
    wrap.querySelector("[data-quit]").addEventListener("click", function () { wrap.remove(); document.body.classList.remove("grx-playing"); draw(); });
    wrap.querySelectorAll("[data-i]").forEach(function (b) { b.addEventListener("click", function () {
      if (done) return; done = true; var i = +b.dataset.i, ok = i === q.correct, fb = wrap.querySelector(".grx-ask-fb");
      b.classList.add(ok ? "ok" : "bad"); if (!ok) wrap.querySelector('[data-i="' + q.correct + '"]').classList.add("ok");
      fb.hidden = false; fb.className = "grx-ask-fb " + (ok ? "ok" : "bad"); fb.textContent = ok ? (R.kind === "survival" ? "Right! You start with a shield." : "Right! You get a head start.") : "Not quite. The answer is: " + q.options[q.correct];
      setTimeout(function () { wrap.remove(); elimRound(E, { q: q, ok: ok, a: q.options[i] }); }, ok ? 1300 : 2300);
    }); });
  }
  function elimRound(E, pre) {
    var R = E.plan[E.round], key = "m-elim-" + (E.round + 1);
    var rules = { kind: R.kind, bots: E.bots, keep: R.keep || 0 };
    if (R.kind === "survival") { rules.time = 90; rules.quiz = []; rules.shield = pre.ok; } else if (pre.ok) rules.headStart = 1.5;
    var opt = { map: R.map, topic: null, easy: E.easy, match: "elimination", key: key, rules: rules, pre: pre, logExtra: { round: E.round + 1 } };
    opt.restart = function () { relaunch(function () { elimRound(E, pre); }); };
    opt.onDone = function (res, map) {
      var st = res.standings || [], me = st.filter(function (r) { return r.me; })[0] || {}, last = E.round === 2, through, alive, pay = settle(key, res, 0, "Gate Rush · Elimination");
      if (R.kind === "survival") { alive = st.filter(function (r) { return !r.out; }); through = alive.length > R.keep ? alive : st.slice(0, R.keep).filter(function (r) { return !r.out; }); }   // time up with more standing: all of them go on
      else through = R.keep ? st.slice(0, R.keep) : st.slice(0, 1);
      var ok = through.some(function (r) { return r.me; }), won = last && me.place === 1;
      setMstat(function (s) { s.elim = s.elim || {}; s.elim.best = Math.max(s.elim.best || 0, last ? 3 : ok ? E.round + 2 : E.round + 1);   /* the furthest round reached: 1, 2 or 3 (the final) */ if (won) s.elim.wins = (s.elim.wins || 0) + 1; });
      logDone(res, 0, last ? (won ? "done" : "fail") : ok ? "done" : "fail", { match: "elimination", round: E.round + 1, place: me.place, points: pay.pts });
      var names = through.map(function (r) { return r.name; });
      var title = last ? (won ? "You won!" : "Final: " + ord(me.place)) : ok ? "You're through!" : "Eliminated!";
      var big = R.kind === "survival" ? Math.round(res.survivedMs / 1000) + " s" : me.ord >= 0 ? (me.ms / 1000).toFixed(1) + " s" : "";
      var acts = [];
      if (!last && ok) acts.push(["Next round", function () { E.bots = E.bots.filter(function (b) { return names.indexOf(b.name) >= 0; }); E.round++; relaunch(function () { elimAsk(E); }); }]);
      acts.push(["Play again", function () { relaunch(function () { startElim(E.easy); }); }]); acts.push(["Back to Elimination", leave]);
      if (won) try { H().confetti(60); } catch (e) {}
      modeResults(title, big, won ? "CHAMPION" : "", [[ord(me.place), "Place of " + st.length], ["Round " + (E.round + 1), R.kind === "survival" ? "Arena" : last ? "Final" : "Race"], ["+" + pay.pts, "Points"]].concat(res.coinsTotal ? [[res.coins + "/" + res.coinsTotal, "Coins"]] : []),
        standHtml(st, last ? 0 : R.keep, R.kind) + ptsHtml(pay) + '<div class="grx-rank">' + esc(map.name) + ' · Elimination' + (E.easy ? " · Easy parkour" : "") + '</div>', acts);
    };
    ui.startRace(opt);
  }

  /* =====================================================================  the 29 levels (epz-patch:levels)
     One numbered list, all open from the start: World 1 (t01–t10), World 2 (t11–t20), Challenge Park (Gate Fort + r01–r04), Karts, Sky.
     Each level keeps its own map and, for the topic maps, its grammar focus.
     Course difficulty was measured in Dec 2026: a test runner ran each map, scoring ½ per obstacle hit, 4 per fall and 3 per stall
     (Easy under 9, Medium 9–16, Hard over 16). Challenge Park keeps the labels it was built for; kart and sky tracks were rated by play. */
  var DIFF = { t01: "Easy", t02: "Easy", t03: "Easy", t04: "Medium", t05: "Medium", t06: "Easy", t07: "Medium", t08: "Easy", t09: "Hard", t10: "Medium",
    t11: "Hard", t12: "Medium", t13: "Medium", t14: "Medium", t15: "Easy", t16: "Medium", t17: "Medium", t18: "Easy", t19: "Easy", t20: "Easy",
    fort: "Hard", r01: "Easy", r02: "Medium", r03: "Hard", r04: "Special", k1: "Easy", k2: "Medium", s1: "Easy", s2: "Medium" };
  var GROUPS = [[1, "World 1 · Tenses", "Ten maps, one for each tense."], [2, "World 2 · Grammar Kingdom", "Ten castle maps for grammar topics."], [3, "Challenge Park", "Gate Fort and four challenge maps with special events."],
    [4, "Karts", "Drive a go-kart and pick the right answer lane."], [5, "Sky", "Fly a glider through the right answer ring."]];
  var LVL = null;
  function LEVELS() {
    if (LVL) return LVL;
    var out = [], add = function (id, ic, name, sub, col, world, kind) { out.push({ n: out.length + 1, id: id, ic: ic, name: name, sub: sub, col: col, world: world, kind: kind, diff: DIFF[id] || "Medium" }); };
    MAPS.forEach(function (m) { if (m[0] !== "lab") add(m[0], m[1], m[3], m[2], m[4], worldOf(m[0]), "run"); });
    add("fort", "🏰", GR.maps.fort ? GR.maps.fort.name : "Gate Fort", "Mixed grammar", "#E5484D", 3, "run");
    RMAPS.forEach(function (m) { add(m[0], m[1], m[3], "Mixed grammar", m[4], 3, "run"); });
    KTRACKS.forEach(function (m) { add(m[0], m[1], m[2], m[3], m[4], 4, "kart"); });
    SCOURSES.forEach(function (m) { add(m[0], m[1], m[2], m[3], m[4], 5, "sky"); });
    return LVL = out;
  }
  function levelOf(id) { return LEVELS().filter(function (L) { return L.id === id; })[0]; }
  function startLevel(L) {
    var opt = { map: L.id, topic: TOPIC[L.id] || null, easy: !!pref().easy, key: L.id, lv: L, match: L.kind === "run" ? "level" : L.kind };
    opt.onDone = function (res, map) { levelDone(L, res, opt, map); };
    opt.restart = function () { startLevel(L); };
    ui.startRace(opt);
  }
  // a small drawn preview of each course in its own colours (no image files): platforms and a gate, a road, or clouds and rings
  function tileSvg(L) {
    var seed = L.n * 9301 + 49297, rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }, g = "";
    if (L.kind === "kart") g = '<path d="M-4 52 C 22 52, 20 24, 44 24 S 70 8, 92 8" fill="none" stroke="#2A2F36" stroke-width="13"/><path d="M-4 52 C 22 52, 20 24, 44 24 S 70 8, 92 8" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="4 4"/>';
    else if (L.kind === "sky") { for (var i = 0; i < 3; i++) g += '<ellipse cx="' + (10 + i * 30 + rnd() * 8) + '" cy="' + (16 + rnd() * 30) + '" rx="11" ry="5" fill="#fff" opacity=".85"/>'; g += '<circle cx="62" cy="30" r="11" fill="none" stroke="#F2B632" stroke-width="3.5"/><path d="M20 44 l14 -4 l-6 6 z" fill="#17224D"/>'; }
    else { var x = 0; while (x < 86) { var w = 10 + rnd() * 14, h = 8 + rnd() * 22; g += '<rect x="' + x.toFixed(1) + '" y="' + (64 - h).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="2" fill="#17224D" opacity="' + (0.25 + rnd() * 0.3).toFixed(2) + '"/>'; x += w + 3 + rnd() * 6; }
      g += '<path d="M58 40 v-16 a8 8 0 0 1 16 0 v16" fill="none" stroke="#fff" stroke-width="3"/><path d="M80 18 v-12 l8 3 l-8 3" fill="#F2B632" stroke="#17224D" stroke-width="1"/>'; }
    return '<svg viewBox="0 0 88 64" aria-hidden="true" preserveAspectRatio="xMidYMid slice">' + g + '</svg>';
  }
  function levelsHtml() {
    var h = H(), s = lstats(), all = LEVELS(), p = pref(), easy = !!p.easy, done = all.filter(function (L) { return s.lv[L.id] && s.lv[L.id].done > 0; }).length;
    var next = all.filter(function (L) { return !(s.lv[L.id] && s.lv[L.id].done > 0); })[0], pts = 0; try { pts = h.grPoints ? h.grPoints() : 0; } catch (e) {}
    var cont = next ? "Continue · Level " + next.n : "Play a random level";
    var head = '<header class="gr-head"><h1>GATE <b>RUSH</b></h1><p>' + all.length + ' levels, all open. Run, jump and smash the right door.</p>' + fortSvg() +
      '<div class="gr-prog" role="img" aria-label="' + done + ' of ' + all.length + ' levels finished"><span class="gr-av">' + avHtml(null, 40) + '</span><div class="gr-pbar"><i style="width:' + Math.round(100 * done / all.length) + '%"></i></div><b>' + done + ' / ' + all.length + '</b></div>' +
      '<div class="gr-headrow"><button type="button" class="gr-btn" data-cont="' + (next ? next.id : "") + '">' + h.icon("play", 20) + ' ' + esc(cont) + '</button><span class="gr-pill">⭐ ' + pts + ' Gate Rush points</span></div></header>';
    var opts = '<div class="gr-sec"><div class="gr-seg" role="group" aria-label="Parkour level"><span>Parkour</span><button type="button" data-easy="0" aria-pressed="' + !easy + '" class="' + (easy ? "" : "on") + '">Normal</button><button type="button" data-easy="1" aria-pressed="' + easy + '" class="' + (easy ? "on" : "") + '">Easy</button></div>' +
      '<p class="gr-sub" style="margin-top:8px">Questions: grammar and vocabulary at your <b>' + esc(GR.qs.levelName()) + '</b> level (change it on the Practice page). Easy parkour gives bigger platforms and slower obstacles.</p></div>';
    var groups = GROUPS.map(function (gp) {
      var list = all.filter(function (L) { return L.world === gp[0]; }), gd = list.filter(function (L) { return s.lv[L.id] && s.lv[L.id].done > 0; }).length;
      return '<div class="gr-sec"><h2>' + esc(gp[1]) + ' <small class="gr-cnt">' + gd + ' / ' + list.length + '</small></h2><p class="gr-sub">' + esc(gp[2]) + '</p><div class="gr-lvls">' + list.map(function (L) { return cardHtml(L, s.lv[L.id]); }).join("") + '</div></div>';
    }).join("");
    var modes = '<div class="gr-sec"><h2>Game modes</h2><p class="gr-sub">More ways to play. They also add points for right answers.</p><div class="gr-opts gr-gm">' +
      GMODES.map(function (m) { return '<button type="button" class="gr-opt" data-gm="' + m[0] + '"><b>' + m[1] + " " + esc(m[2]) + "</b><span>" + esc(m[3]) + "</span></button>"; }).join("") +
      '<button type="button" class="gr-opt" data-bookv="1"><b>📘 Book lesson</b><span>Race with the questions of a Book 9A lesson.</span></button></div></div>';
    var how = '<details class="gr-how"><summary>How to play and earn points</summary><ul><li><b>Run</b> with WASD or the arrows and <b>jump</b> with Space. On a phone, use the joystick and the jump button.</li><li><b>Read the question</b>, then run through the right door. A wrong door bounces you back and costs 2 seconds.</li>' +
      '<li><b>Points</b> go to your EPZ total: 10 for each right answer (×1.5 at Medium, ×2 at Hard), +20 the first time you get every answer right. Playing a level again gives half points.</li><li><b>Score</b> is your race result: ' + net().cfg.per_correct + ' for each right answer, a speed bonus, coins, and −' + net().cfg.hit_pen + ' for each obstacle hit. Beat your best score on every level!</li><li>Finish every level of a world to unlock an <b>outfit pack</b> (crown, cape and visor).</li></ul></details>';
    return head + opts + groups + modes + how;
  }
  function cardHtml(L, r) {
    var h = H(), done = r && r.done > 0, dc = { Easy: "e", Medium: "m", Hard: "h", Special: "s" }[L.diff] || "m";
    return '<button type="button" class="gr-lvl' + (done ? " done" : "") + '" data-lv="' + L.id + '" style="--mc:' + L.col + '" aria-label="Level ' + L.n + ': ' + esc(L.name) + ', ' + L.diff + (done ? ", finished" : "") + '">' +
      '<span class="pv">' + tileSvg(L) + '<i class="num">' + L.n + '</i><i class="ic" aria-hidden="true">' + L.ic + '</i>' + (done ? '<i class="ok" aria-hidden="true">✓</i>' : "") + '</span>' +
      '<span class="tx"><small><span class="gr-dc d-' + dc + '">' + L.diff + '</span> Level ' + L.n + '</small><b>' + esc(L.name) + '</b><span class="tp">' + esc(L.kind === "run" && TOPIC[L.id] ? topicLine([L.id]) : L.kind === "run" ? "Grammar + Vocabulary" : L.sub) + '</span>' +
      '<span class="st"><span>Best <b>' + (r && r.best ? r.best : "–") + '</b></span><span>Tries <b>' + (r ? r.plays : 0) + '</b></span><span>Points <b>' + (r ? r.pts : 0) + '</b></span></span></span>' +
      '<span class="gr-play">' + h.icon("play", 14) + ' Play</span></button>';
  }
  function bindLevels(app) {
    app.querySelectorAll("[data-lv]").forEach(function (b) { b.addEventListener("click", function () { var L = levelOf(b.dataset.lv); L && startLevel(L); }); });
    app.querySelectorAll("[data-cont]").forEach(function (b) { b.addEventListener("click", function () { var all = LEVELS(), L = levelOf(b.dataset.cont) || all[Math.floor(Math.random() * all.length)]; startLevel(L); }); });
    app.querySelectorAll("[data-gm]").forEach(function (b) { b.addEventListener("click", function () { view = b.dataset.gm; draw(); window.scrollTo(0, 0); }); });
    app.querySelectorAll("[data-bookv]").forEach(function (b) { b.addEventListener("click", function () { view = "book"; draw(); window.scrollTo(0, 0); }); });
  }
  function backBar(title) { return '<div class="gr-top"><button type="button" class="gr-back" data-back="1">← All levels</button><h2>' + esc(title) + '</h2></div>'; }
  function parkourRow() { var easy = !!pref().easy; return '<div class="gr-seg" role="group" aria-label="Parkour level"><span>Parkour</span><button type="button" data-easy="0" aria-pressed="' + !easy + '" class="' + (easy ? "" : "on") + '">Normal</button><button type="button" data-easy="1" aria-pressed="' + easy + '" class="' + (easy ? "on" : "") + '">Easy</button></div>'; }
  // Book lessons: the chosen Book 9A lesson's grammar and vocabulary questions, on the topic map that fits it
  function bookHtml() {
    var h = H(), n = net(), diff = pref().easy ? "Easy parkour" : "Normal", units = n.bookUnits(), g = String(h.me().grade || "9");
    var top = backBar("Book lesson") + parkourRow();
    if (!units.length || g !== "9") return top + stateHtml("book", "Book 9A only for now", "Book lessons use the Grade 9 textbook. More books are coming. For now, play the levels.");
    return top + '<p class="gr-sub" style="margin-top:10px">Pick the lesson you are studying. The race asks that lesson\'s grammar and vocabulary questions.</p>' + units.map(function (u) {
      var ls = u.lessons.map(function (l, i) { return [l, i]; }).filter(function (x) { var l = x[0]; return l.kind !== "reading" && l.kind !== "writing" && (l.qs || []).filter(function (q) { return q.type === "mcq" && q.options && q.options.length >= 3 && gvOnly(q); }).length >= 3; });
      return ls.length ? '<h3 class="gr-unit">' + esc(u.label + " · " + u.name) + '</h3>' + ls.map(function (x) { var mid = lessonMap(x[0], x[1]), m = MAPS.find(function (y) { return y[0] === mid; }); return '<button type="button" class="gr-les" data-u="' + u.id + '" data-l="' + x[0].id + '" data-map="' + mid + '"><span class="em" aria-hidden="true">' + m[1] + '</span><span class="tx"><b>' + esc(x[0].title) + '</b><small>' + esc(m[3]) + ' · ' + diff + '</small></span><span class="gr-play">' + h.icon("play", 14) + ' Play</span></button>'; }).join("") : "";
    }).join("");
  }
  function bindBook(app) {
    app.querySelectorAll(".gr-les").forEach(function (b) { b.addEventListener("click", function () { ui.startRace({ map: b.dataset.map, book: { u: b.dataset.u, l: b.dataset.l }, easy: !!pref().easy, key: "b-" + b.dataset.u + "-" + b.dataset.l, match: "book" }); }); });
  }
  var mapReady = {};
  function loadMapFiles(id) {
    if (mapReady[id]) return mapReady[id];
    var js = function (src) { return new Promise(function (ok, bad) { if (document.querySelector('script[data-gr="' + src + '"]')) return ok(); var s = document.createElement("script"); s.src = "gaterush/" + src + "?v=" + (window.EPZ_VERSION || 5); s.dataset.gr = src; s.async = false; s.onload = ok; s.onerror = function () { bad(new Error("load " + src)); }; document.head.appendChild(s); }); };
    return mapReady[id] = js("course.js").then(function () { return js("maps-w" + worldOf(id) + ".js"); }).then(function () { return id === "lab" ? js("maps-lab.js") : /^(spin|yard|e1|e2)$/.test(id) ? js("maps-modes.js") : /^k[0-9]$/.test(id) ? js("maps-kart.js") : /^s[0-9]$/.test(id) ? js("maps-sky.js") : /^r[0-9][0-9]$/.test(id) ? js("maps-race.js") : 0; }).catch(function (e) { mapReady[id] = null; throw e; });
  }

  /* =====================================================================  race launcher + results */
  var stage = null, game = null, racing = false, raceQs = [];
  ui.startRace = async function (opt) {
    opt = opt || {}; if (racing) return; racing = true; var h = H(), n = net(), map = GR.maps.fort, practice = true; opt.map = opt.map || "fort";   /* every race is a level, a game mode or a Book lesson now (the weekly race was removed) */
    stage = document.createElement("div"); stage.className = "grx-stage"; document.body.appendChild(stage); document.body.classList.add("grx-playing");
    stage.innerHTML = '<div class="grx-load"><div class="grx-spin"></div><b>Gate Rush</b><span>Loading 3D engine…</span></div>';
    var T;
    try { T = await h.loadThree(); } catch (e) { exitStage(); h.toast("Could not load the 3D engine. Check your connection.", "error", 4500); return; }
    if (practice) { try { await loadMapFiles(opt.map); map = GR.maps[opt.map]; } catch (e) { exitStage(); h.toast("Could not load this map. Check your connection.", "error", 4500); return; } }
    var qs = [];
    // epz-patch:grvq — Grammar and Vocabulary only, at the student's level (gaterush/questions.js); Book mode keeps the chosen lesson's grammar and vocabulary
    // match modes (epz-patch:modes): a survival arena asks its questions during the round (opt.rules.quiz); elimination race courses have no gates
    var need = opt.rules && opt.rules.kind === "survival" ? (opt.rules.quiz || []).length : map.gates;
    try { qs = !need ? [] : practice && opt.book ? n.pickLesson(opt.book.u, opt.book.l, need) : await GR.qs.pick(need, practice ? opt.topic : null); } catch (e) { qs = []; }
    if (!stage) { racing = false; return; }
    if (qs.length < need) { exitStage(); h.toast("Not enough questions for this map yet.", "error", 4500); return; }
    raceQs = qs.concat(opt.pre ? [opt.pre.q] : []);
    log("begin", { mode: "gaterush", skill: "mix", topic: opt.book ? "Book " + opt.book.u + " · " + opt.book.l : (map.name || opt.map), level: "practice", extra: Object.assign({ map: opt.map, easy: opt.easy ? 1 : 0, lv: opt.book ? "book" : GR.qs.level(), match: opt.match || "level" }, opt.lv ? { level: opt.lv.n } : {}, opt.logExtra || {}) });
    runStart(opt.key);   /* epz-patch:levels — an attempt is counted when the race starts */
    if (opt.pre) log("answer", opt.pre.ok, opt.pre.q.prompt, opt.pre.a, opt.pre.q.options[opt.pre.q.correct], opt.pre.q.skill || "grammar");   // the question asked before this round
    stage.innerHTML = "";
    try {
      var cfg = h.avatarCfg();
      game = GR.Game({ T: T, host: h, container: stage, map: map, questions: qs, cfg: cfg, colors: h.colors(cfg), easy: !!opt.easy, rules: opt.rules, playerName: "You",
        onFinish: function (res) { if (opt.onDone) { if (opt.pre) { res.answers = [{ q: opt.pre.q.prompt, ok: opt.pre.ok, a: opt.pre.a, r: opt.pre.q.options[opt.pre.q.correct], pre: 1 }].concat(res.answers || []); res.correct += opt.pre.ok ? 1 : 0; res.wrong += opt.pre.ok ? 0 : 1; res.total += 1; } opt.onDone(res, map); } else onPractice(res, opt, map); },
        onRestart: function () { logQuit(); disposeGame(); racing = false; stage.remove(); stage = null; document.body.classList.remove("grx-playing"); opt.restart ? opt.restart() : ui.startRace(opt); },
        onExit: function () { exitStage(); } });
      game.start(); /[?&]grdebug/.test(location.search) && (GR.game = game);
    } catch (e) { console.error(e); exitStage(); h.toast("Gate Rush could not start on this device.", "error", 4500); }
  };
  // epz-patch:log — each race is saved for the Teacher panel (see epz-patch:log in index.html)
  function log(a, b, c) { try { window.epzLog && window.epzLog(a, b, c); } catch (e) {} }
  function logQuit() { if (!runKey) return; try { var R = game && game.debug && game.debug.R; runEnd(); log("end", "quit", R ? { correct: R.correct, wrong: R.wrong, extra: { coins: R.coins, hits: R.hits, stage: R.correct + R.wrong } } : null); } catch (e) {} }
  function logDone(res, score, outcome, extra) {
    var skillOf = function (p) { var q = raceQs.filter(function (x) { return x.prompt === p; })[0]; return q && q.skill || "grammar"; };
    (res.answers || []).forEach(function (a) { if (!a.pre) log("answer", a.ok, a.q, a.a, a.r, skillOf(a.q)); });   /* a question asked before a round was logged when the round began */
    log("end", outcome || "done", { correct: res.correct, wrong: res.wrong, score: score, extra: Object.assign({ coins: res.coins, coinsTotal: res.coinsTotal, hits: res.hits, falls: res.falls, time_ms: res.timeMs, total: res.total, stage: res.total, finish: outcome === "fail" ? 0 : 1 }, extra || {}) });
    runKey = null;   /* finished: leaving the results screen is not a quit */
  }
  function disposeGame() { try { game && game.dispose(); } catch (e) {} game = null; }
  function exitStage() {
    logQuit(); disposeGame(); racing = false; stage && stage.remove(); stage = null; document.body.classList.remove("grx-playing");
    var h = H(); if (h.app.dataset.tab === "gaterush" || location.hash === "#gaterush") { h.app.dataset.tab = "gaterush"; draw(); packCheck(); }
  }
  function again(fn) { disposeGame(); racing = false; stage && stage.remove(); stage = null; document.body.classList.remove("grx-playing"); fn(); }
  // the results card of a level: completion, score, time, questions, coins, EPZ points and the best score
  function levelDone(L, res, opt, map) {
    var n = net(), host = stage; if (!host) return;
    var score = n.score(res), pay = settle(L.id, res, score, "Gate Rush · Level " + L.n), r = pay.rec, newPacks = packCheck(true);
    if (/^(t|r)\d\d$/.test(L.id)) { var best = pbs(); if (!best[L.id] || res.timeMs < best[L.id]) { best[L.id] = res.timeMs; try { localStorage.setItem("gr-pb-v1", JSON.stringify(best)); } catch (e) {} } }
    logDone(res, score, "done", { match: L.kind === "run" ? "level" : L.kind, level: L.n, points: pay.pts });
    var next = LEVELS()[L.n] || null;
    var box = document.createElement("div"); box.className = "grx-results";
    box.innerHTML = '<div class="grx-res"><div class="grx-lvdone">✓ Level ' + L.n + ' complete</div><h2>' + esc(L.name) + '</h2><div class="tm">' + n.fmtTime(res.timeMs) + '</div>' +
      '<div class="pts">+' + pay.pts + ' points</div>' + (pay.newBest ? '<span class="badge">NEW BEST!</span>' : "") +
      '<div class="grx-grid"><div><b>' + score + '</b><span>Score</span></div><div><b>' + r.best + '</b><span>Best score</span></div><div><b>' + res.total + '</b><span>Questions</span></div>' +
      '<div><b>' + res.correct + '</b><span>Correct</span></div><div><b>' + res.wrong + '</b><span>Incorrect</span></div><div><b>' + res.coins + '/' + res.coinsTotal + '</b><span>Coins</span></div></div>' +
      '<div class="grx-rank">' + esc(pay.note) + '</div>' + packNote(newPacks) +
      '<div class="grx-acts"><button class="grx-btn pri" type="button" data-a="again">Play again</button>' + (next ? '<button class="grx-btn" type="button" data-a="next">Next: Level ' + next.n + ' · ' + esc(next.name) + '</button>' : "") + '<button class="grx-btn" type="button" data-a="levels">All levels</button></div></div>';
    host.appendChild(box);
    box.querySelector('[data-a="again"]').addEventListener("click", function () { again(function () { startLevel(L); }); });
    var nb = box.querySelector('[data-a="next"]'); nb && nb.addEventListener("click", function () { again(function () { startLevel(next); }); });
    box.querySelector('[data-a="levels"]').addEventListener("click", function () { view = "levels"; exitStage(); });
    if (res.total && res.correct === res.total) try { H().confetti(50); } catch (e) {}
  }
  // Book lessons: the same card, without a level number
  function onPractice(res, opt, map) {
    var n = net(), host = stage; if (!host) return;
    var key = "b-" + (opt.book ? opt.book.u + "-" + opt.book.l : opt.map), score = n.score(res), pay = settle(key, res, score, "Gate Rush · Book lesson");
    logDone(res, score, "done", { match: "book", points: pay.pts });
    var box = document.createElement("div"); box.className = "grx-results";
    box.innerHTML = '<div class="grx-res"><div class="grx-lvdone">✓ Lesson race complete</div><h2>' + esc(map.name) + '</h2><div class="tm">' + n.fmtTime(res.timeMs) + '</div><div class="pts">+' + pay.pts + ' points</div>' +
      '<div class="grx-grid"><div><b>' + score + '</b><span>Score</span></div><div><b>' + pay.rec.best + '</b><span>Best score</span></div><div><b>' + res.total + '</b><span>Questions</span></div><div><b>' + res.correct + '</b><span>Correct</span></div><div><b>' + res.wrong + '</b><span>Incorrect</span></div><div><b>' + res.coins + '/' + res.coinsTotal + '</b><span>Coins</span></div></div>' +
      '<div class="grx-rank">' + esc(pay.note) + (opt.easy ? " · Easy parkour" : "") + '</div><div class="grx-acts"><button class="grx-btn pri" type="button" data-a="again">Play again</button><button class="grx-btn" type="button" data-a="book">Choose another lesson</button></div></div>';
    host.appendChild(box);
    box.querySelector('[data-a="again"]').addEventListener("click", function () { again(function () { ui.startRace(opt); }); });
    box.querySelector('[data-a="book"]').addEventListener("click", function () { view = "book"; exitStage(); });
    if (res.total && res.correct === res.total) try { H().confetti(50); } catch (e) {}
  }
})();
