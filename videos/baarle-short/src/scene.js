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
// ================================================================== Your Front Door Picks Your Country (Baarle, 9:16 Short)
// Structure: door to door. Opens on the surprise itself (the Loophole Short's lesson), then one door per beat.
const EUR = cam(5.2, 51.0, 125, 760), BAA = cam(4.93, 51.44, 900, 760);
const BE_COL = '#E9C341', NL_COL = '#E5843A';
const BEL_PTS = [[2.55, 51.09], [3.37, 51.37], [3.83, 51.38], [4.24, 51.37], [4.78, 51.5], [5.04, 51.48], [5.6, 51.22], [5.85, 51.15], [5.7, 50.8], [6.03, 50.72], [6.4, 50.32], [6.13, 50.13], [5.97, 50.17], [5.75, 49.54], [5.47, 49.5], [4.86, 49.8], [4.8, 50.15], [4.2, 49.95], [3.58, 50.38], [3.27, 50.53], [2.65, 50.8]];
function belPath() { if (WPC.bel) return WPC.bel; const p = new Path2D(); BEL_PTS.forEach(([x, y], i) => i ? p.lineTo(x, -mercY(y)) : p.moveTo(x, -mercY(y))); p.closePath(); return (WPC.bel = p); }
function landMap(ctx, c) { ctx.fillStyle = C.ocean; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = 0.7; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore(); fillW(ctx, c, 'wide', C.land, 1); strokeW(ctx, c, 'wide', C.coast, 2, 0.6); }
function cutFade(ctx, t, times) { for (const tc of times) { const d = t - tc; if (d > -0.12 && d < 0.12) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(d) / 0.12; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); } } }
function sfx(word) { return word; }
// --- street pieces
function sky(ctx, top = '#8EC3E6', bot = '#DCEEF7') { const g = ctx.createLinearGradient(0, 0, 0, 1150); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 1150); }
function pavement(ctx, y0 = 1150) { ctx.fillStyle = '#B9B2A6'; ctx.fillRect(0, y0, W, H - y0); ctx.strokeStyle = 'rgba(80,70,60,0.25)'; ctx.lineWidth = 3; for (let y = y0 + 40; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); } for (let x = 0; x < W; x += 90) for (let y = y0; y < H; y += 120) { ctx.beginPath(); ctx.moveTo(x + (y % 240 ? 45 : 0), y); ctx.lineTo(x + (y % 240 ? 45 : 0), y + 60); ctx.stroke(); } }
function plaque(ctx, iso, num, x, y, s, k) {   // house-number plate with the national flag (Baarle style)
  if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); const dutch = iso === 'nld';
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.roundRect(-58, -40, 124, 88, 10); ctx.fill();
  ctx.fillStyle = dutch ? '#1E4FA0' : '#FFFFFF'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-62, -44, 124, 88, 10); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.rect(-54, -36, 40, 26); ctx.clip(); ISO_FLAG[iso](ctx, -54, -36, 40, 26); ctx.restore(); ctx.strokeRect(-54, -36, 40, 26);
  setFont(ctx, 'Montserrat', 54); ctx.fillStyle = dutch ? '#FFFFFF' : '#141416'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(num, 14, 12); ctx.restore(); }
function door(ctx, x, y, w, h, col = '#7B3F2A', glow = 0) {   // (x, y) = bottom centre
  ctx.save(); if (glow > 0) { ctx.shadowColor = C.yellow; ctx.shadowBlur = 50 * glow; }
  ctx.fillStyle = '#E8E1D2'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(x - w / 2 - 22, y - h - 22, w + 44, h + 22, [16, 16, 0, 0]); ctx.fill(); ctx.stroke(); ctx.restore();
  ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h, w, h, [10, 10, 0, 0]); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 5; [[0.12, 0.08, 0.76, 0.36], [0.12, 0.52, 0.76, 0.38]].forEach(([a, b, c, d]) => ctx.strokeRect(x - w / 2 + w * a, y - h + h * b, w * c, h * d));
  ctx.fillStyle = '#E2B13C'; ctx.beginPath(); ctx.arc(x + w * 0.34, y - h * 0.48, w * 0.05, 0, 7); ctx.fill(); ctx.stroke(); }
