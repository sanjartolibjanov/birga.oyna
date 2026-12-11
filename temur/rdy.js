const { chromium } = require('playwright');
const fs = require('fs');
const P = process.argv[2], a3 = process.argv[3] || '', from = a3.startsWith('from:') ? +a3.slice(5) : 0, only = a3 && !from ? a3.split(',').map(Number) : null;
const cfg = JSON.parse(fs.readFileSync('parts.json'))[P];
const VL = +require('child_process').execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${P}.mp3`).toString();
const FPS = 30, DUR = Math.ceil((VL + .15 + .8) * FPS) / FPS, N = Math.round(DUR * FPS), out = P + '/f';
const imgs = [...new Set(cfg.imgs.map(x => x[1]))].map(n => [n, 'data:image/jpeg;base64,' + fs.readFileSync(`img/${String(n).padStart(2, '0')}.jpg`).toString('base64')]);
const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
body{margin:0;width:540px;height:960px;overflow:hidden;background:#000;font-family:Nunito,system-ui,sans-serif}
.im{position:absolute;top:0;height:960px;width:auto;left:0;will-change:transform,opacity;filter:contrast(1.08) saturate(.85)}
#vig{position:absolute;inset:0;z-index:40;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 45%,rgba(0,0,0,.75) 100%),linear-gradient(180deg,rgba(0,0,0,.55) 0,rgba(0,0,0,0) 22%,rgba(0,0,0,0) 55%,rgba(0,0,0,.8) 100%)}
#top{position:absolute;z-index:50;top:58px;left:0;right:0;text-align:center;color:#fff;font-weight:900;letter-spacing:3px}
#top .y{font-size:54px;color:#e8e2d0;text-shadow:0 4px 20px #000;line-height:1}
#top .t{font-size:19px;color:#ff4a4a;margin-top:8px}
#cap{position:absolute;z-index:50;left:28px;right:28px;top:640px;text-align:center;color:#fff;font-weight:800;font-size:33px;line-height:1.2;text-shadow:0 3px 0 #000,0 0 18px rgba(0,0,0,.9)}
#grain{position:absolute;z-index:45;inset:-50px;opacity:.08;background-image:repeating-radial-gradient(circle at 17% 32%,#fff 0 1px,transparent 1px 3px),repeating-radial-gradient(circle at 71% 64%,#fff 0 1px,transparent 1px 4px)}
#card{position:absolute;z-index:50;left:50%;top:300px;width:250px;height:190px;margin-left:-125px;background:#fff;border-radius:44px;display:none;align-items:center;justify-content:center;box-shadow:0 0 0 6px #ff3b3b,0 20px 60px rgba(0,0,0,.8)}
#card:after{content:'';position:absolute;left:46px;bottom:-34px;border:22px solid transparent;border-top:24px solid #fff;border-left:24px solid #fff}
#card b{font-size:150px;font-weight:900;color:#e0201f;line-height:1}
</style></head><body>
${imgs.map(([n, s]) => `<img class="im" id="i${n}" src="${s}">`).join('')}
<div id="grain"></div><div id="vig"></div><div id="top"><div class="y">1941</div><div class="t">AMIR TEMUR LA'NATI · ${cfg.label}</div></div><div id="cap"></div><div id="card"><b></b></div></body></html>`;
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 2 })).newPage();
  await p.setContent(html); await p.waitForTimeout(800);
  await p.evaluate(cfg => {
    const D = .15, E = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
    const seg = cfg.imgs.map(([t, n], i) => ({ t: t + D, n, e: i + 1 < cfg.imgs.length ? cfg.imgs[i + 1][0] + D : 999, dir: i % 2 ? -1 : 1 }));
    window.R = t => {
      document.querySelectorAll('.im').forEach(e => e.style.opacity = 0);
      for (let i = 0; i < seg.length; i++) { const s = seg[i]; if (t < s.t - .5 || t > s.e + .5) continue;
        const el = document.getElementById('i' + s.n), w = el.getBoundingClientRect().width / (parseFloat(el.dataset.sc || 1)), len = Math.min(10, s.e - s.t), u = (t - s.t + .5) / (len + 1);
        const a = i === 0 ? 1 : E((t - s.t + .5) / 1.0), sc = 1.04 + .08 * u, maxX = Math.max(0, w * sc - 540), x = -(maxX / 2) + s.dir * (maxX * .35) * (u - .5) * 2;
        el.dataset.sc = sc; el.style.transform = `translateX(${x.toFixed(1)}px) scale(${sc.toFixed(4)})`; el.style.transformOrigin = '0 50%'; el.style.opacity = a; el.style.zIndex = i; }
      let c = ''; for (const [s, txt] of cfg.caps) if (t >= s + D - .05) c = txt; const cap = document.getElementById('cap'); cap.textContent = c;
      const cd = document.getElementById('card'); if (cfg.card && t >= cfg.card[0] + D) { const k = t - cfg.card[0] - D, sc = k < .35 ? .3 + .8 * E(k / .35) * 1.0 + .1 * Math.sin(Math.min(1, k / .35) * Math.PI) : 1 + .05 * Math.sin((k - .35) * 6); cd.style.display = 'flex'; cd.firstChild.textContent = cfg.card[1]; cd.style.transform = `scale(${sc.toFixed(3)})`; } else cd.style.display = 'none';
      document.getElementById('top').style.opacity = Math.min(1, t / .6);
      document.getElementById('grain').style.transform = `translate(${(Math.sin(t * 37) * 20).toFixed(0)}px,${(Math.cos(t * 53) * 20).toFixed(0)}px)`;
      document.body.style.opacity = Math.min(1, t / .4);
    };
  }, cfg);
  for (let i = 0; i < N; i++) { if ((only && !only.includes(i)) || i < from) continue; await p.evaluate(t => R(t), i / FPS); await p.screenshot({ path: `${out}/f${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 92 }); }
  await b.close();
})();
