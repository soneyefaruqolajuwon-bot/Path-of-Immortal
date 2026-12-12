function darkBg(ctx, a = '#0B1A24', b = '#16303B') { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function lineTo2(ctx, pts, k, col, w, dash) {   // progressive polyline (screen coords); returns the pen position
  if (k <= 0) return pts[0]; let tot = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; } const L = tot * clamp(k);
  let end = pts[0]; const path = () => { ctx.beginPath(); ctx.moveTo(...pts[0]); let acc = 0; for (let i = 1; i < pts.length; i++) { const d = seg[i - 1]; if (acc + d >= L) { const u = (L - acc) / d; end = [lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)]; ctx.lineTo(...end); return; } ctx.lineTo(...pts[i]); acc += d; end = pts[i]; } };
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash); ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = w + 6; path(); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = w; path(); ctx.stroke(); ctx.restore(); return end; }
function iconX(ctx, e, x, y, s, k, kx) { emo(ctx, e, x, y, s, k); if (kx > 0) redX(ctx, x, y, s * 1.1, kx); }
const scr = (c, pts) => pts.map(([lo, la]) => P(c, lo, la));
const WS = 'rgba(255,255,255,0.95)';
function pointAt(pts, u) { let tot = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; } let L = tot * clamp(u), acc = 0; for (let i = 1; i < pts.length; i++) { if (acc + seg[i - 1] >= L) { const v = (L - acc) / seg[i - 1]; return [lerp(pts[i - 1][0], pts[i][0], v), lerp(pts[i - 1][1], pts[i][1], v)]; } acc += seg[i - 1]; } return pts[pts.length - 1]; }
const TLD = window.TLD || { w: {} };
function WT(b, w, n = 0) { let c = 0; for (const x of (TLD.w[b] || [])) if (x[0] === w) { if (c === n) return x[1]; c++; } return 1e9; }
const T = WT, BS = b => { const x = (TLD.beats || []).find(q => q[0] === b); return x ? x[1] : 1e9; };
function flames(ctx, cx, base, w, h, t, k, seed = 1) {
  if (k <= 0) return; const r = rnd(seed); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const glow = ctx.createRadialGradient(cx, base - h * 0.35 * k, 10, cx, base - h * 0.3 * k, Math.max(w, h) * 1.1 * k);
  glow.addColorStop(0, 'rgba(255,140,40,0.55)'); glow.addColorStop(1, 'rgba(255,80,20,0)'); ctx.fillStyle = glow; ctx.fillRect(cx - w * 2, base - h * 2, w * 4, h * 2.6);
  const n = Math.max(4, Math.round(w / 60));
  for (const [col, hs, ws] of [['rgba(200,40,10,0.85)', 1, 1], ['rgba(255,110,20,0.85)', 0.78, 0.75], ['rgba(255,190,60,0.9)', 0.55, 0.55], ['rgba(255,245,200,0.9)', 0.3, 0.32]]) {
    for (let i = 0; i < n; i++) {
      const mid = 1 - Math.abs((i + 0.5) / n - 0.5) * 1.1, x = cx - w / 2 + (i + 0.5) * w / n + (r() - 0.5) * 30, hh = h * k * hs * (0.35 + 0.65 * r()) * (0.55 + 0.6 * mid) * (0.82 + 0.18 * Math.sin(t * (6 + r() * 5) + i)), ww = (w / n) * 1.05 * ws;
      const sway = Math.sin(t * 5 + i * 1.3) * ww * 0.5;
      ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - ww, base); ctx.bezierCurveTo(x - ww * 1.25, base - hh * 0.45, x - ww * 0.2 + sway * 0.5, base - hh * 0.7, x + sway, base - hh); ctx.bezierCurveTo(x + ww * 0.2 + sway * 0.5, base - hh * 0.7, x + ww * 1.25, base - hh * 0.45, x + ww, base); ctx.closePath(); ctx.fill();
    }
  }
  ctx.restore();
}
function schooner(ctx, x, y, s, t, o = {}) {   // dark silhouette of a two-masted schooner, waterline at y
  const k = o.k === undefined ? 1 : o.k; if (k <= 0) return; ctx.save(); ctx.translate(x, y + Math.sin(t * 1.4) * 2 * s); ctx.scale(s, s); ctx.globalAlpha = k;
  const col = o.col || '#06070A', rim = o.rim || 0;
  ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-330, -40); ctx.lineTo(260, -44); ctx.lineTo(340, -86); ctx.lineTo(300, 0); ctx.lineTo(-300, 4); ctx.lineTo(-350, -30); ctx.closePath(); ctx.fill();
  ctx.lineWidth = 12; for (const [mx, top] of [[-110, -470], [110, -440]]) { ctx.beginPath(); ctx.moveTo(mx, -40); ctx.lineTo(mx, top); ctx.stroke(); }
  ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-110, -400); ctx.lineTo(-260, -360); ctx.moveTo(-110, -110); ctx.lineTo(-300, -110); ctx.moveTo(110, -380); ctx.lineTo(-30, -340); ctx.moveTo(110, -110); ctx.lineTo(-60, -110); ctx.moveTo(300, -60); ctx.lineTo(470, -150); ctx.stroke();
  ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-110, -470); ctx.lineTo(-330, -42); ctx.moveTo(-110, -470); ctx.lineTo(110, -440); ctx.lineTo(465, -148); ctx.moveTo(110, -440); ctx.lineTo(260, -46); ctx.stroke();
  const sails = clamp(1 - (o.burn || 0) * 1.3); if (sails > 0) { ctx.globalAlpha = k * sails; ctx.fillStyle = o.sail || '#0B0D12';
    for (const [mx, top] of [[-110, -400], [110, -380]]) { ctx.beginPath(); ctx.moveTo(mx - 6, top); ctx.lineTo(mx - 150, top + 40); ctx.lineTo(mx - 170, -118); ctx.lineTo(mx - 6, -118); ctx.closePath(); ctx.fill(); } ctx.globalAlpha = k; }
  if (rim > 0) { ctx.globalAlpha = k * rim; ctx.strokeStyle = '#FF9A4A'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-330, -40); ctx.lineTo(260, -44); ctx.lineTo(340, -86); ctx.stroke(); }
  ctx.restore();
  if (o.burn > 0) { flames(ctx, x - 20 * s, y - 40 * s, 560 * s, 420 * s, t, clamp(o.burn), 3); embers(ctx, x, y - 80 * s, 600 * s, t, clamp(o.burn), 70); }
}
function figureSil(ctx, x, y, h, o = {}) {   // a quiet human silhouette (feet at y), optional top hat / torch arm
  const k = o.k === undefined ? 1 : o.k; if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(h / 200 * k, h / 200 * k); if (o.flip) ctx.scale(-1, 1);
  ctx.fillStyle = o.col || '#05060A'; ctx.globalAlpha = o.alpha === undefined ? 1 : o.alpha;
  ctx.beginPath(); ctx.arc(0, -170, 22, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-30, -142); ctx.quadraticCurveTo(-40, -70, -26, 0); ctx.lineTo(26, 0); ctx.quadraticCurveTo(40, -70, 30, -142); ctx.closePath(); ctx.fill();
  if (o.hat) { ctx.fillRect(-28, -196, 56, 8); ctx.fillRect(-17, -236, 34, 42); }
  if (o.child) { }
  if (o.torch !== undefined) { ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(18, -130); ctx.lineTo(70, -170); ctx.stroke(); ctx.lineWidth = 7; ctx.strokeStyle = '#3A2414'; ctx.beginPath(); ctx.moveTo(66, -166); ctx.lineTo(92, -200); ctx.stroke(); }
  if (o.rim) { ctx.globalAlpha = o.rim; ctx.strokeStyle = o.rimCol || '#FF9A4A'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, -170, 22, -1.6, 0.6); ctx.stroke(); ctx.beginPath(); ctx.moveTo(30, -142); ctx.quadraticCurveTo(40, -70, 26, 0); ctx.stroke(); }
  ctx.restore();
  if (o.torch !== undefined && o.torch > 0) { const s = h / 200 * k, fx = x + (o.flip ? -92 : 92) * s, fy = y - 204 * s; flames(ctx, fx, fy, 34 * s, 70 * s, (o.t || 0), o.torch, 7); }
}
function crowd(ctx, x, y, cols, rows, gap, h, k, o = {}) {   // rows of small silhouettes standing for people (never cartoons)
  if (k <= 0) return; const n = cols * rows, shown = Math.round(n * clamp(k)); let i = 0;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { if (i++ >= shown) return; const a = o.fade ? clamp(1 - (o.fade - (n - i) / n) * 3) : 1; figureSil(ctx, x + c * gap + (r % 2) * gap * 0.5, y + r * gap * 0.9, h, { col: o.col || '#E9E2D2', alpha: (o.alpha || 0.9) * a }); }
}
function qpts(c, a, ctrl, b, n = 48) { const A = P(c, ...a), Cc = P(c, ...ctrl), B = P(c, ...b); const out = []; for (let i = 0; i <= n; i++) { const u = i / n; out.push([(1 - u) ** 2 * A[0] + 2 * (1 - u) * u * Cc[0] + u * u * B[0], (1 - u) ** 2 * A[1] + 2 * (1 - u) * u * Cc[1] + u * u * B[1]]); } return out; }
function flow(ctx, pts, k, w, col, t, o = {}) {   // a thick glowing route, drawn progressively, with a head and moving dashes
  if (k <= 0) return; ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = o.glow === undefined ? 26 : o.glow; const end = lineTo2(ctx, pts, k, col, w); ctx.restore();
  ctx.save(); ctx.lineDashOffset = -t * 50; lineTo2(ctx, pts, k, 'rgba(255,255,255,0.55)', Math.max(2, w * 0.18), [14, 34]); ctx.restore();
  const i = Math.max(1, Math.min(pts.length - 1, Math.round((pts.length - 1) * clamp(k)))); const a = Math.atan2(end[1] - pts[i - 1][1], end[0] - pts[i - 1][0]), hs = Math.max(16, w * 1.2);
  ctx.save(); ctx.translate(end[0], end[1]); ctx.rotate(a); ctx.fillStyle = col; ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(hs * 1.3, 0); ctx.lineTo(-hs * 0.6, -hs); ctx.lineTo(-hs * 0.6, hs); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
}
function pinDot(ctx, c, ll, k, col = C.gold, r = 12) { if (k <= 0) return; const [x, y] = P(c, ...ll); ctx.save(); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, r * pop(k, 1), 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); return [x, y]; }
function bigNum(ctx, s, x, y, size, k, fill = C.yellow, rot = -3) { styledText(ctx, s, x, y, size, { k, fill, stroke: C.goldDark, rot }); }
function sugarCane(ctx, x, y, h, t, k = 1, n = 9) { if (k <= 0) return; ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { const xx = x + i * 26, hh = h * k * (0.8 + 0.2 * Math.sin(i * 2.3)), sw = Math.sin(t * 1.5 + i) * 6; ctx.strokeStyle = '#6E8B3D'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(xx, y); ctx.quadraticCurveTo(xx + sw * 0.3, y - hh * 0.5, xx + sw, y - hh); ctx.stroke(); ctx.strokeStyle = '#4E6B2A'; ctx.lineWidth = 3; for (let j = 1; j < 5; j++) { const yy = y - hh * j / 5; ctx.beginPath(); ctx.moveTo(xx - 5, yy); ctx.lineTo(xx + 5, yy); ctx.stroke(); }
  ctx.strokeStyle = '#8FB34A'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(xx + sw, y - hh); ctx.quadraticCurveTo(xx + sw - 40, y - hh - 10, xx + sw - 60, y - hh + 26); ctx.moveTo(xx + sw, y - hh); ctx.quadraticCurveTo(xx + sw + 40, y - hh - 14, xx + sw + 64, y - hh + 20); ctx.stroke(); } ctx.restore(); }
