function darkBg(ctx, a = '#0B1A24', b = '#16303B') { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function lineTo2(ctx, pts, k, col, w, dash) {   // progressive polyline (screen coords); returns the pen position
  if (k <= 0) return pts[0]; let tot = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; } const L = tot * clamp(k);
  let end = pts[0]; const path = () => { ctx.beginPath(); ctx.moveTo(...pts[0]); let acc = 0; for (let i = 1; i < pts.length; i++) { const d = seg[i - 1]; if (acc + d >= L) { const u = (L - acc) / d; end = [lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)]; ctx.lineTo(...end); return; } ctx.lineTo(...pts[i]); acc += d; end = pts[i]; } };
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash); ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = w + 6; path(); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = w; path(); ctx.stroke(); ctx.restore(); return end; }
function iconX(ctx, e, x, y, s, k, kx) { emo(ctx, e, x, y, s, k); if (kx > 0) redX(ctx, x, y, s * 1.1, kx); }
const scr = (c, pts) => pts.map(([lo, la]) => P(c, lo, la));
const WS = 'rgba(255,255,255,0.95)';
function pointAt(pts, u) { let tot = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; } let L = tot * clamp(u), acc = 0; for (let i = 1; i < pts.length; i++) { if (acc + seg[i - 1] >= L) { const v = (L - acc) / seg[i - 1]; return [lerp(pts[i - 1][0], pts[i][0], v), lerp(pts[i - 1][1], pts[i][1], v)]; } acc += seg[i - 1]; } return pts[pts.length - 1]; }
// ================================================================== Why isn't France part of England? Joan of Arc, 1429 — rewind / fast-forward (9:16)
const TLD = window.TLD || { w: {} };
function WT(b, w, n = 0) { let c = 0; for (const x of (TLD.w[b] || [])) if (x[0] === w) { if (c === n) return x[1]; c++; } return 1e9; }
const T = WT, BS = b => { const x = (TLD.beats || []).find(q => q[0] === b); return x ? x[1] : 1e9; };
const FRC = '#2E5BBA', ENC = '#C8323A', GOLD = '#F4C430';
const lisG = (g, x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = GOLD; g.beginPath(); g.moveTo(0, -14); g.bezierCurveTo(6, -8, 6, 0, 0, 6); g.bezierCurveTo(-6, 0, -6, -8, 0, -14); g.fill(); g.beginPath(); g.moveTo(-2, 4); g.bezierCurveTo(-10, -6, -16, 0, -12, 6); g.bezierCurveTo(-9, 9, -5, 7, -2, 6); g.fill(); g.beginPath(); g.moveTo(2, 4); g.bezierCurveTo(10, -6, 16, 0, 12, 6); g.bezierCurveTo(9, 9, 5, 7, 2, 6); g.fill(); g.fillRect(-8, 6, 16, 3); g.restore(); };
Object.assign(ISO_FLAG, {
  eng: (g, x, y, w, h) => { g.fillStyle = '#FFF'; g.fillRect(x, y, w, h); g.fillStyle = '#CF142B'; const t = Math.min(w, h) * 0.2; g.fillRect(x + w / 2 - t / 2, y, t, h); g.fillRect(x, y + h / 2 - t / 2, w, t); },
  frr: (g, x, y, w, h) => { g.fillStyle = '#1F3F99'; g.fillRect(x, y, w, h); const s = Math.min(w, h) / 34; [[0.3, 0.3], [0.7, 0.3], [0.5, 0.7]].forEach(([u, v]) => lisG(g, x + u * w, y + v * h, s)); } });
