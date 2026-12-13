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
// ================================================================== How Many Continents Are There? (9:16)
// Structure: one morning, five classrooms, five different numbers on the board → why (the rule breaks twice) → 1913: Coubertin's flag counts five → callback to Mexico.
const WORLD = cam(10, 18, 3.0, 820), MINI = cam(10, 12, 2.9, 1250);
const CC = { na: '#E8743B', sa: '#D94A6A', eu: '#3C7DD9', as: '#E8C23B', af: '#3CB46E', oc: '#B65BD6', an: '#DCEBF2' };
const CONT = {
  am: [[-180, 85], [-10, 85], [-10, 67.5], [-30, 67.5], [-30, 62], [-28, 10], [-30, -60], [-180, -60]],
  sa: [[-82.5, 9.2], [-77.2, 8.3], [-60, 15], [-28, -2], [-30, -60], [-95, -60], [-85, -5]],
  eu: [[-30, 67.5], [-10, 67.5], [-10, 85], [70, 85], [66, 69], [60, 67], [59, 62], [60, 55], [58, 51], [52, 47], [48, 42], [40, 41], [28, 41.5], [26, 40], [26, 35], [12, 35.5], [10, 38.2], [-5.6, 35.95], [-12, 35], [-30, 45]],
  af: [[-20, 37.5], [-6, 36], [10, 38], [12, 34], [32.5, 31.5], [34.5, 29.5], [43.5, 12.7], [52, 12], [60, -36], [-20, -36]],
  oc: [[125, -9], [140, -1], [180, 0], [180, -52], [110, -52], [110, -21]],
  an: [[-180, -60], [180, -60], [180, -84], [-180, -84]],
};
function llPath(c, pts) { const p = new Path2D(); pts.forEach(([lo, la], i) => { const [x, y] = P(c, lo, la); i ? p.lineTo(x, y) : p.moveTo(x, y); }); p.closePath(); return p; }
function contMap(ctx, c, col, o = {}) {   // the world's land, painted by continent (col = colours per region; null = grey)
  ctx.save(); ctx.beginPath(); ctx.rect(0, o.y0 || 0, W, (o.y1 || H) - (o.y0 || 0)); ctx.clip(); ctx.fillStyle = C.ocean; ctx.fillRect(0, o.y0 || 0, W, (o.y1 || H) - (o.y0 || 0)); const land = new Path2D(); land.addPath(wpath('wide'), camMatrix(c));
  ctx.save(); ctx.clip(land, 'evenodd'); ctx.fillStyle = col.as || '#8A8A8A'; ctx.fillRect(0, 0, W, H);
  for (const [k, reg] of [['eu', 'eu'], ['af', 'af'], ['am', 'na'], ['sa', 'sa'], ['oc', 'oc'], ['an', 'an']]) { ctx.fillStyle = col[reg] || '#7A7F86'; ctx.fill(llPath(c, CONT[k])); }
  ctx.restore(); ctx.save(); ctx.strokeStyle = 'rgba(20,24,30,0.55)'; ctx.lineWidth = 2; ctx.stroke(land); ctx.restore(); ctx.restore();
}
const COL7 = { ...CC };
// ---------------------------------------------------------------- classroom
function classroom(ctx, t, o) {
  ctx.fillStyle = o.wall; ctx.fillRect(0, 0, W, H); ctx.fillStyle = 'rgba(0,0,0,0.08)'; for (let y = 0; y < 1250; y += 60) ctx.fillRect(0, y, W, 2);
  ctx.fillStyle = '#6A4A30'; ctx.fillRect(0, 1250, W, H - 1250);
  // board
  ctx.fillStyle = '#8A5A34'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.fillRect(70, 250, 940, 560); ctx.strokeRect(70, 250, 940, 560);
  const g = ctx.createLinearGradient(0, 270, 0, 790); g.addColorStop(0, '#2E4A3A'); g.addColorStop(1, '#243C2F'); ctx.fillStyle = g; ctx.fillRect(92, 272, 896, 516);
  ctx.save(); ctx.globalAlpha = 0.08; ctx.fillStyle = '#FFF'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(250 + i * 140, 420 + (i % 2) * 160, 120, 40, 0.2, 0, 7); ctx.fill(); } ctx.restore();
  ctx.fillStyle = '#8A5A34'; ctx.fillRect(70, 808, 940, 22); ctx.strokeRect(70, 808, 940, 22);
  // flag pennant + city
  if (o.iso) { ctx.save(); ctx.translate(140, 120); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 90); ctx.lineTo(0, -30); ctx.stroke(); ISO_FLAG[o.iso](ctx, 4, -28, 120, 76); ctx.strokeRect(4, -28, 120, 76); ctx.restore(); }
  if (o.city) chip(ctx, o.city, W / 2 + 60, 140, pop(t - o.tc), { size: 46, stroke: C.yellow });
  if (o.clock) { ctx.save(); ctx.translate(940, 140); ctx.fillStyle = '#FFF'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 70, 0, 7); ctx.fill(); ctx.stroke(); ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -52); ctx.moveTo(0, 0); ctx.lineTo(-38, 0); ctx.stroke(); ctx.restore(); }
}
function chalkText(ctx, s, x, y, size, t, t0, dur = 0.45, o = {}) {   // written left → right like chalk
  if (t < t0) return; const u = clamp((t - t0) / dur); setFont(ctx, o.font || 'Playfair Display', size); ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; const w = ctx.measureText(s).width;
  const x0 = (o.align === 'left') ? x : x - w / 2; ctx.save(); ctx.beginPath(); ctx.rect(x0 - 10, y - size, (w + 20) * u, size * 2); ctx.clip(); ctx.fillStyle = o.col || 'rgba(245,245,235,0.94)'; ctx.fillText(s, x, y); ctx.restore();
}
function kids(ctx, t, up = 0) { const r = rnd(21); for (let row = 0; row < 2; row++) for (let i = 0; i < 6; i++) { const x = 110 + i * 170 + row * 60 + r() * 20, y = 1380 + row * 150, hair = ['#2A1A10', '#5A3A1A', '#1A1A1A', '#8A5A2A', '#C89A4A'][Math.floor(r() * 5)];
  ctx.fillStyle = '#C8A070'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillRect(x - 80, y + 40, 160, 24); ctx.strokeRect(x - 80, y + 40, 160, 24);
  const hand = up > 0 && r() > 0.25 ? up : 0; if (hand > 0) { ctx.strokeStyle = C.ink; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + 30, y + 10); ctx.lineTo(x + 40, y + 10 - 110 * hand); ctx.stroke(); ctx.fillStyle = '#E8C49A'; ctx.beginPath(); ctx.arc(x + 40, y + 6 - 110 * hand, 12, 0, 7); ctx.fill(); }
  ctx.fillStyle = ['#3C6EAA', '#C84A3A', '#3CA06E', '#E8B43B'][(i + row) % 4]; ctx.beginPath(); ctx.ellipse(x, y + 40, 52, 40, 0, Math.PI, 0); ctx.fill(); ctx.fillStyle = hair; ctx.beginPath(); ctx.arc(x, y - 10, 36, 0, 7); ctx.fill(); } }
