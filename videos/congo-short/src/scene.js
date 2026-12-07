// ================================================================== Why can't ships sail into Africa? The Congo rapids (9:16)
function darkBg(ctx, a = '#0B1A24', b = '#16303B') { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function lineTo2(ctx, pts, k, col, w, dash) {   // draw a polyline progressively (pts in screen coords); returns the pen position
  if (k <= 0) return pts[0]; let tot = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; } const L = tot * clamp(k);
  let end = pts[0]; const path = () => { ctx.beginPath(); ctx.moveTo(...pts[0]); let acc = 0; for (let i = 1; i < pts.length; i++) { const d = seg[i - 1]; if (acc + d >= L) { const u = (L - acc) / d; end = [lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)]; ctx.lineTo(...end); return; } ctx.lineTo(...pts[i]); acc += d; end = pts[i]; } };
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash); ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = w + 6; path(); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = w; path(); ctx.stroke(); ctx.restore(); return end; }
function iconX(ctx, e, x, y, s, k, kx) { emo(ctx, e, x, y, s, k); if (kx > 0) redX(ctx, x, y, s * 1.1, kx); }

// ------------------------------------------------------------------ Mercator map (kit cam/camMatrix), rivers
const RIVER = '#5FD3FF';
function amap(ctx, c, o = {}) {
  ctx.fillStyle = C.ocean; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = 0.7; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  const M = camMatrix(c), land = new Path2D(); land.addPath(wpath(c.z >= 18 ? 'det' : 'wide'), M);
  ctx.save(); ctx.translate(7, 10); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fill(land, 'evenodd'); ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(44,106,120,0.6)'; ctx.lineWidth = 12; ctx.stroke(land); ctx.restore();
  ctx.fillStyle = o.land || C.land; ctx.fill(land, 'evenodd');
  ctx.save(); ctx.clip(land, 'evenodd'); ctx.globalAlpha = 0.85; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  if (o.cod) fillW(ctx, c, 'cod', '#C9A227', 0.25 * o.cod);
  if (o.lakes) fillW(ctx, c, 'lakes', C.ocean, 1);
  ctx.strokeStyle = C.coast; ctx.lineWidth = 2.2; ctx.stroke(land); return M; }
const scr = (c, pts) => pts.map(([lo, la]) => P(c, lo, la));
function lineGeo(lines) { return lines.map(l => { const a = []; for (let i = 0; i < l.length; i += 2) a.push([l[i], l[i + 1]]); return a; }); }
function river(ctx, c, pts, col, w, k = 1, t = 0, flow = false) {   // pts: [lon,lat]; k = how much is drawn
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = 0.45; lineTo2(ctx, scr(c, pts), k, col, w + 10); ctx.restore();
  ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 18; lineTo2(ctx, scr(c, pts), k, col, w); ctx.restore();
  if (flow) { ctx.save(); ctx.globalAlpha = 0.8; ctx.lineDashOffset = -t * 60; lineTo2(ctx, scr(c, pts), k, 'rgba(255,255,255,0.85)', w * 0.35, [18, 46]); ctx.restore(); } }
let CG = null;
function congoParts() {   // main stem Kisangani -> sea, split at Kinshasa and Matadi
  if (CG) return CG; const m = lineGeo([GEO.riv.congo[4]])[0];
  const iK = m.findIndex(([x, y]) => x < 15.45 && y < -4.0), iM = m.findIndex(([x]) => x < 13.47);
  const est = m.slice(iM).concat([[12.75, -5.98], [12.25, -6.06]]);
  const upTrib = lineGeo(GEO.riv.congo.slice(0, 4));
  return (CG = { up: m.slice(0, iK + 1), rap: m.slice(iK, iM + 1), est: [[13.47, -5.82]].concat(est), all: m.concat([[12.75, -5.98], [12.25, -6.06]]), trib: upTrib }); }
function rapidsFx(ctx, c, k, t) {   // white water along the rapids stretch
  if (k <= 0) return; const p = scr(c, congoParts().rap); ctx.save(); ctx.globalAlpha = 0.9; lineTo2(ctx, p, k, '#FFFFFF', 16, [6, 14]); ctx.restore();
  const r = rnd(5); const n = Math.floor(p.length * k); for (let i = 1; i < n; i++) { const [x, y] = p[i]; const s = 8 + 6 * Math.sin(t * 9 + i * 1.7); ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.arc(x + (r() - 0.5) * 16, y + (r() - 0.5) * 16, Math.max(2, s * 0.5), 0, 7); ctx.fill(); } }
