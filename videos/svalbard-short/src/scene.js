// ================================================================== Why North Korea can mine coal in Norway: Svalbard (9:16)
function darkBg(ctx, a = '#0B1A24', b = '#16303B') { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function rays(ctx, t, col = 'rgba(244,208,63,0.10)', cx = W / 2, cy = 820) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 0.15); ctx.fillStyle = col; for (let i = 0; i < 14; i++) { ctx.rotate(Math.PI / 7); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-90, -1500); ctx.lineTo(90, -1500); ctx.closePath(); ctx.fill(); } ctx.restore(); }
function poleFlag(ctx, iso, x, y, s, k, t, lift = 1) {   // a flag on a pole stuck into the ground at (x, y); lift 0..1 raises it up the pole
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = '#5A5A5A'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -150); ctx.stroke();
  const fy = -150 + (1 - lift) * 90, fw = 96, fh = 62; ctx.beginPath(); for (let i = 0; i <= 16; i++) { const u = i / 16; ctx.lineTo(3 + u * fw, fy + Math.sin(u * 5 - t * 4) * 5 * u); } for (let i = 16; i >= 0; i--) { const u = i / 16; ctx.lineTo(3 + u * fw, fy + fh + Math.sin(u * 5 - t * 4) * 5 * u); } ctx.closePath();
  ctx.save(); ctx.clip(); ISO_FLAG[iso](ctx, 3, fy - 8, fw, fh + 16); ctx.restore(); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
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
Object.assign(ISO_FLAG, { tha: triH(['#A51931', '#F4F5F8', '#2D2A4A', '#2D2A4A', '#F4F5F8', '#A51931']) });
function rectFlag(ctx, iso, x, y, w, k = 1, rot = 0) { if (k <= 0.001) return; const h = w * 0.64; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; ctx.fillStyle = '#000'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.shadowColor = 'transparent'; ISO_FLAG[iso](ctx, -w / 2, -h / 2, w, h); ctx.strokeStyle = C.ink; ctx.lineWidth = Math.max(2, w * 0.03); ctx.strokeRect(-w / 2, -h / 2, w, h); ctx.restore(); }
const NORTHUP = rotFor(17), WS = 'rgba(255,255,255,0.95)';
const HL = { nor: '#2EC4B6', svalbard: '#2EC4B6', rus: '#3D8BFF' };
function polarMap(ctx, c, o = {}) {
  ctx.fillStyle = C.ocean; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = 0.7; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  const det = c.s >= 80 ? 'sval' : c.s >= 18 ? 'barents' : 'arctic', m = cMat(c), land = new Path2D(); land.addPath(polarPath(det), m);
  ctx.save(); ctx.translate(6, 9); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fill(land, 'evenodd'); ctx.restore(); ctx.save(); ctx.strokeStyle = 'rgba(44,106,120,0.6)'; ctx.lineWidth = 12; ctx.stroke(land); ctx.restore();
  ctx.fillStyle = C.land; ctx.fill(land, 'evenodd'); ctx.save(); ctx.clip(land, 'evenodd'); ctx.globalAlpha = 0.85; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  for (const key of ['rus', 'nor', 'svalbard']) { const a = (o.hl && o.hl[key]) || 0; if (a <= 0) continue; const p = new Path2D(); p.addPath(polarPath(key), m); ctx.save(); ctx.clip(land, 'evenodd'); ctx.globalAlpha = 0.7 * a; ctx.fillStyle = o.col && o.col[key] || HL[key]; ctx.fill(p, 'evenodd'); ctx.restore(); }
  ctx.strokeStyle = C.coast; ctx.lineWidth = 2.2; ctx.stroke(land); }