// ================================================================== Only 4 in 100 (9:16 companion Short to "Where Did the Slave Ships Really Go?")
// Tone: serious. People are quiet silhouettes and numbers, never cartoons; caped characters stand only for countries.
const FIRE = '#FF7A1A', EMBER = '#FFB347', SUGAR = '#F4EBD0', BONE = '#EDE6D6';
const ATL = cam(-50, 12, 9.6, 830), SRC = [6, 4];
const DEST = { us: [-80, 33], sp: [-84, 2], car: [-70, 18.5], bra: [-46, -10], else: [-12, 40] };
function atl(ctx, c, d = 0.25) {
  ctx.fillStyle = C.ocean; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = 0.7; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  fillW(ctx, c, 'wide', C.land, 1); strokeW(ctx, c, 'wide', C.coast, 2, 0.6); if (d > 0) dim(ctx, d);
}
function cutFade(ctx, t, times) { for (const tc of times) { const d = t - tc; if (d > -0.12 && d < 0.12) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(d) / 0.12; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); } } }
// the 100 people: grid slot -> group -> cluster slot near its destination
const GROUPS = [['us', 4, 'four'], ['sp', 12, 'twelve'], ['car', 37, 'thirty'], ['bra', 45, 'forty'], ['else', 2, 'forty']];
const PEOPLE = (() => { const out = []; let i = 0; for (const [g, n] of GROUPS) for (let j = 0; j < n; j++) out.push({ i: i++, g, j, n }); return out; })();
function gridPos(i) { const c = i % 10, r = Math.floor(i / 10); return [180 + c * 80, 470 + r * 92]; }
function clusterPos(c, p) { const [x, y] = P(c, ...DEST[p.g]); const cols = p.g === 'bra' ? 9 : p.g === 'car' ? 8 : p.g === 'sp' ? 4 : 2; const gap = 30; const r = Math.floor(p.j / cols), q = p.j % cols, rows = Math.ceil(p.n / cols);
  return [x + (q - (cols - 1) / 2) * gap, y + (r - (rows - 1) / 2) * gap * 1.15]; }