const CB = cam(20.5, -3.4, 36, 800), LOW = cam(13.85, -5.15, 270, 820), AFR = cam(18, 2, 14.6, 800), NA = cam(-91.5, 37.5, 30, 800);
function shipEmo(ctx, x, y, s, k, t, bob = 1) { emo(ctx, '🚢', x, y + Math.sin(t * 3) * 6 * bob, s, k); }
function along(c, pts, u) { const p = scr(c, pts); let tot = 0; const d = []; for (let i = 1; i < p.length; i++) { d.push(Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); tot += d[i - 1]; } let L = tot * clamp(u); for (let i = 1; i < p.length; i++) { if (L <= d[i - 1]) { const v = L / d[i - 1]; return [lerp(p[i - 1][0], p[i][0], v), lerp(p[i - 1][1], p[i][1], v)]; } L -= d[i - 1]; } return p[p.length - 1]; }
function port(ctx, x, y, s, k) {   // Matadi: a dock with a crane
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.lineJoin = 'round';
  ctx.fillStyle = '#7A5A3A'; ctx.fillRect(-46, -6, 92, 18); ctx.strokeRect(-46, -6, 92, 18);
  ctx.fillStyle = '#F2B830'; ctx.fillRect(-30, -80, 12, 74); ctx.strokeRect(-30, -80, 12, 74); ctx.fillRect(-36, -92, 80, 12); ctx.strokeRect(-36, -92, 80, 12);
  ctx.beginPath(); ctx.moveTo(34, -80); ctx.lineTo(34, -46); ctx.stroke(); ctx.fillStyle = '#E63946'; ctx.fillRect(22, -46, 24, 18); ctx.strokeRect(22, -46, 24, 18); ctx.restore(); }
function bricks(ctx, x, y, s, k) {   // a bricked-up doorway
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = C.ink; ctx.lineWidth = 5;
  ctx.fillStyle = '#5A3A22'; ctx.beginPath(); ctx.roundRect(-78, -130, 156, 230, [70, 70, 6, 6]); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.roundRect(-62, -114, 124, 214, [58, 58, 2, 2]); ctx.clip();
  for (let r = 0; r < 9; r++) for (let q = -3; q < 3; q++) { const bx = q * 44 + (r % 2 ? 22 : 0), by = -114 + r * 24; ctx.fillStyle = (r + q) % 3 ? '#B5452E' : '#9C3A26'; ctx.fillRect(bx, by, 42, 22); ctx.strokeStyle = '#E8D9C0'; ctx.lineWidth = 3; ctx.strokeRect(bx, by, 42, 22); }
  ctx.restore(); ctx.restore(); }
function barge(ctx, x, y, s, k, ang = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s * k, s * k); ctx.strokeStyle = C.ink; ctx.lineWidth = 4;
  ctx.fillStyle = '#5B6B73'; ctx.beginPath(); ctx.roundRect(-44, -18, 88, 36, 6); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#E2B84A'; ctx.beginPath(); ctx.ellipse(-16, 0, 20, 11, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(18, 0, 20, 11, 0, 0, 7); ctx.fill(); ctx.restore(); }
const MISS = [[-93.2, 44.95], [-92.4, 44.55], [-91.6, 44.0], [-91.2, 43.1], [-90.9, 42.2], [-90.3, 41.6], [-91.1, 40.6], [-91.3, 40.0], [-90.2, 38.7], [-89.6, 37.3], [-89.2, 36.9], [-89.6, 36.2], [-90.1, 35.2], [-90.9, 34.2], [-91.2, 33.2], [-91.4, 32.0], [-91.6, 31.1], [-91.0, 30.5], [-90.2, 30.0], [-89.6, 29.6], [-89.3, 29.15]];
const ROUTE = [[39.2, -6.4], [36.5, -5.4], [33.6, -2.6], [32.4, -1.4], [30.9, -3.6], [29.6, -4.9], [27.6, -4.6], [26.2, -4.2], [25.6, -1.6], [25.2, 0.5], [23.5, 1.6], [21.6, 1.7], [19.2, 0.2], [17.6, -1.8], [16.4, -3.2], [15.3, -4.3], [14.3, -5.0], [13.45, -5.82], [13.05, -5.85]];

