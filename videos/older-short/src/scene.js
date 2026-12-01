
// ================================================================== oil-curse kit
const ISO_FLAG = {
  usa: (g, x, y, w, h) => { for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? '#FFFFFF' : '#B22234'; g.fillRect(x, y + i * h / 13, w, h / 13 + 0.5); } g.fillStyle = '#3C3B6E'; g.fillRect(x, y, w * 0.42, h * 7 / 13); },
  gbr: (g, x, y, w, h) => { g.fillStyle = '#012169'; g.fillRect(x, y, w, h); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.strokeStyle = '#FFF'; g.lineWidth = h * 0.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y + h); g.moveTo(x + w, y); g.lineTo(x, y + h); g.stroke(); g.strokeStyle = '#C8102E'; g.lineWidth = h * 0.07; g.stroke(); g.restore(); g.fillStyle = '#FFF'; g.fillRect(x + w / 2 - h * 0.15, y, h * 0.3, h); g.fillRect(x, y + h * 0.35, w, h * 0.3); g.fillStyle = '#C8102E'; g.fillRect(x + w / 2 - h * 0.085, y, h * 0.17, h); g.fillRect(x, y + h * 0.415, w, h * 0.17); },
  npl: (g, x, y, w, h) => { g.fillStyle = '#003893'; g.fillRect(x, y, w, h); g.fillStyle = '#DC143C'; g.fillRect(x + h * 0.08, y + h * 0.08, w - h * 0.16, h * 0.84); g.fillStyle = '#FFF'; g.beginPath(); g.arc(x + w * 0.4, y + h * 0.68, h * 0.14, 0, 7); g.fill(); },
  mar: (g, x, y, w, h) => { g.fillStyle = '#C1272D'; g.fillRect(x, y, w, h); g.strokeStyle = '#006233'; g.lineWidth = h * 0.06; starPath(g, x + w / 2, y + h / 2, h * 0.28); g.stroke(); },
  smr: (g, x, y, w, h) => { g.fillStyle = '#FFF'; g.fillRect(x, y, w, h / 2); g.fillStyle = '#5EB6E4'; g.fillRect(x, y + h / 2, w, h / 2); },
  fra: (g, x, y, w, h) => { ['#0055A4', '#FFFFFF', '#EF4135'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x + i * w / 3, y, w / 3 + 0.5, h); }); },
  and: (g, x, y, w, h) => { ['#10069F', '#FEDF00', '#D50032'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x + i * w / 3, y, w / 3 + 0.5, h); }); },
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

// ------------------------------------------------------------------ party kit
const DOOR = { x: 30, y: 640, w: 230, h: 650 }, FLOOR = 1290;
function room(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#3E2A4F'); g.addColorStop(1, '#6A4A6E'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, FLOOR);
  ctx.save(); ctx.globalAlpha = 0.12; ctx.fillStyle = '#FFF'; for (let x = 0; x < W; x += 90) ctx.fillRect(x, 0, 30, FLOOR); ctx.restore();
  ctx.fillStyle = '#7A4E2D'; ctx.fillRect(0, FLOOR, W, H - FLOOR); ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 4; for (let y = FLOOR + 40; y < H; y += 70) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.fillStyle = '#4A2E1A'; ctx.fillRect(0, FLOOR - 16, W, 20);
  for (let row = 0; row < 2; row++) { const y0 = 170 + row * 70; ctx.strokeStyle = '#2A1A30'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, y0); ctx.quadraticCurveTo(W / 2, y0 + 60, W, y0); ctx.stroke();
    for (let i = 0; i < 14; i++) { const u = (i + 0.5) / 14, x = u * W, y = y0 + 60 * 4 * u * (1 - u) * 0.5 + Math.sin(t * 2 + i) * 3; ctx.fillStyle = ['#E63946', '#F4D03F', '#3A86FF', '#2A9D8F'][(i + row) % 4]; ctx.beginPath(); ctx.moveTo(x - 26, y); ctx.lineTo(x + 26, y); ctx.lineTo(x, y + 46); ctx.closePath(); ctx.fill(); } }
}
function door(ctx, t, open) {   // open 0..1
  const { x, y, w, h } = DOOR; ctx.fillStyle = '#4A2E1A'; ctx.fillRect(x - 18, y - 18, w + 36, h + 18);
  ctx.fillStyle = '#1A1014'; ctx.fillRect(x, y, w, h);
  const ww = w * Math.cos(open * 1.35); ctx.fillStyle = '#A8673A'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.fillRect(x, y, ww, h); ctx.strokeRect(x, y, ww, h);
  if (ww > 30) { ctx.strokeRect(x + ww * 0.15, y + 60, ww * 0.7, 220); ctx.strokeRect(x + ww * 0.15, y + 340, ww * 0.7, 240); ctx.fillStyle = '#F4D03F'; ctx.beginPath(); ctx.arc(x + ww * 0.85, y + h * 0.52, 12, 0, 7); ctx.fill(); ctx.stroke(); } }
