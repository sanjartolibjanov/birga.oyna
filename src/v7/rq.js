const { start } = require('./lib3');
const fs = require('fs');
const V = process.argv[2];
const only = process.argv[3] && process.argv[3] !== 'all' ? process.argv[3].split(',').map(Number) : null;
const out = process.argv[4] || V + '/fgame';
const FPS = 30, DUR = 12.0, N = Math.round(FPS * DUR);
const W = JSON.parse(fs.readFileSync(V + '/words.json')), OVJS = fs.readFileSync('overlay.js', 'utf8');
// yozuv qatorlari: Kommentga gacha, <=4 so'z, gap oxirida uzish
const D = .15, K = W.findIndex(w => w[0] === 'Kommentga'), L = [];
let cur = [];
for (let i = 0; i < K; i++) { if (W[i][0] === '—') continue; cur.push(i); if (cur.length >= 4 || /[?!.,]$/.test(W[i][0]) && cur.length >= 2 || /[?!.]$/.test(W[i][0])) { L.push(cur); cur = []; } }
if (cur.length) L.push(cur);
const lines = L.map((g, j) => [j ? W[g[0]][1] + D - .12 : 0, j < L.length - 1 ? W[L[j + 1][0]][1] + D - .12 : DUR + .1, g[0], g[g.length - 1] + 1, '']);
const HOOK = { q2: "Kurakdan mashinagacha<br>yetasizmi? 🚜", q3: "Do'stingiz bilan<br>qor kurganmisiz? 👥", q4: "Qaysi tuman eng ko'p<br>qor kurdi? ❄️" }[V];
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const { b, p } = await start();
  await p.addScriptTag({ content: OVJS });
  await p.evaluate(([W, lines, V, HOOK]) => {
    NET.haptic = () => {}; for (const k in SFX) if (typeof SFX[k] === 'function') SFX[k] = () => {};
    OV.setup({ words: W.map(([s, t]) => [s, t + .15]), top: 668, sbTop: 150, endAt: 999, lines });
    const st = document.createElement('style');
    st.textContent = `body.mv ${'#mapov'.repeat(6)}{display:flex!important} body.fp ${'#fpanel'.repeat(8)}{display:block!important} body.ip ${'#invpop'.repeat(8)}{display:flex!important}
      #minfo,#minfo#minfo,#mleg{display:none!important} #invpop{transform:translateX(-50%) scale(1.25)!important}
      .cta{position:absolute;left:50%;top:44px;white-space:nowrap;background:#ffd23f;color:#13203a;font-weight:900;font-size:27px;padding:10px 24px;border-radius:26px;box-shadow:0 8px 26px rgba(0,0,0,.45);border:3px solid #fff}
      .cta b{color:#e8202e;font-size:34px;line-height:0}
      .hook{position:absolute;left:24px;right:24px;top:150px;text-align:center;font-weight:900;font-size:43px;line-height:1.12;color:#fff;padding:16px 10px;border-radius:26px;background:rgba(10,18,36,.78);border:2px solid rgba(255,210,63,.8);box-shadow:0 12px 34px rgba(0,0,0,.5)}
      .chip{position:absolute;left:50%;transform:translateX(-50%);white-space:nowrap;background:rgba(14,22,40,.9);border:2px solid #ffd23f;color:#ffd23f;font-weight:900;font-size:25px;padding:9px 20px;border-radius:20px;box-shadow:0 8px 24px rgba(0,0,0,.45)}
      .tip{position:absolute;left:50%;transform:translateX(-50%);white-space:nowrap;background:rgba(14,22,40,.88);border:2px solid rgba(255,255,255,.3);color:#fff;font-weight:900;font-size:22px;padding:10px 18px;border-radius:18px;box-shadow:0 8px 24px rgba(0,0,0,.4)}
      .tip.g{background:rgba(20,120,70,.92);border-color:#5BE39A}
      .money{position:absolute;left:50%;top:250px;transform:translateX(-50%);white-space:nowrap;background:rgba(14,22,40,.85);border:2px solid #ffd23f;color:#ffd23f;font-weight:900;font-size:32px;padding:8px 22px;border-radius:22px;box-shadow:0 8px 24px rgba(0,0,0,.4)}
      .pop{position:absolute;font-weight:900;font-size:30px;color:#7dff8a;text-shadow:0 3px 0 #0b1b33,0 0 12px rgba(0,0,0,.6)}
      .fng{position:fixed;z-index:10001;font-size:58px;filter:drop-shadow(0 6px 12px rgba(0,0,0,.55));pointer-events:none}
      .lb{position:absolute;left:60px;right:60px;top:250px}
      .lb div{position:absolute;left:0;right:0;height:62px;border-radius:16px;background:rgba(14,22,40,.9);border:2px solid rgba(255,255,255,.25);color:#fff;font-weight:900;font-size:26px;display:flex;align-items:center;gap:14px;padding:0 18px}
      .lb div.me{background:rgba(255,210,63,.95);color:#13203a;border-color:#fff}`;
    document.head.appendChild(st);
    const mix = (a, b2, x) => a + (b2 - a) * Math.min(1, Math.max(0, x)), sm = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); }, E = OV.ease;
    const R = window.R = { sc: '' };
    const mkO = (id, name, inCar, i) => ({ x: 0, y: 0, z: 0, tx: 0, ty: 0, tz: 0, face: 0, tr0: 0, ph: 0, walk: 0, mw: 0, swing: 0, msw: 0, sw: 0, mcont: 0, inCar, name, bag: 'qop', tool: 'kurak', outfit: i + 1, fill: 0, b: 0, t: 1e12, tr: { x: 0, z: 0, yaw: 0, dx: 0, dz: 0, dyaw: 0, step: 0 } });
    const mkCar = (k, i, name) => ({ c: { own: 9000 + i, k, x: 0, z: 0, y: 0, yaw: 0, spin: 0, steer: 0, tilt: 0, fill: .2, beacon: 1, kg: 0, dig: 0 }, o: mkO(9000 + i, name || CARI[k].n.replace(' + qizil kurak', ''), true, i) });
    const putCar = e => { const c = e.c, VV = VEH[c.k]; c.tx = c.x; c.tz = c.z; c.tyaw = c.yaw; c.y = groundH(c.x, c.z) + Math.min(depthAt(c.x, c.z), .35) * .35; const o = e.o; o.x = o.tx = c.x; o.z = o.tz = c.z; o.y = o.ty = c.y + VV.hgt - 1.35; o.face = o.tr0 = c.yaw; o.t = 1e12; };
    const setGroup = list => { for (let i = CARS.length - 1; i >= 0; i--) if (typeof CARS[i].own === 'number' && CARS[i].own >= 9000) CARS.splice(i, 1); for (const id of [...MP.others.keys()]) if (id >= 9000) MP.others.delete(id); for (const e of list) { if (e.c) CARS.push(e.c); MP.others.set(e.c ? e.c.own : e.id, e.o); } };
    // mashina: chiziq bo'ylab (x0,z0)->(x1,z1), s metr
    const drive = (e, A, B, s, prevS) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / L, uz = (B[1] - A[1]) / L, VV = VEH[e.c.k]; e.c.yaw = Math.atan2(ux, uz);
      const p0 = prevS == null ? s : prevS, n = Math.max(1, Math.ceil(Math.abs(s - p0) / .25));
      for (let j = 1; j <= n; j++) { const q = p0 + (s - p0) * j / n; e.c.x = A[0] + ux * q; e.c.z = A[1] + uz * q; putCar(e); if (VV.plow) plowWork(e.c, VV, CARI[e.c.k], Math.abs(s - p0) / n * 2.2); }
      e.c.x = A[0] + ux * s; e.c.z = A[1] + uz * s; e.c.spin = (e.c.spin || 0) + Math.abs(s - p0); putCar(e); return [ux, uz]; };
    const house = (x, z) => { let h = UY.list[0]; for (const q of UY.list) if (Math.hypot(q.x - x, q.z - z) < Math.hypot(h.x - x, h.z - z)) h = q; const Y = h.yaw; return { h, Y, fx: Math.sin(Y), fz: Math.cos(Y), rx: Math.cos(Y), rz: -Math.sin(Y) }; };
    const fng = (el, dx, dy, press) => { if (!el) return ''; const r = el.getBoundingClientRect(); return `<div class="fng" style="left:${(r.left + r.width / 2 - 14 + (dx || 0)).toFixed(0)}px;top:${(r.top + r.height / 2 - 4 + (dy || 0) + (press ? 8 : 0)).toFixed(0)}px;transform:scale(${press ? .9 : 1})">👆</div>`; };
    const shovel = (o, x, z, face, t, ph, dig) => { o.x = o.tx = x; o.z = o.tz = z; o.y = o.ty = groundH(x, z); o.face = o.tr0 = face; o.t = 1e12; o.walk = o.mw = 0; const sw = Math.max(0, Math.sin(t * 5 + ph)); o.swing = o.msw = o.sw = o.mcont = sw; if (dig && sw > .85) digAny(x + Math.sin(face) * 1.1, z + Math.cos(face) * 1.1, .55, .02); };
    const puff = (x, z) => { const gy = groundH(x, z); for (let i = 0; i < 45; i++) emit(x + (Math.random() - .5) * .8, gy + .3 + Math.random() * 1.6, z + (Math.random() - .5) * .8, (Math.random() - .5) * 2.4, 1 + Math.random() * 2.5, (Math.random() - .5) * 2.4, .35, 1.2, [.95, .97, 1], { s1: 1.4, a: .45, drag: 1.4 }); };
    const fT = CanvasRenderingContext2D.prototype.fillText;
    CanvasRenderingContext2D.prototype.fillText = function (s, x, y, mw) { if (typeof s === 'string' && s.includes('👤')) s = '?'; return fT.call(this, s, x, y, mw); };
    uzHead = () => { $('mapname').textContent = "O'zbekiston"; $('mapreg').textContent = '❄️ Tumanlar bellashuvi'; };
    const FR = ['Sanjar', 'Ismoil', 'Samandar', 'Hadicha'];
    let S;
    if (V === 'q2') {
      const hs = house(74, -32), B0 = { x: hs.h.x + hs.fx * 8, z: hs.h.z + hs.fz * 8 };
      const pk = mkCar('pikap', 0, 'Pikap'), sv = mkCar('samosval', 1), pl = mkCar('plug', 2);
      const PA = [-30, 0], PB = [-30, 60], SA = [2, -22], SB = [34, -22], LA = [-55, 45], LB = [-55, 0];
      let ps = {};
      S = {
        scene: t => t < 2.3 ? 'k1' : t < 4.5 ? 'k2' : t < 6.5 ? 'pul' : t < 7.7 ? 'shop' : t < 9.1 ? 'pk' : t < 10.4 ? 'sv' : 'pl',
        enter: sc => { const Bc = document.body.classList; Bc.toggle('sh', sc === 'shop');
          if (sc === 'shop') { openShop('tools'); shopTab = 'cars'; renderShop(); } else if (R.sc === 'shop') closeShop();
          setGroup(sc === 'pk' ? [pk] : sc === 'sv' ? [sv] : sc === 'pl' ? [pl] : []); CAR.on = false; menuOpen = sc === 'shop'; act.down = ['k1', 'k2', 'pul'].includes(sc); },
        frame: (t, sc) => { let o, ex = '';
          if (['k1', 'k2', 'pul'].includes(sc)) { P.x = B0.x + hs.fx * .2 * t; P.z = B0.z + hs.fz * .2 * t; P.face = hs.Y + Math.sin(t * 1.4) * .4; const gy = groundH(P.x, P.z);
            if (sc === 'k1') { const x = sm(t / 2.3); o = { d: mix(3.0, 3.6, x), tx: P.x, ty: gy + .9, tz: P.z, pitch: mix(.02, .1, x), yaw: hs.Y + mix(.9, .6, x) }; }
            else if (sc === 'k2') { const x = sm((t - 2.3) / 2.2); o = { d: mix(6, 8, x), tx: P.x, ty: gy + 1.1, tz: P.z, pitch: mix(.35, .25, x), yaw: hs.Y + Math.PI + mix(-.6, -.1, x) }; }
            else { const x = sm((t - 4.5) / 2); o = { d: mix(5, 6.5, x), tx: P.x, ty: gy + 1.2, tz: P.z, pitch: .22, yaw: hs.Y + Math.PI + mix(.4, .8, x) };
              const a = E((t - 4.6) / .25), n = Math.round(1200 + Math.max(0, t - 4.8) * 2600);
              ex += `<div class="money" style="opacity:${a.toFixed(3)};transform:translateX(-50%) scale(${(.8 + .2 * a).toFixed(3)})">💰 ${n.toLocaleString('ru-RU')} so'm</div>`;
              for (let j = 0; j < 6; j++) { const ph = t - 4.85 - j * .27; if (ph > 0 && ph < .9) ex += `<div class="pop" style="left:${100 + (j % 4) * 90}px;top:${(380 - ph * 70).toFixed(0)}px;opacity:${(1 - ph / .9).toFixed(3)}">+${[50, 80, 50, 120][j % 4]}</div>`; } } }
          else if (sc === 'shop') { const el = document.querySelector('#shop [data-car="pikap"]'); ex += `<div style="position:absolute;left:0;right:0;top:640px;height:200px;background:linear-gradient(180deg,rgba(6,12,26,0),rgba(6,12,26,.9) 22%,rgba(6,12,26,.9) 78%,rgba(6,12,26,0))"></div>` + fng(el, mix(100, 0, sm((t - 6.55) / .45)), mix(150, 0, sm((t - 6.55) / .45)), t > 7.05 && t < 7.3);
            if (t > 7.15) { const a = E((t - 7.15) / .2); ex += `<div class="money" style="top:560px;opacity:${a.toFixed(3)};color:#7dff8a;border-color:#7dff8a">✅ Pikap sotib olindi!</div>`; } o = { d: 10, tx: B0.x, ty: 1.5, tz: B0.z, pitch: .3, yaw: hs.Y }; }
          else if (sc === 'pk') { const u = t - 7.7, s = 6 + 9 * u; drive(pk, PA, PB, s, ps.pk); ps.pk = s; const x = sm(u / 1.4); o = { d: mix(7, 8.5, x), tx: pk.c.x, ty: pk.c.y + 1.1, tz: pk.c.z, pitch: mix(.08, .14, x), yaw: pk.c.yaw + mix(-.9, -1.3, x) }; }
          else if (sc === 'sv') { const u = t - 9.1, s = 4 + 8 * u; drive(sv, SA, SB, s, ps.sv); ps.sv = s; const x = sm(u / 1.3); o = { d: mix(11, 9.5, x), tx: sv.c.x, ty: sv.c.y + 1.6, tz: sv.c.z, pitch: mix(.12, .2, x), yaw: sv.c.yaw + Math.PI + mix(.9, .6, x) }; }
          else { const u = t - 10.4, s = 6 + 10 * u; drive(pl, LA, LB, s, ps.pl); ps.pl = s; const x = sm(u / 1.6); o = { d: mix(15, 11, x), tx: pl.c.x, ty: pl.c.y + 1.2, tz: pl.c.z, pitch: mix(.03, .1, x), yaw: pl.c.yaw + mix(.15, .3, x) }; }
          return [o, ex]; } };
    } else if (V === 'q3') {
      const hs = house(-35, 115), B0 = { x: hs.h.x + hs.fx * 9, z: hs.h.z + hs.fz * 9 };
      const fr = [['Ismoil', -1.9, 6.6], ['Samandar', 1.9, 7.0], ['Hadicha', 3.8, 7.4]].map(([n, k, tin], i) => ({ id: 9300 + i, o: mkO(9300 + i, n, false, i + 1), k, tin, ph: i * 1.3 + .7 }));
      const pos = (k, t) => { const adv = t < 8.3 ? .15 * t : .15 * 8.3 + 2.2 * (t - 8.3); return [B0.x + hs.rx * k + hs.fx * adv, B0.z + hs.rz * k + hs.fz * adv]; };
      R.puffed = new Set();
      MP.friends = [{ id: 901, name: 'Ismoil', online: true, status: '' }, { id: 902, name: 'Samandar', online: true, status: '' }, { id: 903, name: 'Hadicha', online: true, status: '' }]; MP.tab = 'f'; MP.sent = new Set();
      setGroup(fr);
      S = {
        scene: t => t < 4.1 ? 'a' : t < 5.4 ? 'fp' : t < 6.4 ? 'inv' : t < 8.3 ? 'join' : 'c',
        enter: sc => { const Bc = document.body.classList; Bc.toggle('fp', sc === 'fp'); Bc.toggle('ip', sc === 'inv');
          if (sc === 'fp') { frOpen = true; $('fpanel').classList.add('on'); frRender(); } else { frOpen = false; $('fpanel').classList.remove('on'); }
          if (sc === 'inv') { $('ipava').innerHTML = NET.avatar({ id: 900, name: 'Sanjar' }, 44); $('ipname').textContent = 'Sanjar'; $('iptx').textContent = 'sizni birga qor kurashga chaqiryapti!'; $('ipyes').textContent = 'Boraman'; $('invpop').hidden = false; } else $('invpop').hidden = true;
          CAR.on = false; menuOpen = false; act.down = true; },
        frame: (t, sc) => { let o, ex = '';
          const [px, pz] = pos(0, t); P.x = px; P.z = pz; P.face = hs.Y + Math.sin(t * 1.3) * .25;
          if (t > 8.3) { P.walk = 1; }
          for (const e of fr) { const here = t < 4.1 ? false : t >= e.tin, [x, z] = pos(e.k, t); shovel(e.o, x + (here ? 0 : 500), z, hs.Y + Math.sin(t * 1.2 + e.ph) * .3, t, e.ph, here);
            if (here && !R.puffed.has(e.id)) { R.puffed.add(e.id); puff(x, z); } }
          if (t > 8.3) { const a = .15 * 8.3 + 2.2 * (t - 8.3); for (let k = -3.5; k <= 5.5; k += .9) for (let q = 0; q < 3; q++) digAny(B0.x + hs.rx * k + hs.fx * (a + .9), B0.z + hs.rz * k + hs.fz * (a + .9), 1.0, 3); }
          const [cx, cz] = pos(1, t), gy = groundH(cx, cz);
          if (sc === 'a') { const x = sm(t / 4.1); o = { d: mix(16, 9, x), tx: px, ty: groundH(px, pz) + 1, tz: pz, pitch: mix(.75, .35, x), yaw: hs.Y + Math.PI + mix(-1.2, -.5, x) }; }
          else if (sc === 'fp' || sc === 'inv') { o = { d: 11, tx: cx, ty: gy + 1, tz: cz, pitch: .45, yaw: hs.Y + Math.PI - .4 };
            if (sc === 'fp') { const el = document.querySelector('#fbody [data-callall]') || document.querySelector('#fbody [data-inv]');
              if (t > 4.85 && !R.sentAll) { R.sentAll = 1; MP.friends.forEach(f => MP.sent.add(f.id)); frRender(); }
              ex += fng(el, mix(110, 0, sm((t - 4.15) / .45)), mix(170, 0, sm((t - 4.15) / .45)), t > 4.7 && t < 4.95); }
            else { ex += fng($('ipyes'), mix(80, 0, sm((t - 5.45) / .35)), mix(180, -10, sm((t - 5.45) / .35)), t > 5.9 && t < 6.15);
              ex += `<div class="tip" style="top:250px;opacity:${E((t - 5.45) / .2).toFixed(3)}">📱 Ismoilning telefonida</div>`; }
            ex = `<div style="position:absolute;inset:0;background:rgba(5,10,20,.25)"></div>` + ex; }
          else if (sc === 'join') { const x = sm((t - 6.4) / 1.9); o = { d: mix(6, 8.5, x), tx: cx, ty: gy + 1.1, tz: cz, pitch: mix(.08, .16, x), yaw: hs.Y + mix(-.35, .2, x) };
            fr.forEach((e, j) => { const a = E((t - e.tin) / .2) * Math.min(1, (8.28 - t) / .15); ex += `<div class="tip g" style="top:${250 + j * 60}px;opacity:${a.toFixed(3)}">✅ ${e.o.name} yoningizda!</div>`; }); }
          else { const x = sm((t - 8.3) / 3.7); o = { d: mix(9, 20, x), tx: cx, ty: gy + 1, tz: cz, pitch: mix(.3, 1.05, x), yaw: hs.Y + Math.PI + mix(.6, .1, x) };
            ex += `<div class="chip" style="top:250px;opacity:${E((t - 8.4) / .3).toFixed(3)}">👥 4 kishi — ko'cha bir zumda toza!</div>`; }
          return [o, ex]; } };
    } else {
      const hs = house(37, 94), B0 = { x: hs.h.x + hs.fx * 9, z: hs.h.z + hs.fz * 9 };
      const fr = FR.map((n, i) => ({ id: 9100 + i, o: mkO(9100 + i, n, false, i), k: (i - 1.5) * 1.9, ph: i * 1.3 + .4 }));
      const tg = mkCar('tog', 0), pl = mkCar('plug', 1), TA = [B0.x + hs.rx * -40 + hs.fx * 6, B0.z + hs.rz * -40 + hs.fz * 6], TB = [B0.x + hs.rx * 40 + hs.fx * 6, B0.z + hs.rz * 40 + hs.fz * 6];
      const RS = MAP.regById['UZ-SA']; let ps = {};
      S = {
        scene: t => t < 3.4 ? 'm1' : t < 5.8 ? 'st' : t < 8.4 ? 'm2' : 'fr',
        enter: sc => { const Bc = document.body.classList, isMap = sc[0] === 'm'; Bc.toggle('mv', isMap);
          if (isMap && !MV.open) openMap('uz'); if (!isMap && MV.open) closeMap();
          setGroup(sc === 'st' ? [tg, pl] : sc === 'fr' ? [...fr, tg] : []); CAR.on = false; menuOpen = isMap; act.down = sc === 'fr'; },
        frame: (t, sc) => { let o, ex = '';
          if (sc === 'st' || sc === 'fr') { const s = 8 + 7.5 * (t - 3.4); drive(tg, TA, TB, s, ps.tg); ps.tg = s; if (sc === 'st') { const s2 = s - 11; drive(pl, TA, TB, s2, ps.pl); ps.pl = s2; } }
          if (sc[0] === 'm' && UZ.fit) {
            if (sc === 'm1') { const x = sm(t / 1.2); UZ.sc = mix(UZ.fit * 1.6, UZ_DIST_SC * 1.35, x); UZ.cx = RS.c[0]; UZ.cy = RS.c[1]; UZ.sel = t > .5 ? RS.dists[Math.floor((t - .5) / .24) % RS.dists.length] : null; }
            else { const x = sm((t - 5.8) / 1.0); UZ.sc = mix(UZ_DIST_SC * 1.35, UZ.fit * 1.1, x); UZ.cx = mix(RS.c[0], 500, x); UZ.cy = mix(RS.c[1], 300, x); UZ.sel = null;
              const a = E((t - 6.2) / .3), up = sm((t - 6.8) / 1.0), rows = 0;
              ex += `<div style="position:absolute;inset:0;background:rgba(5,10,20,${(.55 * a).toFixed(3)})"></div><div class="lb" style="opacity:${a.toFixed(3)}">` +
                [0, 1, 2].map(j => { const pos = j === 0 ? 0 : j + up; return `<div style="top:${(pos * 74).toFixed(0)}px">${Math.round(pos) + 1}. ❓ tuman</div>`; }).join('') +
                `<div class="me" style="top:${(mix(3, 1, up) * 74).toFixed(0)}px;transform:scale(${(1 + .05 * Math.sin(up * Math.PI)).toFixed(3)})">⬆️ Sizning tumaningiz</div></div>`; }
            drawMap(); }
          if (sc === 'm1') ex += `<div class="chip" style="top:420px;opacity:${E((t - 2.6) / .25).toFixed(3)}">📍 Samarqand viloyati tumanlari</div>`;
          if (sc === 'st') { const x = sm((t - 3.4) / 2.4); o = { d: mix(9, 12, x), tx: tg.c.x, ty: tg.c.y + 1.5, tz: tg.c.z, pitch: mix(.06, .16, x), yaw: tg.c.yaw - Math.PI / 2 + mix(.35, -.15, x) }; }
          if (sc === 'fr') { for (const e of fr) { const x = B0.x + hs.rx * e.k, z = B0.z + hs.rz * e.k; shovel(e.o, x, z, hs.Y + Math.PI + Math.sin(t * 1.2 + e.ph) * .3, t, e.ph, true); }
            P.x = B0.x - hs.fx * 4; P.z = B0.z - hs.fz * 4; const x = sm((t - 8.4) / 3.6);
            o = { d: mix(6.5, 16, x), tx: B0.x + hs.fx * 1.5, ty: groundH(B0.x, B0.z) + 1, tz: B0.z + hs.fz * 1.5, pitch: mix(.1, .62, x), yaw: hs.Y + mix(-.7, .1, x) };
            ex += `<div class="chip" style="top:250px;opacity:${E((t - 8.5) / .3).toFixed(3)}">📍 Sizning tumaningiz oldinga!</div>`; }
          return [o, ex]; } };
    }
    R.frame = t => {
      const sc = S.scene(t); if (sc !== R.sc) { S.enter(sc); R.sc = sc; }
      let [o, ex] = S.frame(t, sc);
      const pl = 1 + .06 * Math.max(0, Math.sin(t * Math.PI * 1.0 - .5));
      ex += `<div class="cta" style="transform:translateX(-50%) scale(${pl.toFixed(3)});opacity:${E(t / .2).toFixed(3)}">💬 Kommentga <b>+</b> yozing</div>`;
      const ha = Math.min(E(t / .25), 1 - E((t - 2.5) / .3));
      if (ha > 0) ex += `<div class="hook" style="opacity:${ha.toFixed(3)};transform:scale(${(.85 + .15 * E(t / .3)).toFixed(3)})">${HOOK}</div>`;
      if (o) CAM.ov = o;
      OV.frame(t, ex);
      __tick(1000 / 30);
    };
    WEATHER.lock = 1;
  }, [W, lines, V, HOOK]);
  await p.evaluate(() => { R.frame(0); for (let i = 0; i < 20; i++) __tick(33.34); });
  await p.screenshot({ type: 'jpeg', timeout: 120000 });
  const t0 = Date.now();
  for (let i = 0; i < N; i++) {
    await p.evaluate(t => R.frame(t), i / FPS);
    if (!only || only.includes(i)) await p.screenshot({ path: `${out}/f${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 93, timeout: 120000 });
    if (i % 90 === 0) console.log(V, i, Math.round((Date.now() - t0) / 1000) + 's');
  }
  await b.close();
})();
