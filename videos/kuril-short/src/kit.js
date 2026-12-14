
// ================================================================== Germany long-form kit
const ISO_FLAG = {
  jpn: (g, x, y, w, h) => { g.fillStyle = '#FFFFFF'; g.fillRect(x, y, w, h); g.fillStyle = '#BC002D'; g.beginPath(); g.arc(x + w / 2, y + h / 2, h * 0.3, 0, 7); g.fill(); },
  sov: (g, x, y, w, h) => { g.fillStyle = '#CC0000'; g.fillRect(x, y, w, h); g.fillStyle = '#FFD700'; const cx = x + w * 0.2, cy = y + h * 0.28, r = h * 0.13; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } g.fill(); },
  bel: (g, x, y, w, h) => { ['#141416', '#FDDA24', '#EF3340'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x + i * w / 3, y, w / 3 + 0.5, h); }); },
  nld: (g, x, y, w, h) => { ['#AE1C28', '#FFFFFF', '#21468B'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x, y + i * h / 3, w, h / 3 + 0.5); }); },
  ven: (g, x, y, w, h) => { ['#FFCC00', '#00247D', '#CF142B'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x, y + i * h / 3, w, h / 3 + 0.5); }); },
  nor: (g, x, y, w, h) => { g.fillStyle = '#BA0C2F'; g.fillRect(x, y, w, h); g.fillStyle = '#FFF'; g.fillRect(x + w * 0.29, y, w * 0.18, h); g.fillRect(x, y + h * 0.39, w, h * 0.22); g.fillStyle = '#00205B'; g.fillRect(x + w * 0.33, y, w * 0.1, h); g.fillRect(x, y + h * 0.44, w, h * 0.12); },
  nld: (g, x, y, w, h) => { ['#AE1C28', '#FFFFFF', '#21468B'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x, y + i * h / 3, w, h / 3 + 0.5); }); },
  gnq: (g, x, y, w, h) => { ['#3E9A00', '#FFFFFF', '#E32118'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x, y + i * h / 3, w, h / 3 + 0.5); }); g.fillStyle = '#0073CE'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w * 0.22, y + h / 2); g.lineTo(x, y + h); g.fill(); },
  ssd: (g, x, y, w, h) => { ['#000000', '#FFFFFF', '#DA121A', '#FFFFFF', '#078930'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x, y + [0, 0.3, 0.36, 0.64, 0.7][i] * h, w, [0.3, 0.06, 0.28, 0.06, 0.3][i] * h + 0.5); }); g.fillStyle = '#0F47AF'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w * 0.35, y + h / 2); g.lineTo(x, y + h); g.fill(); },
  bwa: (g, x, y, w, h) => { g.fillStyle = '#75AADB'; g.fillRect(x, y, w, h); g.fillStyle = '#FFF'; g.fillRect(x, y + h * 0.375, w, h * 0.25); g.fillStyle = '#000'; g.fillRect(x, y + h * 0.42, w, h * 0.16); },
  eu: (g, x, y, w, h) => { g.fillStyle = '#003399'; g.fillRect(x, y, w, h); g.fillStyle = '#FFCC00'; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; starPath(g, x + w / 2 + Math.cos(a) * h * 0.33, y + h / 2 + Math.sin(a) * h * 0.33, h * 0.06); g.fill(); } },
  deu: (g, x, y, w, h) => { ['#000000', '#DD0000', '#FFCE00'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x, y + i * h / 3, w, h / 3 + 0.5); }); },
  imp: (g, x, y, w, h) => { ['#141416', '#F4F1EA', '#D52B1E'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x, y + i * h / 3, w, h / 3 + 0.5); }); },
  pru: (g, x, y, w, h) => { ['#141416', '#F4F1EA'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x, y + i * h / 2, w, h / 2 + 0.5); }); },
  aut: (g, x, y, w, h) => { ['#ED2939', '#FFFFFF', '#ED2939'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x, y + i * h / 3, w, h / 3 + 0.5); }); },
  fra: (g, x, y, w, h) => { ['#0055A4', '#FFFFFF', '#EF4135'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x + i * w / 3, y, w / 3 + 0.5, h); }); },
  rus: (g, x, y, w, h) => { ['#FFFFFF', '#0039A6', '#D52B1E'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x, y + i * h / 3, w, h / 3 + 0.5); }); },
  swe: (g, x, y, w, h) => { g.fillStyle = '#006AA7'; g.fillRect(x, y, w, h); g.fillStyle = '#FECC00'; g.fillRect(x + w * 0.31, y, w * 0.12, h); g.fillRect(x, y + h * 0.42, w, h * 0.16); },
  dnk: (g, x, y, w, h) => { g.fillStyle = '#C8102E'; g.fillRect(x, y, w, h); g.fillStyle = '#FFF'; g.fillRect(x + w * 0.31, y, w * 0.12, h); g.fillRect(x, y + h * 0.42, w, h * 0.16); },
  usa: (g, x, y, w, h) => { for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? '#FFFFFF' : '#B22234'; g.fillRect(x, y + i * h / 13, w, h / 13 + 0.5); } g.fillStyle = '#3C3B6E'; g.fillRect(x, y, w * 0.42, h * 7 / 13); },
  can: (g, x, y, w, h) => { g.fillStyle = '#FFF'; g.fillRect(x, y, w, h); g.fillStyle = '#D52B1E'; g.fillRect(x, y, w / 4, h); g.fillRect(x + w * 0.75, y, w / 4, h); g.beginPath(); g.arc(x + w / 2, y + h / 2, h * 0.22, 0, 7); g.fill(); },
};
function flagPin(ctx, iso, x, y, r, k) {   // round flag marker: only for naming a country
  if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.arc(4, 6, r + 6, 0, 7); ctx.fill();
  ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(0, 0, r + 6, 0, 7); ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.clip(); ISO_FLAG[iso](ctx, -r * 1.5, -r, r * 3, r * 2); ctx.restore();
  ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
function wavyFlag(ctx, iso, x, y, w, t, k) {   // a flag on a pole, waving
  if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); const h = w * 0.62;
  ctx.fillStyle = '#5A3A1A'; ctx.fillRect(-w / 2 - 14, -h / 2 - 10, 10, h * 2.4);
  const tmp = ctx.getTransform(); ctx.save();
  ctx.beginPath(); for (let s = 0; s <= 24; s++) { const u = s / 24; ctx.lineTo(-w / 2 + u * w, -h / 2 + Math.sin(u * 5 + t * 4) * 10 * u); } for (let s = 24; s >= 0; s--) { const u = s / 24; ctx.lineTo(-w / 2 + u * w, h / 2 + Math.sin(u * 5 + t * 4) * 10 * u); } ctx.closePath();
  ctx.clip(); ISO_FLAG[iso](ctx, -w / 2, -h / 2 - 12, w, h + 24); ctx.restore(); ctx.restore(); }
