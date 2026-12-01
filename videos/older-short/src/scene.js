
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

// ------------------------------------------------------------------ party kit (the room lives in "world" coords; a camera pushes in and out)
const DOOR = { x: 30, y: 600, w: 230, h: 650 }, FLOOR = 1250;
const KEYS = [[0, 1.4, 600, 1000], [4.6, 1.4, 600, 1000], [5.8, 1.1, 560, 960],
  [7.45, 1.1, 560, 960], [7.9, 1.45, 300, 1010], [9.2, 1.45, 330, 1010], [10.0, 1.1, 560, 960],
  [11.0, 1.1, 560, 960], [11.5, 1.4, 500, 1010], [13.4, 1.4, 500, 1010], [13.9, 1.1, 560, 960],
  [14.0, 1.1, 560, 960], [14.4, 1.45, 400, 1010], [15.8, 1.45, 470, 1010], [16.6, 1.1, 560, 960],
  [19.5, 1.1, 560, 960], [19.9, 1.45, 520, 1010], [20.85, 1.45, 600, 1010], [21.2, 1.1, 560, 960],
  [26.5, 1.1, 560, 960], [28.2, 1.35, 300, 1000], [29.8, 1.35, 460, 1000], [31.5, 1.4, 590, 990], [33.15, 1.4, 590, 990], [36.0, 1.1, 560, 960],
  [38.5, 1.1, 560, 960], [40.6, 1.55, 870, 950], [42.1, 1.55, 870, 950], [42.7, 1.1, 560, 960], [43.4, 1.1, 560, 960], [44.2, 1.4, 340, 1000], [47.2, 1.4, 380, 1000], [48.6, 1.1, 560, 960], [99, 1.1, 560, 960]];
function camAt(t) { let i = 0; while (i < KEYS.length - 2 && t > KEYS[i + 1][0]) i++; const [t0, z0, x0, y0] = KEYS[i], [t1, z1, x1, y1] = KEYS[i + 1]; const u = easeIO(clamp((t - t0) / Math.max(0.01, t1 - t0)));
  return [Math.exp(lerp(Math.log(z0), Math.log(z1), u)) * (1 + 0.006 * Math.sin(t * 0.9)), lerp(x0, x1, u) + 4 * Math.sin(t * 0.7), lerp(y0, y1, u)]; }
