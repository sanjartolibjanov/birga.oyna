const { chromium } = require('playwright');
const fs = require('fs');
const GD = process.argv[2], out = process.argv[3] || GD + '/fend';
const only = process.argv[4] ? process.argv[4].split(',').map(Number) : null;
const WJ = JSON.parse(fs.readFileSync(GD + '/words.json')), i0 = WJ.findIndex(w => w[0] === 'Kommentga'), CUT = WJ[i0][1] - .08;
const VL = +require('child_process').execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${GD}/voice.mp3`).toString();
const FPS = 30, DUR = 4.0, N = Math.round(FPS * DUR);
console.log('cut', CUT.toFixed(2), 'dur', DUR.toFixed(3));
const av = 'data:image/jpeg;base64,' + fs.readFileSync(__dirname + '/igav.jpg').toString('base64');
const W = WJ.slice(i0).map(([w, s]) => [w, s - CUT]);
const tm = n => W.find(w => w[0].startsWith(n))[1];
const TT = { c1: tm('Kommentga') - .1, c2: tm('yozing') + .05, co: tm('yoki') + .12, hk: tm('yoki') + .22, t1: tm('havolani') + .18, t2: tm('bosing') + .44 };
const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box}body{margin:0;width:540px;height:960px;overflow:hidden;background:radial-gradient(120% 80% at 50% 30%,#1b2440 0%,#0b0f1a 60%,#05070c 100%);font-family:-apple-system,"Segoe UI",Roboto,Nunito,system-ui,sans-serif;color:#fff}
#top{position:absolute;top:62px;left:0;right:0;text-align:center;font-weight:900;font-size:34px;line-height:1.15;text-shadow:0 4px 18px rgba(0,0,0,.6)}
#top span{color:#5bc8ff}
#card{position:absolute;left:22px;right:22px;top:172px;background:#0c1014;border-radius:28px;border:1px solid rgba(255,255,255,.12);box-shadow:0 20px 60px rgba(0,0,0,.6);padding:22px 22px 26px}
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
#cap{position:absolute;left:20px;right:20px;top:752px;font-size:35px!important;text-align:center;font-weight:900;font-size:40px;line-height:1.13;
 text-shadow:0 3px 0 #0b1b33,0 -2px 0 #0b1b33,2px 0 0 #0b1b33,-2px 0 0 #0b1b33,0 8px 22px rgba(4,14,30,.75)}
#cap b{color:#ffd23f}
#cm,#cm2{position:absolute;left:34px;top:612px;transform-origin:left bottom;background:#fff;color:#111;border-radius:22px 22px 22px 6px;padding:10px 20px 12px;font-weight:800;font-size:24px;box-shadow:0 10px 30px rgba(0,0,0,.5)}
#cm b{font-size:46px;line-height:1;color:#ff3040;display:block}
#cm2{left:176px;top:630px;background:#3797f0;color:#fff;border-radius:22px 22px 6px 22px;font-size:21px}
.ca{display:block;font-size:13px;font-weight:700;opacity:.6;margin-bottom:2px}
</style></head><body>
<div id="top">Kommentga <span>+</span> yozing<br>yoki <span>havolani bosing</span> 👇</div>
<div id="card">
 <div class="bar">birga.telegramda.oyna <i></i></div>
 <div class="row"><div class="av"><img src="${av}"></div><div class="nm">Birga O'yna —<br>Telegram o'yinlari</div></div>
 <div class="bio">🎮 Do'stlar bilan birga o'ynaladigan 3D o'yinlar<br>❄️ O'zbekistonni qordan tozalang<br>🌕 Oyni tozalang 💸 Millionlarni yo'q qiling<br>👇 Telegramda bepul o'ynang</div>
 <div class="lk" id="lk">🔗 t.me/pul_topar_oyinlarbot</div>
</div>
<div id="cm"><span class="ca">do'stingiz</span><b>+</b></div><div id="cm2"><span class="ca">birga.telegramda.oyna</span>t.me/pul_topar_oyinlarbot 🎮</div><div id="rip"></div><div id="hand">👆</div>
<div id="cap"></div>
</body></html>`;
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 2 })).newPage();
  await p.setContent(html); await p.waitForTimeout(500);
  await p.evaluate(([W, T]) => {
    const e = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
    const lk = document.getElementById('lk'), hand = document.getElementById('hand'), rip = document.getElementById('rip'), card = document.getElementById('card'), top = document.getElementById('top'), cap = document.getElementById('cap');
    window.R = t => {
      const a = e(t / .45);
      document.body.style.opacity = Math.min(1, t / .25);
      card.style.transform = `translateY(${(1 - a) * 60}px) scale(${.94 + .06 * a})`; card.style.opacity = a;
      top.style.opacity = e((t - .15) / .4); top.style.transform = `translateY(${(1 - e((t - .15) / .4)) * -20}px)`;
      const r = lk.getBoundingClientRect(), cx = r.left + r.width * .55, cy = r.top + r.height / 2;
      const cm = document.getElementById('cm'), cm2 = document.getElementById('cm2');
      const c1 = e((t - T.c1) / .35), c2 = e((t - T.c2) / .35), co = 1 - e((t - T.co) / .3);
      cm.style.opacity = c1 * co; cm.style.transform = `scale(${.6 + .4 * c1})`; cm2.style.opacity = c2 * co; cm2.style.transform = `translateY(${(1 - c2) * 14}px)`;
      const hk = e((t - T.hk) / .6), tap = t > T.t1 - .15 ? Math.max(0, 1 - Math.abs(t - T.t1) / .15) : 0, tap2 = t > T.t2 - .15 ? Math.max(0, 1 - Math.abs(t - T.t2) / .15) : 0;
      hand.style.left = (cx - 20 + (1 - hk) * 140) + 'px'; hand.style.top = (cy - 6 + (1 - hk) * 260 + (tap + tap2) * 10) + 'px'; hand.style.opacity = hk;
      const glow = t > T.hk + .1 ? .5 + .5 * Math.sin((t - T.hk - .1) * 7) : 0, on = e((t - T.hk - .1) / .3);
      lk.style.background = `rgba(74,140,255,${(.14 + .14 * glow) * on})`; lk.style.boxShadow = `0 0 0 ${2 * on}px rgba(138,180,255,${.7 * on}),0 0 ${28 * glow * on}px rgba(90,150,255,.8)`;
      lk.style.transform = `scale(${1 + .06 * on - .04 * (tap + tap2)})`;
      const rp = t > T.t1 ? (t - T.t1) / .6 : -1, rp2 = t > T.t2 ? (t - T.t2) / .6 : -1, rr = rp2 >= 0 && rp2 <= 1 ? rp2 : rp;
      if (rr >= 0 && rr <= 1) { const s = 40 + rr * 120; rip.style.width = rip.style.height = s + 'px'; rip.style.left = (cx - s / 2) + 'px'; rip.style.top = (cy - s / 2) + 'px'; rip.style.opacity = 1 - rr; } else rip.style.opacity = 0;
      cap.innerHTML = W.map(([w, s]) => t >= s - .03 ? `<b>${w}</b>` : w).join(' ');
      cap.style.opacity = e((t - .2) / .3);
    };
  }, [W, TT]);
  for (let i = 0; i < N; i++) {
    if (only && !only.includes(i)) continue;
    await p.evaluate(t => R(t), i / FPS);
    await p.screenshot({ path: `${out}/f${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 93 });
  }
  await b.close();
})();
