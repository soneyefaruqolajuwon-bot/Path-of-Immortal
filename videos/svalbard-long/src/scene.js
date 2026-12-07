// ================================================================== Who really owns Svalbard? (16:9) — a journey, not a countdown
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
const SVAL = ctr(10.6, 5.6, 92, 960, 470, rotFor(16)), REG = ctr(...pj(25, 74.2), 40, 960, 540, rotFor(25));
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
  const m = cMat(c), det = o.detail && c.s >= ({ nares: 100, beau: 55, sval: 80, barents: 18 })[o.detail] ? o.detail : null, land = new Path2D(); land.addPath(polarPath(det || 'arctic'), m);
  if (o.eez > 0) { ctx.save(); ctx.globalAlpha = 0.28 * o.eez; ctx.strokeStyle = '#BFE6F5'; ctx.lineJoin = 'round'; ctx.lineWidth = 2 * 3.33 * c.s * easeOut(o.eez); ctx.stroke(land); ctx.restore(); }
  const drawLand = (p) => { ctx.save(); ctx.translate(6, 9); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fill(p, 'evenodd'); ctx.restore(); ctx.save(); ctx.strokeStyle = 'rgba(44,106,120,0.6)'; ctx.lineWidth = 12; ctx.stroke(p); ctx.restore();
    ctx.fillStyle = C.land; ctx.fill(p, 'evenodd'); ctx.save(); ctx.clip(p, 'evenodd'); ctx.globalAlpha = 0.85; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore(); };
  const hl = (keys) => { for (const key of keys) { const a = (o.hl && o.hl[key]) || 0; if (a <= 0) continue; const p = new Path2D(); p.addPath(polarPath(key), m); ctx.save(); ctx.globalAlpha = 0.7 * a; ctx.fillStyle = HL[key]; ctx.fill(p, 'evenodd'); ctx.restore(); } };
  drawLand(land); hl(det === "sval" ? ["svalbard", "rus"] : ["rus", "grl", "can", "usa", "nor", "svalbard"]); ctx.strokeStyle = C.coast; ctx.lineWidth = 2.2; ctx.stroke(land);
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
function atlasSeal(ctx, x, y, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.15); ctx.scale(k, k); ctx.strokeStyle = C.gold; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, 0, 92, 0, 7); ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 78, 0, 7); ctx.stroke();
  setFont(ctx, 'Montserrat', 32); ctx.fillStyle = C.gold; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('ATLASLY', 0, -4); setFont(ctx, 'Montserrat', 13); ctx.fillText('EVERY BORDER HAS A STORY', 0, 28); ctx.restore(); }
Object.assign(ISO_FLAG, {
  tha: triH(['#A51931', '#F4F5F8', '#2D2A4A', '#2D2A4A', '#F4F5F8', '#A51931']),
  phl: (g, x, y, w, h) => { g.fillStyle = '#0038A8'; g.fillRect(x, y, w, h / 2); g.fillStyle = '#CE1126'; g.fillRect(x, y + h / 2, w, h / 2); g.fillStyle = '#FFF'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w * 0.43, y + h / 2); g.lineTo(x, y + h); g.closePath(); g.fill(); g.fillStyle = '#FCD116'; g.beginPath(); g.arc(x + w * 0.15, y + h / 2, h * 0.1, 0, 7); g.fill(); },
  sov: (g, x, y, w, h) => { g.fillStyle = '#CC0000'; g.fillRect(x, y, w, h); g.fillStyle = '#FFD700'; starPath(g, x + w * 0.16, y + h * 0.2, h * 0.08); g.fill(); g.strokeStyle = '#FFD700'; g.lineWidth = Math.max(1, h * 0.05); g.beginPath(); g.arc(x + w * 0.16, y + h * 0.42, h * 0.1, Math.PI * 0.1, Math.PI * 1.1); g.stroke(); },
  eu: (g, x, y, w, h) => { g.fillStyle = '#003399'; g.fillRect(x, y, w, h); g.fillStyle = '#FFCC00'; for (let i = 0; i < 12; i++) { starPath(g, x + w / 2 + Math.cos(i * Math.PI / 6) * h * 0.33, y + h / 2 + Math.sin(i * Math.PI / 6) * h * 0.33, h * 0.06); g.fill(); } },
});
const SIGN = ['usa', 'gbr', 'fra2', 'ita', 'jpn', 'nld', 'nor', 'swe', 'dnk', 'deu', 'rus', 'chn', 'ind', 'can', 'pol', 'aut', 'fin', 'esp', 'ven', 'prk', 'tha', 'phl'];
const NORTHUP = rotFor(17);
// ------------------------------------------------------------------ props
function trawler(ctx, x, y, s, k = 1, o = {}) {   // a Russian fishing trawler, side view, bow to the right
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k * (o.flip ? -1 : 1), s * k); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.lineJoin = 'round';
  ctx.fillStyle = '#7A1E1E'; ctx.beginPath(); ctx.moveTo(-190, -20); ctx.lineTo(180, -20); ctx.lineTo(215, -46); ctx.lineTo(170, 44); ctx.lineTo(-170, 44); ctx.lineTo(-195, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#1E1E22'; ctx.fillRect(-190, 22, 360, 14); ctx.fillStyle = '#F4F1EA'; ctx.fillRect(-150, -96, 120, 76); ctx.strokeRect(-150, -96, 120, 76); ctx.fillStyle = '#BFE6F5'; for (let i = 0; i < 3; i++) { ctx.fillRect(-140 + i * 38, -84, 26, 22); ctx.strokeRect(-140 + i * 38, -84, 26, 22); }
  ctx.fillStyle = '#E8E4D8'; ctx.fillRect(-126, -130, 70, 34); ctx.strokeRect(-126, -130, 70, 34); ctx.strokeStyle = '#3A3A3A'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(60, -20); ctx.lineTo(60, -170); ctx.moveTo(60, -150); ctx.lineTo(170, -40); ctx.stroke();
  ctx.strokeStyle = 'rgba(40,40,40,0.6)'; ctx.lineWidth = 2; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(60 + i * 18, -150 + i * 18); ctx.lineTo(60 + i * 10, -20); ctx.stroke(); }
  ctx.fillStyle = '#3A3A3A'; ctx.fillRect(-100, -170, 22, 40); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.strokeRect(-100, -170, 22, 40);
  ctx.restore(); if (o.flag !== false) { const fx = x + (o.flip ? 1 : -1) * 175 * s * k; poleFlagSmall(ctx, 'rus', fx, y - 18 * s * k, s * k, o.t || 0); } }
function poleFlagSmall(ctx, iso, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#333'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -90); ctx.stroke();
  const fw = 64, fh = 42; ctx.beginPath(); for (let i = 0; i <= 12; i++) { const u = i / 12; ctx.lineTo(u * fw, -90 + Math.sin(u * 5 - t * 5) * 4 * u); } for (let i = 12; i >= 0; i--) { const u = i / 12; ctx.lineTo(u * fw, -90 + fh + Math.sin(u * 5 - t * 5) * 4 * u); } ctx.closePath();
  ctx.save(); ctx.clip(); ISO_FLAG[iso](ctx, 0, -96, fw, fh + 12); ctx.restore(); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
function cgShip(ctx, x, y, s, k = 1, o = {}) {   // Norwegian coast guard: grey hull with the red/white/blue slash
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k * (o.flip ? -1 : 1), s * k); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.lineJoin = 'round';
  const hull = new Path2D(); hull.moveTo(-200, -26); hull.lineTo(190, -26); hull.lineTo(230, -54); hull.lineTo(180, 44); hull.lineTo(-180, 44); hull.lineTo(-205, 0); hull.closePath();
  ctx.fillStyle = '#5E6A72'; ctx.fill(hull); ctx.save(); ctx.clip(hull); for (const [col, d] of [['#BA0C2F', 0], ['#FFF', 26], ['#00205B', 44]]) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(60 + d, -60); ctx.lineTo(92 + d, -60); ctx.lineTo(52 + d, 60); ctx.lineTo(20 + d, 60); ctx.closePath(); ctx.fill(); } ctx.restore(); ctx.stroke(hull);
  setFont(ctx, 'Montserrat', 22); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('KYSTVAKT', -80, 8);
  ctx.fillStyle = '#E8ECEF'; ctx.fillRect(-120, -110, 180, 84); ctx.strokeRect(-120, -110, 180, 84); ctx.fillStyle = '#BFE6F5'; for (let i = 0; i < 4; i++) { ctx.fillRect(-108 + i * 42, -98, 30, 22); ctx.strokeRect(-108 + i * 42, -98, 30, 22); }
  ctx.fillStyle = '#E8ECEF'; ctx.fillRect(-70, -150, 90, 40); ctx.strokeRect(-70, -150, 90, 40); ctx.strokeStyle = '#333'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-25, -150); ctx.lineTo(-25, -210); ctx.stroke(); ctx.restore();
  if (o.flag !== false) poleFlagSmall(ctx, 'nor', x + (o.flip ? 1 : -1) * 185 * s * k, y - 24 * s * k, s * k, o.t || 0); }
function sea(ctx, t, top = 560, o = {}) {   // side-view sky + sea with swell
  let g = ctx.createLinearGradient(0, 0, 0, top); g.addColorStop(0, o.dusk ? '#4A5D7A' : '#8FC6E0'); g.addColorStop(1, o.dusk ? '#C9A7A0' : '#E3F4FB'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, top);
  ctx.fillStyle = 'rgba(255,255,255,0.7)'; for (let i = 0; i < 4; i++) { const x = ((i * 530 - t * 18) % (W + 400) + W + 400) % (W + 400) - 200; ctx.beginPath(); ctx.ellipse(x, 120 + i * 40, 130, 26, 0, 0, 7); ctx.ellipse(x + 70, 104 + i * 40, 80, 26, 0, 0, 7); ctx.fill(); }
  g = ctx.createLinearGradient(0, top, 0, H); g.addColorStop(0, '#2C7A8C'); g.addColorStop(1, '#0E3248'); ctx.fillStyle = g; ctx.fillRect(0, top, W, H - top);
  ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 3; for (let i = 0; i < 7; i++) { ctx.beginPath(); for (let x = 0; x <= W; x += 30) ctx.lineTo(x, top + 30 + i * 70 + Math.sin(x * 0.02 + t * (2 + (o.speed || 0)) + i) * 6); ctx.stroke(); } }