function worldM(t) { const [z, fx, fy] = camAt(t); return new DOMMatrix().translate(W / 2, H / 2).scale(z).translate(-fx, -fy); }
function room(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#4B2F63'); g.addColorStop(1, '#8A5A86'); ctx.fillStyle = g; ctx.fillRect(-700, -700, W + 1400, FLOOR + 700);
  ctx.save(); ctx.globalAlpha = 0.12; ctx.fillStyle = '#FFF'; for (let x = -690; x < W + 700; x += 90) ctx.fillRect(x, -700, 30, FLOOR + 700); ctx.restore();
  ctx.fillStyle = '#8A5A33'; ctx.fillRect(-700, FLOOR, W + 1400, H); ctx.strokeStyle = 'rgba(0,0,0,0.22)'; ctx.lineWidth = 4; for (let y = FLOOR + 40; y < H + 400; y += 70) { ctx.beginPath(); ctx.moveTo(-700, y); ctx.lineTo(W + 700, y); ctx.stroke(); }
  ctx.fillStyle = '#4A2E1A'; ctx.fillRect(-700, FLOOR - 16, W + 1400, 20);
  // bunting + a big banner + balloon bunches
  for (let row = 0; row < 2; row++) { const y0 = 380 + row * 70; ctx.strokeStyle = '#2A1A30'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-300, y0); ctx.quadraticCurveTo(W / 2, y0 + 80, W + 300, y0); ctx.stroke();
    for (let i = 0; i < 18; i++) { const u = (i + 0.5) / 18, x = -300 + u * (W + 600), y = y0 + 80 * 4 * u * (1 - u) * 0.5 + Math.sin(t * 2 + i) * 3; ctx.fillStyle = ['#E63946', '#F4D03F', '#3A86FF', '#2A9D8F'][(i + row) % 4]; ctx.beginPath(); ctx.moveTo(x - 26, y); ctx.lineTo(x + 26, y); ctx.lineTo(x, y + 46); ctx.closePath(); ctx.fill(); } }
  for (const [bx, by, ph] of [[330, 760, 0], [1010, 720, 1.7]]) for (let i = 0; i < 3; i++) { const x = bx + (i - 1) * 46 + Math.sin(t * 1.5 + ph + i) * 6, y = by - i % 2 * 50 + Math.cos(t * 1.3 + i) * 5; ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y + 44); ctx.lineTo(bx, by + 200); ctx.stroke(); ctx.fillStyle = ['#E63946', '#F4D03F', '#3A86FF'][i]; ctx.beginPath(); ctx.ellipse(x, y, 34, 42, 0, 0, 7); ctx.fill(); ctx.lineWidth = 4; ctx.stroke(); }
}
function door(ctx, t, open) {   // open 0..1
  const { x, y, w, h } = DOOR; ctx.fillStyle = '#4A2E1A'; ctx.fillRect(x - 18, y - 18, w + 36, h + 18);
  ctx.fillStyle = '#1A1014'; ctx.fillRect(x, y, w, h); if (open > 0.05) { ctx.save(); ctx.globalAlpha = 0.5 * open; const g = ctx.createRadialGradient(x + w / 2, y + h * 0.6, 20, x + w / 2, y + h * 0.6, 260); g.addColorStop(0, '#FFE9A8'); g.addColorStop(1, 'rgba(255,233,168,0)'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); ctx.restore(); }
  const ww = w * Math.cos(open * 1.35); ctx.fillStyle = '#A8673A'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.fillRect(x, y, ww, h); ctx.strokeRect(x, y, ww, h);
  if (ww > 30) { ctx.strokeRect(x + ww * 0.15, y + 60, ww * 0.7, 220); ctx.strokeRect(x + ww * 0.15, y + 340, ww * 0.7, 240); ctx.fillStyle = '#F4D03F'; ctx.beginPath(); ctx.arc(x + ww * 0.85, y + h * 0.52, 12, 0, 7); ctx.fill(); ctx.stroke(); } }
function knock(t, t0) { const e = t - t0; if (e < 0 || e > 1.4) return 0; return Math.sin(e * 40) * 5 * (e < 0.25 || (e > 0.45 && e < 0.7) ? 1 : 0); }
function cake(ctx, x, y, s, t, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = C.ink; ctx.lineWidth = 5;
  ctx.fillStyle = '#E9D9B4'; ctx.fillRect(-150, 0, 300, 20); ctx.strokeRect(-150, 0, 300, 20); ctx.fillStyle = '#6B3A1A'; ctx.fillRect(-120, 20, 18, 160); ctx.fillRect(102, 20, 18, 160);
  ctx.fillStyle = '#F7A8C4'; ctx.beginPath(); ctx.roundRect(-110, -110, 220, 110, 14); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.roundRect(-80, -190, 160, 80, 12); ctx.fill(); ctx.stroke();
  setFont(ctx, 'Montserrat', 54); ctx.fillStyle = '#B22234'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('250', 0, -56);
  for (let i = 0; i < 5; i++) { const cx = -60 + i * 30; ctx.fillStyle = ['#3A86FF', '#E63946', '#F4D03F', '#2A9D8F', '#3A86FF'][i]; ctx.fillRect(cx - 5, -240, 10, 50); ctx.strokeRect(cx - 5, -240, 10, 50); const f = 1 + 0.2 * Math.sin(t * 15 + i); ctx.fillStyle = '#FFB13B'; ctx.beginPath(); ctx.ellipse(cx, -254, 7, 13 * f, 0, 0, 7); ctx.fill(); }
  ctx.restore(); }
function ageBadge(ctx, x, y, txt, k, col = '#F4D03F') { if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); setFont(ctx, 'Montserrat', 40); const w = ctx.measureText(txt).width + 44;
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 4, -30, w, 64, 32); ctx.fill(); ctx.fillStyle = '#141416'; ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-w / 2, -34, w, 64, 32); ctx.fill(); ctx.stroke();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 0); ctx.restore(); }
function bigAge(ctx, t, t0, dur, n, until, label, x = W / 2) { if (t < t0 || t > until + 0.3) return; const k = popOut(until + 0.3 - t, 0.3);
  odometer(ctx, t, t0, dur, 0, n, v => fmt(Math.round(v)), x, 420, 140, { k, rot: -4 }); chip(ctx, label, x, 540, pop(t - t0 - dur * 0.6) * k, { size: 40 }); }