const PARIS = [2.35, 48.86], REIMS = [4.03, 49.26], ORL = [1.91, 47.90], CHINON = [0.24, 47.17], DOMREMY = [5.68, 48.44], CALAIS = [1.85, 50.95], ROUEN = [1.10, 49.44], BORD = [-0.58, 44.84], LONDON = [-0.13, 51.5];
const ZN = [[-1.6, 48.8], [-1.8, 48.62], [-1.1, 48.3], [-0.6, 47.8], [0.6, 47.72], [1.4, 47.98], [1.85, 47.96], [2.6, 48.02], [3.3, 47.85], [4.0, 47.3], [4.6, 46.4], [5.2, 46.2], [5.9, 46.9], [5.6, 47.6], [5.2, 48.05], [4.8, 48.35], [4.9, 49.0], [4.9, 49.8], [5.5, 50.2], [4.4, 51.4], [3.4, 51.4], [2.5, 51.1], [1.85, 50.97], [1.6, 50.4], [1.55, 50.1], [1.15, 49.95], [0.15, 49.6], [-0.2, 49.3], [-1.2, 49.4], [-1.3, 49.7], [-1.95, 49.72], [-1.55, 49.2]];
const ZG = [[-1.25, 45.9], [-0.6, 45.4], [0.1, 45.0], [0.4, 44.5], [-0.1, 43.9], [-0.9, 43.6], [-1.6, 43.45], [-1.3, 44.3], [-1.15, 45.0]];
const ZNORM = [[-1.6, 48.8], [-1.8, 48.62], [-1.1, 48.3], [-0.2, 48.25], [0.9, 48.5], [1.6, 48.9], [1.75, 49.3], [1.7, 49.9], [1.4, 50.1], [1.15, 49.95], [0.15, 49.6], [-0.2, 49.3], [-1.2, 49.4], [-1.3, 49.7], [-1.95, 49.72], [-1.55, 49.2]];
const ZCAL = [[1.55, 50.72], [2.1, 50.72], [2.2, 50.98], [1.75, 51.02]];
const STAGES = [[1429, [ZN, ZG, ZCAL]], [1436, [ZNORM, ZG, ZCAL]], [1450, [ZG, ZCAL]], [1453, [ZCAL]], [1558, []]];
const MAP = cam(2.0, 47.6, 74, 760), MAPN = cam(2.6, 48.6, 120, 720), MAPTODAY = cam(0.6, 49.5, 52, 760), MAPCAL = cam(1.9, 50.9, 520, 700);
const zp = pts => { const p = new Path2D(); pts.forEach(([x, y], i) => i ? p.lineTo(x, -mercY(y)) : p.moveTo(x, -mercY(y))); p.closePath(); return p; };
function frMap(ctx, c, t, o = {}) {   // ocean, land, France tinted royal blue, England's zones in red (clipped to France), England itself
  ctx.fillStyle = C.ocean; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = 0.7; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  fillW(ctx, c, 'det', C.land, 1); strokeW(ctx, c, 'det', C.coast, 2, 0.6);
  fillW(ctx, c, 'fra', FRC, 0.5); fillW(ctx, c, 'gbr', ENC, o.today ? 0.45 : 0.3);
  const zs = o.zones || []; if (zs.length) { const M = camMatrix(c), fp = new Path2D(); fp.addPath(wpath('fra'), M); ctx.save(); ctx.clip(fp, 'evenodd');
    for (const [pts, a] of zs) if (a > 0) { fillW(ctx, c, zp(pts), ENC, 0.78 * a); strokeW(ctx, c, zp(pts), '#FFE0E0', 3, 0.7 * a); } ctx.restore(); }
  strokeW(ctx, c, 'fra', 'rgba(15,15,20,0.6)', 3); strokeW(ctx, c, 'gbr', 'rgba(15,15,20,0.5)', 2);
  if (o.vhs > 0) { ctx.save(); ctx.globalAlpha = 0.35 * o.vhs; ctx.fillStyle = '#000'; for (let y = (t * 900) % 12; y < H; y += 12) ctx.fillRect(0, y, W, 4); ctx.globalAlpha = 0.2 * o.vhs; ctx.fillStyle = '#FFF'; const yb = (t * 1400) % H; ctx.fillRect(0, yb, W, 60); ctx.restore(); } }
function castle(ctx, x, y, s, k, iso, t, lift = 1, iso2, u = 0) {   // a stone keep flying its ruler's flag; u 0→1 swaps iso → iso2 (lowered, then raised)
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#C9C1AE'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4;
  ctx.fillRect(-40, -60, 80, 60); ctx.strokeRect(-40, -60, 80, 60); for (let i = 0; i < 4; i++) { ctx.fillRect(-40 + i * 22, -72, 14, 14); ctx.strokeRect(-40 + i * 22, -72, 14, 14); }
  ctx.fillRect(-14, -100, 28, 40); ctx.strokeRect(-14, -100, 28, 40); ctx.fillStyle = '#4A3A2A'; ctx.beginPath(); ctx.arc(0, -10, 12, Math.PI, 0); ctx.lineTo(12, 0); ctx.lineTo(-12, 0); ctx.closePath(); ctx.fill(); ctx.restore();
  const fx = x, fy = y - 100 * s * k; if (!iso2 || u <= 0) poleFlag2(ctx, iso, fx, fy, 0.45 * s * k, t, lift); else if (u < 0.5) poleFlag2(ctx, iso, fx, fy, 0.45 * s * k, t, 1 - u * 2); else poleFlag2(ctx, iso2, fx, fy, 0.45 * s * k, t, u * 2 - 1); }