function knock(ctx, t, t0) { const e = t - t0; if (e < 0 || e > 1.4) return 0; return Math.sin(e * 40) * 4 * (e < 0.25 || (e > 0.45 && e < 0.7) ? 1 : 0); }
function cake(ctx, x, y, s, t, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = C.ink; ctx.lineWidth = 5;
  ctx.fillStyle = '#E9D9B4'; ctx.fillRect(-150, 0, 300, 20); ctx.strokeRect(-150, 0, 300, 20); ctx.fillStyle = '#6B3A1A'; ctx.fillRect(-120, 20, 18, 160); ctx.fillRect(102, 20, 18, 160);
  ctx.fillStyle = '#F7A8C4'; ctx.beginPath(); ctx.roundRect(-110, -110, 220, 110, 14); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.roundRect(-80, -190, 160, 80, 12); ctx.fill(); ctx.stroke();
  setFont(ctx, 'Montserrat', 54); ctx.fillStyle = '#B22234'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('250', 0, -56);
  for (let i = 0; i < 5; i++) { const cx = -60 + i * 30; ctx.fillStyle = ['#3A86FF', '#E63946', '#F4D03F', '#2A9D8F', '#3A86FF'][i]; ctx.fillRect(cx - 5, -240, 10, 50); ctx.strokeRect(cx - 5, -240, 10, 50); const f = 1 + 0.2 * Math.sin(t * 15 + i); ctx.fillStyle = '#FFB13B'; ctx.beginPath(); ctx.ellipse(cx, -254, 7, 13 * f, 0, 0, 7); ctx.fill(); }
  ctx.restore(); }
function ageTag(ctx, t, t0, dur, n, x, y, size = 64, col = C.yellow) { odometer(ctx, t, t0, dur, 0, n, v => fmt(Math.round(v)), x, y, size, { fill: col, stroke: C.goldDark, rot: -4 }); }
function enter(t, t0, x1, d = 0.7) { const u = clamp((t - t0) / d); return [lerp(DOOR.x + DOOR.w / 2, x1, easeOut(u)), u < 1 ? -Math.abs(Math.sin(u * Math.PI * 3)) * 26 : 0]; }
function mapCard(ctx, x, y, w, h, c, k, draw) {   // a little framed map inset
  if (k <= 0.001) return; ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(k, k); ctx.translate(-x - w / 2, -y - h / 2);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.roundRect(x + 8, y + 10, w, h, 22); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 22); ctx.clip(); ctx.translate(x, y); ctx.scale(w / W, h / H);
  baseMap(ctx, c, c.key); draw(ctx); ctx.restore();
  ctx.strokeStyle = C.gold; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(x, y, w, h, 22); ctx.stroke(); ctx.restore(); }