function mixCol(a, b, u) { const pa = [1, 3, 5].map(i => parseInt(a.substr(i, 2), 16)), pb = [1, 3, 5].map(i => parseInt(b.substr(i, 2), 16)); return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * clamp(u)).toString(16).padStart(2, '0')).join(''); }
function emo(ctx, e, x, y, s, k = 1) { if (k <= 0.001) return; styledText(ctx, e, x, y, s, { k, shadow: 0 }); }
function parchment(ctx, t, k = 1, tone = '#E9D9B4') {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k); ctx.fillStyle = tone; ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = clamp(k) * 0.9; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.95); g.addColorStop(0, 'rgba(120,80,30,0)'); g.addColorStop(1, 'rgba(90,55,20,0.55)'); ctx.fillStyle = g; ctx.globalAlpha = clamp(k); ctx.fillRect(0, 0, W, H); ctx.restore(); }

// ------------------------------------------------------------------ map
const WPC = {};
function wpath(key) { if (WPC[key]) return WPC[key]; const p = new Path2D(); for (const r of GEO[key]) { for (let i = 0; i < r.length; i += 2) { const x = r[i], y = -mercY(r[i + 1]); i ? p.lineTo(x, y) : p.moveTo(x, y); } p.closePath(); } return (WPC[key] = p); }
function stPath(code) { const k = 'st_' + code; if (WPC[k]) return WPC[k]; const p = new Path2D(); for (const r of GEO.st[code]) { for (let i = 0; i < r.length; i += 2) { const x = r[i], y = -mercY(r[i + 1]); i ? p.lineTo(x, y) : p.moveTo(x, y); } p.closePath(); } return (WPC[k] = p); }
function cam(cx, lat, z, sy = 540) { return { cx, cy: -mercY(lat), z, sx: W / 2, sy, rot: 0, tilt: 1 }; }
const CAM = { atl: cam(-42, 46, 9.6, 560), de: cam(11.4, 50.6, 70), eu: cam(8, 49.2, 33), us: cam(-96, 39.5, 21.5), nyc: cam(-80.6, 41.4, 66), par: cam(4.5, 49.2, 95) };
function camMix(a, b, u) { const e = easeIO(u); return { cx: lerp(a.cx, b.cx, e), cy: lerp(a.cy, b.cy, e), z: Math.exp(lerp(Math.log(a.z), Math.log(b.z), e)), sx: W / 2, sy: lerp(a.sy, b.sy, e), rot: 0, tilt: 1 }; }
function fillW(ctx, c, key, col, a = 1, glow) { if (a <= 0) return; const M = camMatrix(c); const p = new Path2D(); p.addPath(typeof key === 'string' ? wpath(key) : key, M); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fill(p, 'evenodd'); if (glow) { ctx.strokeStyle = glow; ctx.lineWidth = 4; ctx.shadowColor = glow; ctx.shadowBlur = 14; ctx.stroke(p); } ctx.restore(); }
function strokeW(ctx, c, key, col, lw, a = 1, dash) { if (a <= 0) return; const M = camMatrix(c); const p = new Path2D(); p.addPath(typeof key === 'string' ? wpath(key) : key, M); ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash); ctx.stroke(p); ctx.restore(); }
function baseMap(ctx, c) {
  ctx.fillStyle = C.ocean; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = 0.7; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  const key = c.z > 24 && c.cx > -30 ? 'eu' : 'wide', M = camMatrix(c), land = new Path2D(); land.addPath(wpath(key), M);
  ctx.save(); ctx.translate(7, 10); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fill(land, 'evenodd'); ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(44,106,120,0.6)'; ctx.lineWidth = 12; ctx.stroke(land); ctx.restore();
  ctx.fillStyle = C.land; ctx.fill(land, 'evenodd');
  ctx.save(); ctx.clip(land, 'evenodd'); ctx.globalAlpha = 0.85; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.strokeStyle = C.coast; ctx.lineWidth = 2.2; ctx.stroke(land);
  return M; }
