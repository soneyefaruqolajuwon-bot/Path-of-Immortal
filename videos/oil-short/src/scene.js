
// ================================================================== oil-curse kit
const ISO_FLAG = {
  sgp: (g, x, y, w, h) => { g.fillStyle = '#EF3340'; g.fillRect(x, y, w, h / 2); g.fillStyle = '#FFF'; g.fillRect(x, y + h / 2, w, h / 2); const cx = x + w * 0.3, cy = y + h * 0.25, r = h * 0.17; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); g.fillStyle = '#EF3340'; g.beginPath(); g.arc(cx + r * 0.35, cy, r * 0.85, 0, 7); g.fill(); },
  mys: (g, x, y, w, h) => { for (let i = 0; i < 14; i++) { g.fillStyle = i % 2 ? '#FFF' : '#CC0001'; g.fillRect(x, y + i * h / 14, w, h / 14 + 0.5); } g.fillStyle = '#010066'; g.fillRect(x, y, w * 0.5, h * 0.57); g.fillStyle = '#FFCC00'; g.beginPath(); g.arc(x + w * 0.17, y + h * 0.28, h * 0.22, 0, 7); g.fill(); g.fillStyle = '#010066'; g.beginPath(); g.arc(x + w * 0.21, y + h * 0.28, h * 0.18, 0, 7); g.fill(); g.fillStyle = '#FFCC00'; starPath(g, x + w * 0.36, y + h * 0.28, h * 0.14); g.fill(); },
  ven: (g, x, y, w, h) => { ['#FFCC00', '#00247D', '#CF142B'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x, y + i * h / 3, w, h / 3 + 0.5); }); },
  usa: (g, x, y, w, h) => { for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? '#FFFFFF' : '#B22234'; g.fillRect(x, y + i * h / 13, w, h / 13 + 0.5); } g.fillStyle = '#3C3B6E'; g.fillRect(x, y, w * 0.42, h * 7 / 13); },
  bwa: (g, x, y, w, h) => { g.fillStyle = '#75AADB'; g.fillRect(x, y, w, h); g.fillStyle = '#FFF'; g.fillRect(x, y + h * 0.375, w, h * 0.25); g.fillStyle = '#000'; g.fillRect(x, y + h * 0.42, w, h * 0.16); },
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