function windowBox(ctx, x, y, w, h) { ctx.fillStyle = '#BFE3F2'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(x, y, w, h); ctx.strokeRect(x, y, w, h); ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(x + 6, y + 6, w * 0.18, h * 0.3); }
function house(ctx, x, y, w, h, brick = '#A6523C', roof = '#3D3532') {   // facade; (x, y) = bottom-left
  ctx.fillStyle = brick; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.fillRect(x, y - h, w, h); ctx.strokeRect(x, y - h, w, h);
  ctx.strokeStyle = 'rgba(0,0,0,.12)'; ctx.lineWidth = 2; for (let yy = y - h + 18; yy < y; yy += 18) { ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke(); }
  ctx.fillStyle = roof; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x - 24, y - h); ctx.lineTo(x + w / 2, y - h - w * 0.42); ctx.lineTo(x + w + 24, y - h); ctx.closePath(); ctx.fill(); ctx.stroke(); }
function cross(ctx, x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(pop(k), pop(k) * 0.55); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = s * 0.22; ctx.lineCap = 'square'; ctx.beginPath(); ctx.moveTo(-s / 2, 0); ctx.lineTo(s / 2, 0); ctx.moveTo(0, -s / 2); ctx.lineTo(0, s / 2); ctx.stroke(); ctx.restore(); }
function borderLine(ctx, pts, k, w = 10) { if (k <= 0) return; lineTo2(ctx, pts, k, '#FFFFFF', w, [26, 18]); }
function sideTint(ctx, x, a = 0.16) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = BE_COL; ctx.fillRect(0, 0, x, H); ctx.fillStyle = NL_COL; ctx.fillRect(x, 0, W - x, H); ctx.restore(); }
function sideChips(ctx, x, y, k) { chip(ctx, 'BELGIUM', x - 190, y, k, { size: 36, stroke: BE_COL }); flagPin(ctx, 'bel', x - 350, y, 26, k); chip(ctx, 'NETHERLANDS', x + 220, y, k, { size: 36, stroke: NL_COL }); flagPin(ctx, 'nld', x + 410, y, 26, k); }

