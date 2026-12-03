// ================================================================== Who owns the North Pole? (9:16)
function darkBg(ctx, a = '#0B1A24', b = '#16303B') { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function rays(ctx, t, col = 'rgba(244,208,63,0.10)', cx = W / 2, cy = 820) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 0.15); ctx.fillStyle = col; for (let i = 0; i < 14; i++) { ctx.rotate(Math.PI / 7); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-90, -1500); ctx.lineTo(90, -1500); ctx.closePath(); ctx.fill(); } ctx.restore(); }
function snowBg(ctx, t, a = '#0B1E3A', b = '#24506A') {   // winter night with falling snow
  darkBg(ctx, a, b); const r = rnd(5); ctx.fillStyle = 'rgba(255,255,255,0.85)';
  for (let i = 0; i < 80; i++) { const x0 = r() * W, y0 = r() * H, sp = 50 + r() * 70, rr = 2 + r() * 5; const x = (x0 + Math.sin(t * 0.9 + i) * 24 + W) % W, y = (y0 + t * sp) % H; ctx.globalAlpha = 0.5 + 0.5 * (rr / 7); ctx.beginPath(); ctx.arc(x, y, rr, 0, 7); ctx.fill(); }
  ctx.globalAlpha = 1; }
function snowGround(ctx, y) { ctx.save(); const g = ctx.createLinearGradient(0, y - 40, 0, H); g.addColorStop(0, '#DCEAF3'); g.addColorStop(0.18, '#9DB8CC'); g.addColorStop(1, '#4E6E86'); ctx.fillStyle = g; ctx.strokeStyle = '#F4FAFD'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, y + 30); ctx.quadraticCurveTo(270, y - 40, 540, y); ctx.quadraticCurveTo(810, y + 40, W, y - 10); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
function northPole(ctx, x, y, h, k = 1, sign = true) {   // the striped candy-cane pole with a gold ball and a NORTH POLE sign
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); const w = h * 0.075;
  ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.beginPath(); ctx.ellipse(0, 0, w * 2.6, w * 0.7, 0, 0, 7); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.rect(-w / 2, -h, w, h); ctx.clip(); ctx.fillStyle = '#FFF'; ctx.fillRect(-w / 2, -h, w, h); ctx.fillStyle = '#D7263D';
  for (let yy = -h - w * 2; yy < w * 2; yy += w * 1.6) { ctx.beginPath(); ctx.moveTo(-w, yy); ctx.lineTo(w, yy - w * 0.9); ctx.lineTo(w, yy - w * 0.3); ctx.lineTo(-w, yy + w * 0.6); ctx.closePath(); ctx.fill(); } ctx.restore();
  ctx.strokeStyle = C.ink; ctx.lineWidth = Math.max(3, h * 0.008); ctx.strokeRect(-w / 2, -h, w, h);
  ctx.fillStyle = '#F4D03F'; ctx.beginPath(); ctx.arc(0, -h - w * 0.55, w * 0.85, 0, 7); ctx.fill(); ctx.stroke();
  if (sign) { const sw = h * 0.5, sh = h * 0.14, sy = -h * 0.78; ctx.save(); ctx.translate(w / 2, sy); ctx.rotate(-0.05); ctx.fillStyle = '#7A4A26'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(sw, 0); ctx.lineTo(sw + sh * 0.45, sh / 2); ctx.lineTo(sw, sh); ctx.lineTo(0, sh); ctx.closePath(); ctx.fill(); ctx.stroke();
    setFont(ctx, 'Montserrat', sh * 0.5); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('NORTH POLE', sw / 2 + 6, sh / 2 + 2); ctx.restore(); }
  ctx.restore(); }
function envelope(ctx, x, y, w, k, rot = 0, lines = [], o = {}) {
  if (k <= 0.001) return; const h = w * 0.62; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = w * 0.05; ctx.shadowOffsetY = w * 0.02; ctx.fillStyle = '#FFFDF6'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.shadowColor = 'transparent';
  ctx.strokeStyle = C.ink; ctx.lineWidth = Math.max(2, w * 0.012); ctx.strokeRect(-w / 2, -h / 2, w, h);
  if (!lines.length) { ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(0, h * 0.08); ctx.lineTo(w / 2, -h / 2); ctx.stroke(); }
  ctx.fillStyle = '#D7263D'; ctx.fillRect(w / 2 - w * 0.2, -h / 2 + w * 0.05, w * 0.14, w * 0.16); ctx.strokeRect(w / 2 - w * 0.2, -h / 2 + w * 0.05, w * 0.14, w * 0.16);
  if (lines.length) { ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; lines.forEach((ln, i) => { const [txt, col, sz] = Array.isArray(ln) ? ln : [ln, C.ink, 0.07]; setFont(ctx, 'Montserrat', w * sz); ctx.fillStyle = col; ctx.fillText(txt, -w * 0.38, -h * 0.12 + i * w * 0.095); }); }
  ctx.restore(); }