function people(ctx, t, c, o = {}) {   // draws all 100; o.split: true once the groups start leaving the grid
  for (const p of PEOPLE) { const grp = GROUPS.find(g => g[0] === p.g); const tw = grp[2] === 'forty' && p.g === 'else' ? T(3, 'half') : T(3, grp[2], grp[2] === 'four' ? 0 : 0);
    const k0 = clamp((t - (o.appear || 0) - p.i * 0.012) / 0.3); if (k0 <= 0) continue;
    const u = o.split ? easeIO(clamp((t - tw + 0.15 - (p.j % 12) * 0.02) / 0.9)) : 0; const [gx, gy] = gridPos(p.i), [cx, cy] = clusterPos(c, p);
    const x = lerp(gx, cx, u), y = lerp(gy, cy, u) - Math.sin(u * Math.PI) * 120, h = lerp(70, 34, u);
    let col = BONE; if (p.g === 'us' && o.split && t > T(3, 'four') - 0.2) col = C.yellow;
    figureSil(ctx, x, y + h / 2, h, { col, alpha: (p.g === 'else' && u > 0.5 ? 0.55 : 0.95) * k0 }); }
}
function groupLabel(ctx, t, c, g, word, text, nth = 0, dy = -90, col = C.gold, dx = 0) { const k = pop(t - T(3, word, nth) - 0.5); if (k <= 0) return; const [x, y] = P(c, ...DEST[g]); chip(ctx, text, clamp(x + dx, 200, 880), y + dy, k, { size: 34, stroke: col }); }

