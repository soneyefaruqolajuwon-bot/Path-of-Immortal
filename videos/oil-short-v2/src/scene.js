
// ================================================================== oil-curse kit
const ISO_FLAG = {
  sgp: (g, x, y, w, h) => { g.fillStyle = '#EF3340'; g.fillRect(x, y, w, h / 2); g.fillStyle = '#FFF'; g.fillRect(x, y + h / 2, w, h / 2); const cx = x + w * 0.3, cy = y + h * 0.25, r = h * 0.17; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); g.fillStyle = '#EF3340'; g.beginPath(); g.arc(cx + r * 0.35, cy, r * 0.85, 0, 7); g.fill(); },
  mys: (g, x, y, w, h) => { for (let i = 0; i < 14; i++) { g.fillStyle = i % 2 ? '#FFF' : '#CC0001'; g.fillRect(x, y + i * h / 14, w, h / 14 + 0.5); } g.fillStyle = '#010066'; g.fillRect(x, y, w * 0.5, h * 0.57); g.fillStyle = '#FFCC00'; g.beginPath(); g.arc(x + w * 0.17, y + h * 0.28, h * 0.22, 0, 7); g.fill(); g.fillStyle = '#010066'; g.beginPath(); g.arc(x + w * 0.21, y + h * 0.28, h * 0.18, 0, 7); g.fill(); g.fillStyle = '#FFCC00'; starPath(g, x + w * 0.36, y + h * 0.28, h * 0.14); g.fill(); },
  ven: (g, x, y, w, h) => { ['#FFCC00', '#00247D', '#CF142B'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x, y + i * h / 3, w, h / 3 + 0.5); }); },
  usa: (g, x, y, w, h) => { for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? '#FFFFFF' : '#B22234'; g.fillRect(x, y + i * h / 13, w, h / 13 + 0.5); } g.fillStyle = '#3C3B6E'; g.fillRect(x, y, w * 0.42, h * 7 / 13); },
  bwa: (g, x, y, w, h) => { g.fillStyle = '#75AADB'; g.fillRect(x, y, w, h); g.fillStyle = '#FFF'; g.fillRect(x, y + h * 0.375, w, h * 0.25); g.fillStyle = '#000'; g.fillRect(x, y + h * 0.42, w, h * 0.16); },
  nor: (g, x, y, w, h) => { g.fillStyle = '#BA0C2F'; g.fillRect(x, y, w, h); g.fillStyle = '#FFF'; g.fillRect(x + w * 0.29, y, w * 0.18, h); g.fillRect(x, y + h * 0.39, w, h * 0.22); g.fillStyle = '#00205B'; g.fillRect(x + w * 0.33, y, w * 0.1, h); g.fillRect(x, y + h * 0.44, w, h * 0.12); },
  eu: (g, x, y, w, h) => { g.fillStyle = '#003399'; g.fillRect(x, y, w, h); g.fillStyle = '#FFCC00'; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; starPath(g, x + w / 2 + Math.cos(a) * h * 0.33, y + h / 2 + Math.sin(a) * h * 0.33, h * 0.06); g.fill(); } },
};
function starPath(g, x, y, r) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r; g.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)); } g.closePath(); }
function flagPin(ctx, iso, x, y, r, k) {
  if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.arc(4, 6, r + 6, 0, 7); ctx.fill();
  ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(0, 0, r + 6, 0, 7); ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.clip(); ISO_FLAG[iso](ctx, -r * 1.5, -r, r * 3, r * 2); ctx.restore();
  ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
function emo(ctx, e, x, y, s, k = 1) { if (k <= 0.001) return; styledText(ctx, e, x, y, s, { k, shadow: 0 }); }
const WPC = {};
function wpath(key) { if (WPC[key]) return WPC[key]; const p = new Path2D(); for (const r of GEO[key]) { for (let i = 0; i < r.length; i += 2) { const x = r[i], y = -mercY(r[i + 1]); i ? p.lineTo(x, y) : p.moveTo(x, y); } p.closePath(); } return (WPC[key] = p); }
function cam(cx, lat, z, sy = 900) { return { cx, cy: -mercY(lat), z, sx: W / 2, sy }; }
function camMix(a, b, u) { const e = easeIO(u); return { cx: lerp(a.cx, b.cx, e), cy: lerp(a.cy, b.cy, e), z: Math.exp(lerp(Math.log(a.z), Math.log(b.z), e)), sx: W / 2, sy: lerp(a.sy, b.sy, e) }; }
function pth(c, key, off) { let M = camMatrix(c); if (off) M = new DOMMatrix().translate(off[0], off[1]).multiply(M); const p = new Path2D(); p.addPath(wpath(key), M); return p; }
function baseMap(ctx, c, key) {
  ctx.fillStyle = C.ocean; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = 0.7; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  const land = pth(c, key); ctx.save(); ctx.translate(7, 10); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fill(land, 'evenodd'); ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(44,106,120,0.6)'; ctx.lineWidth = 12; ctx.stroke(land); ctx.restore();
  ctx.fillStyle = C.land; ctx.fill(land, 'evenodd'); ctx.save(); ctx.clip(land, 'evenodd'); ctx.globalAlpha = 0.85; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.strokeStyle = C.coast; ctx.lineWidth = 2.2; ctx.stroke(land); }
function fillC(ctx, c, key, col, a = 1, glow, off) { if (a <= 0) return; const p = pth(c, key, off); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fill(p, 'evenodd'); if (glow) { ctx.strokeStyle = glow; ctx.lineWidth = 4; ctx.shadowColor = glow; ctx.shadowBlur = 16; ctx.stroke(p); } ctx.restore(); }
function iconChip(ctx, e, label, x, y, k, xk) { if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = 'rgba(8,20,28,0.9)'; ctx.strokeStyle = C.gold; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(-140, -110, 280, 220, 26); ctx.fill(); ctx.stroke(); ctx.restore();
  emo(ctx, e, x, y - 25, 96, k); styledText(ctx, label, x, y + 70, 34, { k, shadow: 2, maxW: 250 }); redX(ctx, x, y - 20, 170 * k, xk); }
function derrick(ctx, x, y, s, k, t) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.lineJoin = 'round';
  ctx.fillStyle = '#2B2F33'; ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(0, -90); ctx.lineTo(26, 0); ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-17, -30); ctx.lineTo(17, -30); ctx.moveTo(-9, -60); ctx.lineTo(9, -60); ctx.stroke();
  const a = Math.sin(t * 3) * 0.25; ctx.save(); ctx.translate(0, -88); ctx.rotate(a); ctx.fillStyle = '#C9A227'; ctx.fillRect(-46, -8, 92, 16); ctx.strokeRect(-46, -8, 92, 16); ctx.restore(); ctx.fillStyle = '#141416'; ctx.beginPath(); ctx.ellipse(0, 4, 34, 8, 0, 0, 7); ctx.fill(); ctx.restore(); }
