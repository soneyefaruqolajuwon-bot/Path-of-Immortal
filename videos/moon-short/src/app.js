/* Australia is wider than the Moon (and why flat maps make it look small) — Mapheld 9:16 short. */
'use strict';
const W = 1080, H = 1920, DURATION = 66.67;
const C = {
  ocean: '#1E4D5C', land: '#8A855C', landDim: '#6E6B50', coast: '#2C3531', halo: '#2C6A78', ink: '#141416',
  gold: '#F4D03F', goldDark: '#3A2A08', yellow: '#FFD43B', cyan: '#25E3FF', white: '#FFFFFF', red: '#E63946',
};
const CAPTION = { size: 66, y: 1600, font: 'Montserrat', shadow: 4 };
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
function camMatrix(c) { return new DOMMatrix().translate(c.sx, c.sy).scale(c.z, c.z).translate(-c.cx, -c.cy); }
function P(c, lon, lat) { const p = camMatrix(c).transformPoint(new DOMPoint(lon, -mercY(lat))); return [p.x, p.y]; }
const IMG = {};
let NOISE, NOISE_FINE, PATHS = {};
function loadAssets() {
  const jobs = Object.entries(window.ASSETS).map(([k, src]) => new Promise(res => {
    const im = new Image(); im.onload = () => { IMG[k] = im; res(); }; im.onerror = () => { console.warn('asset', k); res(); }; im.src = src;
  }));
  NOISE = noiseTile(256, 10, 0.035); NOISE_FINE = noiseTile(256, 1.5, 0.025);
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


// ------------------------------------------------------------------ geometry helpers
const WR = 172;   // px per radian: 360° of longitude = 1080 px
function projY(lat, s) { const r = lat * Math.PI / 180, ea = Math.sin(r), me = Math.log(Math.tan(Math.PI / 4 + r / 2)); return -(ea + (me - ea) * s) * WR; }   // s: 0 equal-area → 1 Mercator
function wx(lon, cx) { return cx + lon * Math.PI / 180 * WR; }
function worldPath(rings, s, cx, cy) { const p = new Path2D(); for (const r of rings) { for (let i = 0; i < r.length; i += 2) { const x = wx(r[i], cx), y = cy + projY(r[i + 1], s); i ? p.lineTo(x, y) : p.moveTo(x, y); } p.closePath(); } return p; }
const SEPIA = { ocean: '#CDB68E', land: '#8C6B45', coast: '#5A4128' }, COLOR = { ocean: C.ocean, land: C.land, coast: C.coast };
function mixCol(a, b, u) { const pa = [1, 3, 5].map(i => parseInt(a.substr(i, 2), 16)), pb = [1, 3, 5].map(i => parseInt(b.substr(i, 2), 16)); return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * u).toString(16).padStart(2, '0')).join(''); }
function drawWorld(ctx, s, cx, cy, col, k = 1) {   // a framed world chart (equal-area → Mercator morph)
  if (k <= 0) return; const top = cy + projY(84, s), bot = cy + projY(-58, s);
  ctx.save(); ctx.globalAlpha = clamp(k);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(8, top - 12, W - 8, bot - top + 36);
  ctx.fillStyle = col.ocean; ctx.fillRect(0, top - 20, W, bot - top + 40);
  const p = worldPath(GEO.wide, s, cx, cy);
  ctx.save(); ctx.translate(5, 7); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fill(p, 'evenodd'); ctx.restore();
  ctx.fillStyle = col.land; ctx.fill(p, 'evenodd');
  ctx.save(); ctx.clip(p, 'evenodd'); ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.strokeStyle = col.coast; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.stroke(p);
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 4; ctx.strokeRect(2, top - 20, W - 4, bot - top + 40);
  ctx.restore();
}
function hiWorld(ctx, key, s, cx, cy, fill, stroke, k) { if (k <= 0) return; const p = worldPath(GEO[key], s, cx, cy); ctx.save(); ctx.globalAlpha = clamp(k); ctx.fillStyle = fill; ctx.fill(p); ctx.strokeStyle = stroke; ctx.lineWidth = 5; ctx.shadowColor = stroke; ctx.shadowBlur = 14; ctx.stroke(p); ctx.restore(); }
// true-scale outlines: local sinusoidal projection in km (good to ~1% for widths at these latitudes)
const KM_LON = 111.32, KM_LAT = 110.57;
function kmPts(key, lon0, lat0) { return GEO[key].map(r => { const o = []; for (let i = 0; i < r.length; i += 2) o.push([(r[i] - lon0) * KM_LON * Math.cos(r[i + 1] * Math.PI / 180), -(r[i + 1] - lat0) * KM_LAT]); return o; }); }
const AUS = kmPts('aus', 134, -25.8), USA = kmPts('usa', -97, 39);
function bboxKm(rs) { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (const r of rs) for (const [x, y] of r) { a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, y); d = Math.max(d, y); } return { x0: a, x1: b, y0: c, y1: d }; }
const AUSB = bboxKm(AUS), USAB = bboxKm(USA);
const AUS_W = AUS.flat().reduce((m, p) => p[0] < m[0] ? p : m, [1e9, 0]), AUS_E = AUS.flat().reduce((m, p) => p[0] > m[0] ? p : m, [-1e9, 0]);
const MOON_KM = 1737.4;
function kmPath(rs, B, s, x0, y0) { const ox = x0 - (B.x0 + B.x1) / 2 * s, oy = y0 - (B.y0 + B.y1) / 2 * s, p = new Path2D(); for (const r of rs) { r.forEach(([x, y], i) => i ? p.lineTo(ox + x * s, oy + y * s) : p.moveTo(ox + x * s, oy + y * s)); p.closePath(); } return p; }
function kmXY(B, s, x0, y0, pt) { return [x0 - (B.x0 + B.x1) / 2 * s + pt[0] * s, y0 - (B.y0 + B.y1) / 2 * s + pt[1] * s]; }
function drawAus(g, s, x0, y0, o = {}) {
  const p = kmPath(AUS, AUSB, s, x0, y0); g.save(); if (o.alpha !== undefined) g.globalAlpha = o.alpha;
  g.save(); g.translate(7, 10); g.fillStyle = 'rgba(0,0,0,0.3)'; g.fill(p); g.restore();
  g.fillStyle = o.fill || C.land; g.fill(p); g.save(); g.clip(p); g.fillStyle = g.createPattern(NOISE, 'repeat'); g.fillRect(0, 0, W, H); g.restore();
  g.strokeStyle = o.stroke || C.coast; g.lineWidth = o.lw || 4; g.lineJoin = 'round'; g.stroke(p); g.restore();
}
// ------------------------------------------------------------------ props
function nightSky(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#06141B'); g.addColorStop(0.6, '#0D3140'); g.addColorStop(1, '#1E4D5C'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const r = rnd(5); for (let i = 0; i < 150; i++) { const x = r() * W, y = r() * H * 0.95, s = 1 + r() * 2.6, ph = r() * 6.28, f = 0.6 + r() * 1.6;
    ctx.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(t * f + ph)); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
}
const CRATERS = (() => { const r = rnd(42), o = []; for (let i = 0; i < 16; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 0.8; o.push([Math.cos(a) * d, Math.sin(a) * d, 0.05 + r() * 0.13]); } return o; })();
function moon(ctx, x, y, r, o = {}) {
  const a = o.alpha === undefined ? 1 : o.alpha; if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
  if (o.glow !== false) { const gl = ctx.createRadialGradient(x, y, r * 0.9, x, y, r * 1.45); gl.addColorStop(0, 'rgba(255,248,220,0.45)'); gl.addColorStop(1, 'rgba(255,248,220,0)'); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(x, y, r * 1.45, 0, 7); ctx.fill(); }
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.1, x, y, r); g.addColorStop(0, '#FBF8EE'); g.addColorStop(1, '#BDB6A6'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.clip(); for (const [cx, cy, cr] of CRATERS) { ctx.fillStyle = 'rgba(120,112,98,0.32)'; ctx.beginPath(); ctx.arc(x + cx * r, y + cy * r, cr * r, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = Math.max(1.5, r * 0.012); ctx.beginPath(); ctx.arc(x + cx * r + 2, y + cy * r + 2, cr * r, 3.6, 5.6); ctx.stroke(); } ctx.restore();
  ctx.strokeStyle = 'rgba(60,55,45,0.6)'; ctx.lineWidth = Math.max(2, r * 0.012); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.restore();
}
function moonGhost(ctx, x, y, r, k, t) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k); ctx.fillStyle = 'rgba(245,240,225,0.22)'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.setLineDash([18, 12]); ctx.lineDashOffset = -t * 30; ctx.strokeStyle = '#FFF6D8'; ctx.lineWidth = 6; ctx.shadowColor = '#FFF6D8'; ctx.shadowBlur = 16; ctx.stroke(); ctx.restore(); }
function earth(ctx, x, y, r) {
  const g = ctx.createRadialGradient(x, y, r * 0.9, x, y, r * 1.4); g.addColorStop(0, 'rgba(120,200,255,0.5)'); g.addColorStop(1, 'rgba(120,200,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 1.4, 0, 7); ctx.fill();
  ctx.save(); ctx.fillStyle = '#2E86C1'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.clip(); ctx.fillStyle = '#6FAE4E';
  for (const [dx, dy, rr] of [[-0.4, -0.3, 0.35], [0.3, 0.1, 0.4], [-0.1, 0.5, 0.25], [0.55, -0.45, 0.2]]) { ctx.beginPath(); ctx.ellipse(x + dx * r, y + dy * r, rr * r, rr * r * 0.7, dx, 0, 7); ctx.fill(); }
  ctx.restore(); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
}
function car(ctx, x, y, s, t) {   // little yellow car, side view, facing right
  ctx.save(); ctx.translate(x, y + Math.abs(Math.sin(t * 18)) * 2); ctx.scale(s, s); ctx.lineWidth = 4; ctx.strokeStyle = C.ink;
  ctx.fillStyle = '#FFD43B'; ctx.beginPath(); ctx.roundRect(-60, -34, 120, 30, 10); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-34, -34); ctx.lineTo(-20, -58); ctx.lineTo(24, -58); ctx.lineTo(40, -34); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#BFE6F5'; ctx.fillRect(-16, -54, 16, 18); ctx.fillRect(4, -54, 18, 18);
  ctx.fillStyle = '#222'; for (const wx_ of [-34, 34]) { ctx.beginPath(); ctx.arc(wx_, -4, 13, 0, 7); ctx.fill(); ctx.fillStyle = '#AAA'; ctx.beginPath(); ctx.arc(wx_, -4, 5, 0, 7); ctx.fill(); ctx.fillStyle = '#222'; }
  setFont(ctx, 'Montserrat', 13); ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('MAPHELD', 0, -19); ctx.restore();
}
function camera(ctx, x, y, s, k) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.lineWidth = 6; ctx.strokeStyle = C.ink;
  ctx.fillStyle = '#2B2B33'; ctx.beginPath(); ctx.roundRect(-150, -80, 300, 170, 24); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#3A3A44'; ctx.fillRect(-60, -110, 90, 32); ctx.strokeRect(-60, -110, 90, 32);
  ctx.fillStyle = '#9AA0A6'; ctx.beginPath(); ctx.arc(0, 8, 70, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#1A2A3A'; ctx.beginPath(); ctx.arc(0, 8, 48, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.arc(-16, -8, 13, 0, 7); ctx.fill();
  ctx.fillStyle = '#E63946'; ctx.beginPath(); ctx.arc(110, -52, 12, 0, 7); ctx.fill(); ctx.restore();
}
function pal(ctx, name, x, feet, w, sx, sy) { ctx.save(); ctx.translate(x, feet); ctx.scale(sx, sy); person(ctx, name, 0, 0, w); ctx.restore(); }
function dash(ctx, x0, y0, x1, y1, col = '#FFFFFF', lw = 4, k = 1) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k); ctx.setLineDash([14, 10]); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore(); }
function ruler(ctx, x0, x1, y, k, col = '#FFFFFF') {   // draws left → right with end ticks
  if (k <= 0) return; const xe = lerp(x0, x1, easeOut(k)); ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8;
  ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(xe, y); ctx.moveTo(x0, y - 26); ctx.lineTo(x0, y + 26); if (k >= 1) { ctx.moveTo(x1, y - 26); ctx.lineTo(x1, y + 26); } ctx.stroke(); ctx.restore(); }
