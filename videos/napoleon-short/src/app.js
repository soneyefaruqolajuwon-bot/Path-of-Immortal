/* How Napoleon accidentally created Germany — Mapheld 9:16 short. */
'use strict';
const W = 1080, H = 1920, DURATION = 57.95;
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



// ------------------------------------------------------------------ map
function mPath(r) { const p = new Path2D(); for (let i = 0; i < r.length; i += 2) { const x = r[i], y = -mercY(r[i + 1]); i ? p.lineTo(x, y) : p.moveTo(x, y); } p.closePath(); return p; }
let MP = null;
function initPaths() {
  if (MP) return; MP = {};
  for (const k of ['wide', 'deu', 'fra', 'gbr', 'hre', 'cells']) MP[k] = GEO[k].map(mPath);
  MP.u36 = GEO.u36.map(r => [r[0], mPath(r.slice(1))]); MP.u39 = GEO.u39.map(r => [r[0], mPath(r.slice(1))]);
  const r = rnd(11), pal = ['#C9A227', '#B5523B', '#5B8C5A', '#3E7CB1', '#8E5A9B', '#D98E3E', '#6FA8A0', '#B8B07A', '#A34E6B', '#7A9A3A'];
  MP.cellCol = GEO.cells.map(() => pal[Math.floor(r() * pal.length)]);
  MP.c36Col = Array.from({ length: 36 }, (_, i) => pal[(i * 3 + 1) % pal.length]); MP.c39Col = Array.from({ length: 39 }, (_, i) => pal[(i * 7 + 2) % pal.length]);
  MP.cellDelay = GEO.cells.map(() => r());
}
const VIEW = { eu: [10, 50, 30], hre: [11.2, 50.2, 64] };
function cam(t) {
  const u = easeIO((t - 7.4) / 1.2), a = VIEW.eu, b = VIEW.hre, z = Math.exp(lerp(Math.log(a[2]), Math.log(b[2]), u));
  return { cx: lerp(a[0], b[0], u), cy: -mercY(lerp(a[1], b[1], u)), z, sx: W / 2, sy: H * lerp(0.45, 0.4, u) };
}
function strokeAll(ctx, M, paths, col, lw, a = 1) { if (a <= 0) return; ctx.save(); ctx.setTransform(M); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; for (const p of paths) ctx.stroke(p); ctx.restore(); }
function fillAll(ctx, M, paths, col, a = 1) { if (a <= 0) return; ctx.save(); ctx.setTransform(M); ctx.globalAlpha = a; ctx.fillStyle = col; for (const p of paths) ctx.fill(p, 'evenodd'); ctx.restore(); }
function drawEurope(ctx, c) {
  const M = camMatrix(c);
  ctx.fillStyle = C.ocean; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); ctx.setTransform(new DOMMatrix().translate(7, 10).multiply(M)); ctx.fillStyle = 'rgba(0,0,0,0.3)'; for (const p of MP.wide) ctx.fill(p, 'evenodd'); ctx.restore();
  strokeAll(ctx, M, MP.wide, 'rgba(44,106,120,0.55)', 12 / c.z);
  fillAll(ctx, M, MP.wide, C.land);
  ctx.save(); ctx.setTransform(M); const cl = new Path2D(); for (const p of MP.wide) cl.addPath(p); ctx.clip(cl, 'evenodd'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  strokeAll(ctx, M, MP.wide, C.coast, 2.4 / c.z);
  return M;
}
function mosaic(ctx, M, t, o) {   // o: {k, m36, m39, one}
  const k = o.k; if (k <= 0) return;
  for (let i = 0; i < MP.cells.length; i++) {
    const ci = clamp(k * 1.6 - MP.cellDelay[i] * 0.6); if (ci <= 0) continue;
    let col = MP.cellCol[i]; if (o.m36 > 0) col = mixCol(col, MP.c36Col[GEO.c36[i]], o.m36); if (o.m39 > 0) col = mixCol(col, MP.c39Col[GEO.c39[i]], o.m39);
    ctx.save(); ctx.setTransform(M); ctx.globalAlpha = ci * 0.92; ctx.fillStyle = col; ctx.fill(MP.cells[i]); ctx.restore();
  }
  const cellLines = (1 - Math.max(o.m36, o.m39)) * k;
  strokeAll(ctx, M, MP.cells, 'rgba(20,20,22,0.85)', 1.6 / M.a, cellLines);
  strokeAll(ctx, M, MP.u36.map(x => x[1]), 'rgba(20,20,22,0.95)', 3.2 / M.a, o.m36 * (1 - o.m39) * k);
  strokeAll(ctx, M, MP.u39.map(x => x[1]), 'rgba(20,20,22,0.95)', 3.2 / M.a, o.m39 * k);
  strokeAll(ctx, M, MP.hre, '#141416', 4.5 / M.a, k);
}
function mixCol(a, b, u) { const pa = [1, 3, 5].map(i => parseInt(a.substr(i, 2), 16)), pb = [1, 3, 5].map(i => parseInt(b.substr(i, 2), 16)); return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * clamp(u)).toString(16).padStart(2, '0')).join(''); }
function imperialFlag(ctx, x, y, w, t, k) {   // black–white–red flag of the 1871 German Empire, waving
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); const h = w * 0.62;
  ctx.fillStyle = '#5A3A1A'; ctx.fillRect(-w / 2 - 14, -h / 2 - 10, 10, h * 2.2);
  for (const [i, col] of [[0, '#111111'], [1, '#F4F1EA'], [2, '#D52B1E']].map(([i, c]) => [i, c])) { ctx.beginPath();
    for (let s = 0; s <= 24; s++) { const u = s / 24, xx = -w / 2 + u * w, yy = -h / 2 + i * h / 3 + Math.sin(u * 5 + t * 4) * 10 * u; s ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
    for (let s = 24; s >= 0; s--) { const u = s / 24, xx = -w / 2 + u * w, yy = -h / 2 + (i + 1) * h / 3 + Math.sin(u * 5 + t * 4) * 10 * u; ctx.lineTo(xx, yy); }
    ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
  ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.strokeRect(-w / 2, -h / 2, w, h); ctx.restore();
}
function versailles(ctx, t, k) {   // the palace front, with the golden gate
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#26355E'); g.addColorStop(0.55, '#E8A86A'); g.addColorStop(1, '#8A855C'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const base = 1240; ctx.fillStyle = '#E9DFC8'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5;
  ctx.fillRect(40, base - 300, 1000, 300); ctx.strokeRect(40, base - 300, 1000, 300);
  ctx.fillRect(330, base - 400, 420, 400); ctx.strokeRect(330, base - 400, 420, 400);
  ctx.fillStyle = '#5E6A7A'; ctx.beginPath(); ctx.moveTo(30, base - 300); ctx.lineTo(1050, base - 300); ctx.lineTo(1010, base - 350); ctx.lineTo(70, base - 350); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(320, base - 400); ctx.lineTo(760, base - 400); ctx.lineTo(720, base - 460); ctx.lineTo(360, base - 460); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#3B5A7A'; for (let x = 70; x < 1020; x += 52) { if (x > 320 && x < 760) continue; ctx.fillRect(x, base - 250, 26, 70); ctx.fillRect(x, base - 140, 26, 90); }
  for (let x = 355; x < 740; x += 52) { ctx.fillRect(x, base - 360, 26, 80); ctx.fillRect(x, base - 250, 26, 70); ctx.fillRect(x, base - 140, 26, 90); }
  ctx.fillStyle = '#C9A227'; for (let x = 360; x < 740; x += 26) ctx.fillRect(x, base - 470, 10, 14);
  // golden gate
  ctx.strokeStyle = '#C9A227'; ctx.lineWidth = 7; for (let x = 120; x <= 960; x += 30) { ctx.beginPath(); ctx.moveTo(x, base + 140); ctx.lineTo(x, base + 30); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(110, base + 40); ctx.lineTo(970, base + 40); ctx.stroke(); ctx.fillStyle = '#C9A227'; for (let x = 120; x <= 960; x += 30) { ctx.beginPath(); ctx.arc(x, base + 26, 6, 0, 7); ctx.fill(); }
  ctx.restore();
}
function pebbleBrick(ctx, t) {   // 300 pebbles glued into one brick that tips over
  const r = rnd(9), u = easeIO((t - 39.4) / 2.0), bx = 700, by = 1060, bw = 440, bh = 210, tip = easeIn(clamp((t - 42.0) / 0.5)) * 0.5;
  ctx.save(); ctx.translate(bx - bw / 2, by + bh / 2); ctx.rotate(-tip); ctx.translate(-(bx - bw / 2), -(by + bh / 2));
  if (u >= 1) { ctx.fillStyle = '#B5523B'; ctx.strokeStyle = C.ink; ctx.lineWidth = 7; ctx.fillRect(bx - bw / 2, by - bh / 2, bw, bh); ctx.strokeRect(bx - bw / 2, by - bh / 2, bw, bh);
    ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 4; for (let i = 0; i < 26; i++) { const x = bx - bw / 2 + r() * bw, y = by - bh / 2 + r() * bh; ctx.beginPath(); ctx.arc(x, y, 8 + r() * 14, 0, 7); ctx.stroke(); } }
  else for (let i = 0; i < 300; i++) {
    const sx = 520 + r() * 520, sy = 720 + r() * 700, tx = bx - bw / 2 + 10 + r() * (bw - 20), ty = by - bh / 2 + 10 + r() * (bh - 20), rr = 7 + r() * 9, col = ['#9A9488', '#B8AE9C', '#7E786C', '#C9BFAA'][i % 4];
    const k = pop(t - 37.9 - (i % 30) * 0.01); if (k <= 0) continue;
    ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(lerp(sx, tx, u), lerp(sy, ty, u), rr * k, 0, 7); ctx.fill(); ctx.stroke(); }
  ctx.restore();
}

// ------------------------------------------------------------------ storyboard (real time = voice time)
const PL = { bav: [11.6, 48.9], wue: [9.2, 48.7], bad: [8.2, 48.4] };
function scene(ctx, t) {
  initPaths();
  // ===== map scenes: 0–37.7 and 42.6–57.4
  const onMap = t < 37.75 || (t > 42.55 && t < 57.5);
  if (onMap) {
    const c = cam(t), M = drawEurope(ctx, c);
    const mapK = t < 37.4 ? 1 : 1 - clamp((t - 37.4) / 0.3);
    // modern Germany, glowing (0–8.2)
    if (t < 8.6) { const kg = clamp((t - 0.2) / 0.4) * (1 - clamp((t - 8.15) / 0.3)); kinetic(ctx, 'WAS GERMANY ALWAYS HERE?', 250, t < 6.2 ? 1 : popOut(6.4 - t), 72); fillAll(ctx, M, MP.deu, C.gold, 0.85 * kg); strokeAll(ctx, M, MP.deu, '#FFF3B0', 5 / c.z, kg);
      chip(ctx, 'GERMANY', ...P(c, 10.3, 51.2), win(t, 1.55, 8.0), { size: 40 }); chip(ctx, 'FRANCE', ...P(c, 2.4, 46.8), win(t, 2.2, 8.0), { size: 30 }); chip(ctx, 'UK', ...P(c, -2.0, 53.2), win(t, 2.5, 8.0), { size: 30 }); }
    // the 300-piece mosaic (from 8.15), merging to ~36 (29.4–32.0) and 39 (48.1–49.4), then flying into one (53.8)
    if (t > 8.1 && t < 54.6) {
      const one = clamp((t - 53.8) / 0.6);
      ctx.save(); ctx.globalAlpha = 1 - one; mosaic(ctx, M, t, { k: clamp((t - 8.15) / 0.7), m36: easeIO((t - 29.4) / 2.6), m39: easeIO((t - 48.1) / 1.3) }); ctx.restore();
    }
    // labels and counters
    odometer(ctx, t, 6.5, 1.2, 2026, 1806, v => `${Math.round(v)}`, 540, 250, 150, { k: t < 14.4 ? 1 : popOut(14.6 - t) });
    stamp(ctx, 'NOT A COUNTRY', 540, 760, t, 9.35, { size: 70, until: 12.0 });
    chip(ctx, "FRANCE'S GREATEST CONQUEROR", 540, 400, win(t, 11.6, 14.4), { size: 40 });
    if (t > 14.5 && t < 18.3) { chip(ctx, 'A GERMAN HERO?', 540, 330, win(t, 14.6, 16.0), { size: 46 }); redX(ctx, 540, 330, 120, clamp((t - 15.2) / 0.4) * popOut(16.0 - t));
      chip(ctx, 'A FRENCHMAN', 540, 330, win(t, 15.85, 18.2), { size: 46, stroke: '#0055A4' }); kinetic(ctx, 'KEEP THEM WEAK', 470, win(t, 17.0, 18.2), 84); }
    odometer(ctx, t, 20.4, 1.2, 0, 300, (v, u) => u < 1 ? `${Math.round(v)} STATES` : '300+ STATES', 540, 260, 110, { k: t < 27.3 ? 1 : popOut(27.5 - t) });
    for (const [txt, lo, la, t0] of [['KINGDOMS', 8.0, 52.8, 22.43], ['DUCHIES', 13.2, 52.0, 23.0], ['CHURCH LANDS', 7.6, 49.6, 23.65], ['FREE CITIES', 14.6, 49.2, 24.39]]) chip(ctx, txt, ...P(c, lo, la), win(t, t0, 27.3), { size: 32 });
    if (t > 25.9 && t < 27.5) { const [hx, hy] = P(c, 11.5, 55.7); goldLabel(ctx, 'HOLY ROMAN EMPIRE', 540, hy - 20, 64, win(t, 25.97, 27.4)); strokeAll(ctx, M, MP.hre, C.gold, 7 / c.z, win(t, 25.97, 27.4) * (0.6 + 0.4 * Math.sin(t * 9))); }
    stamp(ctx, '1803', 540, 260, t, 27.9, { size: 110, color: '#F4D03F', rot: -6, until: 32.6 });
    for (const [txt, key, t0, dy] of [['BAVARIA', 'bav', 29.5, 0], ['WÜRTTEMBERG', 'wue', 29.9, -90], ['BADEN', 'bad', 30.3, -180]]) { const [x, y] = P(c, ...PL[key]); const kk = win(t, t0, 37.3); if (kk > 0) { chip(ctx, txt, x + (key === 'bad' ? -60 : 0), y + dy, kk, { size: 32 }); if (t < t0 + 0.8) styledText(ctx, 'GULP!', x + 40, y - 70 + dy, 54, { k: pop(t - t0) * popOut(t0 + 0.8 - t), fill: C.yellow, stroke: C.goldDark, rot: -8 }); } }
    stamp(ctx, '1806', 540, 260, t, 32.8, { size: 110, color: '#F4D03F', rot: -6, until: 37.3 });
    if (t > 34.6 && t < 37.6) { strokeAll(ctx, M, MP.hre, C.red, 8 / c.z, win(t, 34.7, 37.3) * (0.6 + 0.4 * Math.sin(t * 12))); chip(ctx, '~1,000-YEAR EMPIRE', 540, 400, win(t, 34.8, 37.3), { size: 40 }); stamp(ctx, 'DISSOLVED', 660, 1020, t, 36.2, { size: 90, until: 37.3 }); }
    // 42.6–51.5: 300+ → ~36, Napoleon falls, 39 states
    if (t > 42.6 && t < 51.5) {
      odometer(ctx, t, 43.3, 2.4, 300, 36, (v, u) => u < 1 ? `${Math.round(v)} STATES` : '~36 STATES', 540, 260, 110, { k: t < 47.7 ? 1 : popOut(47.9 - t) });
      chip(ctx, 'NAPOLEON FALLS · 1815', 540, 400, win(t, 46.9, 48.6), { size: 38 });
      kinetic(ctx, '39 GERMAN STATES', 260, win(t, 49.5, 51.4), 96); chip(ctx, 'GERMAN CONFEDERATION · 1815', 540, 400, win(t, 49.9, 51.4), { size: 36 });
    }
    // 51.5–57.4: 65 years later → one empire, not Berlin
    if (t > 51.4) {
      odometer(ctx, t, 51.6, 1.0, 1806, 1871, v => `${Math.round(v)}`, 540, 250, 150, { k: t < 57.2 ? 1 : popOut(57.4 - t) });
      const kf = pop(t - 54.2); if (kf > 0) { ctx.save(); ctx.globalAlpha = 0.55 * clamp((t - 53.9) / 0.4); ctx.fillStyle = '#071318'; ctx.fillRect(0, 0, W, H); ctx.restore(); imperialFlag(ctx, 540, 860, 520, t, kf); kinetic(ctx, 'ONE EMPIRE · 1871', 1180, win(t, 54.3, 57.3), 84); }
      chip(ctx, 'BERLIN?', 540, 470, win(t, 56.5, 57.3), { size: 50 }); redX(ctx, 540, 470, 140, clamp((t - 56.9) / 0.3));
    }
    // Napoleon (bottom): reveal 13.4 (silhouette tease from 12.1), stays to 18.2; returns 28.9–37.3 and 42.7–48.6 (falls at 46.9)
    const nx = 540, nfeet = 1530, nw = 420;
    if (t > 12.0 && t < 18.3) { const rev = clamp((t - 13.35) / 0.35), kk = (t < 12.4 ? pop(t - 12.05) : 1) * popOut(18.25 - t);
      ctx.save(); ctx.translate(nx, nfeet); ctx.scale(kk, kk); ctx.translate(-nx, -nfeet); silhouette(ctx, g => person(g, 'napoleon', nx, nfeet, nw, {}), rev); ctx.restore();
      goldLabel(ctx, 'NAPOLEON', 540, 740, 96, win(t, 13.41, 14.45)); }
    if (t > 28.8 && t < 37.4) person(ctx, 'napoleon', 230, 1560, 340, { k: win(t, 28.93, 37.3) });
    if (t > 42.6 && t < 48.7) { const fall = easeIn(clamp((t - 46.9) / 0.5)); person(ctx, fall > 0 ? 'napoleon_panic' : 'napoleon', 230, 1560 - 170 * fall, 340, { k: win(t, 42.7, 48.6), rot: 90 * fall }); }
  }
  // ===== 37.7–42.6: the pebbles-into-a-brick gag
  if (t > 37.6 && t < 42.6) {
    const k = clamp((t - 37.65) / 0.3) * (t > 42.5 ? 1 - clamp((t - 42.5) / 0.3) : 1);
    ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = '#123A46'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#0E2E38'; ctx.fillRect(0, 1260, W, H - 1260); ctx.restore();
    ctx.save(); ctx.globalAlpha = k; pebbleBrick(ctx, t); ctx.restore();
    person(ctx, t < 42.1 ? 'napoleon_glue' : 'napoleon_panic', 230, 1500, 380, { k });
    chip(ctx, '300 PEBBLES', 760, 560, win(t, 39.75, 41.3), { size: 44 }); kinetic(ctx, 'ONE GIANT BRICK', 560, win(t, 41.7, 42.5), 84);
  }
  // ===== 57.4–62.96: Versailles, then the card
  if (t > 57.3) {
    const k = clamp((t - 57.35) / 0.35); versailles(ctx, t, k);
    imperialFlag(ctx, 540, 640, 280, t, k);
    chip(ctx, "FRANCE'S OWN PALACE", 540, 330, win(t, 57.8, 60.5), { size: 44 });
    goldLabel(ctx, 'VERSAILLES', 540, 450, 110, win(t, 59.75, 60.55) * k);
    if (t > 60.5) { const kc = clamp((t - 60.55) / 0.3); dim(ctx, 0.74 * kc); title(ctx, 'THE FRENCHMAN\nWHO BUILT GERMANY', 520, pop(t - 60.6), 100); person(ctx, 'napoleon_panic', 540, 1560, 360, { k: pop(t - 60.85) }); }
  }
  flash(ctx, clamp((t - 8.15) / 0.35)); flash(ctx, clamp((t - 54.2) / 0.35));
}
const QUESTION = 'WOULD GERMANY EXIST\nWITHOUT NAPOLEON? 👇';
const CAPTIONS = [
  [0.0, 1.5, 'Look at a map of Europe…'], [1.5, 3.25, 'Germany sits in the middle'], [3.25, 4.6, 'one solid block'], [4.6, 6.1, '…always been there?'],
  [6.35, 8.1, 'But 220 years ago…'], [8.1, 9.95, "Germany didn't exist"], [10.05, 11.5, 'The man who made it possible?'], [11.5, 13.35, "France's greatest conqueror…"], [13.35, 14.4, 'NAPOLEON'],
  [14.55, 15.75, 'Not a German hero.'], [15.75, 16.65, 'A Frenchman…'], [16.65, 18.1, '…trying to keep them WEAK'],
  [18.3, 20.2, 'Back then, central Europe…'], [20.2, 22.35, '300+ tiny states'], [22.35, 23.6, 'kingdoms, duchies'], [23.6, 25.1, 'church lands, free cities'], [25.1, 27.3, 'the Holy Roman Empire'],
  [27.5, 28.85, 'From 1803…'], [28.85, 30.8, 'Napoleon let bigger states'], [30.8, 32.55, 'swallow their tiny neighbors'], [32.6, 34.6, 'In 1806, under his pressure…'], [34.6, 37.5, 'the 1,000-year empire: dissolved'],
  [37.7, 38.85, 'Like keeping your rival weak…'], [38.85, 41.0, 'by gluing 300 pebbles'], [41.0, 42.5, 'into one giant brick'],
  [42.7, 44.3, '300+ pieces…'], [44.3, 46.3, 'down to about three dozen'], [46.35, 47.8, 'Even after Napoleon fell…'], [47.8, 49.3, 'Europe kept his map'], [49.3, 51.3, 'just 39 German states'],
  [51.5, 52.85, '65 years later…'], [52.85, 55.35, 'Germany: ONE empire'], [55.35, 57.3, 'not born in Berlin…'], [57.3, 59.6, "…but inside France's palace"], [59.6, 60.5, 'VERSAILLES'],
];
function drawText(ctx, t) { for (const [t0, t1, txt] of CAPTIONS) { const k = t0 === 0 ? (t < t1 ? 1 : 0) * popOut(t1 - t, 0.18) : win(t, t0, t1, .22, .16); if (k > 0) styledText(ctx, txt, W / 2, CAPTION.y + 80, CAPTION.size, { k, shadow: CAPTION.shadow, maxW: 1000 }); } }
function vignette(ctx) { const g = ctx.createRadialGradient(W / 2, H * .45, H * .35, W / 2, H * .5, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.42)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function renderAt(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  if (t >= 37.63) t += 5.01;   // v2: skip the pebbles-and-brick gag (37.63–42.64 of the original timeline)
  scene(ctx, t); vignette(ctx); if (t < 60.55) drawText(ctx, t);
  if (t > 57.8) { const y = t < 60.55 ? 1430 : lerp(1430, 870, easeIO((t - 60.55) / 0.45)); styledText(ctx, QUESTION, W / 2, y, 56, { k: pop(t - 57.8), fill: C.yellow, stroke: C.goldDark, rot: -2 }); }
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
