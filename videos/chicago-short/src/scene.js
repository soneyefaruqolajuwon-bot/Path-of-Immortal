
// ================================================================== oil-curse kit
const ISO_FLAG = {
  usa: (g, x, y, w, h) => { for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? '#FFFFFF' : '#B22234'; g.fillRect(x, y + i * h / 13, w, h / 13 + 0.5); } g.fillStyle = '#3C3B6E'; g.fillRect(x, y, w * 0.42, h * 7 / 13); },
  chi: (g, x, y, w, h) => { g.fillStyle = '#FFF'; g.fillRect(x, y, w, h); g.fillStyle = '#41B6E6'; g.fillRect(x, y + h * 0.19, w, h * 0.14); g.fillRect(x, y + h * 0.67, w, h * 0.14); g.fillStyle = '#E4002B'; for (let i = 0; i < 4; i++) { const cx = x + w * (0.2 + i * 0.2), cy = y + h * 0.5, r = h * 0.1; g.beginPath(); for (let j = 0; j < 12; j++) { const rr = j % 2 ? r * 0.5 : r, a = Math.PI / 6 * j - Math.PI / 2; g.lineTo(cx + rr * Math.cos(a), cy + rr * Math.sin(a)); } g.closePath(); g.fill(); } },
  mo: (g, x, y, w, h) => { ['#BF0A30', '#FFFFFF', '#002868'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x, y + i * h / 3, w, h / 3 + 0.5); }); g.fillStyle = '#F4F1EA'; g.beginPath(); g.arc(x + w / 2, y + h / 2, h * 0.17, 0, 7); g.fill(); },
  il: (g, x, y, w, h) => { g.fillStyle = '#FFF'; g.fillRect(x, y, w, h); g.fillStyle = '#1F3B73'; g.beginPath(); g.arc(x + w / 2, y + h / 2, h * 0.24, 0, 7); g.fill(); },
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