// ------------------------------------------------------------------ scenes
const CAM = { sea: cam(103.4, 2.0, 165, 860), car: cam(-74, 17.5, 40, 880), ven: cam(-66, 7.5, 95, 880), afr: cam(22.0, -22.0, 60, 760) };
const SGP = [103.82, 1.35], CCS = [-66.9, 10.5], MIA = [-80.19, 25.76];
function sTV(ctx, t) {   // 0–4.9: 1965, the leader of Singapore in tears on live TV
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2A1E16'); g.addColorStop(1, '#120C08'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#5A3A22'; ctx.fillRect(0, 1240, W, 680); ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 4; for (let y = 1260; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  const z = 1 + 0.06 * clamp(t / 4.8); ctx.save(); ctx.translate(540, 820); ctx.scale(z * 1.12, z * 1.12); ctx.translate(-540, -760);
  ctx.fillStyle = '#6B4423'; ctx.strokeStyle = C.ink; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(110, 420, 860, 760, 40); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#3A2A1A'; ctx.fillRect(330, 1180, 40, 80); ctx.fillRect(710, 1180, 40, 80);
  ctx.save(); ctx.beginPath(); ctx.roundRect(160, 470, 640, 660, 60); ctx.clip();
  ctx.fillStyle = '#8E9A9A'; ctx.fillRect(160, 470, 640, 660); person(ctx, 'sg_cry', 480, 1220, 560, {});
  ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = '#000'; ctx.fillRect(160, 470, 640, 660); ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = 0.12; for (let y = 470; y < 1130; y += 6) { ctx.fillStyle = '#000'; ctx.fillRect(160, y + (t * 40 % 6), 640, 2); } ctx.globalAlpha = 1;
  const gl = ctx.createRadialGradient(480, 800, 100, 480, 800, 460); gl.addColorStop(0, 'rgba(255,255,255,0.08)'); gl.addColorStop(1, 'rgba(0,0,0,0.5)'); ctx.fillStyle = gl; ctx.fillRect(160, 470, 640, 660); ctx.restore();
  for (let i = 0; i < 2; i++) { ctx.fillStyle = '#C9A227'; ctx.beginPath(); ctx.arc(880, 600 + i * 120, 34, 0, 7); ctx.fill(); ctx.stroke(); }
  if (Math.sin(t * 6) > -0.3) chip(ctx, '● LIVE', 300, 530, 1, { size: 34, bg: '#D7263D', stroke: '#FFF' });
  ctx.restore();
  stamp(ctx, '1965', 540, 260, t, 0.22, { size: 120, color: '#F4D03F', rot: -6, bg: 'rgba(20,20,22,0.85)' });
  chip(ctx, "SINGAPORE'S LEADER", 540, 400, win(t, 1.63, 4.8), { size: 40 });
}
function sSea(ctx, t) {   // 4.84–10.99: kicked out of Malaysia with nothing
  const c = { ...CAM.sea, z: CAM.sea.z * (1 + 0.02 * clamp((t - 4.8) / 6)) }; baseMap(ctx, c, 'sea');
  fillC(ctx, c, 'mys', '#B5523B', 0.55 * clamp((t - 5.33) / 0.4), '#FFB0A0');
  const kick = easeOut((t - 6.18) / 0.6), off = [kick * 70, kick * 60];
  fillC(ctx, c, 'sgp', '#F4D03F', 1, '#FFF2B0', off);
  const [sx, sy] = P(c, ...SGP); ring(ctx, sx + off[0], sy + off[1], 50, t, C.gold); flagPin(ctx, 'sgp', sx + off[0] + 90, sy + off[1] + 40, 36, pop(t - 4.98));
  flagPin(ctx, 'mys', ...P(c, 102.0, 4.2), 40, pop(t - 6.63));
  goldLabel(ctx, 'MALAYSIA', ...P(c, 102.0, 3.4), 56, pop(t - 6.63)); goldLabel(ctx, 'SINGAPORE', sx + off[0] + 70, sy + off[1] + 130, 52, pop(t - 5.0));
  if (t > 6.1 && t < 6.9) puff(ctx, sx, sy, 140, clamp((t - 6.18) / 0.6), 3);
  stamp(ctx, 'KICKED OUT', 540, 330, t, 6.18, { size: 80, until: 7.3, bg: 'rgba(255,255,255,0.92)' });
  iconChip(ctx, '🛢️', 'NO OIL', 200, 1370, win(t, 7.6, 10.9), clamp((t - 7.9) / 0.3));
  iconChip(ctx, '🪙', 'NO GOLD', 540, 1370, win(t, 8.19, 10.9), clamp((t - 8.5) / 0.3));
  iconChip(ctx, '💧', 'NOT EVEN WATER', 880, 1370, win(t, 9.44, 10.9), clamp((t - 9.75) / 0.3));
}
function sMiami(ctx, t) {   // 10.99–20.13: 1970s Venezuela, shoppers fly to Miami
  const c = { ...CAM.car, z: CAM.car.z * (1 + 0.015 * Math.sin(t * 0.6)) }; baseMap(ctx, c, 'car');
  fillC(ctx, c, 'ven', '#E0B43A', 0.75 * clamp((t - 11.97) / 0.4), '#FFF2B0');
  flagPin(ctx, 'ven', ...P(c, -66, 7), 44, pop(t - 11.97)); flagPin(ctx, 'usa', ...P(c, -82, 29.5), 40, pop(t - 14.54));
  stamp(ctx, '1970s', 540, 230, t, 11.15, { size: 100, color: '#7A1F1F', rot: -6, until: 15.3, bg: 'rgba(255,255,255,0.9)' });
  [[-71.5, 9.8], [-64.5, 8.8], [-68.5, 7.2], [-63, 10.2]].forEach((p, i) => derrick(ctx, ...P(c, ...p), 0.9, pop(t - 13.26 - i * 0.1), t));
  chip(ctx, 'OIL BOOM 💰', ...P(c, -66, 4.4), win(t, 13.1, 19.9), { size: 36 });
  const A = P(c, ...CCS), B = P(c, ...MIA), u = easeIO((t - 14.24) / 1.3);
  if (t > 14.1) { ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 6; ctx.setLineDash([12, 12]); ctx.beginPath(); ctx.moveTo(...A); for (let i = 1; i <= 30 * clamp(u); i++) { const v = i / 30; ctx.lineTo(lerp(A[0], B[0], v) + Math.sin(Math.PI * v) * 120, lerp(A[1], B[1], v)); } ctx.stroke(); ctx.restore();
    const px = lerp(A[0], B[0], clamp(u)) + Math.sin(Math.PI * clamp(u)) * 120, py = lerp(A[1], B[1], clamp(u)); if (u < 1) plane(ctx, px, py, 1.0, Math.atan2(B[1] - A[1], B[0] - A[0]) + 0.3); }
  goldLabel(ctx, 'MIAMI', B[0] + 120, B[1] + 10, 54, pop(t - 14.54)); goldLabel(ctx, 'CARACAS', A[0] + 30, A[1] - 60, 46, pop(t - 13.9));
  person(ctx, 've_shopper', 760, 1560, 330, { k: pop(t - 15.4), sq: 0.03 * Math.sin(t * 6) });
  kinetic(ctx, 'BUYING EVERYTHING TWICE', 360, win(t, 15.98, 18.4), 72);
  bubble(ctx, 680, 1010, '¡TA’ BARATO, DAME DOS!', 40, [60, 80], win(t, 18.56, 20.1));
  chip(ctx, '"IT’S CHEAP… GIVE ME TWO!"', 540, 360, win(t, 19.0, 20.1), { size: 42, stroke: C.yellow });
}
function sScores(ctx, t) {   // 20.13–31.13: most oil, third from the bottom; Singapore third cleanest
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0B1A24'); g.addColorStop(1, '#16303B'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (t < 24.0) { const ok = pop(t - 20.3); for (let i = 0; i < 9; i++) { const x = 300 + (i % 3) * 240, y = 1150 - Math.floor(i / 3) * 230; ctx.save(); ctx.translate(x, y); ctx.scale(ok * pop(t - 21.7 - i * 0.05), ok * pop(t - 21.7 - i * 0.05)); ctx.fillStyle = '#1E1E22'; ctx.strokeStyle = '#C9A227'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-90, -110, 180, 220, 20); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#C9A227'; ctx.fillRect(-90, -40, 180, 14); ctx.fillRect(-90, 30, 180, 14); ctx.restore(); }
    flagPin(ctx, 'ven', 540, 520, 60, pop(t - 20.8)); kinetic(ctx, '#1 OIL RESERVES ON EARTH', 330, win(t, 21.7, 23.95), 74); chip(ctx, 'MORE THAN SAUDI ARABIA', 540, 440, win(t, 22.2, 23.95), { size: 36 }); return; }
  styledText(ctx, 'CORRUPTION INDEX', 540, 200, 70, { fill: '#FFF', stroke: C.ink, k: pop(t - 24.1) }); chip(ctx, '0 = MOST CORRUPT · 100 = CLEANEST', 540, 290, pop(t - 24.3), { size: 30 });
  scoreBar(ctx, 290, 520, 1240, 220, 10, clamp((t - 24.69) / 0.8), '#E63946', 'ven', 'VENEZUELA');
  if (t > 27.4) scoreBar(ctx, 790, 520, 1240, 220, 84, clamp((t - 27.59) / 1.2), '#F4D03F', 'sgp', 'SINGAPORE');
  chip(ctx, '3RD FROM THE BOTTOM', 290, 1460, win(t, 26.24, 31.0), { size: 27, bg: '#B3121B', stroke: '#FFF' });
  chip(ctx, '3RD CLEANEST ON EARTH', 790, 1460, win(t, 29.28, 31.0), { size: 27, stroke: C.yellow });
  if (t > 27.6) chip(ctx, 'THE ISLAND WITH NOTHING', 790, 400, win(t, 28.2, 29.2), { size: 32 });
}
function sNeed(ctx, t) {   // 31.13–36.27: not the oil running out — leaders stop needing people
  const c = { ...CAM.ven, z: CAM.ven.z * (1 + 0.02 * Math.sin(t * 0.6)) }; baseMap(ctx, c, 'car'); fillC(ctx, c, 'ven', '#E0B43A', 0.6, '#FFF2B0');
  [[-71.5, 9.8], [-64.5, 8.8], [-68.5, 7.2], [-63, 10.2], [-67, 9.4]].forEach((p, i) => derrick(ctx, ...P(c, ...p), 1.1, 1, t + i));
  chip(ctx, 'THE OIL RAN OUT?', 540, 300, win(t, 31.24, 33.1), { size: 52 }); redX(ctx, 540, 300, 140, clamp((t - 32.6) / 0.3) * win(t, 31.24, 33.1));
  if (t > 33.1) { const turn = t > 34.5; person(ctx, 've_leader', 540, 1500, 330, { k: pop(t - 33.23), flip: turn });
    [[170, 0], [320, 0.1], [760, 0.2], [910, 0.3]].forEach(([x, d], i) => person(ctx, 'cust' + (i % 3), x, 1600, 200, { k: pop(t - 33.5 - d), alpha: turn ? 0.55 : 1 }));
    kinetic(ctx, 'LEADERS STOP NEEDING THEIR PEOPLE', 330, win(t, 34.17, 36.2), 64); }
}
function sShop(ctx, t) {   // 36.27–48.02: the shop that wins the lottery every month
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#F3E6C8'); g.addColorStop(1, '#D8C29A'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  const gov = clamp((t - 42.91) / 0.5);
  ctx.save(); ctx.translate(540, 900); ctx.scale(pop(t - 36.4, 0.4), pop(t - 36.4, 0.4));
  if (gov < 1) { ctx.globalAlpha = 1 - gov; ctx.fillStyle = '#E9D9B4'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.fillRect(-330, -300, 660, 560); ctx.strokeRect(-330, -300, 660, 560);
    for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? '#FFF' : '#D7263D'; ctx.beginPath(); ctx.moveTo(-360 + i * 90, -300); ctx.lineTo(-270 + i * 90, -300); ctx.lineTo(-270 + i * 90, -220); ctx.quadraticCurveTo(-315 + i * 90, -190, -360 + i * 90, -220); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    ctx.fillStyle = '#7A1F1F'; ctx.fillRect(-260, -380, 520, 80); ctx.strokeRect(-260, -380, 520, 80); setFont(ctx, 'Montserrat', 54); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('THE SHOP', 0, -338);
    ctx.fillStyle = '#9FD3E6'; ctx.fillRect(-280, -160, 240, 200); ctx.strokeRect(-280, -160, 240, 200); ctx.fillStyle = '#6B3A1A'; ctx.fillRect(60, -140, 180, 400); ctx.strokeRect(60, -140, 180, 400); }
  if (gov > 0) { ctx.globalAlpha = gov; ctx.fillStyle = '#EDE6D6'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-360, -220); ctx.lineTo(0, -400); ctx.lineTo(360, -220); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillRect(-340, -220, 680, 40); ctx.strokeRect(-340, -220, 680, 40); for (let i = 0; i < 6; i++) { ctx.fillRect(-300 + i * 120, -180, 50, 400); ctx.strokeRect(-300 + i * 120, -180, 50, 400); } ctx.fillRect(-360, 220, 720, 40); ctx.strokeRect(-360, 220, 720, 40);
    setFont(ctx, 'Montserrat', 40); ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('GOVERNMENT', 0, -260); }
  ctx.restore();
  if (gov < 1) person(ctx, 'shopkeeper', 690, 1160, 220, { k: pop(t - 36.6) * (1 - gov) });
  const custOff = t > 41.3 ? clamp((t - 41.39) / 0.6) : 0;
  ['cust0', 'cust1', 'cust2'].forEach((nm, i) => person(ctx, nm, 150 + i * 150 - custOff * 60, 1560, 210, { k: pop(t - 37.67 - i * 0.12), alpha: 1 - 0.6 * custOff }));
  if (t > 38.6 && t < 39.6) for (let i = 0; i < 3; i++) emo(ctx, '❤️', 150 + i * 150, 1120 - (t - 38.65) * 120, 60, popOut(39.55 - t));
  chip(ctx, 'LIVES ON CUSTOMERS', 540, 260, win(t, 37.37, 38.6), { size: 40 }); chip(ctx, 'TREATS THEM WELL ❤️', 540, 260, win(t, 38.65, 39.6), { size: 40 });
  if (t > 39.7 && t < 42.95) { coinRain(ctx, t, 39.83, popOut(42.9 - t)); stamp(ctx, 'JACKPOT!', 540, 300, t, 39.83, { size: 90, color: '#1E9E57', until: 42.9, bg: 'rgba(255,255,255,0.92)' }); chip(ctx, '📅 EVERY SINGLE MONTH', 540, 440, win(t, 40.53, 42.9), { size: 38 }); }
  chip(ctx, 'CUSTOMERS STOP MATTERING', 540, 1700 - 300, win(t, 41.39, 42.9), { size: 36, bg: '#B3121B', stroke: '#FFF' });
  if (t > 42.9) { const dk = pop(t - 43.1); derrick(ctx, 880, 1300, 2.0, dk, t); ctx.save(); ctx.strokeStyle = '#C9A227'; ctx.lineWidth = 16; ctx.globalAlpha = clamp(dk); ctx.beginPath(); ctx.moveTo(840, 1290); ctx.quadraticCurveTo(780, 1180, 720, 1120); ctx.stroke(); ctx.restore();
    for (let i = 0; i < 5; i++) { const u = ((t - 43.3) * 1.2 + i / 5) % 1; emo(ctx, '🪙', lerp(860, 600, u), lerp(1260, 1060, u) - Math.sin(Math.PI * u) * 60, 44, clamp(dk)); }
    kinetic(ctx, 'OIL = A LOTTERY TICKET', 260, win(t, 42.91, 45.2), 74); chip(ctx, '…PAID STRAIGHT TO THE GOVERNMENT', 540, 370, win(t, 43.88, 45.2), { size: 34 });
    [['🧾 NO TAXES', 45.31, 300], ['👀 NO VOTERS WATCHING', 46.01, 410]].forEach(([s, t0, y]) => { chip(ctx, s, 540, y, win(t, t0, 47.95), { size: 44 }); redX(ctx, 940, y, 80, clamp((t - t0 - 0.2) / 0.3) * win(t, t0, 47.95)); }); }
}
function sCrash(ctx, t) {   // 48.02–56.82: the crash and hyperinflation
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0B1A24'); g.addColorStop(1, '#1A1014'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (t < 52.1) {
    const X0 = 130, X1 = 950, Y0 = 1150, Y1 = 520, pts = [[2012, 112], [2013, 109], [2014, 108], [2014.5, 112], [2014.9, 62], [2015.3, 58], [2015.7, 48], [2016.05, 30]];
    const px = yr => lerp(X0, X1, (yr - 2012) / 4.1), py = v => lerp(Y0, Y1, v / 130);
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X0, Y1 - 40); ctx.lineTo(X0, Y0); ctx.lineTo(X1 + 30, Y0); ctx.stroke(); ctx.restore();
    [2012, 2013, 2014, 2015, 2016].forEach(yr => styledText(ctx, String(yr), px(yr), Y0 + 50, 34, { fill: '#C8D2D6', shadow: 2 }));
    const k = clamp((t - 48.2) / 1.6), n = 1 + (pts.length - 1) * k; ctx.save(); ctx.strokeStyle = '#F4D03F'; ctx.lineWidth = 12; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.shadowColor = '#F4D03F'; ctx.shadowBlur = 14; ctx.beginPath();
    for (let i = 0; i < Math.ceil(n); i++) { const f = Math.min(1, n - i); const a = pts[i], b = pts[Math.min(i + 1, pts.length - 1)]; const x = lerp(px(a[0]), px(b[0]), i === 0 ? 0 : 1), y = lerp(py(a[1]), py(b[1]), i === 0 ? 0 : 1); if (i === 0) ctx.moveTo(px(a[0]), py(a[1])); if (i < pts.length - 1) ctx.lineTo(lerp(px(a[0]), px(b[0]), f), lerp(py(a[1]), py(b[1]), f)); }
    ctx.stroke(); ctx.restore();
    styledText(ctx, 'OIL PRICE ($ / BARREL)', 540, 380, 50, { fill: '#FFF', stroke: C.ink, k: pop(t - 48.1) });
    stamp(ctx, 'CRASH', px(2015), py(80) - 40, t, 48.95, { size: 80, rot: -8, bg: 'rgba(255,255,255,0.92)' });
    chip(ctx, 'NOTHING LEFT TO FALL BACK ON', 540, 1400, win(t, 50.19, 52.0), { size: 36, bg: '#B3121B', stroke: '#FFF' });
  } else {
    stamp(ctx, '2018', 540, 260, t, 52.26, { size: 110, color: '#7A1F1F', rot: -6, bg: 'rgba(255,255,255,0.9)' });
    flagPin(ctx, 'ven', 540, 470, 56, pop(t - 52.4));
    const tk = pop(t - 53.05, 0.4); ctx.save(); ctx.translate(540, 950); ctx.rotate(-0.08 + Math.sin(t * 9) * 0.02 * clamp(t - 54.9)); ctx.scale(tk, tk); ctx.fillStyle = '#F4EBD3'; ctx.strokeStyle = C.ink; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-300, -140); ctx.lineTo(260, -140); ctx.lineTo(360, 0); ctx.lineTo(260, 140); ctx.lineTo(-300, 140); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(270, 0, 22, 0, 7); ctx.fillStyle = '#16303B'; ctx.fill(); ctx.stroke(); ctx.restore();
    if (tk > 0.5) { emo(ctx, '🍞', 300, 950, 110, tk); const zeros = Math.floor(clamp((t - 53.4) / 2.0) * 7); styledText(ctx, (zeros < 7 ? '1' + '0'.repeat(zeros) : '1,000,000'), 600, 950, zeros < 4 ? 110 : 76, { fill: '#7A1F1F', stroke: '#F4EBD3', shadow: 0, rot: -5 }); }
    odometer(ctx, t, 54.6, 1.0, 0, 1000000, v => `+${fmt(v)}%`, 540, 1290, 110, { fill: '#FF5A5F', stroke: '#2A0A0C' });
    chip(ctx, 'PRICES RISING IN ONE YEAR (IMF EST.)', 540, 1420, win(t, 55.43, 56.8), { size: 32 });
  }
}
function sBots(ctx, t) {   // 56.82–66.15: the twist — Botswana
  const c = { ...CAM.afr, z: CAM.afr.z * (1 + 0.02 * clamp((t - 56.8) / 9)) }; baseMap(ctx, c, 'afr');
  fillC(ctx, c, 'bwa', '#75AADB', 0.85 * clamp((t - 58.34) / 0.4), '#E0F2FF');
  if (t > 57.2 && t < 58.7) { silhouette(ctx, g => fillC(g, c, 'bwa', '#75AADB', 1), clamp((t - 58.34) / 0.3)); const [qx, qy] = P(c, 24.0, -22.2); styledText(ctx, '?', qx, qy, 150, { k: pop(t - 57.3) * popOut(58.3 - t), fill: C.yellow, stroke: C.goldDark }); }
  goldLabel(ctx, 'BOTSWANA', ...P(c, 23.2, -23.4), 72, pop(t - 58.34)); flagPin(ctx, 'bwa', ...P(c, 24.0, -19.4), 44, pop(t - 58.5));
  [[24.73, -24.6, 'JWANENG'], [25.37, -21.31, 'ORAPA']].forEach(([lo, la, n], i) => { const [x, y] = P(c, lo, la); emo(ctx, '💎', x, y, 70, pop(t - 59.71 - i * 0.15)); chip(ctx, n, x, y + 70, pop(t - 59.9 - i * 0.15), { size: 26 }); });
  kinetic(ctx, 'THE STRANGE PART…', 300, win(t, 57.06, 58.3), 80);
  chip(ctx, 'A TOP DIAMOND PRODUCER', 540, 300, win(t, 59.29, 61.2), { size: 42, stroke: C.yellow });
  person(ctx, 'bw_diamond', 860, 1560, 300, { k: pop(t - 58.4) });
  if (t > 61.2) { const k = pop(t - 61.36); ctx.save(); ctx.translate(320, 1170); ctx.scale(k, k); ctx.fillStyle = 'rgba(8,20,28,0.9)'; ctx.strokeStyle = C.gold; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-230, -150, 460, 300, 30); ctx.fill(); ctx.stroke(); ctx.restore();
    styledText(ctx, '58 / 100', 320, 1130, 92, { k, fill: '#F4D03F', stroke: C.goldDark }); flagPin(ctx, 'eu', 200, 1240, 34, pop(t - 62.26)); styledText(ctx, '> SEVERAL EU\nCOUNTRIES', 370, 1240, 34, { k: pop(t - 62.26), fill: '#FFF', shadow: 2 }); }
}