function confetti(ctx, t, t0, n = 40) { const r = rnd(11); for (let i = 0; i < n; i++) { const x = r() * W, sp = 180 + r() * 220, ph = r(); const y = ((t - t0) * sp + ph * 1400) % 1400; ctx.save(); ctx.translate(x + Math.sin(t * 3 + i) * 20, y); ctx.rotate(t * 4 + i); ctx.fillStyle = ['#E63946', '#F4D03F', '#3A86FF', '#2A9D8F', '#FFF'][i % 5]; ctx.fillRect(-8, -4, 16, 8); ctx.restore(); } }
function spot(ctx, a, x, y, r) { if (a <= 0) return; ctx.save(); const g = ctx.createRadialGradient(x, y, r * 0.3, x, y, r); g.addColorStop(0, 'rgba(5,4,10,0)'); g.addColorStop(1, `rgba(5,4,10,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function highChair(ctx, x, y, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.fillStyle = '#F4D03F';
  ctx.beginPath(); ctx.moveTo(-90, 0); ctx.lineTo(-60, -330); ctx.moveTo(90, 0); ctx.lineTo(60, -330); ctx.stroke(); ctx.fillRect(-120, -360, 240, 30); ctx.strokeRect(-120, -360, 240, 30); ctx.restore(); }

// ------------------------------------------------------------------ the party (all times on the voiceover clock)
const CAMS = { gb: { ...cam(-2.5, 54.5, 120, 1060), key: 'eur' }, np: { ...cam(84, 28.3, 150, 1000), key: 'asia' }, atl: { ...cam(-35, 33, 11, 900), key: 'wide' }, ita: { ...cam(12.4, 43.0, 260, 860), key: 'ita' } };
const POS = { gb: 360, np: 510, ma: 680, us: 880 };
function guests(ctx, t, o = {}) {   // everyone already in the room, drawn back-to-front
  const al = o.alpha ?? 1, sw = 290;
  if (t > 7.74) { const [x, b] = enter(t, 7.74, POS.gb); person(ctx, 'gb', x, FLOOR + b, sw, { alpha: al }); if (t > 9.3) ageTag(ctx, t, 9.33, 0.8, 319, POS.gb, 700, 58); }
  if (t > 14.09) { const [x, b] = enter(t, 14.09, POS.np); person(ctx, 'np', x, FLOOR + b, sw, { alpha: al }); if (t > 14.8) ageTag(ctx, t, 14.82, 0.8, 258, POS.np, 700, 58); }
  if (t > 19.77) { const [x, b] = enter(t, 19.77, POS.ma); person(ctx, 'ma', x, FLOOR + b, sw, { alpha: al }); }
}
function america(ctx, t) {
  const u = clamp((t - 5.6) / 1.4), x = lerp(640, POS.us, easeIO(u)), w = lerp(420, 330, easeIO(u));
  const baby = t > 41.19; if (!baby) { const sh = t > 39.2 ? lerp(1, 0.75, clamp((t - 39.2) / 1.8)) : 1; person(ctx, 'us_party', x, FLOOR, w * sh, { sq: 0.02 * Math.sin(t * 5) }); }
  else { highChair(ctx, x, FLOOR, pop(t - 41.1)); person(ctx, 'us_baby', x, FLOOR - 330, 210, { k: pop(t - 41.19) }); }
}
function sParty(ctx, t) {
  const kn = knock(ctx, t, 4.89) + knock(ctx, t, 42.27);
  room(ctx, t); ctx.save(); ctx.translate(kn, 0);
  let open = 0; if (t > 7.6 && t < 13.9) open = clamp((t - 7.6) / 0.25) * clamp((13.9 - t) / 0.4) + (t > 13.5 ? clamp((t - 13.9) / 0.2) : 0);
  for (const [a, b] of [[7.6, 9.2], [13.95, 15.2], [19.6, 21.0], [28.2, 30.0], [43.4, 60]]) if (t > a && t < b) open = Math.max(open, clamp((t - a) / 0.25) * clamp((b - t) / 0.4));
  door(ctx, t, open); ctx.restore();
  cake(ctx, 420, 1110, 0.85, t, t < 7.0 ? 1 : popOut(7.3 - t)); if (t < 7.3) confetti(ctx, t, 0);
  guests(ctx, t, { alpha: t > 27.0 && t < 38.4 ? 0.55 : 1 });
  america(ctx, t);
}
function sIntro(ctx, t) {   // 0–7.18
  sParty(ctx, t);
  kinetic(ctx, 'AMERICA TURNED 250 🎂', 330, t < 4.7 ? 1 : popOut(4.9 - t), 88);
  if (t > 4.8) { chip(ctx, 'KNOCK KNOCK 🚪', 300, 540, win(t, 4.95, 7.1), { size: 40 }); kinetic(ctx, 'THE OLDER GUESTS…', 330, win(t, 5.41, 7.15), 84); }
}
function sBritain(ctx, t) {   // 7.18–13.76
  sParty(ctx, t);
  mapCard(ctx, 620, 380, 400, 300, CAMS.gb, pop(t - 8.33) * popOut(10.5 - t), g => { fillC(g, CAMS.gb, 'gbr', '#E0B43A', 0.9, '#FFF2B0'); });
  goldLabel(ctx, 'GREAT BRITAIN', 540, 300, 76, pop(t - 8.33) * popOut(10.6 - t));
  if (t > 10.5) { person(ctx, 'franklin', 560, FLOOR, 230, { k: pop(t - 11.25) * popOut(13.7 - t) });
    chip(ctx, 'FRANKLIN: BORN 1706', 560, 620, win(t, 11.6, 13.7), { size: 34, stroke: C.yellow }); chip(ctx, 'GREAT BRITAIN: 1707', 560, 500, win(t, 12.2, 13.7), { size: 34, bg: '#012169', stroke: '#FFF' });
    kinetic(ctx, 'OLDER THAN BRITAIN?!', 330, win(t, 12.52, 13.7), 84); }
}
function sNepal(ctx, t) {   // 13.76–19.66
  sParty(ctx, t);
  if (t > 14.0 && t < 17.0) { const r = rnd(2); for (let i = 0; i < 30; i++) { const x = 300 + r() * 360, y = 600 + ((t - 14) * (80 + r() * 60) + r() * 700) % 700; ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.arc(x, y, 4 + r() * 5, 0, 7); ctx.fill(); } }
  mapCard(ctx, 620, 380, 400, 300, CAMS.np, pop(t - 14.09) * popOut(17.0 - t), g => { fillC(g, CAMS.np, 'npl', '#E0B43A', 0.95, '#FFF2B0'); });
  goldLabel(ctx, 'NEPAL', 540, 300, 80, pop(t - 14.09) * popOut(16.0 - t));
  chip(ctx, '1768 · 8 YEARS BEFORE THE US', 540, 330, win(t, 16.0, 18.4), { size: 40, stroke: C.yellow });
  stamp(ctx, 'EARLY! 🏔️', 540, 330, t, 18.49, { size: 80, color: '#1E9E57', rot: -6, bg: 'rgba(255,255,255,0.92)', until: 19.6 });
}
function sMorocco(ctx, t) {   // 19.66–26.47
  if (t < 22.95) { sParty(ctx, t); goldLabel(ctx, 'MOROCCO', 540, 300, 80, pop(t - 19.8) * popOut(20.9 - t));
    if (t > 20.9) { dim(ctx, 0.5 * clamp((t - 20.94) / 0.3)); const k = pop(t - 20.94, 0.4); ctx.save(); ctx.translate(540, 760); ctx.rotate(-0.05 + 0.02 * Math.sin(t * 3)); ctx.scale(k, k);
      ctx.fillStyle = '#FFF6D8'; ctx.strokeStyle = C.ink; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-330, -230, 660, 460, 24); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#C1272D'; ctx.lineWidth = 6; ctx.strokeRect(-300, -200, 600, 400); ctx.restore();
      styledText(ctx, '1777', 540, 650, 120, { k, fill: '#C1272D', stroke: '#FFF6D8', shadow: 0, rot: -3 }); styledText(ctx, 'WELCOME TO\nTHE WORLD, USA!', 540, 830, 56, { k, fill: '#2B2B33', stroke: '#FFF6D8', shadow: 0, rot: -3 }); flagPin(ctx, 'mar', 800, 570, 40, k); }
    return; }
  const c = { ...CAMS.atl, z: CAMS.atl.z * (1 + 0.03 * clamp((t - 23) / 3.5)) }; baseMap(ctx, c, 'wide');
  fillC(ctx, c, 'mar', '#E0B43A', 0.95, '#FFF2B0'); fillC(ctx, c, 'usal', '#6E8FB8', 0.8, '#CFE3FF');
  const A = P(c, -7, 32), B = P(c, -76, 39), u = clamp((t - 23.3) / 1.4);
  ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 9; ctx.shadowColor = C.yellow; ctx.shadowBlur = 16; ctx.beginPath(); for (let i = 0; i <= 40 * u; i++) { const v = i / 40, x = lerp(A[0], B[0], v), y = lerp(A[1], B[1], v) - Math.sin(Math.PI * v) * 220; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
  if (u > 0 && u < 1) emo(ctx, '✉️', lerp(A[0], B[0], u), lerp(A[1], B[1], u) - Math.sin(Math.PI * u) * 220, 70);
  flagPin(ctx, 'mar', A[0], A[1] + 70, 40, 1); flagPin(ctx, 'usa', B[0], B[1] + 70, 40, pop(t - 24.7)); goldLabel(ctx, 'MOROCCO', A[0] + 30, A[1] + 160, 54, 1); goldLabel(ctx, 'USA', B[0] - 40, B[1] - 60, 54, pop(t - 24.7));
  chip(ctx, 'OFTEN CALLED THE 1ST TO RECOGNIZE THE US', 540, 330, pop(t - 23.65), { size: 32, stroke: C.yellow }); stamp(ctx, '1777', 540, 470, t, 23.1, { size: 80, color: '#C1272D', rot: -6, bg: 'rgba(255,255,255,0.92)' });
}
function sSanMarino(ctx, t) {   // 26.47–38.46
  if (t > 33.15 && t < 36.0) {   // cutaway: where it is, how small, how old
    const c = { ...CAMS.ita, z: CAMS.ita.z * (1 + 0.05 * clamp((t - 33.2) / 2.8)) }; baseMap(ctx, c, 'ita'); fillC(ctx, c, 'smr', '#5EB6E4', 1, '#E0F2FF');
    const [x, y] = P(c, 12.46, 43.94); ring(ctx, x, y, 40, t, C.yellow); flagPin(ctx, 'smr', x + 110, y - 90, 40, 1); goldLabel(ctx, 'SAN MARINO', x, y + 90, 56, 1); goldLabel(ctx, 'ITALY', ...P(c, 13.5, 42.2), 64, 1);
    chip(ctx, '24 SQ MI · MANHATTAN: 34', 540, 300, win(t, 33.29, 34.45), { size: 42, stroke: C.yellow });
    if (t > 34.45) { chip(ctx, 'FOUNDED 301', 540, 300, pop(t - 34.51), { size: 46, stroke: C.yellow }); chip(ctx, 'ROME FELL IN 476', 540, 420, pop(t - 35.0), { size: 40, bg: '#7A1F1F', stroke: '#FFF' }); }
    return; }
  sParty(ctx, t);
  const dark = clamp((t - 27.0) / 0.5) * (1 - clamp((t - 36.0) / 0.4));
  const [x, b] = t > 28.39 ? [lerp(DOOR.x + DOOR.w / 2, 555, easeOut(clamp((t - 28.39) / 1.6))), 0] : [DOOR.x + DOOR.w / 2, 0];
  spot(ctx, 0.82 * dark, t < 30 ? DOOR.x + DOOR.w / 2 : x, 1000, 520);
  if (t > 28.39) { const rv = clamp((t - 32.35) / 0.35); const draw = g => person(g, 'sm', x, FLOOR + b, 360);
    if (rv < 1) silhouette(ctx, draw, rv); else draw(ctx); }
  ageTag(ctx, t, 29.43, 2.2, 1725, 540, 330, 130, C.yellow); if (t > 31.7 && t < 36.0) chip(ctx, 'YEARS OLD', 540, 450, pop(t - 31.75), { size: 44 });
  if (t > 30.3 && t < 33.2) [[POS.gb, 0], [POS.np, 0.1], [POS.ma, 0.2]].forEach(([gx, d]) => emo(ctx, '😱', gx, 680, 70, pop(t - 30.4 - d)));
  goldLabel(ctx, 'SAN MARINO', 555, 600, 72, pop(t - 32.4) * (t < 33.2 ? 1 : 0));
  if (t > 36.4) { dim(ctx, 0.55 * clamp((t - 36.6) / 0.3)); const k = pop(t - 36.96, 0.4); ctx.save(); ctx.translate(540, 760); ctx.rotate(0.03); ctx.scale(k, k); ctx.fillStyle = '#F4EBD3'; ctx.strokeStyle = C.ink; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(-400, -250, 800, 500, 18); ctx.fill(); ctx.stroke(); ctx.restore();
    styledText(ctx, '"Although your dominion is small,\nyour State is… one of the most\nhonored in all history."', 540, 720, 40, { k, fill: '#2B2B33', stroke: '#F4EBD3', shadow: 0, font: 'Playfair Display', maxW: 740 });
    styledText(ctx, '— ABRAHAM LINCOLN, 1861', 540, 900, 32, { k, fill: '#7A1F1F', stroke: '#F4EBD3', shadow: 0 }); }
}
function sBaby(ctx, t) {   // 38.46–42.09
  sParty(ctx, t); if (t > 38.5) person(ctx, 'sm', 555, FLOOR, 340);
  kinetic(ctx, 'NOT THE OLD GUY…', 330, win(t, 39.17, 41.1), 84);
  stamp(ctx, "IT'S THE BABY 🍼", 540, 330, t, 41.19, { size: 84, color: '#3A86FF', rot: -6, bg: 'rgba(255,255,255,0.94)' });
}
function sAndorra(ctx, t) {   // 42.09–51.29
  sParty(ctx, t); person(ctx, 'sm', 555, FLOOR, 340);
  if (t > 43.55) { const cx = DOOR.x + DOOR.w / 2; silhouette(ctx, g => { person(g, 'ad_bishop', cx - 45, FLOOR, 200); person(g, 'ad_pres', cx + 50, FLOOR, 200); }, 0);
    styledText(ctx, '?', cx, 560, 130, { k: pop(t - 43.6), fill: C.yellow, stroke: C.goldDark }); }
  chip(ctx, 'THE STRANGEST GUEST…', 540, 330, win(t, 42.32, 44.4), { size: 46 });
  if (t > 44.4) { chip(ctx, 'A TINY MOUNTAIN COUNTRY', 540, 330, win(t, 44.49, 45.6), { size: 42 });
    if (t > 45.6) { emo(ctx, '👑', 420, 330, 110, pop(t - 45.72)); emo(ctx, '👑', 660, 330, 110, pop(t - 45.97)); chip(ctx, '2 PRINCES', 540, 450, win(t, 45.9, 47.3), { size: 44 }); }
    if (t > 47.3) { flagPin(ctx, 'fra', 660, 450, 50, pop(t - 47.49)); chip(ctx, '= PRESIDENT OF FRANCE', 540, 560, pop(t - 47.98), { size: 44, bg: '#0055A4', stroke: '#FFF' }); } }
}

// ------------------------------------------------------------------ storyboard
const CUTS = [22.95, 26.47, 33.15, 36.0];
const END = 48.8, QT = 48.2;
function scene(ctx, t) {
  if (t < 7.18) sIntro(ctx, t); else if (t < 13.76) sBritain(ctx, t); else if (t < 19.66) sNepal(ctx, t); else if (t < 26.47) sMorocco(ctx, t); else if (t < 38.46) sSanMarino(ctx, t); else if (t < 42.09) sBaby(ctx, t); else sAndorra(ctx, t);
  for (const tc of CUTS) { const d = t - tc; if (d > -0.12 && d < 0.12) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(d) / 0.12; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  flash(ctx, clamp((t - 32.35) / 0.3)); flash(ctx, clamp((t - 41.19) / 0.3));
  if (t > END) { const kc = clamp((t - END) / 0.3); dim(ctx, 0.85 * kc); title(ctx, 'OLDER THAN\nAMERICA', 470, pop(t - END - 0.05), 120);
    if (window.TIKTOK) { const kc2 = pop(t - END - 0.2); chip(ctx, 'FULL VIDEO ON YOUTUBE', W / 2, 1180, kc2, { size: 50 }); styledText(ctx, 'SEARCH: MAPHELD', W / 2, 1290, 64, { k: kc2 * (1 + 0.04 * Math.sin(t * 8)), fill: C.yellow, stroke: C.goldDark, rot: -2 }); }
    else { person(ctx, 'sm', 360, 1320, 280, { k: pop(t - END - 0.25) }); person(ctx, 'us_baby', 720, 1320, 230, { k: pop(t - END - 0.35) }); } }
}
const QUESTION = "WHICH COUNTRY'S REAL AGE\nSURPRISED YOU? 👇";
const CAPTIONS = [
  [0.0, 2.2, 'America just turned 250'], [2.2, 4.8, 'so it threw a birthday party'], [4.8, 7.1, 'then the older guests showed up'],
  [7.25, 8.95, 'First: Great Britain'], [8.95, 10.5, 'only 319'], [10.5, 13.65, 'Ben Franklin was born a year before it'],
  [13.85, 15.9, 'Then Nepal: 258'], [15.9, 17.9, 'founded 8 years before America'], [17.9, 19.55, 'and it still beat it to the party'],
  [19.75, 22.9, 'Morocco brings a card from 1777'], [22.95, 26.3, 'often called the first to welcome America'],
  [26.55, 28.2, 'Then the room goes quiet'], [28.25, 32.2, 'a guest walks in… 1,725 years old'], [32.25, 33.2, 'San Marino'], [33.2, 34.45, 'smaller than Manhattan'], [34.45, 35.85, 'older than the fall of Rome'], [35.85, 38.35, 'with a thank-you letter from Lincoln'],
  [38.5, 40.9, "America isn't the old guy here"], [40.9, 42.05, "it's the baby"],
  [42.15, 44.4, "The strangest guest hasn't arrived yet"], [44.4, 46.6, 'a tiny mountain country with two princes'], [46.6, 48.2, 'one is the President of France'],
];
const CAP_Y = 1420;
function drawText(ctx, t) { for (const [t0, t1, txt] of CAPTIONS) { const k = t0 === 0 ? (t < t1 ? 1 : 0) * popOut(t1 - t, 0.18) : win(t, t0, t1, .22, .16); if (k > 0) styledText(ctx, txt, W / 2, CAP_Y, CAPTION.size, { k, shadow: CAPTION.shadow, maxW: 960 }); } }
function vignette(ctx) { const g = ctx.createRadialGradient(W / 2, H * .45, H * .35, W / 2, H * .5, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.42)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function renderAt(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  scene(ctx, t); vignette(ctx); if (t < QT) drawText(ctx, t);
  if (t > QT) { const y = t < END ? 1420 : lerp(1420, 830, easeIO((t - END) / 0.45)); styledText(ctx, QUESTION, W / 2, y, 54, { k: pop(t - QT), fill: C.yellow, stroke: C.goldDark, rot: -2, maxW: 1000 }); }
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
