/* Why 95% of humans live on 10% of the land: four invisible walls — Mapheld 16:9 long-form. */
'use strict';
const W = 1920, H = 1080, DURATION = 365.88;
const C = {
  ocean: '#1E4D5C', land: '#8A855C', landDim: '#6E6B50', coast: '#2C3531', halo: '#2C6A78', ink: '#141416',
  gold: '#F4D03F', goldDark: '#3A2A08', yellow: '#FFD43B', cyan: '#25E3FF', white: '#FFFFFF',
  usRed: '#B22234', usBlue: '#3C3B6E',
};
const CAPTION = { size: 48, y: 905, font: 'Montserrat', shadow: 4 };


// ------------------------------------------------------------------ math / easing
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const easeIO = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const easeOut = t => 1 - Math.pow(1 - clamp(t), 3);
const easeIn = t => Math.pow(clamp(t), 3);
const back = (t, s = 1.9) => { t = clamp(t) - 1; return t * t * ((s + 1) * t + s) + 1; };
const pop = (dt, d = 0.32) => dt <= 0 ? 0 : back(dt / d);
const popOut = (left, d = 0.22) => left >= d ? 1 : easeOut(Math.max(0, left) / d);
const win = (t, t0, t1, fin = .32, fout = .22) => (t < t0 || t > t1) ? 0 : pop(t - t0, fin) * popOut(t1 - t, fout);
const wob = (t, f, a, ph = 0) => Math.sin(t * f * 2 * Math.PI + ph) * a;
const LOOPF = n => n * 2 * Math.PI / DURATION;          // frequencies that loop cleanly at t = 93
const mercY = lat => Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)) * 180 / Math.PI;
function rnd(seed) { let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }

// ------------------------------------------------------------------ camera
const V = { world: [22, 14, 7.2], suez0: [32.45, 30.4, 300], bos: [29.0, 41.6, 120], bsea: [33.0, 43.0, 42], pan: [-79.75, 9.15, 230], bab: [43.4, 12.9, 120], afr: [30, 5, 10.5], sue: [32.6, 29.8, 70], mal: [101.2, 3.0, 95], sgp: [103.85, 1.25, 600], hor: [56.4, 26.4, 130] };
const KEYS = [[0, 'suez0', 1], [8.6, 'suez0', 1.03], [10.6, 'world', 1], [32.2, 'world', 1.03], [54.9, 'world', 1], [56.8, 'bos', 1], [72.5, 'bos', 1.04], [74.2, 'bsea', 1], [91.2, 'bsea', 1.03], [93.2, 'pan', 1],
  [142.4, 'pan', 1.04], [144.4, 'bab', 1], [171.8, 'bab', 1.04], [173.6, 'afr', 1], [188.2, 'afr', 1.02], [190.2, 'sue', 1], [221.6, 'sue', 1.04], [223.6, 'mal', 1], [243.4, 'mal', 1.04], [245.2, 'sgp', 1], [252.4, 'sgp', 1.04], [253.8, 'mal', 1],
  [261.9, 'mal', 1.03], [263.8, 'hor', 1], [308.8, 'hor', 1.04], [310.6, 'world', 1], [364.86, 'world', 1.06]];
function camAt(t) {
  let i = 0;
  while (i < KEYS.length - 2 && KEYS[i + 1][0] <= t) i++;
  const a = KEYS[i], b = KEYS[i + 1];
  const u = clamp((t - a[0]) / (b[0] - a[0]));
  const va = V[a[1]], vb = V[b[1]];
  const z0 = va[2] * a[2], z1 = vb[2] * b[2];
  const big = Math.abs(Math.log(z1 / z0)) > 0.4;
  const ue = big ? easeIO(u) : u * 0.2 + easeIO(u) * 0.8;
  const z = Math.exp(lerp(Math.log(z0), Math.log(z1), ue));
  const x0 = va[0], y0 = -mercY(va[1]), x1 = vb[0], y1 = -mercY(vb[1]);
  const w = big ? (1 / z0 - 1 / z) / (1 / z0 - 1 / z1) : ue;
  return { cx: lerp(x0, x1, w), cy: lerp(y0, y1, w), z, rot: lerp(a[3] || 0, b[3] || 0, ue), tilt: lerp(a[4] || 1, b[4] || 1, ue), sx: W / 2, sy: H * 0.5 };
}
function camMatrix(c) {
  return new DOMMatrix().translate(c.sx, c.sy).rotate(c.rot).scale(c.z, c.z * c.tilt).translate(-c.cx, -c.cy);
}
function P(c, lon, lat) {
  const p = camMatrix(c).transformPoint(new DOMPoint(lon, -mercY(lat)));
  return [p.x, p.y];
}

// ------------------------------------------------------------------ assets
const IMG = {};
let NOISE, NOISE_FINE, PATHS = {};
function loadAssets() {
  const jobs = Object.entries(window.ASSETS).map(([k, src]) => new Promise(res => {
    const im = new Image(); im.onload = () => { IMG[k] = im; res(); }; im.onerror = () => { console.warn('asset', k); res(); }; im.src = src;
  }));
  for (const key of Object.keys(GEO).filter(k => !['cities', 'dense'].includes(k))) {
    PATHS[key] = GEO[key].map(r => {
      const p = new Path2D();
      for (let i = 0; i < r.length; i += 2) {
        const x = r[i], y = -mercY(r[i + 1]);
        i ? p.lineTo(x, y) : p.moveTo(x, y);
      }
      p.closePath();
      return p;
    });
  }
  NOISE = noiseTile(256, 10, 0.035);
  NOISE_FINE = noiseTile(256, 1.5, 0.025);
  const fonts = ['800 84px "Playfair Display"', '800 64px "Montserrat"'].map(f => document.fonts.load(f));
  return Promise.all([...jobs, ...fonts]).then(() => document.fonts.ready);
}
function noiseTile(n, blob, amp) {
  const cv = document.createElement('canvas'); cv.width = cv.height = n;
  const g = cv.getContext('2d'); const r = rnd(n * 7 + blob * 13);
  for (let i = 0; i < n * n / (blob * blob) * 0.8; i++) {
    const x = r() * n, y = r() * n, rad = blob * (0.5 + r());
    g.fillStyle = r() < 0.5 ? `rgba(255,255,255,${amp * r()})` : `rgba(0,0,0,${amp * r()})`;
    for (const [dx, dy] of [[0, 0], [n, 0], [-n, 0], [0, n], [0, -n]]) { g.beginPath(); g.arc(x + dx, y + dy, rad, 0, 7); g.fill(); }
  }
  return cv;
}

// ------------------------------------------------------------------ map
function drawMap(ctx, c) {
  ctx.fillStyle = C.ocean; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.fillStyle = ctx.createPattern(NOISE, 'repeat');
  ctx.translate(-(c.cx * 40 % 256), -(c.cy * 40 % 256)); ctx.fillRect(0, 0, W + 512, H + 512); ctx.restore();
  let set = PATHS.wide; if (c.z > 12) { const hw = W / 2 / c.z, hh = H / 2 / c.z, la = y => Math.atan(Math.sinh(y * Math.PI / 180)) * 180 / Math.PI;
    const lo0 = c.cx - hw, lo1 = c.cx + hw, la0 = la(-c.cy - hh), la1 = la(-c.cy + hh); let best = null;
    for (const [k, b] of Object.entries(REGIONS)) if (lo0 >= b[0] && lo1 <= b[2] && la0 >= b[1] && la1 <= b[3]) { const area = (b[2] - b[0]) * (b[3] - b[1]); if (!best || area < best[1]) best = [k, area]; }
    if (best) set = PATHS[best[0]]; }
  const M = camMatrix(c);
  const fillAll = () => { for (const p of set) ctx.fill(p, 'evenodd'); };
  // drop shadow
  ctx.save(); ctx.setTransform(new DOMMatrix().translate(7, 10).multiply(M));
  ctx.fillStyle = 'rgba(0,0,0,0.32)'; fillAll(); ctx.restore();
  // shallow halo
  ctx.save(); ctx.setTransform(M); ctx.strokeStyle = 'rgba(44,106,120,0.55)'; ctx.lineWidth = 14 / c.z; ctx.lineJoin = 'round';
  for (const p of set) ctx.stroke(p);
  ctx.fillStyle = C.land; fillAll();
  ctx.restore();
  // texture
  ctx.save(); ctx.setTransform(M);
  const clip = new Path2D(); for (const p of set) clip.addPath(p);
  ctx.clip(clip, 'evenodd'); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.globalAlpha = 0.9; ctx.fillRect(0, 0, W, H);
  ctx.restore();
  ctx.save(); ctx.setTransform(M); ctx.strokeStyle = C.coast; ctx.lineWidth = 2.6 / c.z; ctx.lineJoin = 'round'; for (const p of set) ctx.stroke(p); ctx.restore();
}

function geoLine(ctx, c, pts, k, color, width, dash, glow) {
  const sp = pts.map(p => P(c, p[0], p[1]));
  const path = partial(sp, k); if (!path) return;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (glow) for (const [m, a] of [[5, .12], [2.6, .25]]) { ctx.globalAlpha = a; ctx.strokeStyle = color; ctx.lineWidth = width * m; ctx.stroke(path); }
  ctx.globalAlpha = 1; if (dash) ctx.setLineDash(dash);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = width + 4; ctx.stroke(path);
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke(path); ctx.restore();
}
function partial(sp, k) {
  if (k <= 0 || sp.length < 2) return null;  // callers check for null
  const seg = []; let tot = 0;
  for (let i = 0; i < sp.length - 1; i++) { const d = Math.hypot(sp[i + 1][0] - sp[i][0], sp[i + 1][1] - sp[i][1]); seg.push(d); tot += d; }
  const target = tot * clamp(k); const p = new Path2D(); p.moveTo(...sp[0]); let acc = 0;
  for (let i = 0; i < seg.length; i++) {
    if (acc + seg[i] >= target) { const f = (target - acc) / (seg[i] || 1); p.lineTo(lerp(sp[i][0], sp[i + 1][0], f), lerp(sp[i][1], sp[i + 1][1], f)); return p; }
    p.lineTo(...sp[i + 1]); acc += seg[i];
  }
  return p;
}
function pointAlong(sp, k) {
  const seg = []; let tot = 0;
  for (let i = 0; i < sp.length - 1; i++) { const d = Math.hypot(sp[i + 1][0] - sp[i][0], sp[i + 1][1] - sp[i][1]); seg.push(d); tot += d; }
  let target = tot * clamp(k), acc = 0;
  for (let i = 0; i < seg.length; i++) {
    if (acc + seg[i] >= target) { const f = (target - acc) / (seg[i] || 1); return [lerp(sp[i][0], sp[i + 1][0], f), lerp(sp[i][1], sp[i + 1][1], f), sp[i + 1][0] - sp[i][0]]; }
    acc += seg[i];
  }
  const n = sp.length - 1; return [sp[n][0], sp[n][1], sp[n][0] - sp[n - 1][0]];
}

// ------------------------------------------------------------------ sprites & text
function sprite(ctx, name, x, y, w, o = {}) {
  const im = IMG[name]; if (!im) return;
  const k = o.k === undefined ? 1 : o.k; if (k <= 0.001) return;
  const h = w * im.height / im.width;
  ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot * Math.PI / 180);
  const sq = o.sq || 0; ctx.scale(k * (1 + sq) * (o.flip ? -1 : 1), k * (1 - sq));
  if (o.alpha !== undefined) ctx.globalAlpha = o.alpha;
  const ax = o.ax === undefined ? 0.5 : o.ax, ay = o.ay === undefined ? 0.5 : o.ay;
  ctx.drawImage(im, -w * ax, -h * ay, w, h); ctx.restore();
}
function setFont(ctx, fam, size) { ctx.font = `800 ${size}px "${fam}", "Inter", sans-serif`; }
function styledText(ctx, text, x, y, size, o = {}) {
  const k = o.k === undefined ? 1 : o.k; if (k <= 0.001) return;
  ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot * Math.PI / 180); ctx.scale(k, k);
  setFont(ctx, o.font || CAPTION.font, size);
  let s = size; const mw = o.maxW || 980;
  const lines = text.split('\n');
  const widest = Math.max(...lines.map(l => ctx.measureText(l).width));
  if (widest > mw) { s = size * mw / widest; setFont(ctx, o.font || CAPTION.font, s); }
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  lines.forEach((l, i) => {
    const ly = (i - (lines.length - 1) / 2) * s * 1.12;
    const sh = o.shadow === undefined ? Math.max(3, s * 0.06) : o.shadow;
    ctx.fillStyle = 'rgba(0,0,0,0.85)'; ctx.fillText(l, sh, ly + sh);
    if (o.stroke) { ctx.strokeStyle = o.stroke; ctx.lineWidth = s * 0.12; ctx.strokeText(l, 0, ly); }
    if (o.grad) { const g = ctx.createLinearGradient(0, ly - s / 2, 0, ly + s / 2); g.addColorStop(0, o.grad[0]); g.addColorStop(1, o.grad[1]); ctx.fillStyle = g; }
    else ctx.fillStyle = o.fill || C.white;
    ctx.fillText(l, 0, ly);
  });
  ctx.restore();
}
function mapLabel(ctx, c, lon, lat, text, size, k = 1) {
  const [x, y] = P(c, lon, lat); styledText(ctx, text, x, y, size, { k, shadow: 3, stroke: 'rgba(0,0,0,0.35)' });
}
function bubble(ctx, x, y, text, size, tail, k) {
  if (k <= 0.001) return;
  ctx.save(); setFont(ctx, CAPTION.font, size);
  const tw = ctx.measureText(text).width, w = tw + size * 1.2, h = size * 1.8;
  ctx.translate(x, y); ctx.scale(k, k);
  const rr = (px, py, pw, ph, r) => { ctx.beginPath(); ctx.roundRect(px, py, pw, ph, r); };
  ctx.fillStyle = 'rgba(0,0,0,.3)'; rr(-w / 2 + 6, -h / 2 + 8, w, h, h * .45); ctx.fill();
  ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h * .45); ctx.moveTo(-w * .08, h * .35); ctx.lineTo(tail[0], tail[1]); ctx.lineTo(w * .1, h * .35);
  ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.stroke();
  ctx.fillStyle = '#fff'; rr(-w / 2 + 3, -h / 2 + 3, w - 6, h - 6, h * .42); ctx.fill();
  ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 2);
  ctx.restore();
}
function puff(ctx, x, y, s, k, seed = 1) {
  if (k <= 0 || k >= 1) return; const r = rnd(seed);
  for (let i = 0; i < 7; i++) {
    const a = r() * 6.28, d = s * (.15 + .55 * easeOut(k)) * (.4 + .6 * r()), rad = s * (.18 + .22 * easeOut(k)) * (.7 + .5 * r());
    ctx.globalAlpha = 1 - easeIn(k); ctx.fillStyle = '#ECEAE4'; ctx.strokeStyle = '#5A5850'; ctx.lineWidth = s * .03;
    ctx.beginPath(); ctx.arc(x + d * Math.cos(a), y + d * Math.sin(a) - s * .3 * k, rad, 0, 7); ctx.fill(); ctx.stroke();
  }
  ctx.globalAlpha = 1;
}
function flash(ctx, k, color = '#fff') { if (k <= 0 || k >= 1) return; ctx.save(); ctx.globalAlpha = 0.55 * (1 - k); ctx.fillStyle = color; ctx.fillRect(0, 0, W, H); ctx.restore(); }

// ------------------------------------------------------------------ scenes (storyboard time = voiceover time, 0–65.7 s)
const fmt = n => Math.round(n).toLocaleString('en-US');
function chip(ctx, text, x, y, k, o = {}) {
  if (k <= 0.001) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); setFont(ctx, 'Montserrat', o.size || 38);
  const w = ctx.measureText(text).width + 54, h = (o.size || 38) * 1.75;
  ctx.fillStyle = o.bg || 'rgba(10,24,32,0.92)'; ctx.strokeStyle = o.stroke || C.gold; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = o.fill || '#FFFFFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 2); ctx.restore();
}
function goldLabel(ctx, text, x, y, size, k) { styledText(ctx, text, x, y, size, { k, fill: C.gold, stroke: C.goldDark, shadow: 5 }); }
function title(ctx, text, y, k, size = 130) { styledText(ctx, text, W / 2, y, size, { k, font: 'Playfair Display', grad: ['#F9E27D', '#F4D03F'], stroke: C.goldDark }); }
function kinetic(ctx, text, y, k, size = 100, rot = -3, fill = C.yellow) { styledText(ctx, text, W / 2, y, size, { k, fill, stroke: C.goldDark, rot }); }
function person(ctx, name, x, y, w, o = {}) { sprite(ctx, name, x, y, w, { ay: 0.96, ...o }); }
function stamp(ctx, text, x, y, t, t0, o = {}) {
  const e = t - t0; if (e < 0 || (o.until && t > o.until)) return;
  const sl = e < 0.16 ? lerp(2.3, 1, easeIn(e / 0.16)) : 1 + 0.05 * Math.max(0, 1 - (e - 0.16) * 6), a = o.until ? clamp((o.until - t) / 0.2) : 1;
  const col = o.color || '#D7263D', size = o.size || 60;
  ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot ?? -9) * Math.PI / 180); ctx.scale(sl, sl); ctx.globalAlpha = a; setFont(ctx, 'Montserrat', size);
  const w = ctx.measureText(text).width + 56, h = size * 1.45;
  ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 12); ctx.fill(); ctx.stroke();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 3); ctx.restore();
}
function redX(ctx, x, y, s, k) {
  if (k <= 0) return; ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#FF3B3B'; ctx.lineWidth = s * 0.14; ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 8;
  const a = clamp(k * 2), b = clamp(k * 2 - 1);
  ctx.beginPath(); ctx.moveTo(x - s / 2, y - s / 2); ctx.lineTo(x - s / 2 + s * a, y - s / 2 + s * a); ctx.stroke();
  if (b > 0) { ctx.beginPath(); ctx.moveTo(x + s / 2, y - s / 2); ctx.lineTo(x + s / 2 - s * b, y - s / 2 + s * b); ctx.stroke(); } ctx.restore();
}
function spriteHand(name, x, feet, w, hx, hy) { const im = IMG[name]; const h = w * (im ? im.height / im.width : 520 / 300); return [x - w / 2 + hx * w / 300, feet - 0.96 * h + hy * w / 300]; }