function sRoad(ctx, t) {   // 63.95–74.11: 1967 — diamonds found in one of the poorest countries on Earth, with 7 miles of paved road
  const c0 = camMix(CAM.afr, cam(25.4, -22.6, 120, 820), (t - 63.95) / 1.4); const c = { ...c0, z: c0.z * (1 + 0.015 * clamp((t - 65) / 9)) };
  baseMap(ctx, c, 'afr'); fillC(ctx, c, 'bwa', '#D9B87A', 0.85, '#F4E3B0');
  ctx.save(); ctx.globalAlpha = 0.28 * clamp((t - 64.0) / 0.6); ctx.fillStyle = '#8A6A3A'; ctx.globalCompositeOperation = 'multiply'; ctx.fillRect(0, 0, W, H); ctx.restore();
  const r = rnd(8); ctx.save(); ctx.globalAlpha = 0.5; for (let i = 0; i < 40; i++) { const x = (r() * W + (t - 64) * (30 + r() * 40)) % W, y = 300 + r() * 1100; ctx.fillStyle = '#E8D3A0'; ctx.beginPath(); ctx.arc(x, y, 3 + r() * 5, 0, 7); ctx.fill(); } ctx.restore();
  // a long dirt track across the country vs the tiny paved strip near the capital
  const dirt = [[25.9, -24.65], [26.8, -23.0], [27.0, -21.7], [27.5, -21.17]].map(p => P(c, ...p));
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 14; ctx.setLineDash([22, 18]); ctx.beginPath(); dirt.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p)); ctx.stroke(); ctx.restore();
  const pk = clamp((t - 69.91) / 0.8), [gx, gy] = P(c, 25.9, -24.65), [hx, hy] = P(c, 26.05, -24.45);
  if (pk > 0) { ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#1E1E22'; ctx.lineWidth = 24; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(lerp(gx, hx, pk), lerp(gy, hy, pk)); ctx.stroke(); ctx.strokeStyle = '#F4D03F'; ctx.lineWidth = 4; ctx.setLineDash([12, 10]); ctx.stroke(); ctx.restore(); }
  ring(ctx, gx, gy, 50, t, C.yellow); chip(ctx, 'GABORONE', gx - 40, gy + 80, pop(t - 67.5), { size: 28 });
  chip(ctx, 'DIRT ROADS', ...P(c, 27.6, -22.5), win(t, 69.57, 74.1), { size: 30, bg: '#8A6A3A', stroke: '#F4E3B0' });
  odometer(ctx, t, 69.91, 0.8, 0, 7, v => `${Math.round(v)} MILES PAVED`, 540, 330, 92, { k: popOut(71.7 - t) }); goldLabel(ctx, 'BOTSWANA', ...P(c, 23.6, -22.4), 64, popOut(69.8 - t));
  // the diamonds, glowing
  [[25.37, -21.31], [24.73, -24.6]].forEach(([lo, la], i) => { const [x, y] = P(c, lo, la), k = pop(t - 65.08 - i * 0.15); ctx.save(); const g = ctx.createRadialGradient(x, y, 5, x, y, 110); g.addColorStop(0, `rgba(190,245,255,${0.6 * clamp(k)})`); g.addColorStop(1, 'rgba(190,245,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 110, 0, 7); ctx.fill(); ctx.restore(); emo(ctx, '💎', x, y, 84, k); });
  stamp(ctx, '1967', 540, 230, t, 66.05, { size: 110, color: '#7A1F1F', rot: -6, until: 69.8, bg: 'rgba(255,255,255,0.92)' });
  chip(ctx, 'ONE OF THE POOREST COUNTRIES ON EARTH', 540, 440, win(t, 68.0, 71.5), { size: 34, bg: '#B3121B', stroke: '#FFF' });
}

// ------------------------------------------------------------------ storyboard
function scene(ctx, t) {
  if (t < 4.84) sTV(ctx, t); else if (t < 10.99) sSea(ctx, t); else if (t < 20.13) sMiami(ctx, t); else if (t < 31.13) sScores(ctx, t);
  else if (t < 36.27) sNeed(ctx, t); else if (t < 48.02) sShop(ctx, t); else if (t < 56.82) sCrash(ctx, t); else if (t < 63.95) sBots(ctx, t); else sRoad(ctx, t);
  for (const tc of [4.84, 10.99, 20.13, 24.0, 31.13, 36.27, 48.02, 52.1, 56.82]) { const d = t - tc; if (d > -0.15 && d < 0.15) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(d) / 0.15; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  flash(ctx, clamp((t - 6.18) / 0.3)); flash(ctx, clamp((t - 48.95) / 0.3), '#FFD0D0');
  if (t > 71.6) { const kc = clamp((t - 71.65) / 0.3); dim(ctx, 0.76 * kc); title(ctx, 'OIL…\nOR NOTHING?', 470, pop(t - 71.7), 120);
    if (window.TIKTOK) { const kc2 = pop(t - 71.85); chip(ctx, 'FULL VIDEO ON YOUTUBE', W / 2, 1180, kc2, { size: 50 }); styledText(ctx, 'SEARCH: MAPHELD', W / 2, 1290, 64, { k: kc2 * (1 + 0.04 * Math.sin(t * 8)), fill: C.yellow, stroke: C.goldDark, rot: -2 }); }
    else person(ctx, 'sg_proud', 540, 1560, 320, { k: pop(t - 71.9) }); }
}
const QUESTION = 'WOULD YOU RATHER START A\nCOUNTRY WITH OIL OR NOTHING? 👇';
const CAPTIONS = [
  [0.0, 1.5, 'In 1965…'], [1.5, 4.0, "Singapore's leader cried on live TV"], [4.0, 6.5, 'his island was kicked out of Malaysia'], [6.5, 8.85, 'no oil, no gold'], [8.85, 10.8, 'not even enough water'],
  [11.0, 13.6, 'A decade later, Venezuela was oil-rich'], [13.6, 15.9, 'shoppers flew to Miami to shop'], [15.9, 17.4, 'buying everything twice'], [17.4, 18.5, 'their catchphrase:'], [18.5, 20.0, '"It\'s cheap… give me two!"'],
  [20.2, 23.9, 'Today: the most oil on Earth'], [23.9, 26.2, 'one of the most corrupt countries'], [26.2, 27.5, 'third from the bottom'], [27.5, 29.2, 'Singapore, the island with nothing?'], [29.2, 30.9, 'third cleanest in the world'],
  [31.2, 33.1, "It's not that the oil ran out"], [33.1, 36.1, 'leaders stopped needing their people'],
  [36.3, 37.2, 'Think of a shop'], [37.2, 39.5, 'living on customers? Treat them well'], [39.5, 41.3, 'win the lottery every month…'], [41.3, 42.8, 'customers stop mattering'], [42.85, 45.2, 'Oil is a lottery paid to the government'], [45.2, 47.9, 'no taxes, no voters watching'],
  [48.05, 50.1, 'In 2014, oil prices crashed'], [50.1, 52.0, 'nothing left to fall back on'], [52.1, 54.0, 'By 2018, prices in Venezuela'], [54.0, 56.6, 'rose over 1,000,000% a year'],
  [56.85, 58.2, "But here's the strange part"], [58.2, 61.0, 'Botswana: a top diamond producer'], [61.0, 63.8, 'cleaner than several EU countries'],
  [64.0, 66.95, 'when it found diamonds in 1967'], [66.95, 69.5, 'one of the poorest countries on Earth'], [69.5, 71.5, 'with just 7 miles of paved road'],
];
function drawText(ctx, t) { for (const [t0, t1, txt] of CAPTIONS) { const k = t0 === 0 ? (t < t1 ? 1 : 0) * popOut(t1 - t, 0.18) : win(t, t0, t1, .22, .16); if (k > 0) styledText(ctx, txt, W / 2, CAPTION.y + 80, CAPTION.size, { k, shadow: CAPTION.shadow, maxW: 1000 }); } }
function vignette(ctx) { const g = ctx.createRadialGradient(W / 2, H * .45, H * .35, W / 2, H * .5, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.42)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function renderAt(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  scene(ctx, t); vignette(ctx); if (t < 71.6) drawText(ctx, t);
  if (t > 67.5) { const y = t < 71.6 ? 1480 : lerp(1480, 830, easeIO((t - 71.6) / 0.45)); styledText(ctx, QUESTION, W / 2, y, 52, { k: pop(t - 67.5), fill: C.yellow, stroke: C.goldDark, rot: -2 }); }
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
