import json, math, os
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageChops
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', 'out')
src = open(os.path.join(HERE, '..', '..', 'slave-trade-long', 'src', 'geo_data.js')).read()
G = json.loads(src[src.index('{'):src.rindex('}') + 1]); US = G['usa']
S = 2; W, H = 1280 * S, 720 * S; K = 19.2 * S; C = math.cos(math.radians(38))
def P(lon, lat): return (40 * S + (lon + 125) * C * K, 238 * S + (49.4 - lat) * K)
AK_O, AK_K = (24 * S, 548 * S), 8.6 * S
def PA(lon, lat): return (AK_O[0] + (lon + 170) * math.cos(math.radians(62)) * AK_K, AK_O[1] + (71.5 - lat) * AK_K)
def mask(polys, proj):
    m = Image.new('L', (W, H), 0); d = ImageDraw.Draw(m)
    for p in polys:
        pts = [proj(p[i], p[i + 1]) for i in range(0, len(p), 2)]
        if len(pts) > 2: d.polygon(pts, fill=255)
    return m
main_polys = [p for p in US if min(p[0::2]) > -130]; ak_polys = [p for p in US if max(p[0::2]) <= -129.5 and min(p[1::2]) > 50 and min(p[0::2]) > -172]
mainM, akM = mask(main_polys, P), mask(ak_polys, PA)
REG = {   # rough outlines, clipped to the real US shape
 'louisiana': [(-89.4, 28.8), (-91.2, 31), (-91.2, 33), (-90.1, 35), (-89.2, 37), (-91.4, 40.3), (-91.1, 42.6), (-91.6, 44.4), (-92.9, 45.6), (-95.2, 49.5), (-113.6, 49.5), (-113, 47.6), (-111.2, 45), (-110.7, 43.2), (-106.6, 42), (-105.6, 38.6), (-104.6, 37), (-100, 37), (-100, 34.6), (-94.4, 33.6), (-94.0, 31.0), (-93.8, 29.0)],
 'florida': [(-91.6, 31.0), (-87.6, 31.0), (-85.0, 31.0), (-81.9, 30.6), (-81.3, 30.7), (-79.5, 27), (-79.8, 24.0), (-82.5, 24.0), (-83.5, 28.8), (-85.5, 29.4), (-88.0, 29.8), (-89.8, 29.6)],
 'cession': [(-126, 42), (-111.05, 42), (-111.05, 41), (-107.0, 41), (-106.2, 40), (-106.0, 38.5), (-105.3, 37), (-105.3, 34), (-106.6, 32.0), (-108.2, 31.8), (-109.0, 32.7), (-114.7, 32.7), (-117.2, 32.5), (-126, 32.5)],
 'gadsden': [(-114.8, 32.72), (-109.0, 32.72), (-108.2, 31.8), (-106.6, 31.85), (-108.2, 31.33), (-111.07, 31.33), (-114.8, 32.5)],
}
COL = {'louisiana': (255, 176, 32), 'florida': (32, 200, 190), 'cession': (232, 60, 60), 'gadsden': (160, 90, 230), 'alaska': (60, 200, 90)}
# background
bg = Image.new('RGB', (W, H)); d = ImageDraw.Draw(bg)
for y in range(H):
    t = y / H; d.line([(0, y), (W, y)], fill=(int(10 + 14 * t), int(40 + 30 * t), int(78 + 40 * t)))
img = bg.convert('RGBA')
def layer(m, col, glow=0):
    global img
    if glow:
        g = Image.new('RGBA', (W, H), col + (0,)); g.putalpha(m.filter(ImageFilter.GaussianBlur(glow)).point(lambda v: int(v * 0.8))); img.alpha_composite(g)
    f = Image.new('RGBA', (W, H), col + (255,)); f.putalpha(m); img.alpha_composite(f)
def outline(m, col=(255, 255, 255), w=3):
    e = ImageChops.subtract(m.filter(ImageFilter.MaxFilter(w * S * 2 + 1)), m)
    o = Image.new('RGBA', (W, H), col + (255,)); o.putalpha(e); img.alpha_composite(o)