// the 300-piece mosaic (illustrative)
let MZ = null;
function mzInit() { if (MZ) return; MZ = { cells: GEO.cells.map(r => { const p = new Path2D(); for (let i = 0; i < r.length; i += 2) { const x = r[i], y = -mercY(r[i + 1]); i ? p.lineTo(x, y) : p.moveTo(x, y); } p.closePath(); return p; }) };
  const u = rows => rows.map(r => { const p = new Path2D(); for (let i = 1; i < r.length; i += 2) { const x = r[i], y = -mercY(r[i + 1]); i > 1 ? p.lineTo(x, y) : p.moveTo(x, y); } p.closePath(); return p; });
  MZ.u36 = u(GEO.u36); MZ.u39 = u(GEO.u39);
  const r = rnd(11), pal = ['#C9A227', '#B5523B', '#5B8C5A', '#3E7CB1', '#8E5A9B', '#D98E3E', '#6FA8A0', '#B8B07A', '#A34E6B', '#7A9A3A'];
  MZ.col = GEO.cells.map(() => pal[Math.floor(r() * pal.length)]); MZ.c36 = Array.from({ length: 36 }, (_, i) => pal[(i * 3 + 1) % pal.length]); MZ.c39 = Array.from({ length: 39 }, (_, i) => pal[(i * 7 + 2) % pal.length]);
  MZ.delay = GEO.cells.map(() => r()); }