function teacher(ctx, name, t, t0, x = 880, y = 1240, w = 250) { const k = pop(t - t0); const bob = 3 * Math.sin(t * 3); person(ctx, name, x, y + bob, w, { k }); }
function list(ctx, items, x, y, t, t0, step = 0.12, size = 36) { items.forEach((s, i) => chalkText(ctx, s, x, y + i * size * 1.25, size, t, t0 + i * step, 0.25, { align: 'left', font: 'Montserrat' })); }
function miniBoard(ctx, x, y, n, city, iso, k, sc = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(pop(k) * sc, pop(k) * sc); ctx.fillStyle = '#8A5A34'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(-180, -130, 360, 260); ctx.strokeRect(-180, -130, 360, 260); ctx.fillStyle = '#2B4536'; ctx.fillRect(-166, -116, 332, 232);
  setFont(ctx, 'Playfair Display', 170); ctx.fillStyle = 'rgba(245,245,235,0.94)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(n, 0, 6); ISO_FLAG[iso](ctx, -166, -116, 66, 42); ctx.restore(); chip(ctx, city, x, y + 160 * sc, k, { size: 30 }); }
const BOARDS = [['7', 'OHIO', 'usa'], ['5', 'MEXICO CITY', 'mex'], ['6', 'MADRID', 'esp'], ['6', 'MOSCOW', 'rus']];
Object.assign(ISO_FLAG, {
  usa: (g, x, y, w, h) => { for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? '#FFFFFF' : '#B22234'; g.fillRect(x, y + i * h / 13, w, h / 13 + 0.5); } g.fillStyle = '#3C3B6E'; g.fillRect(x, y, w * 0.42, h * 7 / 13); },
  mex: (g, x, y, w, h) => { ['#006847', '#FFFFFF', '#CE1126'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x + i * w / 3, y, w / 3 + 0.5, h); }); g.fillStyle = '#8A5A2B'; g.beginPath(); g.arc(x + w / 2, y + h / 2, h * 0.14, 0, 7); g.fill(); },
  esp: (g, x, y, w, h) => { g.fillStyle = '#AA151B'; g.fillRect(x, y, w, h); g.fillStyle = '#F1BF00'; g.fillRect(x, y + h / 4, w, h / 2); },
  rus: (g, x, y, w, h) => { ['#FFFFFF', '#0039A6', '#D52B1E'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x, y + i * h / 3, w, h / 3 + 0.5); }); },
  fra: (g, x, y, w, h) => { ['#0055A4', '#FFFFFF', '#EF4135'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x + i * w / 3, y, w / 3 + 0.5, h); }); },
});
function cutFade(ctx, t, times) { for (const tc of times) { const d = t - tc; if (d > -0.1 && d < 0.1) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(d) / 0.1; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); } } }
function badge(ctx, s, x, y, col, k, sc = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(pop(k) * sc, pop(k) * sc); setFont(ctx, 'Anton', 40); const w = ctx.measureText(s).width + 44; ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-w / 2, -32, w, 64, 14); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, 3); ctx.restore(); }

