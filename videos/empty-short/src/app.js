/* Why 95% of humans live on 10% of the land — Mapheld 9:16 short. */
'use strict';
const W = 1080, H = 1920, DURATION = 62.75;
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




// ------------------------------------------------------------------ the night globe (orthographic)
const GR = 440, GX = 540, GY = 880;
function orth(lon, lat, l0, p0) {
  const d = Math.PI / 180, la = lat * d, dl = (lon - l0) * d, pp = p0 * d;
  const cc = Math.sin(pp) * Math.sin(la) + Math.cos(pp) * Math.cos(la) * Math.cos(dl);
  let x = Math.cos(la) * Math.sin(dl), y = Math.cos(pp) * Math.sin(la) - Math.sin(pp) * Math.cos(la) * Math.cos(dl);
  if (cc < 0) { const n = Math.hypot(x, y) || 1; x /= n; y /= n; }
  return [GX + x * GR, GY - y * GR, cc];
}
function globe(ctx, t, o) {   // o: { l0, p0, k, lights, uni, land }
  const k = o.k; if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k);
  const ga = ctx.createRadialGradient(GX, GY, GR * 0.95, GX, GY, GR * 1.18); ga.addColorStop(0, 'rgba(90,170,220,0.45)'); ga.addColorStop(1, 'rgba(90,170,220,0)'); ctx.fillStyle = ga; ctx.beginPath(); ctx.arc(GX, GY, GR * 1.18, 0, 7); ctx.fill();
  const go = ctx.createRadialGradient(GX - GR * 0.3, GY - GR * 0.3, GR * 0.1, GX, GY, GR); go.addColorStop(0, '#163A4C'); go.addColorStop(1, '#081822'); ctx.fillStyle = go; ctx.beginPath(); ctx.arc(GX, GY, GR, 0, 7); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(GX, GY, GR, 0, 7); ctx.clip();
  const p = new Path2D(); for (const r of GEO.wide) { let any = false; const pts = []; for (let i = 0; i < r.length; i += 2) { const q = orth(r[i], r[i + 1], o.l0, o.p0); pts.push(q); if (q[2] > 0) any = true; } if (!any) continue; pts.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); p.closePath(); }
  ctx.fillStyle = o.land || '#22343A'; ctx.fill(p, 'evenodd'); ctx.strokeStyle = 'rgba(120,170,180,0.35)'; ctx.lineWidth = 1.5; ctx.stroke(p);
  // lights
  const L = o.lights || 0;
  if (L > 0) {
    ctx.globalCompositeOperation = 'lighter';
    for (const [lo, la] of GEO.dense) { const q = orth(lo, la, o.l0, o.p0); if (q[2] <= 0.05) continue; ctx.globalAlpha = 0.55 * L * q[2]; ctx.fillStyle = '#FFC94D'; ctx.beginPath(); ctx.arc(q[0], q[1], 2.2, 0, 7); ctx.fill(); }
    for (const [lo, la, pop] of GEO.cities) { const q = orth(lo, la, o.l0, o.p0); if (q[2] <= 0.05) continue; const r = 3 + Math.sqrt(pop) * 2.3, g = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], r * 3);
      g.addColorStop(0, 'rgba(255,236,170,0.95)'); g.addColorStop(0.3, 'rgba(255,190,70,0.55)'); g.addColorStop(1, 'rgba(255,170,40,0)'); ctx.globalAlpha = L * q[2]; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(q[0], q[1], r * 3, 0, 7); ctx.fill(); }
    ctx.globalCompositeOperation = 'source-over';
  }
  if (o.uni > 0) { for (let i = 0; i < GEO.uni.length; i++) { const [lo, la] = GEO.uni[i], q = orth(lo, la, o.l0, o.p0); if (q[2] <= 0.05) continue; const kk = o.uni * clamp((o.uniT || 1) * 1.5 - (i / GEO.uni.length) * 0.5);
    if (kk <= 0) continue; ctx.globalAlpha = kk; ctx.fillStyle = '#FFE08A'; ctx.beginPath(); ctx.arc(q[0], q[1], 4.5, 0, 7); ctx.fill(); } }
  ctx.restore();
  ctx.globalAlpha = clamp(k) * 0.5; ctx.strokeStyle = 'rgba(160,210,230,0.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(GX, GY, GR, 0, 7); ctx.stroke();
  ctx.restore();
}
function starfield(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#040C12'); g.addColorStop(1, '#0B2430'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const r = rnd(5); for (let i = 0; i < 120; i++) { const x = r() * W, y = r() * H, s = 1 + r() * 2, ph = r() * 6.28; ctx.globalAlpha = 0.3 + 0.6 * Math.abs(Math.sin(t * (0.6 + r()) + ph)); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
}
function brickWall(ctx, x, y, w, h, k, col = '#B5523B') {   // a small brick-wall icon, bottom-centre at (x,y)
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 3;
  const rows = 3, bh = h / rows; for (let rI = 0; rI < rows; rI++) { const off = rI % 2 ? w / 6 : 0; for (let xx = -w / 2 - off; xx < w / 2; xx += w / 3) { const x0 = Math.max(-w / 2, xx), x1 = Math.min(w / 2, xx + w / 3); ctx.fillRect(x0, -h + rI * bh, x1 - x0, bh); ctx.strokeRect(x0, -h + rI * bh, x1 - x0, bh); } }
  ctx.restore();
}
// ------------------------------------------------------------------ China (equirectangular around 104E 36N) and North America (Mercator)
const CN = { lon0: 104.5, lat0: 36, k: 15.5, x: 540, y: 820 };
function cnP(lon, lat) { return [CN.x + (lon - CN.lon0) * CN.k * Math.cos(CN.lat0 * Math.PI / 180), CN.y - (lat - CN.lat0) * CN.k]; }
function cnPath(key) { const p = new Path2D(); for (const r of GEO[key]) { for (let i = 0; i < r.length; i += 2) { const [x, y] = cnP(r[i], r[i + 1]); i ? p.lineTo(x, y) : p.moveTo(x, y); } p.closePath(); } return p; }
let CNE = null, CNW = null, CNDOTS = null;
function chinaInit(ctx) { if (CNE) return; CNE = cnPath('chnE'); CNW = cnPath('chnW');
  CNDOTS = []; for (const [lo, la] of GEO.dense) { const q = cnP(lo, la); if (ctx.isPointInPath(CNE, q[0], q[1]) || ctx.isPointInPath(CNW, q[0], q[1])) CNDOTS.push(q); }
  for (const [lo, la, pop] of GEO.cities) { const q = cnP(lo, la); if (ctx.isPointInPath(CNE, q[0], q[1]) || ctx.isPointInPath(CNW, q[0], q[1])) CNDOTS.push([q[0], q[1], pop]); } }