function s1(ctx, t) {   // most people picture the ships sailing to the United States
  const t0 = BS(1); atl(ctx, ATL, 0.2);
  styledText(ctx, 'THE ATLANTIC SLAVE TRADE', W / 2, 230, 54, { k: pop(t - t0 - 0.05), fill: '#F2E6C8', stroke: '#2A1A10', font: 'Playfair Display', maxW: 1000 });
  const pts = qpts(ATL, SRC, [-30, 42], DEST.us); flow(ctx, pts, clamp((t - T(1, 'ships')) / 1.4), 10, '#F2E6C8', t, { glow: 12 });
  for (let i = 0; i < 3; i++) { const u = clamp((t - T(1, 'ships') - i * 0.35) / 1.6); if (u <= 0) continue; const [x, y] = pointAt(pts, u * 0.95); schooner(ctx, x, y + 8, 0.11, t, { col: '#F2E6C8' }); }
  const [ux, uy] = P(ATL, ...DEST.us); pinDot(ctx, ATL, DEST.us, clamp((t - T(1, 'united')) / 0.3), C.gold, 16);
  chip(ctx, 'THE UNITED STATES?', ux + 60, uy - 80, pop(t - T(1, 'united')), { size: 40 });
  styledText(ctx, 'WHAT MOST PEOPLE PICTURE', W / 2, 1380, 50, { k: pop(t - T(1, 'most')), fill: '#FFFFFF', stroke: '#111' });
}
function s2(ctx, t) {   // the records: 12.5M forced onto ships · nearly 2M died at sea · take 100 survivors and follow them
  const t0 = BS(2), t100 = T(2, 'take'); darkBg(ctx, '#0B121B', '#141F2A');
  if (t < t100 - 0.2) { parchment(ctx, t, 1); dim(ctx, 0.15);
    styledText(ctx, 'THE RECORDS', W / 2, 260, 80, { k: pop(t - T(2, 'records')), font: 'Playfair Display', fill: '#2A1A10', stroke: 'rgba(255,255,255,0.5)', shadow: 0 });
    chip(ctx, '36,000 VOYAGES · SLAVEVOYAGES DATABASE', W / 2, 370, pop(t - T(2, 'records') - 0.3), { size: 28 });
    odometer(ctx, t, T(2, 'twelve'), 1.6, 0, 12.5e6, v => (v / 1e6).toFixed(1) + ' MILLION', W / 2, 640, 110, { rot: -2 });
    chip(ctx, 'FORCED ONTO SHIPS IN AFRICA', W / 2, 760, pop(t - T(2, 'forced')), { size: 36, stroke: EMBER });
    if (t > T(2, 'nearly') - 0.2) { odometer(ctx, t, T(2, 'two'), 1.2, 0, 1.8e6, v => (v / 1e6).toFixed(1) + ' MILLION', W / 2, 1000, 96, { rot: -2, fill: '#F2E6C8' }); chip(ctx, 'DIED AT SEA', W / 2, 1110, pop(t - T(2, 'died')), { size: 36, stroke: '#F2E6C8' }); } }
  else { atl(ctx, ATL, 0.55); styledText(ctx, '100 PEOPLE WHO SURVIVED', W / 2, 300, 64, { k: pop(t - t100), fill: C.yellow, stroke: C.goldDark, rot: -2, maxW: 1000 });
    people(ctx, t, ATL, { appear: t100 + 0.1 }); chip(ctx, 'EACH FIGURE = ~107,000 PEOPLE', W / 2, 1450, pop(t - T(2, 'follow')), { size: 30 }); }
}
function s3(ctx, t) {   // just 4 → US · 12 Spain's colonies · 37 Caribbean · 45 Brazil
  const t0 = BS(3); atl(ctx, ATL, 0.4);
  if (t > T(3, 'forty') - 0.2) fillW(ctx, ATL, 'bra', '#009C3B', 0.5 * clamp((t - T(3, 'forty') + 0.2) / 0.6), '#7CFFB0');
  people(ctx, t, ATL, { split: true, appear: -10 });
  groupLabel(ctx, t, ATL, 'us', 'four', 'USA · 4', 0, -70, C.yellow, 40);
  groupLabel(ctx, t, ATL, 'sp', 'twelve', "SPAIN'S COLONIES · 12", 0, 90, C.gold, 20);
  groupLabel(ctx, t, ATL, 'car', 'thirty', 'CARIBBEAN · 37', 0, 0, '#FF9A3A', 300);
  groupLabel(ctx, t, ATL, 'bra', 'forty', 'BRAZIL · 45', 0, 220, '#7CFFB0');
  groupLabel(ctx, t, ATL, 'else', 'half', 'ELSEWHERE · 2', 0, -70, '#AAB4BC');
  if (t > T(3, 'four', 1) - 0.1 && t < T(3, 'about')) styledText(ctx, 'FOUR.', W / 2, 260, 150, { k: pop(t - T(3, 'four', 1)), fill: C.yellow, stroke: C.goldDark, rot: -3 });
  if (t > T(3, 'almost') - 0.1) styledText(ctx, 'ALMOST HALF', W / 2, 260, 96, { k: pop(t - T(3, 'almost')), fill: '#7CFFB0', stroke: '#0A3A1A', rot: -2 });
}
function s4(ctx, t) {   // sugar: Portugal → Brazil; Britain, France, Dutch → Caribbean · died faster than born · ships for 300 years
  const t0 = BS(4), tw = T(4, 'work') - 0.2, tk = T(4, 'so', 1);
  if (t < tw - 0.15) { atl(ctx, ATL, 0.3); sugarCane(ctx, 60, 1560, 220, t, clamp((t - t0) / 0.8), 38);
    styledText(ctx, 'SUGAR', W / 2, 250, 130, { k: pop(t - T(4, 'sugar')), fill: SUGAR, stroke: '#4A3A1A', rot: -3 });
    fillW(ctx, ATL, 'bra', '#009C3B', 0.45 * clamp((t - T(4, 'portugal')) / 0.5));
    const [bx, by] = P(ATL, -46, -14); person(ctx, 'prt', bx, by + 170, 230, { k: pop(t - T(4, 'portugal')) });
    const [cx, cy] = P(ATL, -70, 22); ['gbr', 'fra', 'nld'].forEach((nm, i) => person(ctx, nm, cx - 150 + i * 150, cy + 60, 170, { k: pop(t - T(4, ['britain', 'france', 'dutch'][i])) })); }
  else if (t < tk - 0.15) { darkBg(ctx, '#0A1018', '#141E28'); { const g = ctx.createLinearGradient(0, 1250, 0, H); g.addColorStop(0, 'rgba(242,178,74,0.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 1250, W, H - 1250); }
    sugarCane(ctx, 20, 1560, 260, t, 1, 42); for (let i = 0; i < 5; i++) figureSil(ctx, 120 + i * 210, 1560, 190, { col: '#05060A', k: clamp((t - tw - i * 0.1) / 0.4) });
    const base = 1080; [['BIRTHS', 300, '#8FD18F', 'born'], ['DEATHS', 520, '#FF6A5A', 'died']].forEach(([lab, h, col, w], i) => { const k = clamp((t - T(4, w) + 0.25) / 0.6); const x = 340 + i * 400; ctx.save(); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; const hh = h * easeOut(k); ctx.fillRect(x - 120, base - hh, 240, hh); ctx.strokeRect(x - 120, base - hh, 240, hh); ctx.restore(); chip(ctx, lab, x, base + 70, pop(k), { size: 40 }); });
    styledText(ctx, 'ON THE PLANTATIONS', W / 2, 320, 70, { k: pop(t - tw), fill: '#FFFFFF', stroke: '#111', maxW: 1000 }); chip(ctx, 'SO BRUTAL', W / 2, 430, pop(t - T(4, 'brutal')), { size: 40, stroke: '#FF6A5A' }); }
  else { atl(ctx, ATL, 0.35);
    const pB = qpts(ATL, SRC, [-12, -8], DEST.bra), pC = qpts(ATL, SRC, [-30, 22], DEST.car); flow(ctx, pB, 1, 26, FIRE, t); flow(ctx, pC, 1, 22, '#FF9A3A', t);
    const n = Math.min(14, Math.floor((t - tk) * 5)); for (let i = 0; i < n; i++) { const u = ((t - tk) * 0.4 + i / 14) % 1; const [x, y] = pointAt(i % 2 ? pC : pB, u); schooner(ctx, x, y + 6, 0.07, t, { col: '#F2E6C8' }); }
    yearOdo(ctx, t); styledText(ctx, 'SHIP AFTER SHIP', W / 2, 250, 90, { k: pop(t - T(4, 'ship')), fill: '#FFFFFF', stroke: '#111', rot: -2 }); }
}
function yearOdo(ctx, t) { const k = clamp((t - T(4, 'for') + 0.1) / 1.4); if (t < T(4, 'for') - 0.2) return; odometer(ctx, t, T(4, 'for'), 1.4, 1550, 1850, v => Math.round(v) + '', W / 2, 1300, 110, { rot: -2 }); chip(ctx, '300 YEARS', W / 2, 1420, pop(t - T(4, 'hundred')), { size: 40, stroke: C.yellow }); }
function s5(ctx, t) {   // Brazil ~5 million · more than 12× the US · the biggest destination
  const t0 = BS(5); darkBg(ctx, '#0A1018', '#141E28');
  odometer(ctx, t, T(5, 'nearly'), 1.4, 0, 4.86e6, v => '~' + (v / 1e6).toFixed(1) + ' MILLION', W / 2, 330, 104, { rot: -2, fill: '#7CFFB0' });
  chip(ctx, 'BRAZIL', W / 2, 200, pop(t - T(5, 'brazil')), { size: 44, stroke: '#7CFFB0' });
  const base = 1230, kb = clamp((t - T(5, 'more') + 0.2) / 0.8);
  if (kb > 0) { [['BRAZIL', 4.86, '#009C3B', 330], ['USA', 0.389, C.yellow, 750]].forEach(([lab, v, col, x], i) => { const h = Math.max(8, 620 * v / 4.86 * easeOut(kb)); ctx.save(); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.fillRect(x - 120, base - h, 240, h); ctx.strokeRect(x - 120, base - h, 240, h); ctx.restore(); chip(ctx, lab, x, base + 70, pop(kb), { size: 40 }); });
    styledText(ctx, '12×', 750, 760, 200, { k: pop(t - T(5, 'twelve')), fill: C.yellow, stroke: C.goldDark, rot: -4 }); }
  if (t > T(5, 'biggest') - 0.1) stamp(ctx, 'BIGGEST DESTINATION', W / 2, 1440, t, T(5, 'biggest'), { size: 58, color: '#FF5A4A', rot: -6 });
}
function s6(ctx, t) {   // 1888: Brazil, the last country in the Americas to end slavery
  const t0 = BS(6); parchment(ctx, t, 1); dim(ctx, 0.1);
  person(ctx, 'bra_law', W / 2, 1180, 380, { k: pop(t - T(6, 'brazil') + 0.2) });
  styledText(ctx, '1888', W / 2, 360, 190, { k: pop(t - T(6, 'eighteen')), font: 'Playfair Display', fill: '#2A1A10', stroke: 'rgba(255,255,255,0.5)', shadow: 0 });
  chip(ctx, 'LAST IN THE AMERICAS TO END SLAVERY', W / 2, 1300, pop(t - T(6, 'last')), { size: 34, stroke: '#009C3B' });
}

// ------------------------------------------------------------------ assembly
const END = T(6, 'it') + 0.6, QT = T(6, 'last') - 0.1;
function scene(ctx, t) {
  const S = [s1, s2, s3, s4, s5, s6]; let i = 5; for (let j = 1; j < 6; j++) if (t < BS(j + 1)) { i = j - 1; break; } S[i](ctx, t);
  cutFade(ctx, t, [BS(2), BS(4), BS(5), BS(6), T(2, 'take') - 0.2, T(4, 'work') - 0.35, T(4, 'so', 1) - 0.15]);
  if (t > END) { const kc = clamp((t - END) / 0.3); dim(ctx, 0.85 * kc); if (t > END + 0.3) darkBg(ctx);
    styledText(ctx, 'ONLY 4 IN 100', W / 2, 400, 110, { k: pop(t - END - 0.05), font: 'Playfair Display', grad: ['#F9E27D', '#F4D03F'], stroke: C.goldDark });
    if (window.TIKTOK) { const kc2 = pop(t - END - 0.2); chip(ctx, 'EVERY BORDER HAS A STORY', W / 2, 1180, kc2, { size: 44 }); styledText(ctx, 'SEARCH: ATLASLY', W / 2, 1290, 64, { k: kc2 * (1 + 0.04 * Math.sin(t * 8)), fill: C.yellow, stroke: C.goldDark, rot: -2 }); }
    else chip(ctx, 'SUBSCRIBE · EVERY BORDER HAS A STORY', W / 2, 1180, pop(t - END - 0.25), { size: 34 }); }
}
const QUESTION = 'DID YOU KNOW\nONLY 4 IN 100? 👇';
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
