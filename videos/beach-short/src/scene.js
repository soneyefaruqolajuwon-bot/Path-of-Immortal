// ================================================================== Bolivia has a beach… in Peru (Bolivia Mar) — second-person road trip (9:16)
const TLD = window.TLD || { w: {} };   // the voice's own word times (tools/render.py writes src/tl_data.js); nominal == real here
function WT(b, w, n = 0) { let c = 0; for (const x of (TLD.w[b] || [])) if (x[0] === w) { if (c === n) return x[1]; c++; } return 1e9; }
ISO_FLAG.bol = (g, x, y, w, h) => { ['#D52B1E', '#F9E300', '#007934'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x, y + i * h / 3, w, h / 3 + 0.5); }); };
ISO_FLAG.per = (g, x, y, w, h) => { ['#D91023', '#FFFFFF', '#D91023'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x + i * w / 3, y, w / 3 + 0.5, h); }); };
ISO_FLAG.chl = (g, x, y, w, h) => { g.fillStyle = '#D52B1E'; g.fillRect(x, y, w, h); g.fillStyle = '#FFF'; g.fillRect(x, y, w, h / 2); g.fillStyle = '#0039A6'; g.fillRect(x, y, h / 2, h / 2); };
const BOLC = '#F2C230', PERC = '#D91023', CHLC = '#3E6FD8';
const LAPAZ = [-68.15, -16.5], DESAG = [-69.04, -16.57], ILO = [-71.34, -17.64], BMAR = [-71.26, -17.74], ARICA = [-70.31, -18.48], ANTOF = [-70.4, -23.65];
const TRIP = [LAPAZ, [-68.7, -16.62], DESAG, [-69.5, -16.7], [-69.95, -16.85], [-70.5, -17.0], [-70.94, -17.19], [-71.15, -17.45], ILO];

function darkBg(ctx, a = '#0B1A24', b = '#16303B') { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function lineTo2(ctx, pts, k, col, w, dash) {   // progressive polyline (screen coords); returns the pen position
  if (k <= 0) return pts[0]; let tot = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; } const L = tot * clamp(k);
  let end = pts[0]; const path = () => { ctx.beginPath(); ctx.moveTo(...pts[0]); let acc = 0; for (let i = 1; i < pts.length; i++) { const d = seg[i - 1]; if (acc + d >= L) { const u = (L - acc) / d; end = [lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)]; ctx.lineTo(...end); return; } ctx.lineTo(...pts[i]); acc += d; end = pts[i]; } };
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash); ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = w + 6; path(); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = w; path(); ctx.stroke(); ctx.restore(); return end; }
function iconX(ctx, e, x, y, s, k, kx) { emo(ctx, e, x, y, s, k); if (kx > 0) redX(ctx, x, y, s * 1.1, kx); }
const scr = (c, pts) => pts.map(([lo, la]) => P(c, lo, la));
function amap(ctx, c, o = {}) {   // ocean + noisy land + Bolivia / Peru / Chile tints + Lake Titicaca
  ctx.fillStyle = C.ocean; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = 0.7; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  const M = camMatrix(c), land = new Path2D(); land.addPath(wpath(c.z >= 18 ? 'det' : 'wide'), M);
  ctx.save(); ctx.translate(7, 10); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fill(land, 'evenodd'); ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(44,106,120,0.6)'; ctx.lineWidth = 12; ctx.stroke(land); ctx.restore();
  ctx.fillStyle = C.land; ctx.fill(land, 'evenodd'); ctx.save(); ctx.clip(land, 'evenodd'); ctx.globalAlpha = 0.85; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  fillW(ctx, c, 'bol', BOLC, o.bol ?? 0.55); fillW(ctx, c, 'per', PERC, o.per ?? 0.16); fillW(ctx, c, 'chl', CHLC, o.chl ?? 0.2);
  if (o.lost) fillW(ctx, c, 'antof', mixCol(BOLC, CHLC, clamp(o.lost)), 0.75);
  fillW(ctx, c, 'titicaca', C.ocean, 1); strokeW(ctx, c, 'titicaca', C.coast, 2); ctx.strokeStyle = C.coast; ctx.lineWidth = 2.2; ctx.stroke(land); return M; }
