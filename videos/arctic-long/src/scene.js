// ================================================================== Who actually owns the Arctic? (16:9)
const triV = (c) => (g, x, y, w, h) => c.forEach((col, i) => { g.fillStyle = col; g.fillRect(x + i * w / 3, y, w / 3 + 0.5, h); });
const triH = (c) => (g, x, y, w, h) => c.forEach((col, i) => { g.fillStyle = col; g.fillRect(x, y + i * h / c.length, w, h / c.length + 0.5); });
function starPath(g, x, y, r) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r; g.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)); } g.closePath(); }
Object.assign(ISO_FLAG, {
  ita: triV(['#009246', '#FFFFFF', '#CE2B37']), fra2: triV(['#0055A4', '#FFFFFF', '#EF4135']), pol: triH(['#FFFFFF', '#DC143C']), esp: triH(['#AA151B', '#F1BF00', '#F1BF00', '#AA151B']),
  ind: (g, x, y, w, h) => { triH(['#FF9933', '#FFFFFF', '#138808'])(g, x, y, w, h); g.strokeStyle = '#000080'; g.lineWidth = Math.max(1, h * 0.04); g.beginPath(); g.arc(x + w / 2, y + h / 2, h * 0.12, 0, 7); g.stroke(); },
  jpn: (g, x, y, w, h) => { g.fillStyle = '#FFF'; g.fillRect(x, y, w, h); g.fillStyle = '#BC002D'; g.beginPath(); g.arc(x + w / 2, y + h / 2, h * 0.3, 0, 7); g.fill(); },
  chn: (g, x, y, w, h) => { g.fillStyle = '#DE2910'; g.fillRect(x, y, w, h); g.fillStyle = '#FFDE00'; starPath(g, x + w * 0.17, y + h * 0.27, h * 0.16); g.fill(); },
  fin: (g, x, y, w, h) => { g.fillStyle = '#FFF'; g.fillRect(x, y, w, h); g.fillStyle = '#002F6C'; g.fillRect(x + w * 0.28, y, w * 0.17, h); g.fillRect(x, y + h * 0.37, w, h * 0.26); },
  gbr: (g, x, y, w, h) => { g.fillStyle = '#012169'; g.fillRect(x, y, w, h); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.strokeStyle = '#FFF'; g.lineWidth = h * 0.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y + h); g.moveTo(x + w, y); g.lineTo(x, y + h); g.stroke(); g.strokeStyle = '#C8102E'; g.lineWidth = h * 0.07; g.stroke(); g.restore(); g.fillStyle = '#FFF'; g.fillRect(x + w * 0.42, y, w * 0.16, h); g.fillRect(x, y + h * 0.36, w, h * 0.28); g.fillStyle = '#C8102E'; g.fillRect(x + w * 0.45, y, w * 0.1, h); g.fillRect(x, y + h * 0.41, w, h * 0.18); },
  prk: (g, x, y, w, h) => { g.fillStyle = '#024FA2'; g.fillRect(x, y, w, h); g.fillStyle = '#FFF'; g.fillRect(x, y + h * 0.17, w, h * 0.66); g.fillStyle = '#ED1C27'; g.fillRect(x, y + h * 0.22, w, h * 0.56); g.fillStyle = '#FFF'; g.beginPath(); g.arc(x + w * 0.34, y + h / 2, h * 0.19, 0, 7); g.fill(); g.fillStyle = '#ED1C27'; starPath(g, x + w * 0.34, y + h / 2, h * 0.17); g.fill(); },
});
function darkBg(ctx, a = '#0B1A24', b = '#16303B') { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function rays(ctx, t, col = 'rgba(244,208,63,0.10)', cx = W / 2, cy = 480) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 0.15); ctx.fillStyle = col; for (let i = 0; i < 14; i++) { ctx.rotate(Math.PI / 7); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-110, -1700); ctx.lineTo(110, -1700); ctx.closePath(); ctx.fill(); } ctx.restore(); }
function rectFlag(ctx, iso, x, y, w, k = 1, rot = 0) { if (k <= 0.001) return; const h = w * 0.64; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; ctx.fillStyle = '#000'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.shadowColor = 'transparent'; ISO_FLAG[iso](ctx, -w / 2, -h / 2, w, h); ctx.strokeStyle = C.ink; ctx.lineWidth = Math.max(2, w * 0.03); ctx.strokeRect(-w / 2, -h / 2, w, h); ctx.restore(); }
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
function helicopter(ctx, x, y, s, t, k = 1) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.lineJoin = 'round';
  ctx.fillStyle = '#C8102E'; ctx.beginPath(); ctx.moveTo(-40, -10); ctx.lineTo(-170, -30); ctx.lineTo(-170, -10); ctx.lineTo(-40, 14); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 0, 80, 46, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#BFE6F5'; ctx.beginPath(); ctx.moveTo(30, -36); ctx.quadraticCurveTo(78, -20, 78, 4); ctx.lineTo(30, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FFF'; ctx.fillRect(-60, -6, 80, 12); ctx.strokeStyle = '#333'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-60, 62); ctx.lineTo(60, 62); ctx.moveTo(-36, 46); ctx.lineTo(-40, 62); ctx.moveTo(36, 46); ctx.lineTo(40, 62); ctx.stroke();
  ctx.fillStyle = '#333'; ctx.fillRect(-6, -62, 12, 18); const b = Math.cos(t * 40) * 170; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-b, -64); ctx.lineTo(b, -64); ctx.stroke();
  ctx.save(); ctx.translate(-170, -22); ctx.rotate(t * 30); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(26, 0); ctx.stroke(); ctx.restore(); ctx.restore(); }
function shipSide(ctx, x, y, s, k, o = {}) {   // a ship in side view: o.kind 'sail' | 'tanker' | 'ice'
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k * (o.flip ? -1 : 1), s * k); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.lineJoin = 'round';
  if (o.kind === 'sail') { ctx.fillStyle = '#5A3A1E'; ctx.beginPath(); ctx.moveTo(-90, 0); ctx.lineTo(90, 0); ctx.lineTo(70, 34); ctx.lineTo(-76, 34); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#3A2A1A'; ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(-30, -130); ctx.moveTo(30, 0); ctx.lineTo(30, -120); ctx.stroke();
    ctx.fillStyle = '#EDE3C8'; ctx.strokeStyle = C.ink; for (const [mx, top] of [[-30, -126], [30, -116]]) { ctx.beginPath(); ctx.moveTo(mx - 34, top + 10); ctx.quadraticCurveTo(mx, top - 4, mx + 34, top + 10); ctx.lineTo(mx + 30, top + 60); ctx.quadraticCurveTo(mx, top + 52, mx - 30, top + 60); ctx.closePath(); ctx.fill(); ctx.stroke(); } }
  else { const ice = o.kind === 'ice'; ctx.fillStyle = ice ? '#C8102E' : '#2B2B33'; ctx.beginPath(); ctx.moveTo(-150, 0); ctx.lineTo(140, 0); ctx.lineTo(ice ? 170 : 160, -8); ctx.lineTo(ice ? 120 : 130, 40); ctx.lineTo(-140, 40); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (ice) { ctx.fillStyle = '#FFF'; ctx.fillRect(-150, 0, 300, 10); ctx.fillStyle = '#F4F1EA'; ctx.fillRect(-60, -70, 120, 70); ctx.strokeRect(-60, -70, 120, 70); ctx.fillStyle = '#C8102E'; ctx.fillRect(-20, -100, 40, 30); ctx.strokeRect(-20, -100, 40, 30); }
    else { ctx.fillStyle = '#F4F1EA'; ctx.fillRect(-140, -56, 70, 56); ctx.strokeRect(-140, -56, 70, 56); ctx.fillStyle = '#B3121B'; ctx.fillRect(-122, -86, 30, 30); ctx.strokeRect(-122, -86, 30, 30); ctx.strokeStyle = '#888'; ctx.lineWidth = 4; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-50 + i * 38, -2); ctx.lineTo(-50 + i * 38, -14); ctx.stroke(); } } }
  ctx.restore(); }
function oilRig(ctx, x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillStyle = '#E0B43A';
  ctx.fillRect(-50, -40, 100, 16); ctx.strokeRect(-50, -40, 100, 16); ctx.beginPath(); ctx.moveTo(-40, -24); ctx.lineTo(-46, 20); ctx.moveTo(40, -24); ctx.lineTo(46, 20); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-14, -40); ctx.lineTo(0, -110); ctx.lineTo(14, -40); ctx.moveTo(-10, -60); ctx.lineTo(10, -60); ctx.moveTo(-6, -84); ctx.lineTo(6, -84); ctx.stroke(); ctx.restore(); }
function iconX(ctx, e, x, y, s, k, kx) { emo(ctx, e, x, y, s, k); if (kx > 0) redX(ctx, x, y, s * 1.1, kx); }