// ------------------------------------------------------------------ Chicago kit
const MOUTH = [-87.607, 41.889], CRIB = [-87.567, 41.906], STL = [-90.19, 38.63];
const RIVER = [[-87.607, 41.889], [-87.628, 41.888], [-87.638, 41.887], [-87.637, 41.87], [-87.64, 41.852], [-87.66, 41.842]];   // mouth -> South Branch
const CANAL = [[-87.66, 41.842], [-87.70, 41.822], [-87.80, 41.78], [-87.90, 41.722], [-88.00, 41.652], [-88.06, 41.59], [-88.08, 41.52], [-88.2, 41.4]];
function pts(c, line) { return line.map(p => P(c, ...p)); }
function flat(c, arr) { const o = []; for (let i = 0; i < arr.length; i += 2) o.push(P(c, arr[i], arr[i + 1])); return o; }
function polyline(ctx, P2, col, w, k = 1, dash) { if (k <= 0 || P2.length < 2) return; const n = Math.max(2, Math.floor(P2.length * clamp(k))); ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = col; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash); ctx.beginPath(); for (let i = 0; i < n; i++) i ? ctx.lineTo(...P2[i]) : ctx.moveTo(...P2[i]); ctx.stroke(); ctx.restore(); }
function flow(ctx, P2, t, dir, col = '#FFFFFF', sz = 14, gap = 70) {   // chevrons travelling along a polyline (dir +1: start->end)
  let L = 0; const seg = []; for (let i = 1; i < P2.length; i++) { const d = Math.hypot(P2[i][0] - P2[i - 1][0], P2[i][1] - P2[i - 1][1]); seg.push([L, d, P2[i - 1], P2[i]]); L += d; }
  const off = ((t * 90 * dir) % gap + gap) % gap;
  for (let s = off; s < L; s += gap) { const at = dir > 0 ? s : L - s; const sg = seg.find(q => at >= q[0] && at <= q[0] + q[1]); if (!sg) continue; const u = (at - sg[0]) / sg[1], x = lerp(sg[2][0], sg[3][0], u), y = lerp(sg[2][1], sg[3][1], u); let a = Math.atan2(sg[3][1] - sg[2][1], sg[3][0] - sg[2][0]); if (dir < 0) a += Math.PI;
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-sz * 0.6, -sz); ctx.lineTo(sz * 0.4, 0); ctx.lineTo(-sz * 0.6, sz); ctx.stroke(); ctx.restore(); } }
function plume(ctx, x, y, r, a) { if (r <= 0) return; ctx.save(); const g = ctx.createRadialGradient(x, y, r * 0.1, x, y, r); g.addColorStop(0, `rgba(110,80,40,${0.85 * a})`); g.addColorStop(0.6, `rgba(120,95,50,${0.55 * a})`); g.addColorStop(1, 'rgba(120,95,50,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.8, 0, 0, 7); ctx.fill(); ctx.restore(); }
function crib(ctx, x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#B5523B'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, 34, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#E9DFC8'; ctx.fillRect(-16, -50, 32, 30); ctx.strokeRect(-16, -50, 32, 30); ctx.beginPath(); ctx.moveTo(-22, -50); ctx.lineTo(0, -70); ctx.lineTo(22, -50); ctx.closePath(); ctx.fillStyle = '#7A1F1F'; ctx.fill(); ctx.stroke(); ctx.restore(); }
function court(ctx, x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#EDE6D6'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-330, -200); ctx.lineTo(0, -330); ctx.lineTo(330, -200); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillRect(-310, -200, 620, 40); ctx.strokeRect(-310, -200, 620, 40); for (let i = 0; i < 6; i++) { ctx.fillRect(-280 + i * 108, -160, 50, 300); ctx.strokeRect(-280 + i * 108, -160, 50, 300); } ctx.fillRect(-340, 140, 680, 40); ctx.strokeRect(-340, 140, 680, 40);
  setFont(ctx, 'Montserrat', 34); ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('SUPREME COURT', 0, -232); ctx.restore(); }
function skyline(ctx, base, t, col = '#22303C') { const r = rnd(21); ctx.save(); ctx.fillStyle = col; let x = -20; while (x < W + 20) { const w = 60 + r() * 90, h = 160 + r() * 420; ctx.fillRect(x, base - h, w, h); ctx.fillStyle = 'rgba(255,220,140,0.55)'; for (let yy = base - h + 20; yy < base - 20; yy += 34) for (let xx = x + 12; xx < x + w - 12; xx += 26) if (r() > 0.45) ctx.fillRect(xx, yy, 10, 14); ctx.fillStyle = col; x += w + 8; }
  ctx.fillRect(700, base - 760, 110, 760); ctx.fillRect(735, base - 860, 10, 100); ctx.fillRect(765, base - 860, 10, 100); ctx.restore(); }
function hillScene(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#9ED5EA'); g.addColorStop(1, '#E9F4F7'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#FFF2C8'; ctx.beginPath(); ctx.arc(860, 300, 90, 0, 7); ctx.fill();
  ctx.fillStyle = '#8A855C'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-20, 1500); ctx.lineTo(-20, 520); ctx.quadraticCurveTo(160, 420, 300, 560); ctx.quadraticCurveTo(520, 760, 700, 1080); ctx.quadraticCurveTo(820, 1260, 1100, 1300); ctx.lineTo(1100, 1500); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#1E4D5C'; ctx.fillRect(0, 1340, W, H - 1340); ctx.fillStyle = 'rgba(255,255,255,0.5)'; for (let i = 0; i < 9; i++) { const x = ((i * 140 + t * 40) % 1200) - 60; ctx.fillRect(x, 1380 + (i % 3) * 50, 70, 6); }
  const R = [[80, 520], [220, 600], [330, 760], [470, 900], [560, 1060], [700, 1200], [880, 1330]];
  polyline(ctx, R, '#3A86FF', 26); flow(ctx, R, t, 1, '#FFFFFF', 12, 60);
  mountains(ctx, 140, 520, 1.0); }
function mountains(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const [dx, hh, ww] of [[-60, 180, 170], [70, 240, 200]]) { ctx.fillStyle = '#6E6A58'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(dx - ww / 2, 0); ctx.lineTo(dx, -hh); ctx.lineTo(dx + ww / 2, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.moveTo(dx - ww * 0.15, -hh * 0.7); ctx.lineTo(dx, -hh); ctx.lineTo(dx + ww * 0.15, -hh * 0.7); ctx.closePath(); ctx.fill(); } ctx.restore(); }
function cityMap(ctx, c, t) { baseMap(ctx, c, 'chi'); }
// ------------------------------------------------------------------ scenes (voiceover clock)
const CHI = cam(-87.635, 41.866, 9000, 820), REG = cam(-88.9, 40.3, 210, 760);
function sHill(ctx, t) {   // 0–3.99
  hillScene(ctx, t); kinetic(ctx, 'EVERY RIVER FLOWS DOWNHILL', 300, t < 3.7 ? 1 : popOut(3.95 - t), 80);
  chip(ctx, '…TOWARD THE SEA 🌊', 540, 430, win(t, 2.83, 3.95), { size: 44 });
}
function sBack(ctx, t) {   // 3.99–7.8
  const c = { ...CHI, z: CHI.z * (1 + 0.04 * clamp((t - 4) / 4)) }; cityMap(ctx, c, t);
  const R = pts(c, RIVER); polyline(ctx, R, '#3A86FF', 22); flow(ctx, R, t, 1, '#FFF');
  goldLabel(ctx, 'CHICAGO RIVER', ...P(c, -87.655, 41.879), 46, pop(t - 4.16)); goldLabel(ctx, 'LAKE MICHIGAN', ...P(c, -87.598, 41.862), 44, 1);
  stamp(ctx, 'BACKWARDS!', 540, 300, t, 5.32, { size: 96, rot: -6, bg: 'rgba(255,255,255,0.94)' });
  person(ctx, 'chi_eng', 780, 1300, 330, { k: pop(t - 6.25), sq: 0.02 * Math.sin(t * 5) }); chip(ctx, 'CHICAGO DID IT ON PURPOSE', 640, 450, pop(t - 6.81), { size: 40, stroke: C.yellow });
}
function sSewage(ctx, t) {   // 7.8–16.32 (the 1800s: the river still flows into the lake)
  const c = { ...CHI, z: CHI.z * 1.05 }; cityMap(ctx, c, t);
  ctx.save(); ctx.globalAlpha = 0.25; ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = '#C9A46A'; ctx.fillRect(0, 0, W, H); ctx.restore();
  const R = pts(c, RIVER).reverse(); polyline(ctx, R, '#7A6A3A', 22); flow(ctx, R, t, 1, '#FFF');
  stamp(ctx, '1800s', 540, 260, t, 8.1, { size: 100, color: '#7A1F1F', rot: -6, bg: 'rgba(255,255,255,0.92)' });
  [[-87.637, 41.866], [-87.64, 41.85], [-87.63, 41.888], [-87.655, 41.843]].forEach(([lo, la], i) => emo(ctx, '🚽', ...P(c, lo, la), 60, pop(t - 9.27 - i * 0.12)));
  const [mx, my] = P(c, ...MOUTH); plume(ctx, mx + 40, my + 10, 260 * clamp((t - 12.27) / 2.5), 1);
  goldLabel(ctx, 'LAKE MICHIGAN', ...P(c, -87.606, 41.845), 44, pop(t - 13.1));
  chip(ctx, 'THE CITY’S DRINKING WATER 🚰', 540, 420, pop(t - 14.08), { size: 40, stroke: C.yellow });
  ['cust0', 'cust1', 'cust2'].forEach((nm, i) => { person(ctx, nm, 220 + i * 180, 1320, 200, { k: pop(t - 15.2 - i * 0.1) }); emo(ctx, '🥛', 280 + i * 180, 1110, 46, pop(t - 15.4 - i * 0.1)); });
}
function sCrib(ctx, t) {   // 16.32–24.99
  const c = cam(-87.595, 41.893, 6500, 820); cityMap(ctx, c, t);
  const R = pts(c, RIVER).reverse(); polyline(ctx, R, '#7A6A3A', 26); flow(ctx, R, t, 1, '#FFF');
  const [mx, my] = P(c, ...MOUTH), [cx, cy] = P(c, ...CRIB), pk = clamp((t - 17.67) / 0.8);
  if (pk > 0) { ctx.save(); ctx.strokeStyle = '#B0BEC5'; ctx.lineWidth = 14; ctx.setLineDash([24, 12]); ctx.beginPath(); ctx.moveTo(mx + 20, my - 40); ctx.lineTo(lerp(mx + 20, cx, pk), lerp(my - 40, cy, pk)); ctx.stroke(); ctx.restore(); }
  crib(ctx, cx, cy, 1.4, pop(t - 18.4)); odometer(ctx, t, 18.02, 0.8, 0, 2, v => `${v.toFixed(1)} MILES OUT`, 540, 300, 84, { k: popOut(21.9 - t) });
  plume(ctx, lerp(mx + 40, cx - 20, clamp((t - 20.72) / 1.2)), lerp(my + 10, cy + 10, clamp((t - 20.72) / 1.2)), 200 + 160 * clamp((t - 16.4) / 6), 1);
  if (t > 20.6) chip(ctx, 'THE SEWAGE FOLLOWED', 540, 430, win(t, 20.66, 21.9), { size: 42, bg: '#7A4A1A', stroke: '#FFF' });
  if (t > 21.9) { [0, 1, 2, 3, 4].forEach(i => emo(ctx, '🦠', cx - 160 + i * 80, cy + 140 + Math.sin(t * 4 + i) * 16, 60, pop(t - 22.0 - i * 0.08))); stamp(ctx, 'TYPHOID', 540, 300, t, 22.0, { size: 96, rot: -6, bg: 'rgba(255,255,255,0.94)' });
    ['SUMMER 1885', 'SUMMER 1891', 'SUMMER 1892'].forEach((s, i) => chip(ctx, s, 540, 440 + i * 80, pop(t - 23.44 - i * 0.25), { size: 34 })); }
}
function sCanal(ctx, t) {   // 24.99–34.99
  const u = clamp((t - 32.2) / 1.4), c0 = cam(-87.82, 41.74, 2600, 800), c = camMix(c0, REG, u); baseMap(ctx, c, u > 0.3 ? 'land' : 'chi');
  fillC(ctx, c, 'il', '#8FA06A', 0.35 * u);
  const back = t > 30.85, R = pts(c, RIVER), K = pts(c, CANAL), ILR = (GEO.riv.illinois || []).map(a => flat(c, a));
  polyline(ctx, R, '#3A86FF', 18); polyline(ctx, K, '#2A9D8F', 16, clamp((t - 28.27) / 1.4)); flow(ctx, R, t, back ? -1 : 1, '#FFF', 12);
  if (back) flow(ctx, K, t, 1, '#FFF', 12);
  for (const L of ILR) { polyline(ctx, L, '#3A86FF', 10, u); if (u > 0.6) flow(ctx, L, t, -1, '#FFF', 10, 60); }
  for (const L of (GEO.riv.mississippi || []).map(a => flat(c, a))) polyline(ctx, L, '#3A86FF', 12, u);
  odometer(ctx, t, 28.63, 1.0, 0, 28, v => `${Math.round(v)} MILES OF CANAL`, 540, 300, 76, { k: popOut(30.8 - t) });
  if (t < 32.4) { person(ctx, 'worker', 220, 1320, 260, { k: pop(t - 27.7), sq: 0.03 * Math.sin(t * 8) }); person(ctx, 'worker', 420, 1320, 240, { k: pop(t - 27.85), sq: 0.03 * Math.sin(t * 8 + 1) }); person(ctx, 'chi_eng', 820, 1320, 280, { k: pop(t - 25.21) }); }
  kinetic(ctx, 'TIP THE RIVER BACKWARD', 300, win(t, 30.85, 32.3), 76);
  if (u > 0.5) { goldLabel(ctx, 'ILLINOIS', ...P(c, -89.2, 40.0), 60, u); goldLabel(ctx, 'MISSISSIPPI', ...P(c, -90.75, 38.75), 46, pop(t - 33.95)); const [x, y] = P(c, -87.65, 41.85); ring(ctx, x, y, 22, t, C.yellow); chip(ctx, 'CHICAGO', x - 20, y - 50, 1, { size: 28 }); }
}
function sStl(ctx, t) {   // 34.99–40.34
  const c = { ...REG, z: REG.z * (1 + 0.04 * clamp((t - 35) / 5)) }; baseMap(ctx, c, 'land'); fillC(ctx, c, 'il', '#8FA06A', 0.35); fillC(ctx, c, 'mo', '#C0392B', 0.5 * clamp((t - 37.39) / 0.4), '#FF8A8A');
  for (const L of (GEO.riv.illinois || []).map(a => flat(c, a))) { polyline(ctx, L, '#7A6A3A', 10); flow(ctx, L, t, -1, '#FFF', 10, 60); }
  const ML = (GEO.riv.mississippi || []).map(a => flat(c, a)); for (const L of ML) polyline(ctx, L, '#3A86FF', 12);
  polyline(ctx, pts(c, CANAL), '#2A9D8F', 10);
  const [x, y] = P(c, -87.65, 41.85); ring(ctx, x, y, 22, t, C.yellow); chip(ctx, 'CHICAGO', x - 20, y - 50, 1, { size: 28 });
  const [sx, sy] = P(c, ...STL); ring(ctx, sx, sy, 30, t, '#FF5A5F'); goldLabel(ctx, 'ST. LOUIS', sx - 60, sy + 70, 56, pop(t - 37.39)); flagPin(ctx, 'mo', sx - 160, sy - 20, 36, pop(t - 37.6));
  chip(ctx, 'THERE WAS ONE PROBLEM…', 540, 300, win(t, 35.2, 36.4), { size: 44 }); chip(ctx, '⬇️ DOWNSTREAM', 540, 300, win(t, 36.49, 38.3), { size: 44, stroke: C.yellow });
  person(ctx, 'mo_lawyer', 820, 1320, 300, { k: pop(t - 38.67) }); stamp(ctx, 'LAWYERS ⚖️', 540, 300, t, 39.35, { size: 84, rot: -6, bg: 'rgba(255,255,255,0.94)' });
}
function sNight(ctx, t) {   // 40.34–49.97
  const c = cam(-87.66, 41.85, 6500, 820); cityMap(ctx, c, t);
  const R = pts(c, RIVER), K = pts(c, CANAL), open = t > 44.62, back = t > 45.78;
  polyline(ctx, R, '#3A86FF', 24); polyline(ctx, K, '#2A9D8F', 22); flow(ctx, R, t, back ? -1 : 1, '#FFF', 14); if (open) flow(ctx, K, t, 1, '#FFF', 14);
  const [dx, dy] = K[0]; if (!open || t < 45.2) { ctx.save(); ctx.translate(dx - 30, dy + 10); ctx.rotate(-0.4); ctx.scale(1, open ? 1 - clamp((t - 44.62) / 0.5) : 1); ctx.fillStyle = '#6B3A1A'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(-14, -50, 28, 100); ctx.strokeRect(-14, -50, 28, 100); ctx.restore(); }
  if (t > 44.5 && t < 45.6) puff(ctx, dx - 30, dy, 120, clamp((t - 44.62) / 0.8), 4);
  ctx.save(); ctx.globalAlpha = 0.55; ctx.fillStyle = '#0B1530'; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.fillStyle = '#FFF6D0'; ctx.beginPath(); ctx.arc(880, 220, 60, 0, 7); ctx.fill(); ctx.fillStyle = '#0B1530'; ctx.beginPath(); ctx.arc(905, 205, 52, 0, 7); ctx.fill();
  stamp(ctx, 'JANUARY 1900', 540, 300, t, 40.7, { size: 84, color: '#7A1F1F', rot: -6, bg: 'rgba(255,255,255,0.94)', until: 44.4 }); chip(ctx, 'BEFORE ANY JUDGE COULD STOP THEM', 540, 430, win(t, 41.95, 44.4), { size: 36 });
  chip(ctx, 'THE CANAL OPENS 🌊', 540, 300, win(t, 44.62, 45.7), { size: 48, stroke: C.yellow });
  chip(ctx, 'FLOWING ONE WAY SINCE THE ICE AGE…', 540, 300, win(t, 46.52, 48.8), { size: 34 }); kinetic(ctx, '…TURNED AROUND ↩️', 300, pop(t - 48.85), 84);
  goldLabel(ctx, 'LAKE MICHIGAN', ...P(c, -87.60, 41.83), 44, 1);
}
function sCourt(ctx, t) {   // 49.97–55.09
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#F3E6C8'); g.addColorStop(1, '#D8C29A'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  court(ctx, 540, 760, 1.15, pop(t - 50.1, 0.4)); person(ctx, 'mo_angry', 200, 1320, 260, { k: pop(t - 50.08) }); person(ctx, 'judge', 540, 1320, 270, { k: pop(t - 51.55) }); person(ctx, 'chi_eng', 880, 1320, 260, { k: pop(t - 50.4) });
  flagPin(ctx, 'mo', 200, 830, 34, pop(t - 50.1)); flagPin(ctx, 'chi', 880, 830, 34, pop(t - 50.4));
  chip(ctx, 'MISSOURI v. ILLINOIS', 540, 260, pop(t - 50.48), { size: 44 }); stamp(ctx, '1906', 540, 380, t, 52.72, { size: 90, color: '#7A1F1F', rot: -6, bg: 'rgba(255,255,255,0.94)', until: 53.7 });
  stamp(ctx, 'CHICAGO WINS', 540, 380, t, 53.78, { size: 90, color: '#1E9E57', rot: -6, bg: 'rgba(255,255,255,0.94)' });
}
function sGreen(ctx, t) {   // 55.09–64.18
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#7FC4E0'); g.addColorStop(1, '#D9EEF5'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  skyline(ctx, 1040, t); const gk = clamp((t - 60.83) / 0.8);
  ctx.fillStyle = gk > 0 ? `rgb(${Math.round(lerp(58, 30, gk))},${Math.round(lerp(134, 190, gk))},${Math.round(lerp(255, 80, gk))})` : '#3A86FF'; ctx.fillRect(0, 1040, W, 360);
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 5; for (let i = 0; i < 10; i++) { const x = ((i * 130 - t * 60) % 1300 + 1300) % 1300 - 100; ctx.beginPath(); ctx.moveTo(x, 1100 + (i % 3) * 90); ctx.lineTo(x + 60, 1100 + (i % 3) * 90); ctx.stroke(); }
  ctx.fillStyle = '#5A5F66'; ctx.fillRect(0, 1400, W, 520);
  person(ctx, 'chi_happy', 760, 1480, 300, { k: pop(t - 55.71), sq: 0.03 * Math.sin(t * 6) }); flagPin(ctx, 'chi', 200, 980, 40, 1);
  kinetic(ctx, 'EVERY ST. PATRICK’S DAY ☘️', 300, win(t, 59.4, 61.85), 72);
  if (gk > 0) { const r = rnd(4); for (let i = 0; i < 16; i++) emo(ctx, '☘️', 80 + r() * 920, 1060 + r() * 300 + Math.sin(t * 3 + i) * 10, 50, gk); }
  stamp(ctx, 'BACKWARDS… AND GREEN', 540, 430, t, 61.15, { size: 60, color: '#1E9E57', rot: -5, bg: 'rgba(255,255,255,0.94)' });
}
// ------------------------------------------------------------------ storyboard
const END = 61.9, QT = 60.0;
const CUTS = [3.99, 7.8, 16.32, 24.99, 34.99, 40.34, 49.97, 55.09];
function scene(ctx, t) {
  if (t < 3.99) sHill(ctx, t); else if (t < 7.8) sBack(ctx, t); else if (t < 16.32) sSewage(ctx, t); else if (t < 24.99) sCrib(ctx, t); else if (t < 34.99) sCanal(ctx, t);
  else if (t < 40.34) sStl(ctx, t); else if (t < 49.97) sNight(ctx, t); else if (t < 55.09) sCourt(ctx, t); else sGreen(ctx, t);
  for (const tc of CUTS) { const d = t - tc; if (d > -0.12 && d < 0.12) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(d) / 0.12; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  flash(ctx, clamp((t - 5.32) / 0.3)); flash(ctx, clamp((t - 44.62) / 0.3)); flash(ctx, clamp((t - 53.78) / 0.3)); flash(ctx, clamp((t - 60.83) / 0.3), '#C8FFC8');
  if (t > END) { const kc = clamp((t - END) / 0.3); dim(ctx, 0.85 * kc); title(ctx, 'THE BACKWARDS\nRIVER', 470, pop(t - END - 0.05), 116);
    if (window.TIKTOK) { const kc2 = pop(t - END - 0.2); chip(ctx, 'MORE MAP STORIES ON YOUTUBE', W / 2, 1180, kc2, { size: 44 }); styledText(ctx, 'SEARCH: MAPHELD', W / 2, 1290, 64, { k: kc2 * (1 + 0.04 * Math.sin(t * 8)), fill: C.yellow, stroke: C.goldDark, rot: -2 }); }
    else { person(ctx, 'chi_happy', 360, 1320, 260, { k: pop(t - END - 0.25) }); person(ctx, 'mo_angry', 720, 1320, 250, { k: pop(t - END - 0.35) }); } }
}
const QUESTION = 'WOULD YOU HAVE\nSUED CHICAGO? 👇';
const CAPTIONS = [
  [0.0, 2.8, 'Every river flows downhill'], [2.8, 3.95, 'toward the sea'],
  [4.05, 5.95, 'The Chicago River flows the other way'], [5.95, 7.75, 'because Chicago MADE it'],
  [7.85, 8.95, 'In the 1800s'], [8.95, 11.7, 'every toilet drained into that river'], [11.7, 13.95, 'which drained into Lake Michigan'], [13.95, 16.25, 'the lake the city drank from'],
  [16.4, 19.7, 'The city pushed its water pipes 2 miles out'], [19.7, 20.6, "It didn't matter"], [20.6, 21.9, 'the sewage followed'], [21.9, 24.9, 'Typhoid came back, summer after summer'],
  [25.05, 27.6, 'So Chicago decided to beat its own river'], [27.6, 30.2, 'Workers dug a 28-mile canal'], [30.2, 32.3, 'deep enough to tip the river backward'], [32.3, 34.9, 'away from the lake, toward the Mississippi'],
  [35.05, 36.4, 'There was just one problem'], [36.4, 38.3, 'Downstream was St. Louis'], [38.3, 40.25, 'and St. Louis had lawyers'],
  [40.4, 41.9, 'So in January 1900'], [41.9, 43.5, 'before any judge could stop them'], [43.5, 45.7, 'Chicago quietly opened the canal'], [45.7, 48.8, 'A river that flowed one way since the Ice Age'], [48.8, 49.9, 'turned around'],
  [50.03, 52.45, 'Missouri sued, all the way to the Supreme Court'], [52.45, 53.7, 'And in 1906…'], [53.7, 55.0, 'Chicago won'],
  [55.15, 57.3, 'Today the city celebrates its backwards river'], [57.3, 59.3, 'the only way Chicago knows how'], [59.3, 60.0, 'Every St. Patrick’s Day'],
];
const CAP_Y = 1440;
function drawText(ctx, t) { for (const [t0, t1, txt] of CAPTIONS) { const k = t0 === 0 ? (t < t1 ? 1 : 0) * popOut(t1 - t, 0.18) : win(t, t0, t1, .22, .16); if (k > 0) styledText(ctx, txt, W / 2, CAP_Y, CAPTION.size, { k, shadow: CAPTION.shadow, maxW: 960 }); } }
function vignette(ctx) { const g = ctx.createRadialGradient(W / 2, H * .45, H * .35, W / 2, H * .5, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.42)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function renderAt(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  scene(ctx, t); vignette(ctx); if (t < QT) drawText(ctx, t);
  if (t > QT) { const y = t < END ? 1440 : lerp(1440, 830, easeIO((t - END) / 0.45)); styledText(ctx, QUESTION, W / 2, y, 58, { k: pop(t - QT), fill: C.yellow, stroke: C.goldDark, rot: -2, maxW: 1000 }); }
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