function wake(ctx, x, y, len, t) { ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let i = 0; i < 5; i++) { const u = ((t * 2 + i / 5) % 1); ctx.globalAlpha = 1 - u; ctx.beginPath(); ctx.moveTo(x - u * len, y + Math.sin(i) * 8); ctx.lineTo(x - u * len - 60, y + Math.sin(i) * 8); ctx.stroke(); } ctx.restore(); }
function plane(ctx, x, y, s, k = 1, rot = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * k, s * k); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.lineJoin = 'round'; ctx.fillStyle = '#F4F6F8';
  ctx.beginPath(); ctx.moveTo(-120, -10); ctx.quadraticCurveTo(-130, 14, -100, 16); ctx.lineTo(110, 16); ctx.quadraticCurveTo(150, 10, 150, 0); ctx.quadraticCurveTo(140, -18, 100, -18); ctx.lineTo(-100, -18); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#C8102E'; ctx.beginPath(); ctx.moveTo(-100, -16); ctx.lineTo(-130, -70); ctx.lineTo(-100, -70); ctx.lineTo(-60, -16); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#D8DDE2'; ctx.beginPath(); ctx.moveTo(-10, 4); ctx.lineTo(-50, 60); ctx.lineTo(-20, 60); ctx.lineTo(40, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#1F3C88'; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.arc(-60 + i * 22, -4, 5, 0, 7); ctx.fill(); } ctx.fillStyle = '#BFE6F5'; ctx.beginPath(); ctx.moveTo(116, -14); ctx.lineTo(138, -6); ctx.lineTo(116, -4); ctx.closePath(); ctx.fill(); ctx.restore(); }
function rifle(ctx, x, y, s, k, rot = -0.3) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * k, s * k); ctx.lineWidth = 4; ctx.strokeStyle = C.ink; ctx.fillStyle = '#7A4A26';
  ctx.beginPath(); ctx.moveTo(-120, 0); ctx.lineTo(-60, -8); ctx.lineTo(-20, -8); ctx.lineTo(-20, 8); ctx.lineTo(-70, 10); ctx.lineTo(-120, 26); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#3A3A3A'; ctx.fillRect(-22, -8, 150, 10); ctx.strokeRect(-22, -8, 150, 10); ctx.restore(); }
function bearSign(ctx, x, y, s, k) {   // Svalbard's famous polar-bear warning sign
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#5A5A5A'; ctx.fillRect(-5, -10, 10, 170); ctx.fillStyle = '#FFF'; ctx.strokeStyle = '#D52B1E'; ctx.lineWidth = 16; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(0, -150); ctx.lineTo(95, 10); ctx.lineTo(-95, 10); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#141416'; ctx.beginPath(); ctx.ellipse(0, -30, 44, 20, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(40, -42, 13, 0, 7); ctx.fill(); for (const lx of [-30, -12, 16, 32]) ctx.fillRect(lx, -22, 8, 24); ctx.restore(); }
function houses(ctx, t, base, k = 1, o = {}) {   // a row of Longyearbyen's coloured houses on stilts
  const cols = o.cols || ['#C8102E', '#F2B830', '#2E86C1', '#1E9E57', '#E67E22', '#8E44AD', '#C8102E', '#2E86C1'];
  cols.forEach((col, i) => { const kk = typeof k === 'number' ? k : k(i); if (kk <= 0) return; const x = (o.x0 ?? 160) + i * (o.dx ?? 230), w = 180, h = 120 + (i % 3) * 22; ctx.save(); ctx.translate(x, base); ctx.scale(kk, kk);
    ctx.fillStyle = '#4A4A4A'; for (const sx of [-70, 0, 70]) ctx.fillRect(sx - 4, -16, 8, 16); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(-w / 2, -16 - h, w, h); ctx.strokeRect(-w / 2, -16 - h, w, h);
    ctx.fillStyle = '#F4FBFF'; ctx.beginPath(); ctx.moveTo(-w / 2 - 14, -16 - h); ctx.lineTo(0, -16 - h - 60); ctx.lineTo(w / 2 + 14, -16 - h); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FFE59A'; for (const wx of [-50, 20]) { ctx.fillRect(wx, -16 - h + 30, 32, 32); ctx.strokeRect(wx, -16 - h + 30, 32, 32); } ctx.restore(); }); }
function snowLand(ctx, t, o = {}) {   // snowy valley backdrop: sky, mountains, ground
  let g = ctx.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, o.sky1 || '#7FB2D6'); g.addColorStop(1, o.sky2 || '#DDEFF8'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#B7C6D1'; ctx.strokeStyle = '#8496A3'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 620); for (const [x, y] of [[180, 330], [360, 420], [560, 250], [760, 400], [980, 300], [1200, 420], [1420, 260], [1640, 380], [1920, 300]]) ctx.lineTo(x, y); ctx.lineTo(W, 640); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#F4FBFF'; for (const [x, y] of [[180, 330], [560, 250], [980, 300], [1420, 260]]) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 60, y + 70); ctx.lineTo(x + 60, y + 70); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = '#F4FBFF'; ctx.fillRect(0, 640, W, H - 640); ctx.strokeStyle = '#C9DDE8'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 640); ctx.lineTo(W, 640); ctx.stroke();
  if (o.snow !== false) { ctx.fillStyle = 'rgba(255,255,255,0.85)'; const r = rnd(5); for (let i = 0; i < 50; i++) { const x = (r() * W + Math.sin(t + i) * 30) % W, y = (r() * H + t * (30 + r() * 40)) % H; ctx.beginPath(); ctx.arc(x, y, 2 + r() * 4, 0, 7); ctx.fill(); } } }
function panel(ctx, x, y, w, h, k, col = 'rgba(11,13,18,0.85)', stroke = C.gold) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = col; ctx.strokeStyle = stroke; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 24); ctx.fill(); ctx.stroke(); ctx.restore(); }
function txt(ctx, s, x, y, size, k = 1, col = '#FFF', font = 'Montserrat') { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); setFont(ctx, font, size); ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, 0); ctx.restore(); }
function bar(ctx, x, base, w, hmax, v, col, lab, k) { if (k <= 0) return; const h = hmax * v * easeOut(clamp(k)); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(x - w / 2, base - h, w, h); ctx.strokeRect(x - w / 2, base - h, w, h); }
function zoneKey(ctx, c, key, k, col, o = {}) {   // a pre-built sea zone (fpz = Svalbard's 200-mile zone, strip = the coastal waters)
  if (k <= 0) return; const p = new Path2D(); p.addPath(polarPath(key), cMat(c)); ctx.save(); ctx.globalAlpha = (o.a ?? 0.28) * k; ctx.fillStyle = col; ctx.fill(p, 'evenodd'); ctx.globalAlpha = k; ctx.setLineDash(o.dash || [18, 10]); ctx.lineDashOffset = -(o.t || 0) * 30; ctx.strokeStyle = col; ctx.lineWidth = o.lw || 5; ctx.stroke(p); ctx.restore(); }
// the 2005 chase: from the inspection near Bear Island to the Russian zone
const CHASE = [[20.5, 75.6], [24, 75.2], [28, 74.2], [31, 73.2], [33.5, 72.2], [35.5, 71.2]], RU_LINE = [[31.6, 78.5], [32.6, 75.5], [33.6, 73.7], [35.5, 72.6], [37.3, 71.9], [32.0, 69.95]];
function chaseMap(ctx, t, c, u, o = {}) {   // u: 0..1 along the chase; o.ruLine 0..1
  const pts = CHASE.map(p => ml(c, ...p)); const end = lineTo2(ctx, pts, u, '#FFFFFF', 5, [14, 10]);
  if (o.ruLine > 0) { lineTo2(ctx, RU_LINE.slice(0, 5).map(p => ml(c, ...p)), o.ruLine, '#3D8BFF', 6, [20, 10]); }
  const dir = Math.atan2(pts[pts.length - 1][1] - pts[0][1], pts[pts.length - 1][0] - pts[0][0]);
  if (u > 0 || o.show) { if (o.cg !== false) { const pb = u > 0.08 ? pointAt(pts, u - 0.08) : pts[0]; cgShip(ctx, pb[0] - 40, pb[1] + 14, 0.28, 1, { t }); } trawler(ctx, end[0] + 20, end[1], 0.3, 1, { t }); } return end; }