function mosaic(ctx, c, t, o) {   // o: {k, m36, m39, zoll, aus, red, borders39}
  mzInit(); const k = o.k ?? 1; if (k <= 0) return; const M = camMatrix(c);
  ctx.save(); ctx.setTransform(M);
  for (let i = 0; i < MZ.cells.length; i++) {
    const ci = clamp(k * 1.6 - MZ.delay[i] * 0.6); if (ci <= 0) continue;
    let col = MZ.col[i]; if (o.m36 > 0) col = mixCol(col, MZ.c36[GEO.c36[i]], o.m36); if (o.m39 > 0) col = mixCol(col, MZ.c39[GEO.c39[i]], o.m39);
    if (o.zoll > 0 && GEO.zoll[i]) col = mixCol(col, '#E0B43A', clamp(o.zoll * 2.2 - (11 - GEO.cc[i][0]) * 0.05 - (54 - GEO.cc[i][1]) * 0.03 - 0.2));
    if (o.aus > 0 && GEO.kind[i] === 1) col = mixCol(col, '#B03A3A', o.aus);
    if (o.red > 0) col = mixCol(col, '#C0392B', o.red * (0.6 + 0.4 * Math.sin(t * 6 + i)));
    if (o.grey > 0 && GEO.kind[i] !== 0) col = mixCol(col, '#77756A', o.grey);
    ctx.globalAlpha = ci * 0.92; ctx.fillStyle = col; ctx.fill(MZ.cells[i]);
  }
  ctx.globalAlpha = 1; ctx.lineJoin = 'round';
  const cellA = k * (1 - Math.max(o.m36 || 0, o.m39 || 0)); if (cellA > 0) { ctx.globalAlpha = cellA; ctx.strokeStyle = 'rgba(20,20,22,0.8)'; ctx.lineWidth = 1.5 / c.z; for (const p of MZ.cells) ctx.stroke(p); }
  const a36 = k * (o.m36 || 0) * (1 - (o.m39 || 0)); if (a36 > 0) { ctx.globalAlpha = a36; ctx.strokeStyle = '#141416'; ctx.lineWidth = 3 / c.z; for (const p of MZ.u36) ctx.stroke(p); }
  const a39 = k * (o.m39 || 0) * (o.b39 ?? 1); if (a39 > 0) { ctx.globalAlpha = a39; ctx.strokeStyle = '#141416'; ctx.lineWidth = 3 / c.z; for (const p of MZ.u39) ctx.stroke(p); }
  ctx.globalAlpha = k; ctx.strokeStyle = '#141416'; ctx.lineWidth = 4.5 / c.z; ctx.stroke(wpath('hre'));
  ctx.restore(); }
function pinLabel(ctx, c, lon, lat, text, k, o = {}) { if (k <= 0) return; const [x, y] = P(c, lon, lat); ctx.save(); ctx.globalAlpha = clamp(k); ctx.fillStyle = o.col || '#FFF'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, 9 * k, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); chip(ctx, text, x + (o.dx ?? 0), y + (o.dy ?? -42), k, { size: o.size || 26, stroke: o.stroke }); }
function swords(ctx, x, y, s, k, t) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.rotate(Math.sin(t * 8) * 0.06); for (const sd of [-1, 1]) { ctx.save(); ctx.rotate(sd * 0.7); ctx.fillStyle = '#D9DEE2'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-6, 34); ctx.lineTo(-6, -40); ctx.lineTo(0, -52); ctx.lineTo(6, -40); ctx.lineTo(6, 34); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#C9A227'; ctx.fillRect(-18, 30, 36, 8); ctx.strokeRect(-18, 30, 36, 8); ctx.fillStyle = '#5A3A1A'; ctx.fillRect(-5, 38, 10, 20); ctx.restore(); } ctx.restore(); }
function arrowGeo(ctx, c, a, b, k, col = C.gold, w = 10, lift = 0.2) {   // curved arrow on the map, drawn on with k
  if (k <= 0) return; const A = P(c, ...a), B = P(c, ...b), mx = (A[0] + B[0]) / 2 - (B[1] - A[1]) * lift, my = (A[1] + B[1]) / 2 + (B[0] - A[0]) * lift;
  const n = 40, pts = []; for (let i = 0; i <= n * clamp(k); i++) { const u = i / n; pts.push([(1 - u) * (1 - u) * A[0] + 2 * u * (1 - u) * mx + u * u * B[0], (1 - u) * (1 - u) * A[1] + 2 * u * (1 - u) * my + u * u * B[1]]); }
  if (pts.length < 2) return; ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = w + 5; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0] + 3, p[1] + 4) : ctx.moveTo(p[0] + 3, p[1] + 4)); ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
  const [x1, y1] = pts[pts.length - 1], [x0, y0] = pts[Math.max(0, pts.length - 4)], ang = Math.atan2(y1 - y0, x1 - x0), hs = w * 2.4; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1 + hs * Math.cos(ang), y1 + hs * Math.sin(ang)); ctx.lineTo(x1 + hs * Math.cos(ang + 2.4), y1 + hs * Math.sin(ang + 2.4)); ctx.lineTo(x1 + hs * Math.cos(ang - 2.4), y1 + hs * Math.sin(ang - 2.4)); ctx.fill(); ctx.restore();
  return pts[pts.length - 1]; }
