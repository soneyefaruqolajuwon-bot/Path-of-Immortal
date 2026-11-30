
// ================================================================== Germany long-form kit
const ISO_FLAG = {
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

// ------------------------------------------------------------------ chapters
function chIntro(ctx, t) {   // 0–59.6
  let c;
  if (t < 13.3) c = CAM.atl; else if (t < 29.3) c = camMix(CAM.atl, CAM.de, (t - 13.3) / 1.7); else if (t < 35.9) c = camMix(CAM.de, CAM.us, (t - 29.3) / 1.3); else c = camMix(CAM.us, CAM.de, (t - 35.9) / 1.3);
  c = { ...c, z: c.z * (1 + 0.01 * Math.sin(t * 0.4)) };
  baseMap(ctx, c);
  // --- birthdays on the Atlantic map
  if (t < 13.6) {
    const pins = [['usa', -98, 39, -1], ['can', -105, 59, 3.37], ['deu', 10.4, 51, 6.16]];
    for (const [iso, lo, la, t0] of pins) { const [x, y] = P(c, lo, la); flagPin(ctx, iso, x, y, 30, pop(t - t0) * popOut(13.4 - t)); }
    const tl = (yr) => lerp(240, 1680, (yr - 1760) / 125);
    const tk = popOut(13.4 - t); if (tk > 0) { ctx.save(); ctx.globalAlpha = clamp(tk); ctx.strokeStyle = '#F4F1EA'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(220, 150); ctx.lineTo(220 + 1480 * clamp(0.35 + t / 1.6), 150); ctx.stroke(); ctx.restore(); }
    for (const [yr, t0, lab, iso] of [[1776, -1, 'USA', 'usa'], [1867, 4.62, 'CANADA', 'can'], [1871, 9.47, 'GERMANY', 'deu']]) { const k = pop(t - t0) * popOut(13.4 - t); if (k <= 0) continue; const x = tl(yr);
      ctx.save(); ctx.globalAlpha = clamp(k); ctx.fillStyle = C.gold; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, 150, 16, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
      chip(ctx, `${yr} · ${lab}`, x + (yr === 1871 ? 70 : yr === 1867 ? -60 : 0), yr === 1871 ? 210 : 90, k, { size: 30, stroke: yr === 1871 ? C.yellow : C.gold }); }
    if (t > 8.2 && t < 9.5) styledText(ctx, '?', P(c, 10.4, 51)[0] + 60, P(c, 10.4, 51)[1] - 50, 90, { k: pop(t - 8.29) * popOut(9.45 - t), fill: C.yellow, stroke: C.goldDark });
    lineup(ctx, t, [['us_cape', 330, -1, 'BORN 1776'], ['can_cape', 610, 3.37, 'BORN 1867'], ['de_baby', 1560, 9.47, 'BORN 1871']], 880, 200, { until: 13.4 });
    kinetic(ctx, 'WHICH IS OLDEST?', 430, t < 1.6 ? 1 : popOut(1.8 - t), 90, -3, '#FFFFFF');
    kinetic(ctx, 'YOUNGER THAN BOTH!', 430, win(t, 10.86, 13.3), 100);
  }
  // --- the 300-piece patchwork
  if (t > 14.8 && t < 59.7) {
    const mk = clamp((t - 14.91) / 1.1) * (t < 29.3 ? 1 : t < 36.5 ? 1 - clamp((t - 29.3) / 0.4) : clamp((t - 36.6) / 0.5));
    const one = clamp((t - 45.9) / 1.0) * (1 - clamp((t - 49.0) / 0.8));
    mosaic(ctx, c, t, { k: mk * (1 - one * 0.85) });
    if (one > 0) fillW(ctx, c, 'emp', '#E0B43A', one * mk, '#FFF2B0');
    if (t < 29.3) {
      chip(ctx, 'NOT ONE COUNTRY…', W / 2, 140, win(t, 16.61, 17.9), { size: 40 });
      odometer(ctx, t, 18.0, 1.0, 0, 300, v => `${Math.round(v)}+ STATES`, W / 2, 140, 96, { k: t < 29.0 ? 1 : popOut(29.2 - t) });
      const cats = [['👑 KINGDOMS', 19.33], ['🎖 DUCHIES', 19.91], ['⛪ CHURCH LANDS', 20.51], ['🏰 FREE CITIES', 21.22]];
      cats.forEach(([txt, t0], i) => chip(ctx, txt, 230, 330 + i * 86, win(t, t0, 24.2), { size: 30 }));
      const r = rnd(5); for (let i = 0; i < 40; i++) { const j = Math.floor(r() * 300), [x, y] = P(c, ...GEO.cc[j]), cat = i % 4; emo(ctx, ['👑', '🎖', '⛪', '🏰'][cat], x, y, 28, win(t, cats[cat][1] + r() * 0.3, 24.2)); }
      // Texas inset
      const tx = win(t, 22.14, 24.3); if (tx > 0) { ctx.save(); ctx.translate(1600, 430); ctx.scale(tx, tx); ctx.fillStyle = 'rgba(8,20,28,0.88)'; ctx.strokeStyle = C.gold; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(-210, -200, 420, 400, 26); ctx.fill(); ctx.stroke();
        const k2 = 24, tp = (lo, la) => [(lo + 99.5) * k2 * Math.cos(31 * Math.PI / 180), -(la - 31) * k2]; const p = new Path2D(); for (const rr of GEO.tex) { for (let i = 0; i < rr.length; i += 2) { const q = tp(rr[i], rr[i + 1]); i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1]); } p.closePath(); }
        ctx.fillStyle = C.land; ctx.fill(p); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.stroke(p); ctx.fillStyle = C.yellow; ctx.fillRect(10, -20, 10, 10); ring(ctx, 15, -15, 22, t, C.yellow);
        styledText(ctx, 'TEXAS', 0, -150, 40, { fill: '#FFF' }); styledText(ctx, '1 COUNTY ▪', 0, 150, 32, { fill: C.yellow }); ctx.restore(); }
      [['👑 OWN RULER', 24.42], ['💰 OWN TAXES', 25.83], ['⚔️ OWN ARMY', 27.27]].forEach(([txt, t0], i) => chip(ctx, txt, 560 + i * 400, 270, win(t, t0, 29.1), { size: 34, stroke: C.yellow }));
    }
    // ancestry: back from the US, find your family's region
    if (t > 36.5 && t < 44.4) {
      chip(ctx, '⏸ PAUSE: FIND YOUR FAMILY’S REGION', W / 2, 140, win(t, 36.82, 39.5), { size: 40, stroke: C.yellow });
      const regs = [['PRUSSIA', 13.6, 52.7], ['HANOVER', 9.6, 52.7], ['WESTPHALIA', 7.4, 51.8], ['SAXONY', 13.3, 51.0], ['HESSE', 9.0, 50.6], ['BAVARIA', 11.6, 48.9], ['WÜRTTEMBERG', 9.3, 48.6], ['BADEN', 7.9, 48.0], ['AUSTRIA', 15.0, 47.6]];
      regs.forEach(([n, lo, la], i) => { const [x, y] = P(c, lo, la); chip(ctx, n, x, y, win(t, 37.3 + i * 0.12, 44.2), { size: 26 }); });
      chip(ctx, 'THEY SAID: BAVARIAN · SAXON · PRUSSIAN…', W / 2, 140, win(t, 39.62, 44.2), { size: 36 });
      const gk = win(t, 42.2, 44.2); styledText(ctx, 'GERMAN?', 1640, 420, 90, { k: gk, fill: '#FFFFFF', stroke: C.ink, rot: -3 }); redX(ctx, 1640, 420, 150, clamp((t - 42.6) / 0.3) * gk);
    }
    // the promise
    if (t > 44.3) {
      odometer(ctx, t, 44.85, 1.1, 300, 1, v => v > 1.5 ? `${Math.round(v)} PIECES` : '1 COUNTRY', W / 2, 140, 96, { k: t < 48.4 ? 1 : popOut(48.6 - t) });
      chip(ctx, 'IN JUST 65 YEARS: 1806 → 1871', W / 2, 250, win(t, 47.15, 48.5), { size: 38, stroke: C.yellow });
      countdownRow(ctx, t, 0, win(t, 49.14, 59.6)); kinetic(ctx, '4 MOMENTS · COUNTING DOWN', 160, win(t, 49.14, 52.4), 72);
      const sk = win(t, 52.87, 59.5); if (sk > 0) { dim(ctx, 0.45 * sk);
        silhouette(ctx, g => { [['napoleon', 360], ['bavaria_nope', 760], ['fw4', 1160], ['fr_angry', 1560]].forEach(([nm, x], i) => person(g, nm, x, 840, 250, { k: pop(t - 53.2 - i * 0.18) * popOut(59.5 - t) })); }, 0);
        [360, 760, 1160, 1560].forEach((x, i) => styledText(ctx, '?', x, 470, 80, { k: pop(t - 53.4 - i * 0.18) * popOut(56.9 - t), fill: C.yellow, stroke: C.goldDark }));
        kinetic(ctx, 'THEY TRIED TO KEEP IT DIVIDED…', 170, win(t, 54.42, 57.0), 70, -3, '#FFFFFF');
        stamp(ctx, '…AND BUILT IT', W / 2, 200, t, 57.09, { size: 90, color: '#F4D03F', rot: -5, until: 59.55, bg: 'rgba(20,20,22,0.8)' }); }
    }
  }
  // --- the US: German is the #1 ancestry
  if (t > 29.6 && t < 37.2) {
    const k = clamp((t - 30.0) / 0.6) * (1 - clamp((t - 35.9) / 0.6));
    for (const s of GEO.ger) fillW(ctx, c, stPath(s), '#E0B43A', k * 0.85);
    for (const s of GEO.ger) strokeW(ctx, c, stPath(s), 'rgba(20,20,22,0.6)', 1.5, k);
    strokeW(ctx, c, 'usa', '#141416', 2.5, k);
    chip(ctx, '#1 ANCESTRY IN THE US: GERMAN', W / 2, 250, win(t, 30.82, 35.8), { size: 38, stroke: C.yellow });
    odometer(ctx, t, 34.18, 1.0, 0, 40e6, v => `${fmt(v)}+`, W / 2, 140, 92, { k: t < 35.7 ? 1 : popOut(35.9 - t) });
    styledText(ctx, 'simplified map', 1700, 860, 26, { k, fill: '#E8E2C8', shadow: 2 });
  }
}
function chGoddess(ctx, t) {   // 59.6–95.5  (#4)
  if (t < 76.2 || t > 86.6) {
    const c = { ...CAM.de, z: CAM.de.z * (1 + 0.012 * Math.sin(t * 0.5)) }; baseMap(ctx, c);
    const m36 = clamp((t - 65.3) / 1.2);
    mosaic(ctx, c, t, { k: 1, m36, red: t > 92.3 ? clamp((t - 92.44) / 0.6) : 0 });
    if (t > 65.2 && t < 66.9) { const r = rnd(9); for (let i = 0; i < 12; i++) { const [x, y] = P(c, ...GEO.cc[Math.floor(r() * 300)]); puff(ctx, x, y, 90, clamp((t - 65.3 - r() * 0.8) / 0.5), i); } }
    stamp(ctx, '1806', 1640, 200, t, 63.88, { size: 100, color: '#7A1F1F', rot: -6, until: 67.1, bg: 'rgba(255,255,255,0.9)' });
    person(ctx, 'napoleon', 260, 900, 270, { k: win(t, 64.82, 76.1) });
    goldLabel(ctx, 'HOLY ROMAN EMPIRE', W / 2, 160, 74, win(t, 67.21, 69.6)); stamp(ctx, 'ENDED · 800–1806', W / 2, 290, t, 68.91, { size: 46, until: 69.6, bg: 'rgba(255,255,255,0.9)' });
    chip(ctx, '▶ FROM OUR SHORT', W / 2, 160, win(t, 69.68, 71.3), { size: 40 });
    if (t > 71.4 && t < 76.3) { const c2 = c, pk = clamp((t - 72.58) / 0.5); fillW(ctx, c2, 'prussia06', '#3E5A8C', 0.75 * pk * popOut(76.1 - t), '#9FC3FF');
      const [jx, jy] = P(c2, 11.59, 50.93); swords(ctx, jx, jy, 1.1, pop(t - 73.01) * popOut(76.1 - t), t); chip(ctx, 'JENA–AUERSTEDT · 14 OCT 1806', jx, jy + 80, win(t, 73.4, 76.1), { size: 28 });
      goldLabel(ctx, 'PRUSSIA', ...P(c2, 15.5, 53.0), 60, win(t, 72.58, 76.1)); chip(ctx, 'SAME YEAR', W / 2, 160, win(t, 71.5, 73.6), { size: 40 }); chip(ctx, 'CRUSHED IN ONE DAY', W / 2, 160, win(t, 73.7, 76.1), { size: 40, bg: '#B3121B', stroke: '#FFF' });
      arrowGeo(ctx, c2, [11.59, 50.93], [13.40, 52.52], clamp((t - 74.76) / 0.6), C.gold, 12); pinLabel(ctx, c2, 13.40, 52.52, 'BERLIN', pop(t - 75.34) * popOut(76.1 - t), { dx: 70, dy: -10 }); }
    if (t > 86.6) {   // he wanted to break them... a reason to be angry together
      person(ctx, 'napoleon_scheme', 260, 900, 270, { k: win(t, 86.85, 95.4) });
      kinetic(ctx, 'BREAK THE GERMANS', 160, win(t, 87.19, 88.3), 84);
      chip(ctx, 'INSTEAD…', W / 2, 160, win(t, 88.33, 90.0), { size: 44 });
      const cr = win(t, 90.09, 92.3); if (cr > 0) { for (let j = 0; j < 36; j++) { let sx = 0, sy = 0, n = 0; for (let i = 0; i < 300; i++) if (GEO.c36[i] === j) { sx += GEO.cc[i][0]; sy += GEO.cc[i][1]; n++; } if (!n) continue; const [x, y] = P(c, sx / n, sy / n); emo(ctx, '👑', x, y, 30, cr * pop(t - 90.09 - j * 0.015)); } chip(ctx, '300 RULERS NEVER COULD', W / 2, 160, cr, { size: 40 }); }
      if (t > 92.3) { for (let j = 0; j < 36; j++) { let sx = 0, sy = 0, n = 0; for (let i = 0; i < 300; i++) if (GEO.c36[i] === j) { sx += GEO.cc[i][0]; sy += GEO.cc[i][1]; n++; } if (!n) continue; const [x, y] = P(c, sx / n, sy / n); emo(ctx, '😠', x, y + Math.sin(t * 8 + j) * 4, 34, pop(t - 92.44 - j * 0.02)); }
        kinetic(ctx, 'ANGRY… TOGETHER', 170, win(t, 93.11, 95.4), 96, -3, '#FFFFFF'); }
    }
    countdownRow(ctx, t, 4, 1);
  } else {   // 76.2–86.6: the Brandenburg Gate and the stolen goddess
    const sky = ctx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#9FC9DA'); sky.addColorStop(1, '#E8D8B0'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#B9A389'; ctx.fillRect(0, 880, W, 200);
    const zoom = 1 + 0.06 * clamp((t - 76.2) / 6); ctx.save(); ctx.translate(W / 2, 600); ctx.scale(zoom, zoom); ctx.translate(-W / 2, -600);
    gate(ctx, 860, 600, 0.95);
    const lift = easeIO((t - 82.84) / 0.8) * 340, crate = clamp((t - 83.6) / 0.4), ride = easeIn((t - 84.61) / 1.4) * 1400;
    if (t > 82.6) { ctx.save(); ctx.strokeStyle = '#3A3A40'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(1440, 40); ctx.lineTo(1440, 120); ctx.moveTo(1440, 120); ctx.lineTo(860 + Math.min(lift, 340) * 1.2, 120); ctx.lineTo(860 + Math.min(lift, 340) * 1.2, 320 - Math.min(lift, 340) * 0.0); ctx.stroke(); ctx.fillStyle = '#E3B23C'; ctx.fillRect(1420, 0, 40, 980); ctx.strokeRect(1420, 0, 40, 980); ctx.restore(); }
    const qx = 860 + Math.min(lift, 340) * 1.2 + ride, qy = 450 + (t > 83.4 ? Math.min(1, crate) * 420 : -Math.min(lift, 340) * 0.2);
    if (crate < 1) quadriga(ctx, qx - 60, qy - 14, 1.5, pop(t - 76.0, 0.01) * (1 - crate));
    if (crate > 0) { ctx.save(); ctx.translate(qx, 860); ctx.scale(crate, crate); ctx.fillStyle = '#B0844A'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; for (let i = 0; i < 3; i++) { ctx.fillRect(-170 + i * 115, -110, 105, 105); ctx.strokeRect(-170 + i * 115, -110, 105, 105); ctx.beginPath(); ctx.moveTo(-170 + i * 115, -110); ctx.lineTo(-65 + i * 115, -5); ctx.stroke(); }
      setFont(ctx, 'Montserrat', 26); ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.fillText('→ PARIS', 0, -122); ctx.restore(); }
    ctx.restore();
    goldLabel(ctx, 'THE BRANDENBURG GATE · BERLIN', W / 2, 90, 60, win(t, 76.6, 81.3));
    if (t < 82.1) { const [rx, ry] = [860 - 60, 330]; if (t > 78.1) ring(ctx, rx - 20, ry - 60, 90, t, C.yellow); chip(ctx, 'A BRONZE GODDESS', 1340, 230, win(t, 78.15, 80.0), { size: 34 }); chip(ctx, '+ 4 HORSES', 1340, 230, win(t, 80.03, 82.1), { size: 34 }); chip(ctx, 'THE PRIDE OF BERLIN', W / 2, 180, win(t, 80.74, 82.1), { size: 40, stroke: C.yellow }); }
    person(ctx, 'napoleon_scheme', 300, 980, 300, { k: win(t, 82.17, 86.6) });
    chip(ctx, 'TAKEN DOWN', W / 2, 180, win(t, 82.84, 83.6), { size: 40 }); chip(ctx, 'PACKED INTO CRATES', W / 2, 180, win(t, 83.6, 84.6), { size: 40 }); kinetic(ctx, 'SHIPPED TO PARIS', 190, win(t, 84.61, 86.6), 84);
    countdownRow(ctx, t, 4, 1);
  }
  numCard(ctx, t, 59.74, 63.6, 4, 'THE MAN WHO STOLE A GODDESS', k => quadriga(ctx, 1520, 560, 1.9, k));
}
function chFairy(ctx, t) {   // 95.5–175.96  (#3)
  if (t < 110.0) {   // farmer vs merchant
    const c = { ...CAM.de, z: CAM.de.z * (1 + 0.012 * Math.sin(t * 0.5)) }; baseMap(ctx, c); mosaic(ctx, c, t, { k: 1, m36: 1 });
    const [fx, fy] = P(c, 11.6, 48.4), [mx, my] = P(c, 10.0, 53.55);
    pinLabel(ctx, c, 11.6, 48.4, 'BAVARIA', pop(t - 100.83) * popOut(109.9 - t), { dx: 0, dy: 40 }); pinLabel(ctx, c, 10.0, 53.55, 'HAMBURG', pop(t - 101.9) * popOut(109.9 - t), { dx: 120, dy: 0 });
    person(ctx, 'farmer', fx - 190, fy + 150, 200, { k: win(t, 100.39, 109.9) }); person(ctx, 'merchant', mx - 300, my + 300, 200, { k: win(t, 101.46, 109.9) });
    chip(ctx, 'AS MUCH IN COMMON AS A TEXAN & A CANADIAN', 1500, 600, win(t, 102.58, 104.9), { size: 30 });
    [['DIFFERENT RULERS', 105.04], ['DIFFERENT LAWS', 105.81], ['DIFFERENT WORDS', 106.66]].forEach(([s, t0], i) => chip(ctx, s, 1560, 330 + i * 80, win(t, t0, 108.5), { size: 32 }));
    bubble(ctx, fx - 190, fy - 120, 'SEMMEL!', 34, [10, 60], win(t, 106.85, 108.5)); bubble(ctx, mx - 300, my + 20, 'RUNDSTÜCK!', 34, [10, 60], win(t, 107.1, 108.5));
    chip(ctx, '= THE SAME BREAD ROLL 🍞', 1560, 600, win(t, 107.3, 108.5), { size: 38, stroke: C.yellow });
    const fo = clamp((t - 108.64) / 0.5); if (fo > 0) { ctx.save(); ctx.globalAlpha = 0.28 * fo; ISO_FLAG.fra(ctx, 0, 0, W, H); ctx.restore(); chip(ctx, 'UNDER FRENCH OCCUPATION', W / 2, 140, fo * popOut(109.95 - t), { size: 42, bg: '#0055A4', stroke: '#FFF' }); }
    countdownRow(ctx, t, 3, 1);
  } else if (t < 133.5) {   // the Grimms, door to door, then the storybook
    parchment(ctx, t);
    if (t < 119.0) {
      const walk = clamp((t - 110.0) / 7.5);
      for (let i = 0; i < 4; i++) { const hx = 500 + i * 330, k = pop(t - 110.3 - i * 0.12); if (k <= 0) continue; ctx.save(); ctx.translate(hx, 760); ctx.scale(k, k); ctx.fillStyle = ['#D9B48A', '#C98E6B', '#E3C9A0', '#B5856A'][i]; ctx.strokeStyle = C.ink; ctx.lineWidth = 5;
        ctx.fillRect(-120, -220, 240, 220); ctx.strokeRect(-120, -220, 240, 220); ctx.fillStyle = '#7A3A2A'; ctx.beginPath(); ctx.moveTo(-140, -220); ctx.lineTo(0, -330); ctx.lineTo(140, -220); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = 'rgba(60,30,10,0.6)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-120, -120); ctx.lineTo(120, -120); ctx.moveTo(-60, -220); ctx.lineTo(-60, 0); ctx.stroke(); ctx.strokeStyle = C.ink; ctx.lineWidth = 5;
        const open = t > 112.04 + i * 0.4 ? 1 : 0; ctx.fillStyle = open ? '#2A1A10' : '#6B3A1A'; ctx.fillRect(-34, -110, 68, 110); ctx.strokeRect(-34, -110, 68, 110); ctx.fillStyle = '#FFE9A8'; ctx.fillRect(56, -180, 44, 44); ctx.strokeRect(56, -180, 44, 44); ctx.restore();
        bubble(ctx, hx + 40, 470, 'ONCE UPON A TIME…', 24, [-20, 50], win(t, 113.4 + i * 0.35, 115.4)); }
      const gx = lerp(250, 1500, walk); person(ctx, 'grimm1', gx, 960, 210, { k: pop(t - 110.04), sq: 0.03 * Math.sin(t * 9) }); person(ctx, 'grimm2', gx - 150, 960, 210, { k: pop(t - 110.23), sq: 0.03 * Math.sin(t * 9 + 1) });
      goldLabel(ctx, 'THE BROTHERS GRIMM · HANAU', W / 2, 90, 62, win(t, 110.04, 115.4));
      [['👠', 'CINDERELLA', 115.57], ['🍎', 'SNOW WHITE', 116.25], ['🍬', 'HANSEL & GRETEL', 117.01]].forEach(([e, n, t0], i) => { const x = 520 + i * 440, k = win(t, t0, 119.0); if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k); ctx.fillStyle = 'rgba(122,31,31,0.92)'; ctx.strokeStyle = C.gold; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(x - 170, 230, 340, 200, 22); ctx.fill(); ctx.stroke(); ctx.restore(); emo(ctx, e, x, 300, 80, k); styledText(ctx, n, x, 395, 34, { k, fill: C.gold, maxW: 320 }); });
    } else {
      const ok = pop(t - 119.0, 0.4); ctx.save(); ctx.translate(W / 2, 520); ctx.scale(ok, ok); ctx.fillStyle = '#7A1F1F'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-640, -330, 1280, 640, 30); ctx.fill(); ctx.stroke();
      for (const sd of [-1, 1]) { ctx.fillStyle = '#F4EBD3'; ctx.beginPath(); ctx.moveTo(0, -300); ctx.quadraticCurveTo(sd * 300, -330, sd * 610, -300); ctx.lineTo(sd * 610, 290); ctx.quadraticCurveTo(sd * 300, 260, 0, 290); ctx.closePath(); ctx.fill(); ctx.stroke(); }
      ctx.restore();
      if (ok > 0.9) {
        styledText(ctx, 'Kinder- und Hausmärchen · 1812', W / 2 - 320, 280, 34, { font: 'Playfair Display', fill: '#5A3A1A', shadow: 0, maxW: 520 });
        styledText(ctx, 'AN ARGUMENT:', W / 2 - 320, 400, 50, { k: win(t, 121.74, 133.4), fill: '#7A1F1F', shadow: 0 });
        styledText(ctx, 'ONE LANGUAGE', W / 2 - 320, 500, 62, { k: win(t, 124.17, 133.4), fill: C.ink, shadow: 0 });
        styledText(ctx, 'ONE CULTURE', W / 2 - 320, 600, 62, { k: win(t, 125.03, 133.4), fill: C.ink, shadow: 0 });
        styledText(ctx, '…BEFORE ONE COUNTRY', W / 2 + 320, 330, 46, { k: win(t, 125.97, 133.4), fill: '#7A1F1F', shadow: 0, maxW: 540 });
        person(ctx, 'grimm1', W / 2 + 220, 780, 190, { k: win(t, 119.2, 127.6) }); person(ctx, 'grimm2', W / 2 + 430, 780, 190, { k: win(t, 119.35, 127.6) });
        person(ctx, 'fr_angry', W / 2 + 330, 800, 220, { k: win(t, 127.73, 133.4) });
        bubble(ctx, W / 2 + 330, 420, 'ARREST… A FAIRY TALE?', 30, [0, 60], win(t, 128.3, 133.4));
        kinetic(ctx, 'HIDDEN INSIDE CHILDREN’S BOOKS', 120, win(t, 130.11, 133.4), 70);
      }
    }
    countdownRow(ctx, t, 3, 1);
  } else if (t < 158.8 || t > 165.4) {   // Leipzig & Waterloo (EU), then the 39
    const late = t > 165.4;
    const c0 = late ? CAM.de : (t < 156.4 ? CAM.eu : camMix(CAM.eu, CAM.de, (t - 156.4) / 1.0)); const c = { ...c0, z: c0.z * (1 + 0.01 * Math.sin(t * 0.5)) }; baseMap(ctx, c);
    mosaic(ctx, c, t, { k: 1, m36: 1, m39: late ? clamp((t - 165.63) / 1.0) : 0 });
    if (!late) {
      stamp(ctx, '1813', 1680, 200, t, 133.74, { size: 100, color: '#7A1F1F', rot: -6, until: 141.2, bg: 'rgba(255,255,255,0.9)' });
      const L = [12.37, 51.34], [lx, ly] = P(c, ...L);
      if (t < 150.6) { swords(ctx, lx, ly, 1.0, pop(t - 136.44), t); pinLabel(ctx, c, ...L, 'LEIPZIG', pop(t - 136.44) * popOut(150.5 - t), { dx: 0, dy: 70 });
        const armies = [['pru', [13.4, 54.6], 137.09], ['rus', [24, 53], 138.52], ['aut', [15.5, 47.2], 138.97], ['swe', [14, 58.3], 139.69]];
        for (const [iso, a, t0] of armies) { const k = clamp((t - t0) / 0.7) * popOut(150.5 - t); arrowGeo(ctx, c, a, L, k, iso === 'pru' ? '#F4F1EA' : C.gold, 9, 0.12); flagPin(ctx, iso, ...P(c, ...a), 26, pop(t - t0) * popOut(150.5 - t)); }
        title(ctx, 'THE BATTLE OF THE NATIONS', 150, win(t, 141.38, 144.6), 84);
        if (t < 146.95) odometer(ctx, t, 142.72, 1.1, 0, 500000, v => `~${fmt(Math.round(v / 1000) * 1000)} SOLDIERS`, W / 2, t < 144.6 ? 270 : 150, 84, { k: popOut(146.9 - t) });
        if (t > 144.6 && t < 146.95) { chip(ctx, 'THE BIGGEST BATTLE EUROPE HAD EVER SEEN', W / 2, 260, win(t, 144.78, 146.9), { size: 34 }); }
        person(ctx, 'napoleon_panic', 260, 900, 260, { k: win(t, 147.02, 150.5) }); stamp(ctx, 'NAPOLEON LOST', lx, ly - 110, t, 147.46, { size: 52, until: 150.5, bg: 'rgba(255,255,255,0.9)' });
        pinLabel(ctx, c, 4.41, 50.68, 'WATERLOO · 1815', pop(t - 149.88) * popOut(155.5 - t), { dx: -10, dy: -46 });
      }
      if (t > 150.5) { const u = easeIO((t - 150.79) / 1.6), A = P(c, 2.35, 48.86), B = P(c, 13.40, 52.52); arrowGeo(ctx, c, [2.35, 48.86], [13.40, 52.52], clamp((t - 150.7) / 1.6) * popOut(155.5 - t), C.gold, 8, -0.15);
        pinLabel(ctx, c, 2.35, 48.86, 'PARIS', pop(t - 150.69) * popOut(155.5 - t), { dy: 40 }); pinLabel(ctx, c, 13.40, 52.52, 'BERLIN', pop(t - 151.87) * popOut(155.5 - t), { dx: 80, dy: 0 });
        const mx = lerp(A[0], B[0], u), my = lerp(A[1], B[1], u) - Math.sin(Math.PI * u) * 120; quadriga(ctx, mx, my, 0.9, popOut(155.5 - t), { cross: clamp((t - 153.55) / 0.3) });
        chip(ctx, 'THE GODDESS COMES HOME… WITH AN IRON CROSS', W / 2, 150, win(t, 152.62, 155.5), { size: 36 }); }
      if (t > 155.6) { kinetic(ctx, 'DID GERMANY FINALLY UNITE?', 160, win(t, 155.73, 158.7), 80); stamp(ctx, 'NO.', W / 2, 300, t, 158.15, { size: 120, until: 158.75, bg: 'rgba(255,255,255,0.9)' }); }
    } else {
      odometer(ctx, t, 165.63, 1.0, 300, 39, v => `${Math.round(v)} STATES`, W / 2, 150, 96, { k: t < 175.7 ? 1 : popOut(175.9 - t) });
      [['🏛 NO SHARED GOVERNMENT', 167.92], ['⚔️ NO SHARED ARMY', 168.88], ['💰 NO SHARED MONEY', 169.84]].forEach(([s, t0], i) => { chip(ctx, s, 300, 360 + i * 100, win(t, t0, 175.8), { size: 32 }); redX(ctx, 610, 360 + i * 100, 60, clamp((t - t0 - 0.3) / 0.3) * win(t, t0, 175.8)); });
      const nk = win(t, 170.98, 175.8); if (nk > 0) { ctx.save(); ctx.globalAlpha = 0.85; person(ctx, 'napoleon_scheme', 1620, 900, 260, { k: nk }); ctx.restore(); bubble(ctx, 1620, 470, 'MY MAP. 😏', 34, [0, 60], win(t, 172.0, 175.8)); chip(ctx, 'THEY KEPT THE MAP NAPOLEON LEFT BEHIND', W / 2, 260, win(t, 172.52, 175.8), { size: 34, stroke: C.yellow }); }
    }
    countdownRow(ctx, t, 3, 1);
  } else {   // 158.8–165.4: the Congress of Vienna
    parchment(ctx, t, 1, '#E3CFA0');
    ctx.fillStyle = '#6B3A1A'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(200, 700, 1520, 70, 12); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#2E5A3A'; ctx.fillRect(220, 690, 1480, 16);
    scrollDoc(ctx, W / 2, 610, 0.8, pop(t - 160.6), 'EUROPE', { lines: 5, rot: -3 });
    goldLabel(ctx, 'THE CONGRESS OF VIENNA · 1815', W / 2, 110, 66, win(t, 158.94, 165.3));
    lineup(ctx, t, [['bavaria_nope', 420, 159.99], ['wurttemberg_nope', 760, 160.15], ['prince_sax', 1160, 160.3], ['prince_bad', 1500, 160.45]], 780, 230, { until: 165.3 });
    chip(ctx, 'REDREW THE MAP', W / 2, 220, win(t, 160.63, 161.7), { size: 40 }); chip(ctx, 'RICH ON NAPOLEON’S LAND', W / 2, 220, win(t, 161.84, 164.3), { size: 40 });
    ['MINE!', 'MINE!', 'KEEP!', 'MINE!'].forEach((s, i) => bubble(ctx, [420, 760, 1160, 1500][i], 300, s, 36, [0, 50], win(t, 164.41 + i * 0.1, 165.3)));
    countdownRow(ctx, t, 3, 1);
  }
  numCard(ctx, t, 95.56, 99.3, 3, 'THE FAIRY TALES THAT BUILT A NATION', k => emo(ctx, '📖', 1500, 420, 140, k));
}
const ROUTE_DE = [[10.0, 53.55], [9.8, 52.4], [9.95, 51.4], [10.3, 50.4], [11.0, 49.45], [11.58, 48.14]];
const TOLLS = [[9.85, 52.9], [9.82, 52.0], [10.1, 50.9], [10.6, 50.0], [11.2, 49.0], [11.45, 48.5]];
const RAILS = [[[13.40, 52.52], [12.37, 51.34], [13.74, 51.05]], [[6.96, 50.94], [7.47, 51.51], [9.73, 52.37], [10.0, 53.55]], [[8.68, 50.11], [9.94, 49.79], [11.08, 49.45], [11.58, 48.14]], [[12.37, 51.34], [11.03, 50.98], [9.48, 51.31], [8.68, 50.11]], [[13.40, 52.52], [11.63, 52.13], [9.73, 52.37]]];
function railLines(ctx, c, k) { if (k <= 0) return; ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; RAILS.forEach((r, j) => { const kk = clamp(k * 1.5 - j * 0.12); if (kk <= 0) return; const pts = r.map(p => P(c, ...p)); const tot = pts.length - 1, n = kk * tot;
  ctx.beginPath(); ctx.moveTo(...pts[0]); for (let i = 1; i <= Math.ceil(n); i++) { const f = Math.min(1, n - (i - 1)); ctx.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)); }
  ctx.strokeStyle = '#141416'; ctx.lineWidth = 11; ctx.stroke(); ctx.strokeStyle = '#F4F1EA'; ctx.lineWidth = 5; ctx.setLineDash([14, 10]); ctx.stroke(); ctx.setLineDash([]); }); ctx.restore(); }