// ------------------------------------------------------------------ helpers
function fillKey(ctx, c, key, style, a, glow, off) {
  if (a <= 0 || !PATHS[key]) return; let M = camMatrix(c); if (off) M = M.translate(off[0], off[1]); const pp = new Path2D(); for (const p of PATHS[key]) pp.addPath(p, M);
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = style; ctx.fill(pp); if (glow) { ctx.globalAlpha = Math.min(1, a * 1.6); ctx.strokeStyle = glow; ctx.lineWidth = 4; ctx.shadowColor = glow; ctx.shadowBlur = 14; ctx.stroke(pp); } ctx.restore(); }
function strokeKey(ctx, c, key, col, lw, a = 1, off) { if (!PATHS[key] || a <= 0) return; let M = camMatrix(c); if (off) M = M.translate(off[0], off[1]); const pp = new Path2D(); for (const p of PATHS[key]) pp.addPath(p, M); ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.shadowColor = col; ctx.shadowBlur = lw > 4 ? 14 : 0; ctx.stroke(pp); ctx.restore(); }
function equator(ctx, c, k = 1, t = 0) { if (k <= 0) return; const [, y] = P(c, 0, 0); ctx.save(); ctx.globalAlpha = k; ctx.strokeStyle = C.gold; ctx.lineWidth = 7; ctx.shadowColor = C.gold; ctx.shadowBlur = 18 + 6 * Math.sin(t * 3); ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W * k, y); ctx.stroke(); ctx.restore(); return y; }
function ring(ctx, x, y, r, t, col = C.gold) { ctx.save(); for (let i = 0; i < 2; i++) { const u = ((t * 0.9 + i * 0.5) % 1); ctx.globalAlpha = (1 - u) * 0.8; ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y, r * (0.5 + u), 0, 7); ctx.stroke(); } ctx.restore(); }
function dim(ctx, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function sarrow(ctx, x0, y0, x1f, y1f, k, col = C.gold, w = 11) {
  if (k <= 0) return; const e = easeOut(k), x1 = lerp(x0, x1f, e), y1 = lerp(y0, y1f, e);
  const ang = Math.atan2(y1 - y0, x1 - x0); ctx.save(); ctx.strokeStyle = 'rgba(0,0,0,.4)'; ctx.lineWidth = w + 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0 + 3, y0 + 4); ctx.lineTo(x1 + 3, y1 + 4); ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
  const hs = w * 2.4; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1 + hs * Math.cos(ang), y1 + hs * Math.sin(ang)); ctx.lineTo(x1 + hs * Math.cos(ang + 2.3), y1 + hs * Math.sin(ang + 2.3)); ctx.lineTo(x1 + hs * Math.cos(ang - 2.3), y1 + hs * Math.sin(ang - 2.3)); ctx.fill(); ctx.restore(); }
function badge(ctx, text, x, y, k, col) { chip(ctx, text, x, y, k, { size: 40, bg: col, fill: '#fff', stroke: C.ink }); }
// ------------------------------------------------------------------ Nvidia helpers
const RED = '#FF3B3B';
const CAL = [237.9, 37.4], SGP = [103.82, 1.35], KL = [101.7, 3.1], BKK = [100.5, 13.75], JKT = [106.8, -6.2], SHZ = [114.06, 22.55], BJ = [116.4, 39.9];
function chipIcon(ctx, x, y, s, k = 1, glow = true) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
  if (glow) { ctx.shadowColor = C.gold; ctx.shadowBlur = 24; }
  ctx.fillStyle = '#2B2B33'; ctx.strokeStyle = C.gold; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-30, -30, 60, 60, 8); ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0;
  ctx.lineWidth = 4; for (let i = -1; i <= 1; i++) for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(i * 16, sd * 30); ctx.lineTo(i * 16, sd * 42); ctx.moveTo(sd * 30, i * 16); ctx.lineTo(sd * 42, i * 16); ctx.stroke(); }
  ctx.fillStyle = C.gold; ctx.fillRect(-14, -14, 28, 28); ctx.restore(); }
function rack(ctx, x, y, s, k, t) {   // server rack with blinking lights; (x,y) bottom centre
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#1C2530'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-40, -120, 80, 120, 8); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 4; i++) { ctx.fillStyle = '#33414F'; ctx.fillRect(-32, -112 + i * 28, 64, 22); for (let j = 0; j < 3; j++) { ctx.fillStyle = (Math.sin(t * 7 + i * 1.7 + j * 2.3) > 0) ? '#7CFC9A' : C.gold; ctx.fillRect(14 + j * 0 - 26 + j * 10, -104 + i * 28, 6, 6); } }
  ctx.restore(); }
function arcPts(a, b, lift) { const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push([lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * lift]); } return pts; }
function dotted(ctx, c, pts, k, col = C.gold, w = 6, dash = [4, 14], off = 0) {
  if (k <= 0) return; const sp = pts.map(p => P(c, p[0], p[1])); const path = partial(sp, k); if (!path) return;
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash); ctx.lineDashOffset = -off; ctx.shadowColor = col; ctx.shadowBlur = 12; ctx.stroke(path); ctx.restore(); }
function chinaWall(ctx, c, k, t, glow = 1) {   // red dashed glowing wall around China
  if (k <= 0) return; fillKey(ctx, c, 'chn', 'rgba(215,38,61,0.28)', k);
  let M = camMatrix(c); const pp = new Path2D(); for (const p of PATHS.chn) pp.addPath(p, M);
  ctx.save(); ctx.globalAlpha = k; ctx.strokeStyle = RED; ctx.lineWidth = 9; ctx.setLineDash([26, 14]); ctx.lineDashOffset = -t * 40; ctx.shadowColor = RED; ctx.shadowBlur = 18 + 10 * glow * Math.sin(t * 5); ctx.stroke(pp); ctx.restore(); }
function building(ctx, x, y, s, k, locked) {   // the Megaspeed office (generic, no logo)
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#3E4C5E'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-70, -220, 140, 220, 6); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#9ED0E6'; for (let r = 0; r < 6; r++) for (let q = 0; q < 3; q++) ctx.fillRect(-52 + q * 38, -200 + r * 32, 28, 20);
  if (locked) { ctx.fillStyle = C.gold; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-30, -40, 60, 46, 6); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -40, 18, Math.PI, 0); ctx.stroke(); }
  ctx.restore(); }
function cloudBig(ctx, x, y, s, k, t) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = C.ink; ctx.lineWidth = 7; ctx.shadowColor = '#9FE8FF'; ctx.shadowBlur = 30;
  const cl = new Path2D(); cl.arc(-70, 10, 55, 0, 7); cl.arc(0, -25, 75, 0, 7); cl.arc(75, 8, 58, 0, 7); cl.rect(-70, 10, 145, 58); ctx.fill(cl); ctx.shadowBlur = 0;
  ctx.beginPath(); ctx.arc(-70, 10, 55, Math.PI * 0.5, Math.PI * 1.6); ctx.arc(0, -25, 75, Math.PI * 1.15, Math.PI * 1.9); ctx.arc(75, 8, 58, Math.PI * 1.4, Math.PI * 0.5); ctx.closePath(); ctx.stroke();
  for (let i = 0; i < 3; i++) chipIcon(ctx, -55 + i * 55, 20, 0.45, 1, false); ctx.restore(); }
function seal(ctx, x, y, k) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.15); ctx.scale(k, k); ctx.strokeStyle = C.gold; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, 0, 92, 0, 7); ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 78, 0, 7); ctx.stroke();
  setFont(ctx, 'Montserrat', 34); ctx.fillStyle = C.gold; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('MAPHELD', 0, 2); ctx.restore(); }

// ------------------------------------------------------------------ visual-polish kit (counters, silhouettes, cutaway worlds)
function odometer(ctx, t, t0, dur, from, to, fmt, x, y, size, o = {}) {   // eased count-up with a little slot-roll jitter
  const k = o.k === undefined ? 1 : o.k; if (k <= 0 || t < t0) return; const u = clamp((t - t0) / dur), e = easeOut(u);
  const v = from + (to - from) * e, jit = u < 1 ? Math.sin(t * 60) * 5 * (1 - u) : 0;
  styledText(ctx, fmt(v, u), x, y + jit, size * (u < 1 ? 1 : 1 + 0.08 * Math.max(0, 1 - (t - t0 - dur) * 5)), { k: k * pop(t - t0, 0.25), fill: o.fill || C.yellow, stroke: o.stroke || C.goldDark, rot: o.rot ?? -3 }); }
let SIL_CV = null;
function silhouette(ctx, drawFn, reveal) {   // draw anything as a black shape with a white rim, cross-fading to the real thing (reveal 0..1)
  if (!SIL_CV) { SIL_CV = document.createElement('canvas'); SIL_CV.width = W; SIL_CV.height = H; }
  const g = SIL_CV.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W, H); drawFn(g);
  if (reveal < 1) { const tmp = document.createElement('canvas'); tmp.width = W; tmp.height = H; const tg = tmp.getContext('2d');
    tg.drawImage(SIL_CV, 0, 0); tg.globalCompositeOperation = 'source-in'; tg.fillStyle = '#FFFFFF'; tg.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalAlpha = 1 - reveal; for (const [dx, dy] of [[-6, 0], [6, 0], [0, -6], [0, 6], [-4, -4], [4, 4], [-4, 4], [4, -4]]) ctx.drawImage(tmp, dx, dy);
    tg.globalCompositeOperation = 'source-over'; tg.clearRect(0, 0, W, H); tg.drawImage(SIL_CV, 0, 0); tg.globalCompositeOperation = 'source-in'; tg.fillStyle = '#0A0A0C'; tg.fillRect(0, 0, W, H); ctx.drawImage(tmp, 0, 0); ctx.restore(); }
  if (reveal > 0) { ctx.save(); ctx.globalAlpha = reveal; ctx.drawImage(SIL_CV, 0, 0); ctx.restore(); } }
function cutWorld(ctx, k, kind, t = 0) {   // full-screen backdrop for cutaways: 'ice' | 'blueprint' | 'parchment'
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k);
  if (kind === 'ice') { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#DFF4FB'); g.addColorStop(0.62, '#9ED5EA'); g.addColorStop(1, '#2C6A78'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,255,255,0.85)'; const r = rnd(17); for (let i = 0; i < 60; i++) { const x = (r() * W + Math.sin(t + i) * 30) % W, y = (r() * H + t * (40 + r() * 50)) % H; ctx.beginPath(); ctx.arc(x, y, 3 + r() * 5, 0, 7); ctx.fill(); } }
  else if (kind === 'blueprint') { ctx.fillStyle = '#0F5CA8'; ctx.fillRect(0, 0, W, H); ctx.strokeStyle = '#2D7BC6'; ctx.lineWidth = 2; for (let x = 0; x <= W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y <= H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 3; for (let x = 0; x <= W; x += 300) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y <= H; y += 300) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); } }
  else { ctx.fillStyle = '#B9A389'; ctx.fillRect(0, 0, W, H); }
  ctx.restore(); }
const countUp = (t, t0, dur, to) => to * easeOut(clamp((t - t0) / dur));
const fmtInt = v => Math.round(v).toLocaleString('en-US');
function donut(ctx, x, y, r, frac, k, label, sub) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.lineWidth = r * 0.42;
  ctx.strokeStyle = 'rgba(10,24,32,0.85)'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke();
  ctx.strokeStyle = C.gold; ctx.shadowColor = C.gold; ctx.shadowBlur = 16; ctx.beginPath(); ctx.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + 6.283 * frac * clamp(k)); ctx.stroke(); ctx.shadowBlur = 0;
  ctx.restore(); styledText(ctx, label, x, y, r * 0.62, { k, fill: C.yellow, stroke: C.goldDark }); if (sub) chip(ctx, sub, x, y + r * 1.55, k, { size: 30 }); }
// ------------------------------------------------------------------ chokepoint helpers
const fmtN = n => Math.round(n).toLocaleString('en-US');
const pts = k => { const r = GEO[k][0], o = []; for (let i = 0; i < r.length; i += 2) o.push([r[i], r[i + 1]]); return o; };
// (chokepoint canal lines not used here)
const CP = [   // number, name, lon, lat
  [6, 'BOSPORUS', 29.05, 41.1], [5, 'PANAMA CANAL', -79.7, 9.1], [4, 'BAB EL-MANDEB', 43.3, 12.6], [3, 'SUEZ CANAL', 32.45, 30.4], [2, 'MALACCA', 101.0, 3.0], [1, 'HORMUZ', 56.3, 26.6]];
const SHIPC = ['#E63946', '#F4A300', '#2A9D8F', '#3A86FF', '#F4D03F'];
function topShip(ctx, x, y, len, rot, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const w = len * 0.15;
  ctx.fillStyle = o.hull || '#1F3B73'; ctx.strokeStyle = C.ink; ctx.lineWidth = Math.max(2, len * 0.012);
  ctx.beginPath(); ctx.moveTo(-len / 2, -w / 2); ctx.lineTo(len * 0.38, -w / 2); ctx.quadraticCurveTo(len / 2, 0, len * 0.38, w / 2); ctx.lineTo(-len / 2, w / 2); ctx.closePath(); ctx.fill(); ctx.stroke();
  const n = Math.max(3, Math.round(len / 40)); for (let i = 0; i < n; i++) { ctx.fillStyle = SHIPC[(i + (o.seed || 0)) % 5]; ctx.fillRect(-len * 0.4 + i * (len * 0.68 / n), -w * 0.36, len * 0.68 / n - 2, w * 0.72); }
  ctx.fillStyle = '#F4F1EA'; ctx.fillRect(-len * 0.48, -w * 0.4, len * 0.08, w * 0.8); ctx.restore(); }
function tanker(ctx, x, y, len, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const w = len * 0.16; ctx.fillStyle = '#7A1F1F'; ctx.strokeStyle = C.ink; ctx.lineWidth = Math.max(2, len * 0.012);
  ctx.beginPath(); ctx.moveTo(-len / 2, -w / 2); ctx.lineTo(len * 0.38, -w / 2); ctx.quadraticCurveTo(len / 2, 0, len * 0.38, w / 2); ctx.lineTo(-len / 2, w / 2); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#C9A227'; ctx.lineWidth = Math.max(2, w * 0.18); ctx.beginPath(); ctx.moveTo(-len * 0.35, 0); ctx.lineTo(len * 0.3, 0); ctx.stroke(); ctx.fillStyle = '#F4F1EA'; ctx.fillRect(-len * 0.48, -w * 0.4, len * 0.1, w * 0.8); ctx.restore(); }
function cpRing(ctx, c, i, k, t, col = C.gold, label = true) {
  if (k <= 0) return; const [n, name, lo, la] = CP[i]; const [x, y] = P(c, lo, la); ctx.save(); ctx.globalAlpha = k; ring(ctx, x, y, 34, t + i * 0.2, col);
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.fill(); ctx.restore();
  if (label) { const off = { 0: [0, -50], 1: [0, 50], 2: [60, 40], 3: [-70, -40], 4: [0, 50], 5: [60, -40] }[i]; chip(ctx, `#${n} ${name}`, x + off[0], y + off[1], k, { size: 22 }); } }
function lineGlow(ctx, c, P_, col, w, k = 1, dash) { const sp = P_.map(p => P(c, p[0], p[1])); const path = partial(sp, k); if (!path) return; ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash);
  ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16; ctx.lineWidth = w; ctx.stroke(path); ctx.restore(); }
function numCard(ctx, t, t0, t1, n, name) {   // big gold "#N" stamp at each countdown step
  const k = win(t, t0, t1, 0.3, 0.3); if (k <= 0) return; ctx.save(); ctx.globalAlpha = 0.55 * clamp(k); ctx.fillStyle = '#071318'; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); ctx.translate(W / 2, 470); ctx.scale(k, k); ctx.fillStyle = 'rgba(11,13,18,0.9)'; ctx.strokeStyle = C.gold; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 170, 0, 7); ctx.fill(); ctx.stroke();
  setFont(ctx, 'Montserrat', 180); ctx.fillStyle = C.gold; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(`#${n}`, 0, 12); ctx.restore();
  styledText(ctx, name, W / 2, 740, 74, { k, fill: '#FFFFFF', stroke: C.ink, rot: -2 }); }