// ---------------------------------------------------------------- beats
function s1(ctx, t) {   // In this town… your FRONT DOOR decides which country you live in.
  sky(ctx); pavement(ctx); house(ctx, 140, 1150, 800, 640, '#A6523C');
  windowBox(ctx, 200, 640, 200, 220); windowBox(ctx, 680, 640, 200, 220);
  const z = 1 + 0.08 * clamp(t / 3.6); ctx.save(); ctx.translate(W / 2, 1150); ctx.scale(z, z); ctx.translate(-W / 2, -1150);
  door(ctx, 540, 1150, 220, 420, '#7B3F2A', clamp((t - T(1, 'front') + 0.2) / 0.4)); ctx.restore();
  const f = t > T(1, 'decides') - 0.1 ? (Math.floor((t - T(1, 'decides')) * 5) % 2 ? 'nld' : 'bel') : 'bel';
  plaque(ctx, t > T(1, 'live') ? 'nld' : f, '7', 760, 860, 1.3, pop(t - T(1, 'this') + 0.1));
  styledText(ctx, 'YOUR FRONT DOOR', W / 2, 270, 104, { k: pop(t + 0.4), fill: '#FFFFFF', stroke: '#111', rot: -2 });
  styledText(ctx, 'PICKS YOUR COUNTRY', W / 2, 400, 86, { k: pop(t - 0.25), fill: C.yellow, stroke: C.goldDark, rot: -2 });
  if (t > T(1, 'decides')) { flagPin(ctx, 'bel', 240, 1330, 50, pop(t - T(1, 'decides'))); flagPin(ctx, 'nld', 840, 1330, 50, pop(t - T(1, 'decides') - 0.12)); styledText(ctx, '?', W / 2, 1330, 110, { k: pop(t - T(1, 'which')), fill: C.yellow, stroke: C.goldDark }); }
}
function s2(ctx, t) {   // This is Baarle · NL · BE · not around, THROUGH · streets, shops, living rooms · white crosses
  const tth = T(2, 'through', 1) - 0.12;
  if (t < tth) {
    const c = camMix(EUR, BAA, clamp((t - T(2, 'and') + 0.2) / 1.4)); landMap(ctx, c);
    fillW(ctx, c, 'nld', NL_COL, 0.85 * clamp((t - T(2, 'netherlands') + 0.2) / 0.3)); fillW(ctx, c, belPath(), BE_COL, 0.85 * clamp((t - T(2, 'belgium') + 0.2) / 0.3));
    strokeW(ctx, c, belPath(), '#FFFFFF', 3, 0.5);
    const zoomed = t > T(2, 'border') - 0.2, [bx, by] = P(c, 4.93, 51.44);
    if (!zoomed) { const [nx, ny] = P(c, 5.6, 52.3), [ex, ey] = P(c, 4.6, 50.6); flagPin(ctx, 'nld', nx, ny, 40, pop(t - T(2, 'netherlands'))); flagPin(ctx, 'bel', ex, ey, 40, pop(t - T(2, 'belgium'))); }
    ring(ctx, bx, by, zoomed ? 220 : 70, t, C.yellow); chip(ctx, 'BAARLE', bx, by - (zoomed ? 290 : 110), pop(t - T(2, 'baarle')), { size: 48, stroke: C.yellow });
    if (zoomed) { // the town: a blob of streets the border runs through
      const k = clamp((t - T(2, 'border') + 0.2) / 0.5); ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = '#C9BFA8'; ctx.beginPath(); ctx.ellipse(bx, by, 230, 180, 0.2, 0, 7); ctx.fill(); ctx.strokeStyle = '#7C705C'; ctx.lineWidth = 8; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(bx - 220, by - 150 + i * 60); ctx.lineTo(bx + 220, by - 120 + i * 50 + 20 * Math.sin(i)); ctx.stroke(); } ctx.restore();
      const ka = clamp((t - T(2, 'around')) / 0.8); if (ka > 0 && t < T(2, 'it', 2) - 0.1) { ctx.save(); ctx.setLineDash([22, 16]); ctx.strokeStyle = '#FFF'; ctx.lineWidth = 9; ctx.beginPath(); ctx.ellipse(bx, by, 300, 250, 0.2, 0, Math.PI * 2 * ka); ctx.stroke(); ctx.restore(); redX(ctx, bx + 280, by - 230, 110, clamp((t - T(2, 'town') - 0.1) / 0.3)); }
      if (t > T(2, 'runs') - 0.1) { const pts = [[bx - 60, by - 330], [bx + 40, by - 120], [bx - 30, by + 30], [bx + 60, by + 160], [bx - 10, by + 330]]; ctx.save(); ctx.shadowColor = C.yellow; ctx.shadowBlur = 20; lineTo2(ctx, pts, clamp((t - T(2, 'runs')) / 0.8), C.yellow, 12, [24, 14]); ctx.restore(); styledText(ctx, 'RIGHT THROUGH IT', W / 2, 300, 88, { k: pop(t - T(2, 'through')), fill: C.yellow, stroke: C.goldDark, rot: -2 }); }
    }
  } else {   // street level: the line runs through streets, a shop, a living room
    sky(ctx); pavement(ctx); const lx = 520;
    house(ctx, 40, 1150, 440, 560, '#B5654A'); house(ctx, 560, 1150, 480, 600, '#8E4A3A', '#2E3A44');
    // shop on the left: awning + window
    ctx.fillStyle = '#E7E2D6'; ctx.fillRect(80, 860, 360, 220); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.strokeRect(80, 860, 360, 220);
    for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? '#FFFFFF' : '#C0392B'; ctx.beginPath(); ctx.moveTo(70 + i * 47.5, 820); ctx.lineTo(117 + i * 47.5, 820); ctx.lineTo(117 + i * 47.5, 870); ctx.lineTo(70 + i * 47.5, 870); ctx.fill(); } ctx.strokeRect(70, 820, 380, 50);
    // living room cut-out on the right: sofa + lamp seen through a big window
    ctx.fillStyle = '#F6E7C8'; ctx.fillRect(610, 800, 380, 260); ctx.strokeRect(610, 800, 380, 260); ctx.fillStyle = '#3E7C6A'; ctx.beginPath(); ctx.roundRect(650, 950, 260, 80, 16); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.roundRect(650, 905, 260, 60, 16); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#E2B13C'; ctx.beginPath(); ctx.moveTo(950, 860); ctx.lineTo(980, 860); ctx.lineTo(990, 900); ctx.lineTo(940, 900); ctx.fill(); ctx.stroke();
    const pts = [[lx - 20, 1900], [lx - 10, 1150], [lx + 120, 1060], [lx + 160, 820], [lx + 180, 560]];
    borderLine(ctx, pts, clamp((t - tth) / 1.0), 9);
    chip(ctx, 'STREETS', 240, 1250, pop(t - T(2, 'streets')), { size: 38 }); chip(ctx, 'SHOPS', 260, 760, pop(t - T(2, 'shops')), { size: 38 }); chip(ctx, 'LIVING ROOMS', 800, 740, pop(t - T(2, 'living')), { size: 38 });
    const cx = [[lx - 18, 1800], [lx - 14, 1640], [lx - 12, 1480], [lx - 10, 1330], [lx - 10, 1200]];
    cx.forEach(([x, y], i) => cross(ctx, x, y, 90, clamp((t - T(2, 'crosses') - i * 0.12) / 0.3)));
    if (t > T(2, 'white') - 0.1) { styledText(ctx, 'B', lx - 130, 1400, 90, { k: pop(t - T(2, 'pavement')), fill: '#FFFFFF', stroke: '#111' }); styledText(ctx, 'NL', lx + 120, 1400, 90, { k: pop(t - T(2, 'show')), fill: '#FFFFFF', stroke: '#111' }); }
    sideTint(ctx, lx, 0.12 * clamp((t - T(2, 'one')) / 0.4));
    styledText(ctx, 'ONE COUNTRY STOPS HERE', W / 2, 300, 68, { k: pop(t - T(2, 'stops')), fill: '#FFFFFF', stroke: '#111', rot: -2 });
  }
}
// --- a house cut open, with the border line through it
function cutHouse(ctx, t, o = {}) {
  sky(ctx, '#9CCBE8', '#E6F2F8'); pavement(ctx, 1240);
  const x = 140, y = 1240, w = 800, h = 700; house(ctx, x, y, w, h, '#B5654A');
  ctx.fillStyle = '#F4E9D2'; ctx.fillRect(x + 30, y - h + 30, w - 60, h - 60); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.strokeRect(x + 30, y - h + 30, w - 60, h - 60);
  ctx.fillStyle = '#D9C49A'; ctx.fillRect(x + 30, y - h / 2 - 10, w - 60, 20); ctx.strokeRect(x + 30, y - h / 2 - 10, w - 60, 20);
}
function bed(ctx, x, y, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(pop(k), pop(k)); ctx.fillStyle = '#6B4A30'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(-150, -60, 22, 110); ctx.strokeRect(-150, -60, 22, 110); ctx.fillRect(128, -20, 22, 70); ctx.strokeRect(128, -20, 22, 70);
  ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-130, -10, 260, 36); ctx.strokeRect(-130, -10, 260, 36); ctx.fillStyle = '#3E6E9A'; ctx.beginPath(); ctx.roundRect(-70, -34, 200, 40, 12); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.roundRect(-128, -36, 60, 30, 10); ctx.fill(); ctx.stroke(); ctx.restore(); }
function s3(ctx, t) {   // which country is your house in? · wherever your front door is · Belgian door, Belgian house · even if your bed is in NL
  cutHouse(ctx, t); const lx = 600, pts = [[lx, 1900], [lx, 1240], [lx, 540], [lx, 300]];
  door(ctx, 330, 1240, 150, 270, '#2F5D8A', clamp((t - T(3, 'front') + 0.2) / 0.4));
  bed(ctx, 790, 1150, clamp((t - T(3, 'bed') + 0.25) / 0.35)); if (t > T(3, 'bed') + 0.2) styledText(ctx, 'z z z', 860, 1010, 50, { k: pop(t - T(3, 'bed') - 0.2), fill: '#FFFFFF', stroke: '#111', rot: -10 });
  person(ctx, 'bel', 330, 840, 180, { k: pop(t - T(3, 'house') + 0.1) });
  borderLine(ctx, pts, clamp((t - BS(3)) / 0.8), 9); sideTint(ctx, lx, 0.14);
  sideChips(ctx, lx, 240, pop(t - BS(3) - 0.1));
  if (t > T(3, 'wherever') - 0.1) { ring(ctx, 330, 1100, 120, t, C.yellow); sarrow(ctx, 160, 1420, 270, 1290, pop(t - T(3, 'wherever')), C.yellow, 10); }
  plaque(ctx, 'bel', '2', 450, 1060, 1.0, pop(t - T(3, 'belgian') + 0.05));
  if (t > T(3, 'belgian', 1) - 0.1) { stamp(ctx, 'BELGIAN HOUSE', 380, 420, t, T(3, 'belgian', 1), { color: '#1A1A1A', bg: 'rgba(253,218,36,0.92)', size: 58 }); }
  if (t > T(3, 'netherlands') - 0.15) chip(ctx, 'BED: NETHERLANDS', 790, 1330, pop(t - T(3, 'netherlands')), { size: 34, stroke: NL_COL });
}
// --- parchment patchwork of medieval fields
const FIELDS = (() => { const r = rnd(41), out = []; const cols = 5, rows = 5; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const x = 130 + i * 164 + (r() - 0.5) * 30, y = 560 + j * 132 + (r() - 0.5) * 24; const farm = r() < 0.5; out.push({ x, y, w: 150 + r() * 20, h: 118 + r() * 14, farm, d: r() }); } return out; })();
function fieldsDraw(ctx, t, ka, kAssign, kModern) {
  for (const [i, f] of FIELDS.entries()) {
    const k = clamp(ka * 1.6 - f.d * 0.6); if (k <= 0) continue; const assigned = f.farm ? clamp((kAssign[0] - i / FIELDS.length * 0.6) / 0.4) : clamp((kAssign[1] - i / FIELDS.length * 0.6) / 0.4);
    const old = f.farm ? '#2A2622' : '#B3262E', modern = f.farm ? BE_COL : NL_COL; const col = mixCol(mixCol('#D8C69C', old, assigned), modern, kModern);
    ctx.save(); ctx.translate(f.x + f.w / 2, f.y + f.h / 2); ctx.scale(k, k); ctx.fillStyle = col; ctx.strokeStyle = '#5A4020'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(-f.w / 2, -f.h / 2, f.w, f.h, 8); ctx.fill(); ctx.stroke();
    if (f.farm) { ctx.strokeStyle = 'rgba(240,210,120,0.6)'; ctx.lineWidth = 3; for (let yy = -f.h / 2 + 14; yy < f.h / 2; yy += 18) { ctx.beginPath(); ctx.moveTo(-f.w / 2 + 10, yy); ctx.lineTo(f.w / 2 - 10, yy); ctx.stroke(); } }
    ctx.restore(); }
}
function s4(ctx, t) {   // two medieval lords · Duke of Brabant, Lord of Breda · carved Baarle up field by field · farmland to one, rest to the other · centuries later two countries · every field kept its owner
  parchment(ctx, t, 1); const kModern = clamp((t - T(4, 'countries') + 0.3) / 0.8);
  if (kModern < 0.5) styledText(ctx, 'AROUND 1200', W / 2, 220, 76, { k: pop(t - T(4, 'medieval')), fill: '#F7EBCB', stroke: '#2A1A10' });
  fieldsDraw(ctx, t, clamp((t - T(4, 'medieval') + 0.2) / 1.6), [clamp((t - T(4, 'farmland') + 0.1) / 0.9), clamp((t - T(4, 'rest') + 0.1) / 0.9)], kModern);
  const lordsK = 1 - clamp((t - T(4, 'centuries') + 0.2) / 0.4);
  if (lordsK > 0) { person(ctx, 'brabant', 220, 1400, 240, { k: pop(t - T(4, 'two')) * lordsK }); person(ctx, 'breda', 860, 1400, 240, { k: pop(t - T(4, 'two') - 0.15) * lordsK, flip: true });
    chip(ctx, 'DUKE OF BRABANT', 250, 1450, pop(t - T(4, 'brabant')) * lordsK, { size: 32, stroke: '#2A2622' }); chip(ctx, 'LORD OF BREDA', 830, 1450, pop(t - T(4, 'breda')) * lordsK, { size: 32, stroke: '#B3262E' });
    if (t > T(4, 'farmland') - 0.1) chip(ctx, 'FARMLAND', 250, 460, pop(t - T(4, 'farmland')) * lordsK, { size: 40, stroke: '#2A2622' }); if (t > T(4, 'rest') - 0.1) chip(ctx, 'MOST OF THE REST', 790, 460, pop(t - T(4, 'rest')) * lordsK, { size: 40, stroke: '#B3262E' }); }
  if (kModern > 0) { flagPin(ctx, 'bel', 250, 1330, 70, pop(t - T(4, 'countries'))); flagPin(ctx, 'nld', 830, 1330, 70, pop(t - T(4, 'countries') - 0.15)); chip(ctx, 'BELGIUM', 250, 1450, pop(t - T(4, 'countries') - 0.1), { size: 40, stroke: BE_COL }); chip(ctx, 'NETHERLANDS', 830, 1450, pop(t - T(4, 'countries') - 0.25), { size: 40, stroke: NL_COL });
    styledText(ctx, 'CENTURIES LATER', W / 2, 330, 80, { k: pop(t - T(4, 'centuries')), font: 'Playfair Display', fill: '#F7EBCB', stroke: '#2A1A10' }); }
  if (t > T(4, 'every') - 0.1) { for (const [i, f] of FIELDS.entries()) { if (i % 3) continue; const k = clamp((t - T(4, 'every') - i * 0.03) / 0.25); ring(ctx, f.x + f.w / 2, f.y + f.h / 2, 46 * k, t + i * 0.1, '#FFFFFF'); } styledText(ctx, 'SAME OWNERS', W / 2, 460, 74, { k: pop(t - T(4, 'kept')), fill: C.yellow, stroke: C.goldDark, rot: -2 }); }
}
// --- the enclave map
const ENC = (() => { const r = rnd(17), out = []; const big = [[330, 900, 150], [720, 1080, 130]]; big.forEach(([x, y, s]) => out.push({ x, y, s, big: true })); while (out.length < 22) { const x = 140 + r() * 800, y = 560 + r() * 720, s = 26 + r() * 40; if (out.every(o => Math.hypot(o.x - x, o.y - y) > o.s + s + 18)) out.push({ x, y, s }); } return out; })();
function blob(ctx, x, y, s, col, seed, k) { if (k <= 0) return; const r = rnd(seed); ctx.save(); ctx.translate(x, y); ctx.scale(pop(k), pop(k)); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); const n = 9; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, rr = s * (0.75 + r() * 0.45); i ? ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
function s5(ctx, t) {   // 1843 · one clean border · couldn't · TWENTY-TWO pieces of Belgium inside NL · and pieces of NL inside THEM
  const tt = T(5, 'today') - 0.12;
  if (t < tt) { parchment(ctx, t, 1, '#E2D3AE'); styledText(ctx, '1843', W / 2, 330, 170, { k: pop(t - T(5, 'eighteen')), font: 'Playfair Display', fill: '#F7EBCB', stroke: '#2A1A10' });
    flagPin(ctx, 'bel', 300, 560, 60, pop(t - T(5, 'belgium'))); flagPin(ctx, 'nld', 780, 560, 60, pop(t - T(5, 'netherlands')));
    // the clean line they wanted, then the scribble
    const k = clamp((t - T(5, 'draw')) / 0.8); lineTo2(ctx, [[540, 700], [540, 1400]], k, '#2A1A10', 10);
    chip(ctx, 'ONE CLEAN BORDER?', W / 2, 1480, pop(t - T(5, 'clean')), { size: 42, stroke: '#2A1A10' });
    if (t > T(5, 'couldn\'t') - 0.15) { const kk = clamp((t - T(5, 'couldn\'t') + 0.15) / 0.5); ctx.save(); ctx.strokeStyle = '#B3262E'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); const r = rnd(5); for (let i = 0; i <= 24 * kk; i++) { const x = 540 + (r() - 0.5) * 380, y = 720 + i * 28; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); redX(ctx, 540, 1050, 300, clamp((t - T(5, 'couldn\'t') - 0.2) / 0.3)); } }
  else { ctx.fillStyle = NL_COL; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = 0.6; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
    chip(ctx, 'NETHERLANDS', W / 2 + 30, 1420, pop(t - tt - 0.1), { size: 40, stroke: NL_COL }); flagPin(ctx, 'nld', W / 2 - 190, 1420, 30, pop(t - tt - 0.1));
    const t22 = T(5, 'twenty'); ENC.forEach((e, i) => blob(ctx, e.x, e.y, e.s, BE_COL, 100 + i, clamp((t - t22 + 0.1 - i * 0.055) / 0.25)));
    odometer(ctx, t, t22, 1.2, 0, 22, v => Math.round(v) + ' PIECES OF BELGIUM', W / 2, 330, 84, { rot: -2 });
    if (t > T(5, 'them') - 0.2) { ENC.filter(e => e.big).forEach((e, j) => { [[-50, -30, 34], [55, 30, 28], [-10, 60, 22]].slice(0, j ? 3 : 4).forEach(([dx, dy, s], q) => blob(ctx, e.x + dx, e.y + dy, s, NL_COL, 300 + j * 10 + q, clamp((t - T(5, 'them') + 0.2 - q * 0.12) / 0.25))); ring(ctx, e.x, e.y, e.s + 30, t, '#FFFFFF'); });
      styledText(ctx, '…WITH THE NETHERLANDS\nINSIDE THEM', W / 2, 470, 60, { k: pop(t - T(5, 'inside', 1)), fill: '#FFFFFF', stroke: '#111', rot: -2 }); }
  }
}
function s6(ctx, t) {   // locals use it · moved their front door a few steps · pay the other country's taxes
  cutHouse(ctx, t); const lx = 540, pts = [[lx, 1900], [lx, 1240], [lx, 540], [lx, 300]]; borderLine(ctx, pts, 1, 9); sideTint(ctx, lx, 0.14); sideChips(ctx, lx, 240, 1);
  const u = easeIO(clamp((t - T(6, 'moved') + 0.1) / (T(6, 'steps') - T(6, 'moved') + 0.3))); const dx = lerp(360, 720, u); door(ctx, dx, 1240, 150, 270, '#2F5D8A', u > 0 && u < 1 ? 0.8 : 0);
  if (u > 0 && u < 1) { ctx.save(); ctx.globalAlpha = 0.6; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(dx - 110 - i * 30, 1060 + i * 40); ctx.lineTo(dx - 170 - i * 30, 1060 + i * 40); ctx.stroke(); } ctx.restore(); }
  plaque(ctx, dx > lx ? 'nld' : 'bel', dx > lx ? '14' : '2', dx + 120, 1060, 1.0, 1); if (Math.abs(dx - lx) < 40) flash(ctx, 0.5, '#FFF6D0');
  person(ctx, 'bel', 820, 840, 170, { k: pop(t - T(6, 'locals') + 0.1), flip: true });
  styledText(ctx, 'MOVE THE DOOR…', W / 2, 420, 84, { k: pop(t - T(6, 'moved')), fill: '#FFFFFF', stroke: '#111', rot: -2 });
  if (t > T(6, 'pay') - 0.15) { chip(ctx, 'CHANGE COUNTRY FOR TAX', W / 2, 1390, pop(t - T(6, 'pay')), { size: 40, stroke: C.yellow }); for (let i = 0; i < 6; i++) { const k = clamp((t - T(6, 'taxes') - i * 0.06) / 0.5); if (k <= 0) continue; const x = 560 + i * 55, y = lerp(760, 1225, easeIn(k)); ctx.fillStyle = '#E2B13C'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(x, y, 30, 12, 0, 0, 7); ctx.fill(); ctx.stroke(); } }
}
function s7(ctx, t) {   // one house, front door right ON the line · two addresses · Loveren 2 (Belgium) · Loveren 19 (Netherlands)
  sky(ctx); pavement(ctx); const lx = 540; house(ctx, 140, 1150, 800, 620, '#9C4E38');
  windowBox(ctx, 200, 640, 180, 200); windowBox(ctx, 700, 640, 180, 200);
  door(ctx, lx, 1150, 220, 400, '#2E5E3A', clamp((t - T(7, 'door') + 0.2) / 0.4));
  const pts = [[lx, 1900], [lx, 1150], [lx, 560], [lx, 380]]; ctx.save(); ctx.shadowColor = C.yellow; ctx.shadowBlur = 20 * clamp((t - T(7, 'line') + 0.2) / 0.3); lineTo2(ctx, pts, clamp((t - T(7, 'right') + 0.1) / 0.6), '#FFFFFF', 10, [26, 18]); ctx.restore();
  sideTint(ctx, lx, 0.14 * clamp((t - T(7, 'line')) / 0.4)); chip(ctx, 'ON THE LINE', lx, 300, pop(t - T(7, 'on')), { size: 52, stroke: C.yellow });
  if (t > T(7, 'two') - 0.1) styledText(ctx, 'TWO ADDRESSES', W / 2, 440, 82, { k: pop(t - T(7, 'addresses')), fill: C.yellow, stroke: C.goldDark, rot: -2 });
  plaque(ctx, 'bel', '2', 340, 900, 1.35, pop(t - T(7, 'loveren') - 0.25)); if (t > T(7, 'belgium') - 0.1) chip(ctx, 'LOVEREN 2 · BELGIUM', W / 2, 1250, pop(t - T(7, 'belgium')), { size: 30, stroke: BE_COL });
  plaque(ctx, 'nld', '19', 740, 900, 1.35, pop(t - T(7, 'loveren', 1) - 0.25)); if (t > T(7, 'netherlands') - 0.1) chip(ctx, 'LOVEREN 19 · NETHERLANDS', W / 2, 1345, pop(t - T(7, 'netherlands')), { size: 30, stroke: NL_COL });
}

// ------------------------------------------------------------------ assembly
const END = T(7, 'netherlands') + 0.9, QT = T(7, 'and', 1) - 0.1;
function scene(ctx, t) {
  const S = [s1, s2, s3, s4, s5, s6, s7]; let i = 6; for (let j = 1; j < 7; j++) if (t < BS(j + 1)) { i = j - 1; break; } S[i](ctx, t);
  cutFade(ctx, t, [BS(2), BS(3), BS(4), BS(5), BS(6), BS(7), T(2, 'through', 1) - 0.12, T(5, 'today') - 0.12]);
  if (t > END) { const kc = clamp((t - END) / 0.3); dim(ctx, 0.85 * kc); if (t > END + 0.3) darkBg(ctx);
    styledText(ctx, 'YOUR DOOR,\nYOUR COUNTRY', W / 2, 420, 110, { k: pop(t - END - 0.05), font: 'Playfair Display', grad: ['#F9E27D', '#F4D03F'], stroke: C.goldDark });
    if (window.TIKTOK) { const kc2 = pop(t - END - 0.2); chip(ctx, 'EVERY BORDER HAS A STORY', W / 2, 1180, kc2, { size: 44 }); styledText(ctx, 'FOLLOW FOR MORE', W / 2, 1290, 72, { k: kc2 * (1 + 0.04 * Math.sin(t * 8)), fill: C.yellow, stroke: C.goldDark, rot: -2 }); }
    else chip(ctx, 'SUBSCRIBE · EVERY BORDER HAS A STORY', W / 2, 1180, pop(t - END - 0.25), { size: 34 }); }
}
const QUESTION = 'WHICH SIDE WOULD YOU\nPUT YOUR DOOR? 👇';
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