function port(ctx, x, y, s, k) {   // a dock with a crane
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.lineJoin = 'round';
  ctx.fillStyle = '#7A5A3A'; ctx.fillRect(-46, -6, 92, 18); ctx.strokeRect(-46, -6, 92, 18);
  ctx.fillStyle = '#F2B830'; ctx.fillRect(-30, -80, 12, 74); ctx.strokeRect(-30, -80, 12, 74); ctx.fillRect(-36, -92, 80, 12); ctx.strokeRect(-36, -92, 80, 12);
  ctx.beginPath(); ctx.moveTo(34, -80); ctx.lineTo(34, -46); ctx.stroke(); ctx.fillStyle = '#E63946'; ctx.fillRect(22, -46, 24, 18); ctx.strokeRect(22, -46, 24, 18); ctx.restore(); }
function boom(ctx, x, y, s, k, open) {   // a border post: hut + barrier arm (lifts as `open` goes 0 -> 1)
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = C.ink; ctx.lineWidth = 5;
  ctx.fillStyle = '#E8E2D0'; ctx.fillRect(-70, -70, 50, 70); ctx.strokeRect(-70, -70, 50, 70); ctx.fillStyle = '#B5452E'; ctx.fillRect(-78, -84, 66, 16); ctx.strokeRect(-78, -84, 66, 16);
  ctx.fillStyle = '#5A5A5A'; ctx.fillRect(-14, -46, 14, 46); ctx.strokeRect(-14, -46, 14, 46); ctx.save(); ctx.translate(-7, -40); ctx.rotate(-1.2 * easeOut(open));
  for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? '#FFF' : '#E63946'; ctx.fillRect(i * 22, -7, 22, 14); } ctx.strokeRect(0, -7, 132, 14); ctx.restore(); ctx.restore(); }
function pinAt(ctx, c, ll, iso, k) { const [x, y] = P(c, ...ll); flagPin(ctx, iso, x, y - 34, 26, k); return [x, y]; }

// ------------------------------------------------------------------ the beach itself (its own backdrop)
const HZ = 640;
function beachScene(ctx, t, o = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, HZ); g.addColorStop(0, '#7EC8E3'); g.addColorStop(1, '#D7EEF2'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HZ);
  ctx.save(); ctx.fillStyle = '#FFF4C2'; ctx.shadowColor = '#FFE27A'; ctx.shadowBlur = 60; ctx.beginPath(); ctx.arc(150, 540, 66, 0, 7); ctx.fill(); ctx.restore();
  const sg = ctx.createLinearGradient(0, HZ, 0, 1000); sg.addColorStop(0, '#2B7A93'); sg.addColorStop(1, '#3FA6B8'); ctx.fillStyle = sg; ctx.fillRect(0, HZ, W, 400);
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = 0; i < 7; i++) { const y = HZ + 40 + i * 48, ph = t * (1.2 + i * 0.15) + i; ctx.beginPath(); for (let x = -20; x <= W + 20; x += 20) { const yy = y + Math.sin(x / 70 + ph) * (3 + i); x ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } ctx.globalAlpha = 0.25 + i * 0.07; ctx.stroke(); } ctx.restore();
  const sw = 990 + Math.sin(t * 1.6) * 14;   // the wash line moves in and out
  ctx.fillStyle = '#E9D3A1'; ctx.beginPath(); ctx.moveTo(0, sw); for (let x = 0; x <= W; x += 30) ctx.lineTo(x, sw + Math.sin(x / 90 + t * 1.6) * 10); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.globalAlpha = 0.6; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, sw, W, H - sw); ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 6; ctx.beginPath(); for (let x = 0; x <= W; x += 30) { const yy = sw + Math.sin(x / 90 + t * 1.6) * 10; x ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } ctx.stroke(); ctx.restore();
  // steep desert hills behind the beach (right), glowing when `o.cliff` is on
  ctx.save(); ctx.fillStyle = '#A9784A'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(W, 260); ctx.lineTo(900, 300); ctx.lineTo(820, 520); ctx.lineTo(760, 760); ctx.lineTo(700, 1060); ctx.lineTo(860, 1240); ctx.lineTo(W, 1300); ctx.closePath();
  if (o.cliff) { ctx.shadowColor = C.yellow; ctx.shadowBlur = 40 * o.cliff; } ctx.fill(); ctx.shadowBlur = 0; ctx.stroke();
  ctx.strokeStyle = 'rgba(70,40,20,0.5)'; ctx.lineWidth = 4; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(800 + i * 8, 420 + i * 140); ctx.lineTo(W, 400 + i * 150); ctx.stroke(); } ctx.restore();
  if (o.cliff) { ctx.save(); ctx.globalAlpha = o.cliff; ctx.strokeStyle = C.yellow; ctx.lineWidth = 8; ctx.setLineDash([24, 16]); ctx.beginPath(); ctx.moveTo(900, 300); ctx.lineTo(820, 520); ctx.lineTo(760, 760); ctx.lineTo(700, 1060); ctx.stroke(); ctx.restore(); }
  if (o.sign) signPost(ctx, 210, 1330, 1.0, o.sign);
  if (o.mon) monument(ctx, 600, 1140, 1.0, o.mon);
}
function signPost(ctx, x, y, s, k) {   // the real road sign at the entrance to Bolivia Mar
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = C.ink; ctx.lineWidth = 5;
  ctx.fillStyle = '#7A5A3A'; ctx.fillRect(-12, -260, 24, 260); ctx.strokeRect(-12, -260, 24, 260);
  ctx.fillStyle = '#2E7D46'; ctx.beginPath(); ctx.roundRect(-160, -380, 320, 130, 14); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#FFF'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(-150, -370, 300, 110, 10); ctx.stroke();
  setFont(ctx, 'Montserrat', 42); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('BOLIVIA MAR', 0, -330);
  ISO_FLAG.bol(ctx, -40, -292, 80, 24); ctx.restore(); }