const SV = ctr(...pj(18, 78.6), 125, 540, 780, NORTHUP), ARC = ctr(...pj(15, 72), 15, 540, 820, NORTHUP), REG = ctr(...pj(20, 72.5), 34, 540, 800, NORTHUP);
function darkBg(ctx, a = '#0B1A24', b = '#16303B') { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function eiffel(ctx, x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = '#6B4F2A'; ctx.lineWidth = 8; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-120, 0); ctx.quadraticCurveTo(-40, -150, -10, -420); ctx.lineTo(10, -420); ctx.quadraticCurveTo(40, -150, 120, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-70, -120); ctx.lineTo(70, -120); ctx.moveTo(-36, -250); ctx.lineTo(36, -250); ctx.moveTo(-60, 0); ctx.quadraticCurveTo(0, -80, 60, 0); ctx.moveTo(0, -420); ctx.lineTo(0, -470); ctx.stroke(); ctx.restore(); }
function island(ctx, t, k) {   // a generic island with a flagpole: "a country owns an island"
  ctx.fillStyle = C.ocean; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = 0.7; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 4; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(540, 860, 330 + i * 60 + Math.sin(t * 2 + i) * 8, 200 + i * 40, 0, 0, 7); ctx.stroke(); }
  ctx.save(); ctx.translate(540, 860); ctx.scale(k, k); ctx.fillStyle = C.land; ctx.strokeStyle = C.coast; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-300, 20); ctx.bezierCurveTo(-280, -150, -60, -190, 60, -150); ctx.bezierCurveTo(240, -120, 320, -40, 290, 60); ctx.bezierCurveTo(250, 170, -200, 190, -300, 20); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