// ------------------------------------------------------------------ polar map (pre-projected: 1 unit = 1° from the pole, Greenland down)
const LON0 = -45;
function pj(lon, lat) { const r = 90 - lat, a = (lon - LON0) * Math.PI / 180; return [r * Math.sin(a), r * Math.cos(a)]; }
const PPC = {};
function polarPath(key) { if (PPC[key]) return PPC[key]; const p = new Path2D(); for (const r of GEO[key]) { for (let i = 0; i < r.length; i += 2) i ? p.lineTo(r[i], r[i + 1]) : p.moveTo(r[i], r[i + 1]); p.closePath(); } return (PPC[key] = p); }
function rotFor(lon) { const a = (lon - LON0) * Math.PI / 180; return -Math.PI / 2 - Math.atan2(-Math.cos(a), -Math.sin(a)); }   // turns the view so north is up at that longitude
const ctr = (px, py, s, sx = W / 2, sy = 470, rot = 0) => { const cs = Math.cos(rot), sn = Math.sin(rot); return { x: sx - (px * cs - py * sn) * s, y: sy - (px * sn + py * cs) * s, s, rot }; };
const PM = { x: 960, y: 500, s: 17 };
const HANS = ctr(-3.35, 8.53, 125, W / 2, 470, rotFor(-66.5)), BEAU = ctr(-20.6, -3.2, 64, 1000, 470, rotFor(-141)), ARCH = ctr(...pj(-110, 70.5), 26, 960, 450, rotFor(-100)), SVAL = ctr(10.6, 5.6, 92, 960, 470, rotFor(16)), NARES_W = ctr(-3.6, 8.2, 52, W / 2, 470, rotFor(-66.5));
function pmMix(a, b, u) { const e = easeIO(u); return { x: lerp(a.x, b.x, e), y: lerp(a.y, b.y, e), s: Math.exp(lerp(Math.log(a.s), Math.log(b.s), e)), rot: lerp(a.rot || 0, b.rot || 0, e) }; }
function pmPath(a, b, t, t0, dur) { return pmMix(a, b, (t - t0) / dur); }
const mp = (c, x, y) => { const r = c.rot || 0, cs = Math.cos(r), sn = Math.sin(r); return [c.x + (x * cs - y * sn) * c.s, c.y + (x * sn + y * cs) * c.s]; };
const cMat = c => new DOMMatrix().translate(c.x, c.y).rotate((c.rot || 0) * 180 / Math.PI).scale(c.s, c.s);
const ml = (c, lon, lat) => mp(c, ...pj(lon, lat));
const HL = { rus: '#3D8BFF', grl: '#E63946', can: '#F4D03F', usa: '#9B5DE5', nor: '#2EC4B6', svalbard: '#2EC4B6' };
function polarMap(ctx, c, o = {}) {
  ctx.fillStyle = C.ocean; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = 0.7; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.10)'; ctx.lineWidth = 2; ctx.setLineDash([10, 12]); for (const r of [10, 20, 30, 40]) { ctx.beginPath(); ctx.arc(c.x, c.y, r * c.s, 0, 7); ctx.stroke(); }
  for (let a = 0; a < 12; a++) { ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(c.x + Math.cos(a * Math.PI / 6) * 4000, c.y + Math.sin(a * Math.PI / 6) * 4000); ctx.stroke(); } ctx.restore();
  const m = cMat(c), det = o.detail && c.s >= ({ nares: 100, beau: 55, sval: 80 })[o.detail] ? o.detail : null, land = new Path2D(); land.addPath(polarPath(det || 'arctic'), m);
  if (o.eez > 0) { ctx.save(); ctx.globalAlpha = 0.28 * o.eez; ctx.strokeStyle = '#BFE6F5'; ctx.lineJoin = 'round'; ctx.lineWidth = 2 * 3.33 * c.s * easeOut(o.eez); ctx.stroke(land); ctx.restore(); }
  const drawLand = (p) => { ctx.save(); ctx.translate(6, 9); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fill(p, 'evenodd'); ctx.restore(); ctx.save(); ctx.strokeStyle = 'rgba(44,106,120,0.6)'; ctx.lineWidth = 12; ctx.stroke(p); ctx.restore();
    ctx.fillStyle = C.land; ctx.fill(p, 'evenodd'); ctx.save(); ctx.clip(p, 'evenodd'); ctx.globalAlpha = 0.85; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore(); };
  const hl = (keys) => { for (const key of keys) { const a = (o.hl && o.hl[key]) || 0; if (a <= 0) continue; const p = new Path2D(); p.addPath(polarPath(key), m); ctx.save(); ctx.globalAlpha = 0.7 * a; ctx.fillStyle = HL[key]; ctx.fill(p, 'evenodd'); ctx.restore(); } };
  drawLand(land); hl(det === 'sval' ? ['svalbard', 'rus', 'grl', 'can', 'usa'] : ['rus', 'grl', 'can', 'usa', 'nor', 'svalbard']); ctx.strokeStyle = C.coast; ctx.lineWidth = 2.2; ctx.stroke(land);
  if (o.ice > 0) { const g = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, 13 * c.s); g.addColorStop(0, `rgba(240,250,255,${0.75 * o.ice})`); g.addColorStop(0.7, `rgba(240,250,255,${0.45 * o.ice})`); g.addColorStop(1, 'rgba(240,250,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(c.x, c.y, 13 * c.s, 0, 7); ctx.fill(); }
}
function poleMark(ctx, c, k = 1, t = 0) { if (k <= 0) return; const [x, y] = mp(c, 0, 0); northPole(ctx, x, y + 4, 110 * k, 1, false); }
function northPole(ctx, x, y, h, k = 1, sign = true) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); const w = h * 0.075;
  ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.beginPath(); ctx.ellipse(0, 0, w * 2.6, w * 0.7, 0, 0, 7); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.rect(-w / 2, -h, w, h); ctx.clip(); ctx.fillStyle = '#FFF'; ctx.fillRect(-w / 2, -h, w, h); ctx.fillStyle = '#D7263D';
  for (let yy = -h - w * 2; yy < w * 2; yy += w * 1.6) { ctx.beginPath(); ctx.moveTo(-w, yy); ctx.lineTo(w, yy - w * 0.9); ctx.lineTo(w, yy - w * 0.3); ctx.lineTo(-w, yy + w * 0.6); ctx.closePath(); ctx.fill(); } ctx.restore();
  ctx.strokeStyle = C.ink; ctx.lineWidth = Math.max(3, h * 0.008); ctx.strokeRect(-w / 2, -h, w, h); ctx.fillStyle = '#F4D03F'; ctx.beginPath(); ctx.arc(0, -h - w * 0.55, w * 0.85, 0, 7); ctx.fill(); ctx.stroke();
  if (sign) { const sw = h * 0.5, sh = h * 0.14, sy = -h * 0.78; ctx.save(); ctx.translate(w / 2, sy); ctx.fillStyle = '#7A4A26'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(sw, 0); ctx.lineTo(sw + sh * 0.45, sh / 2); ctx.lineTo(sw, sh); ctx.lineTo(0, sh); ctx.closePath(); ctx.fill(); ctx.stroke();
    setFont(ctx, 'Montserrat', sh * 0.5); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('NORTH POLE', sw / 2 + 6, sh / 2 + 2); ctx.restore(); }
  ctx.restore(); }
function lineTo2(ctx, pts, k, col, w, dash) {   // draw a polyline progressively (pts in screen coords)
  if (k <= 0) return pts[0]; let tot = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; } const L = tot * clamp(k);
  const path = () => { ctx.beginPath(); ctx.moveTo(...pts[0]); let acc = 0; for (let i = 1; i < pts.length; i++) { const d = seg[i - 1]; if (acc + d >= L) { const u = (L - acc) / d; ctx.lineTo(lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)); break; } ctx.lineTo(...pts[i]); acc += d; } };
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash); ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = w + 6; path(); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = w; path(); ctx.stroke(); ctx.restore();
  let acc = 0; for (let i = 1; i < pts.length; i++) { if (acc + seg[i - 1] >= L) { const u = (L - acc) / seg[i - 1]; return [lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)]; } acc += seg[i - 1]; } return pts[pts.length - 1]; }
// claim zones (schematic, after the UN submissions): every one of the big three overlaps the pole
const ZONES = {
  dnk: { col: '#E63946', pts: [[-4, 7.2], [2, 6.4], [7, 2], [8.5, -4], [6, -9], [0, -10], [-4.5, -7], [-5, 1]] },
  can: { col: '#F4D03F', pts: [[-10, 6], [-4, 8], [1.5, 3], [2, -3], [-1, -6.5], [-6.5, -4.5], [-10.5, 1]] },
  rus: { col: '#3D8BFF', pts: [[-9, -12.5], [10, -12.5], [10.5, -6], [5, 2.5], [0.5, 4.8], [-3.5, 3], [-8, -2]] },
  nor: { col: '#2EC4B6', pts: [[7, 2], [13, -1], [17, 4], [14, 9], [8, 8]] },
  usa: { col: '#9B5DE5', pts: [[-20, -2], [-14, -3.5], [-11, -8], [-14, -12], [-19, -10]] },
};
function zone(ctx, c, key, k, t, a = 0.34) {
  if (k <= 0) return; const z = ZONES[key], cxz = z.pts.reduce((s, p) => s + p[0], 0) / z.pts.length, cyz = z.pts.reduce((s, p) => s + p[1], 0) / z.pts.length, e = easeOut(k);
  ctx.save(); ctx.beginPath(); z.pts.forEach(([x, y], i) => { const [sx, sy] = mp(c, lerp(cxz, x, e), lerp(cyz, y, e)); i ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy); }); ctx.closePath();
  ctx.globalAlpha = a; ctx.fillStyle = z.col; ctx.fill(); ctx.globalAlpha = 1; ctx.setLineDash([16, 10]); ctx.lineDashOffset = -t * 40; ctx.strokeStyle = z.col; ctx.lineWidth = 6; ctx.stroke(); ctx.restore(); }
const RIDGE = [[-1.31, -14.0], [-1.16, -9.43], [-1.0, -4.5], [-1.25, 0], [-1.5, 3], [-1.67, 5.45]];
function ridge(ctx, c, k, t) {
  if (k <= 0) return; const pts = RIDGE.map(([x, y]) => mp(c, x, y)); const end = lineTo2(ctx, pts, k, '#C9A227', 11);
  let tot = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; } const L = tot * clamp(k);
  let acc = 0, idx = 0; for (let dd = 16; dd < L; dd += 30) { while (idx < seg.length - 1 && acc + seg[idx] < dd) { acc += seg[idx]; idx++; } const u = (dd - acc) / seg[idx], px = lerp(pts[idx][0], pts[idx + 1][0], u), py = lerp(pts[idx][1], pts[idx + 1][1], u);
    ctx.fillStyle = '#E9D9B4'; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px - 12, py + 6); ctx.lineTo(px + (dd % 60 > 30 ? 14 : -14), py - 18); ctx.lineTo(px + 12, py + 6); ctx.closePath(); ctx.fill(); ctx.stroke(); } }
function label(ctx, txt, x, y, k, o = {}) { chip(ctx, txt, x, y, k, { size: o.size || 30, stroke: o.stroke, bg: o.bg }); }