function countdownRow(ctx, t, lit, k = 1) { if (k <= 0) return; for (let i = 0; i < 4; i++) { const n = 4 - i, x = 90 + i * 84, on = n === lit, done = lit && n > lit;
  ctx.save(); ctx.globalAlpha = k * (done ? 0.45 : 1); ctx.translate(x, 74); ctx.scale(on ? 1.15 : 1, on ? 1.15 : 1); ctx.fillStyle = on ? C.gold : 'rgba(11,13,18,0.85)'; ctx.strokeStyle = C.gold; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 32, 0, 7); ctx.fill(); ctx.stroke();
  setFont(ctx, 'Montserrat', 28); ctx.fillStyle = on ? C.ink : C.gold; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(`#${n}`, 0, 2); ctx.restore(); } }
function numCard(ctx, t, t0, t1, n, name, drawExtra) {
  const k = win(t, t0, t1, 0.3, 0.3); if (k <= 0) return; ctx.save(); ctx.globalAlpha = 0.6 * clamp(k); ctx.fillStyle = '#071318'; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); ctx.translate(W / 2, 420); ctx.scale(k, k); ctx.fillStyle = 'rgba(11,13,18,0.92)'; ctx.strokeStyle = C.gold; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 170, 0, 7); ctx.fill(); ctx.stroke();
  setFont(ctx, 'Montserrat', 170); ctx.fillStyle = C.gold; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(`#${n}`, 0, 12); ctx.restore();
  styledText(ctx, name, W / 2, 700, 76, { k, fill: '#FFFFFF', stroke: C.ink, rot: -2 }); if (drawExtra) drawExtra(k); }
function seal(ctx, x, y, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.15); ctx.scale(k, k); ctx.strokeStyle = C.gold; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, 0, 92, 0, 7); ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 78, 0, 7); ctx.stroke();
  setFont(ctx, 'Montserrat', 34); ctx.fillStyle = C.gold; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('MAPHELD', 0, 2); ctx.restore(); }
function lineup(ctx, t, items, y, w, o = {}) { items.forEach(([nm, x, t0, label], i) => { const k = pop(t - t0) * (o.until ? popOut(o.until - t) : 1); person(ctx, nm, x, y, w, { k, flip: o.flip && o.flip(i), sq: 0.02 * Math.sin(t * 5 + i) }); if (label) chip(ctx, label, x, y + 40, k, { size: 26 }); }); }