function s1(ctx, t) {   // 0–7.34 the Congo: second-biggest river; more water than three US/Canadian rivers combined
  const c = camMix(cam(21, -2.5, 24, 800), CB, t / 7); amap(ctx, c, { cod: clamp(t / 0.5) });
  const g = congoParts(); g.trib.forEach(l => river(ctx, c, l, RIVER, 6, 1, t)); river(ctx, c, g.all, RIVER, 11, clamp((t + 0.6) / 1.4), t, true);
  chip(ctx, 'THE CONGO RIVER', 540, 250, pop(t + 0.3) * popOut(2.8 - t), { size: 50, stroke: RIVER });
  stamp(ctx, '#2 ON EARTH 🌍', 540, 400, t, 0.91, { size: 70, rot: -4, bg: 'rgba(255,255,255,0.95)', color: '#0B5E8A', until: 2.8 });
  if (t > 2.8) { dim(ctx, 0.72 * clamp((t - 2.8) / 0.3)); chip(ctx, 'WATER PER SECOND', 540, 250, pop(t - 2.97), { size: 40, stroke: C.yellow });
    const base = 1330, sc = 0.0215, bar = (x, y0, h, col, k) => { if (k <= 0) return; const hh = h * easeOut(k); ctx.save(); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(x - 150, y0 - hh, 300, hh); ctx.strokeRect(x - 150, y0 - hh, 300, hh); ctx.restore(); return hh; };
    const kc = clamp((t - 3.0) / 0.7); bar(300, base, 41000 * sc, '#2E9BD6', kc); if (kc > 0) { chip(ctx, 'CONGO', 300, base + 60, pop(t - 3.0), { size: 40, bg: '#0B5E8A', stroke: '#FFF' }); }
    let y = base; [['MISSISSIPPI', 16800, '#D9822B', 3.91], ['ST. LAWRENCE', 10100, '#C9A227', 4.68], ['COLUMBIA', 7500, '#8FB339', 5.63]].forEach(([n, q, col, t0]) => { const hh = bar(780, y, q * sc, col, clamp((t - t0) / 0.45)); if (hh) { styledText(ctx, n, 780, y - hh / 2, 34, { k: pop(t - t0 - 0.1), shadow: 2 }); y -= hh; } });
    styledText(ctx, '🇺🇸 + 🇨🇦', 780, base + 60, 44, { k: pop(t - 3.9), shadow: 0 });
    stamp(ctx, 'COMBINED', 780, 470, t, 6.28, { size: 64, rot: -6, bg: 'rgba(255,255,255,0.95)', color: '#BA0C2F' });
    if (t > 6.5) { ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 6; ctx.setLineDash([16, 12]); ctx.beginPath(); ctx.moveTo(150, base - 41000 * sc); ctx.lineTo(930, base - 41000 * sc); ctx.stroke(); ctx.restore(); emo(ctx, '🏆', 300, base - 41000 * sc - 70, 90, pop(t - 6.6)); } }
}
function s2(ctx, t) {   // 7.34–16.46 ships can't sail in: 90 miles, then 200+ miles of rapids
  const g = congoParts();
  if (t < 11.0) { const c = CB; amap(ctx, c, { cod: 1 }); g.trib.forEach(l => river(ctx, c, l, RIVER, 6, 1, t)); river(ctx, c, g.all, RIVER, 11, 1, t, true);
    const [hx, hy] = P(c, 22.5, -1.2); emo(ctx, '❤️', hx, hy, 110 * (1 + 0.08 * Math.sin(t * 7)), pop(t - 9.18)); chip(ctx, 'HEART OF AFRICA', hx, hy + 100, pop(t - 9.3), { size: 36 });
    const [sx0, sy0] = P(c, 9.5, -6.6), u = easeIO(clamp((t - 7.96) / 2.2)), sx = lerp(sx0, hx - 120, u * 0.55), sy = lerp(sy0, hy + 60, u * 0.55);
    if (t > 7.9) { ctx.save(); ctx.globalAlpha = 0.7; sarrow(ctx, sx0 + 60, sy0 - 20, hx - 80, hy + 20, clamp((t - 8.2) / 1.0), C.yellow, 9); ctx.restore(); }
    shipEmo(ctx, sx, sy, 100, pop(t - 7.96), t); redX(ctx, sx, sy, 150, clamp((t - 10.39) / 0.3)); stamp(ctx, "THEY CAN'T", 540, 300, t, 10.30, { size: 80, rot: -5, bg: 'rgba(255,255,255,0.95)', color: '#BA0C2F' }); return; }
  const c = camMix(CB, LOW, (t - 11.0) / 0.8); amap(ctx, c, { cod: 1 }); river(ctx, c, g.all, RIVER, 12, 1, t, true);
  const [mx, my] = P(c, 13.47, -5.82), [kx, ky] = P(c, 15.31, -4.32);
  port(ctx, mx, my + 10, 1.0, pop(t - 12.6)); chip(ctx, 'MATADI', mx, my + 70, pop(t - 12.7), { size: 30 });
  emo(ctx, '🏙️', kx, ky - 40, 70, pop(t - 15.3)); chip(ctx, 'KINSHASA', kx, ky + 30, pop(t - 15.35), { size: 30 });
  const est = g.est.slice().reverse(), u = easeIO(clamp((t - 11.3) / 1.5)), [sx, sy] = along(c, est, u); shipEmo(ctx, sx - 10, sy - 30, 80, pop(t - 11.09), t, u < 1 ? 1 : 0.3);
  ctx.save(); ctx.globalAlpha = 0.85; lineTo2(ctx, scr(c, est), u, C.yellow, 6, [12, 10]); ctx.restore();
  odometer(ctx, t, 12.05, 0.8, 0, 90, (v, uu) => Math.round(v) + ' MILES IN', 540, 300, 76, { k: popOut(13.3 - t) });
  if (t > 12.6 && t < 13.3) styledText(ctx, '(145 KM)', 540, 390, 40, { k: pop(t - 12.85) * popOut(13.3 - t), shadow: 2 });
  rapidsFx(ctx, c, clamp((t - 13.5) / 2.0), t); if (t > 13.5) emo(ctx, '🛑', sx - 80, sy - 100, 60, pop(t - 13.6));
  odometer(ctx, t, 14.45, 0.9, 0, 200, (v, uu) => (uu < 1 ? Math.round(v) : '200+') + ' MILES OF RAPIDS', 540, 300, 60);
  if (t > 15.2) styledText(ctx, '(320+ KM)', 540, 380, 38, { k: pop(t - 15.3), shadow: 2 });
}
function s3(ctx, t) {   // 16.46–22.55 not too shallow: deepest river water on Earth; it's the shape of Africa
  if (t < 20.55) { cutWorld(ctx, 1, 'blueprint', t); chip(ctx, 'TOO SHALLOW?', 540, 250, pop(t - 16.57), { size: 46 }); redX(ctx, 820, 250, 110, clamp((t - 17.2) / 0.3));
    const top = 520, bot = 1290, k = clamp((t - 17.6) / 0.7); ctx.save(); ctx.strokeStyle = '#FFF'; ctx.lineWidth = 6; ctx.fillStyle = 'rgba(95,211,255,0.55)';
    ctx.beginPath(); ctx.moveTo(110, top); ctx.bezierCurveTo(260, top + 60, 330, lerp(top, bot, k), 540, lerp(top, bot, k)); ctx.bezierCurveTo(750, lerp(top, bot, k), 820, top + 60, 970, top); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    if (t > 18.6) { const sh = (bot - top) * 305 / 720; [0, 1].forEach(i => emo(ctx, '🗽', 540, bot - sh * (i + 0.5), sh * 0.95, pop(t - 18.9 - i * 0.3))); }
    if (t > 18.6) { ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(880, top + 20); ctx.lineTo(880, lerp(top, bot, clamp((t - 18.7) / 0.6))); ctx.stroke(); ctx.restore(); }
    odometer(ctx, t, 18.7, 0.9, 0, 720, (v, uu) => Math.round(v) + ' FT DEEP', 540, 400, 70); if (t > 19.6) styledText(ctx, '(220 M)', 540, 470, 38, { k: pop(t - 19.7), shadow: 2 });
    stamp(ctx, 'DEEPEST RIVER ON EARTH', 540, 1380, t, 19.47, { size: 50, rot: -4, bg: 'rgba(255,255,255,0.95)', color: '#0B5E8A' }); return; }
  amap(ctx, AFR, { cod: 1 }); const g = congoParts(); river(ctx, AFR, g.all, RIVER, 7, 1, t);
  const rev = clamp((t - 21.2) / 0.5); if (rev < 1) silhouette(ctx, gg => { const M = camMatrix(AFR), p = new Path2D(); p.addPath(wpath('det'), M); gg.save(); gg.beginPath(); gg.rect(0, 0, W, H); gg.clip(); gg.fillStyle = '#000'; gg.fill(p, 'evenodd'); gg.restore(); }, rev);
  chip(ctx, 'THE SHAPE OF AFRICA', 540, 250, pop(t - 20.87), { size: 46, stroke: C.yellow });
}
function stairs(ctx, t, x0 = 0) {   // side view: the river falling down a staircase of rapids
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#6FA9C8'); g.addColorStop(1, '#2D4F3A'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#3E6B3A'; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.arc(80 + i * 160, 520 + (i % 2) * 40, 120, 0, 7); ctx.fill(); }
  const steps = 6; for (let i = 0; i < steps; i++) { const x = i * 190 - 40, y = 640 + i * 150;
    ctx.fillStyle = '#6B6258'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 190, y); ctx.lineTo(x + 190, H); ctx.lineTo(x, H); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(95,211,255,0.85)'; ctx.fillRect(x, y - 26, 190, 26);
    ctx.fillStyle = 'rgba(230,248,255,0.9)'; for (let j = 0; j < 7; j++) { const u = ((t * 1.6 + j / 7) % 1); ctx.beginPath(); ctx.ellipse(x + 190 + 8, y + u * 150, 12, 22, 0, 0, 7); ctx.fill(); }
    for (let j = 0; j < 4; j++) { ctx.beginPath(); ctx.arc(x + 190 + 30 + Math.sin(t * 8 + j) * 14, y + 150 - 20, 16, 0, 7); ctx.fill(); } } }