// ------------------------------------------------------------------ Hans Island scenes
function rockScene(ctx, t, o = {}) {   // side view: a bare rock between two far-off coasts
  let g = ctx.createLinearGradient(0, 0, 0, 560); g.addColorStop(0, '#8FC6E0'); g.addColorStop(1, '#E3F4FB'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 560);
  ctx.fillStyle = '#9AA9B4'; ctx.strokeStyle = '#6F7F8A'; ctx.lineWidth = 4; for (const sd of [-1, 1]) { ctx.beginPath(); const x0 = sd < 0 ? -20 : W + 20; ctx.moveTo(x0, 560); ctx.lineTo(x0, 360); ctx.lineTo(x0 - sd * 160, 380); ctx.lineTo(x0 - sd * 260, 440); ctx.lineTo(x0 - sd * 330, 560); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#F4FBFF'; ctx.beginPath(); ctx.moveTo(x0, 360); ctx.lineTo(x0 - sd * 160, 380); ctx.lineTo(x0 - sd * 120, 398); ctx.lineTo(x0, 392); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#9AA9B4'; }
  if (o.coasts !== false) { label(ctx, 'CANADA', 170, 320, 1, { size: 28 }); label(ctx, 'GREENLAND', W - 190, 320, 1, { size: 28 }); }
  g = ctx.createLinearGradient(0, 560, 0, H); g.addColorStop(0, '#2C7A8C'); g.addColorStop(1, '#123B52'); ctx.fillStyle = g; ctx.fillRect(0, 560, W, H - 560);
  const r = rnd(4); ctx.fillStyle = 'rgba(244,251,255,0.9)'; for (let i = 0; i < 9; i++) { const x = (r() * W * 1.2 + t * (10 + r() * 14)) % (W + 200) - 100, y = 600 + r() * 380, w = 60 + r() * 120; ctx.beginPath(); ctx.ellipse(x, y, w, w * 0.18, 0, 0, 7); ctx.fill(); }
  ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { ctx.beginPath(); for (let x = 0; x <= W; x += 30) ctx.lineTo(x, 600 + i * 70 + Math.sin(x * 0.02 + t * 2 + i) * 5); ctx.stroke(); }
  // the rock
  const rock = new Path2D(); rock.moveTo(560, 640); rock.lineTo(640, 560); rock.lineTo(760, 520); rock.lineTo(900, 500); rock.lineTo(1050, 505); rock.lineTo(1200, 530); rock.lineTo(1310, 570); rock.lineTo(1380, 640); rock.closePath();
  ctx.fillStyle = '#7B7368'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.fill(rock); ctx.stroke(rock); ctx.fillStyle = '#F4FBFF'; ctx.beginPath(); ctx.moveTo(760, 520); ctx.lineTo(900, 500); ctx.lineTo(1050, 505); ctx.lineTo(1000, 520); ctx.lineTo(880, 518); ctx.closePath(); ctx.fill();
  if (o.split > 0) { const k = clamp(o.split); ctx.save(); ctx.clip(rock); ctx.globalAlpha = 0.45 * k; ctx.fillStyle = '#D52B1E'; ctx.fillRect(560, 480, 410, 200); ctx.fillStyle = '#C8102E'; ctx.fillRect(970, 480, 420, 200); ctx.restore();
    ctx.save(); ctx.setLineDash([18, 12]); ctx.strokeStyle = C.yellow; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(970, 470); ctx.lineTo(970, 470 + 200 * k); ctx.stroke(); ctx.restore(); }
}
const ROCK_Y = 512;   // where people stand on the rock
function straitTop(ctx, t, o = {}) {   // top-down schematic of Nares Strait: Ellesmere left, Greenland right, the rock in the middle
  ctx.fillStyle = C.ocean; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = 0.7; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  const coast = (sd) => { const p = new Path2D(), xb = sd < 0 ? -40 : W + 40; p.moveTo(xb, -40); for (let y = -40; y <= H + 40; y += 60) { const x = W / 2 + sd * (300 + 60 * Math.sin(y * 0.008 + sd) + 30 * Math.sin(y * 0.031)); p.lineTo(x, y); } p.lineTo(xb, H + 40); p.closePath(); return p; };
  for (const sd of [-1, 1]) { const p = coast(sd); ctx.save(); ctx.translate(6, 9); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fill(p); ctx.restore(); ctx.fillStyle = C.land; ctx.fill(p); ctx.save(); ctx.clip(p); ctx.globalAlpha = 0.85; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore(); ctx.strokeStyle = C.coast; ctx.lineWidth = 3; ctx.stroke(p); }
  label(ctx, 'ELLESMERE ISLAND', 330, 160, o.labels ?? 1, { size: 30 }); chip(ctx, 'CANADA', 330, 220, o.labels ?? 1, { size: 24, bg: '#B3121B', stroke: '#FFF' });
  label(ctx, 'GREENLAND', W - 330, 160, o.labels ?? 1, { size: 30 }); chip(ctx, 'DENMARK', W - 330, 220, o.labels ?? 1, { size: 24, bg: '#C8102E', stroke: '#FFF' });
  const rx = W / 2, ry = 470; ctx.save(); ctx.translate(rx, ry); ctx.fillStyle = '#7B7368'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, 0, 60, 42, -0.3, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
  if (o.line > 0) lineTo2(ctx, [[rx, H + 20], [rx - 10, 760], [rx + 6, 600], [rx, 518]], o.line, C.yellow, 8, [20, 12]);
  if (o.resume > 0) lineTo2(ctx, [[rx, 422], [rx + 8, 300], [rx - 6, 140], [rx, -20]], o.resume, C.yellow, 8, [20, 12]);
  if (o.split > 0) { ctx.save(); ctx.strokeStyle = '#FFF'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(rx - 10, ry - 44); ctx.lineTo(rx - 10 + 20 * o.split, ry - 44 + 88 * o.split); ctx.stroke(); ctx.restore(); }
}

// ------------------------------------------------------------------ the pole cross-section (surface at world y 0, floor at FLOOR)
const FLOOR = 1100;
function subm(ctx, x, y, s, t, lights = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (lights > 0) { const g = ctx.createRadialGradient(40, 40, 10, 60, 160, 260); g.addColorStop(0, `rgba(255,244,190,${0.45 * lights})`); g.addColorStop(1, 'rgba(255,244,190,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(40, 20); ctx.lineTo(-60, 300); ctx.lineTo(200, 300); ctx.closePath(); ctx.fill(); }
  ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.fillStyle = '#F2B830'; ctx.beginPath(); ctx.ellipse(0, 0, 90, 52, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#E39A1E'; ctx.fillRect(-26, -78, 46, 32); ctx.strokeRect(-26, -78, 46, 32);
  ctx.fillStyle = '#BFE6F5'; ctx.beginPath(); ctx.arc(38, -6, 20, 0, 7); ctx.fill(); ctx.stroke(); ctx.save(); ctx.translate(-96, 0); ctx.rotate(t * 14); ctx.fillStyle = '#9AA3A8'; for (let i = 0; i < 3; i++) { ctx.rotate(Math.PI * 2 / 3); ctx.beginPath(); ctx.ellipse(0, -14, 6, 15, 0, 0, 7); ctx.fill(); ctx.stroke(); } ctx.restore();
  ctx.strokeStyle = '#555'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(56, 34); ctx.lineTo(86, 70); ctx.stroke(); ctx.restore(); }
function titaniumFlag(ctx, x, y, s, k, t) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s * k); const g = ctx.createLinearGradient(-6, 0, 6, 0); g.addColorStop(0, '#8E979C'); g.addColorStop(0.5, '#F1F4F6'); g.addColorStop(1, '#7C858A'); ctx.fillStyle = g; ctx.strokeStyle = C.ink; ctx.lineWidth = 3;
  ctx.fillRect(-6, -230, 12, 230); ctx.strokeRect(-6, -230, 12, 230); ctx.beginPath(); ctx.arc(0, -236, 10, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
  if (k >= 1) { ctx.save(); ctx.translate(x + 6 * s, y - 226 * s); ctx.scale(s, s); const fw = 150, fh = 100; ctx.beginPath(); for (let i = 0; i <= 20; i++) { const u = i / 20; ctx.lineTo(u * fw, Math.sin(u * 5 + t * 3) * 6 * u); } for (let i = 20; i >= 0; i--) { const u = i / 20; ctx.lineTo(u * fw, fh + Math.sin(u * 5 + t * 3) * 6 * u); } ctx.closePath();
    ctx.save(); ctx.clip(); ISO_FLAG.rus(ctx, 0, -10, fw, fh + 20); ctx.restore(); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); } }
function seaColumn(ctx, t, cam) {
  const sy = wy => cam.top + wy * cam.sc, sY = sy(0), fY = sy(FLOOR);
  let g = ctx.createLinearGradient(0, 0, 0, Math.max(10, sY)); g.addColorStop(0, '#9CD3EA'); g.addColorStop(1, '#E3F4FB'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, sY));
  g = ctx.createLinearGradient(0, sY, 0, fY); g.addColorStop(0, '#2C7A8C'); g.addColorStop(0.35, '#164B66'); g.addColorStop(1, '#061322'); ctx.fillStyle = g; ctx.fillRect(0, sY, W, fY - sY);
  const r = rnd(9); ctx.fillStyle = 'rgba(200,240,255,0.35)'; for (let i = 0; i < 50; i++) { const x = r() * W, y0 = r(), sp = 0.04 + r() * 0.05, rr = 2 + r() * 4; const yy = sy(((y0 - t * sp) % 1 + 1) % 1 * FLOOR); if (yy > sY + 40 && yy < fY) { ctx.beginPath(); ctx.arc(x + Math.sin(t * 2 + i) * 6, yy, rr, 0, 7); ctx.fill(); } }
  ctx.fillStyle = '#3B3426'; ctx.strokeStyle = '#1E1A12'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, fY + 20); for (let x = 0; x <= W; x += 60) ctx.lineTo(x, fY + Math.sin(x * 0.02) * 14 * cam.sc + 10); ctx.lineTo(W, H + 10); ctx.lineTo(0, H + 10); ctx.closePath(); ctx.fill(); ctx.stroke();
  const bob = Math.sin(t * 2.2) * 5, th = 70 * cam.sc + 18; ctx.save(); ctx.translate(0, bob); ctx.fillStyle = '#F4FBFF'; ctx.strokeStyle = '#7FB6CC'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-20, sY - th * 0.35);
  for (let x = -20; x <= W + 20; x += 90) ctx.lineTo(x, sY - th * 0.35 - (x % 180 ? 8 : 0)); for (let x = W + 20; x >= -20; x -= 60) ctx.lineTo(x, sY + th * 0.65 + (x % 120 ? 12 : -6) * cam.sc); ctx.closePath(); ctx.fill(); ctx.stroke();
  northPole(ctx, 960, sY - th * 0.3, 300 * Math.max(cam.sc, 0.45), 1); ctx.restore(); return { sy, sY, fY }; }

// ------------------------------------------------------------------ chrome
function countRow5(ctx, t, litN, k = 1) { if (k <= 0) return; for (let i = 0; i < 5; i++) { const n = 5 - i, x = 70 + i * 70, on = n === litN, done = litN && n > litN;
  ctx.save(); ctx.globalAlpha = k * (done ? 0.45 : 1); ctx.translate(x, 64); ctx.scale(on ? 1.15 : 1, on ? 1.15 : 1); ctx.fillStyle = on ? C.gold : 'rgba(11,13,18,0.85)'; ctx.strokeStyle = C.gold; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 28, 0, 7); ctx.fill(); ctx.stroke();
  setFont(ctx, 'Montserrat', 24); ctx.fillStyle = on ? C.ink : C.gold; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(`#${n}`, 0, 2); ctx.restore(); } }
function atlasSeal(ctx, x, y, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.15); ctx.scale(k, k); ctx.strokeStyle = C.gold; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, 0, 92, 0, 7); ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 78, 0, 7); ctx.stroke();
  setFont(ctx, 'Montserrat', 32); ctx.fillStyle = C.gold; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('ATLASLY', 0, -4); setFont(ctx, 'Montserrat', 13); ctx.fillText('EVERY BORDER HAS A STORY', 0, 28); ctx.restore(); }
function card(ctx, t, t0, t1, n, name, cast) { numCard(ctx, t, t0, t1, n, name, k => (cast || []).forEach(([nm, x], i) => person(ctx, nm, 960 + (x - 960) * 0.78, 610, 190, { k: k * pop(t - t0 - 0.2 - i * 0.1), sq: 0.015 * Math.sin(t * 5 + i) }))); }
function bubbleAt(ctx, x, y, txt, size, tail, k) { bubble(ctx, x, y, txt, size, tail, k); }