function plane(ctx, x, y, s, ang) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.fillStyle = '#F4F1EA'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(0, 0, 60, 12, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-6, -4); ctx.lineTo(-24, -48); ctx.lineTo(-10, -48); ctx.lineTo(18, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-6, 4); ctx.lineTo(-24, 48); ctx.lineTo(-10, 48); ctx.lineTo(18, 4); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-50, -4); ctx.lineTo(-62, -22); ctx.lineTo(-54, -22); ctx.lineTo(-40, -4); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
function scoreBar(ctx, x, top, bot, w, score, k, col, iso, label) {   // a 0–100 index bar filling up to the score
  ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x - w / 2, top, w, bot - top, 18); ctx.fill(); ctx.stroke();
  const hgt = (bot - top) * score / 100 * easeOut(k); if (hgt > 0) { ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 20; ctx.beginPath(); ctx.roundRect(x - w / 2, bot - hgt, w, hgt, 18); ctx.fill(); } ctx.restore();
  if (k > 0) styledText(ctx, `${Math.round(score * easeOut(k))}`, x, bot - hgt - 60, 96, { fill: col, stroke: C.ink, rot: -2 });
  flagPin(ctx, iso, x, bot + 70, 42, 1); styledText(ctx, label, x, bot + 160, 46, { fill: '#FFF', shadow: 4 }); }
function coinRain(ctx, t, t0, k, n = 26, y0 = 300, y1 = 1300) { if (k <= 0) return; const r = rnd(4); for (let i = 0; i < n; i++) { const x = 120 + r() * 840, sp = 500 + r() * 400, ph = r(); const y = y0 + ((t - t0) * sp + ph * (y1 - y0)) % (y1 - y0); emo(ctx, '🪙', x, y, 44, k); } }

function govBuilding(ctx, x, y, s, k, label = 'GOVERNMENT') { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#EDE6D6'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-180, -110); ctx.lineTo(0, -200); ctx.lineTo(180, -110); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillRect(-170, -110, 340, 22); ctx.strokeRect(-170, -110, 340, 22);
  for (let i = 0; i < 5; i++) { ctx.fillRect(-150 + i * 70, -88, 26, 160); ctx.strokeRect(-150 + i * 70, -88, 26, 160); } ctx.fillRect(-180, 72, 360, 24); ctx.strokeRect(-180, 72, 360, 24);
  setFont(ctx, 'Montserrat', 26); ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, 0, -136); ctx.restore(); }
function rig(ctx, x, y, s, k, t) {   // offshore oil platform
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.lineJoin = 'round';
  ctx.strokeStyle = '#2B2F33'; ctx.lineWidth = 6; for (const lx of [-30, 30]) { ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx * 0.8, 40); ctx.stroke(); }
  ctx.fillStyle = '#7E868E'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillRect(-46, -14, 92, 16); ctx.strokeRect(-46, -14, 92, 16);
  ctx.beginPath(); ctx.moveTo(-14, -14); ctx.lineTo(0, -70); ctx.lineTo(14, -14); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-9, -32); ctx.lineTo(9, -32); ctx.moveTo(-5, -50); ctx.lineTo(5, -50); ctx.stroke();
  ctx.fillStyle = '#E63946'; ctx.fillRect(18, -36, 24, 22); ctx.strokeRect(18, -36, 24, 22);
  const f = 0.8 + 0.2 * Math.sin(t * 14); ctx.fillStyle = '#FFB13B'; ctx.beginPath(); ctx.moveTo(40, -36); ctx.quadraticCurveTo(52, -60 * f, 46, -76 * f); ctx.quadraticCurveTo(58, -56, 50, -36); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-60, 40); for (let i = 0; i <= 12; i++) ctx.lineTo(-60 + i * 10, 40 + Math.sin(i + t * 3) * 3); ctx.stroke(); ctx.restore(); }
function barrel(ctx, x, y, s, k) { if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#1E1E22'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(-30, -40, 60, 80, 12); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#C9A227'; ctx.fillRect(-30, -22, 60, 8); ctx.fillRect(-30, 14, 60, 8); ctx.fillStyle = '#3A3A40'; ctx.beginPath(); ctx.ellipse(0, -40, 30, 8, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#F4D03F'; setFont(ctx, 'Montserrat', 22); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('OIL', 0, 0); ctx.restore(); }
function coinPath(ctx, t, A, B, k, n = 5, lift = 80, sz = 40) { if (k <= 0) return; for (let i = 0; i < n; i++) { const u = ((t * 0.8 + i / n) % 1); emo(ctx, '🪙', lerp(A[0], B[0], u), lerp(A[1], B[1], u) - Math.sin(Math.PI * u) * lift, sz, k); } }
function darkBg(ctx, a = '#0B1A24', b = '#16303B') { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function paperBg(ctx) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#F3E6C8'); g.addColorStop(1, '#D8C29A'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore(); }
function scoreChip(ctx, x, y, score, k, col) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = 'rgba(8,20,28,0.92)'; ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-130, -64, 260, 128, 24); ctx.fill(); ctx.stroke(); ctx.restore();
  styledText(ctx, `${score}/100`, x, y - 8, 62, { k, fill: col, stroke: C.ink }); styledText(ctx, 'CLEAN-GOVERNMENT SCORE', x, y + 40, 18, { k, fill: '#C8D2D6', shadow: 0 }); }