function townRU(ctx, t) {   // Barentsburg: Russian blocks, a flag and Lenin
  let g = ctx.createLinearGradient(0, 0, 0, 1200); g.addColorStop(0, '#6F93B4'); g.addColorStop(1, '#D2E2EC'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#B7C6D1'; ctx.strokeStyle = '#8496A3'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 1000); for (const [x, y] of [[160, 640], [340, 760], [560, 560], [760, 720], [960, 600], [1080, 680]]) ctx.lineTo(x, y); ctx.lineTo(W, 1020); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#F4FBFF'; ctx.fillRect(0, 1060, W, H - 1060);
  const b = (x, w, h, col) => { ctx.save(); ctx.translate(x, 1100); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(-w / 2, -h, w, h); ctx.strokeRect(-w / 2, -h, w, h); ctx.fillStyle = '#FFD86B'; for (let yy = -h + 30; yy < -30; yy += 50) for (let xx = -w / 2 + 22; xx < w / 2 - 18; xx += 44) { ctx.fillRect(xx, yy, 20, 24); ctx.strokeRect(xx, yy, 20, 24); } ctx.restore(); };
  b(170, 260, 300, '#C9A27A'); b(910, 260, 260, '#8FB3C9');
  const r = rnd(5); ctx.fillStyle = 'rgba(255,255,255,0.85)'; for (let i = 0; i < 40; i++) { const x = (r() * W + Math.sin(t + i) * 30) % W, y = (r() * H + t * (30 + r() * 40)) % H; ctx.beginPath(); ctx.arc(x, y, 2 + r() * 4, 0, 7); ctx.fill(); } }
function lenin(ctx, x, y, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = '#8A8F94'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(-70, -160, 140, 160); ctx.strokeRect(-70, -160, 140, 160);
  ctx.beginPath(); ctx.ellipse(0, -270, 70, 92, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#6E7378'; ctx.beginPath(); ctx.moveTo(-40, -230); ctx.quadraticCurveTo(0, -170, 40, -230); ctx.lineTo(20, -205); ctx.quadraticCurveTo(0, -190, -20, -205); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#4A4F54'; ctx.beginPath(); ctx.arc(-24, -285, 7, 0, 7); ctx.arc(24, -285, 7, 0, 7); ctx.fill(); ctx.restore(); }
const SIGN = ['usa', 'gbr', 'fra2', 'ita', 'jpn', 'nld', 'swe', 'dnk', 'deu', 'rus', 'chn', 'ind', 'can', 'pol', 'aut', 'fin', 'esp', 'ven', 'tha', 'nor'];

// ------------------------------------------------------------------ scenes (storyboard = voiceover clock)
function s1(ctx, t) {   // 0–3.31 a country owns an island → it makes the rules
  island(ctx, t, pop(t + 0.3)); poleFlag(ctx, 'nor', 560, 780, 1.5, pop(t - 0.63), t);
  chip(ctx, 'YOUR ISLAND', 540, 1060, pop(t - 0.93), { size: 40 }); scrollDoc(ctx, 830, 560, 0.75, pop(t - 1.65), 'YOUR RULES', { rot: 6 });
  stamp(ctx, 'SIMPLE ✅', 540, 330, t, 2.54, { size: 90, rot: -6, bg: WS, color: '#1E9E57' });
}
function s2(ctx, t) {   // 3.31–9.97 except one group of islands… North Korea can dig there
  const c = t < 4.6 ? ARC : pmMix(ARC, SV, (t - 4.6) / 1.4); polarMap(ctx, c, { hl: { svalbard: clamp((t - 4.59) / 0.3), nor: clamp((t - 6.45) / 0.3) * (c.s > 60 ? 0 : 0.8) } });
  stamp(ctx, 'EXCEPT…', 540, 300, t, 3.42, { size: 96, rot: -6, bg: WS, until: 5.4 });
  if (t > 5.5) chip(ctx, 'THE ARCTIC ❄️', 540, 300, pop(t - 5.56) * popOut(7.2 - t), { size: 48 });
  if (t > 6.2) { person(ctx, 'no', 230, 1330, 260, { k: pop(t - 6.45), sq: 0.015 * Math.sin(t * 5) }); chip(ctx, 'OWNED BY NORWAY', 260, 990, pop(t - 6.45), { size: 32, bg: '#BA0C2F', stroke: '#FFF' }); }
  if (t > 7.0) { const rv = clamp((t - 7.83) / 0.3); silhouette(ctx, g => person(g, 'prk', 830, 1330, 280, { k: pop(t - 7.31), flip: true, sq: 0.015 * Math.sin(t * 5 + 1) }), rv); if (t > 7.83) kinetic(ctx, 'NORTH KOREA?!', 300, pop(t - 7.83), 100); }
  if (t > 8.85) { emo(ctx, '⛏️', 830, 850, 110, pop(t - 8.9)); chip(ctx, 'CAN DIG FOR COAL', 800, 960, pop(t - 9.24), { size: 34, stroke: C.yellow }); }
}
function s3(ctx, t) {   // 9.97–14.67 not a lease, no lost war: it's Svalbard
  polarMap(ctx, SV, { hl: { svalbard: t > 13.6 ? 1 : 0.4 } });
  iconX(ctx, '📝', 330, 380, 130, pop(t - 10.2), pop(t - 10.6)); chip(ctx, 'A LEASE?', 330, 510, pop(t - 10.41), { size: 36 });
  iconX(ctx, '⚔️', 750, 380, 130, pop(t - 11.6), pop(t - 12.2)); chip(ctx, 'A LOST WAR?', 750, 510, pop(t - 12.07), { size: 36 });
  if (t > 13.5) { dim(ctx, 0.25); title(ctx, 'SVALBARD', 300, pop(t - 13.63), 130); ring(ctx, 540, 780, 300, t, C.yellow); }
}
function s4(ctx, t) {   // 14.67–32.51 a hundred years ago: nobody's land, then the 1920 deal
  if (t < 21.2) { parchment(ctx, t, 1); const c = ctr(...pj(18, 78.6), 85, 540, 760, NORTHUP); ctx.save(); ctx.beginPath(); ctx.arc(540, 760, 360, 0, 7); ctx.clip(); polarMap(ctx, c, {}); ctx.fillStyle = 'rgba(160,110,40,0.35)'; ctx.fillRect(0, 0, W, H); ctx.restore(); ctx.strokeStyle = '#5A3A1E'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(540, 760, 360, 0, 7); ctx.stroke();
    odometer(ctx, t, 14.8, 0.6, 0, 100, (v, u) => Math.round(v) + ' YEARS AGO', 540, 230, 80, { k: popOut(16.6 - t) });
    stamp(ctx, "NOBODY'S LAND", 540, 260, t, 16.69, { size: 80, rot: -6, bg: WS, color: '#5A3A1E', until: 19.9 });
    [['🐋', 17.48, 'WHALERS', 220], ['🦊', 17.98, 'HUNTERS', 540], ['⛏️', 18.51, 'MINERS', 860]].forEach(([e, t0, lab, x]) => { emo(ctx, e, x, 1210, 110, pop(t - t0)); chip(ctx, lab, x, 1310, pop(t - t0 - 0.05), { size: 30 }); });
    if (t > 19.0) SIGN.slice(0, 10).forEach((iso, i) => { const a = i / 10 * Math.PI * 2 - Math.PI / 2; rectFlag(ctx, iso, 540 + Math.cos(a) * 400, 760 + Math.sin(a) * 400, 90, pop(t - 19.06 - i * 0.06)); });
    if (t > 19.9) chip(ctx, 'FROM ALL OVER THE WORLD', 540, 230, pop(t - 20.0), { size: 40, stroke: C.yellow });
    return; }
  parchment(ctx, t, 1);
  if (t < 24.0) { stamp(ctx, '1920', 540, 260, t, 21.42, { size: 130, rot: -6, bg: WS, color: '#BA0C2F' }); emo(ctx, '💥', 540, 680, 200, pop(t - 22.39)); chip(ctx, 'AFTER WORLD WAR ONE', 540, 850, pop(t - 22.39), { size: 40 });
    ['gbr', 'fra2', 'usa', 'ita', 'jpn'].forEach((iso, i) => rectFlag(ctx, iso, 180 + i * 180, 1080, 130, pop(t - 23.38 - i * 0.08))); chip(ctx, 'THE BIG POWERS', 540, 1200, pop(t - 23.58), { size: 36 }); return; }
  eiffel(ctx, 880, 820, 1.0, pop(t - 24.56)); chip(ctx, 'PARIS', 880, 870, pop(t - 24.56), { size: 32 }); scrollDoc(ctx, 360, 520, 1.3, pop(t - 24.15), 'THE DEAL', { rot: -4 });
  if (t > 25.2) { person(ctx, 'no', 540, 1330, 280, { k: pop(t - 25.33), sq: 0.015 * Math.sin(t * 5) }); chip(ctx, 'NORWAY GETS THE ISLANDS', 540, 960, pop(t - 25.68) * popOut(27.8 - t), { size: 34 }); }
  stamp(ctx, 'ON ONE CONDITION', 540, 230, t, 26.73, { size: 78, rot: -5, bg: WS });
  if (t > 27.8) { SIGN.slice(0, 12).forEach((iso, i) => rectFlag(ctx, iso, 150 + (i % 6) * 156, 340 + Math.floor(i / 6) * 110 + 30, 120, pop(t - 27.87 - i * 0.04))); dim(ctx, 0); chip(ctx, 'EVERY COUNTRY THAT SIGNS…', 540, 960, pop(t - 28.52) * popOut(29.15 - t), { size: 34 }); }
  if (t > 29.1) { chip(ctx, 'SAME RIGHTS', 540, 960, pop(t - 29.2), { size: 40, stroke: C.yellow }); [['🐟', 29.86, 'FISH', 230], ['🎯', 30.29, 'HUNT', 540], ['⛏️', 30.75, 'MINE', 850]].forEach(([e, t0, lab, x]) => { emo(ctx, e, x, 680, 110, pop(t - t0)); chip(ctx, lab, x, 790, pop(t - t0 - 0.05), { size: 30 }); }); }
}
function s5(ctx, t) {   // 32.51–38.64 40+ signers; Russia's coal town with Lenin
  if (t < 34.4) { darkBg(ctx); odometer(ctx, t, 32.9, 0.8, 0, 40, (v, u) => (u < 1 ? Math.round(v) : '40+') + ' COUNTRIES', 540, 300, 96); SIGN.forEach((iso, i) => rectFlag(ctx, iso, 170 + (i % 5) * 185, 560 + Math.floor(i / 5) * 140, 130, pop(t - 33.0 - i * 0.04), Math.sin(i * 7) * 0.06)); stamp(ctx, 'SIGNED ✍️', 540, 1250, t, 33.8, { size: 80, rot: -5, bg: WS, color: '#1E9E57' }); return; }
  townRU(ctx, t); poleFlag(ctx, 'rus', 430, 1100, 1.4, pop(t - 34.51), t); chip(ctx, 'BARENTSBURG', 540, 300, pop(t - 36.21), { size: 52, stroke: C.yellow }); chip(ctx, "RUSSIA'S COAL TOWN", 540, 380, pop(t - 35.28), { size: 34, bg: '#0039A6', stroke: '#FFF' });
  person(ctx, 'ru_miner', 820, 1360, 300, { k: pop(t - 34.51), flip: true, sq: 0.015 * Math.sin(t * 5) });
  if (t > 37.2) { lenin(ctx, 600, 1100, pop(t - 37.37)); chip(ctx, 'LENIN 🗿', 600, 700, pop(t - 37.89), { size: 34 }); }
}
function s6(ctx, t) {   // 38.64–41.8 2016: North Korea signs too
  darkBg(ctx, '#3A0A12', '#7A1F1F'); stamp(ctx, '2016', 540, 300, t, 38.92, { size: 130, rot: -6, bg: WS, color: '#024FA2' });
  rectFlag(ctx, 'prk', 540, 620, 300, pop(t - 40.0), -0.05); person(ctx, 'prk', 540, 1340, 340, { k: pop(t - 40.0), sq: 0.015 * Math.sin(t * 5) });
  if (t > 40.6) { scrollDoc(ctx, 830, 900, 0.7, pop(t - 40.7), 'SIGNED', { rot: 8 }); emo(ctx, '😮', 230, 880, 110, pop(t - 41.07)); }
}
function s7(ctx, t) {   // 41.8–end Norway owns them, everyone uses them
  polarMap(ctx, SV, { hl: { svalbard: 1 } }); rectFlag(ctx, 'nor', 540, 760, 130, pop(t - 42.28));
  chip(ctx, 'NORWAY OWNS THEM', 540, 300, pop(t - 42.73), { size: 46, bg: '#BA0C2F', stroke: '#FFF' });
  if (t > 43.5) { chip(ctx, 'EVERYONE GETS TO USE THEM', 540, 380, pop(t - 43.63), { size: 36, stroke: C.yellow }); [['ru_miner', 200], ['prk', 880]].forEach(([n, x], i) => person(ctx, n, x, 1330, 240, { k: pop(t - 43.7 - i * 0.1), flip: i === 1, sq: 0.015 * Math.sin(t * 5 + i) })); SIGN.slice(0, 8).forEach((iso, i) => { const a = i / 8 * Math.PI * 2; rectFlag(ctx, iso, 540 + Math.cos(a) * 330, 780 + Math.sin(a) * 240, 80, pop(t - 43.9 - i * 0.05)); }); }
}
const END = 45.5, QT = 43.6;
const CUTS = [3.31, 9.97, 14.67, 21.2, 24.0, 32.51, 34.4, 38.64, 41.8];
function scene(ctx, t) {
  if (t < 3.31) s1(ctx, t); else if (t < 9.97) s2(ctx, t); else if (t < 14.67) s3(ctx, t); else if (t < 32.51) s4(ctx, t); else if (t < 38.64) s5(ctx, t); else if (t < 41.8) s6(ctx, t); else s7(ctx, t);
  for (const tc of CUTS) { const d = t - tc; if (d > -0.12 && d < 0.12) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(d) / 0.12; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  flash(ctx, clamp((t - 7.83) / 0.3)); flash(ctx, clamp((t - 13.63) / 0.3)); flash(ctx, clamp((t - 40.0) / 0.3));
  if (t > END) { const kc = clamp((t - END) / 0.3); dim(ctx, 0.85 * kc); title(ctx, 'WHO OWNS SVALBARD?', 450, pop(t - END - 0.05), 96);
    if (window.TIKTOK) { const kc2 = pop(t - END - 0.2); chip(ctx, 'EVERY BORDER HAS A STORY', W / 2, 1180, kc2, { size: 44 }); styledText(ctx, 'SEARCH: ATLASLY', W / 2, 1290, 64, { k: kc2 * (1 + 0.04 * Math.sin(t * 8)), fill: C.yellow, stroke: C.goldDark, rot: -2 }); }
    else { chip(ctx, 'SUBSCRIBE · EVERY BORDER HAS A STORY', W / 2, 1120, pop(t - END - 0.25), { size: 34 }); [['no', 220], ['ru_miner', 540], ['prk', 860]].forEach(([n, x], i) => person(ctx, n, x, 1420, 220, { k: pop(t - END - 0.2 - i * 0.08), flip: i === 2 })); } }
}
const QUESTION = 'WOULD YOU MOVE\nTO SVALBARD? 👇';
const CAPTIONS = [
  [0.0, 0.9, 'When a country'], [0.9, 1.55, 'owns an island'], [1.55, 2.45, 'it makes the rules'], [2.45, 3.2, 'Simple.'],
  [3.37, 4.25, 'Except…'], [4.25, 4.85, 'on one group of islands'], [4.85, 6.1, 'way up in the Arctic'], [6.1, 7.25, 'owned by Norway'], [7.25, 8.3, 'even NORTH KOREA'], [8.3, 9.85, 'has the right to dig for coal'],
  [10.03, 11.05, "It's not a lease"], [11.05, 12.8, "Norway didn't lose a war"], [12.8, 13.55, 'The islands are called'], [13.55, 14.55, 'Svalbard'],
  [14.73, 15.7, 'A hundred years ago'], [15.7, 17.4, 'Svalbard belonged to nobody'], [17.4, 18.85, 'Whalers, hunters and miners'], [18.85, 19.85, 'from all over the world'], [19.85, 21.15, 'just showed up'],
  [21.18, 22.1, 'So in 1920'], [22.1, 23.25, 'after World War One'], [23.25, 24.4, 'the big powers made a deal'], [24.4, 25.25, 'in Paris'], [25.25, 26.5, 'Norway gets the islands'], [26.5, 27.8, 'on ONE condition'],
  [27.8, 28.85, 'Every country that signs'], [28.85, 29.75, 'gets the same right'], [29.75, 31.2, 'to fish, hunt and mine there'], [31.2, 32.4, 'as Norwegians do'],
  [32.57, 33.65, 'More than 40 countries'], [33.65, 34.45, 'have signed'], [34.45, 35.95, 'Russia still runs a coal town'], [35.95, 36.9, 'called Barentsburg'], [36.9, 38.5, 'with its own statue of Lenin'],
  [38.7, 39.9, 'And in 2016'], [39.9, 41.6, 'North Korea signed too'],
  [41.86, 43.5, 'So Norway owns the islands'],
];
const CAP_Y = 1520;
function drawText(ctx, t) { for (const [t0, t1, s] of CAPTIONS) { const k = t0 === 0 ? (t < t1 ? 1 : 0) * popOut(t1 - t, 0.18) : win(t, t0, t1, .22, .16); if (k > 0) { setFont(ctx, CAPTION.font || 'Montserrat', CAPTION.size); const w = Math.min(980, ctx.measureText(s).width) + 50; ctx.save(); ctx.globalAlpha = 0.5 * clamp(k); ctx.fillStyle = '#05080A'; ctx.beginPath(); ctx.roundRect(W / 2 - w / 2, CAP_Y - CAPTION.size * 0.8, w, CAPTION.size * 1.6, 18); ctx.fill(); ctx.restore(); styledText(ctx, s, W / 2, CAP_Y, CAPTION.size, { k, shadow: CAPTION.shadow, maxW: 960 }); } } }
function vignette(ctx) { const g = ctx.createRadialGradient(W / 2, H * .45, H * .35, W / 2, H * .5, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.42)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function renderAt(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  scene(ctx, t); vignette(ctx); if (t < QT) drawText(ctx, t);
  if (t > QT) { const y = t < END ? 1520 : lerp(1520, 820, easeIO((t - END) / 0.45)); styledText(ctx, QUESTION, W / 2, y, 72, { k: pop(t - QT), fill: C.yellow, stroke: C.goldDark, rot: -2, maxW: 1000 }); }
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