// ================================================================== chapters
function chOpen(ctx, t) {   // 0–30.36 the whisky war cold open, then the big question
  if (t < 23.24) {
    rockScene(ctx, t, {});
    // helicopter flies in, lands, leaves
    const hx = t < 2.9 ? lerp(W + 300, 1160, easeOut((t - 0.2) / 2.7)) : t < 9.6 ? 1160 : lerp(1160, -400, easeIn((t - 9.6) / 1.6)), hy = t < 2.9 ? lerp(140, ROCK_Y - 62, easeOut((t - 0.2) / 2.7)) : t < 9.6 ? ROCK_Y - 62 : lerp(ROCK_Y - 62, 60, easeIn((t - 9.6) / 1.6));
    if (t < 11.3) helicopter(ctx, hx, hy, 0.95, t);
    stamp(ctx, '1984', 960, 150, t, 0.11, { size: 110, rot: -6, bg: 'rgba(255,255,255,0.95)', color: '#C8102E', until: 5.6 });
    // the Danish flag: planted 6.83, taken down 12.98
    const dkUp = t > 6.83 && t < 13.0, caUp = t > 13.8;
    if (dkUp) poleFlag(ctx, 'dnk', 900, ROCK_Y, 1.1, pop(t - 6.85), t, 1 - clamp((t - 12.43) / 0.5));
    if (caUp) poleFlag(ctx, 'can', 900, ROCK_Y, 1.1, pop(t - 13.82), t, easeOut((t - 13.82) / 0.4));
    if (t > 5.7) person(ctx, 'dk_min', 1080, ROCK_Y + 4, 190, { k: pop(t - 6.06) * popOut(10.9 - t), sq: 0.015 * Math.sin(t * 5) });
    if (t > 8.9) bottleIcon(ctx, 830, ROCK_Y + 6, 0.6, pop(t - 9.04), ...SCHNAPPS); chip(ctx, 'DANISH SCHNAPPS', 700, 330, win(t, 9.3, 11.3), { size: 28 });
    if (t > 11.0) person(ctx, 'ca_sold', 700, ROCK_Y + 4, 190, { k: pop(t - 11.38), sq: 0.015 * Math.sin(t * 5 + 1) });
    if (t > 14.8) bottleIcon(ctx, 1000, ROCK_Y + 6, 0.6, pop(t - 15.01), ...WHISKY); chip(ctx, 'CANADIAN WHISKY', 1160, 330, win(t, 15.4, 16.6), { size: 28 });
    if (t > 12.4 && t < 13.4) emo(ctx, '😮', 1240, 300, 70, pop(t - 12.45));
    if (t > 16.89) { // the standoff: both sides, flags swapping
      person(ctx, 'dk_min', 1260, ROCK_Y + 4, 190, { k: pop(t - 17.22), flip: true, sq: 0.015 * Math.sin(t * 5) });
      kinetic(ctx, 'WITH ALCOHOL 🍾', 250, pop(t - 19.66) * popOut(21.2 - t), 92);
      if (t > 21.3) { const yrs = clamp((t - 21.32) / 1.4); odometer(ctx, t, 21.32, 1.4, 1984, 2022, (v) => String(Math.round(v)), 960, 230, 120); chip(ctx, 'ALMOST 40 YEARS', 960, 340, pop(t - 22.0), { size: 36, stroke: C.yellow }); } }
    return; }
  // 23.24–30.36: the rock shrinks into the whole Arctic
  const c = pmPath(HANS, PM, t, 24.2, 3.6); polarMap(ctx, c, { detail: c.s > 40 ? 'nares' : null, ice: clamp((t - 26.5) / 1) });
  const [hx, hy] = mp(c, -3.35, 8.53); ring(ctx, hx, hy, 40, t, C.yellow); if (t < 25.6) chip(ctx, 'THAT ROCK', hx, hy - 90, pop(t - 23.6), { size: 30 });
  if (t > 24.4) chip(ctx, 'ONE TINY PIECE…', hx, hy + 90, pop(t - 24.45) * popOut(26.8 - t), { size: 26 });
  if (t > 26.8) poleMark(ctx, c, pop(t - 26.9)); kinetic(ctx, 'WHO OWNS THE TOP OF THE WORLD?', 160, pop(t - 27.62), 72);
}
const RINGC = [['usa', 'us', -26, -6, 35.38, 'USA'], ['can', 'ca', -22, 14, 36.28, 'CANADA'], ['grl', 'dk', 4, 24, 36.9, 'DENMARK'], ['nor', 'no', 24, 10, 38.12, 'NORWAY'], ['rus', 'ru', 18, -20, 38.97, 'RUSSIA']];
function chRing(ctx, t) {   // 30.36–47.82 the ring of five, all claims overlapping, five fights
  const c = PM, hl = {}; RINGC.forEach(([k, , , , t0]) => { hl[k] = clamp((t - t0) / 0.3) * (t > 39.8 ? 0.5 : 1); }); polarMap(ctx, c, { hl, ice: 1 }); poleMark(ctx, c, 1);
  if (t > 32.0) { ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 8; ctx.setLineDash([24, 14]); ctx.lineDashOffset = -t * 30; ctx.beginPath(); ctx.arc(c.x, c.y, 15 * c.s, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * easeOut((t - 32.07) / 0.9)); ctx.stroke(); ctx.restore(); }
  chip(ctx, 'ONE FROZEN OCEAN', 960, 150, win(t, 34.2, 39.6), { size: 34 });
  if (t > 39.8) ['rus', 'dnk', 'can', 'nor', 'usa'].forEach((z, i) => zone(ctx, c, z, clamp((t - 40.0 - i * 0.12) / 0.6), t));
  RINGC.forEach(([, nm, px, py, t0, lab], i) => { const sx = px < 0 ? 170 + (i % 2) * 40 : 1750 - (i % 2) * 40, sy = [380, 860, 1000, 760, 420][i]; const x = [190, 260, 1480, 1720, 1660][i]; const y = [430, 900, 900, 680, 360][i];
    person(ctx, nm, x, y, 150, { k: pop(t - t0), sq: 0.015 * Math.sin(t * 5 + i) }); chip(ctx, lab, x, y - 240, pop(t - t0 - 0.05), { size: 24 }); });
  stamp(ctx, 'OVERLAP EVERYWHERE', 960, 170, t, 40.3, { size: 60, rot: -5, bg: 'rgba(255,255,255,0.95)', until: 43.4 });
  if (t > 43.4) { dim(ctx, 0.45 * clamp((t - 43.5) / 0.3)); const k = pop(t - 43.92); for (let i = 0; i < 5; i++) { const n = 5 - i, x = 560 + i * 200, kk = pop(t - 43.95 - i * 0.12); ctx.save(); ctx.translate(x, 470); ctx.scale(kk, kk); ctx.fillStyle = 'rgba(11,13,18,0.9)'; ctx.strokeStyle = C.gold; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 70, 0, 7); ctx.fill(); ctx.stroke(); setFont(ctx, 'Montserrat', 60); ctx.fillStyle = C.gold; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(`#${n}`, 0, 4); ctx.restore(); }
    kinetic(ctx, '5 FIGHTS', 270, k, 110); chip(ctx, 'SILLIEST 🥃', 560, 620, pop(t - 45.59), { size: 32 }); chip(ctx, 'BIGGEST 🌐', 1360, 620, pop(t - 46.54), { size: 32, stroke: C.yellow }); sarrow(ctx, 700, 620, 1180, 620, clamp((t - 45.9) / 0.6), C.gold, 9); }
}
function chHans(ctx, t) {   // 47.82–106.96 #5 the Whisky War
  if (t < 50.41) { rockScene(ctx, t, {}); poleFlag(ctx, (Math.floor(t * 1.5) % 2) ? 'dnk' : 'can', 900, ROCK_Y, 1.1, 1, t); bottleIcon(ctx, 830, ROCK_Y + 6, 0.6, 1, ...SCHNAPPS); bottleIcon(ctx, 1000, ROCK_Y + 6, 0.6, 1, ...WHISKY);
    card(ctx, t, 47.82, 50.41, 5, 'THE WHISKY WAR', [['dk_min', 380], ['ca_sold', 1540]]); return; }
  if (t < 61.44) {   // where it is
    const c = pmPath(PM, NARES_W, t, 50.4, 1.8); polarMap(ctx, c, { detail: c.s > 40 ? 'nares' : null, ice: 0.5 }); const [hx, hy] = mp(c, -3.35, 8.53);
    ring(ctx, hx, hy, 36, t, C.yellow); chip(ctx, 'HANS ISLAND', hx + 190, hy - 30, pop(t - 51.83) * popOut(58.7 - t), { size: 34, stroke: C.yellow });
    chip(ctx, '½ SQ MILE (1.3 KM²)', hx + 190, hy + 40, pop(t - 53.18) * popOut(58.7 - t), { size: 26 });
    iconX(ctx, '🌲', 1500, 170, 90, pop(t - 54.31), pop(t - 54.5)); iconX(ctx, '🧍', 1630, 170, 90, pop(t - 55.2), pop(t - 55.4)); iconX(ctx, '💧', 1760, 170, 90, pop(t - 55.98), pop(t - 56.2));
    if (t > 56.9) chip(ctx, 'JUST STONE 🪨', 1620, 280, pop(t - 56.94), { size: 28 });
    if (t > 58.0) { const [ex, ey] = ml(c, -75, 80.5), [gx, gy] = ml(c, -55, 80.2); chip(ctx, "CANADA'S ELLESMERE ISLAND", ex, ey, pop(t - 58.95), { size: 26, bg: '#B3121B', stroke: '#FFF' }); chip(ctx, 'GREENLAND', gx + 60, gy + 40, pop(t - 60.26), { size: 26, bg: '#C8102E', stroke: '#FFF' }); }
    return; }
  if (t < 76.26) {   // 1973: the line skips the rock
    straitTop(ctx, t, { line: clamp((t - 64.16) / 1.6), resume: clamp((t - 74.36) / 1.0) });
    stamp(ctx, '1973', 960, 120, t, 61.62, { size: 96, rot: -6, bg: 'rgba(255,255,255,0.95)', color: '#1F3C88', until: 66.0 });
    person(ctx, 'ca', 330, 820, 190, { k: pop(t - 62.63), sq: 0.015 * Math.sin(t * 5) }); person(ctx, 'dk', W - 330, 820, 190, { k: pop(t - 63.13), flip: true, sq: 0.015 * Math.sin(t * 5 + 1) });
    chip(ctx, 'SEA BORDER', 1150, 700, win(t, 64.6, 66.6), { size: 30, stroke: C.yellow }); chip(ctx, 'EASY…', 1120, 600, win(t, 66.12, 67.2), { size: 32 });
    if (t > 67.4) { styledText(ctx, '?', 960, 380, 90, { k: pop(t - 67.47), fill: C.yellow, stroke: C.goldDark }); }
    if (t > 68.3) { bubble(ctx, 520, 420, 'MINE!', 40, [-60, 120], pop(t - 68.36) * popOut(71.6 - t)); bubble(ctx, 1400, 420, 'MINE!', 40, [60, 120], pop(t - 68.67) * popOut(71.6 - t)); }
    stamp(ctx, 'SKIPPED IT', 960, 300, t, 71.86, { size: 70, rot: -6, bg: 'rgba(255,255,255,0.95)', until: 74.2 });
    if (t > 72.6 && t < 74.3) { sarrow(ctx, 1080, 600, 990, 528, clamp((t - 72.64) / 0.4), C.white, 8); chip(ctx, 'STOPS HERE', 1200, 620, pop(t - 73.17), { size: 26 }); }
    if (t > 74.3) chip(ctx, '…STARTS AGAIN', 1160, 330, pop(t - 74.36), { size: 26 }); return; }
  if (t < 89.49) {   // the swaps, 2005, the complaint
    rockScene(ctx, t, {}); const yr = Math.floor(lerp(1984, 2005, clamp((t - 78.9) / 4.2)));
    poleFlag(ctx, t < 83.2 ? ((Math.floor(t * 2) % 2) ? 'dnk' : 'can') : 'can', 900, ROCK_Y, 1.1, 1, t);
    const n = Math.floor(clamp((t - 77.9) / 4) * 8); for (let i = 0; i < n; i++) bottleIcon(ctx, 640 + i * 70 + (i % 2) * 6, ROCK_Y + 8 + (i % 3) * 8, 0.45, pop(t - 77.9 - i * 0.5), ...(i % 2 ? WHISKY : SCHNAPPS), (i % 2 ? 0.15 : -0.1));
    chip(ctx, 'FLAGS & BOTTLES 🍾', 960, 180, win(t, 77.3, 79.0), { size: 34 }); if (t > 78.9 && t < 83.2) styledText(ctx, String(yr), 960, 200, 110, { fill: C.yellow, stroke: C.goldDark, rot: -3 });
    if (t > 83.2) { stamp(ctx, '2005', 960, 140, t, 83.27, { size: 90, rot: -6, bg: 'rgba(255,255,255,0.95)', color: '#B3121B', until: 87.0 }); person(ctx, 'ca_talk', 1150, ROCK_Y + 4, 200, { k: pop(t - 84.56), sq: 0.015 * Math.sin(t * 5) }); chip(ctx, "CANADA'S DEFENCE MINISTER", 1500, 430, win(t, 84.7, 87.0), { size: 26 }); }
    if (t > 87.1) { scrollDoc(ctx, 1380, 330, 0.9, pop(t - 87.64), 'COMPLAINT', { rot: 6 }); rectFlag(ctx, 'dnk', 1380, 220, 80, pop(t - 87.7)); person(ctx, 'dk_mad', 1700, 900, 170, { k: pop(t - 87.17) }); emo(ctx, '😤', 1760, 600, 60, pop(t - 87.4)); }
    return; }
  if (t < 96.29) {   // 2022: cut it in half
    rockScene(ctx, t, { split: clamp((t - 94.46) / 0.7) }); stamp(ctx, '2022', 960, 140, t, 90.04, { size: 96, rot: -6, bg: 'rgba(255,255,255,0.95)', color: '#1E9E57', until: 94.3 });
    iconX(ctx, '⚖️', 760, 300, 90, pop(t - 92.61), pop(t - 92.85)); iconX(ctx, '💥', 1160, 300, 90, pop(t - 93.49), pop(t - 93.7));
    if (t > 94.4) { emo(ctx, '✂️', 970, 410 + 60 * clamp((t - 94.46) / 0.7), 80, 1); poleFlag(ctx, 'can', 760, ROCK_Y + 20, 1, pop(t - 94.9), t); poleFlag(ctx, 'dnk', 1180, ROCK_Y + 20, 1, pop(t - 95.0), t); kinetic(ctx, 'CUT IN HALF', 230, pop(t - 95.15), 96); }
    return; }
  // 96.29–103.68: Canada's new land border
  straitTop(ctx, t, { line: 1, resume: 1, split: 1 }); const k = pop(t - 97.6);
  ring(ctx, 960, 470, 70, t, C.yellow); chip(ctx, 'NEW LAND BORDER', 960, 610, k, { size: 32, stroke: C.yellow }); person(ctx, 'ca', 330, 820, 190, { k: 1 }); person(ctx, 'dk', W - 330, 820, 190, { k: 1, flip: true }); emo(ctx, '🤝', 960, 820, 90, pop(t - 98.37));
  if (t > 99.6) odometer(ctx, t, 99.62, 0.6, 0, 0.75, (v, u) => u < 1 ? v.toFixed(2) + ' MI' : '< 1 MILE (1.2 KM)', 960, 180, 84);
  chip(ctx, 'POPULATION: 0', 960, 300, pop(t - 102.09), { size: 32 });
}
const AKYK = pj(-141, 69.65), AKYK_S = pj(-141, 60.3), CA_N = pj(-141, 72.9), US_N = pj(-136.6, 72.7), CA_FAR = pj(-141, 76.5), US_FAR = pj(-143.8, 76.3);
function chBeaufort(ctx, t) {   // 103.68–150.79 #4 the line that points the wrong way
  if (t < 106.96) { polarMap(ctx, BEAU, { detail: 'beau', hl: { usa: 1, can: 1 } }); card(ctx, t, 103.68, 106.96, 4, 'THE LINE THAT POINTS THE WRONG WAY', [['us', 380], ['ca', 1540]]); return; }
  const far = t > 136.02 ? clamp((t - 137.5) / 1.2) * (t < 146.3 ? 1 : 1 - clamp((t - 146.3) / 1)) : 0, c = t < 108.5 ? pmPath(PM, BEAU, t, 106.96, 1.6) : pmMix(BEAU, ctr(...pj(-140, 73.2), 42, 1000, 560, BEAU.rot), far);
  polarMap(ctx, c, { detail: c.s > 50 ? 'beau' : null, hl: { usa: clamp((t - 108.65) / 0.3), can: clamp((t - 109.77) / 0.3) } });
  if (t > 108.6 && t < 146.3) chip(ctx, 'ALASKA (USA)', ...ml(c, -152, 66.5), pop(t - 108.65), { size: 28 }); if (t > 109.7 && t < 146.3) chip(ctx, 'YUKON (CANADA)', ...ml(c, -134, 64.5), pop(t - 109.77), { size: 28 });
  const P = p => mp(c, ...p);
  if (t > 112.5) lineTo2(ctx, [P(AKYK_S), P(AKYK)], clamp((t - 112.61) / 1.4), '#FFFFFF', 7); if (t > 112.9 && t < 116.0) chip(ctx, 'DEAD STRAIGHT · 141°W', ...ml(c, -146, 64), pop(t - 112.91), { size: 26 });
  if (t > 116.8) { chip(ctx, 'BEAUFORT SEA', ...ml(c, -136, 71.5), pop(t - 116.87), { size: 30 }); if (t < 120.4) styledText(ctx, '?', ...P(pj(-141, 70.8)), 90, { k: pop(t - 117.98), fill: C.yellow, stroke: C.goldDark }); }
  // the two claimed lines and the wedge
  const caK = clamp((t - 121.9) / 0.9), usK = clamp((t - 125.6) / 0.9), wedge = clamp((t - 130.3) / 0.6);
  if (wedge > 0) { ctx.save(); ctx.globalAlpha = 0.45 * wedge; ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(...P(AKYK)); ctx.lineTo(...P(CA_N)); ctx.lineTo(...P(US_N)); ctx.closePath(); ctx.fill(); ctx.restore(); if (t < 134.4) chip(ctx, '≈ NEW JERSEY · 21,000 KM²', ...mp(c, (CA_N[0] + US_N[0] + AKYK[0]) / 3 + 3.2, (CA_N[1] + US_N[1] + AKYK[1]) / 3), pop(t - 131.83) * popOut(134.4 - t), { size: 24, stroke: C.yellow }); }
  if (caK > 0) lineTo2(ctx, [P(AKYK), P(CA_N)].concat(far > 0 ? [P(CA_FAR)] : []), far > 0 ? 1 : caK, '#E63946', 8);
  if (usK > 0) lineTo2(ctx, [P(AKYK), P(US_N)].concat(far > 0 ? [P(US_FAR)] : []), far > 0 ? 1 : usK, '#5E9BFF', 8);
  if (far > 0.5) { ctx.save(); ctx.globalAlpha = 0.4; ctx.fillStyle = '#25E3FF'; ctx.beginPath(); ctx.moveTo(...P(CA_N)); ctx.lineTo(...P(CA_FAR)); ctx.lineTo(...P(US_FAR)); ctx.lineTo(...P(US_N)); ctx.closePath(); ctx.fill(); ctx.restore(); }
  if (t < 136.0) { person(ctx, 'ca', 1650, 880, 180, { k: pop(t - 120.58), sq: 0.015 * Math.sin(t * 5) }); bubble(ctx, 1600, 480, 'STRAIGHT NORTH!', 34, [40, 100], win(t, 121.2, 123.0)); person(ctx, 'us', 270, 880, 180, { k: pop(t - 123.16), sq: 0.015 * Math.sin(t * 5 + 1) }); bubble(ctx, 330, 480, 'STRAIGHT OUT FROM THE COAST!', 30, [-40, 100], win(t, 124.2, 127.2));
    if (t > 127.8 && t < 129.4) chip(ctx, 'THE COAST SLANTS ↘', 960, 160, pop(t - 128.18), { size: 32 }); if (t > 133.2) { oilRig(ctx, ...P(pj(-139.6, 71.3)), 0.9, pop(t - 134.46)); chip(ctx, 'OIL & GAS?', 960, 160, pop(t - 134.46), { size: 34, stroke: C.yellow }); } }
  if (t > 136.0 && t < 146.3) { chip(ctx, 'THE FUNNY PART…', 960, 150, win(t, 136.6, 138.8), { size: 34 }); stamp(ctx, 'THE RULES FLIP', 960, 160, t, 140.41, { size: 60, rot: -5, bg: 'rgba(255,255,255,0.95)', until: 146.2 });
    if (t > 141.5) chip(ctx, 'FURTHER OUT, EACH RULE HELPS THE OTHER SIDE', 960, 260, pop(t - 141.56), { size: 26 }); emo(ctx, '🤦', 1700, 800, 90, pop(t - 144.36)); }
  if (t > 146.27) { dim(ctx, 0.35 * clamp((t - 146.3) / 0.3)); person(ctx, 'us', 760, 900, 220, { k: pop(t - 146.4), flip: true }); person(ctx, 'ca', 1160, 900, 220, { k: pop(t - 146.5) }); emo(ctx, '🤝', 960, 560, 90, pop(t - 146.74)); stamp(ctx, 'STILL NOT SETTLED', 960, 220, t, 149.46, { size: 70, rot: -5, bg: 'rgba(255,255,255,0.95)' }); }
}
const NWP = [[-58, 64], [-63, 70], [-74, 74.1], [-84, 74.3], [-95, 74.6], [-107, 74.3], [-116, 74.6], [-124, 73.2], [-131, 71.6], [-145, 71.0], [-156.5, 71.6], [-166, 69], [-169, 65.8], [-172, 62]];
const FRANK = [[-58, 64], [-63, 70], [-74, 74.1], [-84, 74.3], [-92, 74.4], [-95.5, 72.5], [-97.5, 70.6], [-98.6, 69.4]];
const BASELINE = [[-62.5, 82.6], [-75, 83.1], [-90, 81.6], [-103, 79.9], [-113, 78.4], [-120.5, 76.7], [-125.3, 74.5], [-125.2, 71.8], [-117, 69.5], [-105, 68.3], [-95, 68.5], [-86, 66.5], [-80, 63.8], [-64.5, 61.5], [-61.5, 66.5], [-67, 71.5], [-77, 75.8], [-74, 78.5], [-66, 80.4]];
function chPassage(ctx, t) {   // 150.79–219.27 #3 the shortcut through the ice
  const c = t < 153.75 ? ARCH : t < 156.0 ? pmPath(PM, ARCH, t, 153.8, 1.8) : ARCH, ice = t < 168.5 ? 1 : 1 - 0.65 * clamp((t - 169.2) / 2.5);
  polarMap(ctx, c, { ice: 0, hl: { can: t > 176.5 && t < 189.6 ? 0.6 : (t > 205 ? 0.4 : 0) } });
  // pack ice over the channels
  ctx.save(); ctx.globalAlpha = 0.5 * ice; ctx.fillStyle = '#F4FBFF'; const r = rnd(21), zs = c.s / ARCH.s; ctx.beginPath(); for (let i = 0; i < 90; i++) { const lon = -62 - r() * 105, lat = 68 + r() * 10, [x, y] = ml(c, lon, lat), a = 18 + r() * 22, b = 10 + r() * 8; ctx.moveTo(x + a * zs, y); ctx.ellipse(x, y, a * zs, b * zs, 0, 0, 7); } ctx.fill(); ctx.restore();
  if (t < 153.75) { card(ctx, t, 150.79, 153.75, 3, 'THE SHORTCUT THROUGH THE ICE', [['ca', 380], ['us', 1540]]); return; }
  const route = NWP.map(p => ml(c, ...p));
  if (t < 168.52) { odometer(ctx, t, 153.97, 0.8, 0, 400, (v, u) => Math.round(v) + ' YEARS', 1560, 150, 80, { k: popOut(158.2 - t) });
    lineTo2(ctx, route, clamp((t - 156.2) / 2.6), C.yellow, 7, [18, 10]); chip(ctx, 'NORTHWEST PASSAGE', 960, 150, pop(t - 158.37), { size: 36, stroke: C.yellow });
    if (t > 159.8 && t < 161.6) emo(ctx, '💀', 1300, 260, 70, pop(t - 159.86));
    if (t > 161.6) { stamp(ctx, '1845', 1560, 260, t, 161.78, { size: 70, rot: -6, bg: 'rgba(255,255,255,0.95)', color: '#5A3A1E' }); const [fx, fy] = lineTo2(ctx, FRANK.map(p => ml(c, ...p)), clamp((t - 163.6) / 2.4), '#F4F1EA', 5, [8, 8]);
      const sink = clamp((t - 166.71) / 0.8); ctx.save(); ctx.globalAlpha = 1 - sink * 0.85; shipSide(ctx, fx - 30, fy + 10, 0.32, pop(t - 163.6), { kind: 'sail' }); shipSide(ctx, fx + 30, fy + 22, 0.32, pop(t - 163.7), { kind: 'sail' }); ctx.restore();
      chip(ctx, 'SIR JOHN FRANKLIN · 129 MEN', 1560, 370, pop(t - 163.22), { size: 26 }); stamp(ctx, 'NONE CAME BACK', 1560, 470, t, 166.71, { size: 46, rot: -5, bg: 'rgba(255,255,255,0.95)' }); }
    return; }
  lineTo2(ctx, route, 1, C.yellow, 7, [18, 10]);
  if (t < 176.47) { chip(ctx, 'THE ICE IS THINNING', 960, 150, win(t, 169.16, 171.0), { size: 34 }); chip(ctx, 'ATLANTIC', ...route[0], pop(t - 171.13), { size: 30 }); chip(ctx, 'PACIFIC', ...route[route.length - 1], pop(t - 171.7), { size: 30 });
    if (t > 172.4) emo(ctx, '🚢', ...route[Math.min(route.length - 1, Math.floor(clamp((t - 172.4) / 4) * route.length))], 60, 1); if (t > 174.9) kinetic(ctx, 'WHOSE WATER IS IT?', 160, pop(t - 174.94), 80); return; }
  if (t < 189.61) { person(ctx, 'ca', 260, 900, 190, { k: pop(t - 176.58), sq: 0.015 * Math.sin(t * 5) }); bubble(ctx, 380, 470, 'CANADIAN WATER', 34, [-60, 110], win(t, 177.3, 182.4)); if (t > 181.7) chip(ctx, '= LIKE A LAKE 🏞️', 380, 620, pop(t - 181.86) * popOut(182.4 - t), { size: 28 });
    person(ctx, 'us', 1660, 900, 190, { k: pop(t - 182.5), flip: true, sq: 0.015 * Math.sin(t * 5 + 1) }); bubble(ctx, 1540, 470, 'INTERNATIONAL STRAIT', 32, [60, 110], pop(t - 183.54));
    if (t > 184.1) { chip(ctx, 'CONNECTS 2 OCEANS', 960, 150, pop(t - 184.16), { size: 32 }); } if (t > 187.2) { const u = clamp((t - 187.2) / 2.2), i = Math.min(route.length - 2, Math.floor(u * (route.length - 1))); emo(ctx, '🚢', ...route[i], 60, 1); chip(ctx, 'NO PERMISSION NEEDED?', 960, 230, pop(t - 188.3), { size: 26 }); }
    return; }
  if (t < 208.87) { const u1 = clamp((t - 193.1) / 2.2), u2 = clamp((t - 197.8) / 2.8); if (t < 196) { const p1 = lineTo2(ctx, route.slice(0, 9), u1, '#FFFFFF', 4); shipSide(ctx, p1[0], p1[1] - 10, 0.42, pop(t - 193.15), { kind: 'tanker', flip: false }); chip(ctx, '1969 · TANKER MANHATTAN', 960, 150, pop(t - 191.37), { size: 32 }); if (t > 194.3) emo(ctx, '💥', p1[0] + 70, p1[1] - 20, 50, pop(t - 194.35)); }
    else if (t < 201.2) { const p2 = lineTo2(ctx, route.slice(0, 9), u2, '#FFFFFF', 4); shipSide(ctx, p2[0], p2[1] - 10, 0.42, pop(t - 196.0), { kind: 'ice' }); chip(ctx, '1985 · U.S. ICEBREAKER POLAR SEA', 960, 150, pop(t - 195.89), { size: 32 }); stamp(ctx, 'DIDN\'T ASK', 960, 260, t, 200.21, { size: 54, rot: -5, bg: 'rgba(255,255,255,0.95)' }); }
    else { person(ctx, 'ca_mad', 300, 900, 200, { k: pop(t - 201.26), sq: 0.03 * Math.sin(t * 9) }); stamp(ctx, 'FURIOUS', 300, 520, t, 201.94, { size: 56, rot: -8, bg: 'rgba(255,255,255,0.95)' });
      const bl = BASELINE.map(p => ml(c, ...p)); bl.push(bl[0]); if (t > 206.2) { ctx.save(); ctx.globalAlpha = 0.35 * clamp((t - 206.34) / 0.5); ctx.fillStyle = '#D52B1E'; ctx.beginPath(); bl.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p)); ctx.closePath(); ctx.fill(); ctx.restore(); }
      lineTo2(ctx, bl, clamp((t - 203.72) / 2.2), '#FFFFFF', 6, [16, 10]); if (t > 207.4) kinetic(ctx, 'ALL CANADIAN 🇨🇦', 160, pop(t - 207.55), 76); }
    return; }
  // 208.87–219.27 the 1988 deal
  dim(ctx, 0.5); stamp(ctx, '1988', 960, 140, t, 209.81, { size: 90, rot: -6, bg: 'rgba(255,255,255,0.95)', color: '#1F3C88' }); scrollDoc(ctx, 960, 470, 1.05, pop(t - 211.23), 'THE DEAL', { rot: -3 });
  person(ctx, 'us_talk', 470, 920, 220, { k: pop(t - 212.21) }); bubble(ctx, 520, 400, 'MAY WE?', 40, [-40, 100], win(t, 212.6, 215.0)); person(ctx, 'ca_talk', 1450, 920, 220, { k: pop(t - 214.66), flip: true }); bubble(ctx, 1400, 400, 'YES 👍', 40, [40, 100], win(t, 215.16, 216.4));
  stamp(ctx, 'AGREE TO DISAGREE', 960, 760, t, 217.63, { size: 62, rot: -5, bg: 'rgba(255,255,255,0.95)', color: '#1E9E57' });
}
const SIGN = ['usa', 'gbr', 'fra2', 'ita', 'jpn', 'nld', 'nor', 'swe', 'dnk', 'deu', 'rus', 'chn', 'ind', 'can', 'pol', 'aut', 'fin', 'esp', 'ven'];
function townCard(ctx, t, k) {   // Barentsburg cutaway on an ice backdrop
  cutWorld(ctx, k, 'ice', t); if (k < 1) return; ctx.fillStyle = '#F4FBFF'; ctx.fillRect(0, 760, W, 320); ctx.strokeStyle = '#B9D3E2'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 760); ctx.lineTo(W, 760); ctx.stroke();
  const b = (x, w, h, col, k2) => { if (k2 <= 0) return; ctx.save(); ctx.translate(x, 760); ctx.scale(1, k2); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(-w / 2, -h, w, h); ctx.strokeRect(-w / 2, -h, w, h); ctx.fillStyle = '#FFD86B'; for (let yy = -h + 30; yy < -30; yy += 50) for (let xx = -w / 2 + 24; xx < w / 2 - 20; xx += 46) { ctx.fillRect(xx, yy, 20, 24); ctx.strokeRect(xx, yy, 20, 24); } ctx.restore(); };
  b(420, 260, 300, '#C9A27A', pop(t - 247.6)); b(1500, 300, 260, '#8FB3C9', pop(t - 247.8)); b(760, 200, 220, '#D9C9A8', pop(t - 247.95));
  ctx.save(); ctx.strokeStyle = '#333'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(1250, 760); ctx.lineTo(1250, 520); ctx.stroke(); ctx.restore(); poleFlag(ctx, 'rus', 1250, 560, 1.0, pop(t - 248.2), t);
  if (t > 250.2) { ctx.save(); ctx.translate(420, 420); ctx.scale(pop(t - 250.28), pop(t - 250.28)); ctx.fillStyle = '#B3121B'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(-150, -40, 300, 80); ctx.strokeRect(-150, -40, 300, 80); setFont(ctx, 'Montserrat', 40); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('БАРЕНЦБУРГ', 0, 3); ctx.restore(); }
  if (t > 251.2) { const k3 = pop(t - 251.25); ctx.save(); ctx.translate(1020, 760); ctx.scale(k3, k3); ctx.fillStyle = '#8A8F94'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(-70, -160, 140, 160); ctx.strokeRect(-70, -160, 140, 160); ctx.beginPath(); ctx.moveTo(-80, -160); ctx.quadraticCurveTo(0, -260, 80, -160); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -300, 52, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-34, -270); ctx.quadraticCurveTo(0, -220, 34, -270); ctx.fill(); ctx.stroke(); ctx.restore(); chip(ctx, 'LENIN', 1020, 360, k3, { size: 30 }); }
}
function chSvalbard(ctx, t) {   // 219.27–270.54 #2 the islands that belong to everyone
  if (t < 222.68) { polarMap(ctx, SVAL, { detail: 'sval', hl: { svalbard: 1 } }); card(ctx, t, 219.27, 222.68, 2, 'THE ISLANDS THAT BELONG TO EVERYONE', [['no', 380], ['ru', 1540]]); return; }
  if (t < 233.92) { const c = t < 225 ? pmPath(PM, SVAL, t, 222.7, 2.0) : SVAL; polarMap(ctx, c, { detail: c.s > 50 ? 'sval' : null, hl: { nor: clamp((t - 223.47) / 0.3) * (c.s > 50 ? 0 : 1), svalbard: clamp((t - 224.92) / 0.3) }, ice: 0.6 });
    if (t < 225.2) poleMark(ctx, c, pop(t - 224.04)); chip(ctx, 'SVALBARD', ...mp(c, 10.6, 2.6), pop(t - 224.92), { size: 36, stroke: C.yellow });
    if (t > 227.2) { const r = rnd(3); for (let i = 0; i < 9; i++) emo(ctx, '🐻‍❄️', 1440 + (i % 3) * 110, 300 + Math.floor(i / 3) * 100, 60, pop(t - 227.39 - i * 0.05)); for (let i = 0; i < 5; i++) emo(ctx, '🧍', 1440 + (i % 3) * 110, 680 + Math.floor(i / 3) * 90, 54, pop(t - 228.16 - i * 0.05)); chip(ctx, 'MORE BEARS THAN PEOPLE', 1550, 200, pop(t - 227.4), { size: 24 }); }
    if (t > 228.9) { person(ctx, 'no', 300, 900, 200, { k: pop(t - 228.96), sq: 0.015 * Math.sin(t * 5) }); rectFlag(ctx, 'nor', ...mp(c, 10.3, 5.0), 80, pop(t - 229.47)); }
    stamp(ctx, '1920', 300, 300, t, 230.37, { size: 80, rot: -6, bg: 'rgba(255,255,255,0.95)', color: '#BA0C2F' }); chip(ctx, 'ON ONE CONDITION…', 300, 410, pop(t - 232.37), { size: 28, stroke: C.yellow }); return; }
  if (t < 244.56) { parchment(ctx, t, 1); scrollDoc(ctx, 480, 520, 1.6, pop(t - 234.1), 'SVALBARD TREATY', { rot: -3 });
    [['🐟', 237.29, 'FISH'], ['🎯', 237.88, 'HUNT'], ['⛏️', 238.3, 'MINE']].forEach(([e, t0, lab], i) => { emo(ctx, e, 1000 + i * 180, 240, 90, pop(t - t0)); chip(ctx, lab, 1000 + i * 180, 330, pop(t - t0 - 0.05), { size: 26 }); });
    chip(ctx, 'EQUAL TERMS FOR EVERY SIGNER', 1180, 430, pop(t - 239.12), { size: 30, stroke: C.yellow });
    SIGN.forEach((iso, i) => rectFlag(ctx, iso, 900 + (i % 7) * 100, 540 + Math.floor(i / 7) * 80, 76, pop(t - 240.17 - i * 0.05), Math.sin(i * 7) * 0.06));
    if (t > 241.8) { rectFlag(ctx, 'prk', 1600, 780, 200, pop(t - 241.88), -0.06); chip(ctx, 'NORTH KOREA · 2016', 1600, 920, pop(t - 243.05), { size: 30, stroke: C.yellow }); emo(ctx, '😮', 1760, 650, 70, pop(t - 242.3)); }
    return; }
  if (t < 255.69) { if (t < 247.5) { polarMap(ctx, pmMix(SVAL, ctr(10.25, 6.1, 220), (t - 244.6) / 2.4), { detail: 'sval', hl: { svalbard: 0.6 } }); person(ctx, 'ru', 1600, 900, 200, { k: pop(t - 246.61) }); chip(ctx, 'TOOK IT SERIOUSLY', 1600, 640, pop(t - 245.75), { size: 26 }); if (t > 246.6) { const cc = pmMix(SVAL, ctr(10.25, 6.1, 220), (t - 244.6) / 2.4); ring(ctx, ...mp(cc, 10.25, 6.11), 40, t, C.yellow); } return; }
    townCard(ctx, t, 1); chip(ctx, 'BARENTSBURG · A RUSSIAN COAL TOWN', 960, 120, pop(t - 247.6), { size: 34, stroke: C.yellow });
    if (t > 252.3) chip(ctx, 'A FEW HUNDRED RESIDENTS', 960, 200, pop(t - 252.4), { size: 28 }); if (t > 253.8) { stamp(ctx, 'ON NORWEGIAN SOIL', 1500, 860, t, 253.87, { size: 50, rot: -5, bg: 'rgba(255,255,255,0.95)', color: '#BA0C2F' }); rectFlag(ctx, 'nor', 1500, 960, 70, pop(t - 254.0)); }
    return; }
  // 255.69–267.32 share, melt, fight
  polarMap(ctx, SVAL, { detail: 'sval', hl: { svalbard: 0.6 }, ice: 0 }); person(ctx, 'no', 300, 900, 200, { k: 1, sq: 0.015 * Math.sin(t * 5) }); person(ctx, 'ru', 1620, 900, 200, { k: 1, flip: true, sq: 0.015 * Math.sin(t * 5 + 1) });
  chip(ctx, 'OWNS IT…', 300, 640, win(t, 255.93, 258.8), { size: 28 }); chip(ctx, '…BUT HAS TO SHARE', 300, 640, pop(t - 258.8), { size: 28 });
  const r = rnd(8); for (let i = 0; i < 10; i++) { const x = 600 + r() * 700, y = 200 + r() * 600; emo(ctx, '🐟', x + Math.sin(t * 1.5 + i) * 20, y, 44, pop(t - 261.49 - i * 0.06)); }
  if (t > 259.1) chip(ctx, 'THE ICE IS MELTING', 960, 120, win(t, 259.17, 261.4), { size: 30 }); oilRig(ctx, 1240, 700, 0.9, pop(t - 262.74)); if (t > 262.7) chip(ctx, 'OIL?', 1240, 560, pop(t - 262.74), { size: 30 });
  if (t > 265.6) { swords(ctx, 960, 420, 1.2, pop(t - 265.78), t); stamp(ctx, 'A VERY REAL FIGHT', 960, 600, t, 266.0, { size: 60, rot: -5, bg: 'rgba(255,255,255,0.95)' }); }
}
function poleCam(t) {   // camera on the cross-section during the dive
  if (t < 286.5) return { sc: 0.5, top: 330 }; const d = subDepth(t);
  if (t < 293.9) { const u = easeIO((t - 286.5) / 1.0); return { sc: lerp(0.5, 1, u), top: lerp(330, Math.max(800 - FLOOR, Math.min(560, 640 - d)), u) }; }
  const u = easeIO((t - 293.9) / 0.9); return { sc: lerp(1, 0.5, u), top: lerp(800 - FLOOR, 330, u) }; }