function alongRoute(c, R, u) { const pts = R.map(p => P(c, ...p)), tot = pts.length - 1, f = clamp(u) * tot, i = Math.min(tot - 1, Math.floor(f)), r = f - i; return [lerp(pts[i][0], pts[i + 1][0], r), lerp(pts[i][1], pts[i + 1][1], r), pts]; }
function chMoney(ctx, t) {   // 175.96–251.33  (#2)
  if (t < 199.5) {   // the cart from Hamburg to Bavaria
    const c = { ...CAM.de, z: CAM.de.z * (1 + 0.01 * Math.sin(t * 0.5)) }; baseMap(ctx, c); mosaic(ctx, c, t, { k: 1, m36: 1, m39: 1 });
    const u = easeIO((t - 182.37) / 8.3), [x, y, pts] = alongRoute(c, ROUTE_DE, u);
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 6; ctx.setLineDash([10, 12]); ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p)); ctx.stroke(); ctx.restore();
    pinLabel(ctx, c, 10.0, 53.55, 'HAMBURG', pop(t - 183.66), { dx: 110, dy: 0 }); pinLabel(ctx, c, 11.58, 48.14, 'BAVARIA', pop(t - 184.46), { dx: 120, dy: 0 });
    TOLLS.forEach((p, i) => { const [tx, ty] = P(c, ...p), t0 = 185.29 + i * 0.85; tollBooth(ctx, tx + 40, ty, 1.1, pop(t - t0)); if (t > t0 && t < t0 + 1.0) { emo(ctx, '🪙', tx + 60, ty - 70 - (t - t0) * 60, 34, popOut(t0 + 1.0 - t)); chip(ctx, 'TOLL!', tx + 130, ty - 40, popOut(t0 + 1.0 - t), { size: 24, bg: '#B3121B', stroke: '#FFF' }); } });
    cart(ctx, x, y, 1.1, t);
    [['THALER', 187.82, 400], ['GULDEN', 188.1, 650], ['MARK BANCO', 188.4, 920]].forEach(([s, t0, xx]) => chip(ctx, '🪙 ' + s, xx, 150, win(t, t0, 190.9), { size: 30 }));
    chip(ctx, '⚖ 1 POUND = 468 g (PRUSSIA) · 560 g (BAVARIA)', 1460, 150, win(t, 188.95, 190.95), { size: 28, stroke: C.yellow });
    stamp(ctx, '1819', 1680, 300, t, 191.27, { size: 90, color: '#7A1F1F', rot: -6, until: 199.4, bg: 'rgba(255,255,255,0.9)' });
    person(ctx, 'list', 1660, 940, 230, { k: win(t, 192.32, 199.4) }); goldLabel(ctx, 'FRIEDRICH LIST', 1660, 560, 48, win(t, 193.0, 199.4));
    odometer(ctx, t, 194.15, 0.8, 0, 38, v => `${Math.round(v)} CUSTOMS & TOLL LINES`, W / 2, 150, 76, { k: t < 199.2 ? 1 : popOut(199.4 - t) });
    chip(ctx, 'STRANGLING TRADE', W / 2, 250, win(t, 195.92, 199.4), { size: 38, bg: '#B3121B', stroke: '#FFF' });
  } else if (t < 216.5) {
    if (t < 208.72) {   // New York to Chicago
      const c = t < 199.9 ? camMix(CAM.de, CAM.nyc, 1) : CAM.nyc; baseMap(ctx, c);
      for (const s of GEO.route.concat(['NJ'])) { fillW(ctx, c, stPath(s), 'rgba(255,255,255,0.08)', 1); strokeW(ctx, c, stPath(s), 'rgba(20,20,22,0.6)', 2, 1); }
      const R = [[-74.0, 40.7], [-75.6, 41.1], [-77.8, 41.15], [-80.7, 41.2], [-83.5, 41.5], [-86.0, 41.65], [-87.63, 41.88]];
      const back = t > 205.28, u = back ? 1 - easeOut((t - 205.4) / 1.6) * 0.15 : easeIO((t - 199.98) / 5.0), [x, y, pts] = alongRoute(c, R, u);
      ctx.save(); ctx.strokeStyle = '#F4F1EA'; ctx.lineWidth = 7; ctx.setLineDash([12, 12]); ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p)); ctx.stroke(); ctx.restore();
      pinLabel(ctx, c, -74.0, 40.7, 'NEW YORK', pop(t - 200.48), { dy: 46 }); pinLabel(ctx, c, -87.63, 41.88, 'CHICAGO', pop(t - 200.94), { dy: -46 });
      const lines = [[-75.1, 41.0, 202.6], [-80.52, 41.2, 202.85], [-84.81, 41.6, 203.1], [-87.53, 41.75, 203.35], [-76.9, 41.1, 204.11], [-78.9, 41.15, 204.25], [-82.3, 41.35, 204.4], [-85.6, 41.65, 204.55]];
      lines.forEach(([lo, la, t0]) => { const [bx, by] = P(c, lo, la); tollBooth(ctx, bx + 20, by + 50, 0.9, pop(t - t0)); if (t > t0 && t < t0 + 0.9) chip(ctx, '−$', bx + 40, by - 10, popOut(t0 + 0.9 - t), { size: 24, bg: '#B3121B', stroke: '#FFF' }); });
      car(ctx, x, y + 6, 1.0, back);
      chip(ctx, 'A TAX AT EVERY STATE LINE…', W / 2, 150, win(t, 201.78, 203.6), { size: 40 }); chip(ctx, '…AND SOME COUNTY LINES', W / 2, 150, win(t, 203.66, 205.2), { size: 40 });
      kinetic(ctx, '🏠 STAY HOME', 200, win(t, 205.83, 208.6), 96, -3, '#FFFFFF');
    } else {   // List goes to Pennsylvania and comes back with an idea
      const c = CAM.atl; baseMap(ctx, c);
      const go = clamp((t - 209.55) / 1.7), back = clamp((t - 214.78) / 1.5);
      arrowGeo(ctx, c, [9, 49.5], [-76.9, 40.3], go * popOut(214.7 - t), C.gold, 9, -0.12); pinLabel(ctx, c, -76.9, 40.3, 'PENNSYLVANIA', pop(t - 211.27) * popOut(216.4 - t), { dy: 50 });
      if (t > 212.5 && t < 214.9) { const [px, py] = P(c, -80, 37.8); train(ctx, px + ((t - 212.6) * 90) % 200, py, 1.0, t); chip(ctx, 'THE FIRST RAILROADS', W / 2, 150, win(t, 212.59, 214.8), { size: 40 }); }
      arrowGeo(ctx, c, [-76.9, 40.3], [9, 49.5], back, C.yellow, 9, -0.12);
      person(ctx, 'list', 1500, 900, 220, { k: win(t, 208.83, 215.3) }); person(ctx, 'list_idea', 1500, 900, 220, { k: win(t, 215.3, 216.5) });
      chip(ctx, 'A SIMPLE IDEA', W / 2, 150, win(t, 215.5, 216.5), { size: 40, stroke: C.yellow });
    }
  } else if (t < 237.48) {   // unite its roads -> the Zollverein
    const c = { ...CAM.de, z: CAM.de.z * (1 + 0.01 * Math.sin(t * 0.5)) }; baseMap(ctx, c);
    const zoll = clamp((t - 223.9) / 1.8), one = clamp((t - 230.98) / 1.0);
    mosaic(ctx, c, t, { k: 1, m36: 1, m39: 1, zoll, aus: clamp((t - 233.2) / 0.6), b39: 1 - 0.85 * one });
    if (t < 220.7) { for (let j = 0; j < 39; j += 4) { let sx = 0, sy = 0, n = 0; for (let i = 0; i < 300; i++) if (GEO.c39[i] === j) { sx += GEO.cc[i][0]; sy += GEO.cc[i][1]; n++; } if (!n) continue; const [x, y] = P(c, sx / n, sy / n); emo(ctx, '👑', x, y, 32, win(t, 216.6, 220.6)); }
      chip(ctx, 'CAN’T UNITE THE RULERS?', W / 2, 150, win(t, 216.57, 218.3), { size: 40 }); redX(ctx, W / 2 + 330, 150, 80, clamp((t - 217.4) / 0.3) * win(t, 216.57, 218.3)); kinetic(ctx, 'UNITE THE ROADS', 160, win(t, 218.39, 220.6), 90); }
    railLines(ctx, c, t < 220.7 ? clamp((t - 218.39) / 1.6) : clamp((t - 227.05) / 1.6));
    TOLLS.forEach((p, i) => { const [tx, ty] = P(c, ...p), gone = clamp((t - 225.81 - i * 0.1) / 0.3); if (t > 220.6 && gone < 1) tollBooth(ctx, tx + 40, ty, 1.1, 1 - gone); if (gone > 0 && gone < 1) puff(ctx, tx + 40, ty - 20, 80, gone, i); });
    if (t > 220.6) {
      stamp(ctx, '1834', 1680, 200, t, 220.88, { size: 100, color: '#7A1F1F', rot: -6, until: 226.0, bg: 'rgba(255,255,255,0.9)' });
      chip(ctx, 'PRUSSIA LEADS', ...P(c, 13.4, 53.0), win(t, 221.88, 224.6), { size: 30 });
      title(ctx, 'THE ZOLLVEREIN', 150, win(t, 224.85, 227.0), 92); chip(ctx, 'A CUSTOMS UNION', W / 2, 250, win(t, 224.85, 227.0), { size: 36 });
      [['GOODS CROSS FREELY', 225.81], ['RAILWAYS SPREAD', 227.05], ['FACTORIES BOOM', 228.05]].forEach(([s, t0], i) => chip(ctx, s, 300, 360 + i * 90, win(t, t0, 232.9), { size: 32 }));
      [[7.2, 51.5], [12.9, 50.8], [13.6, 52.4], [9.0, 49.0], [8.0, 50.4]].forEach((p, i) => factory(ctx, ...P(c, ...p), 1.0, pop(t - 228.05 - i * 0.12) * popOut(237.3 - t), t));
      chip(ctx, '39 COUNTRIES ON PAPER…', W / 2, 150, win(t, 229.29, 230.9), { size: 40 }); kinetic(ctx, '…ONE ECONOMY IN PRACTICE', 160, win(t, 230.98, 233.0), 78);
      goldLabel(ctx, 'AUSTRIA: STAYED OUT', ...P(c, 15.0, 47.6), 52, win(t, 233.27, 237.3));
    }
  } else {   // why Austria isn't part of Germany
    if (t < 247.7) {
      parchment(ctx, t);
      ctx.save(); ctx.strokeStyle = 'rgba(90,55,20,0.5)'; ctx.lineWidth = 5; ctx.setLineDash([16, 12]); ctx.beginPath(); ctx.moveTo(W / 2, 220); ctx.lineTo(W / 2, 880); ctx.stroke(); ctx.restore();
      kinetic(ctx, 'WHO WOULD LEAD A UNITED GERMANY?', 120, win(t, 239.49, 247.6), 64, -2);
      flagPin(ctx, 'pru', 480, 280, 40, pop(t - 241.94)); styledText(ctx, 'PRUSSIA', 480, 360, 54, { k: pop(t - 241.94), fill: '#141416', shadow: 0 });
      flagPin(ctx, 'aut', 1440, 280, 40, pop(t - 245.02)); styledText(ctx, 'AUSTRIA', 1440, 360, 54, { k: pop(t - 245.02), fill: '#141416', shadow: 0 });
      [['💰', 'MONEY', 242.89], ['🚢', 'TRADE', 243.48], ['🚂', 'RAILWAYS', 244.23]].forEach(([e, s, t0], i) => { const x = 280 + i * 200; emo(ctx, e, x, 530, 90, pop(t - t0)); styledText(ctx, s, x, 620, 34, { k: pop(t - t0), fill: '#141416', shadow: 0 }); });
      emo(ctx, '👑', 1260, 530, 90, pop(t - 245.98)); styledText(ctx, 'OLD TITLE', 1260, 620, 34, { k: pop(t - 245.98), fill: '#141416', shadow: 0 });
      if (t > 246.6) { const x = 1640 + Math.sin(t * 3) * 40; ctx.save(); ctx.translate(x, 560); ctx.rotate(t * 3); ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 4; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(0, 0, 18 + i * 3, i, i + 2.5); ctx.stroke(); } ctx.restore(); styledText(ctx, '…AND VERY LITTLE ELSE', 1640, 640, 30, { k: pop(t - 246.64), fill: '#7A1F1F', shadow: 0 }); }
      person(ctx, 'fw4', 480, 1000, 165, { k: pop(t - 241.94) }); person(ctx, 'aut_king', 1440, 1000, 165, { k: pop(t - 245.02) });
    } else {
      const c = { ...CAM.de, z: CAM.de.z * 0.9 }; baseMap(ctx, c);
      fillW(ctx, c, 'deu', '#E0B43A', clamp((t - 247.9) / 0.4), '#FFF2B0'); fillW(ctx, c, 'aut', '#B03A3A', clamp((t - 248.16) / 0.4), '#FFB0B0');
      goldLabel(ctx, 'GERMANY', ...P(c, 10.4, 51.2), 70, pop(t - 248.0)); goldLabel(ctx, 'AUSTRIA', ...P(c, 14.5, 47.5), 60, pop(t - 248.2));
      chip(ctx, 'TWO COUNTRIES TODAY', W / 2, 150, win(t, 248.65, 251.3), { size: 42, stroke: C.yellow });
    }
  }
  countdownRow(ctx, t, 2, 1);
  numCard(ctx, t, 176.07, 181.4, 2, 'UNITED BY MONEY BEFORE A FLAG', k => emo(ctx, '💰', 1500, 420, 140, k));
}
function chWar(ctx, t) {   // 251.33–335.54  (#1)
  if (t < 273.82) {   // 1848: the crown from the gutter
    const c = { ...CAM.de, z: CAM.de.z * (1 + 0.01 * Math.sin(t * 0.5)) }; baseMap(ctx, c); mosaic(ctx, c, t, { k: 1, m36: 1, m39: 1, zoll: 1, b39: 0.3 });
    stamp(ctx, '1848', 1680, 200, t, 255.56, { size: 100, color: '#7A1F1F', rot: -6, until: 261.2, bg: 'rgba(255,255,255,0.9)' });
    chip(ctx, 'UNITE IT THE POLITE WAY', W / 2, 150, win(t, 257.68, 259.6), { size: 40 });
    pinLabel(ctx, c, 8.68, 50.11, 'FRANKFURT PARLIAMENT', pop(t - 259.8) * popOut(273.6 - t), { dy: 60 });
    person(ctx, 'liberal', 420, 920, 240, { k: win(t, 256.62, 273.6) });
    scrollDoc(ctx, 700, 520, 0.7, win(t, 260.6, 262.0), 'CONSTITUTION', { rot: -6 });
    person(ctx, t < 270.65 ? 'fw4' : 'wilhelm_k', 1500, 920, 240, { k: win(t, 262.48, 273.6) * (t > 270.65 ? 1 + 0.06 * Math.max(0, 1 - (t - 270.65) * 5) : 1) }); puff(ctx, 1500, 640, 200, clamp((t - 270.6) / 0.4), 4); chip(ctx, 'KING OF PRUSSIA', 1250, 700, win(t, 262.48, 266.4), { size: 28 });
    chip(ctx, 'OFFERED: THE CROWN 👑', W / 2, 150, win(t, 261.58, 263.4), { size: 40, stroke: C.yellow });
    bubble(ctx, 1500, 420, 'A CROWN FROM THE GUTTER!', 32, [20, 70], win(t, 264.29, 268.5)); stamp(ctx, 'REFUSED', 1500, 300, t, 263.48, { size: 60, until: 268.5, bg: 'rgba(255,255,255,0.9)' });
    chip(ctx, 'NOT FROM ORDINARY PEOPLE', W / 2, 150, win(t, 266.54, 269.2), { size: 40 });
    kinetic(ctx, 'SO PRUSSIA WAITED… ⏳', 160, win(t, 269.32, 270.4), 80);
    if (t > 270.3) { for (let i = 0; i < 7; i++) person(ctx, 'soldier', -150 + i * 150 + easeOut((t - 270.4) / 1.5) * 260, 940, 150, { k: pop(t - 270.4 - i * 0.05), sq: 0.04 * Math.sin(t * 10 + i) }); kinetic(ctx, '…ITS NEXT KING GOT ONE FROM AN ARMY', 160, win(t, 270.48, 273.6), 76); chip(ctx, 'HIS BROTHER, WILHELM I', 1500, 470, win(t, 270.75, 273.6), { size: 30, stroke: C.yellow }); }
  } else if (t < 285.32) {   // Bismarck: iron and blood
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3A1418'); g.addColorStop(1, '#14080A'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let r = 0; r < 4; r++) { ctx.fillStyle = `rgba(122,31,31,${0.5 - r * 0.08})`; ctx.beginPath(); ctx.ellipse(W / 2, 1200 + r * 40, 1100 - r * 120, 420 - r * 40, 0, Math.PI, 2 * Math.PI); ctx.fill(); }
    spotlight16(ctx, W / 2, 600, 520, 1);
    ctx.fillStyle = '#5A3A1A'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(840, 1000); ctx.lineTo(870, 760); ctx.lineTo(1050, 760); ctx.lineTo(1080, 1000); ctx.closePath(); ctx.fill(); ctx.stroke();
    person(ctx, 'bismarck', W / 2, 820, 300, { k: pop(t - 273.93) });
    goldLabel(ctx, 'OTTO VON BISMARCK', W / 2, 120, 76, win(t, 275.02, 278.4)); chip(ctx, 'PRUSSIA’S LEADER · 1862', W / 2, 220, win(t, 276.45, 278.4), { size: 34 });
    [['🗣 SPEECHES', 600, 281.33], ['🗳 VOTES', 1320, 281.95]].forEach(([s, x, t0]) => { chip(ctx, s, x, 420, win(t, t0, 282.9), { size: 40 }); redX(ctx, x, 420, 110, clamp((t - t0 - 0.2) / 0.3) * win(t, t0, 282.9)); });
    chip(ctx, 'THE GREAT QUESTIONS WON’T BE SETTLED BY…', W / 2, 150, win(t, 278.54, 282.3), { size: 36 });
    const ik = win(t, 282.8, 285.3); if (ik > 0) { const sh = t < 283.6 ? Math.sin(t * 70) * 6 : 0; styledText(ctx, 'IRON AND BLOOD', W / 2 + sh, 200, 140, { k: ik, font: 'Playfair Display', grad: ['#D9DEE2', '#6E777F'], stroke: '#7A1F1F', rot: -3 }); }
  } else if (t < 301.48) {   // chess: Denmark, Austria, then France
    const c0 = camMix(CAM.de, CAM.eu, clamp((t - 285.4) / 1.2)); const c = { ...c0, z: c0.z * (1 + 0.01 * Math.sin(t * 0.5)) }; baseMap(ctx, c);
    ctx.save(); ctx.globalAlpha = 0.12; for (let x = 0; x < W; x += 120) for (let y = 0; y < H; y += 120) if (((x + y) / 120) % 2 === 0) { ctx.fillStyle = '#000'; ctx.fillRect(x, y, 120, 120); } ctx.restore();
    const pruK = clamp((t - 285.6) / 0.6), south = clamp((t - 298.2) / 0.6), merge = clamp((t - 299.41) / 0.6);
    fillW(ctx, c, 'north', mixCol('#3E5A8C', '#E0B43A', merge), 0.8 * pruK, '#9FC3FF'); fillW(ctx, c, 'south', mixCol('#6FA8A0', '#E0B43A', merge), 0.8 * south, '#C8F0E8');
    fillW(ctx, c, 'dnk', '#C8102E', 0.6 * win(t, 288.0, 289.6)); fillW(ctx, c, 'ausemp', '#B03A3A', 0.6 * win(t, 289.0, 292.8));
    pieceIcon(ctx, 'pawn', ...P(c, 9.3, 56.2), 1.1, pop(t - 288.0), '#F4F1EA', clamp((t - 288.6) / 0.4)); chip(ctx, '1864 · DENMARK ✓', ...P(c, 3.0, 56.4), win(t, 288.26, 290.6), { size: 28 });
    const push = easeOut((t - 291.18) / 0.8) * 120; const [ax, ay] = P(c, 16.5, 48.4); pieceIcon(ctx, 'knight', ax + push, ay, 1.2, pop(t - 289.15) * popOut(293.0 - t), '#F4F1EA', clamp((t - 291.2) / 0.4));
    chip(ctx, '1866 · AUSTRIA ✓', ax + push, ay + 70, win(t, 289.82, 293.0), { size: 28 });
    odometer(ctx, t, 290.38, 0.6, 0, 7, v => `${Math.round(v)} WEEKS`, W / 2, 150, 96, { k: t < 292.9 ? 1 : popOut(293.1 - t) });
    pieceIcon(ctx, 'king', ...P(c, 2.5, 47.0), 1.3, pop(t - 293.37), '#2B2F33'); chip(ctx, 'FINAL MOVE: FRANCE', ...P(c, 2.5, 45.6), win(t, 293.37, 301.3), { size: 30 });
    chip(ctx, 'ONE OPPONENT AT A TIME', W / 2, 150, win(t, 286.62, 289.9), { size: 40 }); kinetic(ctx, 'A WAR TO UNITE NORTH AND SOUTH', 160, win(t, 296.15, 301.3), 70);
    goldLabel(ctx, 'NORTH', ...P(c, 11.0, 53.0), 50, win(t, 297.89, 301.3)); goldLabel(ctx, 'SOUTH', ...P(c, 10.5, 48.6), 50, win(t, 298.45, 301.3));
    person(ctx, 'bismarck', 230, 900, 230, { k: win(t, 285.43, 301.3) });
  } else if (t < 317.1) {   // the Ems telegram
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#6B4423'); g.addColorStop(1, '#3E2512'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.lineWidth = 3; for (let y = 30; y < H; y += 46) { ctx.beginPath(); ctx.moveTo(0, y + Math.sin(y) * 6); ctx.bezierCurveTo(W / 3, y + 14, 2 * W / 3, y - 14, W, y); ctx.stroke(); }
    const pk = pop(t - 301.6, 0.4); ctx.save(); ctx.translate(W / 2 + 80, 500); ctx.rotate(-0.03); ctx.scale(pk, pk); ctx.fillStyle = '#F4EBD3'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(-420, -330, 840, 640); ctx.strokeRect(-420, -330, 840, 640);
    setFont(ctx, 'Playfair Display', 44); ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.fillText('TELEGRAM · EMS, 13 JULY 1870', 0, -260);
    for (let i = 0; i < 9; i++) { const y = -170 + i * 52, w = 680 - (i % 3) * 90; ctx.fillStyle = '#9A8A6A'; ctx.fillRect(-340, y, w, 12); const cut = [1, 2, 4, 5, 7].includes(i) ? clamp((t - 309.2 - [1, 2, 4, 5, 7].indexOf(i) * 0.12) / 0.3) : 0; if (cut > 0) { ctx.strokeStyle = '#D7263D'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-350, y + 6); ctx.lineTo(-350 + (w + 20) * cut, y + 6); ctx.stroke(); } }
    ctx.restore();
    stamp(ctx, 'POLITE', 1690, 520, t, 304.39, { size: 60, color: '#1E9E57', rot: 8, until: 310.3, bg: 'rgba(255,255,255,0.9)' });
    chip(ctx, '👑 PRUSSIAN KING  ↔  🇫🇷 FRENCH AMBASSADOR', W / 2 + 80, 900 - 60, win(t, 305.82, 308.3), { size: 30 });
    person(ctx, 'bismarck_pen', 300, 960, 280, { k: win(t, 307.91, 317.0) });
    stamp(ctx, 'INSULT!', 1690, 520, t, 310.35, { size: 80, rot: -8, until: 314.9, bg: 'rgba(255,255,255,0.92)' });
    kinetic(ctx, 'THE MOST DANGEROUS EDIT IN HISTORY', 140, win(t, 312.4, 314.9), 70);
    person(ctx, 'fr_angry', 1650, 960, 260, { k: win(t, 314.95, 317.0) }); bubble(ctx, 1650, 520, 'WAR!', 50, [0, 60], win(t, 316.09, 317.0));
  } else {   // 1870: the war, then Versailles
    const c0 = t < 322.6 ? CAM.eu : camMix(CAM.eu, CAM.par, (t - 322.7) / 1.4); const c = { ...c0, z: c0.z * (1 + 0.01 * Math.sin(t * 0.5)) };
    if (t < 327.6) {
      baseMap(ctx, c); fillW(ctx, c, 'emp', '#E0B43A', 0.65, '#FFF2B0'); fillW(ctx, c, 'fra', '#3E5A8C', 0.35);
      if (t < 322.7) { [[[8.5, 50.4], [5.0, 49.6]], [[9.2, 49.0], [6.2, 49.0]], [[8.0, 48.6], [6.0, 48.2]]].forEach(([a, b], i) => arrowGeo(ctx, c, a, b, clamp((t - 317.3 - i * 0.2) / 0.8), '#F4F1EA', 10, 0.1));
        chip(ctx, 'GERMANY: NOT A COUNTRY YET', W / 2, 150, win(t, 318.05, 320.4), { size: 40, stroke: C.yellow });
        pinLabel(ctx, c, 4.94, 49.70, 'SEDAN · SEPT 1870', pop(t - 320.0) * popOut(322.6 - t), { dy: 46 }); stamp(ctx, 'CRUSHED', W / 2, 260, t, 320.47, { size: 90, until: 322.6, bg: 'rgba(255,255,255,0.9)' }); }
      else { stamp(ctx, '18 JANUARY 1871', W / 2, 160, t, 322.99, { size: 80, color: '#7A1F1F', rot: -4, until: 327.6, bg: 'rgba(255,255,255,0.9)' });
        const [px, py] = P(c, 2.35, 48.86); const sk = clamp((t - 325.34) / 0.6); if (sk > 0) { ctx.save(); ctx.strokeStyle = '#D7263D'; ctx.lineWidth = 8; ctx.setLineDash([18, 12]); ctx.lineDashOffset = -t * 40; ctx.beginPath(); ctx.arc(px, py, 150 * sk, 0, 7); ctx.stroke(); ctx.restore(); for (let i = 0; i < 10; i++) { const a = i * 0.628 + 0.2; emo(ctx, '💣', px + Math.cos(a) * 190, py + Math.sin(a) * 190, 34, pop(t - 325.6 - i * 0.05)); } }
        pinLabel(ctx, c, 2.35, 48.86, 'PARIS · UNDER SIEGE', pop(t - 325.34), { dy: -46 }); pinLabel(ctx, c, 2.12, 48.80, 'VERSAILLES', pop(t - 326.9), { dx: -120, dy: 40 }); }
    } else {
      hallOfMirrors(ctx, t);
      goldLabel(ctx, 'THE HALL OF MIRRORS · VERSAILLES', W / 2, 90, 62, win(t, 328.0, 333.1));
      lineup(ctx, t, [['bavaria_king', 360, 327.7], ['wurttemberg_king', 620, 327.85], ['prince_sax', 1300, 328.0], ['prince_bad', 1560, 328.15]], 920, 200);
      const ek = pop(t - 331.49); person(ctx, 'wilhelm', W / 2, 920, 270, { k: ek }); chip(ctx, 'KING OF PRUSSIA', W / 2, 470, win(t, 331.6, 333.1), { size: 30 });
      wavyFlag(ctx, 'imp', W / 2 + 330, 420, 220, t, pop(t - 333.19));
      title(ctx, 'EMPEROR OF GERMANY', 210, win(t, 333.19, 335.5), 100);
    }
  }
  countdownRow(ctx, t, 1, t < 327.6 ? 1 : 0);
  numCard(ctx, t, 251.6, 255.3, 1, 'THE EDITOR WHO STARTED A WAR', k => emo(ctx, '🖋', 1500, 420, 140, k));
}
function spotlight16(ctx, x, y, r, a) { ctx.save(); const g = ctx.createRadialGradient(x, y, r * 0.2, x, y, r); g.addColorStop(0, `rgba(255,240,200,${0.3 * a})`); g.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore(); }
function chEnd(ctx, t) {   // 335.54–377.98
  if (t < 352.87) {   // who really built Germany
    parchment(ctx, t, 1, '#E3CFA0');
    goldLabel(ctx, 'WHO REALLY BUILT GERMANY?', W / 2, 110, 74, win(t, 335.65, 346.0));
    const R = [['napoleon', 330, 337.44, 'TRIED TO BREAK IT'], ['bavaria_nope', 750, 339.21, 'KEPT IT DIVIDED'], ['fw4', 1170, 341.56, 'REFUSED ITS CROWN'], ['fr_angry', 1590, 343.51, 'DECLARED THE WAR']];
    const reveal = i => clamp((t - R[i][2]) / 0.35);
    silhouette(ctx, g => R.forEach(([nm, x], i) => { if (reveal(i) < 1) person(g, nm, x, 760, 250, { k: popOut(346.0 - t) }); }), 0);
    R.forEach(([nm, x, t0, lab], i) => { if (reveal(i) > 0) { ctx.save(); ctx.globalAlpha = reveal(i); person(ctx, nm, x, 760, 250, { k: popOut(346.0 - t) * (1 + 0.08 * Math.max(0, 1 - (t - t0) * 4)) }); ctx.restore(); } chip(ctx, lab, x, 820, win(t, t0, 346.0), { size: 28 }); });
    stamp(ctx, '…AND FINISHED IT', 1590, 300, t, 345.28, { size: 52, color: '#1E9E57', until: 346.0, bg: 'rgba(255,255,255,0.9)' });
    if (t > 346.0) { hallOfMirrors(ctx, t); dim(ctx, 0.35); kinetic(ctx, 'BORN INSIDE A FRENCH PALACE', 230, win(t, 346.12, 352.8), 92);
      const tk = win(t, 348.57, 352.8); if (tk > 0) { ctx.save(); ctx.globalAlpha = clamp(tk); ctx.strokeStyle = '#F4F1EA'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(420, 560); ctx.lineTo(420 + 1080 * clamp((t - 348.57) / 1.2), 560); ctx.stroke(); ctx.restore();
        chip(ctx, '1776 · USA', 420, 640, tk, { size: 36 }); chip(ctx, '1871 · GERMANY', 1500, 640, pop(t - 349.6), { size: 36, stroke: C.yellow }); odometer(ctx, t, 348.57, 1.2, 0, 95, v => `${Math.round(v)} YEARS LATER`, W / 2, 470, 80, { k: tk }); } }
  } else if (t < 367.51) {   // 1919: the same room
    hallOfMirrors(ctx, t, clamp((t - 352.9) / 0.6));
    kinetic(ctx, 'FRANCE NEVER FORGOT', 200, win(t, 353.08, 354.6), 90, -3, '#FFFFFF');
    stamp(ctx, '1919', 1640, 230, t, 354.7, { size: 110, color: '#7A1F1F', rot: -6, until: 360.8, bg: 'rgba(255,255,255,0.9)' }); chip(ctx, '48 YEARS LATER · AFTER WORLD WAR I', W / 2, 150, win(t, 354.7, 357.3), { size: 36 });
    ctx.fillStyle = '#6B3A1A'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; const tk = pop(t - 357.2); if (tk > 0) { ctx.save(); ctx.translate(W / 2, 820); ctx.scale(tk, tk); ctx.beginPath(); ctx.roundRect(-380, -40, 760, 60, 10); ctx.fill(); ctx.stroke(); ctx.restore(); scrollDoc(ctx, W / 2 + 40, 740, 0.45, tk, 'TREATY', { rot: -4, lines: 5 }); }
    person(ctx, 'de1919', W / 2 - 320, 900, 240, { k: pop(t - 357.43) }); chip(ctx, 'GERMANY SIGNS', W / 2 - 320, 470, win(t, 357.43, 360.0), { size: 28 });
    person(ctx, 'fr_point', W / 2 + 420, 900, 240, { k: pop(t - 359.39) }); bubble(ctx, W / 2 + 420, 500, 'IN THIS ROOM.', 36, [0, 60], win(t, 359.85, 362.6));
    stamp(ctx, '28 JUNE 1919', W / 2, 330, t, 361.03, { size: 70, color: '#7A1F1F', rot: -4, until: 367.4, bg: 'rgba(255,255,255,0.9)' });
    goldLabel(ctx, 'THE TREATY OF VERSAILLES', W / 2, 150, 72, win(t, 362.96, 367.4)); chip(ctx, 'THE VERY SAME HALL OF MIRRORS', W / 2, 250, win(t, 364.52, 367.4), { size: 38, stroke: C.yellow });
  } else {   // born / humbled, end card
    const sl = easeOut((t - 367.6) / 0.6), sr = easeOut((t - 369.46) / 0.6);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W / 2, H); ctx.clip(); ctx.translate(-W / 2 * (1 - sl), 0); hallOfMirrors(ctx, t); person(ctx, 'wilhelm', W / 4, 900, 250, {}); wavyFlag(ctx, 'imp', W / 4 + 230, 430, 180, t, 1); styledText(ctx, '1871 · BORN', W / 4, 200, 84, { fill: C.gold, stroke: C.goldDark }); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(W / 2, 0, W / 2, H); ctx.clip(); ctx.translate(W / 2 * (1 - sr), 0); hallOfMirrors(ctx, t, 1); person(ctx, 'de1919', 3 * W / 4, 900, 250, {}); styledText(ctx, '1919 · HUMBLED', 3 * W / 4, 200, 84, { fill: '#FFFFFF', stroke: C.ink }); ctx.restore();
    ctx.fillStyle = C.gold; ctx.fillRect(W / 2 - 4, 0, 8, H * Math.min(sl, 1));
    if (t > 371.3) { ctx.save(); ctx.globalAlpha = clamp((t - 371.35) / 0.4); hallOfMirrors(ctx, t, 0.5); ctx.restore(); const kc = clamp((t - 371.35) / 0.4); dim(ctx, 0.88 * kc); title(ctx, 'GERMANY IS YOUNGER\nTHAN THE UNITED STATES', 300, pop(t - 371.45), 96); seal(ctx, 1700, 860, pop(t - 372.0)); chip(ctx, 'SUBSCRIBE FOR MORE MAP MYSTERIES', 640, 900, pop(t - 372.2), { size: 34, stroke: C.yellow }); }
  }
}