function pointAt(pts, u) { let tot = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; } let L = tot * clamp(u), acc = 0; for (let i = 1; i < pts.length; i++) { if (acc + seg[i - 1] >= L) { const v = (L - acc) / seg[i - 1]; return [lerp(pts[i - 1][0], pts[i][0], v), lerp(pts[i - 1][1], pts[i][1], v)]; } acc += seg[i - 1]; } return pts[pts.length - 1]; }
// ------------------------------------------------------------------ chrome: the four stops of the trip
const STOPS = [['✈️', 'AIRPORT'], ['🏘️', 'TOWN'], ['⚒️', 'RUSSIAN SIDE'], ['🌊', 'OUT AT SEA']];
function stopRow(ctx, t, lit, k = 1) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; ctx.strokeStyle = C.gold; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(70, 64); ctx.lineTo(70 + 3 * 84, 64); ctx.stroke(); ctx.restore();
  STOPS.forEach(([e, lab], i) => { const n = i + 1, on = n === lit, done = n < lit, x = 70 + i * 84; ctx.save(); ctx.globalAlpha = k * (n > lit ? 0.55 : 1); ctx.translate(x, 64); ctx.scale(on ? 1.18 : 1, on ? 1.18 : 1); ctx.fillStyle = on ? C.gold : 'rgba(11,13,18,0.85)'; ctx.strokeStyle = C.gold; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 30, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); emo(ctx, done ? '✔️' : e, x, 66, 30, k * (n > lit ? 0.55 : 1)); });
  if (lit) { const [, lab] = STOPS[lit - 1]; setFont(ctx, 'Montserrat', 24); ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = C.gold; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(0,0,0,0.6)'; const s = `STOP ${lit} · ${lab}`; ctx.strokeText(s, 40, 122); ctx.fillText(s, 40, 122); ctx.restore(); } }
// ================================================================== chapters
const WS = 'rgba(255,255,255,0.95)';
function chOpen(ctx, t) {   // 0–25.75 cold open: the runaway trawler, then the question
  if (t < 11.89) {   // side view at sea
    const go = clamp((t - 8.59) / 3.2), shipX = 1120 + easeIn(go) * 560, cgX = 420 - easeIn(clamp((t - 9.4) / 2.4)) * 200;
    sea(ctx, t, 600, { speed: go * 6 });
    cgShip(ctx, cgX, 640, 0.9, 1, { t }); trawler(ctx, shipX, 650, 1.0, 1, { t }); if (go > 0) wake(ctx, shipX - 200, 680, 300, t);
    stamp(ctx, 'OCTOBER 2005', 960, 140, t, 0.64, { size: 84, rot: -5, bg: WS, color: '#1F3C88', until: 5.0 });
    // the two inspectors climb aboard (2.09–4.5), then ride along
    for (let i = 0; i < 2; i++) { const t0 = 2.09 + i * 0.4, u = clamp((t - t0 - 0.6) / 1.4), x = lerp(cgX + 40 + i * 70, shipX - 20 + i * 80, easeIO(u)), y = lerp(616, 632, u) - Math.sin(u * Math.PI) * 110;
      if (t > t0) person(ctx, 'no_insp', x, y, 150, { k: pop(t - t0), sq: 0.02 * Math.sin(t * 6 + i) }); }
    chip(ctx, '2 NORWEGIAN INSPECTORS', 420, 330, win(t, 2.3, 5.2), { size: 28, bg: '#BA0C2F', stroke: '#FFF' }); chip(ctx, 'RUSSIAN TRAWLER', 1120, 330, win(t, 4.1, 6.0), { size: 28, bg: '#7A1E1E', stroke: '#FFF' });
    if (t > 6.1) { person(ctx, 'ru_capt', shipX - 190, 632, 160, { k: pop(t - 6.24), sq: 0.02 * Math.sin(t * 5) }); if (t < 8.5) emo(ctx, '😏', shipX - 110, 410, 70, pop(t - 7.13)); }
    if (t > 8.5) { kinetic(ctx, 'HE TAKES OFF!', 200, pop(t - 8.59) * popOut(9.5 - t), 110); }
    if (t > 9.5) { chip(ctx, 'WITH THE INSPECTORS STILL ON BOARD 😳', 960, 200, pop(t - 9.54), { size: 36, stroke: C.yellow }); }
    return; }
  if (t < 19.32) {   // the chase on the map
    const c = REG; polarMap(ctx, c, { detail: 'barents', hl: { rus: clamp((t - 18.1) / 0.3) } });
    const u = clamp((t - 12.3) / 6.2); chaseMap(ctx, t, c, Math.max(0.02, u), { show: true });
    chip(ctx, "NORWAY'S COAST GUARD GIVES CHASE", 960, 150, pop(t - 12.42), { size: 34 });
    if (t > 13.8) { const hrs = clamp((t - 13.88) / 3.4); odometer(ctx, t, 13.88, 3.4, 0, 96, (v, uu) => uu < 1 ? `HOUR ${Math.max(1, Math.round(v))}` : 'DAY 4', 1620, 300, 64, { k: 1 }); }
    if (t > 16.4) chip(ctx, 'BARENTS SEA', ...ml(c, 26, 73.2), pop(t - 16.5), { size: 26 });
    if (t > 17.3) { chip(ctx, 'RUSSIA ➜', ...ml(c, 40, 69.5), pop(t - 18.1), { size: 30, bg: '#0039A6', stroke: '#FFF' }); }
    return; }
  // 19.32–25.75: zoom out, a 100-year question, Svalbard teased as a silhouette
  const c = pmPath(REG, ctr(14, 9, 24, 960, 560, NORTHUP), t, 19.4, 2.2); polarMap(ctx, c, { detail: c.s > 18 ? 'barents' : null, hl: { svalbard: clamp((t - 24.44) / 0.3) } });
  if (t < 24.4) { const p = new Path2D(); p.addPath(polarPath('svalbard'), cMat(c)); ctx.save(); ctx.fillStyle = '#05080A'; ctx.globalAlpha = clamp((t - 23.2) / 0.3); ctx.fill(p, 'evenodd'); ctx.restore(); }
  if (t > 21.9) odometer(ctx, t, 22.03, 0.7, 0, 100, (v, u) => Math.round(v) + ' YEARS UNANSWERED', 960, 160, 64, { k: popOut(23.1 - t) });
  if (t > 23.1) kinetic(ctx, "WHO'S REALLY IN CHARGE?", 170, pop(t - 23.19), 84);
  if (t > 24.4) { const [x, y] = ml(c, 17, 78.6); chip(ctx, 'SVALBARD', x + 240, y, pop(t - 24.44), { size: 40, stroke: C.yellow }); ring(ctx, x, y, 110, t, C.yellow); }
}
function chIntro(ctx, t) {   // 25.75–54.43 what Svalbard is, the paradox, and the trip plan
  if (t < 33.83) { const c = pmPath(ctr(14, 9, 24, 960, 560, NORTHUP), ctr(6, 2, 22, 960, 560, NORTHUP), t, 27.5, 1.6); polarMap(ctx, c, { detail: c.s > 18 ? 'barents' : null, ice: clamp((t - 28.3) / 0.6) * 0.6, hl: { svalbard: 1, nor: clamp((t - 28.26) / 0.3) * popOut(31.0 - t, 0.4) } });
    const [sx, sy] = ml(c, 17, 78.6), [nx, ny] = ml(c, 18.9, 69.6), [px, py] = mp(c, 0, 0);
    chip(ctx, 'FROZEN ISLANDS', sx + 220, sy, pop(t - 26.87) * popOut(27.6 - t), { size: 30 });
    if (t > 27.6) { lineTo2(ctx, [[nx, ny], [sx, sy], [px, py]], clamp((t - 27.64) / 1.4), C.yellow, 6, [14, 10]); northPole(ctx, px, py + 4, 120, pop(t - 28.85)); chip(ctx, 'NORWAY', nx + 110, ny + 20, pop(t - 28.26), { size: 28 }); chip(ctx, 'NORTH POLE', px, py - 170, pop(t - 29.1), { size: 28 }); chip(ctx, 'HALFWAY', sx - 220, sy + 10, pop(t - 27.97), { size: 26, stroke: C.yellow }); }
    if (t > 29.6) { panel(ctx, 1560, 560, 520, 300, pop(t - 29.65)); txt(ctx, '≈ WEST VIRGINIA', 1560, 480, 40, pop(t - 30.24), C.yellow); odometer(ctx, t, 30.24, 0.8, 0, 23600, (v, u) => (u < 1 ? Math.round(v / 100) * 100 : 23600).toLocaleString('en-US') + ' SQ MI', 1560, 570, 52); txt(ctx, '(61,000 KM²)', 1560, 650, 28, pop(t - 30.9)); }
    if (t > 31.2) { person(ctx, 'no', 300, 960, 210, { k: pop(t - 31.24), sq: 0.015 * Math.sin(t * 5) }); rectFlag(ctx, 'nor', sx, sy, 90, pop(t - 31.58), -0.05); }
    stamp(ctx, 'EVERY MAP AGREES', 960, 200, t, 32.4, { size: 58, rot: -4, bg: WS, color: '#BA0C2F' });
    return; }
  if (t < 42.43) {   // the paradox
    parchment(ctx, t, 1); kinetic(ctx, 'AND YET…', 150, pop(t - 33.94) * popOut(34.8 - t), 100);
    if (t > 34.8) { odometer(ctx, t, 34.86, 0.8, 0, 40, (v, u) => (u < 1 ? Math.round(v) : '40+') + ' COUNTRIES', 600, 150, 76); SIGN.forEach((iso, i) => rectFlag(ctx, iso, 280 + (i % 8) * 92, 280 + Math.floor(i / 8) * 74, 76, pop(t - 35.0 - i * 0.04), Math.sin(i * 7) * 0.06)); chip(ctx, 'THE LEGAL RIGHT TO…', 600, 540, pop(t - 35.89), { size: 30, stroke: C.yellow }); }
    [['🏠', 36.49, 'LIVE'], ['💼', 37.12, 'WORK'], ['🐟', 37.62, 'FISH'], ['⛏️', 38.17, 'MINE']].forEach(([e, t0, lab], i) => { emo(ctx, e, 300 + i * 200, 680, 90, pop(t - t0)); chip(ctx, lab, 300 + i * 200, 770, pop(t - t0 - 0.05), { size: 26 }); });
    if (t > 39.0) { person(ctx, 'ru_miner', 1310, 940, 240, { k: pop(t - 39.08), sq: 0.015 * Math.sin(t * 5) }); chip(ctx, 'ITS OWN TOWN', 1310, 420, pop(t - 39.67), { size: 28, bg: '#0039A6', stroke: '#FFF' }); }
    if (t > 40.5) { person(ctx, 'prk', 1660, 940, 240, { k: pop(t - 40.57), sq: 0.015 * Math.sin(t * 5 + 1) }); chip(ctx, 'NORTH KOREA SIGNED TOO', 1660, 340, pop(t - 41.06), { size: 26, bg: '#024FA2', stroke: '#FFF' }); emo(ctx, '😮', 1800, 480, 70, pop(t - 41.42)); }
    return; }
  // 42.43–54.43 the trip plan: anyone can move here
  const c = ctr(17, 11.5, 30, 1000, 540, NORTHUP); polarMap(ctx, c, { detail: 'barents', hl: { svalbard: 1 } });
  chip(ctx, "LET'S FIND OUT HOW", 960, 150, win(t, 42.6, 44.9), { size: 32 }); if (t > 44.9 && t < 47.0) { stamp(ctx, 'ANYONE ON EARTH 🌍', 960, 160, t, 45.09, { size: 54, rot: -4, bg: WS }); }
  if (t > 47.0) kinetic(ctx, "LET'S MOVE TO SVALBARD", 150, pop(t - 47.07), 84);
  const oslo = ml(c, 10.75, 59.91), ly = ml(c, 15.63, 78.22), bb = ml(c, 14.21, 78.07), seaP = ml(c, 24, 75.4);
  const route = [oslo, ly, [bb[0] - 30, bb[1] + 30], seaP];
  if (t > 48.5) { const [x, y] = lineTo2(ctx, [oslo, ly], clamp((t - 48.62) / 0.8), '#FFFFFF', 6, [14, 10]); plane(ctx, x, y, 0.3, pop(t - 48.62), Math.atan2(ly[1] - oslo[1], ly[0] - oslo[0])); }
  [[oslo, '✈️', 48.62, 'OSLO'], [ly, '🏘️', 49.27, 'LONGYEARBYEN'], [bb, '⚒️', 49.97, 'BARENTSBURG'], [seaP, '🌊', 51.59, 'THE OPEN SEA']].forEach(([p, e, t0, lab], i) => { if (t < t0) return; panel(ctx, p[0], p[1], 76, 76, pop(t - t0), 'rgba(11,13,18,0.85)'); emo(ctx, e, p[0], p[1] + 2, 40, pop(t - t0)); chip(ctx, `${i + 1} · ${lab}`, p[0] + (i === 2 ? -190 : 200), p[1] + (i === 2 ? 40 : 0), pop(t - t0 - 0.05), { size: 24 }); });
  if (t > 52.8) { trawler(ctx, seaP[0] + 120, seaP[1] + 120, 0.3, pop(t - 53.19), { t }); }
}
function chAirport(ctx, t) {   // 54.43–79.42 stop 1: Oslo airport, then the rules
  if (t < 66.69) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#D9E2E8'); g.addColorStop(1, '#AEBAC2'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#8A969E'; ctx.fillRect(0, 820, W, 260);
    ctx.fillStyle = '#BFE6F5'; ctx.fillRect(0, 160, W, 360); ctx.strokeStyle = '#6F7B83'; ctx.lineWidth = 8; for (let x = 0; x <= W; x += 240) { ctx.beginPath(); ctx.moveTo(x, 160); ctx.lineTo(x, 520); ctx.stroke(); } ctx.strokeRect(0, 160, W, 360);
    plane(ctx, ((t - 54.4) * 120) % (W + 600) - 300, 330, 0.9, 1, -0.05);
    // departures board
    panel(ctx, 640, 330, 860, 300, pop(t - 54.6), '#141416', '#3A3A3A'); if (t > 54.6) { const k = pop(t - 54.6); txt(ctx, 'DEPARTURES · OSLO', 640, 220, 34, k, C.yellow);
      [['LONDON', 'INT'], ['LONGYEARBYEN', t > 61.6 ? 'INT ✈️' : '—'], ['TROMSØ', 'DOM']].forEach(([d, gte], i) => { const y = 290 + i * 70, hi = i === 1; if (hi && t > 61.6) { ctx.save(); ctx.globalAlpha = 0.3 + 0.2 * Math.sin(t * 8); ctx.fillStyle = C.yellow; ctx.fillRect(240, y - 28, 800, 56); ctx.restore(); } ctx.save(); setFont(ctx, 'Montserrat', 34); ctx.fillStyle = '#FFF'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.globalAlpha = k; ctx.fillText(d, 260, y); ctx.textAlign = 'right'; ctx.fillStyle = hi && t > 61.6 ? C.yellow : '#9FB4C0'; ctx.fillText(gte, 1020, y); ctx.restore(); }); }
    chip(ctx, 'STOP 1: THE AIRPORT IN OSLO', 640, 600, win(t, 54.7, 58.8), { size: 32, stroke: C.yellow });
    if (t > 58.9) { person(ctx, 'no_talk', 1600, 1000, 240, { k: pop(t - 58.94), sq: 0.015 * Math.sin(t * 5) }); bubble(ctx, 1560, 560, 'SVALBARD = NORWAY', 32, [30, 100], win(t, 59.0, 61.0)); }
    if (t > 61.0) chip(ctx, 'INTERNATIONAL GATES', 640, 600, pop(t - 61.63), { size: 32, stroke: C.yellow });
    if (t > 62.4) { const k = pop(t - 62.51); panel(ctx, 1130, 760, 380, 150, k, '#1F3C88', '#FFF'); txt(ctx, '🛂 PASSPORT CONTROL', 1130, 760, 30, k); }
    if (t > 64.0) { emo(ctx, '🛂', 960, 640, 140, pop(t - 64.11)); }
    if (t > 64.7) { dim(ctx, 0.5 * clamp((t - 64.75) / 0.3)); kinetic(ctx, 'TO FLY INSIDE ONE COUNTRY 🤨', 400, pop(t - 64.8), 76); }
    return; }
  // 66.69–79.42 different rules: mainland vs Svalbard
  darkBg(ctx, '#0B1A24', '#16303B'); kinetic(ctx, 'DIFFERENT RULES', 120, pop(t - 67.95), 80);
  panel(ctx, 520, 510, 760, 520, pop(t - 68.98)); panel(ctx, 1400, 510, 760, 520, pop(t - 72.19), 'rgba(11,13,18,0.85)', C.yellow);
  txt(ctx, 'MAINLAND NORWAY', 520, 300, 40, pop(t - 69.3)); rectFlag(ctx, 'nor', 520, 420, 110, pop(t - 69.71));
  [['VISA', 71.01], ['PERMIT', 71.52]].forEach(([lab, t0], i) => { chip(ctx, `${lab} NEEDED ✅`, 520, 560 + i * 80, pop(t - t0), { size: 32 }); });
  txt(ctx, 'SVALBARD', 1400, 300, 40, pop(t - 72.54), C.yellow); if (t > 72.5) { const p = new Path2D(); ctx.save(); ctx.translate(1400, 420); const sc = 26, m = new DOMMatrix().scale(sc, sc).rotate(NORTHUP * 180 / Math.PI).translate(-10.2, -5.3); p.addPath(polarPath('svalbard'), m); ctx.scale(pop(t - 72.54), pop(t - 72.54)); ctx.fillStyle = C.land; ctx.fill(p, 'evenodd'); ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.stroke(p); ctx.restore(); }
  stamp(ctx, 'NEITHER', 1400, 600, t, 73.55, { size: 70, rot: -6, bg: WS, until: 74.2 });
  [['NO VISA ❌', 74.25], ['NO WORK PERMIT ❌', 74.89], ['ANY NATIONALITY 🌍', 75.77]].forEach(([lab, t0], i) => chip(ctx, lab, 1400, 560 + i * 80, pop(t - t0), { size: 30 }));
  if (t > 76.8) { panel(ctx, 960, 855, 1100, 100, pop(t - 76.9), 'rgba(30,158,87,0.95)', '#FFF'); txt(ctx, 'PAY YOUR OWN WAY → YOU CAN STAY', 960, 857, 40, pop(t - 77.2)); }
}
function chTown(ctx, t) {   // 79.42–115.38 stop 2: Longyearbyen, its people and its past
  if (t < 92.48) {
    snowLand(ctx, t); houses(ctx, t, 740, i => pop(t - 80.9 - i * 0.07));
    const pk = clamp((t - 79.6) / 1.6); if (pk < 1) plane(ctx, lerp(-200, 1500, pk), lerp(140, 560, easeOut(pk)), 0.8, 1, 0.12);
    chip(ctx, 'LONGYEARBYEN', 960, 150, pop(t - 81.04), { size: 48, stroke: C.yellow }); chip(ctx, 'THE MAIN TOWN', 960, 230, pop(t - 81.76) * popOut(84.5 - t), { size: 28 });
    if (t > 83.3) odometer(ctx, t, 83.34, 0.6, 0, 50, (v, u) => (u < 1 ? Math.round(v) : '50+') + ' NATIONALITIES', 960, 250, 56, { k: popOut(92.3 - t) });
    if (t > 84.6) { rectFlag(ctx, 'nor', 700, 800, 110, pop(t - 84.89)); chip(ctx, '#1 NORWAY', 700, 875, pop(t - 84.89), { size: 22 }); rectFlag(ctx, 'tha', 960, 800, 110, pop(t - 86.43)); chip(ctx, '#2 THAILAND', 960, 875, pop(t - 86.43), { size: 22 }); rectFlag(ctx, 'phl', 1220, 800, 110, pop(t - 87.05)); chip(ctx, '#3 PHILIPPINES', 1220, 875, pop(t - 87.05), { size: 22 }); }
    if (t > 88.3) { const bx = lerp(W + 150, 1480, easeOut(clamp((t - 88.4) / 1.2))); emo(ctx, '🐻‍❄️', bx, 640 + Math.sin(t * 6) * 4, 140, 1); bearSign(ctx, 260, 760, 1, pop(t - 88.72)); }
    if (t > 90.2) { rifle(ctx, 1580, 400, 1.2, pop(t - 90.53)); chip(ctx, 'CARRY A RIFLE WHEN YOU LEAVE TOWN', 1500, 500, pop(t - 90.6), { size: 26, stroke: C.yellow }); }
    return; }
  if (t < 105.63) {   // nobody's land
    parchment(ctx, t, 1); const c = ctr(10.2, 5.3, 150, 560, 560, NORTHUP); ctx.save(); ctx.beginPath(); ctx.arc(560, 560, 400, 0, 7); ctx.clip(); polarMap(ctx, c, { detail: 'sval' }); ctx.fillStyle = 'rgba(160,110,40,0.35)'; ctx.fillRect(0, 0, W, H); ctx.restore(); ctx.strokeStyle = '#5A3A1E'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(560, 560, 400, 0, 7); ctx.stroke();
    chip(ctx, 'OPEN TO THE WHOLE WORLD?', 960, 110, win(t, 92.6, 95.8), { size: 34 });
    stamp(ctx, "NOBODY'S LAND", 560, 560, t, 97.94, { size: 64, rot: -8, bg: WS, color: '#5A3A1E' });
    [['nld', 98.69, 'DUTCH WHALERS'], ['gbr', 99.1, 'ENGLISH WHALERS']].forEach(([iso, t0, lab], i) => { shipSide(ctx, 1200 + i * 380, 330, 0.7, pop(t - t0), { kind: 'sail' }); rectFlag(ctx, iso, 1200 + i * 380, 170, 70, pop(t - t0)); chip(ctx, lab, 1200 + i * 380, 410, pop(t - t0 - 0.05), { size: 24 }); });
    emo(ctx, '🦊', 1200, 560, 80, pop(t - 100.68)); chip(ctx, 'HUNTERS', 1200, 640, pop(t - 100.7), { size: 24 }); emo(ctx, '⛏️', 1580, 560, 80, pop(t - 101.34)); chip(ctx, 'MINERS FROM EVERYWHERE', 1580, 640, pop(t - 101.4), { size: 24 });
    [['👮', 102.79], ['⚖️', 103.67], ['📜', 104.26]].forEach(([e, t0], i) => iconX(ctx, e, 1160 + i * 220, 820, 90, pop(t - t0), pop(t - t0 - 0.2)));
    if (t > 102.7) chip(ctx, 'NO POLICE · NO COURTS · NO LAWS', 1380, 940, pop(t - 104.3), { size: 28, stroke: C.red });
    return; }
  // 105.63–115.38 the American who named the town
  snowLand(ctx, t); houses(ctx, t, 820, 1, { x0: 1240, dx: 220, cols: ['#C8102E', '#F2B830', '#2E86C1'] });
  stamp(ctx, 'NAMED AFTER AN AMERICAN 🇺🇸', 960, 150, t, 107.71, { size: 56, rot: -4, bg: WS, color: '#1F3C88', until: 110.3 });
  person(ctx, 'us_biz', 520, 1000, 320, { k: pop(t - 108.47), sq: 0.015 * Math.sin(t * 5) }); chip(ctx, 'JOHN MUNRO LONGYEAR', 520, 400, pop(t - 108.76), { size: 30, stroke: C.yellow }); chip(ctx, 'BUSINESSMAN FROM MICHIGAN', 520, 460, pop(t - 110.39), { size: 24 });
  if (t > 110.8) { emo(ctx, '⛏️', 960, 560, 80, pop(t - 111.22)); stamp(ctx, '1906', 1000, 180, t, 112.02, { size: 80, rot: -6, bg: WS, color: '#1F3C88' }); }
  if (t > 113.1) { panel(ctx, 1380, 420, 800, 150, pop(t - 113.19)); const k2 = clamp((t - 113.96) / 0.3); setFont(ctx, 'Montserrat', 58); ctx.save(); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w1 = ctx.measureText('LONGYEAR').width, w2 = ctx.measureText('BYEN').width, x0 = 1380 - (w1 + w2 * k2) / 2; ctx.fillStyle = '#FFF'; ctx.fillText('LONGYEAR', x0, 412); ctx.globalAlpha = k2; ctx.fillStyle = C.yellow; ctx.fillText('BYEN', x0 + w1, 412); ctx.restore(); if (k2 > 0) chip(ctx, '"BYEN" = "THE TOWN"', 1380, 540, pop(t - 114.1), { size: 24 }); }
}
function eiffel(ctx, x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = '#6B4F2A'; ctx.lineWidth = 8; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-120, 0); ctx.quadraticCurveTo(-40, -150, -10, -420); ctx.lineTo(10, -420); ctx.quadraticCurveTo(40, -150, 120, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-70, -120); ctx.lineTo(70, -120); ctx.moveTo(-36, -250); ctx.lineTo(36, -250); ctx.moveTo(-60, 0); ctx.quadraticCurveTo(0, -80, 60, 0); ctx.moveTo(0, -420); ctx.lineTo(0, -470); ctx.stroke(); ctx.restore(); }
function chTreaty(ctx, t) {   // 115.38–162.93 the deal and what it means: taxes, no war
  if (t < 129.81) {
    if (t < 119.0) { darkBg(ctx, '#2A2418', '#4A3B22'); emo(ctx, '💥', 960, 470, 200, pop(t - 115.7)); chip(ctx, 'AFTER WORLD WAR ONE', 960, 200, pop(t - 115.6), { size: 40 }); ['gbr', 'fra2', 'usa', 'ita', 'jpn'].forEach((iso, i) => rectFlag(ctx, iso, 560 + i * 200, 760, 110, pop(t - 116.6 - i * 0.08))); chip(ctx, 'THE BIG POWERS', 960, 880, pop(t - 116.79), { size: 30 }); if (t > 117.1) chip(ctx, 'SOMEONE HAS TO TAKE CHARGE', 960, 300, pop(t - 117.5), { size: 30, stroke: C.yellow }); return; }
    parchment(ctx, t, 1); eiffel(ctx, 1700, 760, 1.2, pop(t - 120.02)); chip(ctx, 'PARIS', 1700, 830, pop(t - 120.02), { size: 30 });
    stamp(ctx, '1920', 1300, 150, t, 119.21, { size: 90, rot: -6, bg: WS, color: '#BA0C2F' }); scrollDoc(ctx, 520, 470, 1.5, pop(t - 120.84), 'SVALBARD TREATY', { rot: -3 });
    if (t > 121.4) { person(ctx, 'no', 1050, 1000, 250, { k: pop(t - 121.46), sq: 0.015 * Math.sin(t * 5) }); chip(ctx, 'NORWAY GETS SVALBARD', 1050, 420, pop(t - 121.82) * popOut(124.0 - t), { size: 28 }); }
    stamp(ctx, 'ON ONE CONDITION', 1250, 330, t, 122.88, { size: 60, rot: -4, bg: WS, until: 124.0 });
    if (t > 124.0) { SIGN.slice(0, 14).forEach((iso, i) => rectFlag(ctx, iso, 260 + (i % 7) * 100, 790 + Math.floor(i / 7) * 80, 76, pop(t - 124.07 - i * 0.04))); chip(ctx, 'EVERY COUNTRY THAT SIGNS…', 1100, 300, pop(t - 124.1), { size: 30 }); chip(ctx, '= SAME RIGHTS AS NORWEGIANS', 1100, 370, pop(t - 125.46), { size: 30, stroke: C.yellow }); }
    [['🏠', 126.84, 'LIVE'], ['🐟', 127.36, 'FISH'], ['🎯', 127.81, 'HUNT'], ['⛏️', 128.45, 'MINE']].forEach(([e, t0, lab], i) => { emo(ctx, e, 1250 + i * 150, 520, 80, pop(t - t0)); chip(ctx, lab, 1250 + i * 150, 600, pop(t - t0 - 0.05), { size: 22 }); });
    return; }
  if (t < 139.22) {   // sales tax
    snowLand(ctx, t, { snow: false }); houses(ctx, t, 760, 1, { x0: 200, dx: 230, cols: ['#2E86C1', '#C8102E'] });
    chip(ctx, 'STILL SHAPES THE TOWN TODAY', 960, 120, win(t, 130.0, 132.8), { size: 32 }); if (t > 132.8) { emo(ctx, '🛒', 330, 470, 110, pop(t - 133.03)); chip(ctx, 'SHOPPING', 330, 570, pop(t - 133.03), { size: 28 }); }
    const rc = (x, lab, flag, t0, val, col) => { const k = pop(t - t0); panel(ctx, x, 560, 420, 520, k, '#FBFBF6', C.ink); if (k <= 0) return; txt(ctx, lab, x, 360, 30, k, C.ink); rectFlag(ctx, flag, x, 440, 80, k); ctx.save(); ctx.strokeStyle = '#999'; ctx.setLineDash([8, 8]); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 170, 520); ctx.lineTo(x + 170, 520); ctx.stroke(); ctx.restore(); txt(ctx, 'SALES TAX', x, 580, 30, k, '#555'); return k; };
    rc(960, 'MAINLAND NORWAY', 'nor', 133.74); if (t > 135.4) odometer(ctx, t, 135.47, 0.6, 0, 25, (v) => Math.round(v) + '%', 960, 680, 96, { col: '#C8102E' });
    if (t > 136.7) { rc(1500, 'SVALBARD', 'nor', 136.77); if (t > 137.9) { txt(ctx, '0%', 1500, 680, 110, pop(t - 137.94), '#1E9E57'); stamp(ctx, 'ZERO', 1500, 230, t, 137.94, { size: 60, rot: -8, bg: WS, color: '#1E9E57' }); } }
    return; }
  if (t < 151.66) {   // income tax + where the money goes
    darkBg(ctx); txt(ctx, 'INCOME TAX · BASIC RATE', 520, 140, 40, pop(t - 139.33), C.yellow);
    const base = 760; ctx.strokeStyle = '#FFF'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(220, base); ctx.lineTo(820, base); ctx.stroke();
    bar(ctx, 380, base, 180, 480, 8 / 22, '#2EC4B6', '', clamp((t - 141.1) / 0.5)); bar(ctx, 660, base, 180, 480, 1, '#E63946', '', clamp((t - 142.21) / 0.5));
    if (t > 141.0) { txt(ctx, '8%', 380, base - 480 * 8 / 22 - 50, 64, pop(t - 141.1), '#2EC4B6'); txt(ctx, 'SVALBARD', 380, base + 40, 26, pop(t - 141.1)); }
    if (t > 142.1) { txt(ctx, '22%', 660, base - 530, 64, pop(t - 142.21), '#E63946'); txt(ctx, 'MAINLAND', 660, base + 40, 26, pop(t - 142.21)); }
    if (t > 143.6) { scrollDoc(ctx, 1380, 330, 0.85, pop(t - 143.66), 'THE TREATY', { rot: 4 }); chip(ctx, 'TAX COLLECTED ON SVALBARD…', 1380, 520, pop(t - 144.65), { size: 28 }); chip(ctx, '…IS SPENT ON SVALBARD', 1380, 590, pop(t - 146.69), { size: 28, stroke: C.yellow }); }
    if (t > 147.9) { iconX(ctx, '🏛️', 1180, 760, 90, pop(t - 147.98), pop(t - 148.3)); chip(ctx, 'OSLO', 1180, 850, pop(t - 148.26), { size: 24 }); iconX(ctx, '🪖', 1380, 760, 90, pop(t - 148.84), pop(t - 149.5)); chip(ctx, 'ARMY', 1380, 850, pop(t - 149.48), { size: 24 }); emo(ctx, '🏝️', 1600, 760, 100, pop(t - 150.04)); chip(ctx, 'JUST THE ISLANDS ✅', 1600, 860, pop(t - 150.44), { size: 24, stroke: C.yellow }); }
    return; }
  // 151.66–162.93 no war
  const c = ctr(10.2, 5.3, 120, 1180, 560, NORTHUP); polarMap(ctx, c, { detail: 'sval', hl: { svalbard: 0.5 } });
  chip(ctx, 'THE TREATY BANS ARMIES TOO', 960, 120, win(t, 152.3, 154.6), { size: 34 });
  if (t > 154.6) { person(ctx, 'no', 300, 980, 240, { k: pop(t - 154.69), sq: 0.015 * Math.sin(t * 5) }); chip(ctx, 'NORWAY IS IN NATO', 300, 400, pop(t - 155.4), { size: 28, bg: '#1F3C88', stroke: '#FFF' }); }
  if (t > 156.7) { iconX(ctx, '🏰', 1060, 420, 120, pop(t - 157.0), pop(t - 158.0)); chip(ctx, 'NO FORTRESS', 1060, 530, pop(t - 157.0), { size: 26 }); iconX(ctx, '⚓', 1360, 640, 120, pop(t - 158.84), pop(t - 159.4)); chip(ctx, 'NO NAVAL BASE', 1360, 750, pop(t - 158.84), { size: 26 }); }
  stamp(ctx, 'NEVER FOR WAR', 1180, 230, t, 161.44, { size: 64, rot: -5, bg: WS, color: '#BA0C2F' });
}
function vaultScene(ctx, t, k = 1) {   // the seed vault wedge sticking out of a snowy mountain
  cutWorld(ctx, 1, 'ice', t); ctx.fillStyle = '#CFDDE6'; ctx.strokeStyle = '#8496A3'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 860); ctx.lineTo(300, 380); ctx.lineTo(620, 240); ctx.lineTo(1000, 330); ctx.lineTo(1400, 560); ctx.lineTo(W, 760); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#F4FBFF'; ctx.fillRect(0, 860, W, H - 860);
  ctx.save(); ctx.translate(820, 660); ctx.fillStyle = '#6F7B83'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-60, -180); ctx.lineTo(60, -180); ctx.lineTo(60, 200); ctx.lineTo(-60, 200); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#2C3E50'; ctx.fillRect(-26, 80, 52, 120); ctx.strokeRect(-26, 80, 52, 120); ctx.globalAlpha = 0.7 + 0.3 * Math.sin(t * 4); ctx.fillStyle = '#7FE3FF'; ctx.beginPath(); ctx.moveTo(-50, -170); ctx.lineTo(50, -170); ctx.lineTo(50, 40); ctx.lineTo(-50, 40); ctx.closePath(); ctx.fill(); ctx.restore(); }
