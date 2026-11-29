/* Why 95% of humans live on 10% of the land: four invisible walls — Mapheld 16:9 long-form. */
'use strict';
const W = 1920, H = 1080, DURATION = 274.05;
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