// ------------------------------------------------------------------ storyboard
function scene(ctx, t) {
  if (t < 59.63) chIntro(ctx, t);
  else if (t < 95.45) chGoddess(ctx, t);
  else if (t < 175.96) chFairy(ctx, t);
  else if (t < 251.33) chMoney(ctx, t);
  else if (t < 335.54) chWar(ctx, t);
  else chEnd(ctx, t);
  for (const tc of [59.63, 76.2, 86.6, 95.45, 110.0, 119.0, 133.51, 158.8, 165.4, 175.96, 199.54, 208.72, 216.5, 237.48, 247.7, 251.33, 273.82, 285.32, 301.48, 317.1, 327.6, 335.54, 346.0, 352.87, 367.51]) { const d = t - tc; if (d > -0.16 && d < 0.16) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(d) / 0.16; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  flash(ctx, clamp((t - 333.19) / 0.35)); flash(ctx, clamp((t - 283.07) / 0.3), '#FFD0D0'); flash(ctx, clamp((t - 57.09) / 0.3));
}
const QUESTION = 'WHICH MOMENT MATTERED MOST? 👇';
const NOSUBS = new URLSearchParams(location.search).has('nosubs');
function drawText(ctx, t) { if (NOSUBS) return; for (const [t0, t1, txt] of CAPTIONS) { const k = win(t, t0, t1, .2, .14); if (k > 0) styledText(ctx, txt, W / 2, CAPTION.y + 80, CAPTION.size, { k, shadow: CAPTION.shadow, maxW: 1700 }); } }
function vignette(ctx) { const g = ctx.createRadialGradient(W / 2, H * .5, H * .45, W / 2, H * .5, H * 1.0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.4)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
// v2 voice: the 1848 line was re-recorded ('So Prussia waited… and its next king…'), 1.070 s longer; scenes keep their original clock
function storyT(t) { if (t <= 269.175) return t; if (t <= 274.89) return 269.175 + (t - 269.175) * (4.645 / 5.715); return t - 1.07; }
function renderAt(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  const ts = storyT(t); scene(ctx, ts); vignette(ctx); if (ts < 371.3) drawText(ctx, t);
  if (ts > 371.6) styledText(ctx, QUESTION, W / 2, 620, 64, { k: pop(ts - 371.6), fill: C.yellow, stroke: C.goldDark, rot: -2 });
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