function countdownRow(ctx, t, lit, k = 1) {   // six badges along the top; the active one glows
  if (k <= 0) return; for (let i = 0; i < 6; i++) { const n = 6 - i, x = W / 2 - 375 + i * 150, on = n === lit, done = lit && n > lit;
    ctx.save(); ctx.globalAlpha = k * (done ? 0.45 : 1); ctx.translate(x, 70); ctx.scale(on ? 1.15 : 1, on ? 1.15 : 1); ctx.fillStyle = on ? C.gold : 'rgba(11,13,18,0.85)'; ctx.strokeStyle = C.gold; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 34, 0, 7); ctx.fill(); ctx.stroke();
    setFont(ctx, 'Montserrat', 30); ctx.fillStyle = on ? C.ink : C.gold; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(`#${n}`, 0, 2); ctx.restore(); } }
function canalTop(ctx, t, A, ang, o = {}) {   // top-down canal cutaway with the Ever Given (16:9)
  if (A <= 0) return; ctx.save(); ctx.globalAlpha = A; ctx.fillStyle = '#E3C98B'; ctx.fillRect(0, 0, W, H); const r = rnd(5); ctx.fillStyle = 'rgba(180,140,80,0.35)'; for (let i = 0; i < 70; i++) { ctx.beginPath(); ctx.ellipse(r() * W, r() * H, 30 + r() * 60, 8 + r() * 10, 0, 0, 7); ctx.fill(); }
  const cw = 420, x0 = W / 2 - cw / 2; const g = ctx.createLinearGradient(x0, 0, x0 + cw, 0); g.addColorStop(0, '#1E6FA8'); g.addColorStop(0.5, '#3FA9E0'); g.addColorStop(1, '#1E6FA8'); ctx.fillStyle = g; ctx.fillRect(x0, 0, cw, H);
  ctx.strokeStyle = '#B8935A'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(x0, 0); ctx.lineTo(x0, H); ctx.moveTo(x0 + cw, 0); ctx.lineTo(x0 + cw, H); ctx.stroke();
  topShip(ctx, W / 2, o.y || 540, 600, ang, {}); ctx.restore(); }
function digger(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillStyle = '#2B2B33'; ctx.beginPath(); ctx.roundRect(-60, -10, 120, 30, 14); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#F4C430'; ctx.fillRect(-46, -60, 70, 50); ctx.strokeRect(-46, -60, 70, 50); const a = -0.6 + Math.sin(t * 5) * 0.35; ctx.save(); ctx.translate(24, -40); ctx.rotate(a); ctx.fillRect(0, -8, 80, 16); ctx.strokeRect(0, -8, 80, 16); ctx.translate(80, 0); ctx.rotate(1.2 + Math.sin(t * 5) * 0.4); ctx.fillRect(0, -6, 60, 12); ctx.strokeRect(0, -6, 60, 12); ctx.restore(); ctx.restore(); }
function tollbooths16(ctx, t, A, blocked) {   // 10 lanes flowing right into 6 booths
  if (A <= 0) return; ctx.save(); ctx.globalAlpha = A; ctx.fillStyle = '#2B2D33'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#1C1F26'; ctx.beginPath(); ctx.moveTo(1000, 0); ctx.lineTo(1400, 300); ctx.lineTo(W, 300); ctx.lineTo(W, 0); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(1000, H); ctx.lineTo(1400, 780); ctx.lineTo(W, 780); ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#F4D03F'; ctx.lineWidth = 3; ctx.setLineDash([28, 24]); for (let i = 1; i < 10; i++) { const y = 110 + i * 80; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(980, y); ctx.stroke(); } ctx.setLineDash([]);
  for (let b = 0; b < 6; b++) { const by = 330 + b * 80; ctx.fillStyle = '#F4F1EA'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillRect(1430, by - 22, 50, 44); ctx.strokeRect(1430, by - 22, 50, 44); const closed = blocked && b === 2;
    ctx.strokeStyle = closed ? '#FF3B3B' : '#7CFC9A'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(1480, by); ctx.lineTo(closed ? 1580 : 1520, closed ? by : by - 40); ctx.stroke(); }
  for (let lane = 0; lane < 10; lane++) for (let i = 0; i < 6; i++) { const y = 150 + lane * 80, base = 900 - i * 170, x = base + (blocked ? 0 : ((t * 140 + lane * 33) % 170)); ctx.save(); ctx.translate(x, y); ctx.scale(1, 1.7); topShip(ctx, 0, 0, 130, 0, { seed: lane + i, hull: '#3A5BA0' }); ctx.restore(); }
  ctx.restore(); }
function icon(ctx, kind, x, y, s, k) {   // everyday items + small symbols
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = 'rgba(11,13,18,0.85)'; ctx.strokeStyle = C.gold; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, 70, 0, 7); ctx.fill(); ctx.stroke();
  setFont(ctx, 'Montserrat', 70); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText({ phone: '📱', coffee: '☕', shoe: '👟', fuel: '⛽', wheat: '🌾', corn: '🌽', oil: '🛢️', money: '💰', doc: '📄', truck: '🚚', train: '🚆', box: '📦', sun: '☀️', cloud: '🌧️', tank: '🛢️' }[kind] || '?', 0, 6); ctx.restore(); }
function lockSection(ctx, t, A, level, rise) {   // Panama locks cross-section: steps up to Gatun Lake (level 0..1 = lake height)
  if (A <= 0) return; ctx.save(); ctx.globalAlpha = A; cutWorld(ctx, 1, 'blueprint', t);
  const steps = [[160, 760], [520, 640], [880, 520], [1240, 520]]; ctx.fillStyle = '#5E513F'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(100, 900); ctx.lineTo(100, 780); steps.forEach(([x, y], i) => { ctx.lineTo(x, y + 40); ctx.lineTo(x + 360, y + 40); }); ctx.lineTo(1820, 560); ctx.lineTo(1820, 900); ctx.closePath(); ctx.fill(); ctx.stroke();
  const lakeTop = lerp(560, 400, level); ctx.fillStyle = '#3FA9E0'; ctx.fillRect(1240, lakeTop, 580, 560 - lakeTop + 4); ctx.fillStyle = '#3FA9E0'; steps.slice(0, 3).forEach(([x, y]) => ctx.fillRect(x, y - 30, 360, 70));
  setFont(ctx, 'Montserrat', 34); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.fillText('GATUN LAKE', 1530, lakeTop - 20); ctx.fillText('SEA', 200, 860);
  const step = Math.min(2, Math.floor(rise * 3)), sy = steps[step][1] - 30; ctx.save(); ctx.translate(steps[step][0] + 180, sy); ctx.fillStyle = '#1F3B73'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-140, -10); ctx.lineTo(140, -10); ctx.lineTo(110, 20); ctx.lineTo(-110, 20); ctx.closePath(); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 5; i++) { ctx.fillStyle = SHIPC[i]; ctx.fillRect(-100 + i * 40, -40, 36, 30); } ctx.restore();
  ctx.restore(); }
function carriers(ctx, t, A) {   // eight aircraft carriers end to end across the Phillips Channel
  if (A <= 0) return; ctx.save(); ctx.globalAlpha = A; for (let i = 0; i < 8; i++) { const k = pop(t - 249.8 - i * 0.12); if (k <= 0) continue; ctx.save(); ctx.translate(250 + i * 200, 560); ctx.scale(k, k); ctx.fillStyle = '#7A8590'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-96, -26); ctx.lineTo(96, -26); ctx.lineTo(80, 26); ctx.lineTo(-90, 26); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#4A535C'; ctx.fillRect(30, -40, 22, 14); ctx.strokeStyle = '#FFF'; ctx.lineWidth = 2; ctx.setLineDash([8, 6]); ctx.beginPath(); ctx.moveTo(-80, 0); ctx.lineTo(70, 0); ctx.stroke(); ctx.restore(); }
  ctx.restore(); }

const REGIONS = { mid: [-180, -85, 180, 85] };

// ================================================================== 4 WALLS — helpers
function cam(lon, lat, z, sx = W / 2, sy = H / 2) { return { cx: lon, cy: -mercY(lat), z, rot: 0, tilt: 1, sx, sy }; }
function camLerp(a, b, u) { const z = Math.exp(lerp(Math.log(a.z), Math.log(b.z), u)); return { cx: lerp(a.cx, b.cx, u), cy: lerp(a.cy, b.cy, u), z, rot: 0, tilt: 1, sx: lerp(a.sx, b.sx, u), sy: lerp(a.sy, b.sy, u) }; }
function mixCol(a, b, u) { const pa = [1, 3, 5].map(i => parseInt(a.substr(i, 2), 16)), pb = [1, 3, 5].map(i => parseInt(b.substr(i, 2), 16)); return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * clamp(u)).toString(16).padStart(2, '0')).join(''); }
function fillKeyC(ctx, c, key, col, a = 1, stroke) { if (a <= 0 || !PATHS[key]) return; const M = camMatrix(c); ctx.save(); ctx.globalAlpha = clamp(a); ctx.setTransform(M); ctx.fillStyle = col; { const all = new Path2D(); for (const p of PATHS[key]) all.addPath(p); ctx.fill(all, 'evenodd'); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 3 / c.z; for (const p of PATHS[key]) ctx.stroke(p); } ctx.restore(); }
function glowKey(ctx, c, key, col, a, w = 5) { if (a <= 0 || !PATHS[key]) return; const M = camMatrix(c); ctx.save(); ctx.globalAlpha = clamp(a); ctx.setTransform(M); ctx.strokeStyle = col; ctx.lineWidth = w / c.z; ctx.shadowColor = col; ctx.shadowBlur = 16; for (const p of PATHS[key]) ctx.stroke(p); ctx.restore(); }
function night(ctx, k) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = 0.78 * clamp(k); ctx.fillStyle = '#04101A'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function mapLights(ctx, c, k, filter) {   // night lights on the Mercator map
  if (k <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const s = Math.min(1.6, Math.max(0.6, c.z / 8));
  for (const [lo, la] of GEO.dense) { if (filter && !filter(lo, la)) continue; const [x, y] = P(c, lo, la); if (x < -20 || x > W + 20 || y < -20 || y > H + 20) continue; ctx.globalAlpha = 0.5 * k; ctx.fillStyle = '#FFC94D'; ctx.beginPath(); ctx.arc(x, y, 1.8 * s, 0, 7); ctx.fill(); }
  for (const [lo, la, pop] of GEO.cities) { if (filter && !filter(lo, la)) continue; const [x, y] = P(c, lo, la); if (x < -60 || x > W + 60 || y < -60 || y > H + 60) continue; const r = (2.5 + Math.sqrt(pop) * 1.9) * s, g = ctx.createRadialGradient(x, y, 0, x, y, r * 3);
    g.addColorStop(0, 'rgba(255,236,170,0.95)'); g.addColorStop(0.3, 'rgba(255,190,70,0.5)'); g.addColorStop(1, 'rgba(255,170,40,0)'); ctx.globalAlpha = k; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 3, 0, 7); ctx.fill(); }
  ctx.restore(); }
// orthographic night globe
const GX = 960, GY = 540, GR = 420;
function orth(lon, lat, l0, p0) { const d = Math.PI / 180, la = lat * d, dl = (lon - l0) * d, pp = p0 * d; const cc = Math.sin(pp) * Math.sin(la) + Math.cos(pp) * Math.cos(la) * Math.cos(dl);
  let x = Math.cos(la) * Math.sin(dl), y = Math.cos(pp) * Math.sin(la) - Math.sin(pp) * Math.cos(la) * Math.cos(dl); if (cc < 0) { const n = Math.hypot(x, y) || 1; x /= n; y /= n; } return [GX + x * GR, GY - y * GR, cc]; }
function starfield(ctx, t) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#040C12'); g.addColorStop(1, '#0B2430'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const r = rnd(5); for (let i = 0; i < 160; i++) { const x = r() * W, y = r() * H, s = 1 + r() * 2, ph = r() * 6.28; ctx.globalAlpha = 0.3 + 0.6 * Math.abs(Math.sin(t * (0.6 + r()) + ph)); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
function globe(ctx, t, o) { const k = o.k; if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k);
  const ga = ctx.createRadialGradient(GX, GY, GR * 0.95, GX, GY, GR * 1.18); ga.addColorStop(0, 'rgba(90,170,220,0.45)'); ga.addColorStop(1, 'rgba(90,170,220,0)'); ctx.fillStyle = ga; ctx.beginPath(); ctx.arc(GX, GY, GR * 1.18, 0, 7); ctx.fill();
  const go = ctx.createRadialGradient(GX - GR * 0.3, GY - GR * 0.3, GR * 0.1, GX, GY, GR); go.addColorStop(0, '#163A4C'); go.addColorStop(1, '#081822'); ctx.fillStyle = go; ctx.beginPath(); ctx.arc(GX, GY, GR, 0, 7); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(GX, GY, GR, 0, 7); ctx.clip();
  const p = new Path2D(); for (const r of GEO.wide) { let any = false; const pts = []; for (let i = 0; i < r.length; i += 2) { const q = orth(r[i], r[i + 1], o.l0, o.p0); pts.push(q); if (q[2] > 0) any = true; } if (!any) continue; pts.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); p.closePath(); }
  ctx.fillStyle = o.land || '#22343A'; ctx.fill(p, 'evenodd'); ctx.strokeStyle = 'rgba(120,170,180,0.35)'; ctx.lineWidth = 1.5; ctx.stroke(p);
  const L = o.lights || 0; if (L > 0) { ctx.globalCompositeOperation = 'lighter';
    for (const [lo, la] of GEO.dense) { const q = orth(lo, la, o.l0, o.p0); if (q[2] <= 0.05) continue; ctx.globalAlpha = 0.55 * L * q[2]; ctx.fillStyle = '#FFC94D'; ctx.beginPath(); ctx.arc(q[0], q[1], 2.2, 0, 7); ctx.fill(); }
    for (const [lo, la, pop] of GEO.cities) { const q = orth(lo, la, o.l0, o.p0); if (q[2] <= 0.05) continue; const r = 3 + Math.sqrt(pop) * 2.3, g = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], r * 3);
      g.addColorStop(0, 'rgba(255,236,170,0.95)'); g.addColorStop(0.3, 'rgba(255,190,70,0.55)'); g.addColorStop(1, 'rgba(255,170,40,0)'); ctx.globalAlpha = L * q[2]; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(q[0], q[1], r * 3, 0, 7); ctx.fill(); }
    ctx.globalCompositeOperation = 'source-over'; }
  ctx.restore(); ctx.globalAlpha = clamp(k) * 0.5; ctx.strokeStyle = 'rgba(160,210,230,0.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(GX, GY, GR, 0, 7); ctx.stroke(); ctx.restore(); }
// the four walls
const WALLS = [['ICE', '❄️', '#BFE6F5'], ['SAND', '☀️', '#F4A300'], ['SKY', '⛰️', '#B8B8C8'], ['JUNGLE', '🌿', '#5BBF5B']];
function emojiDisc(ctx, e, x, y, r, k, ring = C.gold) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = 'rgba(11,13,18,0.88)'; ctx.strokeStyle = ring; ctx.lineWidth = Math.max(3, r * 0.09); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.stroke();
  setFont(ctx, 'Montserrat', r * 1.05); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(e, 0, r * 0.06); ctx.restore(); }
function wallRow(ctx, t, lit, k = 1) {   // 4 badges along the top; the active one glows, done ones dim
  if (k <= 0) return; WALLS.forEach(([name, e, col], i) => { const x = W / 2 - 330 + i * 220, on = i + 1 === lit, done = lit > 0 && i + 1 < lit;
    ctx.save(); ctx.globalAlpha = k * (done ? 0.5 : 1); emojiDisc(ctx, e, x, 64, on ? 40 : 32, 1, on ? col : C.gold); ctx.restore();
    setFont(ctx, 'Montserrat', 22); ctx.save(); ctx.globalAlpha = k * (done ? 0.5 : 1); ctx.fillStyle = on ? col : '#FFFFFF'; ctx.textAlign = 'center'; ctx.fillText(`${i + 1} · ${name}`, x, 128); ctx.restore(); }); }
function wallCard(ctx, t, t0, t1, n, name, e, col) {
  const k = win(t, t0, t1, 0.3, 0.3); if (k <= 0) return; ctx.save(); ctx.globalAlpha = 0.6 * clamp(k); ctx.fillStyle = '#071318'; ctx.fillRect(0, 0, W, H); ctx.restore();
  emojiDisc(ctx, e, W / 2, 430, 150, k, col); styledText(ctx, `WALL #${n}`, W / 2, 640, 70, { k, fill: col, stroke: C.ink, rot: -2 }); styledText(ctx, name, W / 2, 735, 92, { k, fill: '#FFFFFF', stroke: C.ink, rot: -2 }); }
function brickWall(ctx, x, y, w, h, k, col = '#B5523B', crack = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 3;
  const rows = 3, bh = h / rows; for (let rI = 0; rI < rows; rI++) { const off = rI % 2 ? w / 6 : 0; for (let xx = -w / 2 - off; xx < w / 2; xx += w / 3) { const x0 = Math.max(-w / 2, xx), x1 = Math.min(w / 2, xx + w / 3); ctx.fillRect(x0, -h + rI * bh, x1 - x0, bh); ctx.strokeRect(x0, -h + rI * bh, x1 - x0, bh); } }
  if (crack > 0) { ctx.strokeStyle = '#FFF6D8'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -h); ctx.lineTo(-w * 0.1, -h * 0.66); ctx.lineTo(w * 0.12, -h * 0.4); ctx.lineTo(-w * 0.05, -h * 0.1 * crack); ctx.stroke(); }
  ctx.restore(); }