function workshop(ctx, x, y, s, k = 1) {   // Santa's little house: red walls, snowy roof, glowing window, a tiny candy-cane pole
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.lineJoin = 'round';
  ctx.fillStyle = '#B3121B'; ctx.fillRect(-80, -90, 160, 90); ctx.strokeRect(-80, -90, 160, 90);
  ctx.fillStyle = '#F4F7FA'; ctx.beginPath(); ctx.moveTo(-104, -86); ctx.lineTo(0, -170); ctx.lineTo(104, -86); ctx.quadraticCurveTo(60, -70, 30, -84); ctx.quadraticCurveTo(0, -72, -30, -84); ctx.quadraticCurveTo(-70, -70, -104, -86); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FFD86B'; ctx.fillRect(-58, -64, 40, 36); ctx.strokeRect(-58, -64, 40, 36); ctx.fillStyle = '#5A3A1E'; ctx.fillRect(18, -60, 40, 60); ctx.strokeRect(18, -60, 40, 60);
  ctx.fillStyle = '#5A3A1E'; ctx.fillRect(44, -168, 24, 46); ctx.strokeRect(44, -168, 24, 46); ctx.restore(); }
function claimFlag(ctx, iso, x, y, s, k, t) {   // a little flag stuck in something (roof, ice)
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = '#555'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -90); ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.rect(2, -90, 62, 40); ctx.clip(); ISO_FLAG[iso](ctx, 2, -90, 62, 40); ctx.restore(); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.strokeRect(2, -90, 62, 40); ctx.restore(); }

// ------------------------------------------------------------------ polar map (pre-projected: 1 unit = 1° from the pole, Greenland down)
const PPC = {};
function polarPath(key) { if (PPC[key]) return PPC[key]; const p = new Path2D(); for (const r of GEO[key]) { for (let i = 0; i < r.length; i += 2) i ? p.lineTo(r[i], r[i + 1]) : p.moveTo(r[i], r[i + 1]); p.closePath(); } return (PPC[key] = p); }
const PM = { x: 540, y: 800, s: 25 };
function pmMix(a, b, u) { const e = easeIO(u); return { x: lerp(a.x, b.x, e), y: lerp(a.y, b.y, e), s: Math.exp(lerp(Math.log(a.s), Math.log(b.s), e)) }; }
const mp = (c, x, y) => [c.x + x * c.s, c.y + y * c.s];
function polarMap(ctx, c, o = {}) {
  ctx.fillStyle = C.ocean; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = 0.7; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.10)'; ctx.lineWidth = 2; ctx.setLineDash([10, 12]); for (const r of [10, 20, 30, 40]) { ctx.beginPath(); ctx.arc(c.x, c.y, r * c.s, 0, 7); ctx.stroke(); }
  for (let a = 0; a < 12; a++) { ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(c.x + Math.cos(a * Math.PI / 6) * 2000, c.y + Math.sin(a * Math.PI / 6) * 2000); ctx.stroke(); } ctx.restore();
  const m = new DOMMatrix().translate(c.x, c.y).scale(c.s, c.s), land = new Path2D(); land.addPath(polarPath('arctic'), m);
  ctx.save(); ctx.translate(7, 10); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fill(land, 'evenodd'); ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(44,106,120,0.6)'; ctx.lineWidth = 12; ctx.stroke(land); ctx.restore();
  ctx.fillStyle = C.land; ctx.fill(land, 'evenodd'); ctx.save(); ctx.clip(land, 'evenodd'); ctx.globalAlpha = 0.85; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  for (const [key, col] of [['rus', '#3D8BFF'], ['grl', '#E63946'], ['can', '#F4D03F']]) { const a = (o.hl && o.hl[key]) || 0; if (a <= 0) continue; const p = new Path2D(); p.addPath(polarPath(key), m); ctx.save(); ctx.globalAlpha = 0.72 * a; ctx.fillStyle = col; ctx.fill(p, 'evenodd'); ctx.restore(); }
  ctx.strokeStyle = C.coast; ctx.lineWidth = 2.2; ctx.stroke(land);
  // sea ice cap over the pole
  if (o.ice !== 0) { const g = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, 7 * c.s); g.addColorStop(0, 'rgba(240,250,255,0.55)'); g.addColorStop(1, 'rgba(240,250,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(c.x, c.y, 7 * c.s, 0, 7); ctx.fill(); }
}
// claim zones (schematic, after the 2014 / 2015-2021 / 2019 UN submissions): each overlaps the pole
const ZONES = {
  dnk: { col: '#E63946', pts: [[-4, 7.2], [2, 6.4], [7, 2], [8.5, -4], [6, -9], [0, -10], [-4.5, -7], [-5, 1]] },
  can: { col: '#F4D03F', pts: [[-10, 6], [-4, 8], [1.5, 3], [2, -3], [-1, -6.5], [-6.5, -4.5], [-10.5, 1]] },
  rus: { col: '#3D8BFF', pts: [[-9, -12.5], [10, -12.5], [10.5, -6], [5, 2.5], [0.5, 4.8], [-3.5, 3], [-8, -2]] },
};
function zone(ctx, c, key, k, t) {
  if (k <= 0) return; const z = ZONES[key], cxz = z.pts.reduce((a, p) => a + p[0], 0) / z.pts.length, cyz = z.pts.reduce((a, p) => a + p[1], 0) / z.pts.length, e = easeOut(k);
  ctx.save(); ctx.beginPath(); z.pts.forEach(([x, y], i) => { const [sx, sy] = mp(c, lerp(cxz, x, e), lerp(cyz, y, e)); i ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy); }); ctx.closePath();
  ctx.globalAlpha = 0.34; ctx.fillStyle = z.col; ctx.fill(); ctx.globalAlpha = 1; ctx.setLineDash([16, 10]); ctx.lineDashOffset = -t * 40; ctx.strokeStyle = z.col; ctx.lineWidth = 7; ctx.stroke(); ctx.restore(); }