function sparkle(ctx, t, t0, x, y) { const e = t - t0; if (e < 0 || e > 0.9) return; const u = e / 0.9; ctx.save(); ctx.globalAlpha = 1 - u; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, r = 40 + u * 220; ctx.fillStyle = ['#F4D03F', '#FFF', '#E63946'][i % 3]; starPath(ctx, x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8, 16 * (1 - u * 0.5)); ctx.fill(); } ctx.restore(); }
function enter(t, t0, x1, d = 0.75) { const u = clamp((t - t0) / d); return [lerp(DOOR.x + DOOR.w / 2, x1, easeOut(u)), u < 1 ? -Math.abs(Math.sin(u * Math.PI * 3)) * 30 : 0]; }
function mapCard(ctx, x, y, w, h, c, k, draw) {   // a little framed map inset (screen coords)
  if (k <= 0.001) return; ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(k, k); ctx.rotate(-0.025); ctx.translate(-x - w / 2, -y - h / 2);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(x + 10, y + 12, w, h, 24); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 24); ctx.clip(); ctx.translate(x, y); ctx.scale(w / W, h / H);
  baseMap(ctx, c, c.key); draw(ctx); ctx.restore();
  ctx.strokeStyle = C.gold; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(x, y, w, h, 24); ctx.stroke(); ctx.restore(); }