function mountainIcon(ctx, x, y, s, k, snow = true) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#7E786C'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-50, 30); ctx.lineTo(-10, -40); ctx.lineTo(10, -10); ctx.lineTo(25, -30); ctx.lineTo(55, 30); ctx.closePath(); ctx.fill(); ctx.stroke(); if (snow) { ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(-10, -40); ctx.lineTo(-22, -18); ctx.lineTo(0, -22); ctx.closePath(); ctx.fill(); } ctx.restore(); }
function treeIcon(ctx, x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#5A3A1A'; ctx.fillRect(-4, -4, 8, 18); ctx.fillStyle = '#2E8B3E'; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, -16, 16, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
function cityIcon(ctx, x, y, s, k, col = '#F4F1EA') { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 3;
  for (const [dx, h] of [[-24, 36], [-8, 56], [8, 44], [24, 30]]) { ctx.fillRect(dx - 8, -h, 16, h); ctx.strokeRect(dx - 8, -h, 16, h); } ctx.restore(); }
function geoCircle(lon0, lat0, km) { const R = 6371, d = km / R, la1 = lat0 * Math.PI / 180, lo1 = lon0 * Math.PI / 180, o = [];
  for (let i = 0; i <= 180; i++) { const b = i / 180 * 2 * Math.PI, la2 = Math.asin(Math.sin(la1) * Math.cos(d) + Math.cos(la1) * Math.sin(d) * Math.cos(b)), lo2 = lo1 + Math.atan2(Math.sin(b) * Math.sin(d) * Math.cos(la1), Math.cos(d) - Math.sin(la1) * Math.sin(la2)); o.push([lo2 * 180 / Math.PI, la2 * 180 / Math.PI]); } return o; }
const CIRCLE = geoCircle(98.5, 22.5, 4000);
function drawCircle(ctx, c, k, t) { if (k <= 0) return; const sp = CIRCLE.map(p => P(c, p[0], p[1])); const path = partial(sp, k); if (!path) return; ctx.save(); ctx.lineWidth = 7; ctx.setLineDash([22, 12]); ctx.lineDashOffset = -t * 30; ctx.strokeStyle = C.yellow; ctx.shadowColor = C.yellow; ctx.shadowBlur = 18; ctx.stroke(path); ctx.restore(); }
function bigCountChip(ctx, x, y, label, val, k, col) { if (k <= 0) return; styledText(ctx, label, x, y - 46, 40, { k, fill: '#FFFFFF', stroke: C.ink }); styledText(ctx, val, x, y + 18, 72, { k, fill: col || C.yellow, stroke: C.goldDark }); }
function balance(ctx, x, y, tilt, k) {   // a pan balance; tilt > 0 = left pan down
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.strokeStyle = C.ink; ctx.lineWidth = 8; ctx.fillStyle = C.gold;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 160); ctx.stroke(); ctx.fillRect(-60, 160, 120, 18); ctx.strokeRect(-60, 160, 120, 18);
  ctx.save(); ctx.rotate(-tilt * 0.25); ctx.beginPath(); ctx.moveTo(-220, 0); ctx.lineTo(220, 0); ctx.stroke(); for (const sx of [-1, 1]) { ctx.save(); ctx.translate(sx * 220, 0); ctx.rotate(tilt * 0.25); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-50, 80); ctx.moveTo(0, 0); ctx.lineTo(50, 80); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, 86, 70, 16, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); } ctx.restore();
  ctx.beginPath(); ctx.arc(0, 0, 14, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
// true-scale outlines (local km projection) for size comparisons
function kmPath(key, lon0, lat0, s, x0, y0) { const p = new Path2D(); let mnx = 1e9, mxx = -1e9, mny = 1e9, mxy = -1e9; const pts = GEO[key].map(r => { const o = []; for (let i = 0; i < r.length; i += 2) { const x = (r[i] - lon0) * 111.32 * Math.cos(r[i + 1] * Math.PI / 180), y = -(r[i + 1] - lat0) * 110.57; o.push([x, y]); mnx = Math.min(mnx, x); mxx = Math.max(mxx, x); mny = Math.min(mny, y); mxy = Math.max(mxy, y); } return o; });
  const cx = (mnx + mxx) / 2, cy = (mny + mxy) / 2; for (const r of pts) { r.forEach(([x, y], i) => i ? p.lineTo(x0 + (x - cx) * s, y0 + (y - cy) * s) : p.moveTo(x0 + (x - cx) * s, y0 + (y - cy) * s)); p.closePath(); } return p; }
let KMP = null;
function boat(ctx, x, y, s, k, cargo) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#7A4A2A'; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(40, 0); ctx.lineTo(30, 14); ctx.lineTo(-30, 14); ctx.closePath(); ctx.fill(); ctx.stroke();
  setFont(ctx, 'Montserrat', 26); ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'; ctx.fillText(cargo, 0, 0); ctx.restore(); }
const AMAZON_R = [[-73, -4.2], [-69, -3.6], [-65, -3.4], [-62, -3.3], [-60, -3.15], [-57, -2.6], [-54.5, -2.3], [-52, -1.6], [-50, -0.6], [-49, 0.1]];
const BR319 = [[-60.0, -3.2], [-61.0, -4.8], [-62.2, -6.5], [-63.9, -8.76]];

// ================================================================== storyboard (real time = voice time)
function scene(ctx, t) {
  // ---------- 0–19.2: night globe → 95% on 10% → everyone fits in Los Angeles
  if (t < 19.5) {
    starfield(ctx, t);
    const l0 = lerp(-85, 95, easeIO(clamp(t / 12.2))), p0 = 22, gk = t < 12.2 ? 1 : (t > 16.4 ? clamp((t - 16.42) / 0.5) : 1 - clamp((t - 12.2) / 0.3));
    if (t < 12.5 || t > 16.3) globe(ctx, t, { l0: t > 16.3 ? -100 : l0, p0: t > 16.3 ? 30 : p0, k: gk * (t > 18.9 ? 1 - clamp((t - 18.9) / 0.3) : 1), lights: t > 16.3 ? 0 : 1, land: t > 16.3 ? '#2A3E44' : undefined });
    kinetic(ctx, 'WHERE DO 8 BILLION PEOPLE LIVE?', 120, t < 3.5 ? 1 : popOut(3.7 - t), 66);
    odometer(ctx, t, 3.67, 1.1, 0, 8e9, v => `${fmt(v)} PEOPLE`, W / 2, 120, 72, { k: t < 8.3 ? 1 : popOut(8.5 - t) });
    chip(ctx, 'ENDLESS CITIES', 360, 470, win(t, 4.91, 8.3), { size: 40 }); chip(ctx, 'HIGHWAYS COAST TO COAST', 1560, 610, win(t, 5.81, 8.3), { size: 40 });
    odometer(ctx, t, 9.05, 1.0, 0, 95, v => `${Math.round(v)}% OF HUMANS`, W / 2, 110, 92, { k: t < 12.1 ? 1 : popOut(12.3 - t) });
    styledText(ctx, 'ON ~10% OF THE LAND', W / 2, 200, 60, { k: win(t, 10.77, 12.2), fill: '#FFFFFF', stroke: C.ink, rot: 2 });
    // Los Angeles squeeze (12.3–17.3)
    if (t > 12.25 && t < 17.6) {
      const k = clamp((t - 12.3) / 0.3), shrink = easeIO((t - 16.42) / 0.9), la = orth(-118.25, 34.05, -100, 30);
      const side = lerp(560, 10, shrink), cx = lerp(W / 2, la[0], shrink), cy = lerp(560, la[1], shrink);
      ctx.save(); ctx.globalAlpha = k * (1 - clamp((t - 17.3) / 0.3)); ctx.translate(cx, cy);
      ctx.fillStyle = 'rgba(244,208,63,0.12)'; ctx.fillRect(-side / 2, -side / 2, side, side); ctx.setLineDash([16, 10]); ctx.strokeStyle = C.gold; ctx.lineWidth = Math.max(2, 6 * (1 - shrink)); ctx.strokeRect(-side / 2, -side / 2, side, side); ctx.setLineDash([]);
      const n = 50, fillK = easeOut((t - 12.6) / 2.2), cell = side / n, r = rnd(3); ctx.fillStyle = '#FFD43B'; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { if (r() > fillK * 1.05) continue; ctx.beginPath(); ctx.arc(-side / 2 + (i + 0.5) * cell, -side / 2 + (j + 0.5) * cell, cell * 0.38, 0, 7); ctx.fill(); }
      ctx.restore();
      if (shrink < 0.3) { goldLabel(ctx, 'LOS ANGELES', W / 2, 220, 70, win(t, 15.4, 16.5)); chip(ctx, 'CITY AREA ≈ 500 SQ MI', W / 2, 860, win(t, 15.6, 16.5), { size: 34 }); }
      odometer(ctx, t, 12.63, 1.4, 0, 8e9, v => `${fmt(v)} PEOPLE`, W / 2, 120, 72, { k: t < 16.3 ? 1 : popOut(16.5 - t) });
    }
    if (t > 16.8) { ring(ctx, ...orth(-118.25, 34.05, -100, 30).slice(0, 2), 30, t, C.gold); chip(ctx, 'THE REST OF THE PLANET: EMPTY', W / 2, 120, win(t, 17.1, 19.1), { size: 46 }); }
  }
  // ---------- 19.2–47.5: the night map → 4 walls → the circle
  if (t > 19.1 && t < 47.7) {
    const k = clamp((t - 19.22) / 0.4) * (t > 47.3 ? 1 - clamp((t - 47.3) / 0.3) : 1);
    const cA = cam(15, 20, 5.6), cB = cam(98, 22, 9.5), c = t < 34.4 ? cA : camLerp(cA, cB, easeIO((t - 34.5) / 1.6));
    ctx.save(); ctx.globalAlpha = k; drawMap(ctx, c);
    const nk = t < 34.5 ? clamp((t - 19.3) / 0.6) : 1 - clamp((t - 34.5) / 0.8); night(ctx, nk);
    const dark = clamp((t - 21.0) / 1.2) * (t < 34.5 ? 1 : 0); if (dark > 0) { ctx.globalAlpha = k * dark * 0.55; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = k; }
    mapLights(ctx, c, nk * (1 + 0.3 * dark));
    ctx.restore();
    if (t < 34.6) {
      chip(ctx, 'LIGHTS OFF ON 90% OF THE LAND', W / 2, 110, win(t, 21.0, 24.2), { size: 40 });
      chip(ctx, 'COASTLINES', ...P(c, -75, 37), win(t, 25.35, 27.8), { size: 34 }); chip(ctx, 'RIVER VALLEYS', ...P(c, 82, 25), win(t, 26.02, 27.8), { size: 34 }); chip(ctx, 'MILD PLAINS', ...P(c, 10, 50), win(t, 26.85, 27.8), { size: 34 });
      styledText(ctx, '4 INVISIBLE WALLS', W / 2, 110, 84, { k: win(t, 29.19, 34.3), fill: C.yellow, stroke: C.goldDark, rot: -2 });
      [[95, 64, 30.81], [10, 23, 31.31], [88, 33, 31.99], [-62, -5, 32.81]].forEach(([lo, la, t0], i) => { const [x, y] = P(c, lo, la); emojiDisc(ctx, WALLS[i][1], x, y, 46, pop(t - t0) * popOut(34.4 - t), WALLS[i][2]); chip(ctx, WALLS[i][0], x, y + 70, pop(t - t0 - 0.1) * popOut(34.4 - t), { size: 28 }); });
    } else {
      drawCircle(ctx, c, clamp((t - 37.13) / 1.4), t);
      chip(ctx, 'CENTRED NEAR MYANMAR', ...P(c, 98.5, 22.5), win(t, 38.3, 42.0), { size: 32 });
      chip(ctx, 'RADIUS ≈ 2,500 MI (4,000 KM)', W / 2, 110, win(t, 39.63, 42.0), { size: 40 });
      if (t > 42.0) { const kk = win(t, 42.07, 47.2); balance(ctx, 360, 560, Math.sin(clamp((t - 42.9) / 0.8) * Math.PI / 2), kk); styledText(ctx, 'INSIDE', 140, 720, 44, { k: kk, fill: C.yellow, stroke: C.goldDark }); styledText(ctx, 'OUTSIDE', 580, 600, 40, { k: kk, fill: '#FFFFFF', stroke: C.ink });
        styledText(ctx, 'MORE PEOPLE INSIDE THE CIRCLE', W / 2, 110, 64, { k: win(t, 43.43, 47.2), fill: C.yellow, stroke: C.goldDark, rot: -2 }); }
    }
  }
  // ---------- 47.4–89.8: WALL 1 — ICE
  if (t > 47.3 && t < 90.0) {
    if (t < 53.6) { const c = cam(20, 52, 4.3), k = clamp((t - 47.45) / 0.3); ctx.save(); ctx.globalAlpha = k; drawMap(ctx, c);
      const ik = clamp((t - 49.57) / 0.6); fillKeyC(ctx, c, 'can', '#DCEFF5', 0.85 * ik, C.coast); fillKeyC(ctx, c, 'rusW', '#DCEFF5', 0.85 * ik, C.coast); fillKeyC(ctx, c, 'rusE', '#DCEFF5', 0.85 * ik, C.coast); ctx.restore();
      chip(ctx, 'CANADA', ...P(c, -105, 62), win(t, 50.26, 53.3), { size: 34 }); chip(ctx, 'RUSSIA', ...P(c, 95, 64), win(t, 50.3, 53.3), { size: 34 });
      wallCard(ctx, t, 47.5, 49.2, 1, 'THE ICE WALL', '❄️', WALLS[0][2]); chip(ctx, 'WHY ARE THE 2 BIGGEST COUNTRIES SO EMPTY?', W / 2, 200, win(t, 49.24, 53.3), { size: 40 }); }
    // Canada (53.5–73.5)
    if (t > 53.4 && t < 73.6) {
      const k = clamp((t - 53.47) / 0.3); const cC = cam(-96, 57, 9.2, W / 2, 560), cN = cam(-92, 66, 11.5, W / 2, 560), c = t < 65.4 ? cC : camLerp(cC, cN, easeIO((t - 65.45) / 1.2));
      ctx.save(); ctx.globalAlpha = k; drawMap(ctx, c); fillKeyC(ctx, c, 'usa', C.land, 1, C.coast); fillKeyC(ctx, c, 'can', '#C9D7C9', 1, C.coast);
      const sk = clamp((t - 58.73) / 0.5); fillKeyC(ctx, c, 'strip', '#FFC94D', 0.9 * sk); glowKey(ctx, c, 'strip', '#FFE7A0', sk, 4);
      const nk = clamp((t - 61.13) / 0.5) * (t < 65.3 ? 1 : 1 - clamp((t - 65.3) / 0.4)); night(ctx, nk); mapLights(ctx, c, nk, (lo, la) => lo < -50 && la > 41);
      const nu = clamp((t - 65.73) / 0.5); fillKeyC(ctx, c, 'nu', '#9FD3EC', 0.9 * nu, '#FFFFFF'); glowKey(ctx, c, 'nu', '#FFFFFF', nu, 4);
      ctx.restore();
      wallRow(ctx, t, 1, k);
      goldLabel(ctx, 'CANADA', ...P(c, -110, 60), 60, win(t, 53.82, 65.3)); goldLabel(ctx, 'UNITED STATES', ...P(c, -100, 40), 46, win(t, 54.6, 65.3));
      chip(ctx, 'BIGGER THAN THE ENTIRE US', W / 2, 200, win(t, 54.67, 57.2), { size: 42 });
      styledText(ctx, '2 OUT OF 3 CANADIANS', W / 2, 200, 70, { k: win(t, 57.58, 61.0), fill: C.yellow, stroke: C.goldDark, rot: -2 }); chip(ctx, 'WITHIN ~60 MI (100 KM) OF THE US BORDER', W / 2, 290, win(t, 58.91, 61.0), { size: 34 });
      chip(ctx, '⏸ PAUSE: LOOK AT THE NORTH', W / 2, 200, win(t, 61.13, 62.8), { size: 42, stroke: C.yellow }); chip(ctx, 'BARELY A SINGLE LIGHT', W / 2, 200, win(t, 62.88, 65.3), { size: 42 });
      person(ctx, 'canada', 1700, 1000, 260, { k: win(t, 53.9, 65.2) });
      // Nunavut vs Mexico, then the stadium (65.5–73.4)
      goldLabel(ctx, 'NUNAVUT', ...P(c, -92, 68), 64, win(t, 65.9, 67.9));
      if (t > 67.9) { if (!KMP) KMP = { nu: kmPath('nu', -92, 68, 0.15, 620, 560), mex: kmPath('mex', -102, 23, 0.15, 1320, 560) };
        const kc = clamp((t - 68.0) / 0.3) * (t > 73.2 ? 1 - clamp((t - 73.2) / 0.3) : 1); cutWorld(ctx, kc, 'blueprint', t);
        ctx.save(); ctx.globalAlpha = kc; ctx.fillStyle = '#9FD3EC'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3; ctx.fill(KMP.nu, 'evenodd'); ctx.stroke(KMP.nu); ctx.fillStyle = '#C9A227'; ctx.fill(KMP.mex, 'evenodd'); ctx.stroke(KMP.mex); ctx.restore();
        styledText(ctx, 'NUNAVUT', 620, 230, 56, { k: kc, fill: '#FFFFFF', stroke: C.ink }); styledText(ctx, 'MEXICO', 1320, 230, 56, { k: kc, fill: '#FFFFFF', stroke: C.ink });
        chip(ctx, '≈ 808,000 SQ MI', 620, 300, kc, { size: 30 }); chip(ctx, '≈ 761,000 SQ MI', 1320, 300, kc, { size: 30 });
        if (t > 69.4) { const ks = win(t, 69.53, 73.3); chip(ctx, 'NUNAVUT: ~37,000 PEOPLE', 620, 860, ks, { size: 38, stroke: '#9FD3EC' }); chip(ctx, '🏟️ ONE SOLD-OUT STADIUM: 60,000–100,000', 1300, 860, pop(t - 70.55) * popOut(73.3 - t), { size: 34 }); } }
    }
    // Permafrost cutaway (73.5–79.7) then Russia (79.7–89.7)
    if (t > 73.4 && t < 79.9) { const kc = clamp((t - 73.48) / 0.3) * (t > 79.6 ? 1 - clamp((t - 79.6) / 0.3) : 1); cutWorld(ctx, kc, 'ice', t);
      if (kc > 0) { ctx.save(); ctx.globalAlpha = kc; ctx.fillStyle = '#6E6152'; ctx.fillRect(0, 640, W, 120); ctx.fillStyle = '#BFE6F5'; ctx.fillRect(0, 760, W, H - 760); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3; for (let i = 0; i < 30; i++) { const x = (i * 97) % W; ctx.beginPath(); ctx.moveTo(x, 780); ctx.lineTo(x + 40, 860); ctx.stroke(); }
        ctx.fillStyle = '#3A3A40'; ctx.fillRect(0, 620, W, 24); const cr = clamp((t - 76.13) / 0.4); ctx.strokeStyle = '#141416'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(600, 620); ctx.lineTo(620 + 20 * cr, 600 * 0 + 640); ctx.lineTo(560, 644); ctx.moveTo(1100, 620); ctx.lineTo(1080, 644); ctx.stroke();
        const sink = clamp((t - 76.96) / 0.8); ctx.save(); ctx.translate(1400, 620 + 30 * sink); ctx.rotate(0.18 * sink); ctx.fillStyle = '#C9A27A'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(-90, -150, 180, 150); ctx.strokeRect(-90, -150, 180, 150); ctx.fillStyle = '#7A1F1F'; ctx.beginPath(); ctx.moveTo(-110, -150); ctx.lineTo(0, -230); ctx.lineTo(110, -150); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
        ctx.restore(); }
      styledText(ctx, 'PERMAFROST', W / 2, 820, 72, { k: win(t, 75.11, 79.5), fill: '#FFFFFF', stroke: '#2C6A78' }); chip(ctx, 'CRACKED ROADS', 600, 520, win(t, 76.13, 79.5), { size: 34 }); chip(ctx, 'SINKING BUILDINGS', 1400, 340, win(t, 76.96, 79.5), { size: 34 }); chip(ctx, '🌱 ALMOST NO GROWING SEASON', W / 2, 200, win(t, 78.13, 79.5), { size: 40 });
      wallRow(ctx, t, 1, kc); }
    if (t > 79.6) { const k = clamp((t - 79.73) / 0.3) * (t > 89.5 ? 1 - clamp((t - 89.5) / 0.3) : 1), c = cam(95, 61, 6.8, W / 2, 600);
      ctx.save(); ctx.globalAlpha = k; drawMap(ctx, c); fillKeyC(ctx, c, 'rusE', '#DCEFF5', 1, C.coast); fillKeyC(ctx, c, 'rusW', mixCol('#DCEFF5', '#F4D03F', clamp((t - 85.32) / 0.6)), 1, C.coast);
      const tz = clamp((t - 83.66) / 1.2); if (tz > 0) { ctx.strokeStyle = 'rgba(20,20,22,0.55)'; ctx.lineWidth = 3; ctx.setLineDash([10, 8]); for (let i = 1; i < 11; i++) { if (i / 11 > tz) break; const lo = 27 + i * 14.6, [x0, y0] = P(c, lo, 78), [x1, y1] = P(c, lo, 45); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); } ctx.setLineDash([]); }
      ctx.restore(); wallRow(ctx, t, 1, k);
      goldLabel(ctx, 'RUSSIA', ...P(c, 100, 64), 70, win(t, 80.4, 89.4)); chip(ctx, 'THE SAME TRAP', W / 2, 200, win(t, 81.3, 83.2), { size: 42 });
      odometer(ctx, t, 83.66, 1.0, 0, 11, v => `${Math.round(v)} TIME ZONES`, W / 2, 200, 70, { k: t < 85.2 ? 1 : popOut(85.4 - t) });
      styledText(ctx, '~3/4 OF RUSSIANS', ...P(c, 42, 56), 50, { k: win(t, 85.32, 89.4), fill: C.yellow, stroke: C.goldDark }); chip(ctx, 'THE SMALLER WESTERN SIDE, NEAR EUROPE', W / 2, 200, win(t, 86.84, 89.4), { size: 36 }); }
  }
  // ---------- 89.7–126.4: WALL 2 — SAND
  if (t > 89.6 && t < 126.6) {
    if (t < 112.4) {
      const k = clamp((t - 89.74) / 0.3) * (t > 112.0 ? 1 - clamp((t - 112.0) / 0.3) : 1), c = cam(15, 8, 4.9, W / 2, 560);
      ctx.save(); ctx.globalAlpha = k; drawMap(ctx, c);
      const dk = clamp((t - 105.81) / 0.6); fillKeyC(ctx, c, 'sahara', '#E3A85B', 0.9 * dk, '#7A4A1A');
      for (const [lo, la, rx, ry, t0] of [[48, 22, 10, 7, 106.91], [-112, 33, 6, 4, 107.89], [131, -24, 13, 7, 109.28]]) { const kk = clamp((t - t0) / 0.5); if (kk <= 0) continue; const [x, y] = P(c, lo, la); ctx.fillStyle = `rgba(227,168,91,${0.85 * kk})`; ctx.strokeStyle = '#7A4A1A'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, y, rx * c.z, ry * c.z * 1.1, 0, 0, 7); ctx.fill(); ctx.stroke(); }
      for (const [la, t0] of [[30, 97.61], [-30, 98.72]]) { const kk = clamp((t - t0) / 0.6); if (kk <= 0) continue; const [, y] = P(c, 0, la); ctx.strokeStyle = '#FF4D5E'; ctx.lineWidth = 6; ctx.setLineDash([24, 12]); ctx.shadowColor = '#FF4D5E'; ctx.shadowBlur = 12; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W * kk, y); ctx.stroke(); ctx.setLineDash([]); ctx.shadowBlur = 0;
        setFont(ctx, 'Montserrat', 30); ctx.fillStyle = '#FFFFFF'; ctx.fillText(la > 0 ? '30° N' : '30° S', 30, y - 14); }
      ctx.restore();
      if (t < 112.1) wallRow(ctx, t, 2, k * (t > 91.9 ? 1 : 0));
      wallCard(ctx, t, 89.8, 91.8, 2, 'THE SAND WALL', '☀️', WALLS[1][2]); chip(ctx, 'WHY DO THE DESERTS LINE UP?', W / 2, 200, win(t, 91.99, 96.8), { size: 42 });
      for (const [n, lo, la, t0] of [['SAHARA', 5, 36, 106.22], ['ARABIAN DESERT', 52, 33, 106.91], ['US SOUTHWEST', -112, 42, 107.89], ['OUTBACK', 132, -36, 109.28]]) chip(ctx, n, ...P(c, lo, la), win(t, t0, 111.9), { size: 30, stroke: '#E3A85B' });
      // Hadley-cell cutaway (100.4–105.7)
      if (t > 100.3 && t < 105.9) { const kc = clamp((t - 100.4) / 0.3) * (t > 105.6 ? 1 - clamp((t - 105.6) / 0.3) : 1); cutWorld(ctx, kc, 'blueprint', t);
        if (kc > 0) { ctx.save(); ctx.globalAlpha = kc; ctx.fillStyle = '#8A855C'; ctx.fillRect(0, 820, W, 60); setFont(ctx, 'Montserrat', 30); ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'center';
          [['30° S', 360], ['EQUATOR', 960], ['30° N', 1560]].forEach(([s, x]) => ctx.fillText(s, x, 930));
          for (const sx of [-1, 1]) { const u = (t * 0.6) % 1; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.setLineDash([18, 14]); ctx.lineDashOffset = -t * 60 * sx; ctx.beginPath(); ctx.ellipse(960 + sx * 300, 520, 300, 260, 0, 0, 7); ctx.stroke(); ctx.setLineDash([]); }
          // rain at the equator, sun at 30°
          for (let i = 0; i < 18; i++) { const x = 900 + (i % 6) * 22, y = 300 + ((t * 300 + i * 53) % 500); ctx.strokeStyle = '#7FD3FF'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 6, y + 22); ctx.stroke(); }
          setFont(ctx, 'Montserrat', 90); ctx.fillText('☁️', 960, 270); ctx.fillText('☀️', 360, 770); ctx.fillText('☀️', 1560, 770); ctx.restore(); }
        chip(ctx, 'HEAVY RAIN NEAR THE EQUATOR', W / 2, 160, win(t, 101.37, 105.5), { size: 36 }); chip(ctx, 'BONE-DRY AIR SINKS AT ~30°', W / 2, 1000 - 120, win(t, 103.4, 105.5), { size: 36 }); }
    }
    // Sahara vs US (112.3–115.9), then Australia (115.9–126.4)
    if (t > 112.2 && t < 116.1) { const kc = clamp((t - 112.3) / 0.3) * (t > 115.8 ? 1 - clamp((t - 115.8) / 0.3) : 1); cutWorld(ctx, kc, 'blueprint', t);
      if (kc > 0) { const u = easeOut((t - 112.9) / 1.2); ctx.save(); ctx.globalAlpha = kc; for (const [lab, val, y, col] of [['SAHARA', 3.6, 420, '#E3A85B'], ['ENTIRE UNITED STATES', 3.8, 620, '#3C3B6E']]) { const w = 1300 * val / 3.8 * u; ctx.fillStyle = col; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.fillRect(310, y - 50, w, 100); ctx.strokeRect(310, y - 50, w, 100);
          setFont(ctx, 'Montserrat', 40); ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'left'; ctx.fillText(lab, 310, y - 70); ctx.textAlign = 'right'; ctx.fillText(`≈ ${val}M SQ MI`, 310 + w - 16, y + 14); } ctx.restore(); }
      styledText(ctx, 'NEARLY THE SAME SIZE', W / 2, 200, 70, { k: win(t, 113.4, 115.7), fill: C.yellow, stroke: C.goldDark, rot: -2 }); }
    if (t > 115.8) { const k = clamp((t - 115.97) / 0.3) * (t > 126.2 ? 1 - clamp((t - 126.2) / 0.3) : 1), c = cam(134, -27, 24, W / 2, 580);
      ctx.save(); ctx.globalAlpha = k; drawMap(ctx, c); fillKeyC(ctx, c, 'aus', mixCol(C.land, '#C2502E', clamp((t - 121.51) / 0.6)), 1, C.coast);
      const ck = clamp((t - 117.72) / 0.6); fillKeyC(ctx, c, 'ausCoast', '#FFC94D', 0.9 * ck); glowKey(ctx, c, 'ausCoast', '#FFE7A0', ck * 0.7, 3);
      const town = 1 - clamp((t - 122.88) / 1.4); mapLights(ctx, c, k * 0.9, (lo, la) => lo > 110 && la < -10); if (town > 0) for (const [lo, la] of [[133.9, -23.7], [134.2, -19.6], [119.7, -23.4], [137.6, -32.5], [140.5, -20.7]]) cityIcon(ctx, ...P(c, lo, la), 0.7, town);
      ctx.restore(); wallRow(ctx, t, 2, k);
      chip(ctx, 'AUSTRALIA: THE ULTIMATE PROOF', W / 2, 200, win(t, 116.0, 117.6), { size: 42 });
      styledText(ctx, '~85% OF AUSTRALIANS', W / 2, 200, 70, { k: win(t, 117.72, 121.3), fill: C.yellow, stroke: C.goldDark, rot: -2 }); chip(ctx, 'WITHIN ~30 MI (50 KM) OF THE COAST', W / 2, 290, win(t, 119.64, 121.3), { size: 36 });
      chip(ctx, 'THE RED CENTRE', ...P(c, 134, -25), win(t, 121.51, 126.0), { size: 36, stroke: '#FF7A59' }); person(ctx, 'aus_point', 1660, 1000, 260, { k: win(t, 121.6, 126.0) });
      chip(ctx, 'TOWNS VANISH FOR HUNDREDS OF MILES', W / 2, 200, win(t, 122.88, 126.0), { size: 38 }); }
  }
  // ---------- 126.4–167.2: WALL 3 — SKY
  if (t > 126.3 && t < 167.4) {
    if (t < 151.4) { const cT = cam(92, 31, 30, W / 2, 560), cA = cam(-70, -18, 12, W / 2, 560), k = clamp((t - 126.42) / 0.3) * (t > 151.0 ? 1 - clamp((t - 151.0) / 0.3) : 1);
      const andes = clamp((t - 146.04) / 1.0), c = andes > 0 ? camLerp(cT, cA, easeIO(andes)) : cT;
      ctx.save(); ctx.globalAlpha = k; drawMap(ctx, c); if (andes < 1) { fillKeyC(ctx, c, 'tibet', '#B8B8C8', 0.85 * (1 - andes), '#FFFFFF'); for (const [lo, la, d] of [[84, 31, 0], [90, 33, 0.1], [96, 31.5, 0.2], [100, 33.5, 0.3], [87, 35, 0.4]]) mountainIcon(ctx, ...P(c, lo, la), 1.1, pop(t - 134.6 - d) * (1 - andes)); }
      if (t > 143.4 && andes < 1) { const rt = [[72, 33], [80, 39], [90, 43], [100, 42], [110, 39], [116.4, 39.9]].map(p => P(c, p[0], p[1])); const pth = partial(rt, clamp((t - 143.47) / 2.0)); if (pth) { ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.setLineDash([14, 10]); ctx.stroke(pth); ctx.setLineDash([]); const pa = pointAlong(rt, clamp((t - 143.47) / 2.0)); setFont(ctx, 'Montserrat', 54); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('✈️', pa[0], pa[1]); } }
      if (andes > 0) for (let i = 0; i < 9; i++) { const la = 5 - i * 5.5, lo = -76 + (i > 4 ? (i - 4) * 0.9 : 0) - (i < 2 ? 2 : 0); mountainIcon(ctx, ...P(c, lo + 2, la), 0.9, pop(t - 147.26 - i * 0.08)); }
      ctx.restore(); if (t > 128.5) wallRow(ctx, t, 3, k);
      wallCard(ctx, t, 126.5, 128.5, 3, 'THE SKY WALL', '⛰️', WALLS[2][2]); chip(ctx, 'TOO HIGH TO FARM, OR EVEN BREATHE EASILY?', W / 2, 200, win(t, 128.64, 134.2), { size: 40 });
      goldLabel(ctx, 'TIBETAN PLATEAU', ...P(c, 90, 28.5), 52, win(t, 134.6, 145.9) * (1 - andes));
      odometer(ctx, t, 136.12, 1.2, 0, 15000, (v, u) => u < 1 ? `${fmt(v)} FT` : '~15,000 FT (4,500 M)', W / 2, 200, 72, { k: t < 138.4 ? 1 : popOut(138.6 - t) });
      chip(ctx, 'THIN AIR', ...P(c, 82, 36.5), win(t, 138.72, 142.3), { size: 32 }); chip(ctx, 'ROCKY SOIL', ...P(c, 98, 36.5), win(t, 139.58, 142.3), { size: 32 }); chip(ctx, 'BRUTAL WINTERS', W / 2, 200, win(t, 140.89, 142.3), { size: 40 });
      chip(ctx, 'MOST AIRLINE ROUTES AVOID IT', W / 2, 200, win(t, 143.47, 145.9), { size: 40 }); goldLabel(ctx, 'THE ANDES', ...P(c, -62, -20), 64, win(t, 147.26, 150.9)); }
    // China & the Hu Line (151.3–167.2)
    if (t > 151.2) { const k = clamp((t - 151.28) / 0.3) * (t > 166.9 ? 1 - clamp((t - 166.9) / 0.3) : 1), c = cam(104, 35.5, 22, W / 2 + 160, 560);
      ctx.save(); ctx.globalAlpha = k; drawMap(ctx, c); const g = clamp((t - 159.6) / 0.8); fillKeyC(ctx, c, 'chnW', mixCol(C.land, '#5E5B44', g * 0.6), 1, C.coast); fillKeyC(ctx, c, 'chnE', mixCol(C.land, '#C9A227', g), 1, C.coast);
      mapLights(ctx, c, clamp((t - 158.4) / 0.6) * 0.8, (lo, la) => lo > 73 && lo < 135 && la > 18 && la < 54);
      const a = P(c, 98.49, 25.02), b = P(c, 127.49, 50.25), lk = clamp((t - 157.17) / 1.2); if (lk > 0) { ctx.strokeStyle = '#C0392B'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(lerp(a[0], b[0], lk), lerp(a[1], b[1], lk)); ctx.stroke(); }
      ctx.restore(); wallRow(ctx, t, 3, k);
      chip(ctx, 'ONE PENCIL LINE', W / 2, 200, win(t, 152.4, 154.7), { size: 42 }); stamp(ctx, '1935', 1560, 300, t, 154.88, { size: 90, color: '#C0392B', rot: -6, until: 158.9 });
      chip(ctx, 'HU HUANYONG · GEOGRAPHER', W / 2, 200, win(t, 155.83, 158.9), { size: 38 }); person(ctx, 'hu', 260, 1000, 300, { k: win(t, 154.8, 166.8) });
      odometer(ctx, t, 159.79, 1.0, 0, 94, v => `${Math.round(v)}%`, ...P(c, 115, 30), 110, { k: t < 166.6 ? 1 : popOut(166.8 - t) }); odometer(ctx, t, 160.4, 0.8, 0, 6, v => `${Math.round(v)}%`, ...P(c, 88, 37), 90, { k: t < 166.6 ? 1 : popOut(166.8 - t), fill: '#E8E2C8' });
      chip(ctx, "OF CHINA'S 1.4 BILLION", W / 2, 200, win(t, 161.16, 164.3), { size: 42 }); chip(ctx, 'ON LESS THAN HALF THE LAND', W / 2, 200, win(t, 164.52, 166.7), { size: 42 }); }
  }
  // ---------- 167.2–202.4: WALL 4 — JUNGLE
  if (t > 167.1 && t < 202.6) {
    const k = clamp((t - 167.15) / 0.3) * (t > 202.2 ? 1 - clamp((t - 202.2) / 0.3) : 1), cS = cam(-60, -10, 13, W / 2, 560), cM = cam(-61, -5, 30, W / 2, 560), c = t < 191.7 ? cS : camLerp(cS, cM, easeIO((t - 191.7) / 1.2));
    ctx.save(); ctx.globalAlpha = k; drawMap(ctx, c); const ak = clamp((t - 168.5) / 0.8); fillKeyC(ctx, c, 'amazon', '#2E7D32', 0.75 * ak, '#1B4D1F');
    if (t > 175.3 && t < 191.8) { const r = rnd(8); for (let i = 0; i < 60; i++) { const lo = -77 + r() * 30, la = -12 + r() * 17; treeIcon(ctx, ...P(c, lo, la), 0.9, pop(t - 175.4 - i * 0.01) * (t > 181.45 && i % 3 === 0 ? 1 - clamp((t - 181.45) / 0.6) : 1)); } }
    const rv = AMAZON_R.map(p => P(c, p[0], p[1])); ctx.strokeStyle = '#3FA9E0'; ctx.lineWidth = t > 185.2 ? 9 + 5 * clamp((t - 185.26) / 0.6) : 7; ctx.lineCap = 'round'; ctx.beginPath(); rv.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.stroke();
    if (t > 191.7) { const mk = clamp((t - 191.81) / 0.4); cityIcon(ctx, ...P(c, -60.02, -3.1), 1.2, mk); const rd = BR319.map(p => P(c, p[0], p[1])); const pth = partial(rd, clamp((t - 194.73) / 1.4)); if (pth) { ctx.strokeStyle = '#B07A3A'; ctx.lineWidth = 7; ctx.setLineDash([16, 12]); ctx.stroke(pth); ctx.setLineDash([]); }
      if (t > 198.1) ['🍞', '🚗', '📦'].forEach((e, i) => { const u = ((t - 198.13 - i * 0.5) * 0.12) % 1; if (t < 198.13 + i * 0.5) return; const q = pointAlong(rv, 0.95 - u * 0.4); boat(ctx, q[0], q[1] - 6, 1.2, pop(t - 198.13 - i * 0.5)); }); }
    ctx.restore(); if (t > 169.3) wallRow(ctx, t, 4, k);
    wallCard(ctx, t, 167.2, 169.3, 4, 'THE GREEN WALL', '🌿', WALLS[3][2]); styledText(ctx, 'WAIT…', W / 2, 200, 90, { k: win(t, 169.68, 171.7), fill: C.yellow, stroke: C.goldDark, rot: -3 }); chip(ctx, 'IF PLANTS LOVE RAINFORESTS… WHY SO EMPTY?', W / 2, 200, win(t, 171.83, 175.1), { size: 40 });
    goldLabel(ctx, 'THE AMAZON', ...P(c, -62, -4), 70, win(t, 175.5, 178.0)); chip(ctx, '2 MILLION+ SQ MI', W / 2, 200, win(t, 176.42, 178.0), { size: 42 });
    // soil cutaway (178.1–185.0)
    if (t > 178.0 && t < 185.2) { const kc = clamp((t - 178.17) / 0.3) * (t > 184.9 ? 1 - clamp((t - 184.9) / 0.3) : 1); cutWorld(ctx, kc, 'blueprint', t);
      if (kc > 0) { ctx.save(); ctx.globalAlpha = kc; ctx.fillStyle = mixCol('#7A4A2A', '#8C8C8C', clamp((t - 182.82) / 0.6)); ctx.fillRect(160, 560, 1600, 300); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.strokeRect(160, 560, 1600, 300);
        const r = rnd(12), drain = clamp((t - 179.28) / 2.0); for (let i = 0; i < 90; i++) { const x = 180 + r() * 1560, y0 = 580 + r() * 120; ctx.fillStyle = C.gold; ctx.globalAlpha = kc * (1 - drain * 0.9); ctx.beginPath(); ctx.arc(x, y0 + drain * 300, 7, 0, 7); ctx.fill(); }
        ctx.globalAlpha = kc; for (let i = 0; i < 40; i++) { const x = 180 + (i * 41) % 1560, y = 160 + ((t * 420 + i * 67) % 380); ctx.strokeStyle = '#7FD3FF'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 6, y + 24); ctx.stroke(); }
        const cut = clamp((t - 181.45) / 0.5); for (let i = 0; i < 8; i++) { const x = 300 + i * 190; if (cut < 1 || i % 2) treeIcon(ctx, x, 556, 3.0, 1); else { ctx.fillStyle = '#5A3A1A'; ctx.fillRect(x - 12, 530, 24, 26); } } ctx.restore(); }
      chip(ctx, 'RAIN WASHES THE NUTRIENTS AWAY', W / 2, 140, win(t, 179.28, 181.4), { size: 40 }); chip(ctx, 'CLEAR THE TREES → POOR DIRT IN A FEW YEARS', W / 2, 140, win(t, 181.45, 184.8), { size: 38 }); }
    chip(ctx, 'FLOODING RIVERS', ...P(c, -56, -1), win(t, 185.26, 189.8), { size: 32 }); chip(ctx, 'HUMIDITY', ...P(c, -70, -8), win(t, 186.5, 189.8), { size: 32 }); chip(ctx, 'ENDLESS FOREST', ...P(c, -66, 1), win(t, 187.23, 189.8), { size: 32 });
    chip(ctx, 'ROADS = A BATTLE AGAINST NATURE', W / 2, 200, win(t, 188.31, 191.5), { size: 40 });
    goldLabel(ctx, 'MANAUS', ...P(c, -60.02, -2.2), 56, win(t, 191.9, 202.0)); chip(ctx, '2 MILLION PEOPLE', W / 2, 200, win(t, 192.83, 194.6), { size: 40 });
    chip(ctx, 'NO FULLY PAVED ROAD SOUTH', W / 2, 200, win(t, 195.26, 197.9), { size: 40 }); chip(ctx, 'BR-319: STILL LARGELY UNPAVED', ...P(c, -63, -7.2), win(t, 195.6, 201.9), { size: 28 });
    chip(ctx, 'IT ALL ARRIVES BY RIVER', W / 2, 200, win(t, 200.29, 202.0), { size: 42 }); }
  // ---------- 202.4–219.8: the jackpots (night world)
  if (t > 202.3 && t < 220.0) { const k = clamp((t - 202.42) / 0.3) * (t > 219.6 ? 1 - clamp((t - 219.6) / 0.3) : 1), c = cam(30, 25, 5.8);
    ctx.save(); ctx.globalAlpha = k; drawMap(ctx, c); night(ctx, 1); mapLights(ctx, c, 1); ctx.restore(); wallRow(ctx, t, 0, k * (1 - clamp((t - 203.5) / 0.6)));
    [[95, 64, 0], [10, 23, 1], [88, 33, 2], [-62, -5, 3]].forEach(([lo, la, i]) => { const [x, y] = P(c, lo, la); emojiDisc(ctx, WALLS[i][1], x, y, 44, (1 - clamp((t - 203.5) / 0.6)) * k, WALLS[i][2]); });
    chip(ctx, 'THE MAP SUDDENLY MAKES SENSE', W / 2, 140, win(t, 204.16, 207.2), { size: 42 }); styledText(ctx, 'THE GEOGRAPHIC JACKPOTS', W / 2, 140, 70, { k: win(t, 207.34, 211.5), fill: C.yellow, stroke: C.goldDark, rot: -2 });
    for (const [n, lo, la, t0] of [["EUROPE'S MILD PLAINS", 12, 50, 208.71], ['US MIDWEST & COASTS', -90, 40, 210.03]]) { const [x, y] = P(c, lo, la); ring(ctx, x, y, 60, t, C.gold); chip(ctx, n, x, y + 70, win(t, t0, 219.4), { size: 30 }); }
    drawCircle(ctx, c, clamp((t - 211.66) / 1.2), t);
    for (const [n, lo, la, t0] of [['MONSOON RAINS', 82, 14, 213.66], ['HIMALAYAN RIVERS', 85, 30, 214.58], ['RICE', 108, 22, 215.58]]) chip(ctx, n, ...P(c, lo, la), win(t, t0, 219.4), { size: 28 });
    chip(ctx, 'MORE PEOPLE THAN THE REST OF THE PLANET', W / 2, 140, win(t, 216.01, 219.4), { size: 40 }); }
  // ---------- 219.8–253.6: the twist — smashing through the walls, and the bill
  if (t > 219.7 && t < 228.6) { const k = clamp((t - 219.75) / 0.3) * (t > 228.3 ? 1 - clamp((t - 228.3) / 0.3) : 1); cutWorld(ctx, k, 'blueprint', t);
    styledText(ctx, 'THE TWIST', W / 2, 200, 110, { k: win(t, 220.57, 228.2), fill: C.yellow, stroke: C.goldDark, rot: -3 });
    WALLS.forEach(([n, e, col], i) => { const x = 330 + i * 420, kk = pop(t - 221.4 - i * 0.12) * k, sm = clamp((t - 226.33 - i * 0.12) / 0.4); if (kk <= 0) return;
      if (sm < 1) { brickWall(ctx, x, 700, 300 * (1 - sm * 0.3), 220, kk, col, clamp((t - 223.53) / 0.6)); } else { const r = rnd(i + 3); for (let j = 0; j < 8; j++) { ctx.save(); ctx.globalAlpha = k * (1 - clamp((t - 226.7) / 1.2)); ctx.fillStyle = col; ctx.translate(x + (r() - 0.5) * 300, 700 - r() * 80 + (t - 226.5) * 200 * r()); ctx.rotate(r() * 3); ctx.fillRect(-30, -15, 60, 30); ctx.restore(); } }
      emojiDisc(ctx, e, x, 400, 50, kk, col); });
    chip(ctx, 'UNBREAKABLE FOR THOUSANDS OF YEARS', W / 2, 900 - 50, win(t, 221.38, 224.4), { size: 40 }); chip(ctx, 'THE LAST CENTURY: SMASHED', W / 2, 850, win(t, 224.49, 228.2), { size: 42, stroke: '#FF7A59' }); }
  if (t > 228.3 && t < 242.7) { const k = clamp((t - 228.43) / 0.3) * (t > 242.4 ? 1 - clamp((t - 242.4) / 0.3) : 1), cD = cam(-40, 30, 5.6), cR = cam(90, 70, 6.5, W / 2, 620), c = t < 234.6 ? cD : camLerp(cD, cR, easeIO((t - 234.64) / 1.2));
    ctx.save(); ctx.globalAlpha = k; drawMap(ctx, c);
    if (t < 236) for (const [n, lo, la, t0] of [['PHOENIX', -112.1, 33.45, 232.71], ['LAS VEGAS', -115.1, 36.2, 233.24], ['RIYADH', 46.7, 24.7, 233.98]]) { const [x, y] = P(c, lo, la); cityIcon(ctx, x, y, 1.0, pop(t - t0)); chip(ctx, n, x, y + 40, win(t, t0, 235.4), { size: 26 }); emojiDisc(ctx, '❄️', x + 50, y - 60, 24, pop(t - 228.68), '#7FD3FF'); }
    if (t > 235) { const ice = 1 - 0.6 * clamp((t - 235.14) / 3); ctx.fillStyle = `rgba(230,245,250,${0.7 * ice})`; const [, y80] = P(c, 0, 76); ctx.fillRect(0, 0, W, y80);
      for (const route of [[[-170, 71], [-140, 70.5], [-120, 72], [-100, 74], [-80, 74], [-62, 70]], [[30, 70], [55, 73], [80, 74.5], [105, 77], [130, 73], [160, 70], [180, 68]]]) { const sp = route.map(p => P(c, p[0], p[1])), pk = clamp((t - 236.54) / 2.5), pth = partial(sp, pk); if (!pth) continue; ctx.strokeStyle = '#25E3FF'; ctx.lineWidth = 6; ctx.setLineDash([16, 10]); ctx.stroke(pth); ctx.setLineDash([]); const q = pointAlong(sp, pk); topShip(ctx, q[0], q[1], 70, Math.atan2(sp[1][1] - sp[0][1], sp[1][0] - sp[0][0]) * 0, {}); } }
    ctx.restore();
    chip(ctx, '❄️ AIR CONDITIONING + 🚰 GIANT PIPELINES', W / 2, 140, win(t, 228.54, 232.4), { size: 38 }); chip(ctx, 'DESERTS → BOOMING CITIES', W / 2, 140, win(t, 232.5, 234.5), { size: 42 });
    chip(ctx, 'WARMING OPENS ARCTIC SHIPPING ROUTES', W / 2, 140, win(t, 235.14, 240.2), { size: 40 }); chip(ctx, 'ONCE LOCKED IN ICE YEAR-ROUND', W / 2, 140, win(t, 239.84, 242.2), { size: 40 }); }
  if (t > 242.4 && t < 253.8) { const k = clamp((t - 242.5) / 0.3) * (t > 253.5 ? 1 - clamp((t - 253.5) / 0.3) : 1); cutWorld(ctx, k, 'blueprint', t);
    if (k > 0) { // the bill: a receipt printing, then the river gauge and the rising sea
      const rp = clamp((t - 243.79) / 1.0); ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; const rh = 380 * rp; ctx.fillRect(160, 260, 300, rh); ctx.strokeRect(160, 260, 300, rh);
      setFont(ctx, 'Montserrat', 28); ctx.fillStyle = C.ink; ctx.textAlign = 'left'; if (rp > 0.3) ctx.fillText('GEOGRAPHY', 190, 310); if (rp > 0.5) ctx.fillText('WATER ........ $$$', 190, 380); if (rp > 0.7) ctx.fillText('SEAS ........ $$$', 190, 440); if (rp > 0.9) ctx.fillText('TOTAL: DUE', 190, 540);
      const lvl = 1 - 0.55 * clamp((t - 247.54) / 1.6); ctx.fillStyle = '#123A46'; ctx.fillRect(760, 280, 120, 420); ctx.fillStyle = '#3FA9E0'; ctx.fillRect(760, 280 + 420 * (1 - lvl), 120, 420 * lvl); ctx.strokeStyle = '#FFFFFF'; ctx.strokeRect(760, 280, 120, 420);
      ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'center'; ctx.fillText('COLORADO RIVER', 820, 750);
      const sea = clamp((t - 249.11) / 2.4); for (const [x, n] of [[1280, 'MIAMI'], [1620, 'SYDNEY']]) { cityIcon(ctx, x, 680, 2.4, pop(t - 249.3)); ctx.fillStyle = 'rgba(63,169,224,0.85)'; ctx.fillRect(x - 130, 680 - 40 * sea, 260, 40 * sea + 20); ctx.fillStyle = '#FFFFFF'; ctx.fillText(n, x, 750); } ctx.restore(); }
    styledText(ctx, 'GEOGRAPHY ALWAYS SENDS A BILL', W / 2, 160, 66, { k: win(t, 242.73, 253.3), fill: C.yellow, stroke: C.goldDark, rot: -2 }); chip(ctx, 'SHRINKING', 820, 840, win(t, 247.54, 253.3), { size: 32, stroke: '#FF7A59' }); chip(ctx, 'RISING SEAS', 1450, 840, win(t, 251.43, 253.3), { size: 32, stroke: '#FF7A59' }); }
  // ---------- 253.6–274.05: the quiet planet, the 4 walls, the question, the end card
  if (t > 253.5) { starfield(ctx, t); globe(ctx, t, { l0: lerp(-30, 60, clamp((t - 253.6) / 20)), p0: 18, k: clamp((t - 253.64) / 0.4), lights: 1 });
    styledText(ctx, 'WILD. QUIET. EMPTY.', W / 2, 120, 84, { k: win(t, 256.35, 259.3), fill: '#FFFFFF', stroke: C.ink, rot: -2 });
    if (t > 259.4) { dim(ctx, 0.55 * clamp((t - 259.47) / 0.4)); WALLS.forEach(([n, e, col], i) => { const x = 390 + i * 380, t0 = [262.6, 263.21, 263.93, 264.83][i]; emojiDisc(ctx, e, x, 330, 76, pop(t - t0), col); styledText(ctx, ['ICE', 'DESERT', 'HIGH MOUNTAINS', 'DEEP JUNGLE'][i], x, 440, 34, { k: pop(t - t0 - 0.1), fill: col, stroke: C.ink }); }); }
    if (t > 268.0) { const k = clamp((t - 268.05) / 0.4); ctx.save(); ctx.globalAlpha = 0.6 * k; ctx.fillStyle = '#071318'; ctx.fillRect(0, 0, W, H); ctx.restore(); title(ctx, '95% OF US · 10% OF THE LAND', 190, pop(t - 268.1), 96); seal(ctx, 1700, 860, pop(t - 268.7));
      chip(ctx, '🔔 SUBSCRIBE FOR MORE MAP STORIES', W / 2, 860, pop(t - 269.1), { size: 40, bg: '#E62117', fill: '#FFFFFF', stroke: '#7A0C08' }); }
  }
  flash(ctx, clamp((t - 9.0) / 0.35)); flash(ctx, clamp((t - 226.33) / 0.35));
}
const QUESTION = 'WHICH OF THESE 4 WALLS WOULD YOU LIVE BEHIND? 👇';
function vignette(ctx) { const g = ctx.createRadialGradient(W / 2, H * .5, H * .45, W / 2, H * .5, H * .95); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.42)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
const NOSUBS = new URLSearchParams(location.search).has('nosubs');
function drawText(ctx, t) { if (NOSUBS) return; for (const [t0, t1, txt] of CAPTIONS) { const k = win(t, t0, t1, .2, .14); if (k > 0) styledText(ctx, txt, W / 2, CAPTION.y + 80, CAPTION.size, { k, shadow: CAPTION.shadow, maxW: 1700 }); } }
function renderAtOld(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  scene(ctx, t); vignette(ctx); if (t < 268.05) drawText(ctx, t);
  if (t > 265.9) { const y = t < 268.05 ? 720 : lerp(720, 560, easeIO((t - 268.05) / 0.5)); styledText(ctx, QUESTION, W / 2, y, 56, { k: pop(t - 265.9), fill: C.yellow, stroke: C.goldDark, rot: -2, maxW: 1800 }); }
  ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = ctx.createPattern(NOISE_FINE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
}
window.renderAt = renderAt; window.READY = false;
loadAssets().then(() => {
  window.READY = true; if (new URLSearchParams(location.search).has('render')) return;
  const ctl = document.getElementById('ctl'), bar = document.getElementById('bar'), btn = document.getElementById('play');
  ctl.style.display = 'flex'; let playing = false, t = 0, last = 0;
  const draw = () => { renderAt(t); bar.value = t; };
  btn.onclick = () => { playing = !playing; btn.textContent = playing ? '❚❚' : '▶'; last = performance.now(); };
  bar.max = DURATION; bar.oninput = () => { t = +bar.value; draw(); };
  const tick = now => { if (playing) { t += (now - last) / 1000; if (t >= DURATION) t = 0; last = now; draw(); } requestAnimationFrame(tick); };
  requestAnimationFrame(tick); draw();
});

// ================================================================== v2: story beats (Klondike, Coober Pedy, La Rinconada, Fordlândia, Phoenix)
// Reused beats map onto the original storyboard clock (same audio clip ⇒ pure offset); new beats draw their own scenes.
const NB = [ // [beat, start, end, offset to old clock or null for a new scene, clamp]
  [1, 0, 8.53, 0], [2, 8.53, 19.22, 0], [3, 19.22, 34.51, 0], [4, 34.51, 47.45, 0], [5, 47.45, 58.57, null], [6, 58.57, 64.59, -11.12], [7, 64.59, 76.56, -11.12],
  [8, 76.56, 93.66, null], [9, 93.66, 109.13, null], [10, 109.13, 119.3, -29.542], [11, 119.3, 126.55, -29.56], [12, 126.55, 141.87, -29.57], [13, 141.87, 152.12, -29.57, 121.3],
  [14, 152.12, 155.76, null], [15, 155.76, 169.28, null], [16, 169.28, 174.69, null], [17, 174.69, 182.7, -48.27], [18, 182.7, 195.25, -48.28, 145.9], [19, 195.25, 211.11, -43.97],
  [20, 211.11, 225.2, null], [21, 225.2, 234.02, null], [22, 234.02, 242.13, -66.87], [23, 242.13, 258.57, -66.87], [24, 258.57, 272.58, null], [25, 272.58, 288.47, null],
  [26, 288.47, 305.8, -86.05], [27, 305.8, 312.84, null], [28, 312.84, 331.29, null], [29, 331.29, 342.43, -88.79], [30, 342.43, 350.28, null], [31, 350.28, 365.88, null]];
function beatAt(t) { for (const b of NB) if (t < b[2]) return b; return NB[NB.length - 1]; }
function houseIcon(ctx, x, y, s, k, col = '#F4F1EA', roof = '#B5523B') { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.fillRect(-16, -22, 32, 22); ctx.strokeRect(-16, -22, 32, 22);
  ctx.fillStyle = roof; ctx.beginPath(); ctx.moveTo(-20, -22); ctx.lineTo(0, -38); ctx.lineTo(20, -22); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
function thermo(ctx, x, y, h, frac, label, k, col = '#FF4D5E') { if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k); ctx.fillStyle = '#F4F1EA'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(x - 18, y - h, 36, h, 18); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y + 14, 30, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y + 14, 22, 0, 7); ctx.fill(); ctx.fillRect(x - 9, y - h * frac, 18, h * frac + 10); ctx.restore(); styledText(ctx, label, x, y - h - 40, 40, { k, fill: col, stroke: C.ink }); }
function meter(ctx, x, y, w, h, frac, label, k) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k); ctx.fillStyle = 'rgba(11,13,18,0.85)'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.fillRect(x, y - h, w, h); ctx.strokeRect(x, y - h, w, h);
  ctx.fillStyle = frac > 0.6 ? '#5BBF5B' : '#F4A300'; ctx.fillRect(x + 6, y - 6 - (h - 12) * frac, w - 12, (h - 12) * frac); ctx.restore(); styledText(ctx, label, x + w / 2, y - h - 36, 34, { k, fill: '#FFFFFF', stroke: C.ink }); styledText(ctx, `${Math.round(frac * 100)}%`, x + w / 2, y + 40, 40, { k, fill: C.yellow, stroke: C.goldDark }); }