function poleFlag2(ctx, iso, x, y, s, t, lift) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#3A2A1A'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -150); ctx.stroke();
  const fy = -150 + (1 - clamp(lift)) * 110; ctx.save(); ctx.beginPath(); ctx.rect(3, fy - 2, 104, 68); ctx.clip(); ISO_FLAG[iso](ctx, 3, fy, 100, 64); ctx.restore(); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.strokeRect(3, fy, 100, 64); ctx.restore(); }
function placeAt(c, ll) { return P(c, ...ll); }
function yearBadge(ctx, t, t0, d, a, b, x, y, size, o = {}) { odometer(ctx, t, t0, d, a, b, v => (o.pre || '') + Math.round(v), x, y, size, o); }

// ------------------------------------------------------------------ beats
function s1(ctx, t) {   // France and England: two separate countries. Always have been… right?
  const c = camMix(cam(0.6, 49.5, 40, 760), MAPTODAY, clamp(t / 3)); frMap(ctx, c, t, { today: 1 });
  const [fx, fy] = P(c, 2.4, 46.8), [ex, ey] = P(c, -1.6, 52.6); flagPin(ctx, 'fra', fx, fy, 48, pop(t - T(1, 'france'))); flagPin(ctx, 'eng', ex, ey, 48, pop(t - T(1, 'england')));
  chip(ctx, 'TODAY', W / 2, 150, pop(t - 0.1), { size: 44 }); chip(ctx, 'TWO SEPARATE COUNTRIES', W / 2, 1300, pop(t - T(1, 'two')), { size: 44, stroke: C.yellow });
  if (t > T(1, 'always')) chip(ctx, 'ALWAYS?', W / 2, 1400, pop(t - T(1, 'always')) * (1 + 0.06 * Math.sin(t * 14)), { size: 52, stroke: '#FF5A5A' }); }
function s2(ctx, t) {   // REWIND to 1429: Paris belongs to England, most of northern France; the English king claiming the crown is 7
  const tP = T(2, 'paris') - 0.1, vhs = 1 - clamp((t - tP) / 0.5), c = camMix(MAPTODAY, MAP, clamp((t - BS(2)) / 1.4));
  const zn = clamp((t - T(2, 'paris')) / 0.4) * 0.45 + clamp((t - T(2, 'northern')) / 0.7) * 0.55; frMap(ctx, c, t, { vhs, zones: [[ZN, zn], [ZG, clamp((t - T(2, 'northern')) / 0.7)], [ZCAL, zn]] });
  if (t < tP + 0.3) { styledText(ctx, '◀◀ REWIND', W / 2, 260, 80, { k: pop(t - T(2, 'rewind')), fill: '#FFF', stroke: '#111' }); yearBadge(ctx, t, T(2, 'rewind') + 0.2, 1.4, 2026, 1429, W / 2, 400, 110, { fill: C.yellow }); }
  else chip(ctx, '1429', W / 2, 150, 1, { size: 56, stroke: C.yellow });
  const [px, py] = P(c, ...PARIS); castle(ctx, px, py, 1.0, pop(t - T(2, 'paris')), 'eng', t); chip(ctx, 'PARIS', px, py + 50, pop(t - T(2, 'paris') - 0.1), { size: 34 });
  chip(ctx, 'ENGLAND + ALLIES', W / 2 + 180, 470, pop(t - T(2, 'northern')), { size: 36, stroke: ENC });
  if (t > T(2, 'english') - 0.2) { person(ctx, 'henry', 770, 1400, 250, { k: pop(t - T(2, 'english')), sq: 0.02 * Math.sin(t * 6) }); chip(ctx, 'KING OF ENGLAND… AND FRANCE?', W / 2, 1060, pop(t - T(2, 'claiming')), { size: 34, stroke: ENC }); }
  stamp(ctx, 'AGE: 7', 360, 1240, t, T(2, 'seven'), { size: 96, rot: -8, bg: WS, color: ENC }); }
