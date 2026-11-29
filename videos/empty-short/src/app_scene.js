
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
  // ===== 0–11.6 and 21.9–26.9: the night globe
  if (t < 26.95) {
    starfield(ctx, t);
    const l0 = lerp(48, 92, clamp(t / 26)), p0 = 18;
    const onGlobe = t < 11.75 || t > 21.85, gk = t < 11.75 ? (t > 11.45 ? 1 - clamp((t - 11.45) / 0.3) : 1) : clamp((t - 21.9) / 0.3) * (t > 26.6 ? 1 - clamp((t - 26.6) / 0.3) : 1);
    if (onGlobe) {
      globe(ctx, t, { l0, p0, k: gk, lights: 1, uni: t < 5.4 ? clamp((t - 2.56) / 0.3) : 1 - clamp((t - 5.4) / 0.5), uniT: clamp((t - 2.56) / 1.7) });
      kinetic(ctx, 'WHERE DO 8 BILLION PEOPLE LIVE?', 250, t < 5.0 ? 1 : popOut(5.2 - t), 66);
      chip(ctx, 'EVERYWHERE?', 540, 400, win(t, 3.3, 5.3), { size: 46 });
      odometer(ctx, t, 6.1, 1.2, 0, 95, v => `${Math.round(v)}% OF HUMANS`, 540, 250, 104, { k: t < 11.3 ? 1 : popOut(11.5 - t) });
      kinetic(ctx, 'ON ~10% OF THE LAND', 380, win(t, 9.77, 11.4), 74, 2, '#FFFFFF');
      // 21.9–26.9: not out of room — invisible walls
      chip(ctx, 'RAN OUT OF ROOM?', 540, 330, win(t, 22.1, 23.65), { size: 48 }); redX(ctx, 540, 330, 130, clamp((t - 22.9) / 0.35) * popOut(23.65 - t));
      if (t > 24.7) { kinetic(ctx, 'INVISIBLE WALLS', 300, win(t, 25.36, 26.85), 96); for (const [lo, la, i] of [[15, 23, 0], [45, 23, 1], [88, 33, 2], [100, 62, 3]]) { const q = orth(lo, la, l0, p0); if (q[2] > 0.1) brickWall(ctx, q[0], q[1], 90, 60, pop(t - 24.83 - i * 0.15) * popOut(26.85 - t)); } }
    }
  }
  // ===== 11.6–21.9: everyone fits in Los Angeles
  if (t > 11.5 && t < 22.1) {
    const k = clamp((t - 11.55) / 0.3) * (t > 21.8 ? 1 - clamp((t - 21.8) / 0.3) : 1);
    ctx.save(); ctx.globalAlpha = k; starfield(ctx, t); ctx.restore();
    const shrink = easeIO((t - 19.96) / 0.9);
    if (shrink > 0) globe(ctx, t, { l0: -100, p0: 30, k: k * clamp(shrink * 2), lights: 0, land: '#2A3E44' });
    const la = orth(-118.25, 34.05, -100, 30), side = lerp(660, 10, shrink), cx = lerp(540, la[0], shrink), cy = lerp(900, la[1], shrink);
    if (t > 13.7) {
      const sk = pop(t - 13.77) * k; ctx.save(); ctx.globalAlpha = clamp(sk); ctx.translate(cx, cy); ctx.scale(Math.min(1, sk), Math.min(1, sk));
      ctx.fillStyle = 'rgba(244,208,63,0.12)'; ctx.fillRect(-side / 2, -side / 2, side, side); ctx.setLineDash([16, 10]); ctx.strokeStyle = C.gold; ctx.lineWidth = Math.max(2, 6 * (1 - shrink)); ctx.strokeRect(-side / 2, -side / 2, side, side); ctx.setLineDash([]);
      const n = 54, fillK = easeOut((t - 14.0) / 2.4), cell = side / n, r = rnd(3);
      ctx.fillStyle = '#FFD43B'; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { if (r() > fillK * 1.05) continue; ctx.beginPath(); ctx.arc(-side / 2 + (i + 0.5) * cell, -side / 2 + (j + 0.5) * cell, cell * 0.38, 0, 7); ctx.fill(); }
      ctx.restore();
      if (shrink < 0.3) { goldLabel(ctx, 'LOS ANGELES', 540, 520, 70, win(t, 16.9, 20.1)); chip(ctx, 'CITY AREA ≈ 500 SQ MI', 540, 610, win(t, 17.1, 20.1), { size: 34 }); }
      if (shrink > 0.8) ring(ctx, cx, cy, 30, t, C.gold);
    }
    chip(ctx, 'HOW EMPTY IS THE REST?', 540, 330, win(t, 11.75, 13.6), { size: 46 });
    odometer(ctx, t, 14.0, 1.6, 0, 8e9, v => `${fmt(v)} PEOPLE`, 540, 300, 82, { k: t < 19.8 ? k : popOut(20.0 - t) });
    chip(ctx, 'TIGHTER THAN A CONCERT FRONT ROW', 540, 1300, win(t, 17.82, 19.9), { size: 36 });
    chip(ctx, 'THE REST OF THE PLANET: EMPTY', 540, 330, win(t, 20.6, 21.85), { size: 42 });
  }
  // ===== 26.8–37.1: 1935, Hu Huanyong's line (parchment)
  if (t > 26.75 && t < 53.4) {
    const kp = clamp((t - 26.81) / 0.3) * (t > 53.0 ? 1 - clamp((t - 53.0) / 0.3) : 1); chinaInit(ctx);
    const color = clamp((t - 37.05) / 0.6);   // sepia → map colours at 37.05
    ctx.save(); ctx.globalAlpha = kp;
    if (color < 1) cutWorld(ctx, 1, 'parchment', t);
    if (color > 0) { ctx.globalAlpha = kp * color; ctx.fillStyle = C.ocean; ctx.fillRect(0, 0, W, H); ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = kp; }
    const sep = '#9C7A50', emp = 0.6 * clamp((t - 46.3) / 0.8) + 0.4 * clamp((t - 50.73) / 0.6);
    ctx.fillStyle = color > 0.5 ? mixCol('#8A855C', '#5E5B44', emp) : sep; ctx.fill(CNW); ctx.fillStyle = color > 0.5 ? mixCol('#8A855C', '#C9A227', clamp((t - 46.3) / 0.8)) : sep; ctx.fill(CNE);
    ctx.strokeStyle = '#3B2A14'; ctx.lineWidth = 4; ctx.stroke(CNW); ctx.stroke(CNE);
    // people: appear when Hu looks (34.27) and pile up in the east
    const pk = clamp((t - 34.27) / 0.8);
    if (pk > 0) { ctx.fillStyle = '#7A1F1F'; for (const d of CNDOTS) { const rr = d[2] ? 3 + Math.sqrt(d[2]) * 1.6 : 2.4; ctx.globalAlpha = kp * pk * 0.85; ctx.beginPath(); ctx.arc(d[0], d[1], rr, 0, 7); ctx.fill(); } ctx.globalAlpha = kp; }
    huLine(ctx, clamp((t - 32.07) / 0.9), '#C0392B', 9);
    // west: mountains + deserts, then the wall
    if (t > 40.6) { for (const [lo, la, d] of [[86, 31, 0], [92, 34, 0.15], [80, 35, 0.3]]) mountainIcon(ctx, ...cnP(lo, la), 1.0, pop(t - 40.7 - d) * popOut(53.0 - t)); }
    if (t > 41.4) { for (const [lo, la, d] of [[83, 39.5, 0], [102, 41.5, 0.15]]) duneIcon(ctx, ...cnP(lo, la), 1.0, pop(t - 41.52 - d) * popOut(53.0 - t)); }
    if (t > 41.9) { const a = cnP(...HU_A), b = cnP(...HU_B); for (let i = 0; i <= 6; i++) { const u = i / 6; brickWall(ctx, lerp(a[0], b[0], u), lerp(a[1], b[1], u) + 20, 70, 44, pop(t - 41.96 - i * 0.06) * popOut(53.0 - t)); } }
    ctx.restore();
    stamp(ctx, '1935', 540, 300, t, 27.3, { size: 110, color: '#7A1F1F', rot: -6, until: 36.9 });
    chip(ctx, 'HU HUANYONG · GEOGRAPHER', 540, 420, win(t, 29.5, 33.9), { size: 36 });
    chip(ctx, 'WHERE DO PEOPLE LIVE?', 540, 420, win(t, 34.0, 36.9), { size: 40 });
    if (t > 35.9 && t < 37.0) styledText(ctx, '?!', 760, 560, 130, { k: pop(t - 36.0) * popOut(36.95 - t), fill: C.yellow, stroke: C.goldDark, rot: 8 });
    person(ctx, 'hu', 230, 1560, 330, { k: win(t, 28.4, 36.9) * kp });
    // colour map: east vs west
    chip(ctx, 'FLAT & WET', ...cnP(116, 31), win(t, 38.69, 44.6), { size: 34 });
    chip(ctx, 'MOUNTAINS', ...cnP(86, 27.5), win(t, 40.7, 44.6), { size: 30 }); chip(ctx, 'DESERTS', ...cnP(92, 44), win(t, 41.52, 44.6), { size: 30 });
    person(ctx, 'hu_point', 230, 1560, 330, { k: win(t, 37.1, 44.6) * kp });
    chip(ctx, 'THE WALL STILL HOLDS', 540, 330, win(t, 44.85, 46.2), { size: 44 });
    odometer(ctx, t, 46.46, 1.0, 0, 94, v => `${Math.round(v)}%`, ...cnP(115, 34), 120, { k: t < 52.9 ? 1 : popOut(53.1 - t) });
    odometer(ctx, t, 47.2, 0.8, 0, 6, v => `${Math.round(v)}%`, ...cnP(88, 37), 96, { k: t < 52.9 ? 1 : popOut(53.1 - t), fill: '#E8E2C8' });
    chip(ctx, '1.4 BILLION PEOPLE', 540, 330, win(t, 47.86, 50.6), { size: 44 });
    chip(ctx, 'MORE THAN HALF THE LAND: ALMOST EMPTY', 540, 330, win(t, 50.73, 53.0), { size: 34, stroke: C.red });
  }
  // ===== 53.3–66.15: rock & sand vs ice — Canada
  if (t > 53.2) {
    if (!NAP) NAP = { can: naPath('can'), usa: naPath('usa'), strip: naPath('strip') };
    const k = clamp((t - 53.3) / 0.3);
    ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = C.ocean; ctx.fillRect(0, 0, W, H); ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H);
    const ice = clamp((t - 55.91) / 0.6);
    ctx.fillStyle = '#8A855C'; ctx.fill(NAP.usa); ctx.fillStyle = mixCol('#8A855C', '#DCEFF5', ice * (1 - 0.35 * clamp((t - 61.67) / 0.6))); ctx.fill(NAP.can, 'evenodd');
    ctx.strokeStyle = C.coast; ctx.lineWidth = 2.5; ctx.stroke(NAP.usa); ctx.stroke(NAP.can);
    const sk = clamp((t - 61.67) / 0.5); if (sk > 0) { ctx.fillStyle = `rgba(255,201,77,${0.9 * sk})`; ctx.fill(NAP.strip, 'evenodd'); ctx.strokeStyle = `rgba(255,236,170,${sk})`; ctx.lineWidth = 3; ctx.stroke(NAP.strip); }
    ctx.restore();
    const M = camMatrix(NA), pt = (lo, la) => { const q = M.transformPoint(new DOMPoint(lo, -mercY(la))); return [q.x, q.y]; };
    chip(ctx, 'CHINA: ROCK & SAND', 540, 330, win(t, 53.6, 55.8), { size: 44 });
    kinetic(ctx, 'CANADA: ICE', 330, win(t, 55.91, 57.6), 96, -3, '#BFE6F5');
    goldLabel(ctx, 'CANADA', ...pt(-100, 61), 64, win(t, 56.0, 66.0)); goldLabel(ctx, 'UNITED STATES', ...pt(-99, 39.5), 46, win(t, 58.87, 66.0));
    chip(ctx, 'BIGGER THAN THE ENTIRE US', 540, 330, win(t, 57.83, 60.0), { size: 42 });
    kinetic(ctx, '2 OUT OF 3 CANADIANS', 300, win(t, 60.34, 63.7), 78);
    chip(ctx, 'WITHIN ~60 MILES OF THE US BORDER', 540, 420, win(t, 61.67, 63.7), { size: 34 });
    person(ctx, 'canada', 200, 1560, 300, { k: win(t, 56.0, 63.7) });
    if (t > 63.7) { const kc = clamp((t - 63.75) / 0.3); dim(ctx, 0.74 * kc); title(ctx, '95% OF US\nON 10% OF THE LAND', 520, pop(t - 63.8), 100); person(ctx, 'hu_point', 540, 1560, 340, { k: pop(t - 64.05) }); }
  }
  flash(ctx, clamp((t - 5.4) / 0.35)); flash(ctx, clamp((t - 37.05) / 0.35));
}
function mixCol(a, b, u) { const pa = [1, 3, 5].map(i => parseInt(a.substr(i, 2), 16)), pb = [1, 3, 5].map(i => parseInt(b.substr(i, 2), 16)); return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * clamp(u)).toString(16).padStart(2, '0')).join(''); }
const QUESTION = 'WOULD YOU LIVE ON THE\nEMPTY SIDE OF EARTH? 👇';
const CAPTIONS = [
  [0.0, 1.55, 'Earth at night…'], [1.55, 3.0, 'feels like humans…'], [3.0, 5.0, '…filled the whole planet'],
  [5.25, 6.05, 'In reality…'], [6.05, 7.8, '95% of humans'], [7.8, 9.5, 'all 8 billion of us…'], [9.5, 11.4, '…on about 10% of the land'],
  [11.6, 13.7, 'How empty is the rest?'], [13.7, 15.5, 'All 8 billion of us'], [15.5, 17.75, 'could squeeze into LA'], [17.75, 19.9, 'tighter than a concert front row'], [19.9, 21.8, 'and leave the planet empty'],
  [21.95, 23.65, 'Not out of room…'], [23.65, 24.8, "it's because most of Earth…"], [24.8, 26.7, 'is blocked by invisible walls'],
  [26.85, 28.35, 'Back in 1935…'], [28.35, 30.25, 'geographer Hu Huanyong'], [30.25, 31.3, 'found one of them'], [31.3, 33.8, 'one diagonal line across China'], [33.8, 35.2, 'to see where people lived'], [35.2, 36.9, 'the result: striking'],
  [37.1, 39.45, 'everyone packed onto the flat, wet east'], [39.45, 41.9, 'mountains and dry deserts…'], [41.9, 43.2, '…walled off the west'],
  [43.45, 45.0, 'Nearly a century later…'], [45.0, 46.2, 'the wall still holds'], [46.2, 49.0, "94% of China's 1.4 billion"], [49.0, 50.6, 'live east of his line'], [50.6, 53.1, 'more than half the country: almost empty'],
  [53.35, 55.8, "China's wall: rock and sand"], [55.8, 57.6, "Canada's: ICE"], [57.6, 59.95, 'bigger than the entire US'], [59.95, 61.6, 'yet 2 out of 3 Canadians'], [61.6, 63.7, 'live within 60 miles of the US border'],
];
function drawText(ctx, t) { for (const [t0, t1, txt] of CAPTIONS) { const k = t0 === 0 ? (t < t1 ? 1 : 0) * popOut(t1 - t, 0.18) : win(t, t0, t1, .22, .16); if (k > 0) styledText(ctx, txt, W / 2, CAPTION.y + 80, CAPTION.size, { k, shadow: CAPTION.shadow, maxW: 1000 }); } }
function vignette(ctx) { const g = ctx.createRadialGradient(W / 2, H * .45, H * .35, W / 2, H * .5, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.42)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function renderAt(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  scene(ctx, t); vignette(ctx); if (t < 63.75) drawText(ctx, t);
  if (t > 60.0) { const y = t < 63.75 ? 1430 : lerp(1430, 870, easeIO((t - 63.75) / 0.45)); styledText(ctx, QUESTION, W / 2, y, 56, { k: pop(t - 60.0), fill: C.yellow, stroke: C.goldDark, rot: -2 }); }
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
