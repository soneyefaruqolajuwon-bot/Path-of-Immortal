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