function s3(ctx, t) {   // France's own prince, never crowned: Reims, the coronation city, is behind enemy lines
  const c = camMix(MAP, MAPN, clamp((t - T(3, 'reims')) / 1.2)); frMap(ctx, c, t, { zones: [[ZN, 1], [ZG, 1], [ZCAL, 1]] }); chip(ctx, '1429', W / 2, 150, 1, { size: 56, stroke: C.yellow });
  const [rx, ry] = P(c, ...REIMS), [px, py] = P(c, ...PARIS); castle(ctx, px, py, 0.8, 1, 'eng', t);
  if (t < T(3, 'reims') - 0.1) { person(ctx, 'charles', 540, 1420, 300, { k: pop(t - T(3, 'prince')), sq: 0.015 * Math.sin(t * 5) }); chip(ctx, "FRANCE'S PRINCE", 540, 900, pop(t - T(3, 'prince') - 0.1), { size: 38, stroke: FRC });
    if (t > T(3, 'never')) { emo(ctx, '👑', 540, 820 + 0 * 1, 110, pop(t - T(3, 'never'))); redX(ctx, 540, 820, 130, clamp((t - T(3, 'crowned')) / 0.4)); } return; }
  castle(ctx, rx, ry, 1.2, pop(t - T(3, 'reims')), 'eng', t); chip(ctx, 'REIMS', rx, ry + 60, pop(t - T(3, 'reims')), { size: 36 }); chip(ctx, 'WHERE FRENCH KINGS ARE CROWNED', W / 2, 1060, pop(t - T(3, 'city')), { size: 32, stroke: GOLD });
  if (t > T(3, 'enemy') - 0.1) { ring(ctx, rx, ry - 40, 110, t, '#FF5A5A'); stamp(ctx, 'BEHIND ENEMY LINES', W / 2, 1250, t, T(3, 'enemy'), { size: 60, rot: -6, bg: WS, color: ENC }); } }
function chinon(ctx, t) {   // the Loire, a castle on a hill, a dawn sky
  let g = ctx.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, '#7FB2DC'); g.addColorStop(1, '#F4E6C8'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 1100);
  ctx.fillStyle = '#7C9A5C'; ctx.beginPath(); ctx.moveTo(0, 1100); [[0, 900], [300, 820], [620, 760], [900, 830], [1080, 800], [1080, 1100]].forEach(p => ctx.lineTo(...p)); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.translate(560, 780); ctx.fillStyle = '#D8CDB4'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(-260, -150, 520, 150); ctx.strokeRect(-260, -150, 520, 150); for (const x of [-260, -40, 180]) { ctx.fillRect(x, -260, 80, 260); ctx.strokeRect(x, -260, 80, 260); ctx.fillStyle = '#3A5A8C'; ctx.beginPath(); ctx.moveTo(x - 10, -260); ctx.lineTo(x + 40, -330); ctx.lineTo(x + 90, -260); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#D8CDB4'; } ctx.restore();
  poleFlag2(ctx, 'frr', 600, 450, 0.7, t, 1);
  g = ctx.createLinearGradient(0, 1100, 0, H); g.addColorStop(0, '#9C8A62'); g.addColorStop(1, '#6E5E40'); ctx.fillStyle = g; ctx.fillRect(0, 1100, W, H - 1100); ctx.fillStyle = '#5FA8C8'; ctx.fillRect(0, 1060, W, 50); }