function eatery(ctx, x, y, s, k, sign, awning, iso) {   // a little restaurant front
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#E9D9B4'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.fillRect(-330, -300, 660, 560); ctx.strokeRect(-330, -300, 660, 560);
  for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? '#FFF' : awning; ctx.beginPath(); ctx.moveTo(-360 + i * 90, -300); ctx.lineTo(-270 + i * 90, -300); ctx.lineTo(-270 + i * 90, -220); ctx.quadraticCurveTo(-315 + i * 90, -190, -360 + i * 90, -220); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = '#7A1F1F'; ctx.fillRect(-280, -390, 560, 90); ctx.strokeRect(-280, -390, 560, 90); setFont(ctx, 'Montserrat', 52); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(sign, 0, -344);
  ctx.fillStyle = '#9FD3E6'; ctx.fillRect(-280, -160, 240, 200); ctx.strokeRect(-280, -160, 240, 200); ctx.fillStyle = '#6B3A1A'; ctx.fillRect(60, -140, 180, 400); ctx.strokeRect(60, -140, 180, 400); ctx.restore();
  if (iso) flagPin(ctx, iso, x - 300 * s * k, y - 345 * s * k, 40 * s, k); }
function vault(ctx, x, y, s, k, t) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#5F6B73'; ctx.strokeStyle = C.ink; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(-150, -150, 300, 300, 26); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#7E8A92'; ctx.beginPath(); ctx.roundRect(-120, -120, 240, 240, 18); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#C9A227'; ctx.beginPath(); ctx.arc(0, 0, 62, 0, 7); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.rotate(t * 0.8); ctx.lineWidth = 9; for (let i = 0; i < 3; i++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(-80, 0); ctx.lineTo(80, 0); ctx.stroke(); } ctx.restore();
  ctx.fillStyle = '#2B2F33'; ctx.beginPath(); ctx.arc(0, 0, 18, 0, 7); ctx.fill(); ctx.fillStyle = '#1E1E22'; ctx.fillRect(-120, 150, 40, 22); ctx.fillRect(80, 150, 40, 22); ctx.restore(); }