function monument(ctx, x, y, s, k) {   // a small stone obelisk on a plinth
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = C.ink; ctx.lineWidth = 5;
  ctx.fillStyle = '#B9B3A6'; ctx.fillRect(-70, -30, 140, 30); ctx.strokeRect(-70, -30, 140, 30); ctx.fillStyle = '#CFC8BA'; ctx.beginPath(); ctx.moveTo(-34, -30); ctx.lineTo(-22, -250); ctx.lineTo(0, -285); ctx.lineTo(22, -250); ctx.lineTo(34, -30); ctx.closePath(); ctx.fill(); ctx.stroke();
  ISO_FLAG.bol(ctx, -16, -170, 32, 30); ctx.strokeRect(-16, -170, 32, 30); ctx.restore(); }
function resortGhost(ctx, k, t) {   // the resort that was planned: a blueprint drawn over the empty beach
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k); ctx.strokeStyle = '#BFF0FF'; ctx.fillStyle = 'rgba(70,170,230,0.18)'; ctx.lineWidth = 5; ctx.setLineDash([18, 12]); ctx.lineDashOffset = -t * 30;
  const box = (x, y, w, h) => { ctx.fillRect(x, y, w, h); ctx.strokeRect(x, y, w, h); };
  box(110, 760, 330, 420); box(440, 860, 200, 320); for (let r = 0; r < 5; r++) for (let q = 0; q < 4; q++) ctx.strokeRect(140 + q * 75, 800 + r * 72, 40, 40);
  box(300, 1000, 60, 1); ctx.beginPath(); ctx.moveTo(560, 1000); ctx.lineTo(560, 700); ctx.lineTo(620, 700); ctx.lineTo(620, 1000); ctx.stroke();   // the pier
  for (const px of [180, 400]) { ctx.beginPath(); ctx.moveTo(px, 1380); ctx.quadraticCurveTo(px + 20, 1280, px + 10, 1200); ctx.stroke(); for (let a = -2; a <= 2; a++) { ctx.beginPath(); ctx.moveTo(px + 10, 1200); ctx.quadraticCurveTo(px + 10 + a * 40, 1170, px + 10 + a * 70, 1215); ctx.stroke(); } }
  ctx.setLineDash([]); setFont(ctx, 'Montserrat', 34); ctx.fillStyle = '#BFF0FF'; ctx.textAlign = 'center'; ctx.fillText('RESORT (PLANNED)', 300, 735); ctx.restore(); }