function s4(ctx, t) {   // a 17-year-old farm girl turns up at his castle; Joan; voices; weeks of questions; an army
  chinon(ctx, t); chip(ctx, 'CHINON CASTLE', W / 2, 150, pop(t - T(4, 'castle')), { size: 40 });
  person(ctx, 'joan', 380, 1500, 320, { k: pop(t - T(4, 'seventeen')), sq: 0.015 * Math.sin(t * 5) }); chip(ctx, 'AGE 17 · FARM GIRL', 380, 660, win(t, T(4, 'seventeen'), T(4, 'her')), { size: 34 });
  if (t > T(4, 'joan') - 0.1) styledText(ctx, 'JOAN', 380, 640, 96, { k: pop(t - T(4, 'joan')), fill: '#FFF', stroke: '#1F3F99', rot: -3 });
  if (t > T(4, 'voices') - 0.1) { const k = pop(t - T(4, 'voices')); ctx.save(); ctx.globalAlpha = 0.45 * k * (t < T(4, 'after') ? 1 : popOut(T(4, 'after') + 0.4 - t)); const g = ctx.createRadialGradient(380, 0, 10, 380, 600, 700); g.addColorStop(0, 'rgba(255,245,200,1)'); g.addColorStop(1, 'rgba(255,245,200,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(250, 0); ctx.lineTo(520, 0); ctx.lineTo(620, 1200); ctx.lineTo(140, 1200); ctx.closePath(); ctx.fill(); ctx.restore(); emo(ctx, '✨', 300, 440, 90, k); chip(ctx, '"SAVE FRANCE"', 380, 320, win(t, T(4, 'told'), T(4, 'after') + 0.3), { size: 40, stroke: GOLD }); }
  if (t > T(4, 'questions') - 0.2) { person(ctx, 'charles', 800, 1480, 280, { k: pop(t - T(4, 'after')) }); for (let i = 0; i < 4; i++) emo(ctx, '❓', 680 + i * 90, 1000 + Math.sin(t * 4 + i) * 12, 60, pop(t - T(4, 'questions') - i * 0.08) * popOut(T(4, 'the', 1) + 0.3 - t)); }
  if (t > T(4, 'army') - 0.2) for (let i = 0; i < 4; i++) person(ctx, 'fra_soldier', 120 + i * 270, 1820, 210, { k: pop(t - T(4, 'army') - i * 0.06), sq: 0.03 * Math.sin(t * 8 + i) }); }
function s5(ctx, t) {   // the siege of Orléans (7 months) breaks 9 days after Joan arrives; she takes the prince through enemy land to Reims; crowned July 17
  const tM = T(5, 'then') - 0.1, tC = T(5, 'july') - 0.1;
  if (t < tC) { const c = camMix(cam(2.0, 48.3, 150, 760), MAPN, clamp((t - tM) / 1.0)); const u = clamp((t - T(5, 'breaks')) / 0.6);
    frMap(ctx, c, t, { zones: [[ZN, 1], [ZG, 1], [ZCAL, 1]] }); chip(ctx, '1429', W / 2, 150, 1, { size: 56, stroke: C.yellow });
    const [ox, oy] = P(c, ...ORL); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, r = 120 * (t < tM ? 1 : 0.55); castle(ctx, ox + Math.cos(a) * r, oy + Math.sin(a) * r * 0.7, 0.42, pop(t - BS(5) - i * 0.05) * (1 - u), 'eng', t); }
    castle(ctx, ox, oy, 0.9, 1, 'frr', t); chip(ctx, 'ORLÉANS', ox, oy + 60, 1, { size: 34 });
    if (t < tM) { yearBadge(ctx, t, T(5, 'nearly'), 0.8, 0, 7, 400, 1100, 64, { pre: 'SIEGE: MONTH ' }); if (t > T(5, 'nine') - 0.1) yearBadge(ctx, t, T(5, 'nine'), 1.6, 1, 9, 400, 1230, 80, { pre: 'JOAN: DAY ', fill: C.yellow });
      if (t > T(5, 'arrives') - 0.2) person(ctx, 'joan', W - 170, 1490, 230, { k: pop(t - T(5, 'arrives')) }); stamp(ctx, 'SIEGE BROKEN', 420, 1380, t, T(5, 'breaks'), { size: 70, rot: -5, bg: WS, color: FRC }); return; }
    const R = [ORL, [2.3, 47.6], [3.57, 47.8], [4.08, 48.3], [4.36, 48.96], REIMS].map(p => P(c, ...p)), kR = clamp((t - T(5, 'marches')) / 2.2); lineTo2(ctx, R, kR, GOLD, 10, [18, 12]);
    const [rx, ry] = P(c, ...REIMS); castle(ctx, rx, ry, 1.2, 1, 'eng', t, 1, 'frr', clamp((t - T(5, 'reims')) / 0.8)); chip(ctx, 'REIMS', rx, ry + 60, 1, { size: 36 });
    if (kR > 0) { const [x, y] = pointAt(R, kR); person(ctx, 'joan', x, y + 40, 150, { k: 1 }); } chip(ctx, 'THROUGH ENEMY LAND', W / 2, 1150, pop(t - T(5, 'enemy')), { size: 40, stroke: ENC }); return; }
  let g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2A2448'); g.addColorStop(1, '#5A3A6A'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 10; i++) { ctx.save(); ctx.globalAlpha = 0.25 + 0.15 * Math.sin(t * 2 + i); ctx.fillStyle = ['#D7263D', '#2E5BBA', '#F4C430'][i % 3]; ctx.fillRect(60 + i * 100, 200, 70, 520); ctx.restore(); }
  person(ctx, 'charles_king', 600, 1450, 380, { k: pop(t - T(5, 'crowned')), sq: 0.015 * Math.sin(t * 5) }); person(ctx, 'joan', 260, 1480, 300, { k: 1 });
  chip(ctx, 'REIMS · JULY 17, 1429', W / 2, 160, pop(t - tC), { size: 44, stroke: GOLD }); kinetic(ctx, 'KING OF FRANCE', 940, pop(t - T(5, 'king')), 90, -3, GOLD); }
function notreDame(ctx, t) { let g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5F6F8C'); g.addColorStop(1, '#C7CBD6'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(540, 1150); ctx.fillStyle = '#B8AE98'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; for (const x of [-360, 120]) { ctx.fillRect(x, -760, 240, 760); ctx.strokeRect(x, -760, 240, 760); } ctx.fillRect(-120, -520, 240, 520); ctx.strokeRect(-120, -520, 240, 520);
  ctx.fillStyle = '#7A6E5A'; ctx.beginPath(); ctx.arc(0, -380, 90, 0, 7); ctx.fill(); ctx.stroke(); for (const x of [-360, 120, -120]) { ctx.fillStyle = '#4A3A2A'; ctx.beginPath(); ctx.moveTo(x + 50, 0); ctx.lineTo(x + 50, -160); ctx.arc(x + 120, -160, 70, Math.PI, 0); ctx.lineTo(x + 190, 0); ctx.closePath(); ctx.fill(); } ctx.restore();
  ctx.fillStyle = '#8A8070'; ctx.fillRect(0, 1150, W, H - 1150); }
function s6(ctx, t) {   // Joan never saw it: captured within a year, burned at 19 (off-screen). That December the boy king was crowned in Paris — the only English king ever crowned King of France
  const tD = T(6, 'that') - 0.12;
  if (t < tD) { let g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1A1E2A'); g.addColorStop(1, '#2C2A36'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const fade = clamp((t - T(6, 'burned')) / 1.2); person(ctx, 'joan_flat', 540, 1420, 360, { k: 1, alpha: 1 - fade * 0.85 }); chip(ctx, 'CAPTURED · 1430', W / 2, 300, pop(t - T(6, 'captured')), { size: 44, stroke: '#AAA' });
    if (t > T(6, 'burned') - 0.1) { chip(ctx, 'ROUEN · MAY 30, 1431', W / 2, 420, pop(t - T(6, 'burned')), { size: 40, stroke: '#FF8A5A' }); chip(ctx, 'AGE 19', W / 2, 540, pop(t - T(6, 'nineteen')), { size: 44, stroke: '#FF8A5A' }); } return; }
  notreDame(ctx, t); person(ctx, 'henry', 540, 1500, 260, { k: pop(t - tD), sq: 0.02 * Math.sin(t * 6) }); chip(ctx, 'PARIS · DECEMBER 1431', W / 2, 160, pop(t - T(6, 'december')), { size: 44, stroke: ENC });
  kinetic(ctx, 'KING OF FRANCE', 1000, pop(t - T(6, 'king', 1)), 84, -3, '#FFF'); stamp(ctx, 'THE ONLY ENGLISH KING EVER', W / 2, 1180, t, T(6, 'only'), { size: 52, rot: -5, bg: WS, color: ENC }); }
function s7(ctx, t) {   // fast-forward: England's France shrinks town by town to one town, Calais; France takes it in 1558
  const tC = T(7, 'calais') - 0.25, ff = clamp((t - T(7, 'town')) / (T(7, 'one') - T(7, 'town') + 0.4)), yr = Math.round(lerp(1429, 1453, ff)) + (t > T(7, 'fifteen') ? 105 * clamp((t - T(7, 'fifteen')) / 0.8) : 0);
  const z = (ff < 0.33 ? [[ZN, 1 - ff / 0.33], [ZNORM, 1], [ZG, 1], [ZCAL, 1]] : ff < 0.7 ? [[ZNORM, 1 - (ff - 0.33) / 0.37], [ZG, 1], [ZCAL, 1]] : [[ZG, 1 - (ff - 0.7) / 0.3], [ZCAL, 1]]);
  const c = t < tC ? MAP : camMix(MAP, MAPCAL, clamp((t - tC) / 1.0)); frMap(ctx, c, t, { zones: z.concat(t > T(7, 'france') ? [[ZCAL, -1]] : []), vhs: t < T(7, 'town') + 0.6 && t > BS(7) ? 0.6 : 0 });
  if (t > T(7, 'france')) { const M = camMatrix(c); ctx.save(); const fp = new Path2D(); fp.addPath(wpath('fra'), M); ctx.clip(fp, 'evenodd'); fillW(ctx, c, zp(ZCAL), FRC, 0.5 * clamp((t - T(7, 'france')) / 0.6)); ctx.restore(); }
  styledText(ctx, '▶▶ FAST-FORWARD', W / 2, 260, 70, { k: pop(t - BS(7)) * popOut(T(7, 'town') + 0.6 - t), fill: '#FFF', stroke: '#111' });
  chip(ctx, '' + Math.round(yr), W / 2, 150, 1, { size: 60, stroke: C.yellow });
  if (t > tC) { const [x, y] = P(c, ...CALAIS); castle(ctx, x, y, 1.5, pop(t - T(7, 'calais')), 'eng', t, 1, 'frr', clamp((t - T(7, 'france')) / 0.8)); chip(ctx, 'CALAIS', x, y + 80, pop(t - T(7, 'calais')), { size: 44 }); } }
function s8(ctx, t) {   // English kings kept "King of France" on paper until 1801
  parchment(ctx, t, 1); person(ctx, 'henry', 300, 1500, 300, { k: pop(t - BS(8)) }); scrollDoc(ctx, 700, 760, 1.6, pop(t - T(8, 'calling')), 'KING OF FRANCE', { lines: 5 });
  stamp(ctx, 'ON PAPER', 700, 1080, t, T(8, 'paper'), { size: 70, rot: -8, bg: WS }); yearBadge(ctx, t, T(8, 'until'), 1.0, 1558, 1801, W / 2, 300, 120, { fill: C.yellow }); }

// ------------------------------------------------------------------ assembly
const END = T(8, 'one') + 0.5, QT = T(8, 'until') - 0.1;
function scene(ctx, t) {
  const S = [s1, s2, s3, s4, s5, s6, s7, s8]; let i = 7; for (let j = 1; j < 8; j++) if (t < BS(j + 1)) { i = j - 1; break; } S[i](ctx, t);
  const cuts = [BS(4), BS(6), BS(8), T(5, 'july') - 0.1, T(6, 'that') - 0.12];
  for (const tc of cuts) { const d = t - tc; if (d > -0.12 && d < 0.12) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(d) / 0.12; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  flash(ctx, clamp((t - T(5, 'crowned')) / 0.3), '#FFE27A');
  if (t > END) { const kc = clamp((t - END) / 0.3); dim(ctx, 0.85 * kc); if (t > END + 0.3) darkBg(ctx); styledText(ctx, "WHY ISN'T FRANCE", W / 2, 380, 84, { k: pop(t - END - 0.05), font: 'Playfair Display', grad: ['#F9E27D', '#F4D03F'], stroke: C.goldDark }); styledText(ctx, 'PART OF ENGLAND?', W / 2, 490, 84, { k: pop(t - END - 0.1), font: 'Playfair Display', grad: ['#F9E27D', '#F4D03F'], stroke: C.goldDark });
    if (window.TIKTOK) { const kc2 = pop(t - END - 0.2); chip(ctx, 'EVERY BORDER HAS A STORY', W / 2, 1180, kc2, { size: 44 }); styledText(ctx, 'SEARCH: ATLASLY', W / 2, 1290, 64, { k: kc2 * (1 + 0.04 * Math.sin(t * 8)), fill: C.yellow, stroke: C.goldDark, rot: -2 }); }
    else { chip(ctx, 'SUBSCRIBE · EVERY BORDER HAS A STORY', W / 2, 1120, pop(t - END - 0.25), { size: 34 }); person(ctx, 'joan', 540, 1640, 260, { k: pop(t - END - 0.2) }); } }
}
const QUESTION = 'WOULD FRANCE EXIST\nWITHOUT HER? 👇';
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