const RIDGE = [[-1.31, -14.0], [-1.16, -9.43], [-1.0, -4.5], [-1.25, 0], [-1.5, 3], [-1.67, 5.45]];
function ridge(ctx, c, k, t) {   // the Lomonosov Ridge as a little mountain chain
  if (k <= 0) return; const pts = RIDGE.map(([x, y]) => mp(c, x, y)); let tot = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; }
  const L = tot * clamp(k); ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 22; const path = () => { ctx.beginPath(); let acc = 0; ctx.moveTo(...pts[0]); for (let i = 1; i < pts.length; i++) { const d = seg[i - 1]; if (acc + d >= L) { const u = (L - acc) / d; ctx.lineTo(lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)); break; } ctx.lineTo(...pts[i]); acc += d; } };
  path(); ctx.stroke(); ctx.strokeStyle = '#C9A227'; ctx.lineWidth = 12; path(); ctx.stroke();
  // peaks along the drawn part
  let acc = 0, idx = 0; for (let dd = 18; dd < L; dd += 34) { while (idx < seg.length - 1 && acc + seg[idx] < dd) { acc += seg[idx]; idx++; } const u = (dd - acc) / seg[idx], px = lerp(pts[idx][0], pts[idx + 1][0], u), py = lerp(pts[idx][1], pts[idx + 1][1], u), hh = 22 + 6 * Math.sin(dd * 0.7);
    ctx.fillStyle = '#E9D9B4'; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px - 14, py + 6); ctx.lineTo(px + (dd % 68 > 34 ? 18 : -18), py - hh + 14); ctx.lineTo(px + 14, py + 6); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  ctx.restore(); }

// ------------------------------------------------------------------ sea cross-section (surface at world y 0, sea floor at FLOOR)
const FLOOR = 1700;
function subm(ctx, x, y, s, t, lights = 0) {   // the little research submarine (yellow, with a porthole and a claw)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (lights > 0) { const g = ctx.createRadialGradient(40, 40, 10, 60, 160, 260); g.addColorStop(0, `rgba(255,244,190,${0.45 * lights})`); g.addColorStop(1, 'rgba(255,244,190,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(40, 20); ctx.lineTo(-60, 300); ctx.lineTo(200, 300); ctx.closePath(); ctx.fill(); }
  ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.fillStyle = '#F2B830'; ctx.beginPath(); ctx.ellipse(0, 0, 90, 52, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#E39A1E'; ctx.fillRect(-26, -78, 46, 32); ctx.strokeRect(-26, -78, 46, 32);
  ctx.fillStyle = '#BFE6F5'; ctx.beginPath(); ctx.arc(38, -6, 20, 0, 7); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.translate(-96, 0); ctx.rotate(t * 14); ctx.fillStyle = '#9AA3A8'; for (let i = 0; i < 3; i++) { ctx.rotate(Math.PI * 2 / 3); ctx.beginPath(); ctx.ellipse(0, -14, 6, 15, 0, 0, 7); ctx.fill(); ctx.stroke(); } ctx.restore();
  ctx.strokeStyle = '#555'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(56, 34); ctx.lineTo(86, 70); ctx.stroke(); ctx.restore(); }
function titaniumFlag(ctx, x, y, s, k, t) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s * k); const g = ctx.createLinearGradient(-6, 0, 6, 0); g.addColorStop(0, '#8E979C'); g.addColorStop(0.5, '#F1F4F6'); g.addColorStop(1, '#7C858A'); ctx.fillStyle = g; ctx.strokeStyle = C.ink; ctx.lineWidth = 3;
  ctx.fillRect(-6, -230, 12, 230); ctx.strokeRect(-6, -230, 12, 230); ctx.beginPath(); ctx.arc(0, -236, 10, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
  if (k >= 1) { ctx.save(); ctx.translate(x + 6 * s, y - 226 * s); ctx.scale(s, s); const fw = 150, fh = 100; ctx.beginPath(); for (let i = 0; i <= 20; i++) { const u = i / 20; ctx.lineTo(u * fw, Math.sin(u * 5 + t * 3) * 6 * u); } for (let i = 20; i >= 0; i--) { const u = i / 20; ctx.lineTo(u * fw, fh + Math.sin(u * 5 + t * 3) * 6 * u); } ctx.closePath();
    ctx.save(); ctx.clip(); ISO_FLAG.rus(ctx, 0, -10, fw, fh + 20); const sh = ctx.createLinearGradient(0, 0, fw, 0); sh.addColorStop(0, 'rgba(255,255,255,0.3)'); sh.addColorStop(1, 'rgba(0,0,0,0.15)'); ctx.fillStyle = sh; ctx.fillRect(0, -10, fw, fh + 20); ctx.restore(); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); } }
