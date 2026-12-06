// ================================================================== Why Canada borders Denmark: the Whisky War (9:16)
function darkBg(ctx, a = '#0B1A24', b = '#16303B') { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function rays(ctx, t, col = 'rgba(244,208,63,0.10)', cx = W / 2, cy = 820) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 0.15); ctx.fillStyle = col; for (let i = 0; i < 14; i++) { ctx.rotate(Math.PI / 7); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-90, -1500); ctx.lineTo(90, -1500); ctx.closePath(); ctx.fill(); } ctx.restore(); }
function poleFlag(ctx, iso, x, y, s, k, t, lift = 1) {   // a flag on a pole stuck into the ground at (x, y); lift 0..1 raises it up the pole
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = '#5A5A5A'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -150); ctx.stroke();
  const fy = -150 + (1 - lift) * 90, fw = 96, fh = 62; ctx.beginPath(); for (let i = 0; i <= 16; i++) { const u = i / 16; ctx.lineTo(3 + u * fw, fy + Math.sin(u * 5 - t * 4) * 5 * u); } for (let i = 16; i >= 0; i--) { const u = i / 16; ctx.lineTo(3 + u * fw, fy + fh + Math.sin(u * 5 - t * 4) * 5 * u); } ctx.closePath();
  ctx.save(); ctx.clip(); ISO_FLAG[iso](ctx, 3, fy - 8, fw, fh + 16); ctx.restore(); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
function bottleIcon(ctx, x, y, s, k, glass, label, txt, rot = 0) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * k, s * k); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.lineJoin = 'round';
  ctx.fillStyle = glass; ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(-22, -76); ctx.quadraticCurveTo(-22, -96, -9, -104); ctx.lineTo(-9, -132); ctx.lineTo(9, -132); ctx.lineTo(9, -104); ctx.quadraticCurveTo(22, -96, 22, -76); ctx.lineTo(22, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#7A4A26'; ctx.fillRect(-12, -144, 24, 14); ctx.strokeRect(-12, -144, 24, 14); ctx.fillStyle = label; ctx.fillRect(-22, -62, 44, 34); ctx.strokeRect(-22, -62, 44, 34);
  setFont(ctx, 'Montserrat', 13); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, -44); ctx.restore(); }
const SCHNAPPS = ['#BFE3D0', '#C8102E', 'DK'], WHISKY = ['#B0661E', '#1E1E22', 'CA'];
function helicopter(ctx, x, y, s, t, k = 1, flip = false) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k * (flip ? -1 : 1), s * k); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.lineJoin = 'round';
  ctx.fillStyle = '#C8102E'; ctx.beginPath(); ctx.moveTo(-40, -10); ctx.lineTo(-170, -30); ctx.lineTo(-170, -10); ctx.lineTo(-40, 14); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 0, 80, 46, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#BFE6F5'; ctx.beginPath(); ctx.moveTo(30, -36); ctx.quadraticCurveTo(78, -20, 78, 4); ctx.lineTo(30, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FFF'; ctx.fillRect(-60, -6, 80, 12); ctx.strokeStyle = '#333'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-60, 62); ctx.lineTo(60, 62); ctx.moveTo(-36, 46); ctx.lineTo(-40, 62); ctx.moveTo(36, 46); ctx.lineTo(40, 62); ctx.stroke();
  ctx.fillStyle = '#333'; ctx.fillRect(-6, -62, 12, 18); const b = Math.cos(t * 40) * 170; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-b, -64); ctx.lineTo(b, -64); ctx.stroke();
  ctx.save(); ctx.translate(-170, -22); ctx.rotate(t * 30); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(26, 0); ctx.stroke(); ctx.restore(); ctx.restore(); }
function lineTo2(ctx, pts, k, col, w, dash) {   // draw a polyline progressively (pts in screen coords); returns the pen position
  if (k <= 0) return pts[0]; let tot = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; } const L = tot * clamp(k);
  let end = pts[0]; const path = () => { ctx.beginPath(); ctx.moveTo(...pts[0]); let acc = 0; for (let i = 1; i < pts.length; i++) { const d = seg[i - 1]; if (acc + d >= L) { const u = (L - acc) / d; end = [lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)]; ctx.lineTo(...end); return; } ctx.lineTo(...pts[i]); acc += d; end = pts[i]; } };
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash); ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = w + 6; path(); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = w; path(); ctx.stroke(); ctx.restore(); return end; }
function iconX(ctx, e, x, y, s, k, kx) { emo(ctx, e, x, y, s, k); if (kx > 0) redX(ctx, x, y, s * 1.1, kx); }

