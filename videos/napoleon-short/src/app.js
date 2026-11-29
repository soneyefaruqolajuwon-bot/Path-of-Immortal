/* How Napoleon accidentally created Germany — Mapheld 9:16 short. */
'use strict';
const W = 1080, H = 1920, DURATION = 73.8;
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
function crownDrop(ctx, x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y - (1 - easeOut(k)) * 260); ctx.scale(s, s); ctx.fillStyle = '#F4D03F'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-50, 30); ctx.lineTo(-56, -26); ctx.lineTo(-24, 4); ctx.lineTo(0, -36); ctx.lineTo(24, 4); ctx.lineTo(56, -26); ctx.lineTo(50, 30); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
function texasCut(ctx, t, k) {   // Texas at true scale, one average county (~1,050 sq mi ≈ 32 mi square) in gold
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k); ctx.fillStyle = '#123A46'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H);
  const lat0 = 31, s = 1.05, cx = 540, cy = 860, kx = 111.32 * Math.cos(lat0 * Math.PI / 180) * s / 1.609, ky = 110.57 * s / 1.609;   // px per degree at 1.05 px per mile
  const p = new Path2D(); for (const r of GEO.tex) { for (let i = 0; i < r.length; i += 2) { const x = cx + (r[i] + 99.3) * kx, y = cy - (r[i + 1] - lat0) * ky; i ? p.lineTo(x, y) : p.moveTo(x, y); } p.closePath(); }
  ctx.fillStyle = '#B86B3A'; ctx.fill(p); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.stroke(p);
  styledText(ctx, 'TEXAS', 540, 560, 90, { fill: '#FFFFFF', stroke: C.ink, shadow: 6 });
  const sq = 32.4 * s, qx = 700, qy = 960; ctx.fillStyle = C.gold; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.fillRect(qx - sq / 2, qy - sq / 2, sq, sq); ctx.strokeRect(qx - sq / 2, qy - sq / 2, sq, sq);
  ring(ctx, qx, qy, 46, t, C.gold); ctx.restore();
  chip(ctx, 'ONE TEXAS COUNTY', 700, 1060, win(t, 32.2, 33.7) * k, { size: 36 });
  chip(ctx, 'SOME GERMAN STATES WERE SMALLER', 540, 1260, win(t, 32.7, 33.7) * k, { size: 34, stroke: C.red });
}
function scene(ctx, t) {
  initPaths();
  const onMap = t < 30.6 || (t > 33.7 && t < 68.4);
  if (onMap) {
    const c = cam(t), M = drawEurope(ctx, c);
    if (t < 8.4) { const kg = clamp((t - 0.2) / 0.4) * (1 - clamp((t - 7.83) / 0.3)); kinetic(ctx, 'WAS GERMANY ALWAYS HERE?', 250, t < 5.8 ? 1 : popOut(6.0 - t), 72);
      fillAll(ctx, M, MP.deu, C.gold, 0.85 * kg); strokeAll(ctx, M, MP.deu, '#FFF3B0', 5 / c.z, kg);
      chip(ctx, 'GERMANY', ...P(c, 10.3, 51.2), win(t, 1.44, 7.7), { size: 40 }); chip(ctx, 'FRANCE', ...P(c, 2.4, 46.8), win(t, 2.0, 7.7), { size: 30 }); chip(ctx, 'UK', ...P(c, -2.0, 53.2), win(t, 2.3, 7.7), { size: 30 }); }
    // the mosaic: shatters at 7.83, merges to ~36 (37.6–40.4), 39 (60.4–61.4), flies into one (64.9)
    if (t > 7.8 && t < 65.7) { const one = clamp((t - 64.9) / 0.6); ctx.save(); ctx.globalAlpha = 1 - one; mosaic(ctx, M, t, { k: clamp((t - 7.83) / 0.7), m36: easeIO((t - 37.6) / 2.8), m39: easeIO((t - 60.4) / 1.0) }); ctx.restore(); }
    // 6–16.7: rewind, not a country, the twist man
    odometer(ctx, t, 6.3, 1.2, 2026, 1806, v => `${Math.round(v)}`, 540, 250, 150, { k: t < 16.6 ? 1 : popOut(16.8 - t) });
    stamp(ctx, 'NOT A COUNTRY', 540, 760, t, 9.15, { size: 70, until: 11.2 });
    chip(ctx, 'THE ONE MAN WHO SHOULD HATE IT', 540, 400, win(t, 11.3, 13.8), { size: 36, stroke: C.red });
    chip(ctx, "FRANCE'S GREATEST CONQUEROR", 540, 400, win(t, 13.9, 16.6), { size: 40 });
    // 16.7–25.6: the 300-piece puzzle
    odometer(ctx, t, 18.8, 1.2, 0, 300, (v, u) => u < 1 ? `${Math.round(v)} STATES` : '300+ STATES', 540, 260, 110, { k: t < 24.0 ? 1 : popOut(24.2 - t) });
    for (const [txt, lo, la, t0] of [['KINGDOMS', 8.0, 52.8, 20.79], ['DUCHIES', 13.2, 52.0, 21.39], ['CHURCH LANDS', 7.6, 49.6, 21.96], ['FREE CITIES', 14.6, 49.2, 22.66]]) chip(ctx, txt, ...P(c, lo, la), win(t, t0, 25.5), { size: 32 });
    // 24.2–30.5: the Holy Roman Empire… neither holy, nor Roman, nor an empire (Voltaire)
    if (t > 24.1 && t < 30.6) {
      strokeAll(ctx, M, MP.hre, C.gold, 7 / c.z, win(t, 24.17, 30.4) * (0.6 + 0.4 * Math.sin(t * 9)));
      const words = [['HOLY', 300, 28.02], ['ROMAN', 420, 28.80], ['EMPIRE', 540, 29.67]];
      for (const [w, y, tx] of words) { goldLabel(ctx, w, 540, y, 96, win(t, 24.17, 30.4)); redX(ctx, 540 + w.length * 34 + 70, y, 80, clamp((t - tx) / 0.3) * popOut(30.4 - t)); }
      person(ctx, 'voltaire', 230, 1560, 330, { k: win(t, 26.4, 30.4) }); chip(ctx, 'VOLTAIRE', 230, 1000, win(t, 26.77, 30.4), { size: 34 });
      if (t > 27.2 && t < 30.4) bubble(ctx, 600, 1080, 'NONE OF THE ABOVE!', 44, [-150, 90], pop(t - 27.3) * popOut(30.4 - t));
    }
    // 33.8–45.3: weak but useful → 1803 swallowing → promotions
    if (t > 33.7 && t < 45.4) {
      kinetic(ctx, 'WEAK… BUT USEFUL', 420, win(t, 34.8, 36.4), 80);
      stamp(ctx, '1803', 540, 260, t, 36.6, { size: 110, color: '#F4D03F', rot: -6, until: 45.2 });
      for (const [txt, key, t0, dy] of [['BAVARIA', 'bav', 38.9, 0], ['WÜRTTEMBERG', 'wue', 39.2, -90], ['BADEN', 'bad', 39.5, -180]]) { const [x, y] = P(c, ...PL[key]); const kk = win(t, t0, 45.2); if (kk > 0) { chip(ctx, txt, x + (key === 'bad' ? -60 : 0), y + dy, kk, { size: 32 }); if (t < t0 + 0.8) styledText(ctx, 'GULP!', x + 40, y - 70 + dy, 54, { k: pop(t - t0) * popOut(t0 + 0.8 - t), fill: C.yellow, stroke: C.goldDark, rot: -8 }); } }
      const nk = win(t, 33.9, 45.2); person(ctx, 'napoleon', 200, 1560, 300, { k: nk });
      person(ctx, 'bavaria_king', 560, 1560, 290, { k: win(t, 41.75, 45.2) }); person(ctx, 'wurttemberg_king', 870, 1560, 290, { k: win(t, 42.45, 45.2) });
      chip(ctx, 'BAVARIA', 560, 1590, win(t, 41.75, 45.2), { size: 28 }); chip(ctx, 'WÜRTTEMBERG', 870, 1590, win(t, 42.45, 45.2), { size: 28 });
      stamp(ctx, 'PROMOTED!', 715, 1020, t, 43.1, { size: 80, color: '#2E7D32', rot: -8, until: 45.2 });
      kinetic(ctx, 'KINGDOMS NOW!', 420, win(t, 44.0, 45.2), 84);
    }
    // 45.3–50.8: 1806, dissolved, gone
    if (t > 45.3 && t < 50.9) {
      stamp(ctx, '1806', 540, 260, t, 45.83, { size: 110, color: '#F4D03F', rot: -6, until: 50.7 });
      strokeAll(ctx, M, MP.hre, C.red, 8 / c.z, win(t, 47.7, 50.6) * (0.6 + 0.4 * Math.sin(t * 12))); chip(ctx, '~1,000-YEAR EMPIRE', 540, 400, win(t, 47.8, 50.6), { size: 40 });
      stamp(ctx, 'DISSOLVED', 660, 1020, t, 49.19, { size: 90, until: 50.7 }); kinetic(ctx, 'GONE.', 1250, win(t, 50.07, 50.75), 110, -4, '#FF4D5E');
      person(ctx, 'napoleon', 200, 1560, 300, { k: win(t, 45.4, 50.6) });
    }
    // 50.8–63.1: 300 → ~36, Napoleon falls, the clock won't turn back, the kings say NOPE, 39 states
    if (t > 50.8 && t < 63.2) {
      odometer(ctx, t, 51.1, 2.6, 300, 36, (v, u) => u < 1 ? `${Math.round(v)} STATES` : '~36 STATES', 540, 260, 110, { k: t < 60.2 ? 1 : popOut(60.4 - t) });
      const fall = easeIn(clamp((t - 55.55) / 0.5)); person(ctx, fall > 0 ? 'napoleon_panic' : 'napoleon', 200, 1560 - 150 * fall, 300, { k: win(t, 50.9, 57.0), rot: 90 * fall });
      chip(ctx, 'NAPOLEON FALLS', 540, 400, win(t, 55.55, 57.0), { size: 40 });
      if (t > 56.2 && t < 58.7) { const kk = win(t, 56.3, 58.6); chip(ctx, 'TURN BACK THE CLOCK?', 540, 400, kk, { size: 40 });
        ctx.save(); ctx.translate(540, 1150); ctx.scale(kk, kk); ctx.fillStyle = '#F4F1EA'; ctx.strokeStyle = C.ink; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, 0, 110, 0, 7); ctx.fill(); ctx.stroke();
          const a = -t * 9; ctx.lineCap = 'round'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(a) * 80, -Math.cos(a) * 80); ctx.stroke(); ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(a / 12) * 50, -Math.cos(a / 12) * 50); ctx.stroke(); ctx.restore();
        if (t > 57.94) redX(ctx, 540, 1150, 220, clamp((t - 57.94) / 0.35)); }
      if (t > 58.6 && t < 61.0) { const kk = win(t, 58.85, 60.9); person(ctx, 'bavaria_nope', 330, 1560, 300, { k: kk }); person(ctx, 'wurttemberg_nope', 750, 1560, 300, { k: kk });
        bubble(ctx, 330, 1000, 'NOPE.', 46, [20, 80], pop(t - 59.2) * popOut(60.9 - t)); bubble(ctx, 750, 1000, 'OUR LAND NOW.', 40, [-20, 80], pop(t - 59.7) * popOut(60.9 - t)); }
      kinetic(ctx, '39 GERMAN STATES', 260, win(t, 60.9, 63.0), 96); chip(ctx, 'GERMAN CONFEDERATION · 1815', 540, 400, win(t, 61.3, 63.0), { size: 36 });
    }
    // 63.1–68.4: 65 years later → one empire, not Berlin
    if (t > 63.0) {
      odometer(ctx, t, 63.3, 1.0, 1806, 1871, v => `${Math.round(v)}`, 540, 250, 150, { k: t < 68.2 ? 1 : popOut(68.4 - t) });
      const kf = pop(t - 65.07); if (kf > 0) { ctx.save(); ctx.globalAlpha = 0.55 * clamp((t - 64.9) / 0.4); ctx.fillStyle = '#071318'; ctx.fillRect(0, 0, W, H); ctx.restore(); imperialFlag(ctx, 540, 860, 520, t, kf); kinetic(ctx, 'ONE EMPIRE · 1871', 1180, win(t, 65.88, 68.3), 84); }
      chip(ctx, 'BERLIN?', 540, 470, win(t, 67.5, 68.3), { size: 50 }); redX(ctx, 540, 470, 140, clamp((t - 67.9) / 0.3));
    }
    // Napoleon reveal (silhouette tease from 14.1, reveal at 15.71)
    if (t > 13.9 && t < 16.8) { const nx = 540, nfeet = 1530, nw = 420, rev = clamp((t - 15.65) / 0.35), kk = (t < 14.3 ? pop(t - 13.95) : 1) * popOut(16.75 - t);
      ctx.save(); ctx.translate(nx, nfeet); ctx.scale(kk, kk); ctx.translate(-nx, -nfeet); silhouette(ctx, g => person(g, 'napoleon', nx, nfeet, nw, {}), rev); ctx.restore();
      goldLabel(ctx, 'NAPOLEON', 540, 740, 96, win(t, 15.71, 16.7)); }
  }
  // 30.55–33.8: Texas, true scale
  if (t > 30.5 && t < 33.9) texasCut(ctx, t, clamp((t - 30.55) / 0.3) * (t > 33.6 ? 1 - clamp((t - 33.6) / 0.3) : 1));
  // 68.3–73.8: Versailles, then the card
  if (t > 68.2) {
    const k = clamp((t - 68.27) / 0.35); versailles(ctx, t, k); imperialFlag(ctx, 540, 640, 280, t, k);
    chip(ctx, "FRANCE'S OWN PALACE", 540, 330, win(t, 68.66, 71.4), { size: 44 });
    goldLabel(ctx, 'VERSAILLES', 540, 450, 110, win(t, 70.64, 71.45) * k);
    if (t > 71.4) { const kc = clamp((t - 71.45) / 0.3); dim(ctx, 0.74 * kc); title(ctx, 'THE FRENCHMAN\nWHO BUILT GERMANY', 520, pop(t - 71.5), 100); person(ctx, 'napoleon_panic', 540, 1560, 360, { k: pop(t - 71.75) }); }
  }
  flash(ctx, clamp((t - 7.83) / 0.35)); flash(ctx, clamp((t - 65.07) / 0.35));
}
const QUESTION = 'WOULD GERMANY EXIST\nWITHOUT NAPOLEON? 👇';
const CAPTIONS = [
  [0.0, 1.4, 'Look at a map of Europe…'], [1.4, 3.4, '…ALWAYS been there?'], [3.4, 5.9, 'one big, solid block'],
  [6.05, 7.75, 'But 220 years ago…'], [7.75, 9.8, "Germany didn't exist"], [9.8, 11.2, 'who made it possible?'], [11.2, 13.8, 'the man who should hate it'], [13.8, 15.65, 'the greatest conqueror…'], [15.65, 16.65, 'NAPOLEON'],
  [16.8, 18.7, 'Back then, central Europe…'], [18.7, 20.7, '300+ tiny states'], [20.7, 21.9, 'kingdoms, duchies'], [21.9, 23.4, 'church lands, free cities'], [23.4, 25.5, 'the Holy Roman Empire'],
  [25.65, 27.6, 'which, as Voltaire joked…'], [27.6, 28.75, 'was neither holy…'], [28.75, 29.55, 'nor Roman…'], [29.55, 30.45, 'nor an empire'],
  [30.6, 32.3, 'Some of these states…'], [32.3, 33.7, 'smaller than a Texas county'],
  [33.85, 35.2, 'He wanted them weak…'], [35.2, 36.05, '…but useful'], [36.05, 37.5, 'From 1803…'], [37.5, 40.4, 'allies swallowed neighbors'], [40.4, 41.7, '…and got promotions'], [41.7, 43.0, 'Bavaria? Württemberg?'], [43.0, 45.2, 'Congrats: KINGDOMS now!'],
  [45.35, 47.7, 'In 1806, under his pressure…'], [47.7, 50.0, '1,000-year empire: dissolved'], [50.0, 50.75, 'GONE'],
  [50.85, 52.4, '300+ pieces…'], [52.4, 54.45, 'down to about three dozen'], [54.45, 56.0, 'When Napoleon fell…'], [56.0, 57.9, 'Europe tried to rewind…'], [57.9, 58.6, "…and couldn't"], [58.6, 60.65, 'new kings kept the land'], [60.65, 63.0, 'only 39 German states left'],
  [63.15, 64.5, '65 years later…'], [64.5, 66.5, 'Germany: ONE empire'], [66.5, 68.2, 'the party? Not in Berlin…'], [68.2, 70.55, "…but in France's own palace"], [70.55, 71.4, 'VERSAILLES'],
];
function drawText(ctx, t) { for (const [t0, t1, txt] of CAPTIONS) { const k = t0 === 0 ? (t < t1 ? 1 : 0) * popOut(t1 - t, 0.18) : win(t, t0, t1, .22, .16); if (k > 0) styledText(ctx, txt, W / 2, CAPTION.y + 80, CAPTION.size, { k, shadow: CAPTION.shadow, maxW: 1000 }); } }
function vignette(ctx) { const g = ctx.createRadialGradient(W / 2, H * .45, H * .35, W / 2, H * .5, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.42)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function renderAt(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  scene(ctx, t); vignette(ctx); if (t < 71.45) drawText(ctx, t);
  if (t > 68.7) { const y = t < 71.45 ? 1430 : lerp(1430, 870, easeIO((t - 71.45) / 0.45)); styledText(ctx, QUESTION, W / 2, y, 56, { k: pop(t - 68.7), fill: C.yellow, stroke: C.goldDark, rot: -2 }); }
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