function acUnit(ctx, x, y, s, k, t) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#DDE3E6'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-160, -110, 320, 220, 20); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#9AA6AC'; ctx.beginPath(); ctx.arc(-40, 0, 80, 0, 7); ctx.fill(); ctx.stroke(); ctx.save(); ctx.translate(-40, 0); ctx.rotate(t * 8); ctx.fillStyle = '#5A666C'; for (let i = 0; i < 3; i++) { ctx.rotate(2.094); ctx.beginPath(); ctx.ellipse(0, -38, 16, 36, 0, 0, 7); ctx.fill(); } ctx.restore();
  for (let i = 0; i < 6; i++) { ctx.fillStyle = '#7FD3FF'; ctx.fillRect(70, -80 + i * 28, 70, 10); } ctx.restore(); }
function walkers(ctx, sp, t, k, n = 26) { if (k <= 0) return; for (let i = 0; i < n; i++) { const u = ((t * 0.08 + i / n) % 1) * clamp(k * 1.2); const q = pointAlong(sp, u); ctx.fillStyle = '#FFE7A0'; ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.arc(q[0], q[1], 5, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
const KLON = { sea: [[-122.33, 47.6], [-124.5, 49.5], [-128.5, 52.5], [-132.5, 55.5], [-135.31, 59.45]], land: [[-135.31, 59.45], [-135.2, 60.2], [-135.9, 61.3], [-137.5, 62.6], [-139.43, 64.06]] };
function newScene(ctx, t, b) {
  const n = b[0], k = clamp((t - b[1]) / 0.3) * (t > b[2] - 0.3 ? clamp((b[2] - t) / 0.3) : 1);
  // ---------- 5: let's try to move into the empty 90%
  if (n === 5) { const c = cam(15, 22, 5.6); ctx.save(); ctx.globalAlpha = k; drawMap(ctx, c); night(ctx, 0.55); mapLights(ctx, c, 0.9); ctx.restore();
    [[95, 64], [10, 23], [88, 33], [-62, -5]].forEach(([lo, la], i) => { const [x, y] = P(c, lo, la); emojiDisc(ctx, WALLS[i][1], x, y, 46, pop(t - 53.14 - i * 0.15) * k, WALLS[i][2]); chip(ctx, ['⛏️ TRIED', '🏠 TRIED', '⛏️ TRIED', '🏭 TRIED'][i], x, y + 72, pop(t - 55.86 - i * 0.2) * k, { size: 26, stroke: '#7CFC9A' }); });
    chip(ctx, "LET'S TRY SOMETHING", W / 2, 140, win(t, 47.6, 48.9), { size: 44 }); chip(ctx, 'LEAVE THE CROWDED 10%…', W / 2, 140, win(t, 48.99, 51.0), { size: 44 });
    styledText(ctx, '…MOVE INTO THE EMPTY 90%', W / 2, 140, 72, { k: win(t, 51.07, 53.0), fill: C.yellow, stroke: C.goldDark, rot: -2 });
    if (t > 51.3) { const a = P(c, 10, 48), z = P(c, 95, 62), u = easeIO((t - 51.36) / 1.5); styledText(ctx, '🚚', lerp(a[0], z[0], u), lerp(a[1], z[1], u) - 10, 70, { k: k * (1 - clamp((t - 53.6) / 0.4)), shadow: 0 }); }
    styledText(ctx, '4 WALLS · 4 PLACES TO TRY', W / 2, 140, 66, { k: win(t, 53.14, 55.4), fill: '#FFFFFF', stroke: C.ink, rot: -2 }); chip(ctx, 'PEOPLE HAVE TRIED EVERY SINGLE ONE', W / 2, 140, win(t, 55.45, 58.3), { size: 42 }); }
  // ---------- 8–9: the Klondike gold rush, then the cold wins
  if (n === 8 || n === 9) { const c = cam(-131, 57.0, 16.5, W / 2 + 180, 600); ctx.save(); ctx.globalAlpha = k; drawMap(ctx, c); fillKeyC(ctx, c, 'can', '#C9D7C9', 1, C.coast); fillKeyC(ctx, c, 'usa', C.land, 1, C.coast);
      const frost = n === 9 ? clamp((t - 94.43) / 1.2) : 0; if (frost > 0) fillKeyC(ctx, c, 'can', '#E8F6FB', 0.85 * frost, '#FFFFFF');
      const sea = KLON.sea.map(p => P(c, p[0], p[1])), land = KLON.land.map(p => P(c, p[0], p[1])), rk = n === 8 ? clamp((t - 82.85) / 2.2) : 1;
      const p1 = partial(sea, clamp(rk * 2)), p2 = partial(land, clamp(rk * 2 - 1)); ctx.lineWidth = 6; ctx.setLineDash([14, 10]); ctx.strokeStyle = '#7FD3FF'; if (p1) ctx.stroke(p1); ctx.strokeStyle = n === 9 && t > 97.0 ? '#8A6A4A' : C.gold; if (p2) ctx.stroke(p2); ctx.setLineDash([]);
      if (n === 8 && t > 83.0) walkers(ctx, [...sea, ...land.slice(1)], t, clamp((t - 83.0) / 1.0) * (t < 85.5 ? 1 : 0.4), t < 85.5 ? 40 : 14);
      if (n === 9 && t > 97.0) { ctx.strokeStyle = '#141416'; ctx.lineWidth = 5; land.slice(1).forEach(([x, y], i) => { const kk = clamp((t - 97.05 - i * 0.1) / 0.3); if (kk <= 0) return; ctx.beginPath(); ctx.moveTo(x - 18, y - 10); ctx.lineTo(x - 4, y + 4); ctx.lineTo(x + 6, y - 6); ctx.lineTo(x + 18, y + 10); ctx.stroke(); }); }
      ctx.restore(); wallRow(ctx, t, 1, k);
      const [dx, dy] = P(c, -139.43, 64.06), grow = n === 8 ? easeOut((t - 87.75) / 2.5) : 1 - easeIO((t - 102.54) / 1.6), sink = n === 9 ? clamp((t - 97.9) / 0.8) : 0;
      if (n === 8 && t < 82.6) for (let i = 0; i < 6; i++) { const a = i * 1.05 + t; styledText(ctx, '🪙', dx + Math.cos(a) * 70, dy + Math.sin(a) * 46 - 20, 46, { k: k * pop(t - 77.88 - i * 0.08), shadow: 0 }); }
      if (grow > 0.02) { ctx.save(); ctx.translate(dx, dy); ctx.rotate(0.12 * sink); for (let i = 0; i < 7; i++) houseIcon(ctx, (i - 3) * 30 * (0.5 + grow), 10 + (i % 2) * 14 + 22 * sink, 1.4, clamp(grow * 7 - i)); ctx.restore(); }
      chip(ctx, 'DAWSON CITY', dx, dy + 74, win(t, 88.4, 108.9), { size: 30 }); chip(ctx, 'SEATTLE', ...P(c, -122.33, 46.4), win(t, 82.9, 89.2), { size: 28 }); chip(ctx, 'SKAGWAY', ...P(c, -133.0, 59.0), win(t, 83.6, 89.2), { size: 28 });
      if (n === 8) { stamp(ctx, '1896', 1600, 300, t, 76.78, { size: 100, color: '#C9A227', rot: -6, until: 82.4 }); goldLabel(ctx, 'THE YUKON', ...P(c, -136, 63.0), 56, win(t, 79.66, 82.6));
        styledText(ctx, 'THE BIGGEST GOLD RUSH IN HISTORY', W / 2, 880, 64, { k: win(t, 80.49, 82.7), fill: C.yellow, stroke: C.goldDark, rot: -2 });
        odometer(ctx, t, 83.01, 1.4, 0, 100000, (v, u) => u < 1 ? `${fmt(v)}` : '~100,000 SET OUT', W / 2, 880, 70, { k: t < 85.3 ? 1 : popOut(85.5 - t) });
        styledText(ctx, 'ONLY ~30,000–40,000 MADE IT', W / 2, 880, 64, { k: win(t, 85.5, 87.6), fill: '#FFFFFF', stroke: C.ink, rot: -2 });
        odometer(ctx, t, 89.4, 1.4, 0, 30000, (v, u) => u < 1 ? `DAWSON CITY: ${fmt(v)}` : 'DAWSON CITY: ~30,000', W / 2, 880, 66, { k: t < 93.4 ? 1 : popOut(93.6 - t) });
        person(ctx, 'canada', 1700, 1000, 240, { k: win(t, 84.3, 93.4) }); }
      else { styledText(ctx, 'THEN THE COLD WON', W / 2, 880, 80, { k: win(t, 93.77, 96.2), fill: '#BFE6F5', stroke: '#1E4D5C', rot: -2 });
        chip(ctx, '🧊 PERMAFROST', ...P(c, -128, 63.5), win(t, 96.36, 102.4), { size: 32 }); chip(ctx, 'CRACKED ROADS', W / 2, 880, win(t, 97.05, 97.85), { size: 38 }); chip(ctx, 'SINKING BUILDINGS', W / 2, 880, win(t, 97.9, 98.9), { size: 38 });
        chip(ctx, 'SHORT SUMMERS · BRUTAL WINTERS', W / 2, 880, win(t, 98.97, 101.0), { size: 38 }); chip(ctx, '🌱 ALMOST NOTHING GROWS', W / 2, 880, win(t, 101.09, 102.5), { size: 38 });
        styledText(ctx, 'WITHIN A FEW YEARS… GONE', W / 2, 880, 70, { k: win(t, 102.54, 104.6), fill: '#FF7A59', stroke: C.ink, rot: -2 });
        odometer(ctx, t, 104.9, 1.6, 30000, 1600, (v, u) => u < 1 ? `${fmt(v)}` : 'TODAY: ~1,600 PEOPLE', W / 2, 880, 70, { k: t < 108.8 ? 1 : popOut(109.0 - t) }); } }
  // ---------- 14–16: Coober Pedy — living under the desert
  if (n === 14) { scene(ctx, 121.3); const c = cam(134, -27, 24, W / 2, 580), [x, y] = P(c, 134, -25); ring(ctx, x, y, 80, t, '#FF7A59'); chip(ctx, 'WHAT ABOUT THE MIDDLE?', W / 2, 200, win(t, 152.23, 155.6), { size: 46, stroke: '#FF7A59' }); }
  if (n === 15 || n === 16) {
    if (n === 15 && t < 158.1) { scene(ctx, 121.3); const c = cam(134, -27, 24, W / 2, 580), [x, y] = P(c, 134.75, -29.01); cityIcon(ctx, x, y, 1.3, pop(t - 155.87)); goldLabel(ctx, 'COOBER PEDY', x, y + 50, 56, win(t, 156.05, 158.0)); chip(ctx, 'OPAL-MINING TOWN', x, y + 115, win(t, 157.02, 158.0), { size: 30 }); }
    const kc = n === 15 ? clamp((t - 158.0) / 0.4) : 1;
    if (kc > 0) { ctx.save(); ctx.globalAlpha = kc * (n === 16 ? (t > 174.4 ? clamp((174.69 - t) / 0.3) : 1) : 1);
      const sky = ctx.createLinearGradient(0, 0, 0, 430); sky.addColorStop(0, '#F28C38'); sky.addColorStop(1, '#F6C46B'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, 430);
      ctx.fillStyle = '#C2502E'; ctx.fillRect(0, 430, W, H - 430); ctx.fillStyle = '#9C3F24'; for (let i = 0; i < 6; i++) ctx.fillRect(0, 520 + i * 95, W, 6);
      for (let i = 0; i < 5; i++) { const x = 180 + i * 380; ctx.fillStyle = '#D9B48A'; ctx.beginPath(); ctx.arc(x, 432, 50, Math.PI, 0); ctx.fill(); }
      // dugouts
      const rooms = [[330, 650, 'HOME 🛋️', 163.56], [860, 720, 'CHURCH ⛪', 164.01], [1390, 650, 'HOTEL 🛏️', 164.7]];
      for (const [x, y, lab, t0] of rooms) { const kk = n === 16 ? 1 : pop(t - t0 + 2.0 * 0); const rk = n === 16 ? 1 : clamp((t - 162.44) / 0.6); if (rk <= 0) continue;
        ctx.fillStyle = '#F2D8B0'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(x - 190 * rk, y - 90, 380 * rk, 180, 60); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#7A4A2A'; ctx.fillRect(x - 8, 432, 16, y - 90 - 432); setFont(ctx, 'Montserrat', 40); ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; if ((n === 16) || t > t0) ctx.fillText(lab, x, y); }
      setFont(ctx, 'Montserrat', 120); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('☀️', 1700, 150); ctx.restore();
      thermo(ctx, 140, 380, 230, n === 15 ? clamp((t - 158.7) / 1.5) : 1, '100°F+', kc * win(t, 158.7, 174.4));
      if (n === 15 && t > 166.5) thermo(ctx, 1740, 900, 160, 0.45, '~75°F BELOW', win(t, 166.53, 169.2), '#3FA9E0');
      chip(ctx, 'ABOUT HALF THE TOWN MOVED UNDERGROUND', W / 2, 250, win(t, 161.19, 166.4), { size: 40 }); chip(ctx, 'STAYS COOL ALL YEAR', W / 2, 250, win(t, 166.53, 169.2), { size: 44, stroke: '#3FA9E0' });
      if (n === 16) { styledText(ctx, "YOU DON'T LIVE ON THE DESERT…", W / 2, 250, 70, { k: win(t, 169.39, 172.5), fill: '#FFFFFF', stroke: C.ink, rot: -2 }); styledText(ctx, '…YOU LIVE UNDER IT', W / 2, 250, 84, { k: win(t, 172.55, 174.5), fill: C.yellow, stroke: C.goldDark, rot: -3 }); person(ctx, 'aus_cheer', 600, 760, 170, { k: pop(t - 170.0) }); }
      wallRow(ctx, t, 2, kc); } }
  // ---------- 20–21: La Rinconada — the highest town on Earth
  if (n === 20 || n === 21) { const cA = cam(-71, -15, 18, W / 2, 560), cR = cam(-69.45, -14.63, 70, W / 2, 600), z = n === 20 ? easeIO((t - 213.65) / 1.4) : 1, c = camLerp(cA, cR, z);
    ctx.save(); ctx.globalAlpha = k; drawMap(ctx, c); { const r = rnd(21); for (let i = 0; i < 22; i++) { const lo = -72.5 + r() * 6, la = -18 + r() * 7.5; if (Math.hypot(lo + 69.45, la + 14.63) < 0.9) continue; mountainIcon(ctx, ...P(c, lo, la), 0.9 + z * 0.5, 1); } } ctx.restore(); wallRow(ctx, t, 3, k);
    const [rx, ry] = P(c, -69.45, -14.63); cityIcon(ctx, rx, ry, 1.6, n === 20 ? pop(t - 214.99) : 1, '#C9CCD2');
    if (n === 20) { chip(ctx, 'SOME PEOPLE CLIMB RIGHT UP THE WALL', W / 2, 200, win(t, 211.22, 213.6), { size: 40 }); goldLabel(ctx, 'LA RINCONADA, PERU', rx, ry + 70, 56, win(t, 215.0, 225.0)); chip(ctx, 'THE HIGHEST TOWN ON EARTH', W / 2, 200, win(t, 215.92, 217.5), { size: 44 });
      odometer(ctx, t, 217.65, 1.5, 0, 16700, (v, u) => u < 1 ? `${fmt(v)} FT` : '~16,700 FT (5,100 M)', W / 2, 200, 70, { k: t < 219.5 ? 1 : popOut(219.7 - t) });
      chip(ctx, '⛏️ TENS OF THOUSANDS OF GOLD MINERS', W / 2, 200, win(t, 219.64, 221.6), { size: 40 }); chip(ctx, 'HALF THE OXYGEN OF THE COAST', W / 2, 200, win(t, 222.35, 225.0), { size: 40 });
      meter(ctx, 1640, 820, 110, 380, 1 - 0.5 * clamp((t - 221.69) / 1.6), 'OXYGEN', win(t, 221.4, 225.0)); }
    else { meter(ctx, 1640, 820, 110, 380, 0.5 + 0.03 * Math.sin(t * 5), 'OXYGEN', win(t, 225.2, 233.8));
      chip(ctx, 'NO PROPER ROADS', W / 2, 200, win(t, 225.31, 226.1), { size: 42 }); chip(ctx, '❄️ FREEZING NIGHTS', W / 2, 200, win(t, 226.21, 227.2), { size: 42 }); chip(ctx, '😮‍💨 EVERY BREATH A STRUGGLE', W / 2, 200, win(t, 227.35, 228.7), { size: 42 });
      styledText(ctx, 'THEY STAY FOR ONE REASON…', W / 2, 200, 66, { k: win(t, 228.78, 230.2), fill: '#FFFFFF', stroke: C.ink, rot: -2 }); styledText(ctx, 'GOLD ✨', W / 2, 200, 110, { k: win(t, 230.28, 233.8), fill: C.yellow, stroke: C.goldDark, rot: -3 });
      if (t > 230.3) for (let i = 0; i < 8; i++) { const a = i * 0.8 + t; styledText(ctx, '🪙', rx + Math.cos(a) * 110, ry - 40 + Math.sin(a) * 60, 46, { k: pop(t - 230.3 - i * 0.06) * k, shadow: 0 }); }
      chip(ctx, 'WITHOUT IT, NOBODY WOULD LIVE THIS HIGH', W / 2, 920 - 40, win(t, 230.98, 233.8), { size: 36 }); } }
  // ---------- 24–25: Fordlândia
  if (n === 24 || n === 25) { const cS = cam(-60, -8, 13, W / 2, 560), cF = cam(-55.3, -3.9, 60, W / 2, 600), z = n === 24 ? easeIO((t - 263.13) / 1.2) : 1, c = camLerp(cS, cF, z);
    ctx.save(); ctx.globalAlpha = k; drawMap(ctx, c); fillKeyC(ctx, c, 'amazon', '#2E7D32', 0.75, '#1B4D1F'); ctx.restore(); wallRow(ctx, t, 4, k);
    const [fx, fy] = P(c, -55.5, -3.83), town = n === 24 ? clamp((t - 263.67) / 3.0) : 1, blight = n === 25 ? clamp((t - 274.33) / 3.2) : 0, jungle = n === 25 ? clamp((t - 281.5) / 4.5) : 0;
    if (z > 0.5) { for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const tk = n === 24 ? pop(t - 266.35 - (r * 9 + i) * 0.02) : 1; treeIcon(ctx, fx + 160 + i * 42, fy - 120 + r * 50, 1.3, tk); if (blight > 0) { ctx.save(); ctx.globalAlpha = blight * 0.85; ctx.fillStyle = '#7A5A2A'; ctx.beginPath(); ctx.arc(fx + 160 + i * 42, fy - 120 + r * 50 - 20, 22, 0, 7); ctx.fill(); ctx.restore(); } }
      for (let i = 0; i < 8; i++) houseIcon(ctx, fx - 260 + (i % 4) * 70, fy - 60 + Math.floor(i / 4) * 70, 1.6, clamp(town * 8 - i), '#F4F1EA', '#3C5A99');
      if (town > 0.6 || n === 25) { styledText(ctx, '🏥', fx - 300, fy + 110, 60, { k: n === 24 ? pop(t - 268.39) : 1, shadow: 0 }); styledText(ctx, '⛳', fx - 120, fy + 120, 60, { k: n === 24 ? pop(t - 269.2) : 1, shadow: 0 }); }
      if (jungle > 0) { const r = rnd(3); for (let i = 0; i < 30; i++) treeIcon(ctx, fx - 330 + r() * 360, fy - 110 + r() * 260, 1.5, clamp(jungle * 30 - i)); }
      if (n === 25 && t > 277.5) for (let i = 0; i < 7; i++) styledText(ctx, '🐛', fx + 170 + (i * 53) % 340, fy - 140 + (i * 37) % 120 + Math.sin(t * 6 + i) * 6, 36, { k: win(t, 277.62, 280.5), shadow: 0 }); }
    if (n === 24) { stamp(ctx, '1928', 1600, 300, t, 258.76, { size: 100, color: '#3C5A99', rot: -6, until: 263.0 }); chip(ctx, 'THE RICHEST CAR MAKER IN THE WORLD', W / 2, 200, win(t, 259.7, 263.0), { size: 40 });
      chip(ctx, '🚗 HENRY FORD', W / 2, 200, win(t, 263.13, 266.2), { size: 44 }); chip(ctx, 'RUBBER FOR HIS TIRES', fx + 330, fy + 30, win(t, 266.35, 272.3), { size: 30 });
      chip(ctx, 'HOUSES · A HOSPITAL · EVEN A GOLF COURSE', W / 2, 200, win(t, 267.7, 270.3), { size: 40 }); goldLabel(ctx, 'FORDLÂNDIA', fx - 150, fy + 210, 70, win(t, 270.51, 272.4)); }
    else { styledText(ctx, 'THE JUNGLE HAD OTHER PLANS', W / 2, 200, 70, { k: win(t, 272.69, 274.2), fill: '#7CFC9A', stroke: '#1B4D1F', rot: -2 }); chip(ctx, 'BLIGHT + INSECTS', W / 2, 200, win(t, 276.42, 278.3), { size: 42 });
      stamp(ctx, 'WORKERS RIOT', W / 2, 520, t, 278.74, { size: 80, until: 280.6 }); chip(ctx, 'FORD NEVER EVEN VISITED', W / 2, 200, win(t, 280.74, 282.0), { size: 42 });
      chip(ctx, '💸 MILLIONS OF DOLLARS POURED IN', W / 2, 200, win(t, 283.21, 285.4), { size: 40 }); styledText(ctx, 'SOLD IN 1945 FOR A TINY FRACTION', W / 2, 200, 62, { k: win(t, 285.51, 288.3), fill: C.yellow, stroke: C.goldDark, rot: -2 }); } }
  // ---------- 27–28: the twist — the air conditioner, and Phoenix
  if (n === 27) { cutWorld(ctx, k, 'blueprint', t); WALLS.forEach(([nm, e, col], i) => brickWall(ctx, 330 + i * 420, 860, 220, 140, k * 0.8, col, clamp((t - 308.52) / 0.6)));
    styledText(ctx, 'THE TWIST', W / 2, 160, 100, { k: win(t, 306.09, 307.2), fill: C.yellow, stroke: C.goldDark, rot: -3 }); chip(ctx, 'ONE MACHINE BROKE MORE WALLS THAN ANY GOLD RUSH', W / 2, 160, win(t, 307.28, 310.5), { size: 38 });
    acUnit(ctx, W / 2, 470, 1.2, pop(t - 309.6) * k, t); styledText(ctx, 'THE AIR CONDITIONER', W / 2, 160, 84, { k: win(t, 310.68, 312.6), fill: '#7FD3FF', stroke: C.ink, rot: -2 }); }
  if (n === 28) { const c = cam(-112.5, 34.5, 34, W / 2, 600); ctx.save(); ctx.globalAlpha = k; drawMap(ctx, c); fillKeyC(ctx, c, 'usa', mixCol(C.land, '#E3A85B', 0.5), 1, C.coast); ctx.restore();
    const [px, py] = P(c, -112.07, 33.45), g = easeOut((t - 316.44) / 2.2); cityIcon(ctx, px, py, 1.0 + 2.2 * g, pop(t - 313.81)); goldLabel(ctx, 'PHOENIX, ARIZONA', px, py + 60, 56, win(t, 313.81, 331.0));
    odometer(ctx, t, 314.82, 0.8, 0, 100000, (v, u) => u < 1 ? `1950: ${fmt(v)}` : '1950: ~100,000 PEOPLE', W / 2, 200, 66, { k: t < 316.2 ? 1 : popOut(316.4 - t) });
    odometer(ctx, t, 316.6, 1.8, 100000, 5000000, (v, u) => u < 1 ? `TODAY: ${fmt(v)}` : 'TODAY: ~5,000,000 (METRO)', W / 2, 200, 66, { k: t < 319.0 ? 1 : popOut(319.2 - t) });
    thermo(ctx, 1700, 800, 280, clamp((t - 319.88) / 1.4) * 0.95, '110°F+', win(t, 319.6, 322.0));
    acUnit(ctx, 330, 420, 0.55, win(t, 322.19, 324.2), t); chip(ctx, '❄️ AIR CONDITIONING + 🚰 GIANT PIPELINES', W / 2, 200, win(t, 322.19, 324.2), { size: 38 });
    [['KLONDIKE', 324.63], ['COOBER PEDY', 325.34], ['HENRY FORD', 326.14]].forEach(([s, t0], i) => { const x = 560 + i * 400, kk = win(t, t0, 327.8); chip(ctx, s, x, 880 - 60, kk, { size: 34 }); redX(ctx, x, 880 - 60, 70, clamp((t - t0 - 0.3) / 0.3) * kk); });
    styledText(ctx, 'AN EMPTY PLACE THAT FEELS LIVABLE ✓', W / 2, 200, 60, { k: win(t, 327.95, 331.0), fill: '#7CFC9A', stroke: C.ink, rot: -2 }); }
  // ---------- 30–31: the walls still stand; where would you build?
  if (n === 30 || n === 31) { starfield(ctx, t); globe(ctx, t, { l0: lerp(-20, 50, clamp((t - 342.43) / 22)), p0: 18, k: clamp((t - 342.43) / 0.4), lights: 1 });
    if (n === 30) { styledText(ctx, 'WE THINK WE CONQUERED THE PLANET', W / 2, 110, 60, { k: win(t, 342.54, 344.3), fill: '#FFFFFF', stroke: C.ink, rot: -2 }); styledText(ctx, '8 BILLION OF US · ON 1/10 OF IT', W / 2, 110, 66, { k: win(t, 344.57, 347.4), fill: C.yellow, stroke: C.goldDark, rot: -2 });
      styledText(ctx, '…AND THE WALLS ARE STILL STANDING', W / 2, 110, 60, { k: win(t, 347.52, 350.1), fill: '#FFFFFF', stroke: C.ink, rot: -2 }); [[640, 330], [1280, 330], [600, 820], [1320, 820]].forEach(([x, y], i) => brickWall(ctx, x, y, 140, 90, pop(t - 347.65 - i * 0.12), WALLS[i][2])); }
    else { dim(ctx, 0.6 * clamp((t - 350.28) / 0.4)); styledText(ctx, 'WHERE WOULD YOU BUILD?', W / 2, 140, 84, { k: win(t, 350.39, 365.8), fill: C.yellow, stroke: C.goldDark, rot: -2 });
      [['ICE', 'THE GOLD RUSH', '🪙', 351.84], ['DESERT', 'THE UNDERGROUND TOWN', '🏠', 353.38], ['MOUNTAINS', 'WHERE THE AIR RUNS OUT', '😮‍💨', 355.36], ['JUNGLE', 'THE TOWN THAT BEAT FORD', '🌿', 357.06]].forEach(([a, s, e, t0], i) => {
        const x = 300 + i * 440, kk = pop(t - t0); emojiDisc(ctx, e, x, 400, 90, kk, WALLS[i][2]); styledText(ctx, a, x, 540, 44, { k: kk, fill: WALLS[i][2], stroke: C.ink }); styledText(ctx, s, x, 600, 28, { k: kk, fill: '#FFFFFF', stroke: C.ink, maxW: 400 }); });
      if (t > 359.8) { chip(ctx, '🔔 SUBSCRIBE FOR MORE MAP STORIES', W / 2, 900, pop(t - 360.2), { size: 40, bg: '#E62117', fill: '#FFFFFF', stroke: '#7A0C08' }); seal(ctx, 1720, 900, pop(t - 360.6)); } } }
  if (n === 5 || n === 8) flash(ctx, clamp((t - b[1]) / 0.35));
}
const QUESTION2 = 'WHERE WOULD YOU BUILD: ICE, DESERT, MOUNTAINS, OR JUNGLE? 👇';
function renderAt(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  const b = beatAt(t);
  if (b[3] === null) newScene(ctx, t, b); else { let to = t + b[3]; if (b[4] !== undefined) to = Math.min(to, b[4]); scene(ctx, to); }
  vignette(ctx); if (t < 359.8) drawText(ctx, t);
  if (t > 358.4) { const y = t < 359.8 ? 760 : lerp(760, 740, easeIO((t - 359.8) / 0.5)); styledText(ctx, QUESTION2, W / 2, y, 52, { k: pop(t - 358.4), fill: C.yellow, stroke: C.goldDark, rot: -2, maxW: 1800 }); }
  ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = ctx.createPattern(NOISE_FINE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
}