// ------------------------------------------------------------------ polar map (pre-projected: 1 unit = 1° from the pole), turned so north is up
const LON0 = -45;
function pj(lon, lat) { const r = 90 - lat, a = (lon - LON0) * Math.PI / 180; return [r * Math.sin(a), r * Math.cos(a)]; }
const PPC = {};
function polarPath(key) { if (PPC[key]) return PPC[key]; const p = new Path2D(); for (const r of GEO[key]) { for (let i = 0; i < r.length; i += 2) i ? p.lineTo(r[i], r[i + 1]) : p.moveTo(r[i], r[i + 1]); p.closePath(); } return (PPC[key] = p); }
function rotFor(lon) { const a = (lon - LON0) * Math.PI / 180; return -Math.PI / 2 - Math.atan2(-Math.cos(a), -Math.sin(a)); }
const ctr = (px, py, s, sx = W / 2, sy = 820, rot = 0) => { const cs = Math.cos(rot), sn = Math.sin(rot); return { x: sx - (px * cs - py * sn) * s, y: sy - (px * sn + py * cs) * s, s, rot }; };
function pmMix(a, b, u) { const e = easeIO(u); return { x: lerp(a.x, b.x, e), y: lerp(a.y, b.y, e), s: Math.exp(lerp(Math.log(a.s), Math.log(b.s), e)), rot: lerp(a.rot || 0, b.rot || 0, e) }; }
const mp = (c, x, y) => { const r = c.rot || 0, cs = Math.cos(r), sn = Math.sin(r); return [c.x + (x * cs - y * sn) * c.s, c.y + (x * sn + y * cs) * c.s]; };
const ml = (c, lon, lat) => mp(c, ...pj(lon, lat));
const cMat = c => new DOMMatrix().translate(c.x, c.y).rotate((c.rot || 0) * 180 / Math.PI).scale(c.s, c.s);
const HL = { can: '#F4D03F', usa: '#9B5DE5', grl: '#E63946' };
function polarMap(ctx, c, o = {}) {
  ctx.fillStyle = C.ocean; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = 0.7; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  const m = cMat(c), land = new Path2D(); land.addPath(polarPath(c.s >= 90 ? 'nares' : 'arctic'), m);
  ctx.save(); ctx.translate(6, 9); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fill(land, 'evenodd'); ctx.restore(); ctx.save(); ctx.strokeStyle = 'rgba(44,106,120,0.6)'; ctx.lineWidth = 12; ctx.stroke(land); ctx.restore();
  ctx.fillStyle = C.land; ctx.fill(land, 'evenodd'); ctx.save(); ctx.clip(land, 'evenodd'); ctx.globalAlpha = 0.85; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  for (const key of ['usa', 'can', 'grl']) { const a = (o.hl && o.hl[key]) || 0; if (a <= 0) continue; const p = new Path2D(); p.addPath(polarPath(key), m); ctx.save(); if (c.s >= 90) ctx.clip(land, 'evenodd'); ctx.globalAlpha = 0.7 * a; ctx.fillStyle = HL[key]; ctx.fill(p, 'evenodd'); ctx.restore(); }
  ctx.strokeStyle = C.coast; ctx.lineWidth = 2.2; ctx.stroke(land);
}
const NA = ctr(...pj(-88, 56), 21, 540, 830, rotFor(-88)), NA2 = ctr(...pj(-78, 62), 17, 540, 800, rotFor(-80)), HANS = ctr(...pj(-66.45, 80.83), 210, 540, 820, rotFor(-66.5));