function chVault(ctx, t) {   // 162.93–180.15 the doomsday vault
  if (t < 168.2) { vaultScene(ctx, t); chip(ctx, 'NOT A MILITARY BASE…', 960, 120, win(t, 163.1, 165.3), { size: 32 }); if (t > 165.6) chip(ctx, '…A VAULT', 960, 120, pop(t - 165.83), { size: 40, stroke: C.yellow }); if (t > 166.4) { sarrow(ctx, 1200, 300, 900, 500, clamp((t - 166.43) / 0.5), C.gold, 10); chip(ctx, 'DUG INTO A FROZEN MOUNTAIN', 1400, 260, pop(t - 166.63), { size: 28 }); } return; }
  // inside: rows of seed boxes
  darkBg(ctx, '#0E1E2A', '#1D3A4E'); const r = rnd(4); for (let row = 0; row < 4; row++) for (let i = 0; i < 12; i++) { const x = 160 + i * 140, y = 480 + row * 130, k = pop(t - 168.3 - (row * 12 + i) * 0.015); if (k <= 0) continue; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = ['#2E5C8A', '#8A2E2E', '#2E8A55', '#8A7A2E'][Math.floor(r() * 4)]; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillRect(-55, -45, 110, 90); ctx.strokeRect(-55, -45, 110, 90); ctx.restore(); }
  chip(ctx, 'INSIDE…', 960, 120, pop(t - 168.27) * popOut(169.1 - t), { size: 34 });
  if (t > 169.1) odometer(ctx, t, 169.24, 0.9, 0, 1000000, (v, u) => (u < 1 ? Math.round(v / 1000) * 1000 : '1,000,000+').toLocaleString('en-US') + ' SEED SAMPLES', 960, 160, 64);
  ['🌾', '🌽', '🥔', '🌱', '🫘'].forEach((e, i) => emo(ctx, e, 560 + i * 200, 320, 80, pop(t - 170.4 - i * 0.12)));
  if (t > 172.3) { dim(ctx, 0.4 * clamp((t - 172.4) / 0.3)); chip(ctx, "IN CASE THE WORLD'S CROPS ARE EVER WIPED OUT", 960, 560, pop(t - 172.43), { size: 34, stroke: C.yellow }); }
  if (t > 175.05) { dim(ctx, 0.5); }
}
function chVault2(ctx, t) {   // 175.05–180.15 doomsday vault on peace islands
  vaultScene(ctx, t); dim(ctx, 0.35); kinetic(ctx, 'A DOOMSDAY VAULT…', 180, pop(t - 175.23), 90);
  if (t > 176.3) { chip(ctx, '…ON ISLANDS WHERE WAR IS BANNED', 960, 330, pop(t - 176.48), { size: 36 }); }
  if (t > 178.8) { emo(ctx, '👍', 1500, 640, 150, pop(t - 178.87)); stamp(ctx, 'FAIR ENOUGH', 1500, 840, t, 179.04, { size: 56, rot: -6, bg: WS, color: '#1E9E57' }); }
}
function townRU(ctx, t, o = {}) {   // Barentsburg: Russian blocks, Lenin's head, a flag that remembers the Dutch
  snowLand(ctx, t, { sky1: '#6F93B4', sky2: '#D2E2EC' });
  const b = (x, w, h, col, k2) => { if (k2 <= 0) return; ctx.save(); ctx.translate(x, 720); ctx.scale(1, k2); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(-w / 2, -h, w, h); ctx.strokeRect(-w / 2, -h, w, h); ctx.fillStyle = '#FFD86B'; for (let yy = -h + 30; yy < -30; yy += 50) for (let xx = -w / 2 + 24; xx < w / 2 - 20; xx += 46) { ctx.fillRect(xx, yy, 20, 24); ctx.strokeRect(xx, yy, 20, 24); } ctx.restore(); };
  b(300, 300, 300, '#C9A27A', o.k ?? 1); b(1560, 340, 260, '#8FB3C9', o.k ?? 1); b(660, 220, 220, '#D9C9A8', o.k ?? 1);
  ctx.save(); ctx.strokeStyle = '#333'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(1240, 720); ctx.lineTo(1240, 460); ctx.stroke(); ctx.restore(); poleFlag(ctx, o.flag || 'rus', 1240, 500, 1.0, 1, t);
  if ((o.lenin ?? 1) > 0) { const k3 = o.lenin ?? 1; ctx.save(); ctx.translate(960, 720); ctx.scale(k3, k3); ctx.fillStyle = '#8A8F94'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(-70, -160, 140, 160); ctx.strokeRect(-70, -160, 140, 160);
    ctx.beginPath(); ctx.ellipse(0, -270, 70, 92, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#6E7378'; ctx.beginPath(); ctx.moveTo(-40, -230); ctx.quadraticCurveTo(0, -170, 40, -230); ctx.lineTo(20, -205); ctx.quadraticCurveTo(0, -190, -20, -205); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#4A4F54'; ctx.beginPath(); ctx.arc(-24, -285, 7, 0, 7); ctx.arc(24, -285, 7, 0, 7); ctx.fill(); ctx.restore(); }
}
function chRussia(ctx, t) {   // 180.15–221.01 stop 3: Barentsburg and Pyramiden
  if (t < 184.9) { const c = ctr(10.4, 5.85, 230, 960, 520, NORTHUP); polarMap(ctx, c, { detail: 'sval' }); const ly = ml(c, 15.63, 78.22), bb = ml(c, 14.21, 78.07);
    chip(ctx, 'STOP 3: THE RUSSIAN SIDE', 960, 140, win(t, 180.3, 182.0), { size: 34, stroke: C.yellow });
    chip(ctx, 'LONGYEARBYEN 🇳🇴', ly[0] + 150, ly[1] - 70, pop(t - 180.5), { size: 26 }); const pts = [ly, [lerp(ly[0], bb[0], 0.5) + 40, lerp(ly[1], bb[1], 0.5) + 90], bb]; const [x, y] = lineTo2(ctx, pts, clamp((t - 182.14) / 1.6), '#FFF', 6, [12, 8]); if (t > 182.1) emo(ctx, '🚤', x, y - 10, 80, pop(t - 182.14));
    if (t > 183.4) { const k = pop(t - 183.46), fl = clamp((t - 183.87) / 0.3); panel(ctx, bb[0] - 60, bb[1] + 120, 360, 90, k, fl > 0.5 ? '#B3121B' : '#1F3C88', '#FFF'); txt(ctx, fl > 0.5 ? 'БАРЕНЦБУРГ' : 'SIGNS…', bb[0] - 60, bb[1] + 122, 36, k * (fl > 0.5 ? 1 : 1)); }
    return; }
  if (t < 192.44) { townRU(ctx, t); chip(ctx, 'BARENTSBURG', 960, 130, pop(t - 185.0), { size: 48, stroke: C.yellow }); if (t > 186.4) chip(ctx, 'A FEW HUNDRED PEOPLE', 400, 260, pop(t - 186.52), { size: 28 });
    if (t > 187.3) { person(ctx, 'ru_miner', 1600, 1000, 240, { k: pop(t - 187.4), sq: 0.015 * Math.sin(t * 5) }); chip(ctx, "RUSSIA'S STATE COAL COMPANY", 1500, 260, pop(t - 188.12), { size: 28, bg: '#0039A6', stroke: '#FFF' }); }
    if (t > 189.3) { chip(ctx, 'LENIN', 960, 360, pop(t - 190.1), { size: 30 }); emo(ctx, '👀', 960, 480, 50, pop(t - 190.5)); } return; }
  if (t < 198.38) { const fl = t < 195.8 ? 'nld' : 'sov'; townRU(ctx, t, { flag: t < 196.3 ? 'nld' : 'sov', lenin: t < 193.4 ? 1 : 0 });
    chip(ctx, "RUSSIANS DIDN'T BUILD IT", 960, 140, pop(t - 193.55) * popOut(194.8 - t), { size: 32 });
    if (t > 194.8) { rectFlag(ctx, 'nld', 500, 220, 110, pop(t - 194.93)); chip(ctx, 'BUILT BY THE DUTCH', 500, 320, pop(t - 194.93), { size: 28 }); }
    if (t > 196.2) { rectFlag(ctx, 'sov', 1420, 220, 110, pop(t - 196.3)); chip(ctx, 'BOUGHT BY THE SOVIETS', 1420, 320, pop(t - 196.3), { size: 28 }); stamp(ctx, '1930s', 960, 340, t, 196.81, { size: 70, rot: -6, bg: WS, color: '#CC0000' }); }
    return; }
  if (t < 215.31) {   // Pyramiden, the ghost town
    if (t < 200.9) { const c = ctr(10.4, 5.6, 150, 960, 560, NORTHUP); polarMap(ctx, c, { detail: 'sval' }); const p = ml(c, 16.33, 78.66), bb = ml(c, 14.21, 78.07); chip(ctx, 'BARENTSBURG', bb[0] - 140, bb[1] + 40, 1, { size: 24 }); sarrow(ctx, bb[0], bb[1] - 20, p[0] - 20, p[1] + 30, clamp((t - 198.5) / 0.8), C.yellow, 9); if (t > 199.9) { ring(ctx, p[0], p[1], 50, t, C.yellow); chip(ctx, 'PYRAMIDEN', p[0] + 170, p[1] - 30, pop(t - 200.08), { size: 34, stroke: C.yellow }); } return; }
    const ghost = clamp((t - 205.2) / 1.0); snowLand(ctx, t, { sky1: lerp(0, 1, ghost) > 0.5 ? '#5C6D7E' : '#7FB2D6', sky2: '#C9D6DE' });
    ctx.fillStyle = '#8A7E6E'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(1180, 640); ctx.lineTo(1500, 230); ctx.lineTo(1820, 640); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#F4FBFF'; ctx.beginPath(); ctx.moveTo(1500, 230); ctx.lineTo(1440, 310); ctx.lineTo(1560, 310); ctx.closePath(); ctx.fill();
    for (const [x, w, h, col] of [[260, 280, 240, '#B5523B'], [600, 240, 200, '#A0664A'], [900, 220, 260, '#B5523B']]) { ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(x - w / 2, 720 - h, w, h); ctx.strokeRect(x - w / 2, 720 - h, w, h); ctx.fillStyle = ghost > 0.5 ? '#2C3036' : '#FFD86B'; for (let yy = 720 - h + 30; yy < 690; yy += 50) for (let xx = x - w / 2 + 24; xx < x + w / 2 - 20; xx += 46) { ctx.fillRect(xx, yy, 20, 24); } }
    if (t < 202.0) { poleFlag(ctx, 'swe', 1100, 720, 0.9, pop(t - 201.43), t); chip(ctx, 'FOUNDED BY SWEDES', 1100, 460, pop(t - 201.43), { size: 26 }); } else { poleFlag(ctx, 'sov', 1100, 720, 0.9, pop(t - 201.97), t); chip(ctx, 'BOUGHT BY THE SOVIETS', 1100, 460, pop(t - 202.0) * popOut(203.7 - t), { size: 26 }); }
    stamp(ctx, '1998', 960, 150, t, 203.8, { size: 90, rot: -6, bg: WS, color: '#3A3A3A', until: 206.1 });
    if (t > 205.0) { const wk = clamp((t - 205.2) / 1.8); for (let i = 0; i < 3; i++) person(ctx, 'ru_miner', lerp(600 + i * 120, -200 + i * 120, wk), 980, 170, { k: 1, flip: true, sq: 0.03 * Math.sin(t * 12 + i) }); if (t < 206.2) chip(ctx, 'THE LAST MINERS LEFT', 700, 300, pop(t - 205.2), { size: 30 }); }
    [['🏠', 206.81, 'HOUSES', 360], ['🏊', 207.56, 'SWIMMING POOL', 640], ['🎹', 208.71, 'GRAND PIANO', 920]].forEach(([e, t0, lab, x]) => { if (t < t0) return; emo(ctx, e, x, 790, 90, pop(t - t0)); chip(ctx, lab, x, 875, pop(t - t0 - 0.05), { size: 22 }); });
    if (t > 209.3) { const k = pop(t - 209.75); ctx.save(); ctx.translate(1180, 880); ctx.scale(k, k); ctx.fillStyle = '#8A8F94'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(-60, -140, 120, 140); ctx.strokeRect(-60, -140, 120, 140); ctx.beginPath(); ctx.ellipse(0, -220, 56, 72, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); chip(ctx, 'NORTHERNMOST LENIN 🏆', 1180, 560, pop(t - 210.18), { size: 28, stroke: C.yellow }); }
    if (t > 213.5) { stamp(ctx, 'ALMOST EMPTY', 960, 260, t, 213.73, { size: 60, rot: -5, bg: WS }); emo(ctx, '🌬️', 300, 420, 90, pop(t - 213.9)); }
    return; }
  // 215.31–221.01 Norway can't send them home
  darkBg(ctx, '#0B1A24', '#16303B'); person(ctx, 'no_mad', 520, 1000, 300, { k: pop(t - 215.53), sq: 0.03 * Math.sin(t * 8) }); person(ctx, 'ru_miner', 1400, 1000, 300, { k: pop(t - 216.38), flip: true, sq: 0.015 * Math.sin(t * 5) });
  if (t > 215.8 && t < 217.5) { bubble(ctx, 800, 380, 'GO HOME!', 54, [-80, 110], pop(t - 215.89)); redX(ctx, 800, 380, 150, pop(t - 216.92)); }
  if (t > 217.5) { scrollDoc(ctx, 960, 300, 1.0, pop(t - 217.54), 'THE DEAL', { rot: -3 }); stamp(ctx, 'SAME RIGHTS FOR EVERYONE', 960, 560, t, 218.42, { size: 52, rot: -4, bg: WS, color: '#1E9E57' }); }
}
const SEAV = ctr(...pj(27, 75.2), 44, 960, 600, NORTHUP);
function chSea(ctx, t) {   // 221.01–269.23 stop 4: whose sea is it? and the end of the chase
  if (t < 225.77) { const c = pmPath(ctr(10.6, 5.6, 92, 960, 540, NORTHUP), SEAV, t, 221.2, 1.6); polarMap(ctx, c, { detail: c.s > 18 ? 'barents' : null, hl: { svalbard: 0.6 } }); chip(ctx, 'STOP 4: OUT TO SEA', 960, 140, pop(t - 221.27), { size: 36, stroke: C.yellow });
    if (t > 223.6) { const p = ml(c, 24, 75.4); silhouette(ctx, g => trawler(g, p[0], p[1], 0.4, 1, { t, flag: false }), clamp((t - 224.47) / 0.4)); if (t > 224.5) chip(ctx, 'THAT RUNAWAY TRAWLER', p[0], p[1] + 90, pop(t - 224.47), { size: 26 }); } return; }
  const c = SEAV;
  if (t < 238.21) { polarMap(ctx, c, { detail: 'barents', hl: { svalbard: 0.6 } });
    zoneKey(ctx, c, 'strip', clamp((t - 227.6) / 0.5), '#FFFFFF', { a: 0.5, lw: 3, dash: [] }); chip(ctx, '1920 TREATY: ISLANDS + COASTAL WATERS', 960, 140, pop(t - 225.95) * popOut(232.1 - t), { size: 30 });
    if (t > 230.8 && t < 232.1) chip(ctx, 'BACK THEN: A FEW MILES OF SEA', 960, 220, pop(t - 230.89), { size: 28 });
    stamp(ctx, '1970s', 1560, 220, t, 232.6, { size: 80, rot: -6, bg: WS, color: '#1F3C88' });
    if (t > 234.2) { zoneKey(ctx, c, 'fpz', clamp((t - 234.27) / 1.2), C.yellow, { t }); odometer(ctx, t, 234.27, 0.8, 0, 200, (v, u) => Math.round(v) + '-MILE ZONES', 960, 150, 64); }
    if (t > 235.8) { person(ctx, 'no', 300, 1000, 230, { k: pop(t - 235.87), sq: 0.015 * Math.sin(t * 5) }); chip(ctx, "NORWAY'S ZONE AROUND SVALBARD", 1560, 330, pop(t - 236.5), { size: 26, stroke: C.yellow }); }
    return; }
  if (t < 251.67) { polarMap(ctx, c, { detail: 'barents', hl: { svalbard: 0.6 } }); dim(ctx, 0.25); zoneKey(ctx, c, 'strip', 1, '#FFFFFF', { a: 0.5, lw: 3, dash: [] }); zoneKey(ctx, c, 'fpz', 1, t < 241.9 ? '#BFE6F5' : '#BA0C2F', { t, a: t > 241.9 && t < 244.9 ? 0.45 : 0.2 });
    person(ctx, 'no_talk', 260, 1000, 230, { k: pop(t - 238.32), sq: 0.015 * Math.sin(t * 5) });
    if (t < 244.9) { bubble(ctx, 470, 360, t < 241.9 ? 'TREATY = LAND + A THIN STRIP' : "OUT HERE: NORWAY'S SEA, NORWAY'S RULES", 30, [-80, 120], t < 241.9 ? pop(t - 239.3) : pop(t - 241.93)); }
    if (t > 244.9) { person(ctx, 'ru_talk', 1480, 1000, 220, { k: pop(t - 244.98), flip: true }); bubble(ctx, 1480, 470, 'NO!', 44, [0, 100], pop(t - 245.52)); person(ctx, 'eu_talk', 1760, 1000, 220, { k: pop(t - 246.03), flip: true }); bubble(ctx, 1760, 470, 'NO!', 44, [0, 100], pop(t - 247.04)); }
    if (t > 247.5) { panel(ctx, 820, 300, 860, 200, pop(t - 247.6)); txt(ctx, 'EVERYONE SHARES THE ISLANDS', 820, 260, 34, pop(t - 248.42)); txt(ctx, '→ EVERYONE SHARES THE SEA', 820, 330, 34, pop(t - 249.8), C.yellow); }
    return; }
  // 251.67–269.23 the chase, resolved
  polarMap(ctx, c, { detail: 'barents', hl: { svalbard: 0.6, rus: clamp((t - 262.44) / 0.3) * 0.6 } }); zoneKey(ctx, c, 'fpz', 1, '#BFE6F5', { t, a: 0.15 });
  const u = t < 260.4 ? 0.05 : clamp((t - 260.44) / 3.0); const end = chaseMap(ctx, t, c, Math.max(0.05, u), { show: true });
  stamp(ctx, '2005', 1560, 180, t, 254.63, { size: 80, rot: -6, bg: WS, color: '#1F3C88', until: 258.0 });
  if (t > 255.8 && t < 260.4) { person(ctx, 'ru_capt', 1560, 1000, 240, { k: pop(t - 255.93), sq: 0.015 * Math.sin(t * 5) }); bubble(ctx, 1460, 420, t < 258.0 ? "NORWAY'S SEA?" : "NOBODY'S SEA!", 38, [60, 110], t < 258.0 ? pop(t - 256.68) : pop(t - 258.16)); if (t < 258.0) redX(ctx, 1460, 420, 120, pop(t - 257.3)); }
  if (t > 260.4) { kinetic(ctx, 'SO HE RAN', 170, pop(t - 260.44) * popOut(261.9 - t), 90); }
  if (t > 261.0) odometer(ctx, t, 261.1, 0.6, 0, 4, (v) => `DAY ${Math.max(1, Math.round(v))}`, 1600, 200, 64, { k: popOut(264.5 - t) });
  if (t > 262.4) chip(ctx, 'RUSSIAN WATERS', ...ml(c, 40, 71.8), pop(t - 262.44), { size: 26, bg: '#0039A6', stroke: '#FFF' });
  stamp(ctx, 'CHASE OVER', 960, 220, t, 263.5, { size: 64, rot: -5, bg: WS, until: 266.4 });
  if (t > 264.5) { person(ctx, 'no_insp', 300, 1000, 200, { k: pop(t - 264.68) }); person(ctx, 'no_insp', 440, 1000, 200, { k: pop(t - 264.87) }); chip(ctx, 'SENT HOME SAFE 🏠', 370, 520, pop(t - 265.68), { size: 26 }); }
  if (t > 266.5) stamp(ctx, 'ARGUMENT: UNCHANGED', 1100, 220, t, 266.74, { size: 52, rot: -4, bg: WS, color: '#BA0C2F' });
}
function crab(ctx, x, y, s, t, k = 1, walk = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) { const a = walk * Math.sin(t * 14 + i * 1.3 + sd) * 0.25; ctx.strokeStyle = '#B5401F'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(sd * 40, -4 + i * 10); ctx.lineTo(sd * (100 + i * 6), -40 + i * 18 + a * 40); ctx.lineTo(sd * (130 + i * 8), 40 + i * 6); ctx.stroke(); }
  ctx.fillStyle = '#E2603A'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, 0, 70, 50, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FFF'; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * 18, -56, 12, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(sd * 18, -56, 5, 0, 7); ctx.fill(); ctx.fillStyle = '#FFF'; } ctx.restore(); }
function court(ctx, x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#ECE6D6'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-220, -200); ctx.lineTo(0, -300); ctx.lineTo(220, -200); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillRect(-220, -200, 440, 30); ctx.strokeRect(-220, -200, 440, 30); for (let i = 0; i < 5; i++) { ctx.fillRect(-190 + i * 92, -170, 40, 150); ctx.strokeRect(-190 + i * 92, -170, 40, 150); } ctx.fillRect(-240, -20, 480, 30); ctx.strokeRect(-240, -20, 480, 30); ctx.restore(); }
function chCrab(ctx, t) {   // 269.23–294.33 the snow crab case
  if (t < 283.69) {
    if (t < 276.0) { sea(ctx, t, 560); kinetic(ctx, 'SOMETIMES IT GETS RIDICULOUS', 170, pop(t - 270.43) * popOut(271.4 - t), 74); stamp(ctx, '2017', 960, 150, t, 271.59, { size: 84, rot: -6, bg: WS, color: '#1F3C88', until: 275.9 });
      const bx = lerp(1300, 900, clamp((t - 272.5) / 2)); trawler(ctx, bx, 640, 0.8, pop(t - 273.39), { t, flag: false }); poleFlagSmall(ctx, 'eu', bx - 150, 624, 1, t); chip(ctx, 'EU FISHING BOAT', bx, 360, pop(t - 273.73), { size: 28, bg: '#003399', stroke: '#FFF' });
      if (t > 272.5) { cgShip(ctx, 330, 650, 0.7, pop(t - 272.55), { t }); stamp(ctx, 'ARRESTED', 400, 380, t, 272.91, { size: 52, rot: -6, bg: WS, color: '#BA0C2F' }); }
      if (t > 274.5) { crab(ctx, 1500, 900, 0.9, t, pop(t - 274.61)); chip(ctx, 'SNOW CRAB 🦀', 1500, 1000, pop(t - 274.89), { size: 28, stroke: C.yellow }); }
      return; }
    darkBg(ctx, '#1F1A14', '#3A3024'); court(ctx, 960, 760, 1.4, pop(t - 277.59)); chip(ctx, "NORWAY'S SUPREME COURT", 960, 860, pop(t - 277.8), { size: 34, stroke: C.yellow });
    if (t > 279.2) { panel(ctx, 960, 180, 1100, 180, pop(t - 279.28)); txt(ctx, 'IS A SNOW CRAB…', 960, 130, 36, pop(t - 280.31)); txt(ctx, 'A FISH 🐟', 720, 210, 48, pop(t - 281.1), '#5EC8FF'); txt(ctx, 'OR', 960, 210, 34, pop(t - 281.74)); txt(ctx, 'SEA FLOOR 🪨?', 1210, 210, 48, pop(t - 282.34), C.yellow); }
    crab(ctx, 1620, 560, 0.8, t, pop(t - 280.5), 0.3); return; }
  // 283.69–294.33 the ruling: it walks on the bottom
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1E5E78'); g.addColorStop(1, '#071C2A'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#4A3F2E'; ctx.strokeStyle = '#2A2318'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 820); for (let x = 0; x <= W; x += 80) ctx.lineTo(x, 820 + Math.sin(x * 0.01) * 16); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill(); ctx.stroke();
  const cx = lerp(300, 1500, clamp((t - 284.86) / 6)); crab(ctx, cx, 750, 1.0, t, 1, 1); if (t > 285.2 && t < 287.3) chip(ctx, 'WALKS ALONG THE BOTTOM', 960, 160, pop(t - 285.3), { size: 32 });
  if (t > 287.3) { ctx.save(); ctx.globalAlpha = 0.4 * clamp((t - 287.42) / 0.4); ctx.fillStyle = '#BA0C2F'; ctx.fillRect(0, 830, W, 250); ctx.restore(); chip(ctx, '= PART OF THE SEA FLOOR', 960, 160, pop(t - 287.42) * popOut(290.0 - t), { size: 34, stroke: C.yellow }); }
  if (t > 289.3) { rectFlag(ctx, 'nor', 260, 860, 130, pop(t - 289.36)); chip(ctx, "NORWAY'S SEA FLOOR", 260, 770, pop(t - 289.4), { size: 26 }); }
  if (t > 290.0) { txt(ctx, 'ONE CRAB · ONE RULING', 960, 160, 52, pop(t - 290.1), C.yellow); }
  if (t > 291.7) stamp(ctx, 'BIGGER FIGHT: WIDE OPEN', 960, 380, t, 292.17, { size: 58, rot: -4, bg: WS });
}
function chEnd(ctx, t) {   // 294.33–end: so who's in charge? share it.
  if (t < 307.97) { const c = ctr(...pj(22, 77.2), 52, 1220, 540, NORTHUP); polarMap(ctx, c, { detail: 'barents', hl: { svalbard: 1 } }); zoneKey(ctx, c, 'fpz', clamp((t - 305.2) / 0.6), C.yellow, { t, a: 0.3 * (0.6 + 0.4 * Math.sin(t * 5)) });
    kinetic(ctx, "WHO'S REALLY IN CHARGE?", 150, pop(t - 294.99) * popOut(296.8 - t), 80);
    if (t > 296.8) { const p = ml(c, 17, 78.6); rectFlag(ctx, 'nor', p[0], p[1], 90, pop(t - 297.55)); chip(ctx, 'ON LAND: NORWAY', 960, 140, pop(t - 296.99), { size: 40, stroke: C.yellow }); }
    if (t > 298.2) { panel(ctx, 380, 600, 620, 560, pop(t - 298.25)); txt(ctx, "…BUT IT'S A NORWAY WHERE", 380, 380, 28, pop(t - 298.25), C.yellow);
      [['🌍', 'ANYONE CAN MOVE IN', 299.09], ['🧾', 'SALES TAX = 0%', 300.26], ['🕊️', 'WAR IS BANNED', 301.3], ['⛏️', 'RUSSIA MINES COAL', 302.5], ['🗿', '…UNDER LENIN', 303.98]].forEach(([e, lab, t0], i) => { emo(ctx, e, 150, 460 + i * 86, 48, pop(t - t0)); ctx.save(); const k = pop(t - t0); ctx.globalAlpha = clamp(k); setFont(ctx, 'Montserrat', 30); ctx.fillStyle = '#FFF'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(lab, 200, 462 + i * 86); ctx.restore(); }); }
    if (t > 305.2) chip(ctx, 'AT SEA: NOBODY FULLY AGREES', 1300, 870, pop(t - 305.39), { size: 34, stroke: C.yellow });
    return; }
  // 307.97–end: the world hands Norway the islands, on one condition
  parchment(ctx, t, 1); scrollDoc(ctx, 960, 420, 1.3, pop(t - 308.1), '1920', { rot: -2 });
  person(ctx, 'no', 960, 1000, 260, { k: pop(t - 309.8), sq: 0.015 * Math.sin(t * 5) }); SIGN.slice(0, 8).forEach((iso, i) => rectFlag(ctx, iso, i < 4 ? 160 + i * 130 : 1240 + (i - 4) * 130, 860, 100, pop(t - 309.19 - i * 0.05)));
  if (t > 310.1) chip(ctx, "A FROZEN NO-MAN'S-LAND", 960, 150, pop(t - 310.24) * popOut(312.6 - t), { size: 34 });
  if (t > 312.6) kinetic(ctx, 'ONE CONDITION: SHARE IT 🤝', 160, pop(t - 312.75), 80);
  if (t > 314.2) stamp(ctx, 'STILL MOSTLY WORKS', 960, 660, t, 314.65, { size: 56, rot: -4, bg: WS, color: '#1E9E57' });
}
const END = 316.3;
const CUTS = [11.89, 19.32, 25.75, 33.83, 42.43, 54.43, 66.69, 79.42, 92.48, 105.63, 115.38, 119.0, 129.81, 139.22, 151.66, 162.93, 168.2, 175.05, 180.15, 184.9, 192.44, 198.38, 200.9, 215.31, 221.01, 225.77, 238.21, 251.67, 269.23, 276.0, 283.69, 294.33, 307.97];
function scene(ctx, t) {
  if (t < 25.75) chOpen(ctx, t); else if (t < 54.43) chIntro(ctx, t); else if (t < 79.42) chAirport(ctx, t); else if (t < 115.38) chTown(ctx, t); else if (t < 162.93) chTreaty(ctx, t);
  else if (t < 175.05) chVault(ctx, t); else if (t < 180.15) chVault2(ctx, t); else if (t < 221.01) chRussia(ctx, t); else if (t < 269.23) chSea(ctx, t); else if (t < 294.33) chCrab(ctx, t); else chEnd(ctx, t);
  const lit = t < 54.43 ? 0 : t < 79.42 ? 1 : t < 180.15 ? 2 : t < 221.01 ? 3 : t < 294.33 ? 4 : 0; if (lit) stopRow(ctx, t, lit, clamp((t - 54.5) / 0.4));
  for (const tc of CUTS) { const d = t - tc; if (d > -0.15 && d < 0.15) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(d) / 0.15; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  flash(ctx, clamp((t - 8.59) / 0.3)); flash(ctx, clamp((t - 24.44) / 0.3)); flash(ctx, clamp((t - 137.94) / 0.3)); flash(ctx, clamp((t - 263.5) / 0.3));
  if (t > END) { const kc = clamp((t - END) / 0.4); dim(ctx, 0.9 * kc); title(ctx, 'WHO REALLY OWNS SVALBARD?', 330, pop(t - END - 0.05), 100);
    chip(ctx, 'SUBSCRIBE · EVERY BORDER HAS A STORY', W / 2, 770, pop(t - END - 0.6), { size: 34 }); atlasSeal(ctx, W / 2, 140, pop(t - END - 0.8));
    [['no', 360], ['ru_miner', 660], ['prk', 960], ['eu_talk', 1260], ['us_biz', 1560]].forEach(([nm, x], i) => person(ctx, nm, x, 1060, 150, { k: pop(t - END - 0.3 - i * 0.08), sq: 0.015 * Math.sin(t * 5 + i) })); }
}
const QUESTION = 'WOULD YOU MOVE TO SVALBARD? 👇';
const NOSUBS = new URLSearchParams(location.search).has('nosubs');
function drawText(ctx, t) { if (NOSUBS) return; for (const [t0, t1, s] of CAPTIONS) { const k = win(t, t0, t1, .2, .14); if (k > 0) { setFont(ctx, CAPTION.font, CAPTION.size); const w = Math.min(1700, ctx.measureText(s).width) + 56; ctx.save(); ctx.globalAlpha = 0.5 * clamp(k); ctx.fillStyle = '#05080A'; ctx.beginPath(); ctx.roundRect(W / 2 - w / 2, CAPTION.y + 80 - 36, w, 72, 18); ctx.fill(); ctx.restore(); styledText(ctx, s, W / 2, CAPTION.y + 80, CAPTION.size, { k, shadow: CAPTION.shadow, maxW: 1700 }); } } }
function vignette(ctx) { const g = ctx.createRadialGradient(W / 2, H * .5, H * .45, W / 2, H * .5, H * 1.0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.4)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function thumb(ctx) {   // thumbnail: Svalbard ringed on the map + 3-4 big words
  const c = ctr(...pj(18.5, 78.6), 102, 1300, 480, NORTHUP); polarMap(ctx, c, { hl: { svalbard: 1 } });
  const p = new Path2D(); p.addPath(polarPath('svalbard'), cMat(c)); ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 6; ctx.shadowColor = C.yellow; ctx.shadowBlur = 28; ctx.stroke(p); ctx.stroke(p); ctx.restore();
  const g = ctx.createLinearGradient(0, 0, 1100, 0); g.addColorStop(0, 'rgba(5,15,20,0.55)'); g.addColorStop(1, 'rgba(5,15,20,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1100, H);
  const [cx, cy] = [1300, 480]; ctx.save(); ctx.strokeStyle = '#F2545B'; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 16; ctx.lineWidth = 15; ctx.beginPath(); ctx.arc(cx, cy, 290, 0, 7); ctx.stroke();
  ctx.lineWidth = 7; ctx.setLineDash([34, 22]); ctx.beginPath(); ctx.arc(cx, cy, 328, Math.PI * 0.45, Math.PI * 1.35); ctx.stroke(); ctx.restore();
  ctx.save(); setFont(ctx, 'Montserrat', 84); const sw = ctx.measureText('SVALBARD').width + 90; ctx.fillStyle = '#2A2E5C'; ctx.strokeStyle = '#0B0D14'; ctx.lineWidth = 9; ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
  ctx.beginPath(); ctx.roundRect(1300 - sw / 2, 70, sw, 128, 26); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.stroke(); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('SVALBARD', 1300, 138); ctx.restore();
  const big = (txt, y, fill) => { ctx.save(); ctx.font = '800 228px "Anton", sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
    ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowOffsetX = 8; ctx.shadowOffsetY = 12; ctx.shadowBlur = 10; ctx.strokeStyle = '#0B0D14'; ctx.lineWidth = 26; ctx.strokeText(txt, 70, y); ctx.shadowColor = 'transparent'; ctx.fillStyle = fill; ctx.fillText(txt, 70, y); ctx.restore(); };
  big('WHO OWNS', 450, '#FFFFFF'); big('THIS ISLAND?!', 700, '#F7C23E');
  ctx.save(); ctx.translate(560, 880); ctx.rotate(-3 * Math.PI / 180); setFont(ctx, 'Montserrat', 96); const pw = ctx.measureText('40+ COUNTRIES').width + 120; ctx.fillStyle = '#F2545B'; ctx.strokeStyle = '#0B0D14'; ctx.lineWidth = 10; ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 10;
  ctx.beginPath(); ctx.roundRect(-pw / 2, -88, pw, 176, 88); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.stroke(); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('40+ COUNTRIES', 0, 6); ctx.restore();
  person(ctx, 'no', 1700, 1100, 380, {}); }
function renderAt(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  if (t >= 900) { thumb(ctx); return; }
  scene(ctx, t); vignette(ctx); if (t < END) drawText(ctx, t);
  if (t > END + 0.2) styledText(ctx, QUESTION, W / 2, 570, 64, { k: pop(t - END - 0.2), fill: C.yellow, stroke: C.goldDark, rot: -2, maxW: 1700 });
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