// ------------------------------------------------------------------ scenes (all times are on the voiceover clock)
const CAM = { am: cam(-84, 22, 12.5, 820), sea: cam(103.6, 1.9, 150, 760), car: cam(-74, 15.5, 40, 900), ven: cam(-66.3, 7.0, 95, 800), eu: cam(9, 62, 30, 800) };
const CCS = [-66.9, 10.5], MIA = [-80.19, 25.76], EKO = [3.2, 56.5];
function sStrike(ctx, t) {   // 0–3.11: strike oil and you're set for life
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#F6B65A'); g.addColorStop(0.55, '#F7D9A0'); g.addColorStop(0.56, '#C9A46A'); g.addColorStop(1, '#9C7A48'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalAlpha = 0.4; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 1056, W, H - 1056); ctx.restore();
  ctx.fillStyle = '#FFF2C8'; ctx.beginPath(); ctx.arc(820, 520, 110, 0, 7); ctx.fill();
  const z = 1 + 0.05 * clamp(t / 3); ctx.save(); ctx.translate(540, 1150); ctx.scale(z, z); ctx.translate(-540, -1150);
  ctx.fillStyle = '#141416'; ctx.beginPath(); ctx.ellipse(540, 1170, 220 + 40 * clamp(t / 3), 34, 0, 0, 7); ctx.fill();
  derrick(ctx, 540, 1160, 4.2, 1, t);
  const r = rnd(3); for (let i = 0; i < 70; i++) { const ph = r(), sp = 0.9 + r() * 0.5, dx = (r() - 0.5) * 2; const u = (t * sp + ph) % 1; const x = 540 + dx * 380 * u, y = 760 - 900 * u + 1000 * u * u; ctx.fillStyle = '#141416'; ctx.beginPath(); ctx.arc(x, y, 9 + 14 * (1 - u), 0, 7); ctx.fill(); }
  ctx.restore();
  const cr = rnd(5); for (let i = 0; i < 12; i++) { const x = 140 + cr() * 800, u = clamp((t - 1.6 - cr() * 0.6) / 1.2); if (u > 0) emo(ctx, '🪙', x, 300 + u * 900, 56, 1); }
  kinetic(ctx, 'STRIKE OIL…', 330, t < 2.9 ? 1 : popOut(3.1 - t), 120);
  stamp(ctx, 'SET FOR LIFE ✓', 540, 520, t, 1.79, { size: 84, color: '#1E9E57', rot: -6, bg: 'rgba(255,255,255,0.92)' });
}
function sReserve(ctx, t) {   // 3.11–10.70: 6x the oil of the US … yet the most corrupt in the Americas
  const c0 = camMix(CAM.am, cam(-72, 14, 22, 820), (t - 7.6) / 1.6); const c = { ...c0, z: c0.z * (1 + 0.015 * Math.sin(t * 0.7)) }; baseMap(ctx, c, 'am');
  fillC(ctx, c, 'usal', '#6E8FB8', 0.7 * clamp((t - 5.2) / 0.4), '#CFE3FF');
  const bad = clamp((t - 8.6) / 0.5); fillC(ctx, c, 'ven', bad > 0 ? '#C0392B' : '#E0B43A', 0.85 * clamp((t - 3.22) / 0.4), bad > 0 ? '#FF8A8A' : '#FFF2B0');
  const [ux, uy] = P(c, -99, 39), [vx, vy] = P(c, -66, 7.5);
  flagPin(ctx, 'usa', ux, uy - 150, 38, pop(t - 5.34)); barrel(ctx, ux, uy, 1.6, pop(t - 5.64));
  flagPin(ctx, 'ven', vx - 170, vy - 40, 40, pop(t - 3.3));
  [[0, 0], [100, 0], [200, 0], [50, -120], [150, -120], [100, -240]].forEach(([dx, dy], i) => barrel(ctx, vx - 100 + dx, vy + 30 + dy, 1.6, pop(t - 3.90 - i * 0.16)));
  goldLabel(ctx, 'VENEZUELA', vx, vy + 120, 52, pop(t - 3.4)); goldLabel(ctx, 'UNITED STATES', ux, uy + 110, 44, pop(t - 5.34) * popOut(7.8 - t));
  kinetic(ctx, '6× MORE OIL', 300, win(t, 4.31, 7.75), 104);
  chip(ctx, '#1 OIL RESERVES ON EARTH 🌍', 540, 430, win(t, 6.60, 7.75), { size: 40 });
  if (t > 7.75) { stamp(ctx, 'MOST CORRUPT', 540, 300, t, 8.60, { size: 92, rot: -5, bg: 'rgba(255,255,255,0.94)' }); chip(ctx, 'IN THE AMERICAS', 540, 420, pop(t - 9.6), { size: 44, bg: '#B3121B', stroke: '#FFF' });
    scoreChip(ctx, vx, vy - 260, 10, pop(t - 8.77), '#FF5A5F'); }
}
function sSing(ctx, t) {   // 10.70–18.67: Singapore — smaller than NYC, nothing at all, now richer per person than America
  const c = { ...CAM.sea, z: CAM.sea.z * (1 + 0.03 * clamp((t - 10.7) / 8)) }; baseMap(ctx, c, 'sea'); fillC(ctx, c, 'mys', '#A39C6E', 0.4);
  fillC(ctx, c, 'sgp', '#F4D03F', clamp((t - 11.15) / 0.3), '#FFF2B0');
  const [sx, sy] = P(c, 103.82, 1.35); if (t < 11.3) { styledText(ctx, '?', sx, sy - 10, 120, { k: pop(t - 10.75) * popOut(11.3 - t), fill: C.yellow, stroke: C.goldDark }); }
  if (t < 16.4) { ring(ctx, sx, sy, 60, t, C.gold); flagPin(ctx, 'sgp', sx - 150, sy - 120, 44, pop(t - 11.2)); goldLabel(ctx, 'SINGAPORE', sx, sy + 120, 62, pop(t - 11.15)); }
  if (t > 12.3) { const k = pop(t - 12.35); emo(ctx, '🗽', sx + 250, sy - 170, 150, k * popOut(16.3 - t)); chip(ctx, 'SMALLER THAN NEW YORK CITY', 540, 330, win(t, 12.35, 16.25), { size: 44, stroke: C.yellow }); }
  if (t < 16.4) { iconChip(ctx, '🛢️', 'NO OIL', 220, 1150, win(t, 13.75, 16.3), clamp((t - 14.06) / 0.3)); iconChip(ctx, '🪙', 'NO GOLD', 540, 1150, win(t, 14.36, 16.3), clamp((t - 14.64) / 0.3));
    iconChip(ctx, '💧', 'NOT EVEN WATER', 860, 1150, win(t, 15.10, 16.3), clamp((t - 15.75) / 0.3)); }
  if (t > 16.3) { dim(ctx, 0.55 * clamp((t - 16.3) / 0.3)); kinetic(ctx, 'RICHER THAN AMERICA', 300, pop(t - 16.66), 92);
    person(ctx, 'sg_proud', 540, 1290, 380, { k: pop(t - 16.4), sq: 0.02 * Math.sin(t * 6) });
    [['sgp', '$91K', 300, 17.06], ['usa', '$86K', 780, 17.29]].forEach(([iso, v, x, t0]) => { flagPin(ctx, iso, x, 520, 50, pop(t - t0)); styledText(ctx, v, x, 640, 72, { k: pop(t - t0), fill: iso === 'sgp' ? C.yellow : '#FFF', stroke: C.ink }); });
    styledText(ctx, '>', 540, 580, 110, { k: pop(t - 17.5), fill: C.yellow, stroke: C.goldDark }); chip(ctx, 'GDP PER PERSON · IMF 2024', 540, 740, pop(t - 17.3), { size: 28 }); }
}
function sNotOut(ctx, t) {   // 18.67–22.66: the oil never ran out
  const c = { ...CAM.ven, z: CAM.ven.z * (1 + 0.02 * Math.sin(t * 0.6)) }; baseMap(ctx, c, 'car'); fillC(ctx, c, 'ven', '#E0B43A', 0.6, '#FFF2B0');
  [[-71.5, 9.8], [-64.5, 8.8], [-68.5, 7.2], [-63, 10.2], [-67, 9.4], [-65.5, 6.0]].forEach((p, i) => derrick(ctx, ...P(c, ...p), 1.1, 1, t + i));
  chip(ctx, 'THE OIL RAN OUT?', 540, 330, win(t, 18.78, 21.0), { size: 56 }); redX(ctx, 540, 330, 150, clamp((t - 20.09) / 0.3) * win(t, 18.78, 21.0));
  odometer(ctx, t, 21.21, 0.9, 0, 300, v => `${Math.round(v)}+ BILLION`, 540, 330, 96, { k: popOut(22.6 - t) });
  chip(ctx, 'BARRELS STILL UNDERGROUND', 540, 450, win(t, 21.5, 22.6), { size: 40 });
}
function sDecree(ctx, t) {   // 22.66–30.15: 1974 — prices quadruple, the president rules by decree
  if (t < 26.6) { darkBg(ctx);
    stamp(ctx, '1974', 540, 220, t, 22.86, { size: 100, color: '#F4D03F', rot: -6, bg: 'rgba(20,20,22,0.85)' });
    const bars = [['1973', 3, 300, 23.0], ['1974', 12, 780, 24.53]]; const base = 1220, sc = 36;
    bars.forEach(([yr, v, x, t0]) => { const k = clamp((t - t0) / 0.7), h = v * sc * easeOut(k); ctx.save(); ctx.fillStyle = yr === '1974' ? '#F4D03F' : '#8A9AA0'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(x - 110, base - h, 220, h, 14); ctx.fill(); ctx.stroke(); ctx.restore();
      if (k > 0) { barrel(ctx, x, base - h - 70, 1.2, pop(t - t0)); styledText(ctx, `$${Math.round(v * easeOut(k))}`, x, base - h - 170, 72, { k: pop(t - t0), fill: '#FFF', stroke: C.ink }); }
      styledText(ctx, yr, x, base + 60, 48, { fill: '#C8D2D6', shadow: 2 }); });
    kinetic(ctx, 'PRICES ×4', 420, pop(t - 24.53), 100); chip(ctx, 'PER BARREL, IN A FEW MONTHS', 540, 505, pop(t - 25.4), { size: 34 });
    return; }
  paperBg(ctx);
  govBuilding(ctx, 270, 720, 1.05, pop(t - 28.39), 'CONGRESS');
  person(ctx, 've_pres', 680, 1280, 420, { k: pop(t - 26.7), sq: 0.02 * Math.sin(t * 5) });
  chip(ctx, "VENEZUELA'S PRESIDENT", 680, 1340, pop(t - 26.8), { size: 34 });
  if (t > 27.8) { const r = rnd(9); for (let i = 0; i < 18; i++) { const x = 80 + r() * 920, sp = 500 + r() * 300; const y = 200 + ((t - 27.85) * sp + r() * 900) % 900; emo(ctx, '🪙', x, y, 46, popOut(29.4 - t) * pop(t - 27.85)); } }
  if (t > 28.6) bubble(ctx, 270, 450, 'SURE, GO AHEAD! 👍', 34, [40, 60], pop(t - 28.77));
  stamp(ctx, 'RULE BY DECREE', 540, 260, t, 29.53, { size: 84, rot: -5, bg: 'rgba(255,255,255,0.94)' });
}
function sMiami(ctx, t) {   // 30.15–35.25: Venezuelans fly to Miami — "It's cheap, give me two"
  const c = { ...CAM.car, z: CAM.car.z * (1 + 0.015 * Math.sin(t * 0.6)) }; baseMap(ctx, c, 'car');
  fillC(ctx, c, 'ven', '#E0B43A', 0.75, '#FFF2B0'); flagPin(ctx, 'ven', ...P(c, -66, 6.5), 44, 1); flagPin(ctx, 'usa', ...P(c, -82, 29.5), 40, pop(t - 31.14));
  const A = P(c, ...CCS), B = P(c, ...MIA), u = easeIO((t - 30.5) / 1.2);
  if (t > 30.4) { ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 6; ctx.setLineDash([12, 12]); ctx.beginPath(); ctx.moveTo(...A); for (let i = 1; i <= 30 * clamp(u); i++) { const v = i / 30; ctx.lineTo(lerp(A[0], B[0], v) + Math.sin(Math.PI * v) * 120, lerp(A[1], B[1], v)); } ctx.stroke(); ctx.restore();
    const f = (t - 30.5) / 1.2 % 1, px = lerp(A[0], B[0], f) + Math.sin(Math.PI * f) * 120, py = lerp(A[1], B[1], f); plane(ctx, px, py, 1.0, Math.atan2(B[1] - A[1], B[0] - A[0]) + 0.3); }
  goldLabel(ctx, 'MIAMI', B[0] + 120, B[1] + 10, 56, pop(t - 31.14)); goldLabel(ctx, 'CARACAS', A[0] + 30, A[1] - 60, 46, pop(t - 30.4));
  person(ctx, 've_shopper', 290, 1290, 360, { k: pop(t - 31.6), sq: 0.03 * Math.sin(t * 6) });
  chip(ctx, 'STORES LEARNED THEIR CATCHPHRASE', 540, 230, win(t, 32.24, 33.6), { size: 30 });
  bubble(ctx, 420, 760, '¡TA’ BARATO, DAME DOS!', 42, [-60, 80], pop(t - 33.71));
  chip(ctx, '"IT’S CHEAP… GIVE ME TWO!"', 540, 230, pop(t - 34.2), { size: 44, stroke: C.yellow });
}
function sCatch(ctx, t) {   // 35.25–41.12: oil pays the bills — the government stops needing taxes, then its people
  paperBg(ctx); govBuilding(ctx, 400, 720, 1.4, pop(t - 35.4));
  const dk = pop(t - 36.53); derrick(ctx, 880, 820, 2.0, dk, t); coinPath(ctx, t, [860, 740], [520, 620], dk, 6, 120, 46);
  const tax = 1 - clamp((t - 38.68) / 0.5), gone = clamp((t - 40.32) / 0.6);
  ['cust0', 'cust1', 'cust2'].forEach((nm, i) => person(ctx, nm, 170 + i * 170 - gone * 70, 1290, 230, { k: pop(t - 35.6 - i * 0.1), alpha: 1 - 0.65 * gone }));
  if (tax > 0) coinPath(ctx, t, [340, 1000], [360, 800], tax, 3, 40, 40);
  kinetic(ctx, "HERE'S THE CATCH", 260, win(t, 35.36, 36.4), 92);
  chip(ctx, '🛢️ OIL PAYS THE BILLS', 540, 260, win(t, 36.44, 38.5), { size: 44 });
  chip(ctx, '🧾 TAXES? NOT NEEDED', 540, 260, win(t, 38.5, 40.2), { size: 44 }); redX(ctx, 360, 900, 110, clamp((t - 38.8) / 0.3) * win(t, 38.5, 41.1));
  chip(ctx, '👥 PEOPLE? NOT NEEDED', 540, 260, pop(t - 40.25), { size: 44, bg: '#B3121B', stroke: '#FFF' });
}
function sRest(ctx, t) {   // 41.12–49.06: the restaurant with a rich uncle paying every check
  paperBg(ctx); const sg = clamp((t - 45.3) / 0.45);
  if (sg < 1) { ctx.save(); ctx.globalAlpha = 1 - sg;
    eatery(ctx, 540, 820, 1.0, pop(t - 41.2, 0.4), 'RESTAURANT', '#D7263D');
    person(ctx, 'chef_lazy', 760, 1290, 300, { k: pop(t - 41.5) });
    person(ctx, 'uncle', 260, 1290, 320, { k: pop(t - 42.13) });
    if (t > 42.6) { const k = pop(t - 42.65); ctx.save(); ctx.translate(470, 980); ctx.rotate(-0.08); ctx.scale(k, k); ctx.fillStyle = '#FFF'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillRect(-70, -90, 140, 180); ctx.strokeRect(-70, -90, 140, 180); ctx.fillStyle = '#9AA'; for (let i = 0; i < 4; i++) ctx.fillRect(-50, -60 + i * 26, 100, 8); ctx.restore(); stamp(ctx, 'PAID', 470, 1010, t, 43.08, { size: 44, color: '#1E9E57', rot: -12 }); }
    chip(ctx, 'A RICH UNCLE PAYS EVERY CHECK 🎩', 540, 260, win(t, 42.3, 43.65), { size: 36 });
    if (t > 43.7) { const r = rnd(4); for (let i = 0; i < 4; i++) emo(ctx, '🪰', 700 + Math.sin(t * 5 + i * 2) * 60, 860 + Math.cos(t * 4 + i) * 40, 40, pop(t - 44.0 - i * 0.08)); kinetic(ctx, 'WHY GET BETTER?', 260, pop(t - 43.73), 96); }
    ctx.restore(); }
  if (sg > 0) { ctx.save(); ctx.globalAlpha = sg;
    eatery(ctx, 540, 820, 1.0, 1, 'SINGAPORE', '#EF3340', 'sgp');
    person(ctx, 'sg_chef', 760, 1290, 320, { sq: 0.02 * Math.sin(t * 6) });
    if (t > 45.8) { ctx.save(); ctx.globalAlpha = sg * 0.5; person(ctx, 'uncle', 260, 1290, 320); ctx.restore(); redX(ctx, 260, 1100, 220, clamp((t - 46.3) / 0.3)); }
    chip(ctx, 'NO RICH UNCLE', 540, 260, win(t, 46.1, 47.5), { size: 48, bg: '#B3121B', stroke: '#FFF' });
    if (t > 47.4) { ['cust0', 'cust2', 'cust1'].forEach((nm, i) => person(ctx, nm, 120 + i * 150, 1300, 190, { k: pop(t - 47.5 - i * 0.1) }));
      for (let i = 0; i < 3; i++) emo(ctx, '❤️', 120 + i * 150, 960 - Math.max(0, t - 48.31) * 100, 60, pop(t - 48.31 - i * 0.06)); kinetic(ctx, 'KEEP CUSTOMERS HAPPY', 260, pop(t - 47.62), 84); }
    ctx.restore(); }
}
function sCrash(ctx, t) {   // 49.06–56.06: the 2014 crash; nearly 8 million left
  if (t < 52.3) { darkBg(ctx, '#0B1A24', '#1A1014');
    const X0 = 130, X1 = 950, Y0 = 1150, Y1 = 520, pts = [[2012, 112], [2013, 109], [2014, 108], [2014.5, 112], [2014.9, 62], [2015.3, 58], [2015.7, 48], [2016.05, 30]];
    const px = yr => lerp(X0, X1, (yr - 2012) / 4.1), py = v => lerp(Y0, Y1, v / 130);
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X0, Y1 - 40); ctx.lineTo(X0, Y0); ctx.lineTo(X1 + 30, Y0); ctx.stroke(); ctx.restore();
    [2012, 2013, 2014, 2015, 2016].forEach(yr => styledText(ctx, String(yr), px(yr), Y0 + 50, 34, { fill: '#C8D2D6', shadow: 2 }));
    const k = clamp((t - 49.2) / 1.4), n = 1 + (pts.length - 1) * k; ctx.save(); ctx.strokeStyle = '#F4D03F'; ctx.lineWidth = 12; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.shadowColor = '#F4D03F'; ctx.shadowBlur = 14; ctx.beginPath();
    for (let i = 0; i < Math.ceil(n); i++) { const f = Math.min(1, n - i); const a = pts[i], b = pts[Math.min(i + 1, pts.length - 1)]; if (i === 0) ctx.moveTo(px(a[0]), py(a[1])); if (i < pts.length - 1) ctx.lineTo(lerp(px(a[0]), px(b[0]), f), lerp(py(a[1]), py(b[1]), f)); }
    ctx.stroke(); ctx.restore();
    styledText(ctx, 'OIL PRICE ($ / BARREL)', 540, 380, 50, { fill: '#FFF', stroke: C.ink, k: pop(t - 49.1) });
    stamp(ctx, 'CRASH', px(2015), py(80) - 40, t, 49.66, { size: 84, rot: -8, bg: 'rgba(255,255,255,0.92)' });
    chip(ctx, 'NOTHING UNDERNEATH', 540, 260, pop(t - 51.34), { size: 48, bg: '#B3121B', stroke: '#FFF' });
    return; }
  const c = { ...CAM.car, z: CAM.car.z * 1.25 * (1 + 0.02 * clamp((t - 52.3) / 4)), cx: -70, cy: -mercY(10) }; baseMap(ctx, c, 'car'); fillC(ctx, c, 'ven', '#B04A3A', 0.8, '#FF8A8A');
  const O = P(c, -66, 7.5); [[-74, 4.6], [-77, -1], [-60, 2], [-80, 25.5], [-70, 18.5], [-61, 14]].forEach(([lo, la], i) => { const D = P(c, lo, la); sarrow(ctx, O[0], O[1], D[0], D[1], clamp((t - 52.5 - i * 0.12) / 0.6), '#FFFFFF', 9); });
  flagPin(ctx, 'ven', O[0], O[1], 44, 1);
  odometer(ctx, t, 52.42, 1.4, 0, 7900000, v => fmt(Math.round(v / 1000) * 1000), 540, 300, 104, { fill: '#FF5A5F', stroke: '#2A0A0C' });
  chip(ctx, 'VENEZUELANS HAVE LEFT (UN)', 540, 420, pop(t - 53.4), { size: 36 });
  if (t > 54.4) { const ok = pop(t - 54.61); ctx.save(); ctx.fillStyle = 'rgba(8,20,28,0.88)'; ctx.translate(540, 1080); ctx.scale(ok, ok); ctx.beginPath(); ctx.roundRect(-470, -190, 940, 330, 30); ctx.fill(); ctx.restore();
    ['cust0', 'cust1', 'cust2', 'cust0'].forEach((nm, i) => person(ctx, nm, 150 + i * 150, 1190, 150, { k: ok }));
    person(ctx, 've_leave', 800 + Math.max(0, t - 55.19) * 120, 1190, 160, { k: pop(t - 55.19) }); styledText(ctx, '1 IN 5', 800, 910, 64, { k: pop(t - 55.19), fill: '#FF5A5F', stroke: C.ink }); }
}
function sNorway(ctx, t) {   // 56.06–67.66: the twist — Norway struck the same oil
  if (t < 63.25) {
    const c = { ...CAM.eu, z: CAM.eu.z * (1 + 0.03 * clamp((t - 56) / 7)) }; baseMap(ctx, c, 'eu');
    const rv = clamp((t - 56.39) / 0.3);
    if (rv < 1) silhouette(ctx, g => fillC(g, c, 'norm', '#E0B43A', 1), rv); fillC(ctx, c, 'norm', '#E0B43A', 0.85 * rv, '#FFF2B0');
    goldLabel(ctx, 'NORWAY', ...P(c, 13.5, 65.5), 72, pop(t - 56.45)); flagPin(ctx, 'nor', ...P(c, 9.5, 67.5), 44, pop(t - 56.5));
    const R = P(c, ...EKO); rig(ctx, R[0], R[1], 1.6, pop(t - 56.83), t); chip(ctx, 'SAME OIL 🛢️', R[0] + 40, R[1] + 110, win(t, 57.16, 59.0), { size: 34 });
    stamp(ctx, '1969', 540, 270, t, 57.9, { size: 116, color: '#7A1F1F', rot: -6, until: 59.5, bg: 'rgba(255,255,255,0.92)' });
    if (t > 59.5) { const vk = pop(t - 59.67); const V = [770, 1000]; vault(ctx, ...V, 0.9, vk, t); flagPin(ctx, 'nor', V[0] + 120, V[1] - 130, 36, vk); coinPath(ctx, t, [R[0] + 30, R[1] - 20], [V[0] - 60, V[1] - 60], vk, 6, 140, 44);
      odometer(ctx, t, 60.33, 1.3, 0, 300000, v => `$${fmt(Math.round(v / 1000) * 1000)}+`, 540, 300, 112);
      chip(ctx, 'FOR EVERY SINGLE NORWEGIAN', 540, 430, pop(t - 61.98), { size: 40, stroke: C.yellow });
      person(ctx, 'no_pig', 300, 1290, 340, { k: pop(t - 61.9) }); }
    return; }
  // split: same oil, opposite fate
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H / 2); ctx.clip(); const cT = cam(13, 64, 30, 560); baseMap(ctx, { ...cT, sx: W / 2 }, 'eu'); fillC(ctx, { ...cT, sx: W / 2 }, 'norm', '#E0B43A', 0.9, '#FFF2B0');
  const g = ctx.createRadialGradient(540, 520, 30, 540, 520, 520); g.addColorStop(0, 'rgba(255,236,170,0.4)'); g.addColorStop(1, 'rgba(255,236,170,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H / 2);
  person(ctx, 'no_pig', 820, 930, 260, { k: pop(t - 63.38) }); flagPin(ctx, 'nor', 150, 140, 44, 1); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(0, H / 2, W, H / 2); ctx.clip(); const cB = { ...cam(-66, 7.5, 80, 1440) }; baseMap(ctx, cB, 'car'); fillC(ctx, cB, 'ven', '#B04A3A', 0.9, '#FF8A8A');
  dim(ctx, 0.25); person(ctx, 've_leave', 820, 1890, 260, { k: pop(t - 64.31) }); flagPin(ctx, 'ven', 150, 1100, 44, 1); ctx.restore();
  ctx.fillStyle = C.gold; ctx.fillRect(0, H / 2 - 5, W, 10);
  styledText(ctx, 'SAME OIL.', 420, 760, 110, { k: pop(t - 63.38) * popOut(END + 0.2 - t), fill: '#FFF', stroke: C.ink, rot: -3 });
  styledText(ctx, 'OPPOSITE FATE.', 440, 1180, 96, { k: pop(t - 64.31) * popOut(END + 0.2 - t), fill: '#FF5A5F', stroke: '#2A0A0C', rot: -3 });
}