function subDepth(t) { return lerp(-10, FLOOR - 120, easeIO((t - 287.3) / 3.0)); }
function shelfDiagram(ctx, t, t0) {   // blueprint: land, shelf, the 200-mile mark and beyond
  cutWorld(ctx, 1, 'blueprint', t); ctx.save(); ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(80,170,255,0.35)'; ctx.fillRect(0, 420, W, 520); ctx.strokeStyle = '#FFF'; ctx.lineWidth = 4; ctx.beginPath(); for (let x = 0; x <= W; x += 20) ctx.lineTo(x, 420 + Math.sin(x * 0.03 + t * 3) * 6); ctx.stroke();
  const ground = new Path2D(); ground.moveTo(0, 330); ground.lineTo(320, 330); ground.lineTo(360, 440); ground.lineTo(1300, 560); ground.quadraticCurveTo(1380, 580, 1430, 860); ground.lineTo(W, 900); ground.lineTo(W, 940); ground.lineTo(0, 940); ground.closePath();
  ctx.fillStyle = '#0B3E73'; ctx.fill(ground); ctx.strokeStyle = '#FFF'; ctx.lineWidth = 6; ctx.stroke(ground);
  const x200 = 900; ctx.setLineDash([14, 10]); ctx.strokeStyle = C.yellow; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x200, 360); ctx.lineTo(x200, 900); ctx.stroke(); ctx.setLineDash([]); chip(ctx, '200 MILES', x200, 330, pop(t - t0), { size: 28 });
  ctx.restore(); return ground; }