function seaColumn(ctx, t, cam, o = {}) {
  const sy = wy => cam.top + wy * cam.sc, sY = sy(0), fY = sy(FLOOR);
  let g = ctx.createLinearGradient(0, 0, 0, Math.max(10, sY)); g.addColorStop(0, '#9CD3EA'); g.addColorStop(1, '#E3F4FB'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, sY));
  g = ctx.createLinearGradient(0, sY, 0, fY); g.addColorStop(0, '#2C7A8C'); g.addColorStop(0.35, '#164B66'); g.addColorStop(1, '#061322'); ctx.fillStyle = g; ctx.fillRect(0, sY, W, fY - sY);
  ctx.save(); ctx.globalAlpha = 0.4; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, sY, W, fY - sY); ctx.restore();
  const r = rnd(9); ctx.fillStyle = 'rgba(200,240,255,0.35)'; for (let i = 0; i < 40; i++) { const x = r() * W, y0 = r(), sp = 0.04 + r() * 0.05, rr = 2 + r() * 4; const wy = ((y0 - t * sp) % 1 + 1) % 1 * FLOOR; const yy = sy(wy); if (yy > sY + 40 && yy < fY) { ctx.beginPath(); ctx.arc(x + Math.sin(t * 2 + i) * 6, yy, rr, 0, 7); ctx.fill(); } }
  // sea floor
  ctx.fillStyle = '#3B3426'; ctx.strokeStyle = '#1E1A12'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, fY + 20); for (let x = 0; x <= W; x += 60) ctx.lineTo(x, fY + Math.sin(x * 0.02) * 14 * cam.sc + 10); ctx.lineTo(W, H + 10); ctx.lineTo(0, H + 10); ctx.closePath(); ctx.fill(); ctx.stroke();
  // ice slab, bobbing
  const bob = Math.sin(t * 2.2) * 5 * (o.bob ?? 1), th = 70 * cam.sc + 18; ctx.save(); ctx.translate(0, bob); ctx.fillStyle = '#F4FBFF'; ctx.strokeStyle = '#7FB6CC'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-20, sY - th * 0.35);
  for (let x = -20; x <= W + 20; x += 90) ctx.lineTo(x, sY - th * 0.35 - (x % 180 ? 8 : 0)); for (let x = W + 20; x >= -20; x -= 60) ctx.lineTo(x, sY + th * 0.65 + (x % 120 ? 12 : -6) * cam.sc); ctx.closePath(); ctx.fill(); ctx.stroke();
  northPole(ctx, 540, sY - th * 0.3, 330 * Math.max(cam.sc, 0.45), 1); ctx.restore();
  return { sy, sY, fY }; }

// ------------------------------------------------------------------ scenes (storyboard = voiceover clock)
function s1(ctx, t) {   // 0–6.00 letters to the North Pole
  snowBg(ctx, t); snowGround(ctx, 1250); northPole(ctx, 540, 1255, 520, 1);
  person(ctx, 'santa', 830, 1330, 250, { k: 1, sq: 0.015 * Math.sin(t * 5) });
  for (let i = 0; i < 26; i++) { const t0 = 1.85 + i * 0.15, u = (t - t0) / 1.05; if (u <= 0 || u >= 1) continue; const sd = i % 2 ? 1 : -1, x0 = 540 + sd * (380 + (i * 37) % 160), y0 = 1950, e = easeIO(u);
    const x = lerp(x0, 560, e), y = lerp(y0, 760, e) - Math.sin(u * Math.PI) * 260; envelope(ctx, x, y, lerp(130, 40, e), 1, Math.sin(i + t * 4) * 0.3); }
  chip(ctx, 'DECEMBER 🎄', 540, 170, win(t, 0.39, 2.55), { size: 46 }); kinetic(ctx, 'MILLIONS OF LETTERS', 300, win(t, 0.99, 2.55), 78);
  if (t > 2.6) { const k = pop(t - 2.62); envelope(ctx, 540, 400, 600, k, -0.04, [['SANTA CLAUS', C.ink, 0.08], ['NORTH POLE', '#B3121B', 0.1]]); }
  stamp(ctx, '#1 ADDRESS ON EARTH', 540, 650, t, 4.07, { size: 52, rot: -6, bg: 'rgba(255,255,255,0.95)', color: '#1E9E57' });
}
function s2(ctx, t) {   // 6.00–8.74 nobody owns it
  const c = pmMix({ x: 540, y: 800, s: 70 }, PM, (t - 6.0) / 1.4); polarMap(ctx, c);
  northPole(ctx, c.x, c.y + 4, 150, 1, false); ring(ctx, c.x, c.y - 70, 110, t, C.white);
  chip(ctx, 'ONE PROBLEM…', 540, 200, pop(t - 6.66), { size: 50, stroke: C.yellow });
  stamp(ctx, 'NOBODY OWNS IT', 540, 470, t, 7.54, { size: 76, rot: -7, bg: 'rgba(255,255,255,0.95)' });
  [[-170, -40], [170, -60], [0, 150]].forEach(([dx, dy], i) => styledText(ctx, '?', c.x + dx, c.y + dy + wob(t, 1.2, 8, i), 110, { k: pop(t - 7.9 - i * 0.1), fill: C.yellow, stroke: C.goldDark }));
}
function colCam(t) {   // camera on the sea column across beats 3-5
  if (t < 12.0) return { sc: 0.95, top: 760 };
  if (t < 14.28) { const u = easeIO((t - 12.0) / 0.9); return { sc: lerp(0.95, 0.48, u), top: lerp(760, 470, u) }; }
  const d = subDepth(t); if (t < 21.2) { const u = easeIO((t - 14.28) / 1.2), sc = lerp(0.48, 1, u); const follow = 880 - d; return { sc, top: lerp(470, Math.max(1250 - FLOOR, Math.min(760, follow)), u) }; }
  const u = easeIO((t - 21.2) / 0.9); return { sc: lerp(1, 0.48, u), top: lerp(1250 - FLOOR, 470, u) }; }