// ---------------------------------------------------------------- beats
function b1(ctx, t) {   // 9 a.m., Ohio: the teacher writes SEVEN; every kid can list them
  const t0 = BS(1); classroom(ctx, t, { wall: '#B8C8D4', iso: 'usa', city: 'OHIO, USA', tc: T(1, 'ohio'), clock: true });
  chip(ctx, '9:00 A.M.', 940, 250, pop(t - t0 - 0.1), { size: 30 });
  chalkText(ctx, '7', 300, 540, 380, t, T(1, 'seven') - 0.15, 0.35);
  list(ctx, ['ASIA', 'AFRICA', 'NORTH AMERICA', 'SOUTH AMERICA', 'ANTARCTICA', 'EUROPE', 'AUSTRALIA'], 540, 330, t, T(1, 'continents') - 0.1, 0.13, 46);
  teacher(ctx, 't_usa', t, t0 + 0.3); kids(ctx, t, clamp((t - T(1, 'every')) / 0.4));
}
function b2(ctx, t) {   // same morning, same lesson… Mexico City: FIVE
  const t0 = BS(2); classroom(ctx, t, { wall: '#E8C9A0', iso: 'mex', city: 'MEXICO CITY', tc: T(2, 'mexico'), clock: true });
  chip(ctx, 'SAME MORNING · SAME LESSON', W / 2, 960, win(t, t0 + 0.1, T(2, 'the') + 0.1), { size: 38 });
  const tf = T(2, 'five'); chalkText(ctx, '5', 300, 540, 380, t, tf - 0.15, 0.3);
  list(ctx, ['AMÉRICA', 'EUROPA', 'ASIA', 'ÁFRICA', 'OCEANÍA'], 560, 380, t, tf + 0.15, 0.1, 52);
  if (t > tf - 0.1) flash(ctx, clamp((t - tf) / 0.3), '#FFF6D0');
  teacher(ctx, 't_mex', t, t0 + 0.2); kids(ctx, t, 0);
}
function b3(ctx, t) {   // Madrid: six, the Americas as ONE · Moscow: six, Europe + Asia = Eurasia
  const t0 = BS(3), tm = T(3, 'moscow'), mad = t < tm - 0.1;
  classroom(ctx, t, mad ? { wall: '#F0D8B8', iso: 'esp', city: 'MADRID', tc: T(3, 'madrid') } : { wall: '#C8C0D8', iso: 'rus', city: 'MOSCOW', tc: tm });
  if (mad) { chalkText(ctx, '6', 300, 540, 380, t, T(3, 'six') - 0.1, 0.3); const k = clamp((t - T(3, 'one') + 0.1) / 0.8);
    contMap(ctx, MINI, { ...CC, sa: mixCol(CC.sa, CC.na, k) }, { y0: 860, y1: 1560 }); if (t > T(3, 'north') - 0.2) { const [x, y] = P(MINI, -80, 10); ring(ctx, x, y, 150, t, '#FFFFFF'); }
    if (t > T(3, 'america', 1) - 0.2) chip(ctx, 'AMERICA = ONE CONTINENT', W / 2, 900, pop(t - T(3, 'america', 1)), { size: 40, stroke: CC.na });
    }
  else { chalkText(ctx, '6', 300, 540, 380, t, T(3, 'six', 1) - 0.1, 0.3); const k = clamp((t - T(3, 'one') + 0.1) / 0.8) * 0 + clamp((t - T(3, 'giant')) / 0.8);
    contMap(ctx, MINI, { ...CC, eu: mixCol(CC.eu, CC.as, k) }, { y0: 860, y1: 1560 }); if (t > T(3, 'europe') - 0.2) { const [x, y] = P(MINI, 60, 55); ring(ctx, x, y, 150, t, '#FFFFFF'); }
    if (t > T(3, 'eurasia') - 0.2) chip(ctx, 'EURASIA = ONE CONTINENT', W / 2, 900, pop(t - T(3, 'eurasia')), { size: 40, stroke: CC.as });
    }
}
function b4(ctx, t) {   // nobody's map is wrong · same planet · the trouble is the rule: a continent = huge land with water all around
  const t0 = BS(4), tr = T(4, 'the', 1); 
  if (t < tr - 0.1) { darkBg(ctx); BOARDS.forEach(([n, city, iso], i) => miniBoard(ctx, 290 + (i % 2) * 500, 470 + Math.floor(i / 2) * 420, n, city, iso, pop(t - t0 - i * 0.1) * (1 - clamp((t - T(4, 'it\'s') + 0.2) / 0.3)), 1));
    if (t > T(4, 'wrong') - 0.3 && t < T(4, 'it\'s') - 0.1) { BOARDS.forEach((b, i) => { const x = 290 + (i % 2) * 500 + 140, y = 470 + Math.floor(i / 2) * 420 - 100, k = pop(t - T(4, 'wrong') + 0.3 - i * 0.06); ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = '#2E9E4A'; ctx.strokeStyle = '#FFF'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 44, 0, 7); ctx.fill(); ctx.stroke(); ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(-4, 16); ctx.lineTo(20, -14); ctx.stroke(); ctx.restore(); }); kinetic(ctx, 'NOBODY\'S MAP IS WRONG', 1300, pop(t - T(4, 'nobody\'s')), 64, -2, '#FFFFFF'); }
    if (t > T(4, 'it\'s') - 0.2) { contMap(ctx, WORLD, { as: '#8A855C', eu: '#8A855C', af: '#8A855C', na: '#8A855C', sa: '#8A855C', oc: '#8A855C', an: '#DCEBF2' }, { y0: 0, y1: H }); styledText(ctx, 'SAME PLANET', W / 2, 330, 110, { k: pop(t - T(4, 'same')), fill: C.yellow, stroke: C.goldDark, rot: -2 }); } }
  else { cutWorld(ctx, 1, 'blueprint', t); styledText(ctx, 'THE RULE', W / 2, 270, 110, { k: pop(t - tr), fill: '#FFFFFF', stroke: '#0A2A4A', rot: -2 });
    const k1 = clamp((t - T(4, 'huge') + 0.2) / 0.5), k2 = clamp((t - T(4, 'water')) / 0.8);
    ctx.save(); ctx.translate(W / 2, 820); if (k2 > 0) { for (let i = 0; i < 3; i++) { ctx.strokeStyle = `rgba(120,200,255,${0.8 - i * 0.2})`; ctx.lineWidth = 10; ctx.setLineDash([30, 18]); ctx.lineDashOffset = -t * 40; ctx.beginPath(); ctx.ellipse(0, 0, (330 + i * 40) * k2, (230 + i * 30) * k2, 0, 0, 7); ctx.stroke(); } ctx.setLineDash([]); }
    ctx.scale(pop(k1), pop(k1)); ctx.fillStyle = C.land; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-250, -40); ctx.bezierCurveTo(-200, -190, 80, -200, 230, -90); ctx.bezierCurveTo(300, 20, 200, 170, 20, 160); ctx.bezierCurveTo(-160, 170, -300, 80, -250, -40); ctx.fill(); ctx.stroke(); ctx.restore();
    chip(ctx, 'HUGE PIECE OF LAND', W / 2, 820, pop(t - T(4, 'land')), { size: 40 }); chip(ctx, 'WATER ALL AROUND', W / 2, 1150, pop(t - T(4, 'water')), { size: 40, stroke: '#78C8FF' }); }
}
const EUAS = cam(62, 55, 7.5, 820), PAN = cam(-80, 9, 30, 820);
function b5(ctx, t) {   // Europe/Asia: no water, just mountains and a line · the Americas: a thin strip in Panama · every country picked… nobody settled it
  const t0 = BS(5), ta = T(5, 'the', 0), tp = T(5, 'so');
  if (t < ta - 0.1) { contMap(ctx, EUAS, CC); chip(ctx, 'EUROPE', ...P(EUAS, 35, 58), pop(t - t0), { size: 40, stroke: CC.eu }); chip(ctx, 'ASIA', ...P(EUAS, 95, 58), pop(t - t0 - 0.15), { size: 40, stroke: CC.as });
    if (t > T(5, 'water') - 0.2) { styledText(ctx, 'NO WATER?', W / 2, 330, 96, { k: pop(t - T(5, 'water')), fill: '#FFFFFF', stroke: '#111', rot: -2 }); }
    if (t > T(5, 'mountains') - 0.2) { for (let i = 0; i < 6; i++) { const [x, y] = P(EUAS, 59.5 + Math.sin(i) * 0.8, 51 + i * 3.2); const k = pop(t - T(5, 'mountains') - i * 0.06); ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = '#6E5A44'; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-26, 16); ctx.lineTo(0, -26); ctx.lineTo(26, 16); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.moveTo(-9, -12); ctx.lineTo(0, -26); ctx.lineTo(9, -12); ctx.fill(); ctx.restore(); } chip(ctx, 'URAL MOUNTAINS', ...P(EUAS, 72, 48), pop(t - T(5, 'mountains')), { size: 30 }); }
    if (t > T(5, 'line') - 0.3) { const pts = [[66, 69], [60, 67], [59.5, 62], [60, 55], [58, 51], [52, 47], [48, 42], [44, 41]].map(p => P(EUAS, ...p)); lineTo2(ctx, pts, clamp((t - T(5, 'line') + 0.3) / 0.8), '#FFFFFF', 8, [20, 14]); chip(ctx, 'A LINE SOMEONE DREW', W / 2, 1300, pop(t - T(5, 'drew')), { size: 38, stroke: C.yellow }); } }
  else if (t < tp - 0.1) { contMap(ctx, PAN, CC); chip(ctx, 'NORTH AMERICA', ...P(PAN, -88, 16), pop(t - ta), { size: 36, stroke: CC.na }); chip(ctx, 'SOUTH AMERICA', ...P(PAN, -72, 3), pop(t - ta - 0.15), { size: 36, stroke: CC.sa });
    if (t > T(5, 'strip') - 0.3) { const [x, y] = P(PAN, -79.5, 8.9); ring(ctx, x, y, 90, t, C.yellow); chip(ctx, 'PANAMA', x, y - 140, pop(t - T(5, 'panama')), { size: 44, stroke: C.yellow }); } }
  else { darkBg(ctx); BOARDS.forEach(([n, city, iso], i) => miniBoard(ctx, 290 + (i % 2) * 500, 470 + Math.floor(i / 2) * 420, n, city, iso, pop(t - tp - i * 0.12), 1));
    if (t > T(5, 'settled') - 0.1) stamp(ctx, 'NEVER SETTLED', W / 2, 1300, t, T(5, 'settled'), { size: 90, color: '#E83C3C', rot: -8 }); }
}
function b6(ctx, t) {   // 1913: Pierre de Coubertin, who revived the Olympics, designs a flag · one per continent · America as one, Europe & Asia apart, no Antarctica · FIVE
  const t0 = BS(6); cutWorld(ctx, 1, 'parchment', t); styledText(ctx, '1913', 260, 200, 120, { k: pop(t - T(6, 'nineteen')), font: 'Playfair Display', fill: '#F7EBCB', stroke: '#2A1A10' });
  person(ctx, 'coubertin', 230, 1420, 300, { k: pop(t - T(6, 'frenchman')) }); chip(ctx, 'PIERRE DE COUBERTIN', 260, 1480, pop(t - T(6, 'pierre')), { size: 32 });
  if (t > T(6, 'olympics') - 0.2) chip(ctx, 'REVIVED THE OLYMPICS', 650, 330, pop(t - T(6, 'olympics')), { size: 34, stroke: C.yellow });
  if (t > T(6, 'design') - 0.3) { const k = pop(t - T(6, 'design') + 0.2); ctx.save(); ctx.translate(640, 900); ctx.scale(k, k); ctx.strokeStyle = C.ink; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-300, -380); ctx.lineTo(-300, 460); ctx.stroke(); const wv = (y) => Math.sin(t * 3 + y * 0.01) * 10; ctx.fillStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-300, -380); ctx.lineTo(320, -380 + wv(0)); ctx.lineTo(320, 120 + wv(500)); ctx.lineTo(-300, 120); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
  const B = [['AMERICA', CC.na, 'counted', 0, 470, 640], ['EUROPE', CC.eu, 'kept', 0, 800, 640], ['ASIA', CC.as, 'asia', 0, 470, 760], ['AFRICA', CC.af, 'apart', 0, 800, 760], ['OCEANIA', CC.oc, 'apart', 0.2, 640, 880]];
  B.forEach(([s, col, w, d, x, y]) => badge(ctx, s, x, y, col, pop(t - T(6, w) - d)));
  if (t > T(6, 'antarctica') - 0.2) { badge(ctx, 'ANTARCTICA', 640, 1180, '#9AB4C4', pop(t - T(6, 'antarctica'))); redX(ctx, 640, 1180, 160, clamp((t - T(6, 'nobody')) / 0.3)); }
  if (t > T(6, 'five') - 0.2) styledText(ctx, '5', 890, 1300, 260, { k: pop(t - T(6, 'five')), fill: C.yellow, stroke: C.goldDark, rot: -4 });
}
function b7(ctx, t) {   // every Olympics since 1920, the world cheers under a flag that counts like Mexico
  const t0 = BS(7); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1C2A4A'); g.addColorStop(0.5, '#3A4A6E'); g.addColorStop(1, '#14182A'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 5; i++) { ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = '#FFF6C0'; ctx.beginPath(); ctx.moveTo(100 + i * 220, 0); ctx.lineTo(60 + i * 220 + Math.sin(t + i) * 60, 1100); ctx.lineTo(160 + i * 220 + Math.sin(t + i) * 60, 1100); ctx.fill(); ctx.restore(); }
  ctx.strokeStyle = '#DDD'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(250, 220); ctx.lineTo(250, 1150); ctx.stroke(); ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(250, 220); for (let x = 0; x <= 520; x += 20) ctx.lineTo(250 + x, 220 + Math.sin(t * 3 - x * 0.02) * 16); for (let x = 520; x >= 0; x -= 20) ctx.lineTo(250 + x, 560 + Math.sin(t * 3 - x * 0.02) * 16); ctx.closePath(); ctx.fill(); ctx.stroke();
  [['AMERICA', CC.na], ['EUROPE', CC.eu], ['ASIA', CC.as], ['AFRICA', CC.af], ['OCEANIA', CC.oc]].forEach(([s, col], i) => badge(ctx, s, 380 + (i % 3) * 140 + (i > 2 ? 70 : 0), 330 + Math.floor(i / 3) * 110 + Math.sin(t * 3 - i) * 10, col, 1, 0.62));
  chip(ctx, 'EVERY OLYMPICS SINCE 1920', W / 2, 700, pop(t - T(7, 'olympics')), { size: 40, stroke: C.yellow });
  const up = clamp((t - T(7, 'cheered') + 0.2) / 0.4); const r = rnd(31); for (let row = 0; row < 4; row++) for (let i = 0; i < 9; i++) { const x = 40 + i * 125 + (row % 2) * 60, y = 1150 + row * 110, j = up * Math.abs(Math.sin(t * 7 + i + row)) * 26; ctx.fillStyle = `hsl(${r() * 360},35%,${22 + row * 6}%)`;
    if (up > 0) { ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 22, y + 20 - j); ctx.lineTo(x - 40, y - 60 - j); ctx.moveTo(x + 22, y + 20 - j); ctx.lineTo(x + 40, y - 60 - j); ctx.stroke(); }
    ctx.beginPath(); ctx.arc(x, y - j, 32, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(x, y + 70 - j, 52, 56, 0, Math.PI, 0); ctx.fill(); }
  if (t > T(7, 'counts') - 0.2) { dim(ctx, 0.5 * clamp((t - T(7, 'counts') + 0.2) / 0.3)); miniBoard(ctx, W / 2, 760, '5', 'MEXICO CITY', 'mex', pop(t - T(7, 'like')), 1.5); }
}