// ------------------------------------------------------------------ storyboard
const CUTS = [3.11, 10.70, 18.67, 22.66, 26.6, 30.15, 35.25, 41.12, 49.06, 52.3, 56.06, 63.25];
function scene(ctx, t) {
  if (t < 3.11) sStrike(ctx, t); else if (t < 10.70) sReserve(ctx, t); else if (t < 18.67) sSing(ctx, t); else if (t < 22.66) sNotOut(ctx, t); else if (t < 30.15) sDecree(ctx, t);
  else if (t < 35.25) sMiami(ctx, t); else if (t < 41.12) sCatch(ctx, t); else if (t < 49.06) sRest(ctx, t); else if (t < 56.06) sCrash(ctx, t); else sNorway(ctx, t);
  for (const tc of CUTS) { const d = t - tc; if (d > -0.12 && d < 0.12) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(d) / 0.12; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  flash(ctx, clamp((t - 8.6) / 0.3), '#FFD0D0'); flash(ctx, clamp((t - 49.66) / 0.3), '#FFD0D0'); flash(ctx, clamp((t - 56.39) / 0.3));
  if (t > END) { const kc = clamp((t - END) / 0.3); dim(ctx, 0.88 * kc); title(ctx, 'OIL…\nOR NOTHING?', 470, pop(t - END - 0.05), 120);
    if (window.TIKTOK) { const kc2 = pop(t - END - 0.2); chip(ctx, 'FULL VIDEO ON YOUTUBE', W / 2, 1180, kc2, { size: 50 }); styledText(ctx, 'SEARCH: MAPHELD', W / 2, 1290, 64, { k: kc2 * (1 + 0.04 * Math.sin(t * 8)), fill: C.yellow, stroke: C.goldDark, rot: -2 }); }
    else { person(ctx, 'no_pig', 330, 1300, 280, { k: pop(t - END - 0.25) }); person(ctx, 've_leave', 750, 1300, 280, { k: pop(t - END - 0.35) }); } }
}
const END = 65.45, QT = 63.38;
const QUESTION = 'WOULD YOU RATHER START A\nCOUNTRY WITH OIL OR NOTHING? 👇';
const CAPTIONS = [
  [0.0, 1.0, 'Strike oil…'], [1.0, 3.05, "and you're set for life"],
  [3.2, 5.9, 'Venezuela: 6× more oil than the US'], [5.9, 7.75, 'more than anywhere on Earth'], [7.8, 10.6, 'yet the most corrupt in the Americas'],
  [10.8, 12.3, 'Meanwhile, Singapore'], [12.3, 13.6, 'smaller than New York City'], [13.6, 15.05, 'no oil, no gold'], [15.05, 16.3, 'not even its own water'], [16.3, 18.6, 'now richer per person than America'],
  [18.75, 20.9, 'And no, the oil never ran out'], [20.9, 22.6, "it's still sitting on most of it"],
  [22.75, 24.0, 'In 1974…'], [24.0, 26.25, 'oil prices quadrupled in months'], [26.3, 28.25, "Venezuela's president got so rich"], [28.25, 30.1, 'Congress let him spend by decree'],
  [30.3, 32.15, 'Venezuelans flew to Miami so often'], [32.15, 33.6, 'stores learned their catchphrase:'], [33.6, 35.15, '"It\'s cheap… give me two!"'],
  [35.3, 36.35, "But here's the catch"], [36.35, 37.6, 'when oil pays the bills'], [37.6, 39.35, 'a government stops needing taxes'], [39.35, 41.05, 'and stops needing its people'],
  [41.2, 42.6, "It's like a restaurant"], [42.6, 43.65, 'with a rich uncle paying'], [43.65, 45.25, 'why would the food get better?'], [45.3, 46.8, 'Singapore had no rich uncle'], [46.8, 48.95, 'so it had to keep customers happy'],
  [49.1, 50.8, 'When oil crashed in 2014'], [50.8, 52.3, 'there was nothing underneath'], [52.35, 54.5, 'nearly 8 million have left'], [54.5, 56.0, 'more than one in five'],
  [56.1, 57.8, 'And yet Norway struck the same oil'], [57.8, 58.95, 'in 1969'], [58.95, 61.75, 'today its fund holds over $300,000'], [61.75, 63.25, 'for every single Norwegian'],
];
const CAP_Y = 1400;
function drawText(ctx, t) { for (const [t0, t1, txt] of CAPTIONS) { const k = t0 === 0 ? (t < t1 ? 1 : 0) * popOut(t1 - t, 0.18) : win(t, t0, t1, .22, .16); if (k > 0) styledText(ctx, txt, W / 2, CAP_Y, CAPTION.size, { k, shadow: CAPTION.shadow, maxW: 960 }); } }
function vignette(ctx) { const g = ctx.createRadialGradient(W / 2, H * .45, H * .35, W / 2, H * .5, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.42)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function renderAt(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  scene(ctx, t); vignette(ctx); if (t < END) drawText(ctx, t);
  if (t > QT) { const y = t < END ? 1400 : lerp(1400, 830, easeIO((t - END) / 0.45)); styledText(ctx, QUESTION, W / 2, y, 50, { k: pop(t - QT), fill: C.yellow, stroke: C.goldDark, rot: -2, maxW: 1000 }); }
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