# shadow of the whole country
sh = Image.new('RGBA', (W, H), (0, 0, 0, 0)); both = ImageChops.lighter(mainM, akM); sh.putalpha(both.filter(ImageFilter.GaussianBlur(14 * S)).point(lambda v: int(v * 0.6)))
img.alpha_composite(sh, (8 * S, 12 * S))
layer(mainM, (70, 82, 100)); layer(akM, (70, 82, 100))
for k, poly in REG.items():
    m = ImageChops.multiply(mask([sum(poly, ())], P), mainM); layer(m, COL[k], glow=10 * S); outline(m, (255, 255, 255), 2)
layer(akM, COL['alaska'], glow=10 * S); outline(akM, (255, 255, 255), 2)
outline(mainM, (20, 26, 36), 2)
d = ImageDraw.Draw(img)
FB = '/usr/share/fonts/truetype/google-fonts/ofl/anton/Anton-Regular.ttf'
def tag(x, y, txt, size, rot=-8, fill=(255, 236, 120)):
    f = ImageFont.truetype(FB, size * S); tw = d.textlength(txt, font=f); w, h = int(tw + 70 * S), int(size * 1.35 * S)
    t = Image.new('RGBA', (w + 40 * S, h + 40 * S), (0, 0, 0, 0)); td = ImageDraw.Draw(t); ox, oy = 20 * S, 20 * S
    td.polygon([(ox, oy + h / 2), (ox + 34 * S, oy), (ox + w, oy), (ox + w, oy + h), (ox + 34 * S, oy + h)], fill=fill, outline=(20, 20, 20), width=5 * S)
    td.ellipse([ox + 18 * S, oy + h / 2 - 8 * S, ox + 34 * S, oy + h / 2 + 8 * S], fill=(20, 20, 20))
    td.text((ox + 48 * S, oy + h / 2), txt, font=f, fill=(25, 60, 25), anchor='lm')
    t = t.rotate(rot, resample=Image.BICUBIC, expand=True); sh2 = Image.new('RGBA', t.size, (0, 0, 0, 0)); sh2.putalpha(t.getchannel('A').point(lambda v: int(v * 0.5)))
    img.alpha_composite(sh2, (int(x - t.width / 2 + 6 * S), int(y - t.height / 2 + 8 * S))); img.alpha_composite(t, (int(x - t.width / 2), int(y - t.height / 2)))
tag(*P(-99, 42.5), '$15M', 54, -8); tag(*P(-117.5, 37.6), '$15M', 50, 7); 
# the real Alaska check (US Treasury warrant, 1868, public domain), tilted over the map
ck = Image.open(os.path.join(os.path.dirname(OUT), 'assets', 'doc_check.jpg')).convert('RGBA'); s = 700 * S / ck.width; ck = ck.resize((int(ck.width * s), int(ck.height * s)), Image.LANCZOS)
fr = Image.new('RGBA', (ck.width + 16 * S, ck.height + 16 * S), (240, 232, 210, 255)); fr.alpha_composite(ck, (8 * S, 8 * S)); fr = fr.rotate(8, resample=Image.BICUBIC, expand=True)
cs = Image.new('RGBA', fr.size, (0, 0, 0, 0)); cs.putalpha(fr.getchannel('A').filter(ImageFilter.GaussianBlur(16 * S)).point(lambda v: int(v * 0.7)))
cx, cy = W - fr.width + 10 * S, H - fr.height - 10 * S; img.alpha_composite(cs, (cx + 14 * S, cy + 20 * S)); img.alpha_composite(fr, (cx, cy))
tag(cx + 250 * S, cy + 30 * S, '$7.2M FOR ALASKA', 46, 6)
# text
def txt(s_, x, y, size, fill):
    f = ImageFont.truetype(FB, size * S); d.text((x, y), s_, font=f, fill=fill, stroke_width=max(8, size // 9) * S, stroke_fill=(10, 10, 14))
txt('THE REAL', 34 * S, 8 * S, 96, (255, 255, 255)); txt('RECEIPT', 34 * S, 112 * S, 124, (255, 214, 30))
out = img.convert('RGB').resize((1280, 720), Image.LANCZOS); out.save(os.path.join(OUT, 'thumbnail_receipt.png'))
out.resize((320, 180), Image.LANCZOS).resize((640, 360), Image.NEAREST).save('/tmp/thumb_small.png')