// ------------------------------------------------------------------ assembly
const END = T(7, 'mexico') + 0.9, QT = T(7, 'that') - 0.1;
function scene(ctx, t) {
  const S = [b1, b2, b3, b4, b5, b6, b7]; let i = 6; for (let j = 1; j < 7; j++) if (t < BS(j + 1)) { i = j - 1; break; } S[i](ctx, t);
  cutFade(ctx, t, [BS(2), BS(3), BS(4), BS(5), BS(6), BS(7), T(3, 'moscow') - 0.1, T(4, 'the', 1) - 0.1, T(5, 'the', 0) - 0.1, T(5, 'so') - 0.1]);
  if (t > END) { const kc = clamp((t - END) / 0.3); dim(ctx, 0.85 * kc); if (t > END + 0.3) darkBg(ctx);
    styledText(ctx, 'HOW MANY\nCONTINENTS?', W / 2, 420, 120, { k: pop(t - END - 0.05), font: 'Playfair Display', grad: ['#F9E27D', '#F4D03F'], stroke: C.goldDark });
    if (window.TIKTOK) { const kc2 = pop(t - END - 0.2); chip(ctx, 'EVERY BORDER HAS A STORY', W / 2, 1180, kc2, { size: 44 }); styledText(ctx, 'FOLLOW FOR MORE', W / 2, 1290, 72, { k: kc2 * (1 + 0.04 * Math.sin(t * 8)), fill: C.yellow, stroke: C.goldDark, rot: -2 }); }
    else chip(ctx, 'SUBSCRIBE · EVERY BORDER HAS A STORY', W / 2, 1180, pop(t - END - 0.25), { size: 34 }); }
}
const QUESTION = 'HOW MANY DID YOUR\nSCHOOL TEACH? 👇';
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
