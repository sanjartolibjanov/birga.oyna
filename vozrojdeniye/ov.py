from PIL import Image, ImageDraw, ImageFont, ImageFilter
import json, os
W, H = 1080, 1920
B = '/usr/share/fonts/opentype/inter/InterDisplay-Black.otf'
XB = '/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf'
os.makedirs('ov', exist_ok=True)
caps = json.load(open('caps.json'))

def wrap(d, txt, f, maxw):
    words, lines, cur = txt.split(), [], ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=f) <= maxw: cur = t
        else: lines.append(cur); cur = w
    lines.append(cur); return lines

def shadowed(draw_fn):
    sh = Image.new('RGBA', (W, H), (0, 0, 0, 0)); draw_fn(ImageDraw.Draw(sh), (0, 0, 0, 255), 6)
    sh = sh.filter(ImageFilter.GaussianBlur(12))
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); im.alpha_composite(sh); im.alpha_composite(sh)
    draw_fn(ImageDraw.Draw(im), None, 0); return im

# static: vignette + top title
v = Image.new('RGBA', (W, H), (0, 0, 0, 0)); px = v.load()
for y in range(H):
    for x in range(0, W, 1):
        dx, dy = (x - W / 2) / (W / 2), (y - H * .45) / (H / 2)
        r = (dx * dx + dy * dy) ** .5
        a = max(0, min(1, (r - .55) / .6)) * 170
        if y < H * .2: a = max(a, (1 - y / (H * .2)) * 140)
        if y > H * .6: a = max(a, (y - H * .6) / (H * .4) * 200)
        px[x, y] = (0, 0, 0, int(a))
fy, ft = ImageFont.truetype(B, 108), ImageFont.truetype(XB, 38)
def top(d, col, s):
    for txt, f, y, c in (('1971', fy, 116, (232, 226, 208, 255)), ('VOZROJDENIYE OROLI · 1-QISM', ft, 240, (255, 74, 74, 255))):
        w = d.textlength(txt, font=f); d.text(((W - w) / 2, y), txt, font=f, fill=col or c, stroke_width=s, stroke_fill=col)
v.alpha_composite(shadowed(top)); v.save('ov/top.png')

fc = ImageFont.truetype(XB, 64)
for i, (t0, t1, txt) in enumerate(caps):
    d0 = ImageDraw.Draw(Image.new('RGBA', (1, 1)))
    lines = wrap(d0, txt, fc, W - 120)
    def cap(d, col, s):
        y = 1290 - (len(lines) - 1) * 40
        for ln in lines:
            w = d.textlength(ln, font=fc)
            d.text(((W - w) / 2, y), ln, font=fc, fill=col or (255, 255, 255, 255), stroke_width=s or 5, stroke_fill=(0, 0, 0, 255)); y += 80
    shadowed(cap).save(f'ov/c{i:02d}.png')

# card "2"
c = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(c)
x0, y0, x1, y1 = 290, 560, 790, 940
sh = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ImageDraw.Draw(sh).rounded_rectangle((x0, y0 + 30, x1, y1 + 40), 88, fill=(0, 0, 0, 200))
c.alpha_composite(sh.filter(ImageFilter.GaussianBlur(40)))
d.rounded_rectangle((x0 - 12, y0 - 12, x1 + 12, y1 + 12), 100, fill=(255, 59, 59, 255))
d.polygon([(x0 + 80, y1), (x0 + 180, y1), (x0 + 70, y1 + 90)], fill=(255, 59, 59, 255))
d.rounded_rectangle((x0, y0, x1, y1), 88, fill=(255, 255, 255, 255))
d.polygon([(x0 + 92, y1 - 2), (x0 + 168, y1 - 2), (x0 + 80, y1 + 68)], fill=(255, 255, 255, 255))
f2 = ImageFont.truetype(B, 300); w = d.textlength('2', font=f2)
d.text(((W - w) / 2, y0 + 20), '2', font=f2, fill=(224, 32, 31, 255))
c.save('ov/card.png')
print(len(caps), 'caps ok')