const HU_A = [98.49, 25.02], HU_B = [127.49, 50.25];
function huLine(ctx, k, col = '#C0392B', w = 9) { if (k <= 0) return; const a = cnP(...HU_A), b = cnP(...HU_B); ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 8;
  ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(lerp(a[0], b[0], k), lerp(a[1], b[1], k)); ctx.stroke(); ctx.restore(); }
const NA = { cx: -97, cy: -mercY(53), z: 10.6, sx: W / 2, sy: 860 };
function naPath(key) { const M = camMatrix(NA), p = new Path2D(); for (const r of GEO[key]) { for (let i = 0; i < r.length; i += 2) { const q = M.transformPoint(new DOMPoint(r[i], -mercY(r[i + 1]))); i ? p.lineTo(q.x, q.y) : p.moveTo(q.x, q.y); } p.closePath(); } return p; }
let NAP = null;
function mountainIcon(ctx, x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#7E786C'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-50, 30); ctx.lineTo(-10, -40); ctx.lineTo(10, -10); ctx.lineTo(25, -30); ctx.lineTo(55, 30); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(-10, -40); ctx.lineTo(-22, -18); ctx.lineTo(0, -22); ctx.closePath(); ctx.fill(); ctx.restore(); }
function duneIcon(ctx, x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#E3B26B'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-60, 20); ctx.quadraticCurveTo(-25, -30, 5, 20); ctx.quadraticCurveTo(30, -15, 60, 20); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#F4D03F'; ctx.beginPath(); ctx.arc(40, -30, 12, 0, 7); ctx.fill(); ctx.restore(); }

// ------------------------------------------------------------------ storyboard (real time = voice time)
function scene(ctx, t) {
  // ===== 0–13.0 and 22.2–29.2: the night globe (turns from the Americas toward Asia so viewers can find home)
  if (t < 29.2) {
    starfield(ctx, t);
    const l0 = t < 13 ? lerp(-85, 70, easeIO(t / 12.9)) : lerp(30, 90, clamp((t - 22.2) / 7)), p0 = 22;
    const onGlobe = t < 13.2 || t > 22.15, gk = t < 13.2 ? (t > 12.9 ? 1 - clamp((t - 12.9) / 0.3) : 1) : clamp((t - 22.2) / 0.3) * (t > 28.85 ? 1 - clamp((t - 28.85) / 0.3) : 1);
    if (onGlobe) {
      const glowUp = 1 + 0.6 * win(t, 8.79, 12.8) * (0.5 + 0.5 * Math.sin(t * 6));
      globe(ctx, t, { l0, p0, k: gk, lights: Math.min(1.6, glowUp), uni: t < 3.89 ? clamp((t - 2.19) / 0.3) : 1 - clamp((t - 3.89) / 0.5), uniT: clamp((t - 2.19) / 1.1) });
      kinetic(ctx, 'WHERE DO 8 BILLION PEOPLE LIVE?', 250, t < 3.6 ? 1 : popOut(3.8 - t), 66);
      chip(ctx, 'EVERYWHERE?', 540, 400, win(t, 2.5, 3.9), { size: 46 });
      odometer(ctx, t, 4.34, 1.1, 0, 95, v => `${Math.round(v)}% OF HUMANS`, 540, 250, 104, { k: t < 12.7 ? 1 : popOut(12.9 - t) });
      kinetic(ctx, 'ON ~10% OF THE LAND', 380, win(t, 7.32, 12.8), 74, 2, '#FFFFFF');
      chip(ctx, '⏸ PAUSE: FIND WHERE YOU LIVE', 540, 1420, win(t, 8.79, 10.2), { size: 40, stroke: C.yellow });
      chip(ctx, "YOU'RE PROBABLY IN THE GLOW", 540, 1420, win(t, 10.26, 12.8), { size: 40, stroke: C.yellow });
      // 22.2–29.1: not out of room — invisible walls — the first one, seen with a pencil
      chip(ctx, 'RAN OUT OF ROOM?', 540, 330, win(t, 22.4, 23.95), { size: 48 }); redX(ctx, 540, 330, 130, clamp((t - 23.2) / 0.35) * popOut(23.95 - t));
      if (t > 24.5) { kinetic(ctx, 'INVISIBLE WALLS', 300, win(t, 25.12, 29.0), 96); for (const [lo, la, i] of [[15, 23, 0], [45, 23, 1], [88, 33, 2], [100, 62, 3]]) { const q = orth(lo, la, l0, p0); if (q[2] > 0.1) brickWall(ctx, q[0], q[1], 90, 60, pop(t - 24.65 - i * 0.15) * popOut(29.0 - t)); } }
      chip(ctx, '✏️ ONE WAS DRAWN WITH A PENCIL', 540, 1420, win(t, 26.36, 28.4), { size: 36 });
      if (t > 26.9 && t < 28.45) { const u = clamp((t - 26.97) / 1.3), ax = 600, ay = 980, bx = 860, by = 700; ctx.save(); ctx.strokeStyle = '#E8E2C8'; ctx.lineWidth = 7; ctx.setLineDash([4, 8]); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(lerp(ax, bx, u), lerp(ay, by, u)); ctx.stroke(); ctx.restore(); styledText(ctx, '✏️', lerp(ax, bx, u) + 30, lerp(ay, by, u) - 30, 80, { shadow: 0 }); }
    }
  }
  // ===== 13.0–22.3: everyone fits in Los Angeles
  if (t > 12.9 && t < 22.4) {
    const k = clamp((t - 12.95) / 0.3) * (t > 22.0 ? 1 - clamp((t - 22.0) / 0.3) : 1);
    ctx.save(); ctx.globalAlpha = k; starfield(ctx, t); ctx.restore();
    const shrink = easeIO((t - 20.38) / 0.9);
    if (shrink > 0) globe(ctx, t, { l0: -100, p0: 30, k: k * clamp(shrink * 2), lights: 0, land: '#2A3E44' });
    const la = orth(-118.25, 34.05, -100, 30), side = lerp(660, 10, shrink), cx = lerp(540, la[0], shrink), cy = lerp(900, la[1], shrink);
    if (t > 14.6) {
      const sk = pop(t - 14.68) * k; ctx.save(); ctx.globalAlpha = clamp(sk); ctx.translate(cx, cy); ctx.scale(Math.min(1, sk), Math.min(1, sk));
      ctx.fillStyle = 'rgba(244,208,63,0.12)'; ctx.fillRect(-side / 2, -side / 2, side, side); ctx.setLineDash([16, 10]); ctx.strokeStyle = C.gold; ctx.lineWidth = Math.max(2, 6 * (1 - shrink)); ctx.strokeRect(-side / 2, -side / 2, side, side); ctx.setLineDash([]);
      const n = 54, fillK = easeOut((t - 15.0) / 2.4), cell = side / n, r = rnd(3);
      ctx.fillStyle = '#FFD43B'; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { if (r() > fillK * 1.05) continue; ctx.beginPath(); ctx.arc(-side / 2 + (i + 0.5) * cell, -side / 2 + (j + 0.5) * cell, cell * 0.38, 0, 7); ctx.fill(); }
      ctx.restore();
      if (shrink < 0.3) { goldLabel(ctx, 'LOS ANGELES', 540, 520, 70, win(t, 17.78, 20.5)); chip(ctx, 'CITY AREA ≈ 500 SQ MI', 540, 610, win(t, 17.95, 20.5), { size: 34 }); }
      if (shrink > 0.8) ring(ctx, cx, cy, 30, t, C.gold);
    }
    chip(ctx, 'HOW EMPTY IS THE REST?', 540, 330, win(t, 13.06, 14.6), { size: 46 });
    odometer(ctx, t, 15.0, 1.6, 0, 8e9, v => `${fmt(v)} PEOPLE`, 540, 300, 82, { k: t < 20.2 ? k : popOut(20.4 - t) });
    chip(ctx, 'TIGHTER THAN A CONCERT FRONT ROW', 540, 1300, win(t, 18.68, 20.3), { size: 36 });
    chip(ctx, 'THE REST OF THE PLANET: EMPTY', 540, 330, win(t, 20.98, 22.15), { size: 42 });
  }
  // ===== 29.1–51.0: 1935, Hu Huanyong's line (parchment → map)
  if (t > 29.05 && t < 51.2) {
    const kp = clamp((t - 29.11) / 0.3) * (t > 50.75 ? 1 - clamp((t - 50.75) / 0.3) : 1); chinaInit(ctx);
    const color = clamp((t - 36.16) / 0.6);
    ctx.save(); ctx.globalAlpha = kp;
    if (color < 1) cutWorld(ctx, 1, 'parchment', t);
    if (color > 0) { ctx.globalAlpha = kp * color; ctx.fillStyle = C.ocean; ctx.fillRect(0, 0, W, H); ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = kp; }
    const sep = '#9C7A50', gold = clamp((t - 45.0) / 0.8), emp = 0.6 * gold;
    ctx.fillStyle = color > 0.5 ? mixCol('#8A855C', '#5E5B44', emp) : sep; ctx.fill(CNW); ctx.fillStyle = color > 0.5 ? mixCol('#8A855C', '#C9A227', gold) : sep; ctx.fill(CNE);
    ctx.strokeStyle = '#3B2A14'; ctx.lineWidth = 4; ctx.stroke(CNW); ctx.stroke(CNE);
    if (color < 0.5) { const a = cnP(...HU_A), b = cnP(...HU_B); ctx.save(); const both = new Path2D(); both.addPath(CNW); both.addPath(CNE); ctx.clip(both); ctx.strokeStyle = sep; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(a[0] - (b[0] - a[0]), a[1] - (b[1] - a[1])); ctx.lineTo(b[0] + (b[0] - a[0]), b[1] + (b[1] - a[1])); ctx.stroke(); ctx.restore(); }
    const pk = clamp((t - 32.27) / 0.9);
    if (pk > 0) { ctx.fillStyle = '#7A1F1F'; for (const d of CNDOTS) { const rr = d[2] ? 3 + Math.sqrt(d[2]) * 1.6 : 2.4; ctx.globalAlpha = kp * pk * 0.85; ctx.beginPath(); ctx.arc(d[0], d[1], rr, 0, 7); ctx.fill(); } ctx.globalAlpha = kp; }
    huLine(ctx, clamp((t - 34.49) / 0.8), '#C0392B', 9);
    if (t > 39.5) { for (const [lo, la, d] of [[84, 30.5, 0], [93, 31, 0.15], [78, 33.5, 0.3]]) mountainIcon(ctx, ...cnP(lo, la), 1.0, pop(t - 39.63 - d) * popOut(50.75 - t)); }
    if (t > 40.8) { for (const [lo, la, d] of [[83, 41.5, 0], [102, 42, 0.15]]) duneIcon(ctx, ...cnP(lo, la), 1.0, pop(t - 40.88 - d) * popOut(50.75 - t)); }
    if (t > 41.2) { const a = cnP(...HU_A), b = cnP(...HU_B); for (let i = 0; i <= 6; i++) { const u = i / 6; brickWall(ctx, lerp(a[0], b[0], u), lerp(a[1], b[1], u) + 20, 70, 44, pop(t - 41.3 - i * 0.06) * popOut(50.75 - t)); } }
    ctx.restore();
    stamp(ctx, '1935', 540, 300, t, 29.3, { size: 110, color: '#7A1F1F', rot: -6, until: 36.0 });
    chip(ctx, 'HU HUANYONG · GEOGRAPHER', 540, 420, win(t, 31.46, 33.75), { size: 36 });
    chip(ctx, 'ONE DIAGONAL LINE', 540, 420, win(t, 34.0, 36.1), { size: 40 });
    person(ctx, 'hu', 230, 1560, 330, { k: win(t, 30.3, 36.1) * kp });
    chip(ctx, 'FLAT & WET', ...cnP(116, 31), win(t, 36.75, 44.3), { size: 34 });
    chip(ctx, 'MOUNTAINS', ...cnP(86, 27.5), win(t, 39.63, 44.3), { size: 30 }); chip(ctx, 'DESERTS', ...cnP(92, 44), win(t, 40.88, 44.3), { size: 30 });
    if (t > 42.4 && t < 43.9) styledText(ctx, '?!', 760, 560, 130, { k: pop(t - 42.54) * popOut(43.85 - t), fill: C.yellow, stroke: C.goldDark, rot: 8 });
    person(ctx, 'hu_point', 230, 1560, 330, { k: win(t, 36.2, 44.3) * kp });
    chip(ctx, 'STILL TRUE TODAY', 540, 330, win(t, 43.42, 44.9), { size: 44 });
    odometer(ctx, t, 45.0, 1.0, 0, 94, v => `${Math.round(v)}%`, ...cnP(115, 34), 120, { k: t < 50.6 ? 1 : popOut(50.8 - t) });
    odometer(ctx, t, 45.8, 0.8, 0, 6, v => `${Math.round(v)}%`, ...cnP(90, 36.8), 96, { k: t < 50.6 ? 1 : popOut(50.8 - t), fill: '#E8E2C8' });
    chip(ctx, '1.4 BILLION PEOPLE', 540, 330, win(t, 46.37, 49.0), { size: 44 });
    chip(ctx, 'ON LESS THAN HALF THE LAND', 540, 330, win(t, 49.14, 50.7), { size: 40 });
  }
  // ===== 50.9–61.3: one of four walls — the ice wall (Canada)
  if (t > 50.8) {
    if (!NAP) NAP = { can: naPath('can'), usa: naPath('usa'), strip: naPath('strip') };
    const k = clamp((t - 50.87) / 0.3);
    ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = C.ocean; ctx.fillRect(0, 0, W, H); ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H);
    const ice = clamp((t - 53.46) / 0.6);
    ctx.fillStyle = '#8A855C'; ctx.fill(NAP.usa); ctx.fillStyle = mixCol('#8A855C', '#DCEFF5', ice); ctx.fill(NAP.can, 'evenodd');
    ctx.strokeStyle = C.coast; ctx.lineWidth = 2.5; ctx.stroke(NAP.usa); ctx.stroke(NAP.can);
    const sk = clamp((t - 59.10) / 0.5); if (sk > 0) { ctx.fillStyle = `rgba(255,201,77,${0.9 * sk})`; ctx.fill(NAP.strip, 'evenodd'); ctx.strokeStyle = `rgba(255,236,170,${sk})`; ctx.lineWidth = 3; ctx.stroke(NAP.strip); }
    ctx.restore();
    const M = camMatrix(NA), pt = (lo, la) => { const q = M.transformPoint(new DOMPoint(lo, -mercY(la))); return [q.x, q.y]; };
    // the four walls: one done (rock & sand), one next (ice), two still hidden
    if (t < 53.5) { const kk = win(t, 51.0, 53.3); kinetic(ctx, 'WALL 1 OF 4', 300, kk, 96);
      [['ROCK & SAND', C.gold], ['?', '#5A6A70'], ['?', '#5A6A70'], ['?', '#5A6A70']].forEach(([txt, col], i) => { const x = 180 + i * 240; brickWall(ctx, x, 560, 150, 96, pop(t - 51.44 - i * 0.12) * popOut(54.4 - t), col); chip(ctx, txt, x, 600, pop(t - 51.6 - i * 0.12) * popOut(54.4 - t), { size: 26 }); }); }
    kinetic(ctx, 'THE ICE WALL', 300, win(t, 53.46, 54.85), 96, -3, '#BFE6F5');
    if (t > 54.9 && t < 56.9) { const kg = win(t, 54.94, 56.75), [dx0, dy] = pt(-139.43, 64.06), dx = Math.max(150, dx0); ring(ctx, dx, dy, 50, t, C.gold); for (let i = 0; i < 6; i++) { const a = i * 1.05 + t * 0.6; styledText(ctx, '🪙', dx + Math.cos(a) * 70, dy + Math.sin(a) * 50 - 20, 44, { k: kg * pop(t - 54.94 - i * 0.08), shadow: 0 }); }
      chip(ctx, 'THE KLONDIKE, 1896', dx + 60, dy + 100, kg, { size: 30 }); kinetic(ctx, 'THE BIGGEST GOLD RUSH IN HISTORY', 300, kg, 62); }
    goldLabel(ctx, 'CANADA', ...pt(-100, 61), 64, win(t, 53.5, 63.4)); goldLabel(ctx, 'UNITED STATES', ...pt(-99, 39.5), 46, win(t, 54.0, 63.4));
    kinetic(ctx, '2 OUT OF 3 CANADIANS', 300, win(t, 56.86, 60.9), 78);
    chip(ctx, 'WITHIN ~60 MILES OF THE US BORDER', 540, 420, win(t, 59.10, 60.9), { size: 34 });
    person(ctx, 'canada', 200, 1560, 300, { k: win(t, 53.5, 56.7) });
    if (t > 60.95) { const kc = clamp((t - 61.01) / 0.3); dim(ctx, 0.74 * kc); title(ctx, '95% OF US\nON 10% OF THE LAND', 520, pop(t - 61.06), 100); if (window.TIKTOK) { const kc2 = pop(t - 61.2); chip(ctx, 'FULL VIDEO ON YOUTUBE', W / 2, 1180, kc2, { size: 50 }); styledText(ctx, 'SEARCH: MAPHELD', W / 2, 1290, 64, { k: kc2 * (1 + 0.04 * Math.sin(t * 8)), fill: C.yellow, stroke: C.goldDark, rot: -2 }); } else person(ctx, 'hu_point', 540, 1560, 340, { k: pop(t - 61.31) }); }
  }
  flash(ctx, clamp((t - 3.89) / 0.35)); flash(ctx, clamp((t - 36.16) / 0.35));
}
function mixCol(a, b, u) { const pa = [1, 3, 5].map(i => parseInt(a.substr(i, 2), 16)), pb = [1, 3, 5].map(i => parseInt(b.substr(i, 2), 16)); return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * clamp(u)).toString(16).padStart(2, '0')).join(''); }
const QUESTION = 'WOULD YOU LIVE ON THE\nEMPTY SIDE OF EARTH? 👇';
const CAPTIONS = [
  [0.0, 1.2, 'Earth at night…'],
  [1.2, 3.7, 'feels like we spread out everywhere'],
  [3.85, 5.5, 'But roughly 95%'],
  [5.5, 6.95, 'of all 8 billion of us'],
  [6.95, 8.7, 'live on ~10% of the land'],
  [8.7, 10.2, 'Pause: find where you live'],
  [10.2, 12.8, "you're almost certainly in the glow"],
  [13.0, 14.6, 'How empty is the rest?'],
  [14.6, 16.4, 'All 8 billion of us'],
  [16.4, 18.6, 'could squeeze into LA'],
  [18.6, 20.3, 'tighter than a concert front row'],
  [20.3, 22.1, 'and leave the planet empty'],
  [22.3, 24.05, 'Not out of room…'],
  [24.05, 25.65, 'most of Earth is walled off'],
  [25.65, 26.3, 'invisible walls'],
  [26.3, 28.3, 'one was drawn with a pencil'],
  [28.45, 29.65, 'In 1935…'],
  [29.65, 31.5, 'geographer Hu Huanyong'],
  [31.5, 33.0, "mapped where people lived"],
  [33.0, 35.4, 'and drew one diagonal line'],
  [35.4, 38.2, 'east: flat, wet plains, rivers'],
  [38.2, 40.9, 'west: mountains and deserts'],
  [41.1, 42.6, 'The result was shocking'],
  [42.6, 43.6, '…and still is'],
  [43.6, 45.6, 'today about 94%'],
  [45.6, 47.3, "of China's 1.4 billion"],
  [47.3, 48.4, 'live east of his line'],
  [48.4, 50.05, 'on less than half the land'],
  [50.2, 52.6, 'just ONE of four walls'],
  [52.6, 54.1, 'another is made of ice'],
  [54.1, 56.0, 'it broke the biggest gold rush'],
  [56.0, 58.3, 'it keeps 2 out of 3 Canadians'],
  [58.3, 60.3, 'within 60 miles of the US border'],
];
function drawText(ctx, t) { for (const [t0, t1, txt] of CAPTIONS) { const k = t0 === 0 ? (t < t1 ? 1 : 0) * popOut(t1 - t, 0.18) : win(t, t0, t1, .22, .16); if (k > 0) styledText(ctx, txt, W / 2, CAPTION.y + 80, CAPTION.size, { k, shadow: CAPTION.shadow, maxW: 1000 }); } }
function vignette(ctx) { const g = ctx.createRadialGradient(W / 2, H * .45, H * .35, W / 2, H * .5, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.42)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function renderAt(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  const ts = t < 28.41 ? t : t + (t < 50.16 ? 0.70 : 0.71);   // v4 voice: new lines 4 and 7; scenes keep their old clock
  scene(ctx, ts); vignette(ctx); if (t < 60.3) drawText(ctx, t);
  if (t > 57.0) { const y = t < 60.3 ? 1430 : lerp(1430, 870, easeIO((t - 60.3) / 0.45)); styledText(ctx, QUESTION, W / 2, y, 56, { k: pop(t - 57.0), fill: C.yellow, stroke: C.goldDark, rot: -2 }); }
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