// ------------------------------------------------------------------ props
function quadriga(ctx, x, y, s, k, o = {}) {   // the goddess in her chariot with four horses (side view, stylised)
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.lineJoin = 'round'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4 / s;
  const bronze = o.col || '#7E9C7A';
  for (let i = 3; i >= 0; i--) { const dx = 40 + i * 26, dy = -i * 4; ctx.fillStyle = mixCol(bronze, '#000000', i * 0.08);
    ctx.beginPath(); ctx.moveTo(dx, dy - 30); ctx.quadraticCurveTo(dx + 40, dy - 40, dx + 70, dy - 70); ctx.lineTo(dx + 84, dy - 66); ctx.lineTo(dx + 80, dy - 48); ctx.quadraticCurveTo(dx + 70, dy - 30, dx + 64, dy - 20); ctx.lineTo(dx + 70, dy + 22); ctx.lineTo(dx + 60, dy + 22); ctx.lineTo(dx + 50, dy - 6); ctx.lineTo(dx + 10, dy - 6); ctx.lineTo(dx + 4, dy + 22); ctx.lineTo(dx - 6, dy + 22); ctx.lineTo(dx - 4, dy - 20); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = bronze; ctx.beginPath(); ctx.moveTo(-50, -40); ctx.lineTo(30, -40); ctx.lineTo(24, 4); ctx.lineTo(-44, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(-14, 8, 18, 0, 7); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-26, -40); ctx.lineTo(-30, -96); ctx.quadraticCurveTo(-14, -112, 2, -96); ctx.lineTo(-2, -40); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(-14, -118, 14, 0, 7); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-34, -88); ctx.lineTo(-74, -122); ctx.lineTo(-62, -128); ctx.lineTo(-24, -98); ctx.fill(); ctx.stroke();   // wing
  ctx.strokeStyle = bronze; ctx.lineWidth = 7 / s; ctx.beginPath(); ctx.moveTo(4, -86); ctx.lineTo(26, -170); ctx.stroke(); ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5 / s; ctx.stroke();
  if (o.cross) { ctx.save(); ctx.translate(28, -186); ctx.scale(o.cross, o.cross); ctx.fillStyle = '#141416'; ctx.strokeStyle = '#F4F1EA'; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i < 4; i++) { ctx.rotate(Math.PI / 2); ctx.moveTo(-6, -4); ctx.lineTo(-10, -22); ctx.lineTo(10, -22); ctx.lineTo(6, -4); } ctx.fill(); ctx.stroke(); ctx.restore(); }
  else { ctx.fillStyle = '#C9A227'; ctx.beginPath(); ctx.arc(26, -176, 10, 0, 7); ctx.fill(); ctx.stroke(); }
  ctx.restore(); }
function gate(ctx, x, y, s) {   // Brandenburg Gate front: six columns, attic
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.lineJoin = 'round';
  ctx.fillStyle = '#E3D6B8'; ctx.fillRect(-330, -60, 660, 40); ctx.strokeRect(-330, -60, 660, 40);
  ctx.fillRect(-300, -120, 600, 60); ctx.strokeRect(-300, -120, 600, 60); ctx.fillRect(-120, -170, 240, 50); ctx.strokeRect(-120, -170, 240, 50);
  for (let i = 0; i < 6; i++) { const cx = -275 + i * 110; ctx.fillStyle = '#EDE2C6'; ctx.fillRect(cx - 22, -20, 44, 380); ctx.strokeRect(cx - 22, -20, 44, 380); ctx.strokeStyle = 'rgba(0,0,0,0.15)'; for (let f = -12; f <= 12; f += 12) { ctx.beginPath(); ctx.moveTo(cx + f, -14); ctx.lineTo(cx + f, 354); ctx.stroke(); } ctx.strokeStyle = C.ink; }
  ctx.fillStyle = '#D8C9A6'; ctx.fillRect(-340, 360, 680, 30); ctx.strokeRect(-340, 360, 680, 30); ctx.restore(); }