function confetti(ctx, t, t0, n = 46) { const r = rnd(11); for (let i = 0; i < n; i++) { const x = r() * W, sp = 180 + r() * 220, ph = r(); const y = ((t - t0) * sp + ph * 1500) % 1500; ctx.save(); ctx.translate(x + Math.sin(t * 3 + i) * 20, y); ctx.rotate(t * 4 + i); ctx.fillStyle = ['#E63946', '#F4D03F', '#3A86FF', '#2A9D8F', '#FFF'][i % 5]; ctx.fillRect(-9, -5, 18, 10); ctx.restore(); } }
function spot(ctx, a, x, y, r) { if (a <= 0) return; ctx.save(); const g = ctx.createRadialGradient(x, y, r * 0.3, x, y, r); g.addColorStop(0, 'rgba(5,4,10,0)'); g.addColorStop(1, `rgba(5,4,10,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function highChair(ctx, x, y, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.fillStyle = '#F4D03F';
  ctx.beginPath(); ctx.moveTo(-90, 0); ctx.lineTo(-60, -330); ctx.moveTo(90, 0); ctx.lineTo(60, -330); ctx.stroke(); ctx.fillRect(-120, -360, 240, 30); ctx.strokeRect(-120, -360, 240, 30); ctx.restore(); }

// ------------------------------------------------------------------ the party (all times on the voiceover clock)
let RT = 0;   // raw voice clock, so idle motion never slows down during a time-stretched beat
const CAMS = { mo: { ...cam(-6.5, 31.5, 95, 1000), key: 'eur' }, gb: { ...cam(-2.5, 54.5, 120, 1060), key: 'eur' }, np: { ...cam(84, 28.3, 150, 1000), key: 'asia' }, atl: { ...cam(-35, 33, 11, 900), key: 'wide' }, ita: { ...cam(12.4, 43.0, 260, 860), key: 'ita' } };
const POS = { gb: 380, np: 545, ma: 715, us: 905, sm: 610 }, GW = 290;
const SMX = t => t > 28.39 ? lerp(DOOR.x + DOOR.w / 2, POS.sm, easeOut(clamp((t - 28.39) / 1.6))) : DOOR.x + DOOR.w / 2;
function guests(ctx, t, al) {
  const top = FLOOR - GW * 1.86;
  if (t > 7.74) { const [x, b] = enter(t, 7.74, POS.gb); person(ctx, 'gb', x, FLOOR + b, GW, { alpha: al, sq: 0.015 * Math.sin(RT * 4) }); ageBadge(ctx, POS.gb, top, '319', pop(t - 10.3) * al); sparkle(ctx, t, 7.74, 145, 1000); }
  if (t > 14.09) { const [x, b] = enter(t, 14.09, POS.np); person(ctx, 'np', x, FLOOR + b, GW, { alpha: al, sq: 0.015 * Math.sin(RT * 4 + 1) }); ageBadge(ctx, POS.np, top - 20, '258', pop(t - 16.6) * al); sparkle(ctx, t, 14.09, 145, 1000); }
  if (t > 19.77) { const [x, b] = enter(t, 19.77, POS.ma); person(ctx, 'ma', x, FLOOR + b, GW, { alpha: al, sq: 0.015 * Math.sin(RT * 4 + 2) }); ageBadge(ctx, POS.ma, top, '1,238', pop(t - 20.6) * al); sparkle(ctx, t, 19.77, 145, 1000); }
}
function america(ctx, t) {
  const u = clamp((t - 5.0) / 1.4), x = lerp(640, POS.us, easeIO(u)), w = lerp(380, 330, easeIO(u));
  if (t <= 41.19) { const sh = t > 39.2 ? lerp(1, 0.8, clamp((t - 39.2) / 1.8)) : 1; person(ctx, 'us_party', x, FLOOR, w * sh, { sq: 0.02 * Math.sin(RT * 5) }); ageBadge(ctx, x, FLOOR - w * sh * 1.9, '250', t < 5 ? pop(t - 1.02) : 1, '#FFFFFF'); }
  else { highChair(ctx, x, FLOOR, pop(t - 41.1)); person(ctx, 'us_baby', x, FLOOR - 330, 210, { k: pop(t - 41.19), sq: 0.03 * Math.sin(t * 7) }); ageBadge(ctx, x, FLOOR - 750, '250 👶', pop(t - 41.4), '#FFFFFF'); }
}
function sParty(ctx, t, extra, bg) {
  const M = worldM(t), kn = knock(t, 4.89) + knock(t, 42.27);
  ctx.save(); ctx.setTransform(M); room(ctx, t);
  let open = 0; for (const [a, b] of [[7.6, 9.2], [13.95, 15.2], [19.6, 21.0], [28.2, 30.0], [43.4, 60]]) if (t > a && t < b) open = Math.max(open, clamp((t - a) / 0.25) * clamp((b - t) / 0.4));
  ctx.save(); ctx.translate(kn, 0); door(ctx, t, open); ctx.restore(); if (bg) bg(ctx);
  cake(ctx, 400, 1080, 0.85, t, t < 6.6 ? 1 : popOut(6.9 - t));
  guests(ctx, t, t > 27.0 && t < 36.4 ? 0.5 : 1); america(ctx, t); if (extra) extra(ctx, M);
  ctx.restore(); return M;
}
function sIntro(ctx, t) {   // 0–7.18
  sParty(ctx, t); if (t < 7.3) confetti(ctx, t, 0);
  kinetic(ctx, 'AMERICA TURNED 250 🎂', 300, t < 4.7 ? 1 : popOut(4.9 - t), 92);
  if (t > 4.8) { chip(ctx, 'KNOCK KNOCK 🚪', 300, 470, win(t, 4.95, 7.1), { size: 44 }); kinetic(ctx, 'THE OLDER GUESTS…', 300, win(t, 5.41, 7.15), 88); }
}
function sBritain(ctx, t) {   // 7.18–13.76
  sParty(ctx, t, (g) => { if (t > 10.5) { person(g, 'franklin', 560, FLOOR, 240, { k: pop(t - 11.25) * popOut(13.7 - t), sq: 0.03 * Math.sin(t * 6) }); ageBadge(g, 560, FLOOR - 470, 'BORN 1706', pop(t - 11.67) * popOut(13.7 - t)); } });
  goldLabel(ctx, 'GREAT BRITAIN', W / 2, 250, 80, pop(t - 8.33) * popOut(10.6 - t));
  mapCard(ctx, 640, 470, 380, 280, CAMS.gb, pop(t - 8.4) * popOut(10.5 - t), g => { fillC(g, CAMS.gb, 'gbr', '#E0B43A', 0.9, '#FFF2B0'); });
  bigAge(ctx, t, 9.33, 0.8, 319, 10.45, 'YEARS · OFFICIALLY', 310);
  if (t > 10.5) { chip(ctx, 'GREAT BRITAIN: 1707', W / 2, 420, win(t, 12.2, 13.7), { size: 40, bg: '#012169', stroke: '#FFF' }); kinetic(ctx, 'OLDER THAN BRITAIN?!', 290, win(t, 12.52, 13.7), 88); }
}
function sNepal(ctx, t) {   // 13.76–19.66
  sParty(ctx, t, (g) => { if (t > 14.0 && t < 17.2) { const r = rnd(2); for (let i = 0; i < 34; i++) { const x = 330 + r() * 400, y = 560 + ((t - 14) * (80 + r() * 60) + r() * 700) % 700; g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.arc(x, y, 4 + r() * 6, 0, 7); g.fill(); } } });
  goldLabel(ctx, 'NEPAL', W / 2, 250, 84, pop(t - 14.09) * popOut(16.0 - t));
  mapCard(ctx, 640, 470, 380, 280, CAMS.np, pop(t - 14.2) * popOut(17.0 - t), g => { fillC(g, CAMS.np, 'npl', '#E0B43A', 0.95, '#FFF2B0'); });
  bigAge(ctx, t, 14.82, 0.8, 258, 15.95, 'YEARS OLD', 310);
  chip(ctx, '1768 · 8 YEARS BEFORE THE US', W / 2, 340, win(t, 16.0, 18.4), { size: 42, stroke: C.yellow });
  stamp(ctx, 'EARLY! 🏔️', W / 2, 340, t, 18.49, { size: 84, color: '#1E9E57', rot: -6, bg: 'rgba(255,255,255,0.92)', until: 19.6 });
}
function sMorocco(ctx, t) {   // 19.66–26.47
  if (t < 22.95) { sParty(ctx, t); goldLabel(ctx, 'MOROCCO', W / 2, 250, 84, pop(t - 19.8) * popOut(20.9 - t));
    if (t > 20.9) { dim(ctx, 0.55 * clamp((t - 20.94) / 0.3)); const k = pop(t - 20.94, 0.4); ctx.save(); ctx.translate(540, 760); ctx.rotate(-0.05 + 0.02 * Math.sin(t * 3)); ctx.scale(k, k);
      ctx.fillStyle = '#FFF6D8'; ctx.strokeStyle = C.ink; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-340, -240, 680, 480, 24); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#C1272D'; ctx.lineWidth = 6; ctx.strokeRect(-310, -210, 620, 420); ctx.restore();
      styledText(ctx, '1777', 540, 650, 130, { k, fill: '#C1272D', stroke: '#FFF6D8', shadow: 0, rot: -3 }); styledText(ctx, 'WELCOME TO\nTHE WORLD, USA!', 540, 840, 58, { k, fill: '#2B2B33', stroke: '#FFF6D8', shadow: 0, rot: -3 }); flagPin(ctx, 'mar', 810, 560, 42, k);
      if (t > 21.3) confetti(ctx, t, 21.3, 30); }
    return; }
  const c = { ...CAMS.atl, z: CAMS.atl.z * (1 + 0.04 * clamp((t - 23) / 3.5)) }; baseMap(ctx, c, 'wide');
  fillC(ctx, c, 'mar', '#E0B43A', 0.95, '#FFF2B0'); fillC(ctx, c, 'usal', '#6E8FB8', 0.8, '#CFE3FF');
  const A = P(c, -7, 32), B = P(c, -76, 39), u = clamp((t - 23.3) / 1.4);
  ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 9; ctx.shadowColor = C.yellow; ctx.shadowBlur = 16; ctx.beginPath(); for (let i = 0; i <= 40 * u; i++) { const v = i / 40, x = lerp(A[0], B[0], v), y = lerp(A[1], B[1], v) - Math.sin(Math.PI * v) * 220; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
  if (u > 0 && u < 1) emo(ctx, '✉️', lerp(A[0], B[0], u), lerp(A[1], B[1], u) - Math.sin(Math.PI * u) * 220, 76);
  flagPin(ctx, 'mar', A[0], A[1] + 70, 42, 1); flagPin(ctx, 'usa', B[0], B[1] + 70, 42, pop(t - 24.7)); goldLabel(ctx, 'MOROCCO', A[0], A[1] + 160, 56, 1); goldLabel(ctx, 'USA', B[0] - 40, B[1] - 60, 56, pop(t - 24.7));
  if (u >= 1) sparkle(ctx, t, 24.7, B[0], B[1]);
  chip(ctx, 'OFTEN CALLED THE 1ST TO RECOGNIZE THE US', 540, 330, pop(t - 23.65), { size: 32, stroke: C.yellow }); stamp(ctx, '1777', 540, 470, t, 23.1, { size: 84, color: '#C1272D', rot: -6, bg: 'rgba(255,255,255,0.92)' });
}
function sSanMarino(ctx, t) {   // 26.47–38.46
  if (t > 33.15 && t < 36.0) {   // cutaway: where it is, how small, how old
    const c = { ...CAMS.ita, z: CAMS.ita.z * (1 + 0.06 * clamp((t - 33.2) / 2.8)) }; baseMap(ctx, c, 'ita'); fillC(ctx, c, 'smr', '#5EB6E4', 1, '#E0F2FF');
    const [x, y] = P(c, 12.46, 43.94); ring(ctx, x, y, 44, t, C.yellow); flagPin(ctx, 'smr', x + 120, y - 100, 44, 1); goldLabel(ctx, 'SAN MARINO', x, y + 100, 60, 1); goldLabel(ctx, 'ITALY', ...P(c, 13.5, 42.2), 68, 1);
    emo(ctx, '🏰', x - 120, y - 110, 90, pop(t - 33.3));
    chip(ctx, '24 SQ MI · MANHATTAN: 34', 540, 300, win(t, 33.29, 34.45), { size: 44, stroke: C.yellow });
    if (t > 34.45) { chip(ctx, 'FOUNDED 301', 540, 300, pop(t - 34.51), { size: 48, stroke: C.yellow }); chip(ctx, 'ROME FELL IN 476', 540, 420, pop(t - 35.0), { size: 42, bg: '#7A1F1F', stroke: '#FFF' }); }
    return; }
  const dark = clamp((t - 27.0) / 0.5) * (1 - clamp((t - 36.0) / 0.4));
  const cols = g => { if (t < 29.4 || t > 33.2) return; [[460, 0], [610, 0.12], [760, 0.24]].forEach(([cx, d], i) => { const k = pop(t - 29.5 - d), fall = clamp((t - 31.7 - d * 0.5) / 0.6); if (k <= 0) return;
    g.save(); g.translate(cx, FLOOR); g.rotate((i - 1 || 1) * 0.9 * easeIn(fall)); g.globalAlpha = (1 - fall * 0.6) * 0.95; g.scale(k, k); g.fillStyle = '#E9DFC8'; g.strokeStyle = C.ink; g.lineWidth = 5;
    g.fillRect(-46, -560, 92, 560); g.strokeRect(-46, -560, 92, 560); g.fillRect(-66, -600, 132, 40); g.strokeRect(-66, -600, 132, 40); g.fillRect(-60, -24, 120, 24); g.strokeRect(-60, -24, 120, 24);
    g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 3; for (const fx of [-24, 0, 24]) { g.beginPath(); g.moveTo(fx, -560); g.lineTo(fx, -24); g.stroke(); }
    const cr = clamp((t - 30.4 - d) / 1.2); if (cr > 0) { g.strokeStyle = C.ink; g.lineWidth = 5; g.beginPath(); g.moveTo(-46, -420); for (let j = 1; j <= 6 * cr; j++) g.lineTo(-46 + j * 16, -420 + (j % 2 ? 40 : -10) + j * 18); g.stroke(); } g.restore(); });
    if (t > 29.5 && t < 31.7) styledText(g, 'ROME', 610, FLOOR - 320, 54, { k: pop(t - 29.6) * popOut(31.6 - t), fill: '#E9DFC8', stroke: C.ink }); };
  const M = sParty(ctx, t, (g, M) => { if (t > 30.3 && t < 33.2) [[POS.gb, 0], [POS.np, 0.1], [POS.ma, 0.2]].forEach(([gx, d]) => emo(g, '😱', gx, FLOOR - GW * 1.9, 80, pop(t - 30.4 - d))); }, cols);
  const sx = SMX(t), sp = M.transformPoint(new DOMPoint(t < 30 ? DOOR.x + DOOR.w / 2 : sx, 980));
  spot(ctx, 0.84 * dark, sp.x, sp.y, 560);
  if (t > 28.39) { const rv = clamp((t - 32.35) / 0.35); const draw = g => { g.setTransform(M); person(g, 'sm', sx, FLOOR, 360, { sq: 0.01 * Math.sin(t * 3) }); };
    if (rv < 1) silhouette(ctx, draw, rv); else { ctx.save(); draw(ctx); ctx.restore(); } }
  bigAge(ctx, t, 29.43, 2.2, 1725, 36.0, 'YEARS OLD');
  if (t > 32.35 && t < 33.2) { goldLabel(ctx, 'SAN MARINO', 540, 260, 84, pop(t - 32.4)); sparkle(ctx, t, 32.35, sp.x, sp.y - 150); }
  if (t > 36.4) { dim(ctx, 0.6 * clamp((t - 36.6) / 0.3)); const k = pop(t - 36.96, 0.4); ctx.save(); ctx.translate(540, 780); ctx.rotate(0.03); ctx.scale(k, k); ctx.fillStyle = '#F4EBD3'; ctx.strokeStyle = C.ink; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(-430, -270, 860, 540, 18); ctx.fill(); ctx.stroke(); ctx.restore();
    styledText(ctx, '"Although your dominion is small,\nyour State is… one of the most\nhonored in all history."', 540, 740, 46, { k, fill: '#2B2B33', stroke: '#F4EBD3', shadow: 0, font: 'Playfair Display', maxW: 800 });
    styledText(ctx, '— ABRAHAM LINCOLN, 1861', 540, 940, 36, { k, fill: '#7A1F1F', stroke: '#F4EBD3', shadow: 0 }); flagPin(ctx, 'usa', 900, 560, 40, k); }
}
function sBaby(ctx, t) {   // 38.46–42.09
  sParty(ctx, t, g => person(g, 'sm', POS.sm, FLOOR, 360, { sq: 0.01 * Math.sin(t * 3) }));
  kinetic(ctx, 'NOT THE OLD GUY…', 300, win(t, 39.17, 41.1), 88);
  stamp(ctx, "IT'S THE BABY 🍼", 540, 300, t, 41.19, { size: 88, color: '#3A86FF', rot: -6, bg: 'rgba(255,255,255,0.94)' });
}
function sAndorra(ctx, t) {   // 42.09–51.29
  const M = sParty(ctx, t, g => person(g, 'sm', POS.sm, FLOOR, 360, { sq: 0.01 * Math.sin(t * 3) }));
  if (t > 43.55) { const cx = DOOR.x + DOOR.w / 2; silhouette(ctx, g => { g.setTransform(M); person(g, 'ad_bishop', cx - 45, FLOOR, 200); person(g, 'ad_pres', cx + 50, FLOOR, 200); }, 0);
    const q = M.transformPoint(new DOMPoint(cx, 520)); styledText(ctx, '?', q.x, q.y, 140, { k: pop(t - 43.6), fill: C.yellow, stroke: C.goldDark }); }
  chip(ctx, 'THE STRANGEST GUEST…', 540, 320, win(t, 42.32, 44.4), { size: 48 });
  if (t > 44.4) { chip(ctx, '⛰️ MOUNTAIN COUNTRY · 700+ YEARS', 540, 320, win(t, 44.49, 45.6), { size: 42 });
    if (t > 45.6) { emo(ctx, '👑', 420, 320, 120, pop(t - 45.72)); emo(ctx, '👑', 660, 320, 120, pop(t - 45.97)); chip(ctx, '2 PRINCES', 540, 450, win(t, 45.9, 47.3), { size: 46 }); }
    if (t > 47.3) { flagPin(ctx, 'fra', 660, 450, 52, pop(t - 47.49)); chip(ctx, '= PRESIDENT OF FRANCE', 540, 570, pop(t - 47.98), { size: 46, bg: '#0055A4', stroke: '#FFF' }); } }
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
const REMAP = [[0, 0], [2.83, 4.89], [3.42, 5.41], [5.54, 7.29], [6.01, 7.74], [6.61, 8.33], [8.11, 9.33], [10.06, 11.25], [11.53, 12.72], [12.93, 14.09], [13.58, 14.82], [14.83, 16.01], [17.47, 18.49],
  [19.19, 19.77], [20.0, 20.55], [23.12, 20.94], [23.59, 21.39], [25.26, 23.10], [27.54, 25.69], [28.71, 27.07], [30.06, 28.39], [31.24, 29.43], [34.24, 32.35], [35.31, 33.29], [36.69, 34.51], [39.29, 36.96],
  [40.90, 38.57], [43.46, 41.19], [44.59, 42.32], [45.77, 43.55], [46.69, 44.54], [49.90, 45.72], [50.17, 45.97], [51.77, 47.49], [52.25, 48.06], [55.44, 51.29]];
function storyT(t) { for (let i = 1; i < REMAP.length; i++) { const [a0, b0] = REMAP[i - 1], [a1, b1] = REMAP[i]; if (t <= a1) return b0 + (b1 - b0) * clamp((t - a0) / (a1 - a0)); } return t - 55.44 + 51.29; }
const QUESTION = "WHICH COUNTRY'S REAL AGE\nSURPRISED YOU? 👇";
const CAPTIONS = [
  [0.0, 2.75, 'America threw a 250th birthday party'], [2.75, 5.35, 'until much older countries crashed it'],
  [5.5, 7.45, 'First: Great Britain'], [7.45, 9.35, 'officially only 319'], [9.35, 12.45, 'Ben Franklin was born a year before it'],
  [12.65, 14.75, 'Then Nepal: 258'], [14.75, 16.7, 'founded 8 years before America'], [16.7, 18.5, 'and it still beat it to the party'],
  [18.7, 20.0, 'Next, Morocco'], [20.0, 22.75, 'its first kingdom: over 1,200 years old'], [22.75, 25.15, 'holding a card from 1777'], [25.2, 28.1, 'often called the first to recognize America'],
  [28.3, 29.95, 'Then the room goes quiet'], [29.95, 34.15, 'a guest walks in… 1,725 years old'], [34.15, 35.25, 'San Marino'], [35.25, 36.6, 'about the size of Manhattan'], [36.6, 38.2, 'older than the fall of Rome'], [38.2, 40.7, 'with a thank-you letter from Lincoln'],
  [40.85, 43.15, "America isn't the old guy here"], [43.15, 44.3, "it's the baby"],
  [44.4, 46.55, 'The strangest guest is still outside'], [46.55, 48.9, 'a mountain country over 700 years old'], [48.9, 50.85, 'that survived with two princes'], [50.85, 52.4, 'one is the President of France'],
];
const CAP_Y = 1440;
function drawText(ctx, t) { for (const [t0, t1, txt] of CAPTIONS) { const k = t0 === 0 ? (t < t1 ? 1 : 0) * popOut(t1 - t, 0.18) : win(t, t0, t1, .22, .16); if (k > 0) styledText(ctx, txt, W / 2, CAP_Y, CAPTION.size, { k, shadow: CAPTION.shadow, maxW: 960 }); } }
function vignette(ctx) { const g = ctx.createRadialGradient(W / 2, H * .45, H * .35, W / 2, H * .5, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.42)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function renderAt(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  RT = t; const st = storyT(t); scene(ctx, st); vignette(ctx); if (st < QT) drawText(ctx, t);
  if (t > 20.0 && t < 23.0) mapCard(ctx, 640, 470, 380, 280, CAMS.mo, pop(t - 20.1) * popOut(22.95 - t), g => { fillC(g, CAMS.mo, 'mar', '#E0B43A', 0.95, '#FFF2B0'); });
  bigAge(ctx, t, 21.1, 0.9, 1238, 22.8, 'YEARS OLD', 310);
  if (st > QT) { const y = st < END ? 1440 : lerp(1440, 830, easeIO((st - END) / 0.45)); styledText(ctx, QUESTION, W / 2, y, 54, { k: pop(st - QT), fill: C.yellow, stroke: C.goldDark, rot: -2, maxW: 1000 }); }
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