// ------------------------------------------------------------------ cameras
const BOLV = cam(-66.2, -17.2, 52, 760), PERC_V = cam(-68.6, -17.3, 62, 780), TRIPV = cam(-69.75, -17.25, 250, 760), ILOV = cam(-71.3, -17.69, 2600, 760),
  DEALV = cam(-69.9, -17.7, 190, 760), LOSTV = cam(-70.2, -20.8, 58, 760);
const along = (c, pts, u) => { const s = scr(c, pts); let tot = 0; const d = []; for (let i = 1; i < s.length; i++) { d.push(Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1])); tot += d[d.length - 1]; }
  let L = tot * clamp(u); for (let i = 1; i < s.length; i++) { if (L <= d[i - 1]) { const f = L / d[i - 1]; return [lerp(s[i - 1][0], s[i][0], f), lerp(s[i - 1][1], s[i][1], f)]; } L -= d[i - 1]; } return s[s.length - 1]; };
const pw = (r, xs, ys) => { if (r <= xs[0]) return ys[0]; for (let i = 1; i < xs.length; i++) if (r <= xs[i]) return lerp(ys[i - 1], ys[i], (r - xs[i - 1]) / (xs[i] - xs[i - 1])); return ys[ys.length - 1]; };

// ------------------------------------------------------------------ beats
function s1(ctx, t) {   // you're Bolivian, you want a beach day; your country has one; you have to leave the country… it's in PERU
  const tL = WT(1, 'leave'), tB = WT(1, 'because'), tP = WT(1, 'peru'), c = camMix(BOLV, PERC_V, (t - tL) / (tP - tL + 0.3));
  amap(ctx, c, { per: 0.16 + 0.5 * clamp((t - tP) / 0.3) }); const [bx, by] = P(c, -65.2, -17.3); chip(ctx, 'BOLIVIA', bx, by, pop(t - WT(1, 'bolivian')), { size: 44, bg: '#007934', stroke: '#FFF' });
  const [ix, iy] = P(c, ...BMAR), u = easeIO(clamp((t - tL) / (tB - tL + 0.6))), hx = lerp(bx, ix - 10, u), hy = lerp(by - 120, iy - 60, u);
  if (t > tL - 0.05) { ctx.save(); ctx.globalAlpha = 0.9; lineTo2(ctx, [[bx, by - 60], [lerp(bx, ix, 0.5), Math.min(by, iy) - 180], [ix, iy - 40]], u, C.yellow, 7, [14, 12]); ctx.restore(); }
  if (t > WT(1, 'has') - 0.05) silhouette(ctx, (g) => emo(g, '🏖️', hx, hy, 150, pop(t - WT(1, 'has'))), clamp((t - tP) / 0.25));
  if (t > tL - 0.1 && t < tP) chip(ctx, 'LEAVE THE COUNTRY?!', 540, 260, pop(t - tL) * popOut(tP - t), { size: 46, stroke: C.yellow });
  if (t > tP - 0.05) { const [px, py] = P(c, -73.6, -13.2); chip(ctx, 'PERU', px, py, pop(t - tP), { size: 44, bg: PERC, stroke: '#FFF' }); kinetic(ctx, 'IN PERU?!', 290, pop(t - tP), 130, -4, '#FF5A5A'); }
  person(ctx, 'bol_trav', 540, 1440, 360, { k: pop(t - 0.05), sq: 0.015 * Math.sin(t * 5) });
  if (t > WT(1, 'beach') - 0.1 && t < WT(1, 'leave')) bubble(ctx, 760, 900, 'BEACH DAY? 🏖️', 44, 'left', pop(t - WT(1, 'beach')) * popOut(WT(1, 'leave') - 0.1 - t));
}
function s2(ctx, t) {   // the drive: border, down the Andes, 8 hours, the Pacific; past Ilo; a sign, a monument: Bolivia Mar
  const tTen = WT(2, 'ten'), tSign = WT(2, 'sign'), tPac = WT(2, 'pacific');
  if (t < tTen - 0.15) { const c = TRIPV; amap(ctx, c); const u = pw(t, [WT(2, 'so'), WT(2, 'border'), WT(2, 'andes'), tPac], [0, 0.2, 0.62, 1]);
    const [lx, ly] = pinAt(ctx, c, LAPAZ, 'bol', pop(t - 8.3)); chip(ctx, 'LA PAZ', lx + 30, ly + 50, pop(t - 8.35), { size: 30 });
    ctx.save(); ctx.globalAlpha = 0.35; lineTo2(ctx, scr(c, TRIP), 1, '#FFF', 5, [10, 12]); ctx.restore(); const [cx2, cy2] = lineTo2(ctx, scr(c, TRIP), u, C.yellow, 9);
    const [dx, dy] = P(c, ...DESAG); boom(ctx, dx + 30, dy + 20, 0.8, pop(t - WT(2, 'border') + 0.2), clamp((t - WT(2, 'border') - 0.3) / 0.4)); chip(ctx, 'BORDER', dx - 10, dy - 140, pop(t - WT(2, 'border')) * popOut(WT(2, 'andes') - t), { size: 28, stroke: C.yellow });
    car(ctx, cx2, cy2 - 18, 1.3, true);
    if (t > WT(2, 'drop') - 0.1) { odometer(ctx, t, WT(2, 'drop'), tPac - WT(2, 'drop'), 11900, 0, (v, uu) => (uu < 1 ? Math.round(v / 10) * 10 : 0).toLocaleString('en-US') + ' FT', 540, 250, 92, { k: popOut(tTen - 0.2 - t) });
      styledText(ctx, t < tPac ? 'ALTITUDE ⛰️' : 'SEA LEVEL 🌊', 540, 150, 44, { k: pop(t - WT(2, 'drop')) * popOut(tTen - 0.2 - t), shadow: 2 }); }
    if (t > WT(2, 'eight') - 0.1) chip(ctx, '🕗 8 HOURS', 760, 1180, pop(t - WT(2, 'eight')) * popOut(tTen - 0.2 - t), { size: 42, stroke: C.yellow });
    if (t > tPac - 0.1) { const [ox, oy] = P(c, -72.6, -18.6); chip(ctx, 'THE PACIFIC', ox, oy, pop(t - tPac), { size: 40, stroke: '#7FE0FF' }); } return; }
  if (t < tSign - 0.12) { const c = ILOV; amap(ctx, c, { per: 0, chl: 0 }); const [ix, iy] = P(c, ...ILO), [mx, my] = P(c, ...BMAR); port(ctx, ix + 30, iy + 20, 1.3, pop(t - tTen)); chip(ctx, 'PORT OF ILO', ix - 170, iy - 40, pop(t - WT(2, 'ilo')), { size: 34 });
    const u = easeIO(clamp((t - tTen) / 1.3)); const [ex, ey] = lineTo2(ctx, [[ix + 20, iy + 40], [mx + 10, my - 30]], u, C.yellow, 8, [14, 12]); car(ctx, ex, ey - 16, 1.4, true);
    odometer(ctx, t, tTen, 1.0, 0, 10, (v) => Math.round(v) + ' MILES SOUTH', 540, 250, 76); styledText(ctx, '(16 KM)', 540, 335, 38, { k: pop(t - tTen - 0.9), shadow: 2 }); return; }
  beachScene(ctx, t, { sign: pop(t - tSign), mon: pop(t - WT(2, 'monument')) });
  const u = easeOut(clamp((t - tSign + 0.1) / 0.9)); person(ctx, 'bol_trav', lerp(-150, 760, u), 1500, 330, { k: 1, sq: 0.015 * Math.sin(t * 7) });
  goldLabel(ctx, 'BOLIVIA MAR', 540, 230, 104, pop(t - WT(2, 'bolivia')));
}
function s3(ctx, t) {   // Peru lent it in 1992: 3 miles, 99 years; a way to the sea that didn't run through Chile; Peru keeps the land, Bolivia uses it
  const tW = WT(3, 'way'), tK = WT(3, 'peru', 1);
  if (t < tW - 0.12) { parchment(ctx, t, 1); person(ctx, 'per', 300, 1420, 380, { k: pop(t - WT(3, 'peru')), sq: 0.015 * Math.sin(t * 5) }); person(ctx, 'bol_off', 780, 1420, 380, { k: pop(t - WT(3, 'bolivia')), sq: 0.015 * Math.sin(t * 5) });
    chip(ctx, 'PERU', 300, 900, pop(t - WT(3, 'peru') - 0.05), { size: 34, bg: PERC, stroke: '#FFF' }); chip(ctx, 'BOLIVIA', 780, 900, pop(t - WT(3, 'bolivia') - 0.05), { size: 34, bg: '#007934', stroke: '#FFF' });
    stamp(ctx, '1992', 540, 230, t, WT(3, 'nineteen'), { size: 110, rot: -6, bg: 'rgba(255,255,255,0.95)', color: '#5A3A1E' });
    if (t > WT(3, 'three') - 0.1) chip(ctx, '3 MILES OF COAST (5 KM)', 540, 420, pop(t - WT(3, 'three')), { size: 40, stroke: C.yellow });
    odometer(ctx, t, WT(3, 'ninety', 1), 0.7, 0, 99, (v) => Math.round(v) + ' YEARS', 540, 560, 96); return; }
  if (t < tK - 0.12) { const c = DEALV; amap(ctx, c, { chl: 0.38 }); const [bx, by] = P(c, -68.3, -17.1), [ax, ay] = P(c, ...ARICA), [ix, iy] = P(c, ...BMAR);
    pinAt(ctx, c, ARICA, 'chl', pop(t - tW)); chip(ctx, 'CHILE', ax + 160, ay + 140, pop(t - tW), { size: 34, bg: CHLC, stroke: '#FFF' }); chip(ctx, 'BOLIVIA', bx, by, 1, { size: 36, bg: '#007934', stroke: '#FFF' });
    ctx.save(); ctx.globalAlpha = 0.85; lineTo2(ctx, [[bx - 40, by + 20], [ax + 10, ay - 20]], 1, '#9AA3AD', 7, [12, 10]); ctx.restore(); redX(ctx, lerp(bx, ax, 0.55), lerp(by, ay, 0.55), 70, pop(t - WT(3, 'chile')));
    lineTo2(ctx, [[bx - 40, by - 20], [lerp(bx, ix, 0.5), Math.min(by, iy) - 120], [ix + 10, iy - 10]], easeIO(clamp((t - tW) / 0.9)), '#5BE37D', 10); emo(ctx, '🏖️', ix - 20, iy - 50, 90, pop(t - tW - 0.6));
    chip(ctx, 'A WAY TO THE SEA…', 540, 230, pop(t - tW), { size: 46, stroke: '#5BE37D' }); if (t > WT(3, 'chile') - 0.1) chip(ctx, '…NOT THROUGH CHILE', 540, 330, pop(t - WT(3, 'chile')), { size: 46, stroke: '#FF5A5A' }); return; }
  beachScene(ctx, t, { sign: 1, mon: 1 }); person(ctx, 'bol_trav', 760, 1500, 330, { sq: 0.015 * Math.sin(t * 5) });
  const row = (y, iso, txt, k) => { if (k <= 0) return; flagPin(ctx, iso, 230, y, 40, k); chip(ctx, txt, 600, y, k, { size: 44 }); };
  row(220, 'per', 'THE LAND: PERU', pop(t - WT(3, 'land') + 0.2)); row(340, 'bol', 'THE USE: BOLIVIA', pop(t - WT(3, 'use') + 0.2));
}
function s4(ctx, t) {   // the resort that was planned; no hotel, no pier; 34 years later, nothing; steep, hard to reach, hundreds of millions
  const tI = WT(4, 'isn\'t'), tS = WT(4, 'steep');
  beachScene(ctx, t, { sign: 1, mon: 1, cliff: clamp((t - tS + 0.2) / 0.4) * popOut(WT(4, 'hundreds') + 0.6 - t) });
  resortGhost(ctx, pop(t - WT(4, 'resort')) * popOut(tI + 0.25 - t), t); if (t > tI && t < tI + 0.7) puff(ctx, 380, 1000, 3.2, 1 - (t - tI) / 0.7, 4);
  if (t < tI + 0.1) chip(ctx, 'THE PLAN', 540, 230, pop(t - WT(4, 'planned')) * popOut(tI + 0.1 - t), { size: 48, stroke: '#BFF0FF' });
  person(ctx, 'bol_trav_flat', 760, 1500, 330, { sq: 0.015 * Math.sin(t * 5) });
  { const fo = popOut(WT(4, 'thirty') - t); iconX(ctx, '🏨', 330, 330, 140, pop(t - WT(4, 'hotel')) * fo, clamp((t - WT(4, 'hotel') - 0.2) / 0.25) * fo); iconX(ctx, '⚓', 690, 330, 130, pop(t - WT(4, 'pier')) * fo, clamp((t - WT(4, 'pier') - 0.2) / 0.25) * fo); }
  if (t > WT(4, 'thirty') - 0.1 && t < tS - 0.2) { odometer(ctx, t, WT(4, 'thirty'), 0.9, 1992, 2026, (v) => String(Math.round(v)), 540, 250, 110, { k: popOut(tS - 0.2 - t) }); chip(ctx, '34 YEARS LATER', 540, 370, pop(t - WT(4, 'later')) * popOut(tS - 0.2 - t), { size: 40 });
    kinetic(ctx, 'NOTHING.', 560, pop(t - WT(4, 'nothing')) * popOut(tS - 0.2 - t), 140, -4, '#FF5A5A'); }
  if (t > tS - 0.1) chip(ctx, 'STEEP · HARD TO REACH', 540, 230, pop(t - tS) * popOut(WT(4, 'hundreds') - 0.1 - t), { size: 44, stroke: C.yellow });
  if (t > WT(4, 'hundreds') - 0.1) { kinetic(ctx, 'HUNDREDS OF', 250, pop(t - WT(4, 'hundreds')), 96, -3); kinetic(ctx, 'MILLIONS 💸', 370, pop(t - WT(4, 'millions')), 110, -3, '#5BE37D'); }
}
function s5(ctx, t) {   // you stand on Bolivia's only ocean beach, in Peru, facing the ocean Bolivia lost in a war 140+ years ago; you're the only one here
  const tF = WT(5, 'facing'), tA = WT(5, 'and', 1);
  if (t < tF - 0.12) { beachScene(ctx, t, { sign: 1, mon: 1 }); person(ctx, 'bol_trav_flat', 440, 1160, 250, { sq: 0.01 * Math.sin(t * 3) });
    chip(ctx, "BOLIVIA'S ONLY OCEAN BEACH", 540, 230, pop(t - WT(5, 'only')), { size: 44, stroke: C.yellow }); if (t > WT(5, 'peru') - 0.1) chip(ctx, '…IN PERU', 540, 330, pop(t - WT(5, 'peru')), { size: 44, bg: PERC, stroke: '#FFF' }); return; }
  if (t < tA - 0.12) { const c = camMix(ILOV, LOSTV, (t - tF) / 1.4), tL = WT(5, 'lost'); amap(ctx, c, { lost: 1 }); pinAt(ctx, c, BMAR, 'bol', 1);
    const [ax, ay] = P(c, -69.6, -22.6); fillW(ctx, c, 'antof', '#FFF', 0.25 * (0.5 + 0.5 * Math.sin(t * 6)) * clamp((t - tL) / 0.3));
    chip(ctx, 'THE COAST BOLIVIA LOST', ax + 120, ay, pop(t - tL), { size: 34, bg: CHLC, stroke: '#FFF' }); stamp(ctx, '1879', 540, 250, t, WT(5, 'war'), { size: 110, rot: -6, bg: 'rgba(255,255,255,0.95)', color: '#5A3A1E' });
    if (t > WT(5, 'hundred') - 0.1) chip(ctx, '140+ YEARS AGO', 540, 400, pop(t - WT(5, 'hundred')), { size: 44 }); return; }
  const z = 1.1 - 0.1 * easeOut(clamp((t - tA) / 3)); ctx.save(); ctx.translate(W / 2, H * 0.55); ctx.scale(z, z); ctx.translate(-W / 2, -H * 0.55);
  beachScene(ctx, t, { sign: 1, mon: 1 }); person(ctx, 'bol_trav_flat', 440, 1140, 230, { sq: 0.008 * Math.sin(t * 2) }); ctx.restore();
}
const END = WT(5, 'here') + 0.6, QT = WT(5, 'and', 1);
const CUTS = [];
function scene(ctx, t) {
  const B = (TLD.beats || []).map(b => b[1]); const cut = (i) => B[i] ?? 1e9;
  if (t < cut(1)) s1(ctx, t); else if (t < cut(2)) s2(ctx, t); else if (t < cut(3)) s3(ctx, t); else if (t < cut(4)) s4(ctx, t); else s5(ctx, t);
  const cuts = [cut(1), cut(2), cut(3), cut(4), WT(2, 'ten') - 0.15, WT(2, 'sign') - 0.12, WT(3, 'way') - 0.12, WT(3, 'peru', 1) - 0.12, WT(5, 'facing') - 0.12, WT(5, 'and', 1) - 0.12];
  for (const tc of cuts) { const d = t - tc; if (d > -0.12 && d < 0.12) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(d) / 0.12; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  flash(ctx, clamp((t - WT(1, 'peru')) / 0.3));
  if (t > END) { const kc = clamp((t - END) / 0.3); dim(ctx, 0.85 * kc); styledText(ctx, 'BOLIVIA HAS A BEACH…', W / 2, 380, 84, { k: pop(t - END - 0.05), font: 'Playfair Display', grad: ['#F9E27D', '#F4D03F'], stroke: C.goldDark }); styledText(ctx, '…IN PERU', W / 2, 490, 92, { k: pop(t - END - 0.1), font: 'Playfair Display', grad: ['#F9E27D', '#F4D03F'], stroke: C.goldDark });
    if (window.TIKTOK) { const kc2 = pop(t - END - 0.2); chip(ctx, 'EVERY BORDER HAS A STORY', W / 2, 1180, kc2, { size: 44 }); styledText(ctx, 'SEARCH: ATLASLY', W / 2, 1290, 64, { k: kc2 * (1 + 0.04 * Math.sin(t * 8)), fill: C.yellow, stroke: C.goldDark, rot: -2 }); }
    else { chip(ctx, 'SUBSCRIBE · EVERY BORDER HAS A STORY', W / 2, 1120, pop(t - END - 0.25), { size: 34 }); person(ctx, 'bol_trav', 540, 1640, 260, { k: pop(t - END - 0.2) }); } }
}
const QUESTION = 'WOULD YOU MAKE\nTHE TRIP? 👇';
const CAP_Y = 1600;
function drawText(ctx, t) { for (const [t0, t1, s] of (window.CAPTIONS || [])) { const k = t0 < 0.2 ? (t < t1 ? 1 : 0) * popOut(t1 - t, 0.18) : win(t, t0, t1, .22, .16); if (k > 0) { setFont(ctx, CAPTION.font || 'Montserrat', CAPTION.size); const w = Math.min(980, ctx.measureText(s).width) + 50; ctx.save(); ctx.globalAlpha = 0.5 * clamp(k); ctx.fillStyle = '#05080A'; ctx.beginPath(); ctx.roundRect(W / 2 - w / 2, CAP_Y - CAPTION.size * 0.8, w, CAPTION.size * 1.6, 18); ctx.fill(); ctx.restore(); styledText(ctx, s, W / 2, CAP_Y, CAPTION.size, { k, shadow: CAPTION.shadow, maxW: 960 }); } } }
function vignette(ctx) { const g = ctx.createRadialGradient(W / 2, H * .45, H * .35, W / 2, H * .5, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.42)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function renderAt(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  scene(ctx, t); vignette(ctx); if (t < QT) drawText(ctx, t);
  if (t > QT) { const y = t < END ? CAP_Y : lerp(CAP_Y, 830, easeIO((t - END) / 0.45)); styledText(ctx, QUESTION, W / 2, y, 72, { k: pop(t - QT), fill: C.yellow, stroke: C.goldDark, rot: -2, maxW: 1000 }); }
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