function s4(ctx, t) {   // 22.55–35.81 Stanley, 1877: almost three years crossing Africa; the river falls; months dragging canoes
  if (t < 28.7) { parchment(ctx, t, 1); amap(ctx, AFR, { land: '#B79B6A' }); parchment(ctx, t, 0.55); const g = congoParts(); river(ctx, AFR, g.all, '#3E7FA6', 6, 1, t);
    const k = clamp((t - 24.9) / 3.4); const end = lineTo2(ctx, scr(AFR, ROUTE), k, '#B3121B', 8, [18, 12]); if (k > 0) emo(ctx, '🛶', end[0], end[1] - 20, 64, 1);
    stamp(ctx, '1877', 540, 250, t, 22.78, { size: 120, rot: -6, bg: 'rgba(255,255,255,0.95)', color: '#5A3A1E' });
    person(ctx, 'stanley', 250, 1420, 330, { k: pop(t - 23.99), sq: 0.015 * Math.sin(t * 5) }); chip(ctx, 'HENRY MORTON STANLEY', 540, 1180, pop(t - 24.44) * popOut(26.5 - t), { size: 36 });
    chip(ctx, 'ALMOST 3 YEARS ⏳', 640, 1180, pop(t - 26.86), { size: 40, stroke: C.yellow }); return; }
  stairs(ctx, t); kinetic(ctx, 'THE RIVER FALLS', 330, pop(t - 29.62) * popOut(31.2 - t), 86);
  if (t < 31.2) { const u = clamp((t - 29.94) / 1.2); emo(ctx, '🛶', 120 + u * 190, 600 + u * 140 + Math.sin(t * 9) * 8, 110, 1); return; }
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(0, 0, W, H);
  const stepY = x => 640 + Math.floor((x + 40) / 190) * 150, u = easeIO(clamp((t - 31.6) / 2.4)), cx = lerp(110, 520, u), cy = stepY(cx) - 34 + Math.sin(t * 10) * 3, px = cx + 220, py = stepY(px);
  ctx.save(); ctx.strokeStyle = '#C9A36A'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(cx + 50, cy - 4); ctx.lineTo(px - 30, py - 150); ctx.stroke(); ctx.restore();
  emo(ctx, '🛶', cx, cy, 120, 1); person(ctx, t < 34.1 ? 'stanley' : 'stanley_sad', px, py + 8, 240, { sq: 0.02 * Math.sin(t * 8) });
  chip(ctx, 'MONTHS OF DRAGGING', 540, 300, pop(t - 31.91) * popOut(34.1 - t), { size: 46, stroke: C.yellow });
  if (t > 34.1) { dim(ctx, 0.35 * clamp((t - 34.1) / 0.4)); chip(ctx, 'NOT EVERYONE MADE IT OUT', 540, 300, pop(t - 34.26), { size: 42, bg: '#3A0A12', stroke: '#FFF' }); }
}
function plateau(ctx, t, o = {}) {   // cross-section: sea, steep edge, flat high plateau ("a giant table")
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#8FC6E3'); g.addColorStop(1, '#D7ECF5'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = C.ocean; ctx.fillRect(0, 1240, 300, H - 1240); for (let i = 0; i < 4; i++) { ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 4; ctx.beginPath(); for (let x = 0; x <= 300; x += 10) ctx.lineTo(x, 1270 + i * 40 + Math.sin(x * 0.05 + t * 3 + i) * 6); ctx.stroke(); }
  ctx.fillStyle = C.land; ctx.strokeStyle = C.coast; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(300, H); ctx.lineTo(300, 1240); ctx.lineTo(360, 1210); ctx.lineTo(400, 1000); ctx.lineTo(430, 860); ctx.lineTo(470, 760); ctx.lineTo(W, 760); ctx.lineTo(W, H); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.globalAlpha = 0.6; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fill(); ctx.restore();
  if (o.table > 0) { ctx.save(); ctx.globalAlpha = o.table; ctx.fillStyle = '#9C6B3C'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.fillRect(460, 720, 640, 44); ctx.strokeRect(460, 720, 640, 44); ctx.fillRect(480, 764, 36, 520); ctx.strokeRect(480, 764, 36, 520); ctx.fillRect(1010, 764, 36, 520); ctx.strokeRect(1010, 764, 36, 520); ctx.restore(); }
  if (o.river > 0) { const x0 = W, x1 = lerp(W, 470, clamp(o.river)); ctx.save(); ctx.fillStyle = 'rgba(95,211,255,0.95)'; ctx.fillRect(x1, 736, x0 - x1, 26); ctx.fillStyle = 'rgba(255,255,255,0.85)'; for (let x = x1; x < W; x += 60) ctx.fillRect(x + ((t * 120) % 60), 742, 22, 6); ctx.restore(); }
  if (o.fall > 0) { const k = clamp(o.fall); ctx.save(); ctx.strokeStyle = 'rgba(95,211,255,0.95)'; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(470, 750); ctx.lineTo(430, 870); ctx.lineTo(400, 1010); ctx.lineTo(360, 1215); ctx.stroke(); ctx.restore(); ctx.save(); ctx.globalAlpha = k;
    ctx.fillStyle = 'rgba(255,255,255,0.9)'; for (let j = 0; j < 10; j++) { const u = (t * 1.4 + j / 10) % 1; ctx.beginPath(); ctx.arc(lerp(470, 360, u) + Math.sin(j * 3 + t * 6) * 10, lerp(760, 1215, u), 10 + 8 * u, 0, 7); ctx.fill(); }
    for (let j = 0; j < 5; j++) { ctx.beginPath(); ctx.arc(330 + Math.sin(t * 7 + j) * 30, 1235 + Math.cos(t * 5 + j) * 8, 16, 0, 7); ctx.fill(); } ctx.restore(); } }
function s5(ctx, t) {   // 35.81–43.91 why: Africa is a high plateau, a giant table; rivers tumble off the edge before the sea
  plateau(ctx, t, { table: clamp((t - 38.8) / 0.4) * (t < 39.9 ? 1 : popOut(40.3 - t, 0.4)), river: (t - 39.84) / 1.2, fall: (t - 41.89) / 0.5 });
  chip(ctx, "HERE'S WHY", 540, 250, pop(t - 35.92) * popOut(37.3 - t), { size: 50, stroke: C.yellow });
  chip(ctx, 'HIGH PLATEAU', 780, 650, pop(t - 37.72), { size: 40 });
  if (t > 37.3) { ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 6; ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.moveTo(1000, 760); ctx.lineTo(1000, lerp(760, 1240, clamp((t - 37.5) / 0.5))); ctx.stroke(); ctx.restore(); styledText(ctx, '⬆ HIGH', 1000, 1000, 40, { k: pop(t - 37.9), rot: -90, shadow: 2 }); }
  stamp(ctx, 'A GIANT TABLE', 560, 420, t, 39.17, { size: 60, rot: -5, bg: 'rgba(255,255,255,0.95)', color: '#5A3A1E', until: 40.5 });
  chip(ctx, 'RIVERS RUN ACROSS THE TOP', 640, 420, pop(t - 40.3) * popOut(41.8 - t), { size: 36 });
  chip(ctx, 'THEN FALL OFF THE EDGE', 600, 420, pop(t - 41.89), { size: 40, stroke: C.yellow });
  if (t > 42.6) { shipEmo(ctx, 140, 1210, 100, pop(t - 42.77), t); chip(ctx, 'THE SEA', 150, 1350, pop(t - 43.1), { size: 34 }); }
}
function s6(ctx, t) {   // 43.91–46.48 a highway where the on-ramp is a cliff
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#9CC9E0'); g.addColorStop(1, '#E3F1F7'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#6E8B4E'; ctx.fillRect(0, 1260, W, H - 1260);
  ctx.fillStyle = '#7A6E62'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(520, 1260); ctx.lineTo(560, 800); ctx.lineTo(W, 800); ctx.lineTo(W, 1260); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#3A3A40'; ctx.fillRect(556, 760, W - 556, 44); ctx.fillStyle = '#FFD43B'; for (let x = 590; x < W; x += 90) ctx.fillRect(x + ((t * 160) % 90), 778, 46, 8);
  for (let i = 0; i < 3; i++) { const x = W - ((t * 260 + i * 330) % (W - 600)); car(ctx, x, 760, 1.3, true); }
  chip(ctx, 'HIGHWAY', 820, 680, pop(t - 44.30), { size: 40 });
  ctx.save(); ctx.translate(380, 1260); ctx.fillStyle = '#1B7F3A'; ctx.strokeStyle = '#FFF'; ctx.lineWidth = 5; ctx.fillRect(-10, -200, 12, 200); ctx.fillRect(-120, -300, 220, 100); ctx.strokeRect(-114, -294, 208, 88); setFont(ctx, 'Montserrat', 34); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('ON-RAMP ↗', -10, -250); ctx.restore();
  const u = easeOut(clamp((t - 44.0) / 1.1)); car(ctx, lerp(-60, 450, u), 1260, 1.6, false); if (t > 45.5) emo(ctx, '😬', 430, 1120, 80, pop(t - 45.6));
  stamp(ctx, "IT'S A CLIFF", 540, 380, t, 45.73, { size: 76, rot: -5, bg: 'rgba(255,255,255,0.95)', color: '#BA0C2F' });
}
function s7(ctx, t) {   // 46.48–54.85 the Mississippi: 1,800 miles by barge; the Congo: 90
  if (t < 51.6) { const c = NA; amap(ctx, c, { lakes: 1 }); lineGeo(GEO.riv.trib).forEach(l => river(ctx, c, l, RIVER, 4, 1, t)); lineGeo(GEO.riv.miss).forEach(l => river(ctx, c, l, RIVER, 9, 1, t));
    chip(ctx, 'MISSISSIPPI', 540, 250, pop(t - 46.95), { size: 48, stroke: RIVER });
    const u = easeIO(clamp((t - 48.0) / 3.0)), [bx, by] = along(c, MISS, u); ctx.save(); ctx.globalAlpha = 0.9; lineTo2(ctx, scr(c, MISS), u, C.yellow, 6, [12, 10]); ctx.restore(); barge(ctx, bx, by, 1.2, pop(t - 47.8));
    const [mx, my] = P(c, -93.2, 44.95), [gx, gy] = P(c, -89.3, 29.1); chip(ctx, 'MINNESOTA', mx - 140, my - 30, pop(t - 49.95), { size: 32 }); chip(ctx, 'GULF OF MEXICO', gx, gy + 90, pop(t - 50.59), { size: 32 });
    odometer(ctx, t, 48.7, 1.0, 0, 1800, (v, uu) => Math.round(v).toLocaleString('en-US') + ' MILES', 540, 1180, 86); if (t > 49.6) styledText(ctx, '(2,900 KM)', 540, 1270, 40, { k: pop(t - 49.7), shadow: 2 }); return; }
  const c = LOW, g = congoParts(); amap(ctx, c, { cod: 1 }); river(ctx, c, g.all, RIVER, 12, 1, t, true); rapidsFx(ctx, c, 1, t); const [mx, my] = P(c, 13.47, -5.82); port(ctx, mx, my + 10, 1.0, 1);
  chip(ctx, 'CONGO', 540, 250, pop(t - 51.83), { size: 48, stroke: RIVER });
  const est = g.est.slice().reverse(), u = easeIO(clamp((t - 52.0) / 1.6)), [sx, sy] = along(c, est, u); shipEmo(ctx, sx - 10, sy - 30, 80, pop(t - 51.9), t, u < 1 ? 1 : 0.3);
  ctx.save(); ctx.globalAlpha = 0.85; lineTo2(ctx, scr(c, est), u, C.yellow, 6, [12, 10]); ctx.restore();
  styledText(ctx, 'JUST', 540, 360, 50, { k: pop(t - 53.45), shadow: 2 }); kinetic(ctx, '90 MILES', 470, pop(t - 53.95), 130, -3, '#FF5A5A');
}
function s8(ctx, t) {   // 54.85–end above the rapids: another 1,000 miles of river; the front door bricked shut
  const c = camMix(LOW, CB, (t - 54.9) / 1.0), g = congoParts(); amap(ctx, c, { cod: 1 }); g.trib.forEach(l => river(ctx, c, l, RIVER, 6, 1, t)); river(ctx, c, g.all, RIVER, 10, 1, t);
  rapidsFx(ctx, c, 1, t); const [rx, ry] = along(c, g.rap, 0.5); chip(ctx, 'RAPIDS', rx, ry + 70, pop(t - 55.29) * popOut(59.5 - t), { size: 32 });
  river(ctx, c, g.up.slice().reverse(), '#7CFF6B', 12, clamp((t - 55.8) / 1.6), t, true);
  const [kx, ky] = P(c, 25.2, 0.5); if (t > 57.2) { emo(ctx, '🏙️', kx, ky - 40, 60, pop(t - 57.3)); chip(ctx, 'KISANGANI', kx - 40, ky + 26, pop(t - 57.4), { size: 28 }); }
  odometer(ctx, t, 56.91, 0.9, 0, 1000, (v, uu) => (uu < 1 ? Math.round(v).toLocaleString('en-US') : '1,000+') + ' MILES MORE', 540, 300, 66, { k: popOut(END - t) });
  chip(ctx, 'A PERFECT HIGHWAY 🛣️', 540, 410, pop(t - 58.21) * popOut(END - t), { size: 40, stroke: '#7CFF6B' });
  const [dx, dy] = along(c, g.rap, 0.55); bricks(ctx, dx, dy - 40, 0.9, pop(t - 60.08)); stamp(ctx, 'BRICKED SHUT', 540, 1200, t, 60.31, { size: 72, rot: -5, bg: 'rgba(255,255,255,0.95)', color: '#BA0C2F', until: END + 0.2 });
}
const END = 61.4, QT = 61.2;
const CUTS = [11.0, 16.46, 20.55, 22.55, 28.7, 31.2, 35.81, 43.91, 46.48, 51.6, 54.85];
function scene(ctx, t) {
  if (t < 7.34) s1(ctx, t); else if (t < 16.46) s2(ctx, t); else if (t < 22.55) s3(ctx, t); else if (t < 35.81) s4(ctx, t); else if (t < 43.91) s5(ctx, t); else if (t < 46.48) s6(ctx, t); else if (t < 54.85) s7(ctx, t); else s8(ctx, t);
  for (const tc of CUTS) { const d = t - tc; if (d > -0.12 && d < 0.12) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(d) / 0.12; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  flash(ctx, clamp((t - 10.30) / 0.3)); flash(ctx, clamp((t - 21.7) / 0.3)); flash(ctx, clamp((t - 53.95) / 0.3));
  if (t > END) { const kc = clamp((t - END) / 0.3); dim(ctx, 0.88 * kc); styledText(ctx, "WHY CAN'T SHIPS", W / 2, 380, 92, { k: pop(t - END - 0.05), font: 'Playfair Display', grad: ['#F9E27D', '#F4D03F'], stroke: C.goldDark }); styledText(ctx, 'SAIL INTO AFRICA?', W / 2, 490, 92, { k: pop(t - END - 0.1), font: 'Playfair Display', grad: ['#F9E27D', '#F4D03F'], stroke: C.goldDark });
    if (window.TIKTOK) { const kc2 = pop(t - END - 0.2); chip(ctx, 'EVERY BORDER HAS A STORY', W / 2, 1180, kc2, { size: 44 }); styledText(ctx, 'SEARCH: ATLASLY', W / 2, 1290, 64, { k: kc2 * (1 + 0.04 * Math.sin(t * 8)), fill: C.yellow, stroke: C.goldDark, rot: -2 }); }
    else { chip(ctx, 'SUBSCRIBE · EVERY BORDER HAS A STORY', W / 2, 1120, pop(t - END - 0.25), { size: 34 }); person(ctx, 'stanley_talk', 540, 1640, 260, { k: pop(t - END - 0.2) }); } }
}
const QUESTION = 'SHOULD AFRICA BUILD\nA CANAL HERE? 👇';
const CAPTIONS = [
  [0.0, 0.85, 'The Congo'], [0.85, 2.0, 'is the second-biggest river'], [2.0, 2.85, 'on Earth'], [2.87, 3.85, 'It carries more water'], [3.85, 4.55, 'than the Mississippi'], [4.55, 5.25, 'the St. Lawrence'], [5.25, 6.2, 'and the Columbia'], [6.2, 7.2, 'COMBINED'],
  [7.42, 8.2, "So you'd think ships"], [8.2, 9.05, 'could sail right into'], [9.05, 10.2, 'the heart of Africa'], [10.2, 11.0, "They can't"], [11.05, 11.83, 'Ocean ships make it'], [11.83, 13.2, 'about 90 miles in'], [13.2, 14.1, 'then the river turns into'], [14.1, 16.3, 'more than 200 miles of rapids'],
  [16.52, 17.7, "It's not too shallow"], [17.7, 18.5, 'Parts of the Congo'], [18.5, 19.7, 'are the deepest river water'], [19.7, 20.55, 'on Earth'], [20.6, 21.2, "It's the shape"], [21.2, 22.4, 'of Africa itself'],
  [22.6, 23.9, 'In 1877'], [23.9, 24.4, 'the explorer'], [24.4, 25.4, 'Henry Morton Stanley'], [25.4, 26.45, 'came down the Congo'], [26.45, 27.5, 'almost three years'], [27.5, 28.65, 'into crossing Africa'], [28.72, 29.6, 'Then the river'], [29.6, 31.15, 'started falling'],
  [31.25, 32.3, 'His team spent months'], [32.3, 33.1, 'dragging their canoes'], [33.1, 34.1, 'over the rocks'], [34.1, 34.8, 'and some of his men'], [34.8, 35.7, 'never made it out'],
  [35.87, 36.65, "Here's why"], [36.65, 37.35, 'Most of Africa'], [37.35, 38.55, 'sits on a high plateau'], [38.55, 39.8, 'like a giant table'], [39.8, 40.95, 'Rivers run across the top'], [40.95, 41.65, 'just fine'], [41.65, 42.75, 'then tumble off the edge'], [42.75, 43.8, 'right before the sea'],
  [43.97, 44.75, "It's like a highway"], [44.75, 45.5, 'where the on-ramp'], [45.5, 46.4, 'is a cliff'],
  [46.54, 47.7, 'Compare the Mississippi'], [47.7, 48.42, 'A barge can float'], [48.42, 49.75, 'about 1,800 miles'], [49.75, 50.4, 'from Minnesota'], [50.4, 51.6, 'to the Gulf of Mexico'], [51.64, 52.4, 'On the Congo'], [52.4, 53.25, 'a ship from the ocean'], [53.25, 53.9, 'gets about…'], [53.9, 54.75, 'NINETY'],
  [54.9, 55.7, 'Above the rapids'], [55.7, 56.45, 'the river keeps going'], [56.45, 58.1, 'for another 1,000 miles'], [58.1, 59.55, 'A perfect highway'], [59.55, 60.25, 'with the front door'], [60.25, 61.15, 'bricked shut'],
];
const CAP_Y = 1520;
function drawText(ctx, t) { for (const [t0, t1, s] of CAPTIONS) { const k = t0 === 0 ? (t < t1 ? 1 : 0) * popOut(t1 - t, 0.18) : win(t, t0, t1, .22, .16); if (k > 0) { setFont(ctx, CAPTION.font || 'Montserrat', CAPTION.size); const w = Math.min(980, ctx.measureText(s).width) + 50; ctx.save(); ctx.globalAlpha = 0.5 * clamp(k); ctx.fillStyle = '#05080A'; ctx.beginPath(); ctx.roundRect(W / 2 - w / 2, CAP_Y - CAPTION.size * 0.8, w, CAPTION.size * 1.6, 18); ctx.fill(); ctx.restore(); styledText(ctx, s, W / 2, CAP_Y, CAPTION.size, { k, shadow: CAPTION.shadow, maxW: 960 }); } } }
function vignette(ctx) { const g = ctx.createRadialGradient(W / 2, H * .45, H * .35, W / 2, H * .5, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.42)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function renderAt(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  scene(ctx, t); vignette(ctx); if (t < QT) drawText(ctx, t);
  if (t > QT) { const y = t < END ? 1520 : lerp(1520, 830, easeIO((t - END) / 0.45)); styledText(ctx, QUESTION, W / 2, y, 72, { k: pop(t - QT), fill: C.yellow, stroke: C.goldDark, rot: -2, maxW: 1000 }); }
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
