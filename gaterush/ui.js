/* Gate Rush — screens: entry, weekly leaderboard, Weekly Champions, prizes, race launcher, results, teacher tools. */
(function () {
  var GR = (window.GR = window.GR || {});
  var H = function () { return window.GR_HOST; };
  var net = function () { return GR.net; };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var ui = (GR.ui = {});

  /* =====================================================================  CSS (injected once) */
  var CSS = "\
.gr-wrap{width:100%;max-width:720px;min-width:0;flex:1 1 0%;margin:0 auto;padding:0 0 28px;color:var(--gr-navy);overflow-x:clip}.gr-tabs,.gr-head{max-width:100%}.gr-wrap *{box-sizing:border-box}.gr-wrap .muted{color:var(--muted,#56618A)}\
.gr-head{position:relative;overflow:hidden;border-radius:22px;background:linear-gradient(135deg,var(--gr-teal) 0%,var(--gr-tealD) 100%);color:#fff;padding:18px 16px 16px;min-height:150px;box-shadow:var(--shadow)}\
.gr-head h1{margin:0;font-family:var(--gr-head,'Kalam','Lexend',sans-serif);font-size:2.2rem;line-height:1;letter-spacing:.5px;color:#fff}.gr-head h1 b{color:var(--gr-gold)}\
.gr-head p{margin:6px 0 0;font-weight:700;font-size:.92rem;max-width:62%;line-height:1.35;opacity:.95}\
.gr-fort{position:absolute;right:-4px;bottom:0;width:40%;max-width:190px;height:auto;pointer-events:none;opacity:.95}\
.gr-headrow{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:14px;position:relative}\
.gr-pill{display:inline-flex;align-items:center;gap:6px;background:rgba(255,255,255,.18);border-radius:999px;padding:5px 11px;font-weight:800;font-size:.78rem;white-space:nowrap}\
.gr-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 20px;font:inherit;font-weight:900;font-size:1rem;color:var(--gr-navy);background:var(--gr-gold);border:3px solid var(--gr-navy);border-radius:14px;box-shadow:0 4px 0 var(--gr-navy);cursor:pointer;transition:transform .12s,box-shadow .12s,filter .15s}\
.gr-btn:hover{filter:brightness(1.05)}.gr-btn:active{transform:translateY(3px);box-shadow:0 1px 0 var(--gr-navy)}.gr-btn.sm{min-height:40px;padding:0 14px;font-size:.88rem;box-shadow:0 3px 0 var(--gr-navy)}.gr-btn.ghost{background:#fff}.gr-btn.wide{width:100%}\
.gr-btn:focus-visible,.gr-tabs button:focus-visible,.gr-opt:focus-visible,.gr-mapc:focus-visible,.gr-les:focus-visible{outline:3px solid var(--gr-teal);outline-offset:2px}\
.gr-tabs{display:flex;gap:6px;overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:none;-webkit-overflow-scrolling:touch;position:sticky;top:0;z-index:5;background:var(--bg,#F7F9FD);padding:10px 2px 8px;margin:0 -2px}\
.gr-tabs::-webkit-scrollbar{display:none}\
.gr-tabs button{flex:0 0 auto;scroll-snap-align:center;display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 14px;font:inherit;font-weight:800;font-size:.88rem;white-space:nowrap;color:var(--gr-navy);background:var(--surface,#fff);border:2px solid transparent;border-radius:999px;box-shadow:0 1px 3px rgb(23 34 77 / .14);cursor:pointer;transition:background .15s,transform .1s}\
.gr-tabs button:active{transform:scale(.96)}.gr-tabs button .ic{flex:none}\
.gr-tabs button.on{background:var(--gr-navy);color:#fff;box-shadow:0 3px 0 rgb(23 34 77 / .35)}.gr-tabs button.on .ic{color:var(--gr-gold)}\
@media (min-width:520px){.gr-tabs button{flex:1 1 0;justify-content:center}}\
.gr-sec{margin-top:18px}.gr-sec>h2{margin:0 0 4px;font-family:var(--gr-head,'Kalam','Lexend',sans-serif);font-size:1.3rem;line-height:1.2;color:var(--gr-navy)}\
.gr-sub{margin:0 0 10px;font-size:.86rem;font-weight:600;line-height:1.4;color:var(--muted,#56618A)}\
.gr-card{background:var(--surface,#fff);border-radius:18px;box-shadow:0 1px 3px rgb(23 34 77 / .12),0 6px 16px rgb(23 34 77 / .06);padding:14px;margin-top:12px;color:var(--gr-navy)}\
.gr-week{display:flex;gap:12px;align-items:center}.gr-mini{flex:none;width:76px;height:76px;border-radius:16px;background:linear-gradient(var(--gr-sky,#E3EAF6) 55%,#E8C98F 55%);position:relative;overflow:hidden}\
.gr-mini i{position:absolute;bottom:0;width:18px;background:#D9C7A3;border:2px solid var(--gr-navy);border-bottom:0;border-radius:4px 4px 0 0}.gr-mini i:nth-child(1){left:6px;height:30px}.gr-mini i:nth-child(2){left:28px;height:44px}.gr-mini i:nth-child(3){left:50px;height:26px}\
.gr-week h2{margin:0;font-family:var(--gr-head,'Kalam','Lexend',sans-serif);font-size:1.3rem;line-height:1.15}.gr-week .gr-sub{margin:2px 0 0}\
.gr-status{display:inline-flex;align-items:center;gap:6px;margin-top:6px;padding:3px 10px;border-radius:999px;font-weight:800;font-size:.74rem;background:var(--good-bg,#DDF5E6);color:var(--good-ink,#0D5530)}\
.gr-status:before{content:\"\";width:7px;height:7px;border-radius:50%;background:currentColor}.gr-status.off{background:var(--surface-2,#EEF2FA);color:var(--muted,#56618A)}.gr-status.warn{background:#FFF1D6;color:#5A3A00}\
.gr-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0 0}.gr-stats div{background:var(--surface-2,#EEF2FA);border-radius:14px;padding:9px 4px;text-align:center;min-width:0}\
.gr-stats b{display:block;font-size:1.2rem;line-height:1.2}.gr-stats span{display:block;font-size:.68rem;font-weight:800;color:var(--muted,#56618A);line-height:1.2;margin-top:2px}\
.gr-card .gr-btn.wide{margin-top:14px;min-height:54px;font-size:1.1rem}\
.gr-note{display:flex;gap:10px;align-items:center;background:#FFF1D6;border-radius:14px;padding:10px 12px;font-size:.85rem;font-weight:700;line-height:1.4;margin-top:12px;color:#5A3A00}.gr-note .gr-btn{flex:none;margin-left:auto}\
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
.gr-list{list-style:none;margin:10px 0 0;padding:0;display:flex;flex-direction:column;gap:8px}\
.gr-row{display:grid;grid-template-columns:32px 44px minmax(0,1fr) auto;gap:10px;align-items:center;background:var(--surface,#fff);border-radius:16px;padding:8px 12px 8px 8px;box-shadow:0 1px 3px rgb(23 34 77 / .12)}\
.gr-row.top1{background:linear-gradient(90deg,#FFF3B8,#fff 70%)}.gr-row.top2{background:linear-gradient(90deg,#E9EDF5,#fff 70%)}.gr-row.top3{background:linear-gradient(90deg,#F7DCC4,#fff 70%)}\
.gr-row.me{box-shadow:0 0 0 3px rgb(43 65 196 / .35)}\
.gr-rk{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-weight:900;font-size:.85rem;background:var(--surface-2,#EEF2FA);color:var(--gr-navy)}.gr-rk.gr-r1{background:var(--gr-gold)}.gr-rk.gr-r2{background:#D5DBE0}.gr-rk.gr-r3{background:#E0A06A}\
.gr-av{width:44px;height:44px;border-radius:50%;overflow:hidden;background:var(--gr-sky,#E3EAF6);display:grid;place-items:center;flex:none}.gr-av svg{width:100%;height:100%}\
.gr-nm{min-width:0}.gr-nm b{display:block;font-size:.92rem;line-height:1.2;overflow-wrap:anywhere}.gr-nm span{display:block;font-size:.72rem;font-weight:700;color:var(--muted,#56618A);line-height:1.3}\
.gr-pt{text-align:right;white-space:nowrap}.gr-pt b{font-size:1.05rem}.gr-pt span{display:block;font-size:.66rem;font-weight:700;color:var(--muted,#56618A)}\
.gr-more{display:block;width:100%;margin-top:10px;min-height:44px;font:inherit;font-weight:800;border:0;border-radius:14px;background:var(--surface-2,#EEF2FA);color:var(--gr-navy);cursor:pointer}\
.gr-state{text-align:center;padding:26px 16px;background:var(--surface,#fff);border-radius:18px;box-shadow:0 1px 3px rgb(23 34 77 / .12);margin-top:12px}.gr-state .ico{width:52px;height:52px;border-radius:50%;margin:0 auto 10px;display:grid;place-items:center;background:var(--surface-2,#EEF2FA);color:var(--gr-teal)}\
.gr-state h3{margin:0 0 4px;font-size:1.05rem}.gr-state p{margin:0 auto 12px;max-width:34ch;font-size:.86rem;font-weight:600;line-height:1.45;color:var(--muted,#56618A)}\
.gr-skel{height:60px;border-radius:16px;margin-top:8px;background:linear-gradient(90deg,#E9EDF7 25%,#F4F6FB 50%,#E9EDF7 75%);background-size:200% 100%;animation:grshim 1.2s linear infinite}@keyframes grshim{to{background-position:-200% 0}}\
.gr-champ{margin-top:14px}.gr-champ .hd{display:flex;align-items:baseline;justify-content:space-between;gap:8px;padding:0 2px 6px}.gr-champ .hd b{font-size:1rem}.gr-champ .hd span{font-size:.74rem;font-weight:800;color:var(--muted,#56618A)}\
.gr-win{display:flex;align-items:center;gap:12px;background:linear-gradient(135deg,#FFF3B8,#fff 75%);border-radius:18px;padding:12px;box-shadow:0 1px 3px rgb(23 34 77 / .12)}\
.gr-win .gr-av{width:76px;height:76px;background:#fff}.gr-win .tx{min-width:0;flex:1}.gr-win b{display:block;font-size:1.05rem;line-height:1.2;overflow-wrap:anywhere}.gr-win .crown{font-size:.7rem;font-weight:900;letter-spacing:.06em;text-transform:uppercase;color:#8A5A00}\
.gr-win small{display:block;font-size:.76rem;font-weight:700;color:var(--muted,#56618A)}\
.gr-runners{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}.gr-runners>div{display:flex;align-items:center;gap:8px;background:var(--surface,#fff);border-radius:14px;padding:8px;box-shadow:0 1px 3px rgb(23 34 77 / .1);min-width:0}.gr-runners .gr-av{width:40px;height:40px}.gr-runners .nm{min-width:0}.gr-runners .nm b{display:block;font-size:.8rem;line-height:1.2;overflow-wrap:anywhere}.gr-runners .nm span{font-size:.68rem;font-weight:700;color:var(--muted,#56618A)}\
.gr-pack{display:inline-block;margin:3px 3px 0 0;padding:2px 8px;border-radius:999px;color:#fff;font-size:.66rem;font-weight:800}\
.gr-ladder{display:flex;flex-direction:column;gap:8px}.gr-rw{display:grid;grid-template-columns:64px minmax(0,1fr) auto;gap:12px;align-items:center;background:var(--surface,#fff);border-radius:16px;padding:10px 12px 10px 10px;box-shadow:0 1px 3px rgb(23 34 77 / .12)}\
.gr-rw .vis{position:relative;width:64px;height:64px;border-radius:16px;background:var(--gr-sky,#E3EAF6);overflow:hidden}.gr-rw .vis svg{width:100%;height:100%}.gr-rw .vis.pts{display:grid;place-items:center;font-size:1.5rem;font-weight:900}.gr-rw .vis.pts svg{width:28px;height:28px;color:var(--gr-teal)}.gr-nm .gr-pack{display:inline-block}.gr-rw.lock .vis svg{filter:grayscale(1) brightness(.85);opacity:.7}\
.gr-rw .vis .lk{position:absolute;right:3px;bottom:3px;width:22px;height:22px;border-radius:50%;background:var(--gr-navy);color:#fff;display:grid;place-items:center}\
.gr-rw .tx{min-width:0}.gr-rw b{display:block;font-size:.95rem;line-height:1.2}.gr-rw small{display:block;font-size:.74rem;font-weight:700;color:var(--muted,#56618A);line-height:1.35;margin-top:2px}\
.gr-own{font-size:.7rem;font-weight:900;padding:4px 10px;border-radius:999px;background:var(--surface-2,#EEF2FA);color:var(--muted,#56618A);white-space:nowrap}.gr-own.on{background:var(--good-bg,#DDF5E6);color:var(--good-ink,#0D5530)}\
.gr-prize{text-align:center}.gr-prize .gr-av{width:120px;height:120px;margin:6px auto}.gr-prize h2{font-size:1.7rem}\
.gr-go{display:flex;width:100%;align-items:center;justify-content:center;gap:10px;min-height:52px;font:inherit;font-weight:900;font-size:1.1rem;color:var(--gr-navy);background:var(--gr-gold);border:3px solid var(--gr-navy);border-radius:14px;box-shadow:0 4px 0 var(--gr-navy);cursor:pointer}.gr-go:active{transform:translateY(3px);box-shadow:0 1px 0 var(--gr-navy)}\
.gr-admlink{display:block;margin:18px auto 0;background:none;border:0;font:inherit;font-size:.76rem;opacity:.55;text-decoration:underline;cursor:pointer;color:inherit}\
@media (max-width:359px){.gr-head h1{font-size:1.9rem}.gr-head p{max-width:100%}.gr-fort{display:none}.gr-row{grid-template-columns:28px 38px minmax(0,1fr) auto;gap:8px}.gr-av{width:38px;height:38px}.gr-opts{grid-template-columns:1fr}.gr-runners{grid-template-columns:1fr}}\
@media (prefers-reduced-motion:reduce){.gr-skel{animation:none}.gr-btn,.gr-opt,.gr-mapc,.gr-les,.gr-tabs button{transition:none}}\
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

  /* =====================================================================  prizes (weekly rewards) */
  ui.applyRewards = async function () {
    var n = net(), h = H(); if (!n.canCompete() || n.state === "missing") return null;
    var info = n.info; if (!info) return null;
    // packs I own on the server are always unlocked on this phone (also on a new phone)
    var keys = []; (info.packs || []).forEach(function (id) { keys = keys.concat(ui.packItems(id)); }); keys.length && h.grantItems(keys);
    if (!info.pending || !info.pending.length) return null;
    try {
      var got = await n.claim(); if (!got || !got.length) return null;
      var pts = 0, packs = []; got.forEach(function (r) { pts += r.pts || 0; (r.packs || []).forEach(function (p) { packs.push(p); }); });
      pts > 0 && h.addPoints(pts, "Gate Rush weekly prize");
      packs.forEach(function (id) { h.grantItems(ui.packItems(id)); });
      ui.rewardModal(got, pts, packs); return got;
    } catch (e) { return null; }
  };
  ui.rewardModal = function (got, pts, packs) {
    var h = H(), top = got.slice().sort(function (a, b) { return a.rank - b.rank; })[0], seen = {}, uniq = packs.filter(function (p) { return seen[p] ? false : (seen[p] = 1); });
    var wear = {}; if (uniq.length) { var id = uniq[0]; wear = { hat: "grcrown" + id, extra: "grcape" + id, gl: "grvisor" + id }; }
    var cfg = Object.assign({}, h.avatarCfg(), wear);
    var m = h.openModal('<div class="gr-prize"><h2>' + (top.rank <= 3 ? "🏆 You placed " + ord(top.rank) + "!" : "Weekly prize!") + '</h2><p>Gate Rush week of ' + esc(weekLabel(top.week)) + (got.length > 1 ? " and " + (got.length - 1) + " earlier week" + (got.length > 2 ? "s" : "") : "") + '</p><div class="gr-av">' + avHtml(cfg, 120) + '</div>' +
      '<p><b>+' + pts + ' points</b> added to your score</p>' + (uniq.length ? "<p>" + uniq.map(packSpan).join("") + '</p><p>New exclusive outfit' + (packs.length > 1 ? "s" : "") + " unlocked! Wear them in your avatar maker. These cannot be bought with points.</p>" : "") +
      '<button class="gr-go" type="button" id="gr-ok" style="margin-top:6px">Awesome!</button></div>');
    m.el.querySelector("#gr-ok").addEventListener("click", m.close); try { h.confetti(90); } catch (e) {}
  };

  /* =====================================================================  entry screen */
  var tab = "race", boardOff = 0, boardRows = [], champOff = 0, champWeeks = [];
  var TABS = [["race", "Home", "home"], ["maps", "Maps", "flag"], ["board", "Leaderboard", "medal"], ["champs", "Champions", "trophy"], ["mine", "Prizes", "star"]];
  ui.mount = async function () {
    injectCss(); var h = H(), app = h.app; window.scrollTo(0, 0);
    app.dataset.tab = "gaterush"; draw(); await net().sync(); if (!app.isConnected || app.dataset.tab !== "gaterush") return;
    draw(); ui.applyRewards().then(function () { app.dataset.tab === "gaterush" && draw(); });
  };
  function stateHtml(icon, title, text, retry) {
    return '<div class="gr-state"><div class="ico">' + H().icon(icon, 26) + '</div><h3>' + esc(title) + '</h3><p>' + esc(text) + '</p>' + (retry ? '<button type="button" class="gr-btn sm" data-retry="1">' + H().icon("refresh", 16) + ' Try again</button>' : "") + '</div>';
  }
  function skel(n) { var s = ""; for (var i = 0; i < (n || 4); i++) s += '<div class="gr-skel"></div>'; return s; }
  // one place decides how the weekly competition is described
  function weekLeft() { var n = net(); return n.fmtLeft((n.info ? n.info.ends : n.weekEndsMs()) - Date.now()); }
  function compStatus() {
    var n = net(), info = n.info, can = n.canCompete(), max = n.cfg.max_scored, used = info ? info.used : n.local().races, left = Math.max(0, max - used);
    var ends = n.fmtLeft((info ? info.ends : n.weekEndsMs()) - Date.now());
    if (!can) return { cls: "off", text: "Practice only", note: "You are playing as a guest. Join a class on your profile to enter the weekly competition." };
    if (n.state === "missing") return { cls: "warn", text: "Leaderboard not switched on", note: "The shared leaderboard is not switched on yet. You can still race; your best score is saved on this phone." };
    if (n.state === "offline") return { cls: "warn", text: "Leaderboard unreachable", note: "We could not reach the leaderboard. You can still race; try again to compete.", retry: true };
    if (left === 0) return { cls: "off", text: "All " + max + " scored races used", note: "" };
    return { cls: "", text: "Live now", note: "", ends: ends };
  }
  function draw() {
    var h = H(), app = h.app, st = compStatus(), body = "";
    if (tab === "race") body = raceHtml(st);
    else if (tab === "maps") body = mapsHtml();
    else if (tab === "board") body = '<div class="gr-sec"><h2>Weekly leaderboard</h2><div id="gr-board">' + skel(5) + '</div></div>';
    else if (tab === "champs") body = '<div class="gr-sec"><h2>Weekly champions</h2><div id="gr-champs">' + skel(3) + '</div></div>';
    else body = '<div class="gr-sec"><h2>Weekly prizes</h2><div id="gr-mine">' + skel(4) + '</div></div>';
    var keep = (app.querySelector(".gr-tabs") || {}).scrollLeft || 0;
    app.innerHTML = '<section class="gr-wrap">' + (tab === "race" ? headHtml(st) : "") +
      '<nav class="gr-tabs" role="tablist" aria-label="Gate Rush sections">' + TABS.map(function (t) { return '<button type="button" role="tab" data-t="' + t[0] + '" aria-selected="' + (tab === t[0]) + '" class="' + (tab === t[0] ? "on" : "") + '">' + h.icon(t[2], 18) + "<span>" + t[1] + "</span></button>"; }).join("") + '</nav>' + body + '</section>';
    var bar = app.querySelector(".gr-tabs"), on = bar && bar.querySelector(".on");
    if (bar) { bar.scrollLeft = keep; if (on) { var l = on.offsetLeft - (bar.clientWidth - on.offsetWidth) / 2; bar.scrollTo ? bar.scrollTo({ left: Math.max(0, l), behavior: keep ? "smooth" : "auto" }) : (bar.scrollLeft = l); } }
    app.querySelectorAll(".gr-tabs button").forEach(function (b) { b.addEventListener("click", function () { tab = b.dataset.t; draw(); }); });
    app.querySelectorAll("[data-retry]").forEach(function (b) { b.addEventListener("click", retry); });
    if (tab === "race") {
      app.querySelectorAll("[data-go]").forEach(function (b) { b.addEventListener("click", function () { ui.startRace(); }); });
      var adm = app.querySelector("#gr-adm"); adm && adm.addEventListener("click", function () { ui.admin(); });
    }
    if (tab === "maps") bindMaps(app);
    if (tab === "board") loadBoard(true); if (tab === "champs") loadChamps(true); if (tab === "mine") loadMine();
  }
  function retry() { var n = net(); n.state = "idle"; n.sync().then(function () { H().app.dataset.tab === "gaterush" && draw(); }); }
  function fortSvg() {
    return '<svg class="gr-fort" viewBox="0 0 240 150" aria-hidden="true"><g stroke="#17224D" stroke-width="4" stroke-linejoin="round"><rect x="10" y="70" width="60" height="80" fill="#D9C7A3"/><rect x="10" y="56" width="14" height="14" fill="#D9C7A3"/><rect x="34" y="56" width="14" height="14" fill="#D9C7A3"/><rect x="56" y="56" width="14" height="14" fill="#D9C7A3"/><rect x="90" y="30" width="70" height="120" fill="#E8C98F"/><rect x="90" y="16" width="16" height="14" fill="#E8C98F"/><rect x="116" y="16" width="16" height="14" fill="#E8C98F"/><rect x="144" y="16" width="16" height="14" fill="#E8C98F"/><path d="M110 150v-34a15 15 0 0 1 30 0v34z" fill="#B07A45"/><rect x="180" y="84" width="50" height="66" fill="#D9C7A3"/><rect x="180" y="70" width="12" height="14" fill="#D9C7A3"/><rect x="204" y="70" width="12" height="14" fill="#D9C7A3"/><path d="M125 16V-6l24 8-24 8" fill="#FFD83D"/></g></svg>';
  }
  function headHtml(st) {
    var h = H();
    return '<header class="gr-head"><h1>GATE <b>RUSH</b></h1><p>Run, jump and smash the right door. English is your key.</p>' + fortSvg() +
      '<div class="gr-headrow"><button type="button" class="gr-btn" data-go="1">' + h.icon("play", 20) + ' Start racing</button><span class="gr-pill">' + h.icon("clock", 14) + " Week ends in " + esc(weekLeft()) + '</span></div></header>';
  }
  function raceHtml(st) {
    var h = H(), n = net(), info = n.info, loc = n.local(), can = n.canCompete(), map = GR.maps.fort;
    var used = info ? info.used : loc.races, max = n.cfg.max_scored, left = Math.max(0, max - used), bt = info ? info.best_time : loc.bestTime;
    var rank = info && info.rank ? ord(info.rank) : "–";
    return '<div class="gr-sec" style="margin-top:6px"><h2>This week\'s race</h2></div>' +
      '<div class="gr-card" style="margin-top:6px"><div class="gr-week"><div class="gr-mini" aria-hidden="true"><i></i><i></i><i></i></div><div><h2>' + esc(map.name) + '</h2><p class="gr-sub">' + map.gates + ' English doors · about 2 min</p><span class="gr-status ' + st.cls + '">' + esc(st.text) + '</span></div></div>' +
      '<div class="gr-stats"><div><b>' + (bt ? n.fmtTime(bt).slice(0, -3) : "–") + '</b><span>Best time</span></div><div><b>' + rank + '</b><span>Position</span></div><div><b>' + (can ? left : "∞") + '</b><span>' + (can ? "Scored races left" : "Practice") + '</span></div></div>' +
      '<button type="button" class="gr-btn wide" data-go="1">' + h.icon("play", 22) + ' Play</button></div>' +
      (st.note ? '<div class="gr-note"><span>' + esc(st.note) + '</span>' + (st.retry ? '<button type="button" class="gr-btn sm" data-retry="1">Retry</button>' : "") + '</div>' : "") +
      '<details class="gr-how"><summary>How scoring works</summary><ul><li><b>Run</b> with WASD or arrows and <b>jump</b> with Space. On a phone, use the joystick and jump button.</li><li><b>Read the question</b>, then run into the right door. A wrong one bounces you back and costs 2 seconds.</li><li>Points: ' + n.cfg.per_correct + ' per correct answer, a speed bonus, coins and −' + n.cfg.hit_pen + ' per obstacle hit.</li><li>Your <b>best race</b> of the week counts, up to ' + max + ' scored races. See <b>Prizes</b> for what the top places win.</li></ul></details>' +
      '<button id="gr-adm" type="button" class="gr-admlink">Teacher tools</button>';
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
    var lv = GR.qs.level(); if (f === null && !engWait[lv]) engWait[lv] = GR.qs.engine().then(function () { var h = H(); h.app.dataset.tab === "gaterush" && tab === "maps" && !racing && draw(); }).catch(function () {});
    return (f || "Grammar") + " + Vocabulary";
  }
  // Book mode keeps only the grammar and vocabulary questions of a lesson
  var gvOnly = function (q) { return !q.sk || q.sk === "grammar" || q.sk === "vocabulary"; };
  /* =====================================================================  match modes (epz-patch:modes, stage 3)
     Game mode row on the Maps tab: Race (the topic maps, as before), Time Attack (the 21 race maps against a ghost of your best run),
     Survival (8 runners on an arena for 90 s) and Elimination (8 runners, 3 rounds). Practice only: nothing goes to the weekly board.
     Saved on this phone, in new keys only: gr-ghost-v1:<map>:<0|1> (your best Time Attack run) and gr-modes-v1 (mode bests). */
  var GMODES = [["race", "🏁", "Race", "Topic maps with question gates."], ["time", "⏱️", "Time Attack", "Beat the ghost of your best run."], ["surv", "🌀", "Survival", "Stay on the arena for 90 seconds."], ["elim", "👑", "Elimination", "8 runners, 3 rounds, 1 winner."], ["kart", "🏎️", "Kart", "Drive a go-kart. Pick the right answer lane."], ["sky", "🪂", "Sky", "Fly a glider through the right answer ring."]];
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
  function gmRow(gm) {
    return '<h3 class="gr-unit" style="margin-top:4px">Game mode</h3><div class="gr-opts gr-gm" role="group" aria-label="Game mode">' + GMODES.map(function (m) { var on = gm === m[0]; return '<button type="button" class="gr-opt' + (on ? " on" : "") + '" data-gm="' + m[0] + '" aria-pressed="' + on + '"><b>' + m[1] + " " + esc(m[2]) + "</b><span>" + esc(m[3]) + "</span></button>"; }).join("") + "</div>";
  }
  function modeHtml(gm) {
    var h = H(), p = pref(), easy = !!p.easy, n = net(), ms = mstats(), diff = easy ? "Easy" : "Normal";
    var opt = function (attr, val, on, t, d) { return '<button type="button" class="gr-opt' + (on ? " on" : "") + '" ' + attr + '="' + val + '" aria-pressed="' + on + '"><b>' + esc(t) + "</b><span>" + esc(d) + "</span></button>"; };
    var head = '<div class="gr-sec" style="margin-top:6px"><h2>How do you want to play?</h2><p class="gr-sub">Game modes are practice: they do not count for the weekly leaderboard. Your bests are saved on this phone.</p>' + gmRow(gm) +
      '<h3 class="gr-unit">Parkour level</h3><div class="gr-opts" role="group" aria-label="Parkour level">' + opt("data-easy", "0", !easy, "Normal", "The standard course.") + opt("data-easy", "1", easy, "Easy", "Bigger platforms, slower obstacles, weaker computer runners.") + '</div></div>';
    var play = '<span class="gr-play">' + h.icon("play", 14) + ' Play</span>';
    if (gm === "time") {
      var list = [["fort", "🏰", "Weekly race map", GR.maps.fort ? GR.maps.fort.name : "Gate Fort", "#E5484D"]].concat(MAPS, RMAPS);
      return head + '<div class="gr-sec"><h2>Time Attack</h2><p class="gr-sub">Race any map against a see-through ghost of your best run. At each gate you see if you are ahead (green) or behind (red). Wrong doors still cost 2 seconds.</p><div class="gr-maps">' + list.map(function (m) {
        var g = ghostOf(m[0], easy);
        return '<button type="button" class="gr-mapc" data-ta="' + m[0] + '" style="--mc:' + m[4] + '"><span class="mi" aria-hidden="true">' + m[1] + '</span><span class="tx"><small>' + (m[0] === "fort" ? "Weekly race map" : /^r/.test(m[0]) ? esc(m[2]) + " · Challenge Park" : "Map " + (+m[0].slice(1))) + '</small><b>' + esc(m[3]) + '</b><span class="gr-tags"><span class="gr-tag">' + diff + '</span>' + (g ? '<span class="gr-tag ok">👻 Ghost ' + esc(n.fmtTime(g.ms).slice(0, -3)) + '</span>' : '<span class="gr-tag">No ghost yet</span>') + '</span></span>' + play + '</button>';
      }).join("") + "</div></div>";
    }
    if (gm === "surv") {
      return head + '<div class="gr-sec"><h2>Survival</h2><p class="gr-sub">You and 7 computer runners on one arena. The waves get harder for 90 seconds. Fall off and you are out. Every 30 seconds a question appears: answer it right for a <b>shield</b> that saves you from one fall.</p><div class="gr-maps">' + ARENAS.map(function (a) {
        var s = (ms.surv || {})[a[0] + (easy ? ":1" : ":0")];
        return '<button type="button" class="gr-mapc" data-sv="' + a[0] + '" style="--mc:' + a[4] + '"><span class="mi" aria-hidden="true">' + a[1] + '</span><span class="tx"><small>Arena</small><b>' + esc(a[2]) + '</b><span class="tp">' + esc(a[3]) + '</span><span class="gr-tags"><span class="gr-tag">' + diff + '</span>' + (s ? '<span class="gr-tag ok">' + (s.won ? "✓ Survived" : "Best " + Math.round(s.ms / 1000) + " s") + '</span>' : '<span class="gr-tag">New</span>') + '</span></span>' + play + '</button>';
      }).join("") + "</div></div>";
    }
    if (gm === "sky") {
      return head + '<div class="gr-sec"><h2>Sky</h2><p class="gr-sub">Your character flies a glider. It flies forward by itself and sinks slowly: steer left and right, push forward to dive (faster, but lower), press <b>Flap</b> (Space) to climb. Fans blow you up and green hoops give a boost. At each question fly through the ring with the right answer: a wrong ring makes you stall.</p><div class="gr-maps">' + SCOURSES.map(function (a) {
        var s = (ms.sky || {})[a[0] + (easy ? ":1" : ":0")];
        return '<button type="button" class="gr-mapc" data-sk="' + a[0] + '" style="--mc:' + a[4] + '"><span class="mi" aria-hidden="true">' + a[1] + '</span><span class="tx"><small>Sky course</small><b>' + esc(a[2]) + '</b><span class="tp">' + esc(a[3]) + '</span><span class="gr-tags"><span class="gr-tag">' + diff + '</span>' + (s && s.ms ? '<span class="gr-tag ok">Best ' + esc(n.fmtTime(s.ms).slice(0, -3)) + '</span>' : '<span class="gr-tag">New</span>') + '</span></span>' + play + '</button>';
      }).join("") + "</div></div>";
    }
    if (gm === "kart") {
      return head + '<div class="gr-sec"><h2>Kart</h2><p class="gr-sub">Your character drives a go-kart. It goes forward by itself: steer left and right, pull back to brake, press <b>Hop</b> (Space) to jump. Hop into a turn and keep holding to <b>drift</b>, then let go for a speed boost. At each question the road splits into three answer lanes: the right lane gives a boost, a wrong lane spins you out.</p><div class="gr-maps">' + KTRACKS.map(function (a) {
        var s = (ms.kart || {})[a[0] + (easy ? ":1" : ":0")];
        return '<button type="button" class="gr-mapc" data-kt="' + a[0] + '" style="--mc:' + a[4] + '"><span class="mi" aria-hidden="true">' + a[1] + '</span><span class="tx"><small>Kart track</small><b>' + esc(a[2]) + '</b><span class="tp">' + esc(a[3]) + '</span><span class="gr-tags"><span class="gr-tag">' + diff + '</span>' + (s && s.ms ? '<span class="gr-tag ok">Best ' + esc(n.fmtTime(s.ms).slice(0, -3)) + '</span>' : '<span class="gr-tag">New</span>') + '</span></span>' + play + '</button>';
      }).join("") + "</div></div>";
    }
    var e = ms.elim || {};
    return head + '<div class="gr-sec"><h2>Elimination</h2><p class="gr-sub">8 runners, 3 rounds. Before each round you answer one question: a right answer gives you a head start in a race, or a shield in the arena.</p>' +
      '<ol class="gr-steps"><li><b>Round 1 · Race</b><span>The first 5 to finish go through.</span></li><li><b>Round 2 · Survival arena</b><span>The last 3 standing go through.</span></li><li><b>Round 3 · Final race</b><span>The winner takes the crown.</span></li></ol>' +
      '<div class="gr-stats" style="margin:10px 0"><div><b>' + (e.played || 0) + '</b><span>Played</span></div><div><b>' + (e.wins || 0) + '</b><span>Wins</span></div><div><b>' + (e.best ? ["–", "Round 1", "Round 2", "Final"][e.best] : "–") + '</b><span>Best</span></div></div>' +
      '<button type="button" class="gr-btn wide" id="gr-elim">' + h.icon("play", 22) + ' Start Elimination</button></div>';
  }
  function bindModes(app) {
    app.querySelectorAll("[data-gm]").forEach(function (b) { b.addEventListener("click", function () { setPref("gm", b.dataset.gm); draw(); }); });
    app.querySelectorAll("[data-ta]").forEach(function (b) { b.addEventListener("click", function () { startTimeAttack(b.dataset.ta, !!pref().easy); }); });
    app.querySelectorAll("[data-sv]").forEach(function (b) { b.addEventListener("click", function () { startSurvival(b.dataset.sv, !!pref().easy); }); });
    app.querySelectorAll("[data-kt]").forEach(function (b) { b.addEventListener("click", function () { startKart(b.dataset.kt, !!pref().easy); }); });
    app.querySelectorAll("[data-sk]").forEach(function (b) { b.addEventListener("click", function () { startSky(b.dataset.sk, !!pref().easy); }); });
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
  function leave() { tab = "maps"; exitStage(); }
  function relaunch(fn) { disposeGame(); racing = false; stage && stage.remove(); stage = null; document.body.classList.remove("grx-playing"); fn(); }
  // ---- epz-patch:kart (stage 4): kart tracks, driven in the go-kart; personal bests in gr-modes-v1.kart["<track>:<0|1>"]
  var KTRACKS = [["k1", "🏎️", "Sunny Circuit", "S-bends, a cone slalom, a jump over the river, sweepers, ice and sliding walls.", "#F2B632"], ["k2", "🏜️", "Canyon Rally", "A narrower canyon road, two jumps, boulders, bumpers, a wrecking ball and crushers.", "#E76F51"]];
  // ---- epz-patch:sky (stage 5): sky courses, flown with the glider; personal bests in gr-modes-v1.sky["<course>:<0|1>"]
  var SCOURSES = [["s1", "🪂", "Cloud Hop", "Weave through rock spires, fly through a window, duck sweepers in the air and ride the fans.", "#5EB8FF"], ["s2", "⛰️", "Storm Peaks", "A forest of rock spires, a crosswind, a high wall, hammers, sliding walls and a climb on the fans.", "#7C5CFA"]];
  function startSky(id, easy) {
    var opt = { map: id, topic: null, easy: easy, match: "sky" };
    opt.onDone = function (res, map) {
      var n = net(), k = id + (easy ? ":1" : ":0"), prev = ((mstats().sky || {})[k] || {}).ms, isNew = !prev || res.timeMs < prev;
      setMstat(function (s) { s.sky = s.sky || {}; var o = s.sky[k] || { ms: 0, played: 0 }; o.played++; if (isNew) o.ms = res.timeMs; s.sky[k] = o; });
      logDone(res, 0, "done", { match: "sky" });
      modeResults(map.name, n.fmtTime(res.timeMs), isNew ? "NEW BEST!" : "",
        [[res.total ? Math.round(100 * res.correct / res.total) + "%" : "–", "English accuracy"], [res.correct + "/" + res.total, "Right rings"], [prev ? n.fmtTime(prev) : "–", "Best before"], [res.coins + "/" + res.coinsTotal, "Coins"]],
        '<div class="grx-rank">Sky course' + (easy ? " · Easy parkour" : "") + '</div>',
        [["Fly again", function () { relaunch(function () { startSky(id, easy); }); }], ["Choose another course", leave]]);
      if (res.total && res.correct === res.total) try { H().confetti(50); } catch (e) {}
    };
    opt.restart = function () { startSky(id, easy); };
    ui.startRace(opt);
  }
  function startKart(id, easy) {
    var opt = { map: id, topic: null, easy: easy, match: "kart" };
    opt.onDone = function (res, map) {
      var n = net(), k = id + (easy ? ":1" : ":0"), prev = ((mstats().kart || {})[k] || {}).ms, isNew = !prev || res.timeMs < prev;
      setMstat(function (s) { s.kart = s.kart || {}; var o = s.kart[k] || { ms: 0, played: 0 }; o.played++; if (isNew) o.ms = res.timeMs; s.kart[k] = o; });
      logDone(res, 0, "done", { match: "kart" });
      modeResults(map.name, n.fmtTime(res.timeMs), isNew ? "NEW BEST!" : "",
        [[res.total ? Math.round(100 * res.correct / res.total) + "%" : "–", "English accuracy"], [res.correct + "/" + res.total, "Right lanes"], [prev ? n.fmtTime(prev) : "–", "Best before"], [res.coins + "/" + res.coinsTotal, "Coins"]],
        '<div class="grx-rank">Kart race' + (easy ? " · Easy parkour" : "") + '</div>',
        [["Race again", function () { relaunch(function () { startKart(id, easy); }); }], ["Choose another track", leave]]);
      if (res.total && res.correct === res.total) try { H().confetti(50); } catch (e) {}
    };
    opt.restart = function () { startKart(id, easy); };
    ui.startRace(opt);
  }
  function startTimeAttack(id, easy) {
    var g = ghostOf(id, easy);
    var opt = { map: id, topic: TOPIC[id] || null, easy: easy, match: "time", rules: { record: true, ghost: g ? { step: g.step || 0.1, frames: g.frames } : null, splits: g ? g.splits : null } };
    opt.onDone = function (res, map) {
      var n = net(), prev = g && g.ms, isNew = !prev || res.timeMs < prev, saved = false;
      if (isNew && res.track && res.track.length > 3) saved = saveGhost(id, easy, { ms: res.timeMs, step: 0.1, frames: res.track, splits: res.splits || [], at: Date.now() });
      logDone(res, 0, "done", { match: "time" });
      var diff = prev ? (res.timeMs - prev) / 1000 : 0;
      modeResults(map.name, n.fmtTime(res.timeMs), isNew ? (prev ? "NEW BEST! New ghost saved" : "Ghost saved") : "",
        [[res.total ? Math.round(100 * res.correct / res.total) + "%" : "–", "English accuracy"], [res.correct + "/" + res.total, "Correct"], [prev ? (diff <= 0 ? "−" : "+") + Math.abs(diff).toFixed(2) + " s" : "–", "Vs your ghost"], [res.coins + "/" + res.coinsTotal, "Coins"]],
        '<div class="grx-rank">Time Attack' + (easy ? " · Easy parkour" : "") + (isNew && !saved && prev !== undefined ? " · Could not save the ghost (phone storage is full)" : "") + '</div>',
        [["Race the ghost again", function () { relaunch(function () { startTimeAttack(id, easy); }); }], ["Choose another map", leave]]);
    };
    opt.restart = function () { startTimeAttack(id, easy); };
    ui.startRace(opt);
  }
  function startSurvival(id, easy) {
    var opt = { map: id, topic: null, easy: easy, match: "survival", rules: { kind: "survival", time: 90, quiz: [30, 60], bots: makeBots(easy) } };
    opt.onDone = function (res, map) {
      var won = !res.out, k = id + (easy ? ":1" : ":0");
      setMstat(function (s) { s.surv = s.surv || {}; var o = s.surv[k] || { ms: 0, won: 0, played: 0 }; o.played++; o.ms = Math.max(o.ms, res.survivedMs); if (won) o.won = (o.won || 0) + 1; s.surv[k] = o; });
      logDone(res, 0, won ? "done" : "fail", { match: "survival", place: res.place, survived_ms: res.survivedMs });
      modeResults(won ? "You survived!" : "You're out!", Math.round(res.survivedMs / 1000) + " s", won ? "SURVIVOR" : "",
        [[ord(res.place), "Place of 8"], [res.correct + "/" + (res.correct + res.wrong), "Shield questions"]],
        standHtml(res.standings, 0, "survival") + '<div class="grx-rank">' + esc(map.name) + ' · Survival' + (easy ? " · Easy parkour" : "") + '</div>',
        [["Play again", function () { relaunch(function () { startSurvival(id, easy); }); }], ["Choose another mode", leave]]);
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
    wrap.querySelector("[data-quit]").addEventListener("click", function () { wrap.remove(); document.body.classList.remove("grx-playing"); tab = "maps"; draw(); });
    wrap.querySelectorAll("[data-i]").forEach(function (b) { b.addEventListener("click", function () {
      if (done) return; done = true; var i = +b.dataset.i, ok = i === q.correct, fb = wrap.querySelector(".grx-ask-fb");
      b.classList.add(ok ? "ok" : "bad"); if (!ok) wrap.querySelector('[data-i="' + q.correct + '"]').classList.add("ok");
      fb.hidden = false; fb.className = "grx-ask-fb " + (ok ? "ok" : "bad"); fb.textContent = ok ? (R.kind === "survival" ? "Right! You start with a shield." : "Right! You get a head start.") : "Not quite. The answer is: " + q.options[q.correct];
      setTimeout(function () { wrap.remove(); elimRound(E, { q: q, ok: ok, a: q.options[i] }); }, ok ? 1300 : 2300);
    }); });
  }
  function elimRound(E, pre) {
    var R = E.plan[E.round];
    var rules = { kind: R.kind, bots: E.bots, keep: R.keep || 0 };
    if (R.kind === "survival") { rules.time = 90; rules.quiz = []; rules.shield = pre.ok; } else if (pre.ok) rules.headStart = 1.5;
    var opt = { map: R.map, topic: null, easy: E.easy, match: "elimination", rules: rules, pre: pre, logExtra: { round: E.round + 1 } };
    opt.restart = function () { relaunch(function () { elimRound(E, pre); }); };
    opt.onDone = function (res, map) {
      var st = res.standings || [], me = st.filter(function (r) { return r.me; })[0] || {}, last = E.round === 2, through, alive;
      if (R.kind === "survival") { alive = st.filter(function (r) { return !r.out; }); through = alive.length > R.keep ? alive : st.slice(0, R.keep).filter(function (r) { return !r.out; }); }   // time up with more standing: all of them go on
      else through = R.keep ? st.slice(0, R.keep) : st.slice(0, 1);
      var ok = through.some(function (r) { return r.me; }), won = last && me.place === 1;
      setMstat(function (s) { s.elim = s.elim || {}; s.elim.best = Math.max(s.elim.best || 0, last ? 3 : ok ? E.round + 2 : E.round + 1);   /* the furthest round reached: 1, 2 or 3 (the final) */ if (won) s.elim.wins = (s.elim.wins || 0) + 1; });
      logDone(res, 0, last ? (won ? "done" : "fail") : ok ? "done" : "fail", { match: "elimination", round: E.round + 1, place: me.place });
      var names = through.map(function (r) { return r.name; });
      var title = last ? (won ? "You won!" : "Final: " + ord(me.place)) : ok ? "You're through!" : "Eliminated!";
      var big = R.kind === "survival" ? Math.round(res.survivedMs / 1000) + " s" : me.ord >= 0 ? (me.ms / 1000).toFixed(1) + " s" : "";
      var acts = [];
      if (!last && ok) acts.push(["Next round", function () { E.bots = E.bots.filter(function (b) { return names.indexOf(b.name) >= 0; }); E.round++; relaunch(function () { elimAsk(E); }); }]);
      acts.push(["Play again", function () { relaunch(function () { startElim(E.easy); }); }]); acts.push(["Choose another mode", leave]);
      if (won) try { H().confetti(60); } catch (e) {}
      modeResults(title, big, won ? "CHAMPION" : "", [[ord(me.place), "Place of " + st.length], ["Round " + (E.round + 1), R.kind === "survival" ? "Arena" : last ? "Final" : "Race"]].concat(res.coinsTotal ? [[res.coins + "/" + res.coinsTotal, "Coins"]] : []),
        standHtml(st, last ? 0 : R.keep, R.kind) + '<div class="grx-rank">' + esc(map.name) + ' · Elimination' + (E.easy ? " · Easy parkour" : "") + '</div>', acts);
    };
    ui.startRace(opt);
  }

  function mapsHtml() {
    var h = H(), p = pref(), mode = p.mode || "topic", easy = !!p.easy, best = pbs(), n = net(), gm = p.gm || "race";
    if (gm !== "race" && GMODES.some(function (m) { return m[0] === gm; })) return modeHtml(gm);
    var opt = function (attr, val, on, ic, t, d) { return '<button type="button" class="gr-opt' + (on ? " on" : "") + '" ' + attr + '="' + val + '" aria-pressed="' + on + '"><b>' + ic + esc(t) + "</b><span>" + esc(d) + "</span></button>"; };
    var head = '<div class="gr-sec" style="margin-top:6px"><h2>How do you want to play?</h2><p class="gr-sub">Practice maps do not count for the weekly leaderboard. Your best time on each map is saved on this phone.</p>' + gmRow("race") +
      '<h3 class="gr-unit" style="margin-top:4px">Learning mode</h3><div class="gr-opts" role="group" aria-label="Learning mode">' +
      opt("data-mode", "topic", mode === "topic", "", "Topic maps", "Grammar and vocabulary at your level.") + opt("data-mode", "book", mode === "book", "", "Book mode", "Pick your grade, unit and lesson.") + '</div>' +
      '<h3 class="gr-unit">Parkour level</h3><div class="gr-opts" role="group" aria-label="Parkour level">' +
      opt("data-easy", "0", !easy, "", "Normal", "The standard course.") + opt("data-easy", "1", easy, "", "Easy", "Bigger platforms, slower obstacles, shorter gaps.") + '</div></div>';
    var diff = easy ? "Easy" : "Normal";
    var world = p.world === 2 || p.world === 3 ? p.world : 1;
    if (mode === "topic") return head + '<div class="gr-sec"><h2>Topic maps</h2><div class="gr-opts" role="group" aria-label="World">' + WORLDS.map(function (w) { return opt("data-world", w[0], world === w[0], "", w[1], w[2]); }).join("") + '</div><p class="gr-sub" style="margin-top:10px">Choose a map to start. Every race asks grammar and vocabulary questions at your <b>' + esc(GR.qs.levelName()) + '</b> level (change it on the Practice page).</p><div class="gr-maps">' + (world === 3 ? RMAPS : MAPS.filter(function (m) { return worldOf(m[0]) === world; })).map(function (m) {
      var b = best[m[0]];
      return '<button type="button" class="gr-mapc" data-map="' + m[0] + '" style="--mc:' + m[4] + '"><span class="mi" aria-hidden="true">' + m[1] + '</span><span class="tx"><small>' + (/^r/.test(m[0]) ? esc(m[2]) + " · Challenge Park" : "Map " + (+m[0].slice(1))) + '</small><b>' + esc(m[3]) + '</b><span class="tp">' + esc(topicLine(m)) + '</span><span class="gr-tags"><span class="gr-tag">' + diff + '</span>' + (b ? '<span class="gr-tag ok">✓ Best ' + esc(n.fmtTime(b).slice(0, -3)) + '</span>' : '<span class="gr-tag">New</span>') + '</span></span><span class="gr-play">' + h.icon("play", 14) + ' Play</span></button>';
    }).join("") + "</div></div>";
    var units = n.bookUnits(), g = String(h.me().grade || "9");
    if (!units.length || g !== "9") return head + '<div class="gr-sec"><h2>Book mode</h2>' + stateHtml("book", "Book 9A only for now", "Book mode uses the Grade 9 textbook. More books are coming. For now, choose Topic maps.", false) + '</div>';
    return head + '<div class="gr-sec"><h2>Book 9A</h2><p class="gr-sub">Pick the lesson you are studying. The race asks that lesson\'s questions.</p>' + units.map(function (u) {
      var ls = u.lessons.map(function (l, i) { return [l, i]; }).filter(function (x) { var l = x[0]; return l.kind !== "reading" && l.kind !== "writing" && (l.qs || []).filter(function (q) { return q.type === "mcq" && q.options && q.options.length >= 3 && gvOnly(q); }).length >= 3; });
      return ls.length ? '<h3 class="gr-unit">' + esc(u.label + " · " + u.name) + '</h3>' + ls.map(function (x) { var mid = lessonMap(x[0], x[1]), m = MAPS.find(function (y) { return y[0] === mid; }); return '<button type="button" class="gr-les" data-u="' + u.id + '" data-l="' + x[0].id + '" data-map="' + mid + '"><span class="em" aria-hidden="true">' + m[1] + '</span><span class="tx"><b>' + esc(x[0].title) + '</b><small>' + esc(m[3]) + ' · ' + diff + '</small></span><span class="gr-play">' + h.icon("play", 14) + ' Play</span></button>'; }).join("") : "";
    }).join("") + "</div>";
  }
  function bindMaps(app) {
    bindModes(app);
    app.querySelectorAll("[data-mode]").forEach(function (b) { b.addEventListener("click", function () { setPref("mode", b.dataset.mode); draw(); }); });
    app.querySelectorAll("[data-world]").forEach(function (b) { b.addEventListener("click", function () { setPref("world", +b.dataset.world); draw(); }); });
    app.querySelectorAll("[data-easy]").forEach(function (b) { b.addEventListener("click", function () { setPref("easy", b.dataset.easy === "1"); draw(); }); });
    app.querySelectorAll(".gr-mapc").forEach(function (b) { b.addEventListener("click", function () { ui.startRace({ map: b.dataset.map, topic: TOPIC[b.dataset.map], easy: !!pref().easy }); }); });
    app.querySelectorAll(".gr-les").forEach(function (b) { b.addEventListener("click", function () { ui.startRace({ map: b.dataset.map, book: { u: b.dataset.u, l: b.dataset.l }, easy: !!pref().easy }); }); });
  }
  var mapReady = {};
  function loadMapFiles(id) {
    if (mapReady[id]) return mapReady[id];
    var js = function (src) { return new Promise(function (ok, bad) { if (document.querySelector('script[data-gr="' + src + '"]')) return ok(); var s = document.createElement("script"); s.src = "gaterush/" + src + "?v=" + (window.EPZ_VERSION || 5); s.dataset.gr = src; s.async = false; s.onload = ok; s.onerror = function () { bad(new Error("load " + src)); }; document.head.appendChild(s); }); };
    return mapReady[id] = js("course.js").then(function () { return js("maps-w" + worldOf(id) + ".js"); }).then(function () { return id === "lab" ? js("maps-lab.js") : /^(spin|yard|e1|e2)$/.test(id) ? js("maps-modes.js") : /^k[0-9]$/.test(id) ? js("maps-kart.js") : /^s[0-9]$/.test(id) ? js("maps-sky.js") : /^r[0-9][0-9]$/.test(id) ? js("maps-race.js") : 0; }).catch(function (e) { mapReady[id] = null; throw e; });
  }

  /* ---------- shared states ---------- */
  function unavailableHtml() {
    var n = net();
    if (n.state === "missing") return stateHtml("alert", "Leaderboard not switched on", "The shared leaderboard has not been set up yet. Your races still save on this phone.", false);
    if (!n.canCompete()) return stateHtml("users", "Join a class to compete", "Add your grade and class on your profile to see the weekly rankings. You can still race for practice.", false);
    return null;
  }
  function failHtml(what) { return stateHtml("alert", what + " is taking a break", "We could not reach the server right now. Check your connection and try again. Your races still save on this phone.", true); }
  function bindRetry(el, fn) { var b = el && el.querySelector("[data-retry]"); b && b.addEventListener("click", function () { var n = net(); n.state = "idle"; fn(); }); }
  var rankCls = function (r) { return r <= 3 ? " top" + r : ""; };

  /* ---------- leaderboard ---------- */
  async function loadBoard(reset) {
    var el = document.getElementById("gr-board"), n = net(), me = H().me(); if (!el) return;
    var un = unavailableHtml(); if (un) { el.innerHTML = un; return; }
    if (reset) { boardOff = 0; boardRows = []; el.innerHTML = skel(5); }
    try { var rows = await n.board(me.grade, boardOff); boardRows = boardRows.concat(rows || []); boardOff += 20; }
    catch (e) { el = document.getElementById("gr-board"); if (!el) return; el.innerHTML = n.state === "missing" ? unavailableHtml() : failHtml("The leaderboard"); bindRetry(el, function () { loadBoard(true); }); return; }
    el = document.getElementById("gr-board"); if (!el) return;
    var myPid = n.pid();
    if (!boardRows.length) { el.innerHTML = stateHtml("medal", "No one has raced yet", "Be the first Grade " + me.grade + " student on this week's board!", false); return; }
    el.innerHTML = '<p class="gr-sub">Grade ' + esc(me.grade) + ' · best race of the week · ' + esc(n.fmtLeft(n.weekEndsMs() - Date.now())) + ' left</p><ol class="gr-list" style="margin-top:0">' + boardRows.map(function (r) {
      return '<li class="gr-row' + rankCls(r.rank) + (r.pid === myPid ? " me" : "") + '"><span class="gr-rk gr-r' + (r.rank <= 3 ? r.rank : "") + '">' + r.rank + '</span><span class="gr-av">' + avHtml(r.avatar, 44) + '</span><span class="gr-nm"><b>' + esc(r.name) + (r.pid === myPid ? " (you)" : "") + '</b><span>' + (r.cls ? "Class " + esc(r.cls) + " · " : "") + esc(n.fmtTime(r.time).slice(0, -3)) + " · " + r.acc + '% accuracy</span></span><span class="gr-pt"><b>' + r.score + '</b><span>points</span></span></li>';
    }).join("") + '</ol>' + (boardRows.length % 20 === 0 ? '<button class="gr-more" id="gr-more" type="button">Show more</button>' : "");
    var mb = document.getElementById("gr-more"); mb && mb.addEventListener("click", function () { loadBoard(false); });
  }

  /* ---------- Weekly Champions ---------- */
  async function loadChamps(reset) {
    var el = document.getElementById("gr-champs"), n = net(), me = H().me(); if (!el) return;
    var un = unavailableHtml(); if (un) { el.innerHTML = un; return; }
    if (reset) { champOff = 0; champWeeks = []; el.innerHTML = skel(3); }
    try { var w = await n.champions(me.grade, champOff); champWeeks = champWeeks.concat(w || []); champOff += 4; }
    catch (e) { el = document.getElementById("gr-champs"); if (!el) return; el.innerHTML = n.state === "missing" ? unavailableHtml() : failHtml("Champions"); bindRetry(el, function () { loadChamps(true); }); return; }
    el = document.getElementById("gr-champs"); if (!el) return;
    if (!champWeeks.length) { el.innerHTML = stateHtml("trophy", "No champions yet", "The first champions appear when this week ends. Race now to be one of them!", false); return; }
    el.innerHTML = '<p class="gr-sub">Winners of the Grade ' + esc(me.grade) + ' Weekly Race, with their outfits.</p>' + champWeeks.map(function (wk) {
      var top = wk.top || [], w1 = top[0], rest = top.slice(1);
      var packs = function (t) { return (t.packs || []).map(packSpan).join(""); };
      return '<div class="gr-champ"><div class="hd"><b>Week of ' + esc(weekLabel(wk.week)) + '</b><span>Gate Rush Weekly Race</span></div>' +
        (w1 ? '<div class="gr-win"><div class="gr-av">' + avHtml(w1.avatar, 76) + '</div><div class="tx"><span class="crown">🏆 Champion</span><b>' + esc(w1.name) + '</b><small>' + w1.score + ' points · +' + w1.pts + ' prize points</small>' + packs(w1) + '</div></div>' : "") +
        (rest.length ? '<div class="gr-runners">' + rest.map(function (t) { return '<div><span class="gr-rk gr-r' + t.rank + '">' + t.rank + '</span><span class="gr-av">' + avHtml(t.avatar, 40) + '</span><span class="nm"><b>' + esc(t.name) + '</b><span>' + t.score + ' pts</span></span></div>'; }).join("") + '</div>' : "") + '</div>';
    }).join("") + (champWeeks.length % 4 === 0 ? '<button class="gr-more" id="gr-cmore" type="button">Older weeks</button>' : "");
    var mb = document.getElementById("gr-cmore"); mb && mb.addEventListener("click", function () { loadChamps(false); });
  }

  /* ---------- Prizes: the reward ladder (what each place wins) plus my own results ---------- */
  function wearCfg(id) { return Object.assign({}, H().avatarCfg(), { hat: "grcrown" + id, extra: "grcape" + id, gl: "grvisor" + id }); }
  function ladderHtml() {
    var n = net(), h = H(), pz = n.prizes || {}, pts = pz.pts || {}, pk = pz.packs || {}, owned = (n.info && n.info.packs) || [], part = pz.participation || {};
    var rows = [1, 2, 3].map(function (r) {
      var id = pk[r], pack = id && GR.PACKS[id - 1], own = id && owned.indexOf(id) >= 0;
      return '<div class="gr-rw' + (id && !own ? " lock" : "") + '"><div class="vis">' + (id ? avHtml(wearCfg(id), 64) + (own ? "" : '<span class="lk">' + h.icon("lock", 12) + '</span>') : "") + '</div><div class="tx"><b>' + ord(r) + ' place</b><small>' + (pts[r] != null ? "+" + pts[r] + " points" : "") + (pack ? " · " + esc(pack.name) + " outfit pack" : "") + '</small></div>' + (id ? '<span class="gr-own' + (own ? " on" : "") + '">' + (own ? "Unlocked" : "Locked") + '</span>' : "") + '</div>';
    }).join("");
    if (pts.top10) rows += '<div class="gr-rw"><div class="vis pts">4–10</div><div class="tx"><b>Top 10</b><small>+' + pts.top10 + ' points</small></div></div>';
    if (part.base != null) rows += '<div class="gr-rw"><div class="vis pts">' + h.icon("star", 28) + '</div><div class="tx"><b>Everyone who races</b><small>+' + part.base + ' points, plus ' + (part.per_race || 0) + ' per scored race' + (part.acc_bonus ? " and up to " + part.acc_bonus + " for accuracy" : "") + '</small></div></div>';
    return '<p class="gr-sub">Outfit packs can only be won here. They cannot be bought with points.</p><div class="gr-ladder">' + rows + '</div>';
  }
  async function loadMine() {
    var el = document.getElementById("gr-mine"), n = net(); if (!el) return;
    var ladder = ladderHtml(), un = unavailableHtml();
    if (un) { el.innerHTML = ladder + un; return; }
    try {
      var rows = await n.history(0); el = document.getElementById("gr-mine"); if (!el) return;
      el.innerHTML = ladder + '<div class="gr-sec"><h2>Your results</h2>' + (rows && rows.length ? '<ol class="gr-list" style="margin-top:6px">' + rows.map(function (r) { return '<li class="gr-row' + rankCls(r.rank) + '" style="grid-template-columns:32px minmax(0,1fr) auto"><span class="gr-rk gr-r' + (r.rank <= 3 ? r.rank : "") + '">' + r.rank + '</span><span class="gr-nm"><b>Week of ' + esc(weekLabel(r.week)) + '</b><span>' + r.score + " points · " + r.races + " race" + (r.races === 1 ? "" : "s") + "</span>" + (r.packs || []).map(packSpan).join("") + '</span><span class="gr-pt"><b>+' + r.pts + '</b><span>prize pts</span></span></li>'; }).join("") + "</ol>" : '<p class="gr-sub">Your weekly results will appear here after a week ends.</p>') + '</div>';
    } catch (e) { el = document.getElementById("gr-mine"); if (!el) return; el.innerHTML = ladder + '<div class="gr-sec"><h2>Your results</h2>' + failHtml("Your results") + '</div>'; bindRetry(el, loadMine); }
  }

  /* =====================================================================  race launcher + results */
  var stage = null, game = null, racing = false, raceQs = [];
  ui.startRace = async function (opt) {
    opt = opt || {}; if (racing) return; racing = true; var h = H(), n = net(), map = GR.maps.fort, practice = !!opt.map;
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
    var runPromise = practice ? null : n.startRun();
    log("begin", { mode: "gaterush", skill: "mix", topic: practice ? (opt.book ? "Book " + opt.book.u + " · " + opt.book.l : (map.name || opt.map)) : "Weekly race", level: practice ? "practice" : "race", extra: Object.assign({ map: practice ? opt.map : "fort", easy: opt.easy ? 1 : 0, lv: opt.book ? "book" : GR.qs.level(), match: opt.match || "race" }, opt.logExtra || {}) });
    if (opt.pre) log("answer", opt.pre.ok, opt.pre.q.prompt, opt.pre.a, opt.pre.q.options[opt.pre.q.correct], opt.pre.q.skill || "grammar");   // the question asked before this round
    stage.innerHTML = "";
    try {
      var cfg = h.avatarCfg();
      game = GR.Game({ T: T, host: h, container: stage, map: map, questions: qs, cfg: cfg, colors: h.colors(cfg), easy: !!opt.easy, rules: opt.rules, playerName: "You",
        onFinish: function (res) { if (opt.onDone) { if (opt.pre) { res.answers = [{ q: opt.pre.q.prompt, ok: opt.pre.ok, a: opt.pre.a, r: opt.pre.q.options[opt.pre.q.correct], pre: 1 }].concat(res.answers || []); res.correct += opt.pre.ok ? 1 : 0; res.wrong += opt.pre.ok ? 0 : 1; res.total += 1; } opt.onDone(res, map); } else practice ? onPractice(res, opt, map) : onFinish(res, runPromise); },
        onRestart: function () { logQuit(); disposeGame(); racing = false; stage.remove(); stage = null; document.body.classList.remove("grx-playing"); opt.restart ? opt.restart() : ui.startRace(opt); },
        onExit: function () { exitStage(); } });
      game.start(); /[?&]grdebug/.test(location.search) && (GR.game = game);
    } catch (e) { console.error(e); exitStage(); h.toast("Gate Rush could not start on this device.", "error", 4500); }
  };
  // epz-patch:log — each race is saved for the Teacher panel (see epz-patch:log in index.html)
  function log(a, b, c) { try { window.epzLog && window.epzLog(a, b, c); } catch (e) {} }
  function logQuit() { try { var R = game && game.debug && game.debug.R; log("end", "quit", R ? { correct: R.correct, wrong: R.wrong, extra: { coins: R.coins, hits: R.hits, stage: R.correct + R.wrong } } : null); } catch (e) {} }
  function logDone(res, score, outcome, extra) {
    var skillOf = function (p) { var q = raceQs.filter(function (x) { return x.prompt === p; })[0]; return q && q.skill || "grammar"; };
    (res.answers || []).forEach(function (a) { if (!a.pre) log("answer", a.ok, a.q, a.a, a.r, skillOf(a.q)); });   /* a question asked before a round was logged when the round began */
    log("end", outcome || "done", { correct: res.correct, wrong: res.wrong, score: score, extra: Object.assign({ coins: res.coins, coinsTotal: res.coinsTotal, hits: res.hits, falls: res.falls, time_ms: res.timeMs, total: res.total, stage: res.total, finish: outcome === "fail" ? 0 : 1 }, extra || {}) });
  }
  function disposeGame() { try { game && game.dispose(); } catch (e) {} game = null; }
  function exitStage() {
    logQuit(); disposeGame(); racing = false; stage && stage.remove(); stage = null; document.body.classList.remove("grx-playing");
    var h = H(); if (h.app.dataset.tab === "gaterush" || location.hash === "#gaterush") { h.app.dataset.tab = "gaterush"; draw(); ui.mount && net().sync().then(function () { h.app.dataset.tab === "gaterush" && draw(); }); }
  }
  function onPractice(res, opt, map) {
    var n = net(), host = stage; if (!host) return;
    logDone(res, 0);
    var acc = res.total ? Math.round(100 * res.correct / res.total) : 0, best = pbs(), prev = best[opt.map], isNew = !prev || res.timeMs < prev;
    if (isNew) { best[opt.map] = res.timeMs; try { localStorage.setItem("gr-pb-v1", JSON.stringify(best)); } catch (e) {} }
    var box = document.createElement("div"); box.className = "grx-results";
    box.innerHTML = '<div class="grx-res"><h2>' + esc(map.name) + '</h2><div class="tm">' + n.fmtTime(res.timeMs) + '</div>' + (isNew ? '<span class="badge">NEW BEST!</span>' : '<div class="grx-rank">Best: ' + n.fmtTime(prev) + '</div>') +
      '<div class="grx-grid"><div><b>' + acc + '%</b><span>English accuracy</span></div><div><b>' + res.correct + '</b><span>Correct</span></div><div><b>' + res.wrong + '</b><span>Incorrect</span></div><div><b>' + res.coins + '/' + res.coinsTotal + '</b><span>Coins</span></div></div>' +
      '<div class="grx-rank">' + esc(map.title || "") + ' practice · ' + (opt.book ? "Book mode" : "Topic map") + (opt.easy ? " · Easy parkour" : "") + '</div><div class="grx-acts"><button class="grx-btn pri" id="gr-again" type="button">Race again</button><button class="grx-btn" id="gr-maps" type="button">Choose another map</button></div></div>';
    host.appendChild(box);
    box.querySelector("#gr-again").addEventListener("click", function () { disposeGame(); racing = false; host.remove(); stage = null; document.body.classList.remove("grx-playing"); ui.startRace(opt); });
    box.querySelector("#gr-maps").addEventListener("click", function () { tab = "maps"; exitStage(); });
    if (res.correct === res.total) try { H().confetti(50); } catch (e) {}
  }
  async function onFinish(res, runPromise) {
    var n = net(), h = H(), host = stage; if (!host) return;
    res.score = n.score(res); logDone(res, res.score); var acc = res.total ? Math.round(100 * res.correct / res.total) : 0, before = n.info ? n.info.best : n.local().best;
    var box = document.createElement("div"); box.className = "grx-results";
    box.innerHTML = '<div class="grx-res"><h2>Race complete!</h2><div class="tm">' + n.fmtTime(res.timeMs) + '</div><div class="pts">+<span id="gr-sc">0</span> pts</div><span id="gr-new"></span>' +
      '<div class="grx-grid"><div><b>' + acc + '%</b><span>English accuracy</span></div><div><b>' + res.correct + '</b><span>Correct</span></div><div><b>' + res.wrong + '</b><span>Incorrect</span></div><div><b>' + res.coins + '/' + res.coinsTotal + '</b><span>Coins</span></div><div><b>' + res.hits + '</b><span>Obstacles hit</span></div><div><b>' + (res.penaltyMs / 1000).toFixed(0) + 's</b><span>Penalties</span></div></div>' +
      '<div class="grx-rank" id="gr-rank">Saving your result…</div><div class="grx-acts"><button class="grx-btn pri" id="gr-again" type="button">Race again</button><button class="grx-btn" id="gr-lb" type="button">Leaderboard</button><button class="grx-btn" id="gr-done" type="button">Done</button></div></div>';
    host.appendChild(box);
    // count the points up
    var sc = box.querySelector("#gr-sc"), t0 = performance.now(); (function tick(now) { var k = Math.min(1, (now - t0) / 1100); sc.textContent = Math.round(res.score * (1 - Math.pow(1 - k, 3))); if (k < 1 && box.isConnected) requestAnimationFrame(tick); })(t0);
    box.querySelector("#gr-again").addEventListener("click", function () { disposeGame(); racing = false; host.remove(); stage = null; document.body.classList.remove("grx-playing"); ui.startRace(); });
    box.querySelector("#gr-lb").addEventListener("click", function () { tab = "board"; exitStage(); });
    box.querySelector("#gr-done").addEventListener("click", function () { tab = "race"; exitStage(); });
    // record it
    var rankEl = box.querySelector("#gr-rank"), newEl = box.querySelector("#gr-new"), run = null;
    try { run = await runPromise; } catch (e) {}
    var out = null; if (run) out = await n.finishRun(run, res);
    if (!box.isConnected) return;
    if (out && !out.error) {
      res.score = out.score; sc.textContent = out.score;
      if (out.scored) {
        if (out.score > before && out.score > 0) newEl.innerHTML = '<span class="badge">NEW BEST!</span>';
        rankEl.innerHTML = out.rank ? "Weekly leaderboard: <b>" + ord(out.rank) + "</b> of " + out.players + " · best " + out.best + " pts · " + out.left + " scored race" + (out.left === 1 ? "" : "s") + " left" : "Saved to the weekly leaderboard.";
        if (n.info) { n.info.best = out.best; n.info.rank = out.rank; n.info.players = out.players; n.info.used = (n.info.used || 0) + 1; }
      } else rankEl.textContent = "Practice race. It does not count for the weekly leaderboard (limit reached or too fast to verify).";
    } else {
      var loc = n.localSave(res); if (res.score >= loc.best) newEl.innerHTML = '<span class="badge">NEW BEST!</span>';
      rankEl.textContent = !n.canCompete() ? "Guest race. Join a class to compete weekly." : n.state === "missing" ? "Saved on this phone. The shared leaderboard is not switched on yet." : "Saved on this phone. Could not reach the leaderboard.";
    }
    if (res.correct === res.total) try { h.confetti(50); } catch (e) {}
  }

  /* =====================================================================  teacher tools */
  ui.admin = function () {
    injectCss(); var h = H(), n = net(), key = ""; try { key = sessionStorage.getItem("gr-admin") || ""; } catch (e) {}
    var m = h.openModal('<h2 class="modal-title">Gate Rush · teacher tools</h2><div id="gra">' + (key ? "<p>Loading…</p>" : "") + '</div>', { wide: true });
    var box = m.el.querySelector("#gra");
    function ask(msg) {
      box.innerHTML = '<p>' + (msg || "Enter the teacher key you set in gate-rush.sql.") + '</p><input id="gra-k" type="password" placeholder="Teacher key" style="width:100%;padding:10px;border-radius:10px;border:2px solid #13232F"><button class="gr-go" id="gra-ok" type="button" style="margin-top:10px">Open</button>';
      box.querySelector("#gra-ok").addEventListener("click", function () { key = box.querySelector("#gra-k").value; try { sessionStorage.setItem("gr-admin", key); } catch (e) {} load(); });
    }
    async function load() {
      box.innerHTML = "<p>Loading…</p>";
      try {
        var d = await n.rpc("gr_admin_state", { p_key: key });
        box.innerHTML = '<h3>This week (' + esc(weekLabel(d.week)) + ') · remove a score</h3>' + (d.board.length ? '<ol class="gr-list">' + d.board.map(function (r) { return '<li class="gr-row" style="grid-template-columns:1fr auto"><span class="gr-nm"><b>' + esc(r.name) + '</b><span>Grade ' + esc(r.grade) + ' ' + esc(r.cls) + ' · ' + r.score + ' pts · ' + r.races + ' races</span></span><button class="gr-more" style="margin:0;width:auto" data-rm="' + esc(r.pid) + '">Remove</button></li>'; }).join("") + "</ol>" : "<p class='muted'>No scores yet.</p>") +
          '<h3 style="margin-top:14px">Scoring (JSON)</h3><textarea id="gra-s" rows="4" style="width:100%;font:12px monospace">' + esc(JSON.stringify(d.score)) + '</textarea><h3>Prizes (JSON)</h3><textarea id="gra-p" rows="5" style="width:100%;font:12px monospace">' + esc(JSON.stringify(d.prizes)) + '</textarea><button class="gr-go" id="gra-save" type="button" style="font-size:1rem;padding:10px">Save settings</button>' +
          '<h3 style="margin-top:14px">Settled weeks</h3>' + (d.settled.length ? "<ul>" + d.settled.map(function (s) { return "<li>" + esc(weekLabel(s.week)) + " · Grade " + esc(s.grade) + "</li>"; }).join("") + "</ul>" : "<p class='muted'>None yet. A week is settled by the first visit after it ends.</p>");
        box.querySelectorAll("[data-rm]").forEach(function (b) { b.addEventListener("click", async function () { if (!confirm("Remove this student from Gate Rush? They cannot compete again.")) return; try { await n.rpc("gr_admin_remove", { p_key: key, p_pid: b.dataset.rm }); load(); } catch (e) { h.toast("Could not remove", "error"); } }); });
        box.querySelector("#gra-save").addEventListener("click", async function () { try { await n.rpc("gr_admin_set_config", { p_key: key, p_score: JSON.parse(box.querySelector("#gra-s").value), p_prizes: JSON.parse(box.querySelector("#gra-p").value) }); h.toast("Saved", "success"); } catch (e) { h.toast("Not saved. Check the JSON.", "error", 4000); } });
      } catch (e) { ask(n.state === "missing" ? "The Gate Rush tables are not installed yet. Run gate-rush.sql in Supabase first." : "Wrong key, or no connection. Try again."); }
    }
    key ? load() : ask();
  };
})();