function tollBooth(ctx, x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillStyle = '#B5523B'; ctx.fillRect(-16, -40, 32, 40); ctx.strokeRect(-16, -40, 32, 40); ctx.fillStyle = '#5A3A1A'; ctx.beginPath(); ctx.moveTo(-22, -40); ctx.lineTo(0, -58); ctx.lineTo(22, -40); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FFF'; ctx.fillRect(16, -14, 46, 8); ctx.fillStyle = '#E63946'; for (let i = 0; i < 3; i++) ctx.fillRect(22 + i * 14, -14, 7, 8); ctx.strokeRect(16, -14, 46, 8); ctx.restore(); }
function cart(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillStyle = '#8B5A2B'; ctx.fillRect(-40, -30, 80, 22); ctx.strokeRect(-40, -30, 80, 22);
  ctx.fillStyle = '#E8DCC0'; ctx.fillRect(-34, -54, 30, 24); ctx.strokeRect(-34, -54, 30, 24); ctx.fillStyle = '#7A9A3A'; ctx.fillRect(-2, -50, 30, 20); ctx.strokeRect(-2, -50, 30, 20);
  for (const wx of [-24, 24]) { ctx.save(); ctx.translate(wx, -6); ctx.rotate(t * 6); ctx.fillStyle = '#5A3A1A'; ctx.beginPath(); ctx.arc(0, 0, 12, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(12, 0); ctx.moveTo(0, -12); ctx.lineTo(0, 12); ctx.stroke(); ctx.restore(); }
  ctx.fillStyle = '#6B4A2A'; ctx.beginPath(); ctx.ellipse(66, -34, 22, 14, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(80, -42); ctx.lineTo(94, -64); ctx.lineTo(102, -58); ctx.lineTo(90, -36); ctx.fill(); ctx.stroke(); ctx.fillRect(50, -24, 6, 22); ctx.fillRect(76, -24, 6, 22); ctx.restore(); }
function car(ctx, x, y, s, flip) { ctx.save(); ctx.translate(x, y); ctx.scale(s * (flip ? -1 : 1), s); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillStyle = '#E63946'; ctx.beginPath(); ctx.roundRect(-40, -26, 80, 22, 8); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.roundRect(-22, -44, 44, 20, 8); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#9FD3E6'; ctx.fillRect(-16, -40, 14, 12); ctx.fillRect(2, -40, 14, 12); ctx.fillStyle = '#222'; for (const wx of [-22, 22]) { ctx.beginPath(); ctx.arc(wx, -4, 9, 0, 7); ctx.fill(); } ctx.restore(); }
function train(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillStyle = '#2B2F33'; ctx.fillRect(-60, -40, 80, 34); ctx.strokeRect(-60, -40, 80, 34); ctx.fillStyle = '#7A1F1F'; ctx.fillRect(-90, -60, 34, 54); ctx.strokeRect(-90, -60, 34, 54); ctx.fillStyle = '#2B2F33'; ctx.fillRect(4, -64, 14, 24); ctx.strokeRect(4, -64, 14, 24);
  ctx.fillStyle = '#C9A227'; ctx.beginPath(); ctx.moveTo(20, -6); ctx.lineTo(40, -6); ctx.lineTo(20, -30); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#111'; for (const wx of [-74, -40, -10]) { ctx.beginPath(); ctx.arc(wx, -4, 12, 0, 7); ctx.fill(); }
  for (let i = 0; i < 3; i++) { const u = (t * 1.2 + i / 3) % 1; ctx.globalAlpha = 1 - u; ctx.fillStyle = '#E8E8E8'; ctx.beginPath(); ctx.arc(11 - u * 40, -70 - u * 50, 10 + u * 18, 0, 7); ctx.fill(); } ctx.restore(); }
function factory(ctx, x, y, s, k, t) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillStyle = '#8E5A3B'; ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(-40, -30); ctx.lineTo(-20, -44); ctx.lineTo(-20, -30); ctx.lineTo(0, -44); ctx.lineTo(0, -30); ctx.lineTo(20, -44); ctx.lineTo(20, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#5A3A2A'; ctx.fillRect(24, -70, 12, 70); ctx.strokeRect(24, -70, 12, 70);
  for (let i = 0; i < 3; i++) { const u = (t * 0.8 + i / 3) % 1; ctx.globalAlpha = 0.8 * (1 - u); ctx.fillStyle = '#9A9A9A'; ctx.beginPath(); ctx.arc(30 + u * 30, -80 - u * 50, 8 + u * 16, 0, 7); ctx.fill(); } ctx.restore(); }
function scrollDoc(ctx, x, y, s, k, text, o = {}) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot || 0) * Math.PI / 180); ctx.scale(s * k, s * k); ctx.strokeStyle = C.ink; ctx.lineWidth = 4;
  ctx.fillStyle = '#F4EBD3'; ctx.fillRect(-120, -150, 240, 300); ctx.strokeRect(-120, -150, 240, 300); ctx.fillStyle = '#C9B98E'; for (let i = 0; i < (o.lines ?? 7); i++) ctx.fillRect(-90, -70 + i * 30, 180 - (i % 3) * 30, 8);
  setFont(ctx, 'Playfair Display', 32); ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, -112); ctx.restore(); }