function subDepth(t) { return lerp(-10, FLOOR - 150, easeIO((t - 16.25) / 2.6)); }
function s34(ctx, t) {   // 8.74–24.0 sea ice, the dive, the titanium flag
  const cam = colCam(t), { sy, sY, fY } = seaColumn(ctx, t, cam);
  if (t < 14.28) {
    chip(ctx, 'LAND?', 540, 170, pop(t - 9.45) * popOut(9.73 - t), { size: 54 }); stamp(ctx, 'NOT LAND', 540, 180, t, 9.73, { size: 70, rot: -6, bg: 'rgba(255,255,255,0.95)' });
    chip(ctx, 'FLOATING SEA ICE', 300, sY + 120, win(t, 10.55, 12.3), { size: 40, stroke: C.cyan });
    if (t > 12.7) { const x = 140; sarrow(ctx, x, sY + 30, x, fY - 20, clamp((t - 12.75) / 0.7), C.yellow, 12); sarrow(ctx, x, fY - 20, x, sY + 30, clamp((t - 12.75) / 0.7), C.yellow, 12);
      odometer(ctx, t, 12.79, 0.8, 0, 2, (v, u) => u < 1 ? v.toFixed(1) + ' MI' : '2+ MILES', 560, 900, 110); chip(ctx, '(4+ KM) DEEP', 560, 1030, pop(t - 13.55), { size: 40 }); }
    return; }
  // the dive
  stamp(ctx, '2007', 540, 210, t, 14.57, { size: 110, rot: -6, bg: 'rgba(255,255,255,0.95)', color: '#0039A6', until: 16.9 });
  if (t > 15.7 && t < 17.0) person(ctx, 'ru', 820, sY + 10, 230, { k: pop(t - 15.76) * popOut(17.0 - t) });
  if (t > 15.7 && t < 17.0) chip(ctx, 'RUSSIA', 820, sY - 420, pop(t - 15.8) * popOut(17.0 - t), { size: 40 });
  const d = subDepth(t), planted = clamp((t - 19.1) / 0.5); if (t > 16.2) subm(ctx, 470 + (t > 19 ? -40 * clamp((t - 19.6) / 1) : 0), sy(d), cam.sc * 0.9, t, clamp((d - 500) / 400));
  if (t > 17.15 && t < 21.3) { odometer(ctx, t, 17.17, 1.25, 0, 14000, (v, u) => (u < 1 ? Math.round(v / 100) * 100 : 14000).toLocaleString('en-US') + ' FT', 540, 220, 104, { k: popOut(21.3 - t) }); chip(ctx, 'ALMOST · 4.3 KM', 540, 330, pop(t - 18.45) * popOut(21.3 - t), { size: 38 }); }
  titaniumFlag(ctx, 600, fY + 14 * cam.sc, cam.sc, planted, t);
  if (t > 20.1 && t < 21.4) chip(ctx, 'TITANIUM FLAG 🇷🇺', 640, sy(FLOOR) - 360 * cam.sc, pop(t - 20.14) * popOut(21.35 - t), { size: 40 });
  if (t > 20.6 && t < 21.4) chip(ctx, 'SEA FLOOR', 300, fY + 90, pop(t - 20.64) * popOut(21.35 - t), { size: 38 });
  if (t > 21.6) { sarrow(ctx, 860, fY - 30, 860, sY + 80, clamp((t - 21.65) / 0.6), C.yellow, 12); chip(ctx, 'RIGHT UNDER THE POLE', 540, 230, pop(t - 21.9) * popOut(23.9 - t), { size: 44, stroke: C.yellow }); }
  if (t > 22.75) { dim(ctx, 0.35 * clamp((t - 22.8) / 0.3)); kinetic(ctx, 'WHY THE SEA FLOOR?', 760, pop(t - 22.82), 96); }
}
function s5rules(ctx, t) {   // 24.0–28.45 the shelf rule (blueprint cutaway)
  cutWorld(ctx, 1, 'blueprint', t); chip(ctx, 'THE RULES (UN LAW OF THE SEA)', 540, 150, pop(t - 24.1), { size: 36 }); const wv = Math.sin(t * 2) * 6;
  ctx.save(); ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(80,170,255,0.35)'; ctx.fillRect(0, 700 + wv, W, 640); ctx.strokeStyle = '#FFF'; ctx.lineWidth = 4; ctx.beginPath(); for (let x = 0; x <= W; x += 20) ctx.lineTo(x, 700 + Math.sin(x * 0.03 + t * 3) * 6); ctx.stroke();
  const ground = new Path2D(); ground.moveTo(0, 560); ground.lineTo(300, 560); ground.lineTo(340, 712); ground.lineTo(780, 820); ground.quadraticCurveTo(840, 840, 880, 1180); ground.lineTo(W, 1240); ground.lineTo(W, 1360); ground.lineTo(0, 1360); ground.closePath();
  ctx.fillStyle = '#0B3E73'; ctx.fill(ground); ctx.strokeStyle = '#FFF'; ctx.lineWidth = 6; ctx.stroke(ground);
  person(ctx, 'ca', 160, 566, 150, { k: pop(t - 24.3) }); chip(ctx, 'YOUR COUNTRY', 190, 262, pop(t - 24.9), { size: 30 });
  const sk = clamp((t - 25.4) / 1.3); if (sk > 0) { ctx.strokeStyle = C.gold; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(340, 712); ctx.lineTo(lerp(340, 780, sk), lerp(712, 820, sk)); if (sk >= 1) ctx.quadraticCurveTo(840, 840, 870, 1100); ctx.stroke(); chip(ctx, 'UNDERWATER SHELF', 600, 900, pop(t - 25.84), { size: 36, stroke: C.yellow }); }
  if (t > 26.2) sarrow(ctx, 420, 1010, 840, 1010, clamp((t - 26.2) / 0.5), C.yellow, 12);
  if (t > 27.2) { ctx.save(); ctx.clip(ground); ctx.globalAlpha = 0.5 * clamp((t - 27.2) / 0.3); ctx.fillStyle = C.gold; ctx.fillRect(300, 560, 600, 800); ctx.restore(); }
  ctx.restore(); stamp(ctx, 'YOURS', 640, 1180, t, 27.24, { size: 80, rot: -7, bg: 'rgba(255,255,255,0.95)', color: '#1E9E57' });
}
function s5map(ctx, t) {   // 28.45–34.80 the ridge from Russia to Greenland & Canada
  const c = pmMix({ x: 540, y: 700, s: 38 }, PM, (t - 28.45) / 1.2); polarMap(ctx, c, { hl: { rus: clamp((t - 32.4) / 0.3), grl: clamp((t - 33.34) / 0.3), can: clamp((t - 33.95) / 0.3) } });
  ridge(ctx, c, clamp((t - 28.65) / 2.9), t); northPole(ctx, c.x, c.y + 4, 120, 1, false); if (t > 30.1) ring(ctx, c.x, c.y - 50, 90, t);
  chip(ctx, 'UNDERWATER MOUNTAINS', 540, 200, win(t, 28.9, 30.6), { size: 40 });
  odometer(ctx, t, 30.66, 1.0, 0, 1100, (v, u) => (u < 1 ? Math.round(v / 10) * 10 : 1100).toLocaleString('en-US') + ' MILES', 540, 220, 100, { k: popOut(34.6 - t) }); chip(ctx, '≈ 1,800 KM', 540, 330, pop(t - 31.75) * popOut(34.6 - t), { size: 40 });
  const lab = (txt, x, y, t0) => chip(ctx, txt, x, y, pop(t - t0), { size: 40, stroke: C.yellow });
  lab('RUSSIA', 760, 420, 32.42); lab('GREENLAND', 760, 1250, 33.36); lab('CANADA', 250, 1130, 33.97);
}
function s6(ctx, t) {   // 34.80–41.80 three overlapping claims on Santa's workshop
  const c = PM, glow = t > 38.95 ? 0.5 + 0.5 * Math.sin(t * 7) : 0; polarMap(ctx, c, { hl: { grl: clamp((t - 35.0) / 0.3) * (1 - 0.4 * glow) } });
  ridge(ctx, c, 1, t); zone(ctx, c, 'dnk', clamp((t - 35.05) / 0.7), t); zone(ctx, c, 'can', clamp((t - 36.88) / 0.7), t); zone(ctx, c, 'rus', clamp((t - 38.15) / 0.7), t);
  if (glow) { ctx.save(); ctx.globalAlpha = 0.25 + 0.25 * glow; ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(c.x, c.y, 2.6 * c.s, 0, 7); ctx.fill(); ctx.restore(); }
  person(ctx, 'dk', 870, 1340, 230, { k: pop(t - 35.04), sq: 0.015 * Math.sin(t * 5) }); chip(ctx, 'DENMARK', 870, 930, pop(t - 35.1), { size: 36 }); chip(ctx, 'VIA GREENLAND', 870, 990, pop(t - 35.97), { size: 28, stroke: C.yellow });
  person(ctx, 'ca', 210, 1340, 230, { k: pop(t - 36.86), sq: 0.015 * Math.sin(t * 5 + 1) }); chip(ctx, 'CANADA', 210, 930, pop(t - 36.9), { size: 36 });
  person(ctx, 'ru', 200, 560, 210, { k: pop(t - 38.14), sq: 0.015 * Math.sin(t * 5 + 2) }); chip(ctx, 'RUSSIA', 200, 190, pop(t - 38.2), { size: 36 });
  stamp(ctx, 'ALL 3 OVERLAP', 700, 230, t, 38.99, { size: 64, rot: -6, bg: 'rgba(255,255,255,0.95)' });
  if (t > 40.4) { workshop(ctx, c.x, c.y + 20, 0.9, pop(t - 40.48)); ring(ctx, c.x, c.y - 40, 130, t); person(ctx, 'santa_worried', c.x + 120, c.y + 150, 120, { k: pop(t - 40.9) }); emo(ctx, '😬', c.x + 130, c.y - 120, 70, pop(t - 41.0)); }
}
function s7(ctx, t) {   // 41.80–50.18 H0H 0H0 and the citizenship
  snowBg(ctx, t, '#3A0A12', '#7A1F1F'); rays(ctx, t, 'rgba(255,255,255,0.05)', W / 2, 600); snowGround(ctx, 1280);
  person(ctx, 'ca_min', 280, 1350, 300, { k: pop(t - 41.9), sq: 0.015 * Math.sin(t * 5) }); chip(ctx, 'CANADA', 280, 850, pop(t - 41.95) * popOut(47.6 - t), { size: 38 });
  emo(ctx, '😏', 440, 760, 70, pop(t - 42.8) * popOut(44.4 - t));
  person(ctx, 'santa', 800, 1350, 300, { k: pop(t - 43.74), sq: 0.015 * Math.sin(t * 5 + 1) });
  const code = 'H0H 0H0', at = [45.37, 45.63, 46.1, 46.1, 46.32, 46.73, 46.97]; let n = 0; at.forEach(a => { if (t >= a) n++; });
  if (t > 44.45) envelope(ctx, 540, 450, 680, pop(t - 44.5), -0.03, [['SANTA CLAUS', C.ink, 0.075], ['NORTH POLE, CANADA', C.ink, 0.06], [code.slice(0, n) + (n < 7 && Math.sin(t * 12) > 0 ? '|' : ''), '#B3121B', 0.13]]);
  if (t > 44.5 && t < 45.3) chip(ctx, 'HIS OWN POSTAL CODE', 540, 760, pop(t - 44.5), { size: 38, stroke: C.yellow });
  if (t > 47.3) chip(ctx, 'MINISTER', 280, 850, pop(t - 47.68), { size: 36 });
  stamp(ctx, 'CANADIAN CITIZEN', 760, 770, t, 48.89, { size: 54, rot: -7, bg: 'rgba(255,255,255,0.95)', color: '#B3121B' });
  if (t > 49.3) emo(ctx, '🍁', 940, 690, 70, pop(t - 49.35));
}
function s8(ctx, t) {   // 50.18–54.02 the UN is still reviewing
  darkBg(ctx, '#1F5FA8', '#0D2F5A'); rays(ctx, t, 'rgba(255,255,255,0.05)', W / 2, 520);
  const k = pop(t - 50.3); ctx.save(); ctx.translate(540, 480); ctx.scale(k, k); ctx.strokeStyle = '#FFF'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, 0, 150, 0, 7); ctx.stroke(); ctx.lineWidth = 4; for (const r of [50, 100]) { ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke(); } for (let a = 0; a < 4; a++) { ctx.beginPath(); ctx.moveTo(Math.cos(a * Math.PI / 4) * 150, Math.sin(a * Math.PI / 4) * 150); ctx.lineTo(-Math.cos(a * Math.PI / 4) * 150, -Math.sin(a * Math.PI / 4) * 150); ctx.stroke(); } ctx.restore();
  chip(ctx, 'UNITED NATIONS', 540, 220, pop(t - 50.36), { size: 46 });
  ctx.fillStyle = '#6B3A1A'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.fillRect(80, 1180, 920, 60); ctx.strokeRect(80, 1180, 920, 60);
  [['rus', 290], ['dnk', 540], ['can', 790]].forEach(([iso, x], i) => { const kk = pop(t - 50.9 - i * 0.12); scrollDoc(ctx, x, 1030, 0.62, kk, 'CLAIM', { rot: (i - 1) * 5 }); if (kk > 0) { ctx.save(); ctx.translate(x, 1052); ctx.scale(kk, kk); ISO_FLAG[iso](ctx, -48, -32, 96, 64); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.strokeRect(-48, -32, 96, 64); ctx.restore(); } });
  if (t > 51.4) { const mx = 540 + Math.sin((t - 51.4) * 2.4) * 260; emo(ctx, '🔍', mx, 1000, 110, pop(t - 51.45)); chip(ctx, 'STILL REVIEWING…', 540, 760, pop(t - 51.5), { size: 44, stroke: C.yellow }); }
  for (let i = 0; i < 6; i++) { const u = (t - 52.5 - i * 0.22) / 0.7; if (u > 0 && u < 1) { ctx.save(); ctx.translate(lerp(880, 1200, u), lerp(700, 420, u)); ctx.rotate(u * 3); ctx.fillStyle = '#FFF'; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.fillRect(-45, -50, 90, 100); ctx.strokeRect(-45, -50, 90, 100); ctx.fillStyle = '#D7263D'; ctx.fillRect(-45, -50, 90, 24); ctx.restore(); } }
  stamp(ctx, 'DECADES ⏳', 540, 620, t, 53.04, { size: 84, rot: -6, bg: 'rgba(255,255,255,0.95)' });
}
function s9(ctx, t) {   // 54.02–end Santa: no passport needed, but a lawyer
  snowBg(ctx, t); snowGround(ctx, 1250); workshop(ctx, 560, 1150, 2.3, 1);
  [['rus', 440, 860], ['dnk', 560, 768], ['can', 680, 860]].forEach(([iso, x, y], i) => claimFlag(ctx, iso, x, y, 1.3, pop(t - 56.32 - i * 0.1), t));
  person(ctx, 'santa_pass', 210, 1360, 290, { k: pop(t - 54.1), sq: 0.015 * Math.sin(t * 5) });
  chip(ctx, 'PASSPORT?', 210, 800, win(t, 55.2, 57.95), { size: 40 }); stamp(ctx, 'NOT NEEDED', 210, 880, t, 55.55, { size: 44, rot: -8, bg: 'rgba(255,255,255,0.95)', color: '#1E9E57', until: 57.95 });
  if (t > 56.3) ring(ctx, 560, 900, 190, t);
  person(ctx, 'lawyer', 880, 1360, 270, { k: pop(t - 57.0), flip: true, sq: 0.015 * Math.sin(t * 5 + 1) }); emo(ctx, '⚖️', 880, 830, 90, pop(t - 57.15));
}
const END = 57.95, QT = 57.55;
const CUTS = [6.0, 8.74, 24.0, 28.45, 41.8, 50.18, 54.02];
function scene(ctx, t) {
  if (t < 6.0) s1(ctx, t); else if (t < 8.74) s2(ctx, t); else if (t < 24.0) s34(ctx, t); else if (t < 28.45) s5rules(ctx, t); else if (t < 34.8) s5map(ctx, t);
  else if (t < 41.8) s6(ctx, t); else if (t < 50.18) s7(ctx, t); else if (t < 54.02) s8(ctx, t); else s9(ctx, t);
  for (const tc of CUTS) { const d = t - tc; if (d > -0.12 && d < 0.12) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(d) / 0.12; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  flash(ctx, clamp((t - 7.54) / 0.3)); flash(ctx, clamp((t - 19.12) / 0.3), '#FFF2B0'); flash(ctx, clamp((t - 38.99) / 0.3)); flash(ctx, clamp((t - 48.89) / 0.3), '#FFE0E0');
  if (t > END) { const kc = clamp((t - END) / 0.3); dim(ctx, 0.85 * kc); title(ctx, 'THE NORTH POLE', 450, pop(t - END - 0.05), 116);
    if (window.TIKTOK) { const kc2 = pop(t - END - 0.2); chip(ctx, 'EVERY BORDER HAS A STORY', W / 2, 1180, kc2, { size: 44 }); styledText(ctx, 'SEARCH: ATLASLY', W / 2, 1290, 64, { k: kc2 * (1 + 0.04 * Math.sin(t * 8)), fill: C.yellow, stroke: C.goldDark, rot: -2 }); }
    else { [['ru', 180], ['dk', 900], ['ca', 400], ['santa_worried', 660]].forEach(([n, x], i) => person(ctx, n, x, 1360, n === 'santa_worried' ? 240 : 210, { k: pop(t - END - 0.2 - i * 0.08) })); } }
}
const QUESTION = 'WHICH COUNTRY SHOULD\nGET SANTA? 👇';
const CAPTIONS = [
  [0.0, 0.95, 'Every December'], [0.95, 2.4, 'millions of kids mail a letter'], [2.4, 3.5, 'to the North Pole'], [3.5, 5.75, 'the most famous address on Earth'],
  [6.05, 7.4, "There's just one problem"], [7.4, 8.6, 'NOBODY owns it'],
  [8.8, 10.3, "The North Pole isn't land"], [10.3, 11.55, "It's floating sea ice"], [11.55, 12.6, 'on top of an ocean'], [12.6, 14.15, 'more than 2 miles deep'],
  [14.35, 15.6, 'But in 2007'], [15.6, 17.1, 'Russia sent a submarine'], [17.1, 18.75, 'almost 14,000 feet down'], [18.75, 20.45, 'and planted a titanium flag'], [20.45, 21.35, 'on the sea floor'], [21.35, 22.6, 'right under the pole'],
  [22.75, 23.75, 'Why the sea floor?'], [23.75, 24.7, 'Because the rules say'], [24.7, 26.1, "if your country's underwater shelf"], [26.1, 27.1, 'reaches that far'], [27.1, 28.4, 'the bottom can be yours'],
  [28.4, 29.45, 'And a mountain range'], [29.45, 30.55, 'runs right under the pole'], [30.55, 32.1, '1,100 miles long'], [32.1, 33.25, 'from Russia all the way'], [33.25, 34.65, 'to Greenland and Canada'],
  [34.85, 35.8, 'So Denmark claimed it'], [35.8, 36.55, 'through Greenland'], [36.55, 37.95, 'Then Canada claimed it too'], [37.95, 39.6, 'All 3 claims overlap'], [39.6, 41.65, "right on top of Santa's workshop"],
  [41.85, 43.4, 'Canada even made it personal'], [43.4, 45.25, 'It gave Santa his own postal code'], [45.25, 47.4, 'H0H 0H0'], [47.4, 48.38, 'and a government minister'], [48.38, 50.0, 'declared him a Canadian citizen'],
  [50.25, 51.4, 'The United Nations'], [51.4, 52.45, 'is still reviewing the claims'], [52.45, 53.9, 'It could take DECADES'],
  [54.08, 55.95, "So Santa doesn't need a passport"], [55.95, 57.55, 'but his house might need a lawyer'],
];
const CAP_Y = 1440;
function drawText(ctx, t) { for (const [t0, t1, txt] of CAPTIONS) { const k = t0 === 0 ? (t < t1 ? 1 : 0) * popOut(t1 - t, 0.18) : win(t, t0, t1, .22, .16); if (k > 0) styledText(ctx, txt, W / 2, CAP_Y, CAPTION.size, { k, shadow: CAPTION.shadow, maxW: 960 }); } }
function vignette(ctx) { const g = ctx.createRadialGradient(W / 2, H * .45, H * .35, W / 2, H * .5, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.42)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function renderAt(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  scene(ctx, t); vignette(ctx); if (t < QT) drawText(ctx, t);
  if (t > QT) { const y = t < END ? 1440 : lerp(1440, 830, easeIO((t - END) / 0.45)); styledText(ctx, QUESTION, W / 2, y, 66, { k: pop(t - QT), fill: C.yellow, stroke: C.goldDark, rot: -2, maxW: 1000 }); }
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
