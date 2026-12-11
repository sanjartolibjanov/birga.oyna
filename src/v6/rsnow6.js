const { start } = require('./lib3');
const fs = require('fs');
const FPS = 30, DUR = 20.337, N = Math.round(FPS * DUR);
const only = process.argv[2] && process.argv[2] !== 'all' ? process.argv[2].split(',').map(Number) : null;
const out = process.argv[3] || 'qor/fgame';
const W = JSON.parse(fs.readFileSync('qor/words.json')), OVJS = fs.readFileSync('overlay.js', 'utf8');
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const { b, p } = await start();
  await p.addScriptTag({ content: OVJS });
  await p.evaluate(W => {
    NET.haptic = () => {}; for (const k in SFX) if (typeof SFX[k] === 'function') SFX[k] = () => {};
    const D = 0.15, w = W.map(([s, t]) => [s, t + D]);
    OV.setup({ words: w, top: 655, sbTop: 150, endAt: 999,
      lines: [[0, 2.05, 0, 3, 'big'], [2.05, 3.6, 3, 7, ''], [3.6, 5.2, 7, 10, ''], [5.2, 6.95, 10, 14, ''], [6.95, 9.3, 14, 20, ''], [9.3, 12.0, 20, 25, ''], [12.0, 13.95, 25, 29, ''], [13.95, 16.6, 29, 33, ''], [16.6, 18.75, 33, 37, ''], [18.75, 20.34, 37, 41, 'big']] });
    const st = document.createElement('style');
    st.textContent = `body.mv ${'#mapov'.repeat(6)}{display:flex!important} body.capLow #cap .ln{top:745px!important} #minfo,#minfo#minfo,#mleg{display:none!important}
      .chip{position:absolute;left:50%;transform:translateX(-50%);white-space:nowrap;background:rgba(14,22,40,.9);border:2px solid #ffd23f;color:#ffd23f;font-weight:900;font-size:27px;padding:10px 22px;border-radius:22px;box-shadow:0 8px 24px rgba(0,0,0,.45)}
      .pod{position:absolute;left:0;right:0;top:230px;height:420px}
      .pc{position:absolute;bottom:0;width:150px;border-radius:18px 18px 0 0;text-align:center;color:#fff;font-weight:900;box-shadow:0 10px 30px rgba(0,0,0,.5)}
      .pc b{display:block;font-size:66px;line-height:1.1;margin-top:10px}.pc i{display:block;font-style:normal;font-size:74px;line-height:1;color:#fff;text-shadow:0 4px 0 rgba(0,0,0,.25)}
      .pc span{position:absolute;left:0;right:0;top:-74px;font-size:30px;background:rgba(14,22,40,.88);border-radius:16px;padding:6px 0;margin:0 6px}
      .tag2{position:absolute;white-space:nowrap;transform:translate(-50%,-100%);background:rgba(14,22,40,.88);border:2px solid #ffd23f;color:#fff;font-weight:900;font-size:21px;padding:6px 14px;border-radius:14px}`;
    document.head.appendChild(st);
    const mix = (a, b2, x) => a + (b2 - a) * Math.min(1, Math.max(0, x)), sm = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
    // xaritada raqamlar o'rniga "?"
    const fT = CanvasRenderingContext2D.prototype.fillText;
    CanvasRenderingContext2D.prototype.fillText = function (s, x, y, mw) { if (typeof s === 'string' && s.includes('👤')) s = '?'; return fT.call(this, s, x, y, mw); };
    uzHead = () => { $('mapname').textContent = "O'zbekiston"; $('mapreg').textContent = '❄️ Viloyatlar bellashuvi · 14 hudud, 199 tuman'; };
    const R = window.R = { sc: '' };
    const mkO = (id, name, inCar, i) => ({ x: 0, y: 0, z: 0, tx: 0, ty: 0, tz: 0, face: 0, tr0: 0, ph: 0, walk: 0, mw: 0, swing: 0, msw: 0, sw: 0, mcont: 0, inCar, name, bag: 'qop', tool: 'kurak', outfit: i + 1, fill: 0, b: 0, t: 1e12, tr: { x: 0, z: 0, yaw: 0, dx: 0, dz: 0, dyaw: 0, step: 0 } });
    // ko'cha: B(0,0) -> A(20.4,61.3)
    const A = [20.4, 61.3], LEN = Math.hypot(A[0], A[1]), ux = A[0] / LEN, uz = A[1] / LEN, CYAW = Math.atan2(-ux, -uz);
    R.cars = [['tog', 0], ['plug', 10.5], ['samosval', 20]].map(([k, gap], i) => ({ gap, c: { own: 9000 + i, k, x: 0, z: 0, y: 0, yaw: CYAW, spin: 0, steer: 0, tilt: 0, fill: .2, beacon: 1, kg: 0, dig: 0 }, o: mkO(9000 + i, CARI[k].n.replace(' + qizil kurak', ''), true, i) }));
    const putCar = (e) => { const c = e.c, V = VEH[c.k]; c.tx = c.x; c.tz = c.z; c.tyaw = c.yaw; c.y = groundH(c.x, c.z) + Math.min(depthAt(c.x, c.z), .35) * .35; const o = e.o; o.x = o.tx = c.x; o.z = o.tz = c.z; o.y = o.ty = c.y + V.hgt - 1.35; o.face = o.tr0 = c.yaw; o.t = 1e12; };
    R.sAt = t => 60 - 6.2 * Math.max(0, t - 11.0); // boshlovchi mashina ko'chadagi joyi (B dan masofa)
    R.lastS = null;
    R.moveCars = t => { const s0 = R.sAt(t); for (const e of R.cars) { const s1 = s0 + e.gap, prev = R.lastS == null ? s1 : R.lastS + e.gap; const V = VEH[e.c.k];
        const steps = Math.max(1, Math.ceil(Math.abs(prev - s1) / .25)); for (let j = 1; j <= steps; j++) { const s = prev + (s1 - prev) * j / steps; e.c.x = ux * s; e.c.z = uz * s; putCar(e); if (V.plow) plowWork(e.c, V, CARI[e.c.k], Math.abs(prev - s1) / steps * 2.2); }
        e.c.x = ux * s1; e.c.z = uz * s1; e.c.spin = (e.c.spin || 0) + Math.abs(prev - s1); putCar(e); } R.lastS = s0; };
    // do'stlar: uy oldida
    let h = UY.list[0]; for (const q of UY.list) if (Math.hypot(q.x + 85.3, q.z + 15.1) < Math.hypot(h.x + 85.3, h.z + 15.1)) h = q;
    const Y0 = h.yaw, fx = Math.sin(Y0), fz = Math.cos(Y0), rx = Math.cos(Y0), rz = -Math.sin(Y0), B0 = { x: h.x + fx * 9, z: h.z + fz * 9 };
    R.Y0 = Y0;
    R.fr = [['Sanjar', -2.7], ['Ismoil', -.9], ['Samandar', .9], ['Hadicha', 2.7]].map(([n, k], i) => ({ id: 9100 + i, o: mkO(9100 + i, n, false, i), k, ph: i * 1.3 + .4 }));
    R.frPos = (k, t) => [B0.x + rx * k + fx * .25 * (t - 16), B0.z + rz * k + fz * .25 * (t - 16)];
    R.group = which => { for (let i = CARS.length - 1; i >= 0; i--) if (typeof CARS[i].own === 'number' && CARS[i].own >= 9000) CARS.splice(i, 1); for (const id of [...MP.others.keys()]) if (id >= 9000) MP.others.delete(id);
      if (which === 'cars') for (const e of R.cars) { CARS.push(e.c); MP.others.set(e.c.own, e.o); }
      if (which === 'fr') for (const e of R.fr) MP.others.set(e.id, e.o); };
    R.placeFr = t => { const [px, pz] = R.frPos(0, t); P.x = px + fx * -3; P.z = pz + fz * -3;
      for (const e of R.fr) { const o = e.o, [x, z] = R.frPos(e.k, t); o.x = o.tx = x; o.z = o.tz = z; o.y = o.ty = groundH(x, z); o.face = o.tr0 = Y0 + Math.sin(t * 1.2 + e.ph) * .3; o.t = 1e12; o.walk = o.mw = 0;
        const sw = Math.max(0, Math.sin(t * 5 + e.ph)); o.swing = o.msw = o.sw = o.mcont = sw; if (sw > .85) digAny(x + Math.sin(o.face) * 1.1, z + Math.cos(o.face) * 1.1, .55, .02); } };
    R.scene = t => t < 2.05 ? 'sky' : t < 5.2 ? 'uz' : t < 6.95 ? 'q1' : t < 9.3 ? 'q2' : t < 12.0 ? 'pod' : t < 14.3 ? 'cA' : t < 16.6 ? 'cB' : 'fr';
    const REGS = ['UZ-SA', 'UZ-FA', 'UZ-TK', 'UZ-AN', 'UZ-QA', 'UZ-NG', 'UZ-BU', 'UZ-XO'];
    R.enter = sc => {
      const B = document.body.classList, isMap = ['uz', 'q1', 'q2', 'pod'].includes(sc);
      B.toggle('mv', isMap); B.toggle('capLow', isMap);
      if (isMap && !MV.open) { openMap('uz'); }
      if (!isMap && MV.open) closeMap();
      if (sc === 'cA') R.group('cars'); if (sc === 'fr') R.group('fr'); if (sc === 'sky') R.group('none');
      CAR.on = false; menuOpen = isMap; act.down = sc === 'fr';
      R.sc = sc;
    };
    R.frame = t => {
      const sc = R.scene(t); if (sc !== R.sc) R.enter(sc);
      let ex = '', o;
      if (['cA', 'cB'].includes(sc) || t > 10.5 && t < 12) R.moveCars(t);
      if (sc === 'fr') R.placeFr(t);
      if (sc === 'sky') { const x = sm(t / 2.05); o = { d: mix(48, 30, x), tx: h.x, ty: groundH(h.x, h.z) + 2, tz: h.z, pitch: mix(.8, .45, x), yaw: Y0 + Math.PI + mix(1.1, .6, x) }; }
      else if (sc === 'uz' || sc === 'q1' || sc === 'q2' || sc === 'pod') {
        if (UZ.fit) {
          if (sc === 'q2') { const r = MAP.regById['UZ-TO'], x = sm((t - 6.95) / .9); UZ.sc = mix(UZ.fit * 1.05, UZ_DIST_SC * 1.25, x); UZ.cx = mix(500, r.c[0] + 30, x); UZ.cy = mix(300, r.c[1] - 5, x);
            const ds = r.dists.concat(MAP.regById['UZ-TK'].dists); UZ.sel = t > 7.9 ? ds[Math.floor((t - 7.9) / .28) % ds.length] : null; }
          else if (sc === 'pod') { UZ.sc = UZ.fit; UZ.cx = 500; UZ.cy = 300; UZ.sel = null; }
          else { const x = (t - 2.05) / 4.9; UZ.sc = UZ.fit * mix(.98, 1.08, x); UZ.cx = 500; UZ.cy = 300; UZ.sel = sc === 'q1' ? REGS[Math.floor((t - 5.25) / .22) % REGS.length] : null; }
          drawMap();
        }
        if (sc === 'q1') ex += `<div class="chip" style="top:118px;opacity:${OV.ease((t - 5.2) / .25).toFixed(3)}">🏆 1-o'rin kimda?</div>`;
        if (sc === 'q2') ex += `<div class="chip" style="top:118px;opacity:${OV.ease((t - 7.0) / .25).toFixed(3)}">❄️ Eng ko'p qor kurgan tuman?</div>`;
        if (sc === 'pod') { const a = OV.ease((t - 9.3) / .3), rise = k => sm((t - 9.4 - k * .25) / .5);
          ex += `<div style="position:absolute;inset:0;background:rgba(5,10,20,${(.62 * a).toFixed(3)})"></div><div class="chip" style="top:118px;opacity:${a.toFixed(3)}">🗺 O'yin xaritasida — jonli reyting</div><div class="pod" style="opacity:${a.toFixed(3)}">
            <div class="pc" style="left:50px;height:${(210 * rise(1)).toFixed(0)}px;background:linear-gradient(#c9d3df,#8e9aab)"><span>?</span><i>2</i><b>🥈</b></div>
            <div class="pc" style="left:195px;height:${(290 * rise(0)).toFixed(0)}px;background:linear-gradient(#ffd23f,#e09a12)"><span>?</span><i>1</i><b>🥇</b></div>
            <div class="pc" style="left:340px;height:${(160 * rise(2)).toFixed(0)}px;background:linear-gradient(#e9a26b,#b4652c)"><span>?</span><i>3</i><b>🥉</b></div></div>`; }
      }
      else if (sc === 'cA') { const e = R.cars[1], x = sm((t - 12) / 2.3); o = { d: mix(10, 13, x), tx: e.c.x, ty: e.c.y + 1.6, tz: e.c.z, pitch: mix(.1, .2, x), yaw: CYAW + Math.PI / 2 + mix(-.25, .15, x) }; }
      else if (sc === 'cB') { const e = R.cars[0], x = sm((t - 14.3) / 2.3); o = { d: mix(16, 12, x), tx: e.c.x, ty: e.c.y + 1.6, tz: e.c.z, pitch: mix(.08, .18, x), yaw: CYAW + mix(.45, .2, x) }; }
      else { const [cx, cz] = R.frPos(0, t), x = sm((t - 16.6) / 3.7); o = { d: mix(11, 15, x), tx: cx, ty: groundH(cx, cz) + 1.1, tz: cz, pitch: mix(.18, .5, x), yaw: Y0 + Math.PI + mix(.5, -.2, x) }; }
      if (o) CAM.ov = o;
      OV.frame(t, ex);
      __tick(1000 / 30);
    };
    WEATHER.lock = 1;
  }, W);
  await p.evaluate(() => { R.frame(0); for (let i = 0; i < 20; i++) __tick(33.34); });
  await p.screenshot({ type: 'jpeg', timeout: 120000 });
  const t0 = Date.now();
  for (let i = 0; i < N; i++) {
    await p.evaluate(t => R.frame(t), i / FPS);
    if (!only || only.includes(i)) await p.screenshot({ path: `${out}/f${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 93, timeout: 120000 });
    if (i % 60 === 0) console.log('snow6', i, Math.round((Date.now() - t0) / 1000) + 's');
  }
  await b.close();
})();