function pieceIcon(ctx, kind, x, y, s, k, col = '#F4F1EA', fallen = 0) {   // chess pieces: 'pawn' | 'knight' | 'king'
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(fallen * 1.4); ctx.scale(s * k, s * k); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.ellipse(0, 0, 30, 9, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-22, -4); ctx.lineTo(-14, -30); ctx.lineTo(14, -30); ctx.lineTo(22, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
  if (kind === 'pawn') { ctx.beginPath(); ctx.arc(0, -44, 16, 0, 7); ctx.fill(); ctx.stroke(); }
  else if (kind === 'knight') { ctx.beginPath(); ctx.moveTo(-14, -30); ctx.lineTo(-16, -62); ctx.quadraticCurveTo(-4, -84, 18, -70); ctx.lineTo(24, -54); ctx.lineTo(8, -54); ctx.lineTo(14, -30); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(-14, -30); ctx.lineTo(-18, -70); ctx.lineTo(18, -70); ctx.lineTo(14, -30); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillRect(-4, -96, 8, 24); ctx.fillRect(-12, -88, 24, 8); ctx.strokeRect(-4, -96, 8, 24); }
  ctx.restore(); }
function hallOfMirrors(ctx, t, sepia = 0) {   // the gallery in one-point perspective: mirrored arches, chandeliers, gilded vault
  const vx = W / 2, vy = 430; const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5B4A2E'); g.addColorStop(0.45, '#C9A86A'); g.addColorStop(1, '#6B4A2A'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#7A5A3A'; ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(vx - 60, vy + 40); ctx.lineTo(vx + 60, vy + 40); ctx.lineTo(W, H); ctx.fill();
  ctx.strokeStyle = 'rgba(40,25,10,0.35)'; ctx.lineWidth = 3; for (let i = -8; i <= 8; i++) { ctx.beginPath(); ctx.moveTo(vx + i * 8, vy + 40); ctx.lineTo(vx + i * 160, H); ctx.stroke(); }
  for (const sd of [-1, 1]) for (let i = 0; i < 7; i++) { const d0 = Math.pow(0.72, i), d1 = Math.pow(0.72, i + 0.6); const xa = vx + sd * (W / 2) * d0, xb = vx + sd * (W / 2) * d1, top = vy - 330 * d0, bot = vy + 600 * d0, top1 = vy - 330 * d1, bot1 = vy + 600 * d1;
    ctx.fillStyle = i % 2 ? '#9FC3CF' : '#B8D6DE'; ctx.beginPath(); ctx.moveTo(xa, bot); ctx.lineTo(xa, top); ctx.quadraticCurveTo((xa + xb) / 2, top - 90 * d0, xb, top1); ctx.lineTo(xb, bot1); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#C9A227'; ctx.lineWidth = 8 * d0; ctx.stroke();
    ctx.save(); ctx.globalAlpha = 0.25 + 0.1 * Math.sin(t * 2 + i); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(Math.min(xa, xb) + Math.abs(xb - xa) * 0.2, top1, Math.abs(xb - xa) * 0.12, bot1 - top1); ctx.restore(); }
  ctx.fillStyle = '#E2C27A'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(vx + 80, vy - 40); ctx.lineTo(vx - 80, vy - 40); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(90,60,20,0.4)'; for (let i = 1; i < 6; i++) { const d = Math.pow(0.6, i); ctx.beginPath(); ctx.moveTo(vx - W / 2 * d, (vy - 40) * (1 - d)); ctx.lineTo(vx + W / 2 * d, (vy - 40) * (1 - d)); ctx.stroke(); }
  for (let i = 0; i < 5; i++) { const d = Math.pow(0.65, i), cx = vx, cy = 60 + (vy - 160) * (1 - d); ctx.save(); ctx.translate(cx, cy); ctx.scale(d, d); ctx.strokeStyle = '#C9A227'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -80); ctx.lineTo(0, 0); ctx.stroke();
    for (let j = -3; j <= 3; j++) { ctx.globalAlpha = 0.8 + 0.2 * Math.sin(t * 5 + j); ctx.fillStyle = '#FFF2B0'; ctx.beginPath(); ctx.arc(j * 22, 20 - Math.abs(j) * 4, 7, 0, 7); ctx.fill(); } ctx.restore(); }
  if (sepia > 0) { ctx.save(); ctx.globalAlpha = sepia * 0.45; ctx.fillStyle = '#5A4020'; ctx.globalCompositeOperation = 'multiply'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }

