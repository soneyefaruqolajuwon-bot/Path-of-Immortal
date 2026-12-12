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
// ================================================================== Russia and the US Are 2.4 Miles Apart (9:16, companion Short to "How Did America Buy Half Its Land?")
// Structure: second person, "you are standing here". The viewer stands on Little Diomede, looks west, then walks into tomorrow.
const WORLD = cam(25, 48, 3.3, 760), BERING = cam(-169.5, 65.6, 46, 760), NA = cam(-150, 60, 9, 800);
const SKY = ['#9FC6E2', '#DCE9F1'], ICE = '#EAF3F7', ICE2 = '#C9DDE6';
function seaMap(ctx, c, d = 0.15) { ctx.fillStyle = C.ocean; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = 0.7; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  for (const dx of [0, 360, -360]) { const cc = { ...c, cx: c.cx + dx }; fillW(ctx, cc, 'wide', C.land, 1); strokeW(ctx, cc, 'wide', C.coast, 2, 0.6); } if (d > 0) dim(ctx, d); }
function alaskaPath() { if (WPC.ak) return WPC.ak; const p = new Path2D(), r = GEO.usa[1]; for (let i = 0; i < r.length; i += 2) { const x = r[i], y = -mercY(r[i + 1]); i ? p.lineTo(x, y) : p.moveTo(x, y); } p.closePath(); return (WPC.ak = p); }
function cutFade(ctx, t, times) { for (const tc of times) { const d = t - tc; if (d > -0.12 && d < 0.12) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(d) / 0.12; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); } } }
function calendar(ctx, x, y, day, time, k, hot = false) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(pop(k), pop(k)); ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-150, -120, 300, 240, 22); ctx.fill(); ctx.stroke();
  ctx.fillStyle = hot ? '#E63946' : '#2C6A78'; ctx.beginPath(); ctx.roundRect(-150, -120, 300, 78, [22, 22, 0, 0]); ctx.fill(); ctx.stroke(); setFont(ctx, 'Anton', 52); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(day, 0, -80);
  setFont(ctx, 'Anton', 64); ctx.fillStyle = C.ink; ctx.fillText(time, 0, 30); ctx.fillStyle = '#555'; setFont(ctx, 'Montserrat', 24); ctx.fillText('LOCAL TIME', 0, 88); ctx.restore(); }
// --- the view from Little Diomede: Big Diomede sits on the western horizon
function bigDiomede(ctx, x, y, s, col = '#5E6E78', snow = true) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-330, 0); ctx.lineTo(-290, -60); ctx.lineTo(-230, -120); ctx.quadraticCurveTo(-120, -150, 0, -146); ctx.quadraticCurveTo(140, -150, 230, -118); ctx.lineTo(300, -50); ctx.lineTo(340, 0); ctx.closePath(); ctx.fill();
  if (snow) { ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.beginPath(); ctx.moveTo(-230, -120); ctx.quadraticCurveTo(-120, -150, 0, -146); ctx.quadraticCurveTo(140, -150, 230, -118); ctx.lineTo(200, -106); ctx.quadraticCurveTo(0, -126, -200, -108); ctx.closePath(); ctx.fill(); } ctx.restore(); }
function horizon(ctx, t, o = {}) {
  const dusk = o.dusk || 0; const g = ctx.createLinearGradient(0, 0, 0, 980); g.addColorStop(0, mixCol(SKY[0], '#2A2F5A', dusk)); g.addColorStop(1, mixCol(SKY[1], '#F2A65A', dusk)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 980);
  if (dusk > 0) { ctx.save(); ctx.globalAlpha = dusk; const r = ctx.createRadialGradient(330, 930, 10, 330, 930, 520); r.addColorStop(0, 'rgba(255,214,120,0.95)'); r.addColorStop(1, 'rgba(255,170,90,0)'); ctx.fillStyle = r; ctx.fillRect(0, 300, W, 700); ctx.restore(); }
  bigDiomede(ctx, 400, 960, 1.0, mixCol('#5E6E78', '#3A3550', dusk));
  const ig = ctx.createLinearGradient(0, 960, 0, H); ig.addColorStop(0, ICE2); ig.addColorStop(1, ICE); ctx.fillStyle = ig; ctx.fillRect(0, 960, W, H - 960);
  ctx.strokeStyle = 'rgba(120,160,180,0.45)'; ctx.lineWidth = 3; const r = rnd(4); for (let i = 0; i < 14; i++) { const y = 990 + r() * 600, x = r() * W; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 80 + r() * 160, y + (r() - 0.5) * 20); ctx.stroke(); }
  // Little Diomede: the steep slope you are standing on (bottom right), with the village
  ctx.fillStyle = '#4B5A50'; ctx.beginPath(); ctx.moveTo(W, 700); ctx.quadraticCurveTo(880, 900, 760, 1260); ctx.lineTo(700, 1500); ctx.lineTo(W, 1500); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.moveTo(W, 700); ctx.quadraticCurveTo(960, 780, 900, 900); ctx.lineTo(W, 860); ctx.fill();
  [[820, 1300, '#B5523B'], [900, 1270, '#3E6E9A'], [980, 1320, '#D9B44A'], [870, 1380, '#6E8B5A']].forEach(([x, y, c]) => { ctx.fillStyle = c; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.fillRect(x - 30, y - 34, 60, 34); ctx.strokeRect(x - 30, y - 34, 60, 34); ctx.fillStyle = '#3A3030'; ctx.beginPath(); ctx.moveTo(x - 36, y - 34); ctx.lineTo(x, y - 58); ctx.lineTo(x + 36, y - 34); ctx.fill(); });
  const sn = rnd(9); ctx.fillStyle = 'rgba(255,255,255,0.8)'; for (let i = 0; i < 40; i++) { const x = (sn() * W + t * 20) % W, y = (sn() * 1500 + t * (30 + sn() * 40)) % 1500; ctx.beginPath(); ctx.arc(x, y, 2 + sn() * 3, 0, 7); ctx.fill(); }
}
// --- top-down: the two islands and the gap between them
const BIG = [420, 720], LIT = [700, 1010];
function islandShape(ctx, x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.strokeStyle = C.coast; ctx.lineWidth = 5 / s; ctx.beginPath(); ctx.moveTo(-100, -60); ctx.bezierCurveTo(-40, -120, 60, -110, 100, -60); ctx.bezierCurveTo(130, -10, 120, 60, 70, 100); ctx.bezierCurveTo(10, 130, -70, 110, -105, 60); ctx.bezierCurveTo(-130, 20, -125, -30, -100, -60); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.ellipse(-10, -10, 55, 40, 0.3, 0, 7); ctx.fill(); ctx.restore(); }
const GAP = [[600, 300], [575, 600], [560, 860], [555, 1120], [560, 1450]];
function islandsMap(ctx, t, o = {}) {
  ctx.fillStyle = '#2C6A78'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = 0.6; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  const r = rnd(3); for (let i = 0; i < 26; i++) { const x = r() * W, y = r() * H, w = 60 + r() * 140; ctx.fillStyle = 'rgba(234,243,247,' + (0.25 + r() * 0.35) + ')'; ctx.beginPath(); ctx.ellipse(x + Math.sin(t * 0.3 + i) * 6, y, w, w * 0.4, r(), 0, 7); ctx.fill(); }
  islandShape(ctx, ...BIG, 2.2, mixCol(C.land, '#C8B49A', o.tintBig || 0)); islandShape(ctx, ...LIT, 1.1, mixCol(C.land, '#C8B49A', o.tintLit || 0));
}
function gapLine(ctx, k, col, w, dash, glow) { if (k <= 0) return; ctx.save(); if (glow) { ctx.shadowColor = col; ctx.shadowBlur = glow; } lineTo2(ctx, GAP, k, col, w, dash); ctx.restore(); }
function signpost(ctx, x, y, text, k, rot = -4) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(pop(k), pop(k)); ctx.fillStyle = '#6A4A2E'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(-10, -20, 20, 160); ctx.strokeRect(-10, -20, 20, 160); ctx.rotate(rot * Math.PI / 180);
  setFont(ctx, 'Anton', 54); const tw = ctx.measureText(text).width + 60; ctx.fillStyle = '#C8A06A'; ctx.beginPath(); ctx.roundRect(-tw / 2, -110, tw, 92, 12); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#2A1A10'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, -62); ctx.restore(); }
function walker(ctx, x, y, h, t, moving) { const b = moving ? Math.abs(Math.sin(t * 9)) * 8 : 0; person(ctx, 'usa_dip', x, y - b, h, { flip: true }); }

// ---------------------------------------------------------------- beats
function s1(ctx, t) {   // Russia and America: opposite sides of the world · except one spot where they can see each other
  const t0 = BS(1), te = T(1, 'except'); const c = camMix(WORLD, BERING, clamp((t - te + 0.1) / 1.6)); seaMap(ctx, c, 0.1);
  if (t < te + 0.3) { const k = 1 - clamp((t - te) / 0.3); const [rx, ry] = P(c, 90, 60), [ux, uy] = P(c, -100, 40); flagPin(ctx, 'rus', rx, ry, 46, pop(t - t0 - 0.05) * k); flagPin(ctx, 'usa', ux, uy, 46, pop(t - T(1, 'america')) * k);
    if (t > T(1, 'opposite') - 0.2) { ctx.save(); ctx.globalAlpha = k; sarrow(ctx, ux + 60, uy - 120, rx - 60, ry - 120, pop(t - T(1, 'opposite')), C.yellow, 9); ctx.restore(); styledText(ctx, 'OPPOSITE SIDES\nOF THE WORLD', W / 2, 360, 70, { k: pop(t - T(1, 'opposite')) * k, fill: '#FFFFFF', stroke: '#111', maxW: 1000 }); } }
  if (t > te + 1.2) { const [bx, by] = P(c, -169, 65.8); ring(ctx, bx, by, 110, t, C.yellow); chip(ctx, 'RUSSIA', bx - 250, by - 200, pop(t - te - 1.2), { size: 40, stroke: '#D52B1E' }); chip(ctx, 'ALASKA (USA)', bx + 260, by + 40, pop(t - te - 1.35), { size: 40, stroke: '#3C6EAA' });
    styledText(ctx, 'CLOSE ENOUGH TO SEE EACH OTHER', W / 2, 330, 56, { k: pop(t - T(1, 'close')), fill: C.yellow, stroke: C.goldDark, rot: -2, maxW: 1000 }); }
}
function s2(ctx, t) {   // Monday morning on Little Diomede · look west · that's RUSSIA · 2.4 miles · width of Manhattan
  const t0 = BS(2); horizon(ctx, t); calendar(ctx, 220, 230, 'MONDAY', '8:00 AM', clamp((t - T(2, 'monday') + 0.2) / 0.4));
  chip(ctx, 'YOU ARE HERE: LITTLE DIOMEDE, ALASKA', W / 2, 1460, pop(t - T(2, 'little')), { size: 34, stroke: '#3C6EAA' });
  person(ctx, 'usa_dip', 880, 1260, 230, { k: pop(t - T(2, 'little') - 0.2), flip: true });
  if (t > T(2, 'look') - 0.2) sarrow(ctx, 760, 1100, 560, 1000, pop(t - T(2, 'west')), C.yellow, 9);
  if (t > T(2, 'that') - 0.2) { const k = clamp((t - T(2, 'that') + 0.2) / 0.5); ctx.save(); ctx.globalAlpha = 0.25 * k; ctx.strokeStyle = '#FFF'; ctx.lineWidth = 6; ctx.setLineDash([16, 12]); ctx.beginPath(); ctx.ellipse(400, 890, 380, 110, 0, 0, 7); ctx.stroke(); ctx.restore(); }
  if (t > T(2, 'russia') - 0.2) { styledText(ctx, 'RUSSIA', 400, 560, 130, { k: pop(t - T(2, 'russia')), fill: '#FFFFFF', stroke: '#B0201A', rot: -3 }); person(ctx, 'rus', 400, 840, 120, { k: pop(t - T(2, 'russia') - 0.15) }); }
  if (t > T(2, 'two') - 0.2 && t < T(2, 'about') - 0.1) { const kk = clamp((t - T(2, 'two') + 0.2) / 0.6); ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(720, 990); ctx.lineTo(lerp(720, 420, kk), 990); ctx.stroke(); ctx.restore(); odometer(ctx, t, T(2, 'two'), 0.9, 0, 2.4, v => v.toFixed(1) + ' MILES', W / 2, 1100, 96, { rot: -2 }); chip(ctx, '3.9 KM', W / 2, 1190, pop(t - T(2, 'miles')), { size: 34 }); }
  if (t > T(2, 'about') - 0.1) { const k = clamp((t - T(2, 'width')) / 0.6); ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = '#26303C'; const r = rnd(12); for (let x = 300; x < 760; x += 22) { const h = 30 + r() * 120 * (1 - Math.abs(x - 540) / 300); ctx.fillRect(x, 1000 - h * k, 20, h * k); } ctx.restore(); chip(ctx, '≈ THE WIDTH OF MANHATTAN', W / 2, 1100, pop(t - T(2, 'manhattan')), { size: 40, stroke: C.yellow }); }
}
function s3(ctx, t) {   // not one island cut in half · no wall · 1867 Russia sells Alaska · the border runs down the middle of the water · little = American, big = Russian
  const t0 = BS(3), ta = T(3, 'in', 1), tt = T(3, 'and');
  if (t < ta - 0.12) { islandsMap(ctx, t); chip(ctx, 'NOT ONE ISLAND CUT IN HALF', W / 2, 260, pop(t - t0), { size: 40 }); redX(ctx, W / 2, 260, 120, clamp((t - T(3, 'half')) / 0.3));
    if (t > T(3, 'nobody') - 0.2) { const k = pop(t - T(3, 'nobody')); ctx.save(); ctx.translate(560, 1300); ctx.scale(k, k); ctx.fillStyle = '#8A8A8A'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { ctx.fillRect(-160 + i * 80 + (j % 2) * 40, -j * 40, 76, 36); ctx.strokeRect(-160 + i * 80 + (j % 2) * 40, -j * 40, 76, 36); } ctx.restore(); chip(ctx, 'NO WALL', 560, 1390, k, { size: 40 }); redX(ctx, 560, 1260, 260, clamp((t - T(3, 'wall')) / 0.3)); } }
  else if (t < tt - 0.12) { seaMap(ctx, NA, 0.1); const k = clamp((t - T(3, 'sold')) / 0.8); fillW(ctx, NA, 'usa', '#56606E', 0.5); fillW(ctx, NA, alaskaPath(), mixCol('#D52B1E', '#3C6EAA', k), 0.9);
    styledText(ctx, '1867', W / 2, 300, 140, { k: pop(t - T(3, 'eighteen')), font: 'Playfair Display', fill: '#F7EBCB', stroke: '#2A1A10' });
    const [ax, ay] = P(NA, -152, 64); person(ctx, 'rus', 250, 1350, 240, { k: pop(t - T(3, 'russia') + 0.1) }); person(ctx, 'usa_dip', 830, 1350, 240, { k: pop(t - T(3, 'united') + 0.2), flip: true });
    chip(ctx, 'ALASKA: SOLD', ax, ay - 20, pop(t - T(3, 'alaska')), { size: 44, stroke: C.yellow }); chip(ctx, '$7.2 MILLION', ax, ay + 60, pop(t - T(3, 'states')), { size: 34 }); }
  else { islandsMap(ctx, t); chip(ctx, 'THE 1867 TREATY LINE', W / 2, 220, pop(t - T(3, 'treaty')), { size: 40, stroke: C.yellow }); gapLine(ctx, clamp((t - T(3, 'border')) / 1.2), '#FFFFFF', 8, [24, 16]);
    if (t > T(3, 'american') - 0.3) { flagPin(ctx, 'usa', LIT[0] + 10, LIT[1] - 10, 50, pop(t - T(3, 'american') + 0.15)); chip(ctx, 'LITTLE DIOMEDE · USA', LIT[0] + 40, LIT[1] + 160, pop(t - T(3, 'american')), { size: 32, stroke: '#3C6EAA' }); }
    if (t > T(3, 'russian') - 0.3) { flagPin(ctx, 'rus', BIG[0] - 20, BIG[1] - 20, 64, pop(t - T(3, 'russian') + 0.15)); chip(ctx, 'BIG DIOMEDE · RUSSIA', BIG[0] - 20, BIG[1] - 290, pop(t - T(3, 'russian')), { size: 32, stroke: '#D52B1E' }); } }
}
function s4(ctx, t) {   // the same gap carries the International Date Line
  const t0 = BS(4); islandsMap(ctx, t); flagPin(ctx, 'usa', LIT[0] + 10, LIT[1] - 10, 50, 1); flagPin(ctx, 'rus', BIG[0] - 20, BIG[1] - 20, 64, 1); gapLine(ctx, 1, '#FFFFFF', 8, [24, 16]);
  if (t > T(4, 'gap') - 0.4) ring(ctx, 560, 900, 120, t, C.yellow);
  if (t > T(4, 'international') - 0.3) { gapLine(ctx, clamp((t - T(4, 'international') + 0.3) / 0.9), C.yellow, 16, null, 30); styledText(ctx, 'INTERNATIONAL\nDATE LINE', W / 2, 300, 96, { k: pop(t - T(4, 'date')), fill: C.yellow, stroke: C.goldDark, rot: -3, maxW: 1000 }); }
}
function s5(ctx, t) {   // picture walking across · step onto Big Diomede · it's TUESDAY · 21 hours ahead
  const t0 = BS(5), ts = T(5, 'step'), ton = T(5, 'big'); horizon(ctx, t);
  const u = clamp((t - T(5, 'walking') + 0.2) / (ton - T(5, 'walking') + 0.2)); const x = lerp(820, 420, easeIO(u)), y = lerp(1300, 960, easeIO(u)), h = lerp(230, 110, easeIO(u));
  gapLine; ctx.save(); ctx.strokeStyle = 'rgba(255,212,59,0.9)'; ctx.lineWidth = 6; ctx.setLineDash([14, 12]); ctx.beginPath(); ctx.moveTo(560, 975); ctx.lineTo(620, 1500); ctx.stroke(); ctx.restore(); chip(ctx, 'DATE LINE', 640, 1300, pop(t - t0 - 0.2), { size: 28, stroke: C.yellow });
  walker(ctx, x, y, h, t, u > 0 && u < 1);
  const flip = t > T(5, 'tuesday') - 0.1; calendar(ctx, 220, 230, flip ? 'TUESDAY' : 'MONDAY', flip ? '5:00 AM' : '8:00 AM', 1, flip); if (flip) flash(ctx, clamp((t - T(5, 'tuesday')) / 0.35), '#FFF6D0');
  chip(ctx, 'IMAGINE IT: THE BORDER IS CLOSED', W / 2, 1500, pop(t - T(5, 'picture')), { size: 30 });
  if (t > T(5, 'tuesday') - 0.1) styledText(ctx, 'TUESDAY', 680, 250, 120, { k: pop(t - T(5, 'tuesday')), fill: C.yellow, stroke: C.goldDark, rot: -4 });
  if (t > T(5, 'twenty') - 0.2) { odometer(ctx, t, T(5, 'twenty'), 1.0, 0, 21, v => '+' + Math.round(v) + ' HOURS', W / 2, 560, 110, { rot: -2 }); chip(ctx, 'AHEAD OF THE ISLAND YOU LEFT', W / 2, 670, pop(t - T(5, 'ahead')), { size: 34 }); }
}
function s6(ctx, t) {   // nicknames: Yesterday Island (US) and Tomorrow Island (Russia)
  const t0 = BS(6); islandsMap(ctx, t, { tintLit: 0, tintBig: 0 }); gapLine(ctx, 1, C.yellow, 12, null, 20);
  chip(ctx, 'THE NICKNAMES', W / 2, 220, pop(t - T(6, 'nicknames')), { size: 44 });
  signpost(ctx, LIT[0] + 40, LIT[1] + 60, 'YESTERDAY ISLAND', pop(t - T(6, 'yesterday') + 0.1), 4); flagPin(ctx, 'usa', LIT[0] + 200, LIT[1] + 200, 40, pop(t - T(6, 'american')));
  signpost(ctx, BIG[0], BIG[1] - 60, 'TOMORROW ISLAND', pop(t - T(6, 'tomorrow') + 0.1), -4); flagPin(ctx, 'rus', BIG[0] - 220, BIG[1] + 160, 40, pop(t - T(6, 'russian')));
}
function s7(ctx, t) {   // 2.4 miles of ice… and on the other side, it's already tomorrow
  const t0 = BS(7); horizon(ctx, t, { dusk: clamp((t - t0) / 2.5) * 0.8 }); person(ctx, 'usa_dip', 880, 1260, 230, { flip: true });
  chip(ctx, '2.4 MILES OF ICE', W / 2, 1120, pop(t - T(7, 'ice')), { size: 44, stroke: C.yellow });
  if (t > T(7, 'tomorrow') - 0.3) styledText(ctx, 'ALREADY\nTOMORROW', 400, 560, 110, { k: pop(t - T(7, 'tomorrow') + 0.1), fill: '#FFE08A', stroke: '#5A2A08', rot: -3 });
}

// ------------------------------------------------------------------ assembly
const END = T(7, 'tomorrow') + 0.9, QT = T(7, 'and') - 0.1;
function scene(ctx, t) {
  const S = [s1, s2, s3, s4, s5, s6, s7]; let i = 6; for (let j = 1; j < 7; j++) if (t < BS(j + 1)) { i = j - 1; break; } S[i](ctx, t);
  cutFade(ctx, t, [BS(2), BS(3), BS(5), BS(6), BS(7), T(3, 'in', 1) - 0.12, T(3, 'and') - 0.12]);
  if (t > END) { const kc = clamp((t - END) / 0.3); dim(ctx, 0.85 * kc); if (t > END + 0.3) darkBg(ctx);
    styledText(ctx, '2.4 MILES\nTO TOMORROW', W / 2, 420, 110, { k: pop(t - END - 0.05), font: 'Playfair Display', grad: ['#F9E27D', '#F4D03F'], stroke: C.goldDark });
    if (window.TIKTOK) { const kc2 = pop(t - END - 0.2); chip(ctx, 'EVERY BORDER HAS A STORY', W / 2, 1180, kc2, { size: 44 }); styledText(ctx, 'FOLLOW FOR MORE', W / 2, 1290, 72, { k: kc2 * (1 + 0.04 * Math.sin(t * 8)), fill: C.yellow, stroke: C.goldDark, rot: -2 }); }
    else chip(ctx, 'SUBSCRIBE · EVERY BORDER HAS A STORY', W / 2, 1180, pop(t - END - 0.25), { size: 34 }); }
}
const QUESTION = 'WOULD YOU WALK\nTO TOMORROW? 👇';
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