// ------------------------------------------------------------------ Hans Island, side view: a bare rock between two far-off coasts
const SEA_Y = 1020, ROCK_Y = 950, RO = 80;   // waterline; where people stand on the rock
function rockScene(ctx, t, o = {}) {
  let g = ctx.createLinearGradient(0, 0, 0, SEA_Y); g.addColorStop(0, '#8FC6E0'); g.addColorStop(1, '#E3F4FB'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, SEA_Y);
  ctx.save(); ctx.translate(0, RO); for (const sd of [-1, 1]) { const x0 = sd < 0 ? -20 : W + 20; ctx.fillStyle = '#9AA9B4'; ctx.strokeStyle = '#6F7F8A'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0, SEA_Y); ctx.lineTo(x0, 700); ctx.lineTo(x0 - sd * 110, 716); ctx.lineTo(x0 - sd * 180, 800); ctx.lineTo(x0 - sd * 230, SEA_Y); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#F4FBFF'; ctx.beginPath(); ctx.moveTo(x0, 700); ctx.lineTo(x0 - sd * 110, 716); ctx.lineTo(x0 - sd * 84, 730); ctx.lineTo(x0, 726); ctx.closePath(); ctx.fill(); }
  if (o.coasts !== false) { chip(ctx, 'CANADA', 95, 690, 1, { size: 24 }); chip(ctx, 'GREENLAND', W - 105, 690, 1, { size: 24 }); } ctx.restore();
  g = ctx.createLinearGradient(0, SEA_Y, 0, H); g.addColorStop(0, '#2C7A8C'); g.addColorStop(1, '#123B52'); ctx.fillStyle = g; ctx.fillRect(0, SEA_Y, W, H - SEA_Y);
  const r = rnd(4); ctx.fillStyle = 'rgba(244,251,255,0.9)'; for (let i = 0; i < 9; i++) { const x = (r() * W * 1.2 + t * (10 + r() * 14)) % (W + 200) - 100, y = SEA_Y + 70 + r() * 700, w = 50 + r() * 90; ctx.beginPath(); ctx.ellipse(x, y, w, w * 0.18, 0, 0, 7); ctx.fill(); }
  ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 3; for (let i = 0; i < 9; i++) { ctx.beginPath(); for (let x = 0; x <= W; x += 30) ctx.lineTo(x, SEA_Y + 40 + i * 100 + Math.sin(x * 0.02 + t * 2 + i) * 5); ctx.stroke(); }
  ctx.save(); ctx.translate(0, RO); const rock = new Path2D(); rock.moveTo(150, 1010); rock.lineTo(230, 920); rock.lineTo(340, 880); rock.lineTo(470, 862); rock.lineTo(610, 866); rock.lineTo(750, 890); rock.lineTo(860, 935); rock.lineTo(930, 1010); rock.closePath();
  ctx.fillStyle = '#7B7368'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.fill(rock); ctx.stroke(rock); ctx.fillStyle = '#F4FBFF'; ctx.beginPath(); ctx.moveTo(340, 880); ctx.lineTo(470, 862); ctx.lineTo(610, 866); ctx.lineTo(560, 880); ctx.lineTo(450, 878); ctx.closePath(); ctx.fill();
  if (o.split > 0) { const k = clamp(o.split); ctx.save(); ctx.clip(rock); ctx.globalAlpha = 0.45 * k; ctx.fillStyle = '#D52B1E'; ctx.fillRect(150, 840, 390, 200); ctx.fillStyle = '#E8E8E8'; ctx.fillRect(540, 840, 400, 200); ctx.restore();
    ctx.save(); ctx.setLineDash([18, 12]); ctx.strokeStyle = C.yellow; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(540, 830); ctx.lineTo(540, 830 + 190 * k); ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
function straitTop(ctx, t, o = {}) {   // top-down schematic of Nares Strait: Ellesmere left, Greenland right, the rock in the middle
  ctx.fillStyle = C.ocean; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = 0.7; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  const coast = (sd) => { const p = new Path2D(), xb = sd < 0 ? -40 : W + 40; p.moveTo(xb, -40); for (let y = -40; y <= H + 40; y += 60) { const x = W / 2 + sd * (230 + 50 * Math.sin(y * 0.006 + sd) + 24 * Math.sin(y * 0.027)); p.lineTo(x, y); } p.lineTo(xb, H + 40); p.closePath(); return p; };
  for (const sd of [-1, 1]) { const p = coast(sd); ctx.save(); ctx.translate(6, 9); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fill(p); ctx.restore(); ctx.fillStyle = C.land; ctx.fill(p); ctx.save(); ctx.clip(p); ctx.globalAlpha = 0.85; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); if (o.hl) { ctx.globalAlpha = 0.45; ctx.fillStyle = sd < 0 ? HL.can : HL.grl; ctx.fillRect(0, 0, W, H); } ctx.restore(); ctx.strokeStyle = C.coast; ctx.lineWidth = 3; ctx.stroke(p); }
  const lk = o.labels ?? 1; chip(ctx, 'ELLESMERE', 150, 560, lk, { size: 26 }); chip(ctx, 'CANADA', 150, 612, lk, { size: 22, bg: '#B3121B', stroke: '#FFF' });
  chip(ctx, 'GREENLAND', W - 150, 560, lk, { size: 26 }); chip(ctx, 'DENMARK', W - 150, 612, lk, { size: 22, bg: '#C8102E', stroke: '#FFF' });
  const rx = W / 2, ry = 820; ctx.save(); ctx.translate(rx, ry); ctx.fillStyle = '#7B7368'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, 0, 62, 44, -0.3, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
  if (o.line > 0) lineTo2(ctx, [[rx, H + 20], [rx - 14, 1500], [rx + 10, 1150], [rx, 870]], o.line, C.yellow, 8, [20, 12]);
  if (o.resume > 0) lineTo2(ctx, [[rx, 772], [rx + 10, 500], [rx - 8, 250], [rx, -20]], o.resume, C.yellow, 8, [20, 12]);
  if (o.split > 0) { ctx.save(); ctx.strokeStyle = '#FFF'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(rx - 12, ry - 46); ctx.lineTo(rx - 12 + 24 * o.split, ry - 46 + 92 * o.split); ctx.stroke(); ctx.restore(); }
}
function lawnScene(ctx, t, fx) {   // the analogy: two back gardens and a fence that keeps moving
  let g = ctx.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#7EC8E3'); g.addColorStop(1, '#D8F0F8'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 1000);
  ctx.fillStyle = 'rgba(255,255,255,0.9)'; for (const [x0, y, s] of [[200, 220, 1], [760, 330, 0.8]]) { const x = (x0 + t * 14) % (W + 300) - 150; ctx.beginPath(); ctx.ellipse(x, y, 90 * s, 34 * s, 0, 0, 7); ctx.ellipse(x + 60 * s, y - 20 * s, 60 * s, 34 * s, 0, 0, 7); ctx.fill(); }
  const house = (x, col, roof) => { ctx.save(); ctx.translate(x, 1000); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.fillStyle = col; ctx.fillRect(-150, -230, 300, 230); ctx.strokeRect(-150, -230, 300, 230); ctx.fillStyle = roof; ctx.beginPath(); ctx.moveTo(-180, -226); ctx.lineTo(0, -380); ctx.lineTo(180, -226); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FFD86B'; ctx.fillRect(-110, -180, 70, 60); ctx.strokeRect(-110, -180, 70, 60); ctx.fillStyle = '#5A3A1E'; ctx.fillRect(30, -130, 70, 130); ctx.strokeRect(30, -130, 70, 130); ctx.restore(); };
  house(150, '#E9D9B4', '#B3121B'); house(W - 150, '#DCE6F0', '#C8102E');
  ctx.fillStyle = '#5BA34A'; ctx.fillRect(0, 1000, W, H - 1000); ctx.fillStyle = '#4C8F3D'; for (let y = 1040; y < H; y += 90) for (let x = (y / 90 % 2) * 60; x < W; x += 120) ctx.fillRect(x, y, 50, 8);
  // the fence, running away from us
  ctx.save(); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillStyle = '#C89A64'; const posts = []; for (let i = 0; i < 9; i++) { const y = 1000 + i * 100, s = 0.9 + i * 0.2; posts.push([fx, y, s]); } ctx.lineWidth = 10; ctx.strokeStyle = '#8A6238'; for (const f of [0.45, 0.8]) { ctx.beginPath(); posts.forEach(([x, y, s], i) => i ? ctx.lineTo(x, y - 120 * s * f) : ctx.moveTo(x, y - 120 * s * f)); ctx.stroke(); } ctx.strokeStyle = C.ink; ctx.lineWidth = 4;
  for (let i = 0; i < 9; i++) { const y = 1000 + i * 100, s = 0.9 + i * 0.2, x = fx; ctx.beginPath(); ctx.moveTo(x - 14 * s, y); ctx.lineTo(x - 14 * s, y - 120 * s); ctx.lineTo(x, y - 140 * s); ctx.lineTo(x + 14 * s, y - 120 * s); ctx.lineTo(x + 14 * s, y); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  ctx.restore(); }
function signTable(ctx, t) { ctx.fillStyle = '#6B3A1A'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.fillRect(60, 1080, 960, 70); ctx.strokeRect(60, 1080, 960, 70); ctx.fillStyle = '#4E2A12'; ctx.fillRect(110, 1150, 860, 220); ctx.strokeRect(110, 1150, 860, 220); }

// ------------------------------------------------------------------ scenes (storyboard = voiceover clock)
function sMap(ctx, t) {   // 0–17.0 Canada's one neighbour… and the second one on a rock
  const c = t < 4.1 ? pmMix(ctr(...pj(-88, 56), 19, 540, 830, rotFor(-88)), NA, t / 4) : t < 7.0 ? NA : t < 11.2 ? pmMix(NA, NA2, (t - 7.0) / 1.0) : pmMix(NA2, HANS, (t - 11.2) / 1.5);
  polarMap(ctx, c, { hl: { can: c.s > 60 ? 0 : 1, usa: clamp((t - 2.81) / 0.3) * (t < 9.0 ? 1 : 1 - clamp((t - 9.0) / 0.5)), grl: clamp((t - 7.97) / 0.3) * (c.s > 60 ? 0 : 1) } });
  if (t < 11.2) {   // the continent
    const lk = popOut(11.0 - t); chip(ctx, 'CANADA', ...ml(c, -105, 61), pop(t - 0.1) * lk, { size: 38, stroke: C.yellow });
    if (t > 2.8) chip(ctx, 'USA', 540, 990, pop(t - 2.81) * popOut(9.0 - t), { size: 38 });
    if (t < 4.2) kinetic(ctx, '1 LAND NEIGHBOUR', 230, pop(t - 0.98) * popOut(4.2 - t, 0.1), 80);
    if (t > 1.85 && t < 4.0) { const u = easeIO((t - 1.88) / 1.2), [x, y] = ml(c, -97, lerp(53, 46.5, u)); emo(ctx, '🚶', x, y - 30 + Math.abs(Math.sin(t * 12)) * -8, 80, pop(t - 1.88)); }
    person(ctx, 'ca', 210, 1330, 230, { k: pop(t - 0.2) * popOut(11.0 - t), sq: 0.015 * Math.sin(t * 5) });
    person(ctx, 'us', 870, 1330, 230, { k: pop(t - 2.85) * popOut(9.0 - t), flip: true, sq: 0.015 * Math.sin(t * 5 + 1) });
    if (t > 3.2 && t < 4.3) emo(ctx, '🤝', 540, 1150, 90, pop(t - 3.25) * popOut(4.25 - t));
    stamp(ctx, 'EXCEPT…', 540, 230, t, 4.21, { size: 76, rot: -6, bg: 'rgba(255,255,255,0.95)', until: 5.1 });
    if (t > 5.1 && t < 6.57) stamp(ctx, '2022', 540, 230, t, 5.24, { size: 110, rot: -6, bg: 'rgba(255,255,255,0.95)', color: '#1E9E57' });
    if (t > 6.57 && t < 9.0) odometer(ctx, t, 6.57, 0.5, 1, 2, (v, u) => (u < 1 ? 1 : 2) + ' LAND NEIGHBOURS', 540, 230, 80);
    // Denmark: a silhouette first, then the reveal
    if (t > 6.9) { const rv = clamp((t - 7.97) / 0.3), kk = pop(t - 6.95) * popOut(11.0 - t); silhouette(ctx, g => person(g, 'dk', 870, 1330, 230, { k: kk, flip: true, sq: 0.015 * Math.sin(t * 5 + 2) }), rv);
      if (t > 7.97) { chip(ctx, 'DENMARK', 870, 960, pop(t - 8.0) * popOut(11.0 - t), { size: 36, bg: '#C8102E', stroke: '#FFF' }); const [gx, gy] = ml(c, -41, 73); chip(ctx, 'GREENLAND', gx, gy, pop(t - 8.1) * popOut(11.0 - t), { size: 30 }); } }
    if (t > 9.0) { const [ex, ey] = [540, 300]; chip(ctx, 'IN EUROPE?', ex, ey, pop(t - 9.12) * popOut(10.0 - t), { size: 48 }); if (t < 10.0) redX(ctx, ex, ey, 110, clamp((t - 9.6) / 0.3));
      if (t > 10.0) { const [gx, gy] = ml(c, -41, 72); chip(ctx, 'ACROSS GREENLAND?', 540, 300, pop(t - 10.03) * popOut(11.1 - t), { size: 44 }); redX(ctx, gx, gy, 150, clamp((t - 10.52) / 0.3) * popOut(11.1 - t)); } }
    return; }
  // the zoom lands on Nares Strait and one bare rock
  const [hx, hy] = ml(c, -66.45, 80.83); ctx.save(); ctx.fillStyle = '#7B7368'; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(hx, hy, 3 + 9 * clamp((c.s - 60) / 150), 2 + 6 * clamp((c.s - 60) / 150), -0.4, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); if (t > 12.1) ring(ctx, hx, hy, 46, t, C.yellow);
  if (t > 11.8) { chip(ctx, 'ELLESMERE · CANADA', ...ml(c, -74, 80.9), pop(t - 11.85), { size: 28, bg: '#B3121B', stroke: '#FFF' }); chip(ctx, 'GREENLAND · DENMARK', ...ml(c, -60.5, 80.2), pop(t - 12.0), { size: 28, bg: '#C8102E', stroke: '#FFF' }); }
  chip(ctx, 'ONE BARE ROCK 🪨', hx, hy - 130, pop(t - 12.17) * popOut(13.5 - t), { size: 40 });
  if (t > 13.5) { chip(ctx, 'HANS ISLAND', hx, hy - 130, pop(t - 13.57), { size: 46, stroke: C.yellow }); }
  if (t > 14.7) { odometer(ctx, t, 14.74, 0.6, 0, 0.5, (v, u) => u < 1 ? v.toFixed(2) + ' SQ MI' : '½ SQ MILE', 540, 230, 86); chip(ctx, '1.3 KM²', 540, 330, pop(t - 15.3), { size: 36 }); }
  if (t > 15.85) { iconX(ctx, '🏠', 420, hy + 190, 90, pop(t - 15.9), pop(t - 16.1)); iconX(ctx, '🧍', 660, hy + 190, 90, pop(t - 16.1), pop(t - 16.3)); chip(ctx, 'POPULATION: 0', 540, hy + 320, pop(t - 16.35), { size: 38 }); }
}
function s4(ctx, t) {   // 17.0–23.68 1973: a sea border that skips the rock
  straitTop(ctx, t, { line: clamp((t - 19.0) / 1.5), hl: true });
  stamp(ctx, '1973', 540, 230, t, 17.2, { size: 110, rot: -6, bg: 'rgba(255,255,255,0.95)', color: '#1F3C88', until: 19.4 });
  person(ctx, 'ca', 170, 1330, 210, { k: pop(t - 18.4), sq: 0.015 * Math.sin(t * 5) }); person(ctx, 'dk', 910, 1330, 210, { k: pop(t - 18.58), flip: true, sq: 0.015 * Math.sin(t * 5 + 1) });
  chip(ctx, 'SEA BORDER', 540, 1300, win(t, 19.53, 21.1), { size: 36, stroke: C.yellow });
  if (t > 20.6) { sarrow(ctx, 760, 1000, 600, 880, clamp((t - 20.7) / 0.4), C.white, 9); chip(ctx, 'STOPS HERE', 790, 1050, pop(t - 20.75) * popOut(22.2 - t), { size: 30 }); }
  stamp(ctx, 'SKIPPED IT', 540, 230, t, 21.27, { size: 84, rot: -6, bg: 'rgba(255,255,255,0.95)' });
  if (t > 21.7) styledText(ctx, '?', 540, 700, 110, { k: pop(t - 21.72), fill: C.yellow, stroke: C.goldDark });
  bubble(ctx, 250, 930, 'MINE!', 46, [-40, 120], pop(t - 22.34)); bubble(ctx, 830, 930, 'MINE!', 46, [40, 120], pop(t - 22.68));
}
function sRock(ctx, t) {   // 23.68–39.19 1984: the minister, the soldiers, flags and bottles for decades
  rockScene(ctx, t, { coasts: t < 26.9 });
  stamp(ctx, '1984', 540, 230, t, 24.16, { size: 120, rot: -6, bg: 'rgba(255,255,255,0.95)', color: '#C8102E', until: 25.9 });
  // the helicopter: in 25.4–26.9, sits, leaves 29.9–31.0
  const hx = t < 26.9 ? lerp(W + 260, 760, easeOut((t - 25.4) / 1.5)) : t < 29.9 ? 760 : lerp(760, -320, easeIn((t - 29.9) / 1.1)), hy = t < 26.9 ? lerp(380, ROCK_Y - 50, easeOut((t - 25.4) / 1.5)) : t < 29.9 ? ROCK_Y - 50 : lerp(ROCK_Y - 50, 300, easeIn((t - 29.9) / 1.1));
  if (t > 25.4 && t < 31.1 && t < 34.73) helicopter(ctx, hx, hy, 1.05, t);
  if (t < 34.73) chip(ctx, 'DANISH MINISTER', 760, 470, win(t, 25.55, 27.1), { size: 32, bg: '#C8102E', stroke: '#FFF' });
  // flags: Danish 27.84–31.66 then Canadian; after 34.73 they keep swapping
  let iso = null, lift = 1, fk = 1;
  if (t < 34.73) { if (t > 27.84 && t < 31.66) { iso = 'dnk'; fk = pop(t - 27.84); lift = 1 - clamp((t - 31.3) / 0.36); } else if (t >= 31.66) { iso = 'can'; fk = 1; lift = easeOut((t - 31.81) / 0.45); } }
  else { const sw = [[36.79, 'dnk'], [37.9, 'can']]; iso = 'can'; for (const [a, i] of sw) if (t > a) { iso = i; } lift = 1; }
  if (iso) poleFlag(ctx, iso, 480, ROCK_Y + 6, 1.6, fk, t, lift);
  // bottles: schnapps 29.12, whisky 33.94, then more on every "bottle"
  const BOT = [[29.12, SCHNAPPS, 420], [33.94, WHISKY, 660], [37.29, SCHNAPPS, 370], [38.34, WHISKY, 710]]; BOT.forEach(([a, b, x], i) => { if (t > a) bottleIcon(ctx, x, ROCK_Y + 12 + (i > 1 ? 10 : 0), 0.95, pop(t - a), ...b, i % 2 ? 0.12 : -0.1); });
  if (t < 34.73) { chip(ctx, 'DANISH SCHNAPPS', 330, 470, win(t, 29.15, 30.4), { size: 32 }); chip(ctx, 'CANADIAN WHISKY', 750, 470, win(t, 33.97, 34.73, 0.32, 0.01), { size: 32 }); }
  // people: the minister by the helicopter, the soldier from the left; both stay for the standoff
  if (t > 26.9) person(ctx, 'dk_min', 770, ROCK_Y + 8, 290, { k: pop(t - 27.0) * (t < 34.73 ? popOut(29.95 - t) : 1), flip: true, sq: 0.015 * Math.sin(t * 5) });
  if (t > 30.5) person(ctx, 'ca_sold', 310, ROCK_Y + 8, 290, { k: pop(t - 30.54), sq: 0.015 * Math.sin(t * 5 + 1) });
  if (t > 34.73) { person(ctx, 'dk_min', 770, ROCK_Y + 8, 290, { k: pop(t - 34.8), flip: true, sq: 0.015 * Math.sin(t * 5) });
    odometer(ctx, t, 35.0, 3.9, 1984, 2021, (v) => String(Math.round(v)), 540, 230, 120); chip(ctx, 'FOR DECADES', 540, 350, pop(t - 35.91), { size: 40, stroke: C.yellow });
    [[36.79, 'FLAG!', 260], [37.29, 'BOTTLE!', 820], [37.9, 'FLAG!', 260], [38.34, 'BOTTLE!', 820]].forEach(([a, w, x], i) => { const k = win(t, a, (i < 3 ? [37.29, 37.9, 38.34][i] : 39.2), 0.25, 0.12); if (k > 0) kinetic(ctx, w, 470 + (i % 2) * 40, k, 74); }); }
}
function sFence(ctx, t) {   // 39.19–43.86 the analogy
  const fx = 540 - 90 * easeIO((t - 40.72) / 0.5) + 170 * easeIO((t - 43.07) / 0.5); lawnScene(ctx, t, fx);
  chip(ctx, 'LIKE NEIGHBOURS…', 540, 200, pop(t - 39.3), { size: 44 });
  person(ctx, 'ca', 230, 1340, 220, { k: pop(t - 39.6), sq: 0.015 * Math.sin(t * 5) }); person(ctx, 'dk', 850, 1340, 220, { k: pop(t - 39.75), flip: true, sq: 0.015 * Math.sin(t * 5 + 1) });
  if (t > 40.2) { emo(ctx, '😤', 300, 940, 70, pop(t - 40.2) * popOut(41.4 - t)); emo(ctx, '😤', 780, 940, 70, pop(t - 40.3) * popOut(41.4 - t)); }
  if (t > 40.72 && t < 41.5) sarrow(ctx, 620, 880, 470, 880, clamp((t - 40.72) / 0.35), C.yellow, 10);
  if (t > 41.4) { bottleIcon(ctx, fx - 70, 1310, 0.9, pop(t - 41.45), ...WHISKY, -0.1); bottleIcon(ctx, fx + 70, 1310, 0.9, pop(t - 42.32), ...SCHNAPPS, 0.1); }
  if (t > 42.1) chip(ctx, 'A NICE DRINK 🍾', 540, 330, pop(t - 42.05), { size: 40, stroke: C.yellow });
  if (t > 43.07) sarrow(ctx, 470, 880, 700, 880, clamp((t - 43.07) / 0.35), C.yellow, 10);
}
function s8(ctx, t) {   // 43.86–50.65 2022: split in two, a brand-new border
  if (t < 47.6) { rockScene(ctx, t, { split: clamp((t - 46.22) / 0.6), coasts: false });
    stamp(ctx, '2022', 540, 230, t, 44.55, { size: 120, rot: -6, bg: 'rgba(255,255,255,0.95)', color: '#1E9E57', until: 46.1 });
    person(ctx, 'ca_sold', 290, ROCK_Y + 8, 270, { k: pop(t - 44.0) }); person(ctx, 'dk_min', 790, ROCK_Y + 8, 270, { k: pop(t - 44.1), flip: true });
    if (t > 46.1) { emo(ctx, '✂️', 540, 840 + 150 * clamp((t - 46.22) / 0.6), 90, pop(t - 46.15)); kinetic(ctx, 'SPLIT IN TWO', 260, pop(t - 46.3), 96); }
    if (t > 46.95) { poleFlag(ctx, 'can', 400, ROCK_Y + 10, 1.4, pop(t - 47.06), t); poleFlag(ctx, 'dnk', 610, ROCK_Y + 10, 1.4, pop(t - 47.12), t); }
    return; }
  straitTop(ctx, t, { line: 1, resume: 1, split: clamp((t - 47.7) / 0.5), hl: true });
  ring(ctx, 540, 820, 86, t, C.yellow); chip(ctx, 'BRAND-NEW BORDER', 540, 1000, pop(t - 47.75), { size: 40, stroke: C.yellow });
  if (t > 48.9) { odometer(ctx, t, 49.01, 0.8, 0, 0.75, (v, u) => u < 1 ? v.toFixed(2) + ' MI' : '¾ MILE', 540, 230, 110); chip(ctx, '≈ 1.2 KM', 540, 350, pop(t - 49.7), { size: 40 }); }
  person(ctx, 'ca', 170, 1330, 210, { k: pop(t - 47.7) }); person(ctx, 'dk', 910, 1330, 210, { k: pop(t - 47.8), flip: true }); emo(ctx, '🤝', 540, 1180, 90, pop(t - 48.3));
}
function s9(ctx, t) {   // 50.65–end the signing: one last swap
  darkBg(ctx, '#1F5FA8', '#0D2F5A'); rays(ctx, t, 'rgba(255,255,255,0.05)', W / 2, 700);
  chip(ctx, 'THE SIGNING · 2022', 540, 230, pop(t - 50.75), { size: 46 });
  person(ctx, 'ca_talk', 250, 1110, 250, { k: pop(t - 50.8), sq: 0.015 * Math.sin(t * 5) }); person(ctx, 'dk', 830, 1110, 250, { k: pop(t - 50.95), flip: true, sq: 0.015 * Math.sin(t * 5 + 1) });
  signTable(ctx, t); scrollDoc(ctx, 540, 1000, 0.5, pop(t - 51.1), 'AGREEMENT', { rot: -3 });
  // the bottles cross the table in an arc
  const u = easeIO((t - 51.87) / 0.8), arc = Math.sin(u * Math.PI) * 260;
  bottleIcon(ctx, lerp(380, 700, u), 1084 - arc, 0.9, pop(t - 51.2), ...WHISKY, u * 6.28); bottleIcon(ctx, lerp(700, 380, u), 1084 - arc * 0.8, 0.9, pop(t - 51.3), ...SCHNAPPS, -u * 6.28);
  if (t > 51.87 && t < 52.7) chip(ctx, 'SWAP!', 540, 640, pop(t - 51.9), { size: 50, stroke: C.yellow });
  if (t > 52.6) { emo(ctx, '🥂', 540, 640, 120, pop(t - 52.68)); stamp(ctx, 'ONE LAST TIME', 540, 420, t, 52.93, { size: 70, rot: -6, bg: 'rgba(255,255,255,0.95)', color: '#1E9E57' }); }
}
const END = 54.0, QT = 53.6;
const CUTS = [17.0, 23.68, 39.19, 43.86, 47.6, 50.65];
function scene(ctx, t) {
  if (t < 17.0) sMap(ctx, t); else if (t < 23.68) s4(ctx, t); else if (t < 39.19) sRock(ctx, t); else if (t < 43.86) sFence(ctx, t); else if (t < 50.65) s8(ctx, t); else s9(ctx, t);
  for (const tc of CUTS) { const d = t - tc; if (d > -0.12 && d < 0.12) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(d) / 0.12; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  flash(ctx, clamp((t - 7.97) / 0.3)); flash(ctx, clamp((t - 27.84) / 0.3)); flash(ctx, clamp((t - 46.22) / 0.3)); flash(ctx, clamp((t - 52.68) / 0.3), '#FFF2B0');
  if (t > END) { const kc = clamp((t - END) / 0.3); dim(ctx, 0.85 * kc); title(ctx, 'THE WHISKY WAR', 450, pop(t - END - 0.05), 112);
    bottleIcon(ctx, 470, 640, 0.8, pop(t - END - 0.15), ...WHISKY, -0.15); bottleIcon(ctx, 610, 640, 0.8, pop(t - END - 0.2), ...SCHNAPPS, 0.15);
    if (window.TIKTOK) { const kc2 = pop(t - END - 0.2); chip(ctx, 'EVERY BORDER HAS A STORY', W / 2, 1180, kc2, { size: 44 }); styledText(ctx, 'SEARCH: ATLASLY', W / 2, 1290, 64, { k: kc2 * (1 + 0.04 * Math.sin(t * 8)), fill: C.yellow, stroke: C.goldDark, rot: -2 }); }
    else { [['ca_sold', 300], ['dk_min', 780]].forEach(([n, x], i) => person(ctx, n, x, 1360, 240, { k: pop(t - END - 0.2 - i * 0.08), flip: i === 1 })); } }
}
const QUESTION = 'WHISKY OR SCHNAPPS:\nWHO WON? 👇';
const CAPTIONS = [
  [0.0, 1.0, 'Canada only has'], [1.0, 1.85, 'one neighbour'], [1.85, 2.7, 'you can walk to'], [2.7, 3.9, 'the United States'],
  [4.15, 4.95, 'Except…'], [4.95, 6.2, 'since 2022'], [6.2, 7.25, 'Canada ALSO has'], [7.25, 7.9, 'a land border'], [7.9, 8.9, 'with Denmark'],
  [9.07, 9.95, 'Not in Europe'], [9.95, 11.15, 'Not across Greenland'], [11.15, 12.15, 'It runs across'], [12.15, 12.75, 'one bare rock'], [12.75, 13.5, 'between them'], [13.5, 14.65, 'called Hans Island'], [14.65, 15.8, 'Half a square mile'], [15.8, 16.9, 'Nobody lives there'],
  [17.05, 18.2, 'In 1973'], [18.2, 18.95, 'the two countries'], [18.95, 19.85, 'drew a sea border'], [19.85, 20.6, 'up the strait'], [20.6, 21.2, 'and simply'], [21.2, 22.25, 'skipped the rock'], [22.25, 23.6, 'Neither would give it up'],
  [23.73, 25.1, 'So in 1984'], [25.1, 25.85, 'a Danish minister'], [25.85, 27.1, 'flew in by helicopter'], [27.1, 28.45, 'planted a Danish flag'], [28.45, 29.05, 'and left a bottle'], [29.05, 29.85, 'of schnapps'],
  [29.85, 30.85, 'Then Canadian soldiers'], [30.85, 31.75, 'showed up, put up'], [31.75, 32.85, 'a Canadian flag'], [32.85, 33.5, 'and left a bottle'], [33.5, 34.65, 'of Canadian whisky'],
  [34.78, 35.85, 'And that went on'], [35.85, 36.7, 'for DECADES'], [36.7, 37.85, 'Flag, bottle.'], [37.85, 39.0, 'Flag, bottle.'],
  [39.24, 40.15, "It's like two neighbours"], [40.15, 41.05, 'fighting over a fence'], [41.05, 41.95, 'by leaving each other'], [41.95, 42.55, 'a nice drink'], [42.55, 43.0, 'every time'], [43.0, 43.7, 'they move it'],
  [43.92, 45.45, 'Then in 2022'], [45.45, 46.15, 'they finally'], [46.15, 46.9, 'split the island'], [46.9, 47.6, 'in two'], [47.6, 48.75, 'A brand-new border'], [48.75, 49.6, 'about three quarters'], [49.6, 50.5, 'of a mile long'],
  [50.71, 51.7, 'And at the signing'], [51.7, 52.6, 'they swapped bottles'], [52.6, 53.6, 'one last time'],
];
const CAP_Y = 1440;
function drawText(ctx, t) { for (const [t0, t1, txt] of CAPTIONS) { const k = t0 === 0 ? (t < t1 ? 1 : 0) * popOut(t1 - t, 0.18) : win(t, t0, t1, .22, .16); if (k > 0) styledText(ctx, txt, W / 2, CAP_Y, CAPTION.size, { k, shadow: CAPTION.shadow, maxW: 960 }); } }
function vignette(ctx) { const g = ctx.createRadialGradient(W / 2, H * .45, H * .35, W / 2, H * .5, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.42)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function renderAt(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  scene(ctx, t); vignette(ctx); if (t < QT) drawText(ctx, t);
  if (t > QT) { const y = t < END ? 1440 : lerp(1440, 860, easeIO((t - END) / 0.45)); styledText(ctx, QUESTION, W / 2, y, 70, { k: pop(t - QT), fill: C.yellow, stroke: C.goldDark, rot: -2, maxW: 1000 }); }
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
