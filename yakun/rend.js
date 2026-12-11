const { chromium } = require('playwright');
const fs = require('fs');
const FPS = 30, DUR = 4.0, N = FPS * DUR, out = process.argv[2] || 'fend';
const only = process.argv[3] ? process.argv[3].split(',').map(Number) : null;
const av = 'data:image/jpeg;base64,' + fs.readFileSync(__dirname + '/igav.jpg').toString('base64');
const W = [["O'yinga", 0], ["qo'shilish", .44], ["uchun", .88], ["profildagi", 1.36], ["havolani", 2.04], ["bosing!", 2.69]].map(([w, s]) => [w, s + .35]);
const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box}body{margin:0;width:540px;height:960px;overflow:hidden;background:radial-gradient(120% 80% at 50% 30%,#1b2440 0%,#0b0f1a 60%,#05070c 100%);font-family:-apple-system,"Segoe UI",Roboto,Nunito,system-ui,sans-serif;color:#fff}
#top{position:absolute;top:92px;left:0;right:0;text-align:center;font-weight:900;font-size:34px;line-height:1.15;text-shadow:0 4px 18px rgba(0,0,0,.6)}
#top span{color:#5bc8ff}
#card{position:absolute;left:22px;right:22px;top:230px;background:#0c1014;border-radius:28px;border:1px solid rgba(255,255,255,.12);box-shadow:0 20px 60px rgba(0,0,0,.6);padding:22px 22px 26px}
.bar{display:flex;align-items:center;justify-content:center;gap:6px;font-weight:800;font-size:23px;padding-bottom:18px;border-bottom:1px solid rgba(255,255,255,.08)}
.bar i{width:8px;height:8px;border-radius:50%;background:#ff3040;display:inline-block}
.row{display:flex;align-items:center;gap:18px;margin-top:20px}
.av{width:118px;height:118px;border-radius:50%;padding:4px;background:conic-gradient(#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5,#feda75)}
.av img{width:100%;height:100%;border-radius:50%;border:4px solid #0c1014;display:block}
.nm{font-weight:800;font-size:21px;line-height:1.25}
.bio{margin-top:16px;font-size:18.5px;line-height:1.5;color:#f2f2f2}
.lk{margin-top:12px;display:inline-flex;align-items:center;gap:8px;font-size:21px;font-weight:700;color:#8ab4ff;padding:8px 14px;margin-left:-14px;border-radius:14px;position:relative}
#hand{position:absolute;font-size:64px;filter:drop-shadow(0 6px 14px rgba(0,0,0,.6))}
#rip{position:absolute;width:40px;height:40px;border-radius:50%;border:4px solid #8ab4ff}
#cap{position:absolute;left:24px;right:24px;top:720px;text-align:center;font-weight:900;font-size:40px;line-height:1.13;
 text-shadow:0 3px 0 #0b1b33,0 -2px 0 #0b1b33,2px 0 0 #0b1b33,-2px 0 0 #0b1b33,0 8px 22px rgba(4,14,30,.75)}
#cap b{color:#ffd23f}
</style></head><body>
<div id="top">👇 Oʻyinga qoʻshilish<br><span>juda oson</span></div>
<div id="card">
 <div class="bar">birga.telegramda.oyna <i></i></div>
 <div class="row"><div class="av"><img src="${av}"></div><div class="nm">Birga O'yna —<br>Telegram o'yinlari</div></div>
 <div class="bio">🎮 Do'stlar bilan birga o'ynaladigan 3D o'yinlar<br>❄️ O'zbekistonni qordan tozalang<br>🌕 Oyni tozalang 💸 Millionlarni yo'q qiling<br>👇 Telegramda bepul o'ynang</div>
 <div class="lk" id="lk">🔗 t.me/pul_topar_oyinlarbot</div>
</div>
<div id="rip"></div><div id="hand">👆</div>
<div id="cap"></div>
</body></html>`;
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 2 })).newPage();
  await p.setContent(html); await p.waitForTimeout(500);
  await p.evaluate(W => {
    const e = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
    const lk = document.getElementById('lk'), hand = document.getElementById('hand'), rip = document.getElementById('rip'), card = document.getElementById('card'), top = document.getElementById('top'), cap = document.getElementById('cap');
    window.R = t => {
      const a = e(t / .45);
      document.body.style.opacity = Math.min(1, t / .25);
      card.style.transform = `translateY(${(1 - a) * 60}px) scale(${.94 + .06 * a})`; card.style.opacity = a;
      top.style.opacity = e((t - .15) / .4); top.style.transform = `translateY(${(1 - e((t - .15) / .4)) * -20}px)`;
      const r = lk.getBoundingClientRect(), cx = r.left + r.width * .55, cy = r.top + r.height / 2;
      const hk = e((t - 1.4) / .7), tap = t > 2.35 ? Math.max(0, 1 - Math.abs(t - 2.5) / .15) : 0, tap2 = t > 3.25 ? Math.max(0, 1 - Math.abs(t - 3.4) / .15) : 0;
      hand.style.left = (cx - 20 + (1 - hk) * 140) + 'px'; hand.style.top = (cy - 6 + (1 - hk) * 260 + (tap + tap2) * 10) + 'px'; hand.style.opacity = hk;
      const glow = t > 1.6 ? .5 + .5 * Math.sin((t - 1.6) * 7) : 0, on = e((t - 1.6) / .3);
      lk.style.background = `rgba(74,140,255,${(.14 + .14 * glow) * on})`; lk.style.boxShadow = `0 0 0 ${2 * on}px rgba(138,180,255,${.7 * on}),0 0 ${28 * glow * on}px rgba(90,150,255,.8)`;
      lk.style.transform = `scale(${1 + .06 * on - .04 * (tap + tap2)})`;
      const rp = t > 2.5 ? (t - 2.5) / .6 : -1, rp2 = t > 3.4 ? (t - 3.4) / .6 : -1, rr = rp2 >= 0 && rp2 <= 1 ? rp2 : rp;
      if (rr >= 0 && rr <= 1) { const s = 40 + rr * 120; rip.style.width = rip.style.height = s + 'px'; rip.style.left = (cx - s / 2) + 'px'; rip.style.top = (cy - s / 2) + 'px'; rip.style.opacity = 1 - rr; } else rip.style.opacity = 0;
      cap.innerHTML = W.map(([w, s]) => t >= s - .03 ? `<b>${w}</b>` : w).join(' ');
      cap.style.opacity = e((t - .2) / .3);
    };
  }, W);
  for (let i = 0; i < N; i++) {
    if (only && !only.includes(i)) continue;
    await p.evaluate(t => R(t), i / FPS);
    await p.screenshot({ path: `${out}/f${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 93 });
  }
  await b.close();
})();