function chPole(ctx, t) {   // 267.32–358.81 #1 the North Pole itself
  if (t < 270.54) { polarMap(ctx, PM, { ice: 1 }); poleMark(ctx, PM, 1); card(ctx, t, 267.32, 270.54, 1, 'THE NORTH POLE ITSELF', [['ru', 300], ['dk', 1540], ['ca', 1810]]); return; }
  if (t < 275.8) { const cam = { sc: 0.5, top: 330 }, { sY, fY } = seaColumn(ctx, t, cam); stamp(ctx, 'NOT LAND', 960, 120, t, 271.33, { size: 70, rot: -6, bg: 'rgba(255,255,255,0.95)' }); chip(ctx, 'FLOATING SEA ICE', 560, sY + 70, pop(t - 272.48), { size: 32, stroke: C.cyan });
    if (t > 274.0) { sarrow(ctx, 260, sY + 30, 260, fY - 20, clamp((t - 274.05) / 0.6), C.yellow, 12); odometer(ctx, t, 274.68, 0.6, 0, 2, (v, u) => u < 1 ? v.toFixed(1) + ' MI' : '2+ MILES DEEP', 620, 640, 80); } return; }
  if (t < 285.0) { const c = PM; polarMap(ctx, c, { ice: 1, eez: clamp((t - 278.5) / 1.4) }); poleMark(ctx, c, 1);
    if (t < 278.4) { const [gx, gy] = ml(c, -32, 83.6); lineTo2(ctx, [mp(c, 0, 0), [gx, gy]], clamp((t - 276.1) / 0.8), C.yellow, 6, [12, 8]); odometer(ctx, t, 276.18, 0.8, 0, 400, (v, u) => (u < 1 ? Math.round(v) : '400+') + ' MILES', 960, 150, 80); chip(ctx, 'TO THE NEAREST COAST', 960, 250, pop(t - 277.43), { size: 30 }); }
    else { chip(ctx, '200 NAUTICAL MILES FROM EACH COAST', 960, 150, pop(t - 279.6), { size: 32 }); stamp(ctx, 'NOBODY', 960, 430, t, 283.77, { size: 70, rot: -6, bg: 'rgba(255,255,255,0.95)' }); }
    return; }
  if (t < 295.87) { const cam = poleCam(t), { sy, sY, fY } = seaColumn(ctx, t, cam); stamp(ctx, '2007', 960, 140, t, 285.54, { size: 100, rot: -6, bg: 'rgba(255,255,255,0.95)', color: '#0039A6', until: 288.4 });
    if (t < 288.4) { person(ctx, 'ru', 1500, sY + 10, 200, { k: pop(t - 286.75) * popOut(288.4 - t) }); }
    const d = subDepth(t), planted = clamp((t - 291.39) / 0.5); for (const [dx, dd] of [[-80, 0], [110, 60]]) subm(ctx, 860 + dx, sy(Math.max(-10, d - dd)), cam.sc * 0.8, t, clamp((d - 300) / 300)); chip(ctx, '2 SMALL SUBMARINES', 960, 250, win(t, 287.4, 288.6), { size: 30 });
    if (t > 288.7 && t < 293.9) { odometer(ctx, t, 288.71, 1.3, 0, 14000, (v, u) => (u < 1 ? Math.round(v / 100) * 100 : 14000).toLocaleString('en-US') + ' FT', 960, 140, 92, { k: popOut(293.9 - t) }); chip(ctx, 'ALMOST · 4.3 KM', 960, 240, pop(t - 290.12) * popOut(293.9 - t), { size: 30 }); }
    titaniumFlag(ctx, 1080, fY + 14 * cam.sc, cam.sc, planted, t); if (t > 291.8 && t < 293.9) chip(ctx, 'TITANIUM FLAG 🇷🇺', 1340, sy(FLOOR) - 320 * cam.sc, pop(t - 291.81), { size: 32 });
    if (t > 294.3) { sarrow(ctx, 1300, fY - 30, 1300, sY + 70, clamp((t - 294.4) / 0.5), C.yellow, 12); chip(ctx, 'RIGHT UNDER THE POLE', 960, 150, pop(t - 294.43), { size: 36, stroke: C.yellow }); } return; }
  if (t < 302.3) { darkBg(ctx, '#3A0A12', '#7A1F1F'); rays(ctx, t, 'rgba(255,255,255,0.05)'); person(ctx, 'ca_talk', 520, 980, 300, { k: pop(t - 296.0), sq: 0.015 * Math.sin(t * 5) }); chip(ctx, "CANADA'S FOREIGN MINISTER", 520, 400, pop(t - 296.39), { size: 28 });
    bubble(ctx, 1240, 300, "THIS ISN'T THE 15TH CENTURY!", 44, [-120, 110], pop(t - 297.93)); bubble(ctx, 1240, 560, "YOU CAN'T JUST GO AROUND PLANTING FLAGS", 34, [-120, 60], pop(t - 299.43)); return; }
  if (t < 314.46) { if (t < 304.0) { const cam = { sc: 0.5, top: 330 }, { fY } = seaColumn(ctx, t, cam); titaniumFlag(ctx, 1080, fY + 7, 0.5, 1, t); stamp(ctx, 'A STUNT', 1080, 560, t, 303.3, { size: 70, rot: -8, bg: 'rgba(255,255,255,0.95)' }); return; }
    const ground = shelfDiagram(ctx, t, 309.5); chip(ctx, "IT'S ABOUT ROCK 🪨", 960, 120, pop(t - 304.14), { size: 36, stroke: C.yellow }); person(ctx, 'ca', 170, 336, 140, { k: 1 }); chip(ctx, 'THE SEA RULES (UN)', 1500, 220, pop(t - 306.34), { size: 28 });
    if (t > 309.0) { ctx.save(); ctx.clip(ground); ctx.globalAlpha = 0.45 * clamp((t - 309.26) / 0.4); ctx.fillStyle = C.gold; ctx.fillRect(900, 330, 600, 620); ctx.restore(); chip(ctx, 'CLAIM BEYOND 200 MILES', 1180, 760, pop(t - 309.52), { size: 28, stroke: C.yellow }); }
    if (t > 310.8) { const sk = clamp((t - 311.84) / 0.9); ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(360, 440); ctx.lineTo(lerp(360, 1300, sk), lerp(440, 560, sk)); ctx.stroke(); ctx.restore(); chip(ctx, 'IF THE CONTINENTAL SHELF KEEPS GOING →', 760, 660, pop(t - 310.88), { size: 28 }); } return; }
  if (t < 328.88) { const c = t < 315.5 ? pmPath(PM, PM, t, 314.5, 1) : PM; polarMap(ctx, c, { ice: 0.6, hl: { rus: clamp((t - 320.67) / 0.3), grl: clamp((t - 321.76) / 0.3), can: clamp((t - 322.39) / 0.3) } }); ridge(ctx, c, clamp((t - 315.9) / 2.8), t); poleMark(ctx, c, 1);
    chip(ctx, 'LOMONOSOV RIDGE', 1240, 300, pop(t - 317.44), { size: 32, stroke: C.yellow }); odometer(ctx, t, 318.74, 1.0, 0, 1100, (v, u) => (u < 1 ? Math.round(v / 10) * 10 : 1100).toLocaleString('en-US') + ' MILES', 1240, 170, 80, { k: popOut(323.0 - t) }); chip(ctx, '≈ 1,800 KM', 1240, 400, pop(t - 319.95) * popOut(323.0 - t), { size: 28 });
    [['ru', 1640, 323.15, 'PART OF RUSSIA!'], ['dk', 960, 325.04, 'PART OF GREENLAND!'], ['ca', 280, 326.68, 'PART OF CANADA!']].forEach(([nm, x, t0, txt], i) => { if (t < t0 - 0.1) return; person(ctx, nm, x, 880, 190, { k: pop(t - t0) }); bubble(ctx, x, 520, txt, 28, [0, 90], pop(t - t0 - 0.1)); }); return; }
  if (t < 336.83) { const c = PM; polarMap(ctx, c, { ice: 0.6 }); ridge(ctx, c, 1, t); ['dnk', 'can', 'rus'].forEach((z, i) => zone(ctx, c, z, clamp((t - 329.73 - i * 0.3) / 0.6), t, z === 'dnk' && t > 333.9 ? 0.6 : 0.34)); poleMark(ctx, c, 1);
    chip(ctx, 'FILED WITH THE UNITED NATIONS 🇺🇳', 960, 120, pop(t - 330.6), { size: 32 }); if (t > 332.6) ring(ctx, c.x, c.y - 50, 90, t, C.white); stamp(ctx, 'ALL 3 COVER THE POLE', 1500, 260, t, 332.62, { size: 46, rot: -5, bg: 'rgba(255,255,255,0.95)' });
    if (t > 333.9) chip(ctx, "DENMARK'S ALONE > TEXAS 🤠", 1500, 760, pop(t - 334.94), { size: 30, stroke: C.yellow }); return; }
  if (t < 347.16) { const c = pmMix(PM, ctr(-14, -6, 26, 1000, 470), (t - 337.0) / 1.2); polarMap(ctx, c, { ice: 0.6, hl: { usa: clamp((t - 337.08) / 0.3) } }); person(ctx, 'us', 1740, 900, 200, { k: pop(t - 337.08), flip: true });
    stamp(ctx, 'NEVER RATIFIED', 1640, 520, t, 338.32, { size: 46, rot: -5, bg: 'rgba(255,255,255,0.95)', until: 341.9 }); if (t > 340.9 && t < 342.1) chip(ctx, 'NO UN CLAIM 🚫', 960, 140, pop(t - 340.94), { size: 34 });
    if (t > 342.1) { stamp(ctx, '2023', 960, 140, t, 342.24, { size: 80, rot: -6, bg: 'rgba(255,255,255,0.95)', color: '#1F3C88' }); zone(ctx, c, 'usa', clamp((t - 344.3) / 0.7), t, 0.5); if (t > 345.8) chip(ctx, 'ITS OWN MAP 🇺🇸', ...mp(c, -15.5, -8), pop(t - 345.92), { size: 30, stroke: C.yellow }); } return; }
  // 347.16–358.81 the catch
  darkBg(ctx, '#0D2F5A', '#1F5FA8'); rays(ctx, t, 'rgba(255,255,255,0.05)'); chip(ctx, 'THE UN PANEL', 960, 110, pop(t - 348.28), { size: 40 }); emo(ctx, '🔬', 960, 265, 120, pop(t - 349.28)); chip(ctx, 'ONLY CHECKS THE SCIENCE', 960, 395, pop(t - 349.69), { size: 32 });
  chip(ctx, 'DOES THE SHELF REACH? ✅', 560, 500, pop(t - 351.26), { size: 32 }); chip(ctx, 'WHO WINS? ❌', 1360, 500, pop(t - 353.65), { size: 32, stroke: C.red });
  if (t > 356.0) { [['ru', 660], ['dk', 960], ['ca', 1260]].forEach(([nm, x], i) => person(ctx, nm, x, 900, 150, { k: pop(t - 356.28 - i * 0.1), sq: 0.015 * Math.sin(t * 5 + i) })); stamp(ctx, 'ONLY THEY CAN SETTLE IT', 960, 615, t, 357.71, { size: 46, rot: -4, bg: 'rgba(255,255,255,0.95)', color: '#1E9E57' }); }
}
function chEnd(ctx, t) {   // 358.81–end: up for grabs… ended the way it began
  if (t < 362.9) { const c = PM; polarMap(ctx, c, { ice: 1 }); ['rus', 'dnk', 'can', 'nor', 'usa'].forEach(z => zone(ctx, c, z, 1, t)); poleMark(ctx, c, 1); kinetic(ctx, 'WHO OWNS THE ARCTIC?', 160, pop(t - 359.07), 84); stamp(ctx, 'STILL UP FOR GRABS', 960, 780, t, 362.06, { size: 56, rot: -5, bg: 'rgba(255,255,255,0.95)' }); return; }
  rockScene(ctx, t, { split: clamp((t - 368.45) / 0.8) }); chip(ctx, 'THE ONLY ONE FULLY SETTLED', 960, 150, win(t, 363.3, 366.6), { size: 34, stroke: C.yellow });
  person(ctx, 'ca_sold', 700, ROCK_Y + 4, 190, { k: pop(t - 366.82), sq: 0.015 * Math.sin(t * 5) }); person(ctx, 'dk_min', 1240, ROCK_Y + 4, 190, { k: pop(t - 366.99), flip: true, sq: 0.015 * Math.sin(t * 5 + 1) });
  if (t > 368.4) { poleFlag(ctx, 'can', 800, ROCK_Y + 20, 0.9, pop(t - 368.6), t); poleFlag(ctx, 'dnk', 1120, ROCK_Y + 20, 0.9, pop(t - 368.7), t); }
  if (t > 369.9) { bottleIcon(ctx, 920, ROCK_Y + 8, 0.55, pop(t - 370.04), ...WHISKY, 0.2); bottleIcon(ctx, 1020, ROCK_Y + 8, 0.55, pop(t - 370.1), ...SCHNAPPS, -0.2); emo(ctx, '🥂', 970, 300, 90, pop(t - 370.85)); }
}
const END = 371.7;
const CUTS = [23.24, 30.36, 47.82, 50.41, 61.44, 76.26, 89.49, 96.29, 103.68, 106.96, 146.27, 150.79, 153.75, 208.87, 219.27, 222.68, 233.92, 244.56, 247.5, 255.69, 267.32, 270.54, 275.8, 285.0, 295.87, 302.3, 304.0, 314.46, 328.88, 336.83, 347.16, 358.81, 362.9];
function scene(ctx, t) {
  if (t < 30.36) chOpen(ctx, t); else if (t < 47.82) chRing(ctx, t); else if (t < 103.68) chHans(ctx, t); else if (t < 150.79) chBeaufort(ctx, t); else if (t < 219.27) chPassage(ctx, t);
  else if (t < 267.32) chSvalbard(ctx, t); else if (t < 358.81) chPole(ctx, t); else chEnd(ctx, t);
  const cards = [[47.82, 50.41], [103.68, 106.96], [150.79, 153.75], [219.27, 222.68], [267.32, 270.54]], inCard = cards.some(([a, b]) => t > a && t < b);
  const litN = t < 47.82 ? 0 : t < 103.68 ? 5 : t < 150.79 ? 4 : t < 219.27 ? 3 : t < 267.32 ? 2 : t < 358.81 ? 1 : 0; if (litN && !inCard) countRow5(ctx, t, litN);
  for (const tc of CUTS) { const d = t - tc; if (d > -0.15 && d < 0.15) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(d) / 0.15; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  flash(ctx, clamp((t - 6.85) / 0.3)); flash(ctx, clamp((t - 94.46) / 0.3)); flash(ctx, clamp((t - 291.39) / 0.3), '#FFF2B0'); flash(ctx, clamp((t - 368.45) / 0.3));
  if (t > END) { const kc = clamp((t - END) / 0.4); dim(ctx, 0.9 * kc); title(ctx, 'WHO OWNS THE ARCTIC?', 300, pop(t - END - 0.05), 110);
    chip(ctx, 'SUBSCRIBE · EVERY BORDER HAS A STORY', W / 2, 770, pop(t - END - 0.6), { size: 34 }); atlasSeal(ctx, W / 2, 120, pop(t - END - 0.8));
    [['us', 360], ['ca', 660], ['dk', 960], ['no', 1260], ['ru', 1560]].forEach(([nm, x], i) => person(ctx, nm, x, 1060, 150, { k: pop(t - END - 0.3 - i * 0.08), sq: 0.015 * Math.sin(t * 5 + i) })); }
}
const QUESTION = 'WHICH COUNTRY SHOULD GET THE NORTH POLE? 👇';
const NOSUBS = new URLSearchParams(location.search).has('nosubs');
function drawText(ctx, t) { if (NOSUBS) return; for (const [t0, t1, txt] of CAPTIONS) { const k = win(t, t0, t1, .2, .14); if (k > 0) styledText(ctx, txt, W / 2, CAPTION.y + 80, CAPTION.size, { k, shadow: CAPTION.shadow, maxW: 1700 }); } }
function vignette(ctx) { const g = ctx.createRadialGradient(W / 2, H * .5, H * .45, W / 2, H * .5, H * 1.0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.4)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function renderAt(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  scene(ctx, t); vignette(ctx); if (t < END) drawText(ctx, t);
  if (t > END + 0.2) styledText(ctx, QUESTION, W / 2, 560, 62, { k: pop(t - END - 0.2), fill: C.yellow, stroke: C.goldDark, rot: -2, maxW: 1700 });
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