function upArrow(ctx, x, y, s, k, rot = 0, col = C.red) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * k, s * k); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(0, -50); ctx.lineTo(40, -6); ctx.lineTo(16, -6); ctx.lineTo(16, 44); ctx.lineTo(-16, 44); ctx.lineTo(-16, -6); ctx.lineTo(-40, -6); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }

// ------------------------------------------------------------------ storyboard (real time = voice time)
const S2 = 0.2, S7 = 0.18;
const WC = 540, WCY = 860;   // world chart centre
function ausMoonFrame(s, x0, y0) {   // Australia placed at (x0,y0); the Moon centred on its west–east middle, on the latitude of the widest line
  const w = kmXY(AUSB, s, x0, y0, AUS_W), e = kmXY(AUSB, s, x0, y0, AUS_E);
  return { w, e, mx: (w[0] + e[0]) / 2, my: (w[1] + e[1]) / 2, r: MOON_KM * s };
}
function scene(ctx, t) {
  // ===== 0–11.3: night sky — the Moon, then the Moon dropped on Australia
  if (t < 11.35) {
    nightSky(ctx, t);
    if (t < 5.9) {
      const out = easeIn(clamp((t - 5.35) / 0.5)), r = 330 * (1 + 0.04 * t / 5.35);
      moon(ctx, 540, lerp(760, -500, out), r);
      if (t < 5.6) { earth(ctx, 540, 1330, 70); chip(ctx, 'THE MOON', 540, 1170, win(t, 2.05, 5.4), { size: 44 }); }
      if (t > 4.05 && t < 5.6) { const k = pop(t - 4.1) * popOut(5.5 - t); ctx.save(); ctx.translate(720, 1330); ctx.scale(k, k); drawAus(ctx, 0.022, 0, 0, { lw: 2 }); ctx.restore(); chip(ctx, 'ANY COUNTRY?', 740, 1420, k, { size: 34 }); }
      kinetic(ctx, 'BIGGER THAN ANY COUNTRY?', 250, t < 5.35 ? 1 : popOut(5.6 - t), 70);
    }
    if (t > 5.35) {
      const A = ausMoonFrame(S2, 540, 960), k = clamp((t - 5.4) / 0.3) * (t > 11.0 ? 1 - clamp((t - 11.0) / 0.3) : 1);
      ctx.save(); ctx.globalAlpha = k; silhouette(ctx, g => drawAus(g, S2, 540, 960), clamp((t - 6.45) / 0.35)); ctx.restore();
      goldLabel(ctx, 'AUSTRALIA', 540, 560, 76, win(t, 6.5, 11.2));
      if (t > 7.35) {
        const u = clamp((t - 7.35) / 0.5), y = t < 7.85 ? lerp(-450, A.my, easeIn(u)) : A.my - Math.max(0, Math.sin((t - 7.85) * 14) * 26 * Math.exp(-(t - 7.85) * 6));
        puff(ctx, A.mx - A.r * 0.8, A.my + A.r * 0.75, 150, clamp((t - 7.85) / 0.6), 3); puff(ctx, A.mx + A.r * 0.8, A.my + A.r * 0.75, 150, clamp((t - 7.85) / 0.6), 5); moon(ctx, A.mx, y, A.r, { alpha: 0.86 * k, glow: false });
        if (t > 8.0) { const kk = pop(t - 8.05) * k; ring(ctx, A.w[0], A.w[1], 46, t, C.red); ring(ctx, A.e[0], A.e[1], 46, t, C.red);
          upArrow(ctx, A.w[0] - 60, A.w[1], 0.9, kk, -Math.PI / 2); upArrow(ctx, A.e[0] + 60, A.e[1], 0.9, kk, Math.PI / 2); }
        kinetic(ctx, 'WIDER THAN THE MOON!', 300, win(t, 8.6, 11.2), 84);
      }
      chip(ctx, "THE MOON ISN'T TINY…", 540, 1430, win(t, 9.6, 11.15), { size: 40 });
    }
    flash(ctx, clamp((t - 7.85) / 0.35));
  }
  // ===== 11.3–14.85: the flat world map makes Australia look small
  if (t > 11.3 && t < 14.9) {
    const k = clamp((t - 11.3) / 0.3) * (t > 14.6 ? 1 - clamp((t - 14.6) / 0.3) : 1);
    ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = '#0D2A35'; ctx.fillRect(0, 0, W, H); ctx.restore();
    drawWorld(ctx, 1, WC, WCY, COLOR, k);
    chip(ctx, 'A FLAT WORLD MAP', 540, 330, win(t, 11.4, 14.7), { size: 46 });
    hiWorld(ctx, 'aus', 1, WC, WCY, 'rgba(244,208,63,0.55)', C.gold, win(t, 12.55, 14.75) * (0.7 + 0.3 * Math.sin(t * 8)));
    hiWorld(ctx, 'grl', 1, WC, WCY, 'rgba(230,57,70,0.45)', C.red, win(t, 13.35, 14.75));
    chip(ctx, 'LOOKS SMALL', 850, WCY + projY(-25, 1) + 80, win(t, 13.2, 14.75), { size: 34 });
    chip(ctx, 'GREENLAND', wx(-41, WC), WCY + projY(73, 1), win(t, 13.4, 14.75), { size: 30, stroke: C.red });
    person(ctx, 'aus_point', 870, 1470, 300, { k: win(t, 12.8, 14.75), flip: true });
  }
  // ===== 14.85–35.35: 1569 — Mercator's chart, then the stretch
  if (t > 14.8 && t < 35.6) {
    const k = clamp((t - 14.85) / 0.3) * (t > 35.3 ? 1 - clamp((t - 35.3) / 0.3) : 1);
    cutWorld(ctx, k, 'parchment', t);
    ctx.save(); ctx.globalAlpha = 0.25 * k; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
    odometer(ctx, t, 15.27, 0.8, 1500, 1569, v => `${Math.round(v)}`, 540, 300, 150, { k: (t < 19.1 ? 1 : popOut(19.3 - t)) * k, fill: '#5A3A1A', stroke: '#F4E6C8' });
    chip(ctx, 'A FLEMISH MAPMAKER', 540, 470, win(t, 16.45, 17.55), { size: 40 });
    goldLabel(ctx, 'GERARDUS MERCATOR', 540, 470, 64, win(t, 17.6, 19.2) * k);
    // the chart: sepia equal-area at first, then colours + the Mercator stretch
    const cs = t < 22.4 ? 0 : clamp((t - 22.4) / 1.0), s = easeIO((t - 23.6) / 2.6), ck = clamp((t - 19.3) / 0.4) * k;
    const col = { ocean: mixCol(SEPIA.ocean, COLOR.ocean, cs), land: mixCol(SEPIA.land, COLOR.land, cs), coast: mixCol(SEPIA.coast, COLOR.coast, cs) };
    if (t > 19.3) {
      drawWorld(ctx, s, WC, WCY, col, ck);
      const top = WCY + projY(84, s), bot = WCY + projY(-58, s);
      if (t > 20.3 && t < 22.6) {   // a straight course: Lisbon → the Caribbean
        const a = [wx(-9.1, WC), WCY + projY(38.7, 0)], b = [wx(-66, WC), WCY + projY(18, 0)], u = easeIO((t - 20.36) / 1.6);
        dash(ctx, a[0], a[1], lerp(a[0], b[0], clamp((t - 21.1) / 0.6)), lerp(a[1], b[1], clamp((t - 21.1) / 0.6)), '#3A1F0A', 6, ck * popOut(22.6 - t));
        ctx.save(); ctx.globalAlpha = ck * popOut(22.6 - t); ctx.translate(lerp(a[0], b[0], u), lerp(a[1], b[1], u)); ctx.fillStyle = '#5A3A1A'; ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(26, 0); ctx.lineTo(16, 12); ctx.lineTo(-16, 12); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#F4E6C8'; ctx.beginPath(); ctx.moveTo(0, -2); ctx.lineTo(0, -34); ctx.lineTo(20, -6); ctx.closePath(); ctx.fill(); ctx.restore();
        chip(ctx, 'STEER IN STRAIGHT LINES', 540, top - 90, win(t, 21.15, 22.3), { size: 40 });
      }
      // stretch arrows at the poles
      if (t > 23.5 && t < 26.6) { const ka = win(t, 23.6, 26.5); upArrow(ctx, 540, top - 70, 1.2, ka, 0); upArrow(ctx, 540, bot + 70, 1.2, ka, Math.PI); chip(ctx, 'STRETCHED TOWARD THE POLES', 540, top - 170, ka, { size: 34 }); }
      chip(ctx, 'EUROPE', wx(15, WC), WCY + projY(52, s), win(t, 26.9, 35.0), { size: 28 });
      hiWorld(ctx, 'grl', s, WC, WCY, 'rgba(230,57,70,0.45)', C.red, win(t, 27.3, 35.0));
      chip(ctx, 'GREENLAND', wx(-41, WC), WCY + projY(73, s), win(t, 27.34, 35.0), { size: 28, stroke: C.red });
      chip(ctx, 'CANADA', wx(-102, WC), WCY + projY(58, s), win(t, 27.96, 35.0), { size: 28 });
      kinetic(ctx, 'BALLOONED!', top - 120, win(t, 28.36, 30.6), 100);
      hiWorld(ctx, 'aus', s, WC, WCY, 'rgba(244,208,63,0.55)', C.gold, win(t, 29.35, 35.1) * (0.75 + 0.25 * Math.sin(t * 7)));
      if (t > 30.6) { const y = WCY + projY(0, s), kk = win(t, 30.69, 35.0); ctx.save(); ctx.globalAlpha = kk; ctx.strokeStyle = C.gold; ctx.lineWidth = 6; ctx.setLineDash([22, 12]); ctx.shadowColor = C.gold; ctx.shadowBlur = 12; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W * clamp((t - 30.69) / 0.6), y); ctx.stroke(); ctx.restore(); chip(ctx, 'EQUATOR', 120, y - 40, kk, { size: 26 }); }
      chip(ctx, 'BARELY GREW', 850, WCY + projY(-26, s) + 95, win(t, 31.31, 32.95), { size: 34 });
      chip(ctx, 'A MODEST ISLAND?', 820, WCY + projY(-26, s) + 95, win(t, 33.0, 35.2), { size: 34 });
      kinetic(ctx, 'TUCKED IN THE CORNER', top - 120, win(t, 33.6, 35.2), 72);
      // Mercator holds the bottom of his chart (hands drawn on top of it)
      const mk = t < 19.3 ? pop(t - 16.6) : (t < 28.9 ? 1 : popOut(29.15 - t));
      const w = 330, sc = w / 300, hy = (420 - 0.36 * 418 + 0.22 * 418 * Math.sin(-55 * Math.PI / 180) + 80) * sc, feet = bot + 4 - hy + 0.96 * 520 * sc;
      person(ctx, 'mercator', 190, t < 19.3 ? 1420 : feet, w, { k: mk * k });
      person(ctx, 'aus_point', 880, Math.min(1520, bot + 470), 300, { k: win(t, 29.4, 35.2), flip: true });
    } else person(ctx, 'mercator', 540, 1420, 420, { k: pop(t - 16.6) * k });
  }
  // ===== 35.35–44.45: the wide-angle group photo
  if (t > 35.3 && t < 44.7) {
    const k = clamp((t - 35.35) / 0.3) * (t > 44.4 ? 1 - clamp((t - 44.4) / 0.3) : 1);
    ctx.save(); ctx.globalAlpha = k; const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#F6EBD4'); g.addColorStop(1, '#E0C79A'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(0,0,0,0.06)'; for (let x = 0; x < W; x += 90) ctx.fillRect(x, 0, 45, H); ctx.restore();
    camera(ctx, 540, 330, 1, win(t, 35.45, 44.4)); chip(ctx, 'WIDE-ANGLE', 540, 500, win(t, 36.6, 44.4), { size: 40, bg: C.red, stroke: C.ink });
    // the photo
    const pk = clamp((t - 36.1) / 0.25) * k; if (pk > 0) {
      const fx = 90, fy = 600, fw = 900, fh = 820; ctx.save(); ctx.globalAlpha = pk; ctx.fillStyle = '#FFFFFF'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 20; ctx.fillRect(fx, fy, fw, fh); ctx.shadowBlur = 0;
      ctx.fillStyle = '#9ED5EA'; ctx.fillRect(fx + 30, fy + 30, fw - 60, fh - 150); ctx.fillStyle = '#8FBF6A'; ctx.fillRect(fx + 30, fy + fh - 300, fw - 60, 180);
      ctx.beginPath(); ctx.rect(fx + 30, fy + 30, fw - 60, fh - 150); ctx.clip();
      const st = easeIO((t - 38.45) / 0.9), feet = fy + fh - 150;
      pal(ctx, 'pal_a', 290 - 40 * st, feet, 230, 1 + 0.65 * st, 1 + 0.5 * st);
      pal(ctx, 'pal_c', 790 + 40 * st, feet, 230, 1 + 0.65 * st, 1 + 0.5 * st);
      pal(ctx, 'pal_b', 540, feet, 230, 1, 1);
      if (t > 43.0) { const kk = pop(t - 43.04); ctx.globalAlpha = pk * kk; ctx.setLineDash([12, 8]); ctx.strokeStyle = '#2E7D32'; ctx.lineWidth = 6; const h = 230 * 520 / 300 * 0.96; ctx.strokeRect(540 - 95, feet - h + 40, 190, h - 40); }
      ctx.restore();
      chip(ctx, 'GREENLAND', 270, 1350, win(t, 39.6, 44.35), { size: 30 }); chip(ctx, 'AUSTRALIA', 540, 1350, win(t, 39.75, 44.35), { size: 30, stroke: C.gold }); chip(ctx, 'EUROPE', 810, 1350, win(t, 39.9, 44.35), { size: 30 });
      chip(ctx, 'TINY?', 540, 760, win(t, 41.48, 43.0), { size: 40, stroke: C.red });
      chip(ctx, 'SAME SIZE ✓', 540, 760, win(t, 43.04, 44.35), { size: 40, stroke: '#2E7D32' });
    }
    flash(ctx, clamp((t - 36.05) / 0.35));
  }
  // ===== 44.45–58.96: the measurement (blueprint), Moon stacked over Australia, same scale
  if (t > 44.4 && t < 59.2) {
    const k = clamp((t - 44.45) / 0.3) * (t > 58.9 ? 1 - clamp((t - 58.9) / 0.3) : 1);
    cutWorld(ctx, k, 'blueprint', t);
    const MY = 600, mr = MOON_KM * S7;
    ctx.save(); ctx.globalAlpha = k;
    moon(ctx, 540, MY, mr * pop(t - 44.5), { glow: false });
    goldLabel(ctx, 'THE MOON', 540, MY - mr - 60, 60, win(t, 44.6, 58.9));
    ruler(ctx, 540 - mr, 540 + mr, MY, clamp((t - 45.43) / 0.6));
    odometer(ctx, t, 46.43, 1.4, 0, 2160, (v, u) => `≈ ${fmt(v)} MI`, 540, MY - 70, 84, {});
    styledText(ctx, '(3,475 KM)', 540, MY + 70, 50, { k: pop(t - 47.9), stroke: C.ink, shadow: 4 });
    // Australia slides up underneath
    const ay = t < 49.4 ? 2600 : lerp(2000, 1235, easeOut((t - 49.4) / 0.6));
    if (t > 49.4) {
      const A = ausMoonFrame(S7, 540, ay); drawAus(ctx, S7, 540, ay);
      // contiguous US ghost
      if (t > 56.9) { const p = kmPath(USA, USAB, S7, 540, ay - 10), ku = win(t, 57.0, 58.9); ctx.save(); ctx.globalAlpha = ku; ctx.setLineDash([16, 10]); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.fillStyle = 'rgba(255,255,255,0.10)'; ctx.fill(p); ctx.stroke(p); ctx.restore(); chip(ctx, '≈ THE CONTIGUOUS US', 540, 1560, ku, { size: 36 }); }
      goldLabel(ctx, 'AUSTRALIA', 540, ay - 250, 56, win(t, 49.5, 56.9));
      ruler(ctx, A.w[0], A.e[0], A.my, clamp((t - 50.14) / 0.8), C.yellow);
      odometer(ctx, t, 51.9, 1.3, 0, 2500, v => `≈ ${fmt(v)} MI`, 540, A.my - 75, 84, {});
      styledText(ctx, '(4,000 KM)', 540, A.my + 70, 50, { k: pop(t - 53.3), stroke: C.ink, shadow: 4 });
      // the Moon's width projected down: Australia pokes out on both sides
      if (t > 53.8) { const kg = win(t, 53.83, 58.9); dash(ctx, 540 - mr, MY, 540 - mr, A.my + 120, '#FFF6D8', 5, kg); dash(ctx, 540 + mr, MY, 540 + mr, A.my + 120, '#FFF6D8', 5, kg);
        ring(ctx, A.w[0], A.my, 40, t, C.red); ring(ctx, A.e[0], A.my, 40, t, C.red); }
      kinetic(ctx, '+ ~325 MILES WIDER', 1580, win(t, 54.9, 56.9), 72);
    }
    ctx.restore();
  }
  // ===== 58.96–66.67: the road trip across the Moon-sized gap, then the card
  if (t > 58.9) {
    const k = clamp((t - 58.96) / 0.3);
    ctx.save(); ctx.globalAlpha = k; nightSky(ctx, t); ctx.restore();
    const s = 0.2, A = ausMoonFrame(s, 540, 1000);
    ctx.save(); ctx.globalAlpha = k; drawAus(ctx, s, 540, 1000); ctx.restore();
    moonGhost(ctx, A.mx, A.my, A.r, k * (0.6 + 0.4 * pop(t - 59.1)), t);
    moon(ctx, 840, 300, 90, { alpha: k * win(t, 59.0, 64.4) });
    const u = easeIO((t - 60.0) / 4.0), cx = lerp(A.w[0], A.e[0], u), cy = lerp(A.w[1], A.e[1], u);
    if (t > 60.0) { dash(ctx, A.w[0], A.w[1], cx, cy, C.yellow, 6, 1); }
    car(ctx, cx, cy - 4, 1.1, t);
    chip(ctx, 'MOON ENDS HERE', A.mx + A.r, A.my - 120, win(t, 62.7, 64.4), { size: 30 });
    chip(ctx, 'STILL GOING…', A.e[0] - 60, A.my + 110, win(t, 63.4, 64.4), { size: 30, stroke: C.yellow });
    // card
    if (t > 64.4) { const kc = clamp((t - 64.45) / 0.3); dim(ctx, 0.74 * kc); title(ctx, 'WIDER THAN\nTHE MOON.', 520, pop(t - 64.5), 120); person(ctx, 'aus_cheer', 540, 1500, 330, { k: pop(t - 64.75) }); }
  }
}
const QUESTION = 'DID YOU THINK THE MOON WAS\nBIGGER THAN AUSTRALIA? 👇';
const CAPTIONS = [
  [0.0, 2.0, 'Look up at the night sky…'], [2.0, 3.0, 'the Moon looks MASSIVE'], [3.0, 5.25, '…next to any country?'],
  [5.4, 6.5, 'In reality…'], [6.5, 7.3, 'Australia'], [7.3, 9.4, 'is WIDER than the Moon'],
  [9.55, 11.3, "The Moon isn't tiny…"], [11.35, 12.5, '…flat maps'], [12.5, 14.75, 'make Australia look small'],
  [14.88, 16.45, 'Back in 1569…'], [16.45, 17.55, 'a Flemish mapmaker'], [17.55, 18.65, 'Gerardus Mercator'], [18.65, 20.2, 'needed a flat chart'], [20.2, 22.25, '…to steer in straight lines'],
  [22.4, 23.55, 'To make the math work…'], [23.55, 26.6, 'he stretched land toward the poles'], [26.8, 28.3, 'Europe, Greenland, Canada'], [28.3, 29.25, 'BALLOONED'],
  [29.3, 31.2, 'Australia, near the equator…'], [31.25, 32.9, '…barely grew'], [32.95, 35.3, 'a modest island in the corner'],
  [35.45, 36.65, 'Like a group photo…'], [36.65, 37.9, '…with a wide-angle lens'], [37.9, 40.0, 'the edges stretch HUGE'], [40.05, 42.45, 'so the middle looks tiny'], [42.5, 44.35, '…but never changed size'],
  [44.55, 46.15, 'The Moon, straight across'], [46.2, 48.6, 'about 2,160 miles'],
  [48.75, 50.9, 'Australia, west to east'], [51.55, 53.75, 'roughly 2,500 miles'], [53.8, 56.15, '300+ miles WIDER than the Moon'], [56.2, 58.9, 'nearly as wide as the US'],
  [59.05, 60.95, 'Next time you see a full Moon…'], [61.0, 61.9, 'remember…'], [61.95, 63.0, "it's NARROWER…"], [63.0, 64.4, '…than a road trip across Australia'],
];
function drawText(ctx, t) { for (const [t0, t1, txt] of CAPTIONS) { const k = t0 === 0 ? (t < t1 ? 1 : 0) * popOut(t1 - t, 0.18) : win(t, t0, t1, .22, .16); if (k > 0) styledText(ctx, txt, W / 2, CAPTION.y + 80, CAPTION.size, { k, shadow: CAPTION.shadow, maxW: 1000 }); } }
function vignette(ctx) { const g = ctx.createRadialGradient(W / 2, H * .45, H * .35, W / 2, H * .5, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.42)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function renderAt(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  scene(ctx, t); vignette(ctx); if (t < 64.45) drawText(ctx, t);
  if (t > 61.1) { const y = t < 64.45 ? 1430 : lerp(1430, 860, easeIO((t - 64.45) / 0.45)); styledText(ctx, QUESTION, W / 2, y, 52, { k: pop(t - 61.1), fill: C.yellow, stroke: C.goldDark, rot: -2 }); }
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
