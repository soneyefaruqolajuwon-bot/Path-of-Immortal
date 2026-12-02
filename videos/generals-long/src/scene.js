
// ================================================================== Countries That Are Older Than the United States (16:9)
function starPath(g, x, y, r) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r; g.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)); } g.closePath(); }
const tri = (c) => (g, x, y, w, h) => c.forEach((col, i) => { g.fillStyle = col; g.fillRect(x + i * w / 3, y, w / 3 + 0.5, h); });
const hor = (c) => (g, x, y, w, h) => c.forEach((col, i) => { g.fillStyle = col; g.fillRect(x, y + i * h / c.length, w, h / c.length + 0.5); });
function unionFlag(g, x, y, w, h, irish) { g.fillStyle = '#012169'; g.fillRect(x, y, w, h); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.strokeStyle = '#FFF'; g.lineWidth = h * 0.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y + h); g.moveTo(x + w, y); g.lineTo(x, y + h); g.stroke();
  if (irish) { g.strokeStyle = '#C8102E'; g.lineWidth = h * 0.066; g.stroke(); } g.restore(); g.fillStyle = '#FFF'; g.fillRect(x + w / 2 - h * 0.15, y, h * 0.3, h); g.fillRect(x, y + h * 0.35, w, h * 0.3); g.fillStyle = '#C8102E'; g.fillRect(x + w / 2 - h * 0.085, y, h * 0.17, h); g.fillRect(x, y + h * 0.415, w, h * 0.17); }
Object.assign(ISO_FLAG, {
  gbr: (g, x, y, w, h) => unionFlag(g, x, y, w, h, true), gbro: (g, x, y, w, h) => unionFlag(g, x, y, w, h, false),
  npl: (g, x, y, w, h) => { g.fillStyle = '#003893'; g.fillRect(x, y, w, h); g.fillStyle = '#DC143C'; g.fillRect(x + h * 0.08, y + h * 0.08, w - h * 0.16, h * 0.84); g.fillStyle = '#FFF'; g.beginPath(); g.arc(x + w * 0.4, y + h * 0.66, h * 0.14, 0, 7); g.fill(); },
  mar: (g, x, y, w, h) => { g.fillStyle = '#C1272D'; g.fillRect(x, y, w, h); g.strokeStyle = '#006233'; g.lineWidth = h * 0.06; starPath(g, x + w / 2, y + h / 2, h * 0.28); g.stroke(); },
  eth: (g, x, y, w, h) => { hor(['#078930', '#FCDD09', '#DA121A'])(g, x, y, w, h); g.fillStyle = '#0F47AF'; g.beginPath(); g.arc(x + w / 2, y + h / 2, h * 0.22, 0, 7); g.fill(); g.strokeStyle = '#FCDD09'; g.lineWidth = h * 0.04; starPath(g, x + w / 2, y + h / 2, h * 0.16); g.stroke(); },
  ita: tri(['#009246', '#FFFFFF', '#CE2B37']), and: tri(['#10069F', '#FEDF00', '#D50032']), irl: tri(['#169B62', '#FFFFFF', '#FF883E']),
  esp: (g, x, y, w, h) => { g.fillStyle = '#AA151B'; g.fillRect(x, y, w, h); g.fillStyle = '#F1BF00'; g.fillRect(x, y + h / 4, w, h / 2); },
  smr: hor(['#FFFFFF', '#5EB6E4']), prt: (g, x, y, w, h) => { g.fillStyle = '#DA291C'; g.fillRect(x, y, w, h); g.fillStyle = '#046A38'; g.fillRect(x, y, w * 0.4, h); },
  jpn: (g, x, y, w, h) => { g.fillStyle = '#FFF'; g.fillRect(x, y, w, h); g.fillStyle = '#BC002D'; g.beginPath(); g.arc(x + w / 2, y + h / 2, h * 0.3, 0, 7); g.fill(); },
  chn: (g, x, y, w, h) => { g.fillStyle = '#EE1C25'; g.fillRect(x, y, w, h); g.fillStyle = '#FFFF00'; starPath(g, x + w * 0.2, y + h * 0.3, h * 0.18); g.fill(); },
  irn: hor(['#239F40', '#FFFFFF', '#DA0000']), lbr: (g, x, y, w, h) => { for (let i = 0; i < 11; i++) { g.fillStyle = i % 2 ? '#FFF' : '#BF0A30'; g.fillRect(x, y + i * h / 11, w, h / 11 + 0.5); } g.fillStyle = '#002868'; g.fillRect(x, y, w * 0.35, h * 5 / 11); },
});
function bmap(ctx, c, key) {
  ctx.fillStyle = C.ocean; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = 0.7; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  const land = new Path2D(); land.addPath(wpath(key), camMatrix(c));
  ctx.save(); ctx.translate(7, 10); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fill(land, 'evenodd'); ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(44,106,120,0.6)'; ctx.lineWidth = 12; ctx.stroke(land); ctx.restore();
  ctx.fillStyle = C.land; ctx.fill(land, 'evenodd'); ctx.save(); ctx.clip(land, 'evenodd'); ctx.globalAlpha = 0.85; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.strokeStyle = C.coast; ctx.lineWidth = 2.2; ctx.stroke(land); }
function cm(cx, lat, z, sx = W / 2, sy = 540) { return { cx, cy: -mercY(lat), z, sx, sy, rot: 0, tilt: 1 }; }
function drift(c, t, t0, amt = 0.04, dur = 12) { return { ...c, z: c.z * (1 + amt * clamp((t - t0) / dur)) }; }
const GOLD = '#E0B43A', GLOW = '#FFF2B0', DARK = '#3A3A33';
function lit(ctx, c, key, a = 1, col = GOLD, glow = GLOW) { fillW(ctx, c, key, col, 0.9 * a, a > 0.3 ? glow : null); }
function darkBg(ctx, a = '#0B1A24', b = '#16303B') { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function quoteCard(ctx, x, y, w, h, k, lines, by, o = {}) { if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0.02); ctx.scale(k, k); ctx.fillStyle = '#F4EBD3'; ctx.strokeStyle = C.ink; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 18); ctx.fill(); ctx.stroke(); ctx.restore();
  styledText(ctx, lines, x, y - (by ? 30 : 0), o.size || 52, { k, fill: '#2B2B33', stroke: '#F4EBD3', shadow: 0, font: 'Playfair Display', maxW: w - 80 }); if (by) styledText(ctx, by, x, y + h / 2 - 60, 32, { k, fill: '#7A1F1F', stroke: '#F4EBD3', shadow: 0 }); }
function timeline(ctx, x0, x1, y, k, marks, o = {}) {   // marks: [[year, label, col, t0]]; years mapped between o.from and o.to
  if (k <= 0) return; const yr = v => lerp(x0, x1, (v - o.from) / (o.to - o.from));
  ctx.save(); ctx.globalAlpha = clamp(k); ctx.strokeStyle = '#FFF'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(lerp(x0, x1, clamp(k)), y); ctx.stroke(); ctx.restore();
  for (const [v, label, col, t0] of marks) { const kk = pop(o.t - t0), x = yr(v); if (kk <= 0) continue; ctx.save(); ctx.translate(x, y); ctx.scale(kk, kk); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, 20, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
    styledText(ctx, String(v), x, y - 56, 46, { k: kk, fill: col, stroke: C.ink }); styledText(ctx, label, x, y + 60, 32, { k: kk, fill: '#FFF', shadow: 3 }); } }
function bigFlag(ctx, iso, x, y, w, k, rot = 0) { if (k <= 0.001) return; const h = w * 0.6; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(-w / 2 + 8, -h / 2 + 10, w, h); ISO_FLAG[iso](ctx, -w / 2, -h / 2, w, h); ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.strokeRect(-w / 2, -h / 2, w, h); ctx.restore(); }
function mountains(ctx, x, y, s, k, snow = true) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); for (const [dx, hh, ww] of [[-70, 120, 110], [40, 170, 140], [130, 100, 90]]) { ctx.fillStyle = '#6E6A58'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(dx - ww / 2, 0); ctx.lineTo(dx, -hh); ctx.lineTo(dx + ww / 2, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  if (snow) { ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.moveTo(dx - ww * 0.16, -hh * 0.68); ctx.lineTo(dx, -hh); ctx.lineTo(dx + ww * 0.16, -hh * 0.68); ctx.lineTo(dx + ww * 0.05, -hh * 0.74); ctx.lineTo(dx - ww * 0.05, -hh * 0.66); ctx.closePath(); ctx.fill(); } } ctx.restore(); }
function ship(ctx, x, y, s, k, sail = '#F4F1EA', flagIso) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillStyle = '#6B3A1A'; ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(60, 0); ctx.lineTo(44, 24); ctx.lineTo(-48, 24); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -90); ctx.stroke(); ctx.fillStyle = sail; ctx.beginPath(); ctx.moveTo(4, -84); ctx.quadraticCurveTo(50, -50, 4, -12); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-4, -78); ctx.quadraticCurveTo(-40, -50, -4, -16); ctx.closePath(); ctx.fill(); ctx.stroke();
  if (flagIso) { ISO_FLAG[flagIso](ctx, 2, -112, 36, 22); ctx.strokeRect(2, -112, 36, 22); } ctx.restore(); }
function clockFace(ctx, x, y, r, hh, mm, k, label) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = '#FFF'; ctx.strokeStyle = C.ink; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(Math.sin(a) * r * 0.8, -Math.cos(a) * r * 0.8); ctx.lineTo(Math.sin(a) * r * 0.92, -Math.cos(a) * r * 0.92); ctx.stroke(); }
  const ma = mm / 60 * Math.PI * 2, ha = (hh % 12 + mm / 60) / 12 * Math.PI * 2; ctx.lineCap = 'round'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(ha) * r * 0.5, -Math.cos(ha) * r * 0.5); ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = '#E63946'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(ma) * r * 0.78, -Math.cos(ma) * r * 0.78); ctx.stroke(); ctx.restore();
  if (label) styledText(ctx, label, x, y + r + 50, 40, { k, fill: '#FFF', shadow: 3 }); }
function building(ctx, x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#F4F1EA'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(-90, -120, 180, 120); ctx.strokeRect(-90, -120, 180, 120); ctx.fillRect(-30, -170, 60, 50); ctx.strokeRect(-30, -170, 60, 50);
  ctx.fillStyle = '#2A9D8F'; for (const wx of [-60, 30]) { ctx.beginPath(); ctx.moveTo(wx, -20); ctx.lineTo(wx, -70); ctx.quadraticCurveTo(wx + 15, -90, wx + 30, -70); ctx.lineTo(wx + 30, -20); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = '#6B3A1A'; ctx.fillRect(-14, -50, 28, 50); ctx.strokeRect(-14, -50, 28, 50); ISO_FLAG.usa(ctx, 0, -230, 54, 32); ctx.strokeRect(0, -230, 54, 32); ctx.beginPath(); ctx.moveTo(0, -170); ctx.lineTo(0, -230); ctx.stroke(); ctx.restore(); }
function titano(ctx, x, y, s, k, t) {   // Mount Titano with its three towers
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#8C8470'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-420, 0); ctx.lineTo(-260, -150); ctx.lineTo(-120, -300); ctx.lineTo(60, -330); ctx.lineTo(240, -260); ctx.lineTo(420, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#6E6A58'; ctx.beginPath(); ctx.moveTo(60, -330); ctx.lineTo(240, -260); ctx.lineTo(420, 0); ctx.lineTo(150, 0); ctx.closePath(); ctx.fill();
  for (const [tx, ty, th] of [[-150, -295, 120], [20, -330, 150], [190, -278, 110]]) { ctx.fillStyle = '#E9DFC8'; ctx.fillRect(tx - 26, ty - th, 52, th); ctx.strokeRect(tx - 26, ty - th, 52, th); ctx.fillStyle = '#B5523B'; ctx.beginPath(); ctx.moveTo(tx - 34, ty - th); ctx.lineTo(tx, ty - th - 56); ctx.lineTo(tx + 34, ty - th); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#2B2B33'; ctx.fillRect(tx - 8, ty - th + 30, 16, 26); }
  ctx.restore(); }
function ballot(ctx, x, y, s, k, t) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#F4F1EA'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.fillRect(-90, -80, 180, 140); ctx.strokeRect(-90, -80, 180, 140); ctx.fillStyle = '#2B2B33'; ctx.fillRect(-50, -86, 100, 12);
  const u = (t * 0.9) % 1; ctx.fillStyle = '#FFF'; ctx.fillRect(-30, -170 + u * 90, 60, 70); ctx.strokeRect(-30, -170 + u * 90, 60, 70); ISO_FLAG.fra(ctx, -50, -30, 100, 60); ctx.restore(); }
Object.assign(ISO_FLAG, {
  kor: (g, x, y, w, h) => { g.fillStyle = '#FFF'; g.fillRect(x, y, w, h); g.fillStyle = '#CD2E3A'; g.beginPath(); g.arc(x + w / 2, y + h / 2, h * 0.25, Math.PI, 0); g.fill(); g.fillStyle = '#0047A0'; g.beginPath(); g.arc(x + w / 2, y + h / 2, h * 0.25, 0, Math.PI); g.fill(); },
  mng: (g, x, y, w, h) => { ['#C4272F', '#015197', '#C4272F'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x + i * w / 3, y, w / 3 + 0.5, h); }); },
  rus: (g, x, y, w, h) => { ['#FFFFFF', '#0039A6', '#D52B1E'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x, y + i * h / 3, w, h / 3 + 0.5); }); },
});
// ------------------------------------------------------------------ battle kit
function boat(ctx, x, y, s, col, rot = 0, sink = 0) {   // a small warship seen from above
  if (sink >= 1) return; ctx.save(); ctx.translate(x, y + sink * 10); ctx.rotate(rot + sink * 0.8); ctx.scale(s, s); ctx.globalAlpha = 1 - sink; ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(26, 0); ctx.quadraticCurveTo(10, -11, -22, -9); ctx.lineTo(-22, 9); ctx.quadraticCurveTo(10, 11, 26, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.fillRect(-6, -7, 6, 14); ctx.restore(); }
function turtleShip(ctx, x, y, s, k, t) { if (k <= 0) return; ctx.save(); ctx.translate(x, y + Math.sin(t * 2) * 6); ctx.scale(s * k, s * k); ctx.strokeStyle = C.ink; ctx.lineWidth = 6;
  ctx.fillStyle = '#6B3A1A'; ctx.beginPath(); ctx.moveTo(-200, 0); ctx.lineTo(200, 0); ctx.lineTo(160, 60); ctx.lineTo(-170, 60); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#3A5A3A'; ctx.beginPath(); ctx.moveTo(-170, 0); ctx.quadraticCurveTo(0, -130, 170, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#CFD8DC'; for (let i = -6; i <= 6; i++) { const xx = i * 24, yy = -Math.sqrt(Math.max(0, 1 - (xx / 170) ** 2)) * 62; ctx.beginPath(); ctx.moveTo(xx - 6, yy + 4); ctx.lineTo(xx, yy - 18); ctx.lineTo(xx + 6, yy + 4); ctx.closePath(); ctx.fill(); ctx.lineWidth = 2; ctx.stroke(); }
  ctx.lineWidth = 6; ctx.fillStyle = '#B3121B'; ctx.beginPath(); ctx.moveTo(190, 0); ctx.quadraticCurveTo(250, -30, 240, -70); ctx.quadraticCurveTo(215, -40, 175, -20); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#F4D03F'; for (let i = -4; i <= 4; i++) { ctx.beginPath(); ctx.arc(i * 36, 30, 7, 0, 7); ctx.fill(); ctx.stroke(); } ctx.restore(); }
function block(ctx, x, y, w, h, col, k = 1) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.fillRect(x - w / 2, y - h / 2, w, h); ctx.strokeRect(x - w / 2, y - h / 2, w, h); ctx.restore(); }
function routeLine(ctx, c, pts, k, col = C.gold, w = 9) { if (k <= 0) return; const P2 = pts.map(p => P(c, ...p)); let L = 0; const seg = []; for (let i = 1; i < P2.length; i++) { const d = Math.hypot(P2[i][0] - P2[i - 1][0], P2[i][1] - P2[i - 1][1]); seg.push(d); L += d; }
  const target = L * clamp(k); ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = w + 5; const draw = () => { ctx.beginPath(); ctx.moveTo(...P2[0]); let acc = 0; for (let i = 1; i < P2.length; i++) { if (acc + seg[i - 1] <= target) { ctx.lineTo(...P2[i]); acc += seg[i - 1]; } else { const u = (target - acc) / seg[i - 1]; ctx.lineTo(lerp(P2[i - 1][0], P2[i][0], u), lerp(P2[i - 1][1], P2[i][1], u)); break; } } ctx.stroke(); };
  ctx.save(); ctx.translate(3, 4); draw(); ctx.restore(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash([22, 12]); draw(); ctx.restore();
  // head
  let acc = 0, hx = P2[0][0], hy = P2[0][1], ang = 0; for (let i = 1; i < P2.length; i++) { if (acc + seg[i - 1] <= target) { acc += seg[i - 1]; hx = P2[i][0]; hy = P2[i][1]; ang = Math.atan2(P2[i][1] - P2[i - 1][1], P2[i][0] - P2[i - 1][0]); } else { const u = (target - acc) / seg[i - 1]; hx = lerp(P2[i - 1][0], P2[i][0], u); hy = lerp(P2[i - 1][1], P2[i][1], u); ang = Math.atan2(P2[i][1] - P2[i - 1][1], P2[i][0] - P2[i - 1][0]); break; } }
  if (k < 1) { ctx.save(); ctx.translate(hx, hy); ctx.rotate(ang); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(-12, -12); ctx.lineTo(-12, 12); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); } }
function site(ctx, x, y, k, t, col = C.gold) { if (k <= 0) return; ring(ctx, x, y, 26 * k, t, col); ctx.save(); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 9 * k, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
function crossed(ctx, x, y, s, k, t) { swords(ctx, x, y, s, k, t); }
function countRow5(ctx, t, litN, k = 1) { if (k <= 0) return; for (let i = 0; i < 5; i++) { const n = 5 - i, x = 80 + i * 74, on = n === litN, done = litN && n > litN;
  ctx.save(); ctx.globalAlpha = k * (done ? 0.45 : 1); ctx.translate(x, 70); ctx.scale((on ? 1.15 : 1) * k, (on ? 1.15 : 1) * k); ctx.fillStyle = on ? C.gold : 'rgba(11,13,18,0.85)'; ctx.strokeStyle = C.gold; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 29, 0, 7); ctx.fill(); ctx.stroke();
  setFont(ctx, 'Montserrat', 25); ctx.fillStyle = on ? C.ink : C.gold; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(`#${n}`, 0, 2); ctx.restore(); } }
function card(ctx, t, t0, t1, n, name, cast) { numCard(ctx, t, t0, t1, n, name, k => cast.forEach(([nm, x], i) => person(ctx, nm, i === 0 ? 330 : 1590, 1020, 280, { k: k * pop(t - t0 - 0.3 - i * 0.12), sq: 0.02 * Math.sin(t * 5 + i), flip: i === 1 }))); }
function lossTag(ctx, x, y, txt, k, good) { chip(ctx, txt, x, y, k, { size: 40, bg: good ? '#1E9E57' : '#B3121B', stroke: '#FFF' }); }
function snow(ctx, t, n = 60, a = 0.85) { const r = rnd(12); ctx.save(); ctx.fillStyle = `rgba(255,255,255,${a})`; for (let i = 0; i < n; i++) { const x = (r() * W + Math.sin(t + i) * 40 + t * 30) % W, y = (r() * H + t * (60 + r() * 60)) % H; ctx.beginPath(); ctx.arc(x, y, 3 + r() * 4, 0, 7); ctx.fill(); } ctx.restore(); }
function tvNoise() {}
// ------------------------------------------------------------------ places
const KO = { strait: [126.31, 34.572], seoul: [126.98, 37.57], busan: [129.04, 35.1], noryang: [127.87, 34.94], tsushima: [129.3, 34.4] };
const SITES = [['STRAIT', 126.31, 34.57], ['ALPS', 8.6, 46.65], ['STEPPE', 37.6, 47.2], ['GORGE', 35.95, 32.75], ['PLAIN', 43.3, 36.36]];
const CW = cm(68, 36, 6.0, W / 2, 560);
// ------------------------------------------------------------------ cold open + promise (0–38.08)
function strait(ctx, t, opt) {   // the Myeongnyang strait, schematic: two coasts, 13 vs 130+
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#16404D'); g.addColorStop(1, '#0D2B36'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalAlpha = 0.6; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  const shore = (top) => { ctx.save(); ctx.fillStyle = C.land; ctx.strokeStyle = C.coast; ctx.lineWidth = 4; ctx.beginPath(); if (top) { ctx.moveTo(0, 0); for (let x = 0; x <= W; x += 40) ctx.lineTo(x, 300 + 120 * Math.exp(-(((x - 960) / 260) ** 2)) + Math.sin(x * 0.02) * 14); ctx.lineTo(W, 0); }
    else { ctx.moveTo(0, H); for (let x = 0; x <= W; x += 40) ctx.lineTo(x, 800 - 120 * Math.exp(-(((x - 960) / 260) ** 2)) + Math.sin(x * 0.025 + 1) * 14); ctx.lineTo(W, H); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); };
  shore(true); shore(false);
  const dir = opt && opt.flip ? -1 : 1; ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 4; for (let i = 0; i < 14; i++) { const y = 450 + (i % 7) * 30, x = ((i * 157 + t * 160 * dir) % (W + 200) + W + 200) % (W + 200) - 100; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 60 * dir, y); ctx.lineTo(x + 50 * dir, y - 8); ctx.stroke(); } ctx.restore();
  const n13 = opt ? opt.kor : 13, smash = opt ? opt.smash : 0;
  for (let i = 0; i < n13; i++) boat(ctx, 640 + (i % 4) * 34, 470 + Math.floor(i / 4) * 40 + (i % 2) * 10, 1.0, '#B3121B', 0);
  const r = rnd(6); for (let i = 0; i < 133; i++) { const col = i % 12, row = Math.floor(i / 12); const x = 1150 + col * 52 + (row % 2) * 24 + (smash > 0 ? Math.sin(i) * 60 * smash : 0), y = 370 + row * 34 + (smash > 0 ? Math.cos(i * 1.7) * 40 * smash : 0); boat(ctx, x, y, 0.95, '#F4F1EA', Math.PI + (smash ? Math.sin(i) * smash : 0), (opt && opt.sunk && i % 4 === 0) ? clamp(smash * 1.3 - 0.2) : 0); }
}
function chOpen(ctx, t) {   // 0–12.18
  strait(ctx, t);
  styledText(ctx, '13', 690, 320, 120, { k: 1, fill: '#FF5A5F', stroke: C.ink }); styledText(ctx, 'VS', 960, 300, 70, { k: pop(t - 1.44), fill: '#FFF', stroke: C.ink });
  odometer(ctx, t, 1.75, 1.2, 0, 133, v => `${Math.round(v)}+`, 1450, 320, 120, { fill: '#FFFFFF', stroke: C.ink });
  stamp(ctx, '1597', 300, 160, t, 3.82, { size: 90, color: '#7A1F1F', rot: -5, bg: 'rgba(255,255,255,0.94)' });
  if (t > 4.9) { person(ctx, 'yi', 360, 1020, 300, { k: pop(t - 4.98), sq: 0.02 * Math.sin(t * 5) }); chip(ctx, 'TORTURED BY HIS OWN KING', 360, 520, pop(t - 6.4), { size: 30, bg: '#7A1F1F', stroke: '#FFF' }); }
  stamp(ctx, '0 SHIPS LOST', 960, 860, t, 9.66, { size: 84, color: '#1E9E57', rot: -4, bg: 'rgba(255,255,255,0.94)' });
}
function chPromise(ctx, t) {   // 12.18–38.08
  const c = drift(CW, t, 12.18, 0.05, 26); bmap(ctx, c, 'wide');
  SITES.forEach(([nm, lo, la], i) => site(ctx, ...P(c, lo, la), pop(t - 12.6 - i * 0.18), t));
  if (t < 20.81) { kinetic(ctx, 'NEVER LOST A MAJOR BATTLE', 150, pop(t - 14.73), 80); if (t > 17.3) { person(ctx, 'napoleon_sad', 1640, 1010, 280, { k: pop(t - 17.46) }); lossTag(ctx, 1640, 480, 'NAPOLEON: LOST 7', pop(t - 18.9), false); } return; }
  if (t < 30.33) { kinetic(ctx, 'THE MAP AS A WEAPON', 150, pop(t - 23.86), 84);
    const icons = [['🌊', 0, 25.36, 'NARROW STRAIT'], ['🏔️', 1, 26.37, 'MOUNTAIN PASSES'], ['🏞️', 3, 27.59, 'RIVER GORGE'], ['🐎', 2, 28.75, 'ENDLESS STEPPE']];
    icons.forEach(([e, si, t0, lab]) => { const [, lo, la] = SITES[si]; const [x, y] = P(c, lo, la); emo(ctx, e, x, y - 60, 64, pop(t - t0)); chip(ctx, lab, x, y + 50, pop(t - t0), { size: 24 }); }); return; }
  dim(ctx, 0.6 * clamp((t - 30.4) / 0.4)); countRow5(ctx, t, 0, pop(t - 30.44));
  const xs = [360, 660, 960, 1260, 1560], nm = ['suvorov', 'subutai', 'khalid', 'yi', 'alexander'];
  nm.forEach((n, i) => { const k = pop(t - 30.6 - i * 0.15); if (k <= 0) return; silhouette(ctx, g => person(g, n, xs[i], 860, i === 4 ? 300 : 240, { k }), 0); styledText(ctx, `#${5 - i}`, xs[i], 330, 54, { k, fill: C.gold, stroke: C.ink }); });
  chip(ctx, 'UNDEFEATED', W / 2, 160, pop(t - 31.01), { size: 50, stroke: C.yellow });
  if (t > 34.2) { styledText(ctx, '?', 1560, 300, 120, { k: pop(t - 34.35), fill: C.yellow, stroke: C.goldDark }); chip(ctx, 'STOPPED BY… NOT AN ENEMY', 1500, 960, pop(t - 35.98), { size: 32, bg: '#7A1F1F', stroke: '#FFF' }); }
}
// ------------------------------------------------------------------ #5 Suvorov (38.08–99.71)
const SUV_B = [[27.3, 45.4, 'RYMNIK'], [28.83, 45.35, 'IZMAIL'], [21.03, 52.25, 'WARSAW'], [9.6, 45.05, 'TREBBIA'], [8.79, 44.76, 'NOVI'], [31.5, 46.55, 'KINBURN']];
function chSuvorov(ctx, t) {
  if (t < 43.42) { const c = cm(15, 47, 30, W / 2, 560); bmap(ctx, c, 'wide'); card(ctx, t, 38.08, 43.3, 5, 'ALEXANDER SUVOROV', [['suvorov', 0], ['fr_soldier', 1]]); return; }
  if (t < 58.16) { parchment(ctx, t, 1); person(ctx, 'suvorov', 420, 1000, 320, { k: pop(t - 43.5), sq: 0.02 * Math.sin(t * 4) }); chip(ctx, 'SICKLY KID · 1700s RUSSIA', 420, 470, win(t, 44.23, 48.2), { size: 30 }); emo(ctx, '🤒', 1200, 420, 200, win(t, 44.23, 48.6)); chip(ctx, 'FATHER: "HE’LL NEVER BE A SOLDIER"', 1200, 640, win(t, 46.45, 48.6), { size: 34 }); chip(ctx, '💪 SO HE TRAINED HIMSELF', 1200, 180, win(t, 48.69, 54.9), { size: 40, stroke: C.yellow });
    [['🧊 COLD BATHS', 49.68, 1200, 300], ['🏃 LONG RUNS', 50.45, 1200, 420], ['📚 EVERY BATTLE EVER FOUGHT', 51.12, 1200, 540]].forEach(([s, t0, x, y]) => chip(ctx, s, x, y, win(t, t0, 54.9), { size: 40 }));
    quoteCard(ctx, 1200, 560, 820, 360, pop(t - 55.19, 0.4), '"Hard in training…\neasy in battle."', '— SUVOROV'); return; }
  const ce = drift(cm(20, 48, 38, W / 2, 560), t, 58, 0.04, 18);
  if (t < 64.02) { bmap(ctx, ce, 'wide'); fillW(ctx, ce, 'rus', '#8FA06A', 0.35); SUV_B.forEach(([lo, la, n], i) => { const [x, y] = P(ce, lo, la); crossed(ctx, x, y, 0.55, pop(t - 59.2 - i * 0.18), t); chip(ctx, n, x, y + 46, pop(t - 59.3 - i * 0.18), { size: 22 }); });
    odometer(ctx, t, 59.49, 1.4, 0, 60, v => `${Math.round(v)}+ BATTLES`, 1480, 150, 84, {}); lossTag(ctx, 1480, 270, '0 LOSSES', pop(t - 61.66), true); return; }
  if (t < 76.1) { const c = drift(cm(8.9, 46.5, 230, W / 2, 560), t, 64, 0.05, 12); bmap(ctx, c, 'alps'); fillW(ctx, c, 'che', '#C9D6D9', 0.55, '#FFFFFF');
    mountains(ctx, ...P(c, 8.3, 46.55), 1.1, 1); mountains(ctx, ...P(c, 9.4, 46.75), 1.0, 1); mountains(ctx, ...P(c, 7.6, 46.3), 0.9, 1);
    stamp(ctx, '1799', 300, 160, t, 64.66, { size: 90, color: '#7A1F1F', rot: -5, bg: 'rgba(255,255,255,0.94)' }); chip(ctx, 'AGE 69', 300, 290, pop(t - 66.37), { size: 44, stroke: C.yellow });
    const [sx, sy] = P(c, 8.85, 46.4); person(ctx, 'suvorov', sx, sy + 120, 200, { k: pop(t - 67.5) }); goldLabel(ctx, 'SWITZERLAND', ...P(c, 8.2, 47.55), 54, pop(t - 67.93));
    [[7.3, 46.9], [9.6, 47.2], [8.2, 45.9], [10.0, 46.2]].forEach(([lo, la], i) => { const [x, y] = P(c, lo, la); person(ctx, 'fr_soldier', x, y + 60, 120, { k: pop(t - 68.77 - i * 0.12) }); sarrow(ctx, x, y, lerp(x, sx, 0.5), lerp(y, sy, 0.5), clamp((t - 69.1 - i * 0.1) / 0.5), '#3A6FB5', 8); });
    if (t > 71.1) { sarrow(ctx, sx, sy - 40, sx + 260, sy - 300, clamp((t - 71.27) / 0.8), C.gold, 14); chip(ctx, 'STRAIGHT UP… OVER THE ALPS', 420, 400, pop(t - 71.27), { size: 38, stroke: C.yellow }); chip(ctx, '🍂 AUTUMN · NO ROADS', 420, 500, pop(t - 72.97), { size: 36 }); } return; }
  if (t < 90.61) { cutWorld(ctx, 1, 'ice', t);
    ctx.save(); ctx.fillStyle = '#7A8790'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, 700); ctx.lineTo(500, 260); ctx.lineTo(760, 520); ctx.lineTo(1100, 160); ctx.lineTo(1500, 560); ctx.lineTo(1920, 380); ctx.lineTo(1920, H); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.moveTo(1030, 240); ctx.lineTo(1100, 160); ctx.lineTo(1170, 240); ctx.closePath(); ctx.fill(); ctx.restore();
    // the Devil's Bridge over a gorge
    const bk = pop(t - 78.28); if (bk > 0) { ctx.save(); ctx.translate(420, 900); ctx.scale(bk, bk); ctx.fillStyle = '#1A2228'; ctx.fillRect(-160, -40, 320, 260); ctx.strokeStyle = '#E9DFC8'; ctx.lineWidth = 30; ctx.beginPath(); ctx.arc(0, 40, 150, Math.PI, 0); ctx.stroke(); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 40, 165, Math.PI, 0); ctx.stroke(); ctx.restore(); chip(ctx, "DEVIL'S BRIDGE", 420, 660, bk, { size: 34 }); }
    const climb = clamp((t - 79.45) / 6); for (let i = 0; i < 8; i++) { const u = clamp(climb - i * 0.05); const x = lerp(560, 1080, u), y = lerp(860, 200, u) + Math.sin(t * 6 + i) * 4; if (u > 0) person(ctx, 'rus_soldier', x - i * 30, y + i * 26, 70, { alpha: 0.95 }); }
    odometer(ctx, t, 81.24, 1.0, 0, 8000, v => `${fmt(Math.round(v / 100) * 100)} FT`, 1500, 300, 84, {}); snow(ctx, t, 90);
    chip(ctx, 'THOUSANDS DIDN’T MAKE IT', 1500, 440, pop(t - 85.34), { size: 36, bg: '#7A1F1F', stroke: '#FFF' }); stamp(ctx, 'RECORD: PERFECT', 1500, 600, t, 88.52, { size: 70, color: '#1E9E57', rot: -5, bg: 'rgba(255,255,255,0.94)' }); return; }
  parchment(ctx, t, 1); person(ctx, 'suvorov', 600, 1000, 320, { k: 1 }); chip(ctx, '⭐ GENERALISSIMO', 600, 460, pop(t - 91.63), { size: 40, stroke: C.yellow });
  person(ctx, 'paul', 1320, 1000, 300, { k: pop(t - 94.34) }); chip(ctx, 'EMPEROR PAUL', 1320, 460, pop(t - 94.5), { size: 30 }); stamp(ctx, 'DIED IN DISGRACE', 960, 200, t, 97.34, { size: 76, rot: -5, bg: 'rgba(255,255,255,0.94)' });
}
// ------------------------------------------------------------------ #4 Subutai (99.71–149.19)
const RAID = [[66.96, 39.65], [59.6, 36.3], [51.4, 35.6], [46.3, 38.1], [48.3, 42.06], [45.0, 45.0], [38.5, 45.5], [34.97, 44.85], [37.6, 47.2], [44.5, 48.7], [50.0, 50.5], [60, 52], [75, 50], [95, 47], [103, 47.5]];
function chSubutai(ctx, t) {
  const cs = drift(cm(62, 44, 18, W / 2, 560), t, 99.7, 0.04, 40);
  if (t < 104.87) { bmap(ctx, cs, 'wide'); card(ctx, t, 99.71, 104.75, 4, 'SUBUTAI', [['subutai', 0], ['rus_prince', 1]]); return; }
  if (t < 117.73) { const c = drift(cm(100, 46, 22, W / 2, 560), t, 104.9, 0.05, 13); bmap(ctx, c, 'wide'); lit(ctx, c, 'mng', pop(t - 106.64), '#9DB86A', '#E3F2C2');
    person(ctx, 'subutai', 420, 1000, 300, { k: pop(t - 105.0) }); chip(ctx, 'A BLACKSMITH’S SON', 420, 470, win(t, 105.65, 108.0), { size: 30 }); chip(ctx, 'GENGHIS KHAN’S GREATEST GENERAL', 420, 470, pop(t - 108.04) * popOut(110.4 - t), { size: 26, stroke: C.yellow });
    if (t > 110.3) { const r = rnd(3); for (let i = 0; i < 4; i++) { const k = pop(t - 111.69 - i * 0.2); emo(ctx, '🐎', 1050 + i * 170 + Math.sin(t * 6 + i) * 8, 560 + (i % 2) * 40, 110, k); } chip(ctx, 'SPARE HORSES = NO REST STOPS', 1300, 380, pop(t - 112.78), { size: 34, stroke: C.yellow }); } return; }
  if (t < 129.21) { bmap(ctx, cs, 'wide'); stamp(ctx, '1221', 300, 160, t, 117.94, { size: 90, color: '#7A1F1F', rot: -5, bg: 'rgba(255,255,255,0.94)' });
    routeLine(ctx, cs, RAID.slice(0, 9), clamp((t - 119.4) / 7.4), '#E8B04A', 9); goldLabel(ctx, 'CASPIAN SEA', ...P(cs, 55.5, 42.5), 40, pop(t - 122.52)); goldLabel(ctx, 'CAUCASUS', ...P(cs, 38.5, 40.2), 32, pop(t - 123.72));
    chip(ctx, 'UKRAINE (TODAY)', ...P(cs, 34, 49.5), pop(t - 125.54), { size: 26 }); odometer(ctx, t, 126.57, 1.0, 0, 5000, v => `${fmt(Math.round(v / 50) * 50)}+ MILES`, W / 2, 150, 84, {}); return; }
  if (t < 140.69) { darkBg(ctx, '#2A2416', '#141008'); chip(ctx, 'KALKA RIVER · 1223', W / 2, 140, pop(t - 129.47), { size: 44 });
    const tr = clamp((t - 133.33) / 2.8), turn = clamp((t - 136.69) / 0.6), mx = 1100 - 500 * easeIO(tr) + 300 * easeIO(turn);
    ctx.save(); ctx.strokeStyle = '#3A86FF'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(1500, 0); ctx.quadraticCurveTo(1400, 540, 1560, H); ctx.stroke(); ctx.restore();
    for (let i = 0; i < 18; i++) block(ctx, 1480 - 700 * easeIO(tr) + (i % 6) * 46 - turn * 60, 380 + Math.floor(i / 6) * 70 + (i % 2) * 8 + Math.sin(i + t * 3) * 3 * tr, 40, 30, '#9B1B1B', pop(t - 130.24 - i * 0.02) * (1 - 0.7 * clamp((t - 137.23) / 0.6)));
    for (let i = 0; i < 12; i++) block(ctx, mx - (i % 4) * 46, 420 + Math.floor(i / 4) * 70, 36, 26, '#1F4E8C', 1);
    if (tr > 0 && turn <= 0) { chip(ctx, '⬅️ FAKE RETREAT', 700, 760, 1, { size: 34 }); odometer(ctx, t, 134.37, 1.6, 1, 9, v => `DAY ${Math.round(v)}`, 700, 880, 54, {}); }
    if (t > 135.0 && t < 136.6) chip(ctx, 'STRETCHED THIN', 1300, 760, 1, { size: 34, bg: '#7A1F1F', stroke: '#FFF' });
    if (turn > 0) { swords(ctx, 900, 480, 1.2, pop(t - 137.23), t); stamp(ctx, 'SMASHED', 960, 760, t, 137.23, { size: 84, rot: -5, bg: 'rgba(255,255,255,0.94)' }); }
    person(ctx, 'subutai', 240, 1020, 230, { k: pop(t - 132.87), flip: true }); person(ctx, 'rus_prince', 1720, 1020, 230, { k: pop(t - 130.24) }); return; }
  const c = drift(cm(65, 44, 13.5, W / 2, 560), t, 140.7, 0.03, 9); bmap(ctx, c, 'wide'); routeLine(ctx, c, RAID, 1, 'rgba(232,176,74,0.5)', 6);
  routeLine(ctx, c, [[103, 47.5], [88, 47], [70, 50], [55, 52], [45, 51], [32, 50], [21.0, 47.97]], clamp((t - 141.3) / 2.2), '#E8B04A', 10); const [hx, hy] = P(c, 21.0, 47.97); chip(ctx, 'HUNGARY · 1241', hx, hy - 60, pop(t - 143.27), { size: 30 });
  lit(ctx, c, 'chn', pop(t - 144.21) * 0.6, '#C9A46A'); const [cx2, cy2] = P(c, 110, 34); ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 8; ctx.setLineDash([16, 10]); ctx.beginPath(); ctx.moveTo(hx, hy + 120); ctx.lineTo(lerp(hx, cx2, clamp((t - 144.21) / 1.3)), hy + 120); ctx.stroke(); ctx.restore();
  chip(ctx, 'CHINA ⟷ EUROPE', W / 2, 150, pop(t - 145.0), { size: 48, stroke: C.yellow }); chip(ctx, 'NO GENERAL COVERED MORE OF THE MAP', W / 2, 250, pop(t - 146.21), { size: 34 });
}
// ------------------------------------------------------------------ #3 Khalid (149.19–212.49)
function chKhalid(ctx, t) {
  if (t < 154.81) { const c = cm(40, 28, 16, W / 2, 560); bmap(ctx, c, 'wide'); card(ctx, t, 149.19, 154.7, 3, 'KHALID IBN AL-WALID', [['khalid', 0], ['byz', 1]]); return; }
  if (t < 166.71) { const c = drift(cm(40, 25, 26, W / 2, 560), t, 154.8, 0.05, 12); bmap(ctx, c, 'wide'); kinetic(ctx, "HERE'S THE TWIST", 150, win(t, 154.92, 157.6), 84);
    const [ux, uy] = P(c, 39.61, 24.5); crossed(ctx, ux, uy, 0.9, pop(t - 162.87), t); chip(ctx, 'UHUD · 625', ux, uy + 70, pop(t - 163.27), { size: 32 });
    person(ctx, 'khalid', 420, 1000, 300, { k: pop(t - 155.93) }); chip(ctx, 'FOUGHT AGAINST THE MUSLIM ARMY', 1250, 160, pop(t - 161.52), { size: 34, bg: '#7A1F1F', stroke: '#FFF' });
    if (t > 164.0) { sarrow(ctx, ux - 260, uy + 160, ux - 30, uy + 20, clamp((t - 164.12) / 0.6), '#141416', 14); chip(ctx, 'HIS CAVALRY CHARGE DECIDED IT', 1250, 260, pop(t - 164.86), { size: 30 }); } return; }
  if (t < 174.19) { parchment(ctx, t, 1); person(ctx, 'khalid', 520, 1000, 320, { k: 1, sq: 0.02 * Math.sin(t * 4) }); chip(ctx, '🔄 SWITCHED SIDES', 520, 460, pop(t - 167.83), { size: 40 });
    const k = pop(t - 170.25, 0.4); ctx.save(); ctx.translate(1300, 520); ctx.rotate(-0.02); ctx.scale(k, k); ctx.fillStyle = '#141416'; ctx.strokeStyle = C.gold; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-380, -220, 760, 440, 22); ctx.fill(); ctx.stroke(); ctx.restore();
    styledText(ctx, 'SAYF ALLAH', 1300, 440, 96, { k, fill: C.gold, stroke: C.ink }); styledText(ctx, 'THE SWORD OF GOD', 1300, 580, 56, { k: pop(t - 172.01), fill: '#FFF', stroke: C.ink }); return; }
  if (t < 194.68) { const c = drift(cm(35.95, 32.78, 900, 1150, 560), t, 174.2, 0.06, 20); bmap(ctx, c, 'levant');
    odometer(ctx, t, 175.9, 1.2, 0, 100, v => `~${Math.round(v)} BATTLES`, 420, 150, 70, { k: popOut(179.4 - t) }); lossTag(ctx, 420, 260, '0 LOSSES', pop(t - 177.47) * popOut(179.4 - t), true);
    stamp(ctx, '636', 300, 160, t, 179.59, { size: 90, color: '#7A1F1F', rot: -5, bg: 'rgba(255,255,255,0.94)', until: 999 }); chip(ctx, 'YARMOUK · SYRIA / JORDAN', 300, 290, pop(t - 180.79), { size: 28 });
    const gorge = [[35.92, 33.05], [35.93, 32.95], [35.95, 32.86], [35.96, 32.78], [35.95, 32.72]], yarm = [[35.6, 32.68], [35.75, 32.7], [35.95, 32.72], [36.1, 32.71], [36.3, 32.69]];
    for (const L of [gorge, yarm]) { const pp = L.map(p => P(c, ...p)); ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#1E2A22'; ctx.lineWidth = 46 * pop(t - 186.0); ctx.beginPath(); pp.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p)); ctx.stroke(); ctx.strokeStyle = '#3A86FF'; ctx.lineWidth = 10; ctx.stroke(); ctx.restore(); }
    if (t > 186.0) chip(ctx, 'DEEP RIVER GORGES', ...P(c, 36.2, 33.02), pop(t - 186.21), { size: 28 });
    const [bx, by] = P(c, 35.85, 32.85); for (let i = 0; i < 24; i++) block(ctx, bx - 120 + (i % 6) * 46, by - 60 + Math.floor(i / 6) * 40, 40, 28, '#5B2A86', pop(t - 183.17 - i * 0.02)); chip(ctx, 'BYZANTINE ARMY · BIGGER', bx, by - 120, pop(t - 183.63), { size: 26 });
    const [kx, ky] = P(c, 36.08, 32.82); for (let i = 0; i < 12; i++) block(ctx, kx + (i % 3) * 44, ky - 60 + Math.floor(i / 3) * 40, 38, 26, '#141416', pop(t - 187.25 - i * 0.02));
    [[35.955, 32.86], [35.957, 32.735]].forEach(([lo, la], i) => { const [x, y] = P(c, lo, la); emo(ctx, '🌉', x, y, 54, pop(t - 189.49 - i * 0.2)); redX(ctx, x, y, 80, clamp((t - 189.92 - i * 0.2) / 0.3)); });
    if (t > 190.39) { sarrow(ctx, kx - 40, ky + 140, bx + 140, by + 120, clamp((t - 190.94) / 0.6), '#141416', 12); stamp(ctx, 'TRAPPED', 1300, 900, t, 192.65, { size: 76, rot: -5, bg: 'rgba(255,255,255,0.94)' }); } return; }
  if (t < 205.12) { darkBg(ctx, '#2A1A12', '#120C08'); const bk = pop(t - 197.47);
    ctx.save(); ctx.translate(960, 760); ctx.scale(bk, bk); ctx.fillStyle = '#8B5A2B'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.fillRect(-380, -40, 760, 80); ctx.strokeRect(-380, -40, 760, 80); ctx.fillStyle = '#F4F1EA'; ctx.fillRect(-370, -80, 740, 50); ctx.strokeRect(-370, -80, 740, 50); ctx.fillStyle = '#E9DFC8'; ctx.beginPath(); ctx.ellipse(-300, -95, 70, 34, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
    if (bk > 0) { ctx.save(); ctx.translate(780, 690); ctx.rotate(-Math.PI / 2); person(ctx, 'khalid', 0, 0, 220, { k: bk }); ctx.restore(); }
    chip(ctx, 'IN BED', 960, 220, pop(t - 197.59), { size: 52, stroke: C.yellow }); chip(ctx, 'SCARS EVERYWHERE…', 960, 340, pop(t - 200.97), { size: 36 }); emo(ctx, '🐪', 1500, 600, 140, pop(t - 203.48)); return; }
  // subscribe break
  darkBg(ctx, '#3A1418', '#160A0C'); countRow5(ctx, t, 3); const done = t > 209.48, k = pop(t - 205.98);
  styledText(ctx, 'UNDEFEATED STREAK 🔥', W / 2, 260, 80, { k: pop(t - 207.19), fill: C.yellow, stroke: C.goldDark });
  if (k > 0) { ctx.save(); ctx.translate(960, 600); ctx.scale(k * (1 - 0.08 * clamp((t - 209.48) / 0.2) * (1 - clamp((t - 209.7) / 0.3))), k); ctx.fillStyle = done ? '#5A5A5F' : '#E62117'; ctx.strokeStyle = '#FFF'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-300, -80, 600, 160, 80); ctx.fill(); ctx.stroke(); ctx.restore(); styledText(ctx, done ? 'SUBSCRIBED ✓' : '▶ SUBSCRIBE', 960, 604, 64, { k, fill: '#FFF', shadow: 0 }); }
  if (t > 209.2 && t < 209.9) emo(ctx, '👆', 1040, 700 - 30 * Math.sin(clamp((t - 209.2) / 0.4) * Math.PI), 110, 1);
  seal(ctx, 1600, 860, pop(t - 208.77)); chip(ctx, 'KEEP THE STREAK ALIVE', 960, 820, pop(t - 210.24), { size: 40, stroke: C.yellow });
}
// ------------------------------------------------------------------ #2 Yi Sun-sin (212.49–284.16)
function chYi(ctx, t) {
  const ck = drift(cm(128.6, 35.6, 120, W / 2, 560), t, 212.5, 0.05, 30);
  if (t < 217.76) { strait(ctx, t); dim(ctx, 0.35); card(ctx, t, 212.49, 217.65, 2, 'ADMIRAL YI SUN-SIN', [['yi', 0], ['jp_admiral', 1]]); chip(ctx, 'REMEMBER THOSE 13 SHIPS?', W / 2, 880, pop(t - 213.57), { size: 36, stroke: C.yellow }); return; }
  if (t < 229.52) { bmap(ctx, ck, 'korea'); lit(ctx, ck, 'kor', 0.5, '#8FA06A'); lit(ctx, ck, 'prk', 0.5, '#8FA06A'); fillW(ctx, ck, 'jpn', '#D9D3C0', 0.5);
    stamp(ctx, '1592', 300, 160, t, 217.97, { size: 90, color: '#7A1F1F', rot: -5, bg: 'rgba(255,255,255,0.94)' });
    arrowGeo(ctx, ck, [130.4, 33.6], [129.04, 35.1], clamp((t - 219.04) / 0.8), '#F4F1EA', 14, -0.2); arrowGeo(ctx, ck, [129.04, 35.1], [126.98, 37.57], clamp((t - 220.0) / 1.2), '#F4F1EA', 12, 0.1);
    if (t > 221.4) { fillW(ctx, ck, 'kor', '#C9C2B0', 0.75 * clamp((t - 221.52) / 0.8)); chip(ctx, 'ON LAND: COLLAPSE', 1420, 160, pop(t - 221.52), { size: 36, bg: '#7A1F1F', stroke: '#FFF' }); }
    if (t > 222.3) { const r = rnd(2); for (let i = 0; i < 6; i++) { const [x, y] = P(ck, 126.4 + i * 0.35, 34.4 - (i % 2) * 0.15); boat(ctx, x, y, 1.2, '#B3121B', 0); } chip(ctx, 'AT SEA: VICTORY', 1420, 260, pop(t - 222.56), { size: 36, bg: '#1E9E57', stroke: '#FFF' }); }
    if (t > 225.0) { dim(ctx, 0.45 * clamp((t - 225.1) / 0.3)); turtleShip(ctx, 960, 640, 1.6, pop(t - 225.22), t); chip(ctx, 'TURTLE SHIP · IRON SPIKES', 960, 900, pop(t - 226.17), { size: 40, stroke: C.yellow }); } return; }
  if (t < 244.32) { parchment(ctx, t, 1);
    person(ctx, 'seonjo', 1500, 1000, 300, { k: pop(t - 232.81) }); chip(ctx, 'KING SEONJO', 1500, 470, pop(t - 232.9), { size: 30 }); if (t > 231.6) { emo(ctx, '🕵️', 1250, 560, 90, pop(t - 231.72)); chip(ctx, 'FAKE TIP', 1250, 450, pop(t - 233.16), { size: 30, bg: '#7A1F1F', stroke: '#FFF' }); }
    person(ctx, t > 237.3 ? 'yi_chained' : 'yi', 420, 1000, 300, { k: 1 }); if (t > 234.1 && t < 237.3) chip(ctx, 'REFUSED THE TRAP', 420, 470, 1, { size: 30 }); if (t > 237.3) stamp(ctx, 'ARRESTED & TORTURED', 420, 300, t, 237.31, { size: 52, rot: -5, bg: 'rgba(255,255,255,0.94)' });
    if (t > 238.75) { dim(ctx, 0.5 * clamp((t - 238.8) / 0.3)); ctx.save(); ctx.globalAlpha = clamp((t - 238.8) / 0.3); ctx.fillStyle = C.ocean; ctx.strokeStyle = C.gold; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(560, 440, 800, 300, 24); ctx.fill(); ctx.stroke(); ctx.restore(); const sk = clamp((t - 240.55) / 1.6); for (let i = 0; i < 24; i++) boat(ctx, 640 + (i % 8) * 80, 520 + Math.floor(i / 8) * 70, 2.0, '#B3121B', 0, i % 9 === 0 ? 0 : sk); chip(ctx, 'THE KOREAN FLEET… DESTROYED', 960, 860, pop(t - 241.59), { size: 40, bg: '#7A1F1F', stroke: '#FFF' }); } return; }
  if (t < 253.26) { strait(ctx, t, { kor: 13, smash: 0 }); dim(ctx, 0.25); person(ctx, 'yi', 360, 1020, 300, { k: pop(t - 244.43) }); chip(ctx, 'THEY BEGGED HIM BACK', 360, 520, pop(t - 244.67), { size: 30, stroke: C.yellow });
    odometer(ctx, t, 248.08, 0.6, 0, 13, v => `${Math.round(v)} SHIPS`, 700, 320, 90, { fill: '#FF5A5F', stroke: C.ink }); odometer(ctx, t, 249.73, 1.0, 0, 133, v => `${Math.round(v)}+ SHIPS`, 1450, 320, 90, { fill: '#FFF', stroke: C.ink }); return; }
  if (t < 273.6) { const flip = t > 262.52, sm = clamp((t - 263.95) / 2.4); strait(ctx, t, { kor: 13, smash: sm, flip, sunk: true });
    chip(ctx, 'MYEONGNYANG STRAIT', W / 2, 140, pop(t - 254.34) * popOut(257.4 - t), { size: 44 }); chip(ctx, 'THE CURRENT SWITCHES DIRECTION', W / 2, 140, win(t, 257.74, 262.4), { size: 40, stroke: C.yellow });
    if (t > 260.2 && t < 262.5) { clockFace(ctx, 1700, 900, 90, 11, (t - 260.2) * 200 % 60, 1); chip(ctx, 'WAITING…', 1700, 760, 1, { size: 28 }); }
    if (flip) { kinetic(ctx, 'THE TIDE TURNED ↩️', 150, win(t, 262.52, 265.0), 84); }
    if (t > 266.2) { odometer(ctx, t, 268.7, 1.0, 0, 30, v => `~${Math.round(v)} DESTROYED`, 1450, 160, 72, {}); lossTag(ctx, 640, 160, "YI'S LOSSES: 0", pop(t - 270.85), true); } return; }
  parchment(ctx, t, 1); stamp(ctx, '1598', 300, 160, t, 273.76, { size: 90, color: '#7A1F1F', rot: -5, bg: 'rgba(255,255,255,0.94)' }); person(ctx, 'yi', 420, 1000, 320, { k: 1 }); if (t > 276.4) emo(ctx, '💥', 470, 640, 80, pop(t - 276.77) * popOut(278.0 - t));
  quoteCard(ctx, 1250, 520, 900, 380, pop(t - 277.84, 0.4), '"Don’t tell anyone I’m dead…\nthe battle isn’t over."', '— ADMIRAL YI, NORYANG'); stamp(ctx, 'HIS FLEET WON', 1250, 860, t, 282.15, { size: 70, color: '#1E9E57', rot: -5, bg: 'rgba(255,255,255,0.94)' });
}
// ------------------------------------------------------------------ #1 Alexander (284.16–354.68)
const AX = [[22.52, 40.76], [26.4, 40.2], [27.4, 40.3], [36.2, 36.8], [35.2, 33.27], [31.2, 30.0], [29.9, 31.2], [36.5, 34.5], [43.3, 36.36], [44.42, 32.54], [52.89, 29.93], [59.5, 34], [66.9, 36.76], [69.2, 34.5], [73.7, 32.9], [75.2, 31.5]];
const PERSIA = ['irn', 'irq', 'afg', 'tur', 'syr', 'egy', 'jor', 'isr', 'pak'];
function gaugamela(ctx, t, phase) {   // top-down battlefield: phase 0 setup, 1 manoeuvre
  ctx.fillStyle = '#C9B98A'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(0,0,0,0.08)'; ctx.lineWidth = 3; for (let x = 0; x < W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 40, H); ctx.stroke(); } ctx.restore();
  const m = phase ? clamp((t - 319.17) / 1.4) : 0, gap = phase ? clamp((t - 320.18) / 1.2) : 0, drive = phase ? clamp((t - 322.05) / 1.6) : 0;
  for (let i = 0; i < 40; i++) { const x = 220 + i * 38 + (i > 22 ? gap * 120 : 0) + (i > 22 ? m * 60 : 0); block(ctx, x, 300 + (i % 2) * 8, 32, 46, '#7A3E9D', 1); }
  for (let i = 0; i < 10; i++) { const x = 300 + i * 140; ctx.save(); ctx.translate(x, 400); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.fillStyle = '#5B2A86'; ctx.fillRect(-16, -12, 32, 24); ctx.strokeRect(-16, -12, 32, 24); ctx.strokeStyle = '#CFD8DC'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-26, 12); ctx.lineTo(-40, 22); ctx.moveTo(26, 12); ctx.lineTo(40, 22); ctx.stroke(); ctx.restore(); }
  const dx = 1100 - drive * 0 , dyx = 960; const [ddx, ddy] = [1080, 220]; person(ctx, 'darius', ddx + (phase && t > 325.29 ? (t - 325.29) * 600 : 0), ddy + 60, 150, { k: 1 });
  for (let i = 0; i < 22; i++) block(ctx, 520 + i * 40, 760 + (i % 2) * 8, 32, 40, '#7A1F3D', 1);
  const wx = lerp(lerp(1400, 1700, m), 1270, drive), wy = lerp(700, 300, drive);
  for (let i = 0; i < 6; i++) block(ctx, wx + (i % 3) * 36 - 36, wy + Math.floor(i / 3) * 36, 30, 28, '#F4D03F', 1);
  if (drive > 0.05) sarrow(ctx, 1600, 720, wx, wy + 20, 1, C.gold, 14);
}
function chAlexander(ctx, t) {
  const cr = drift(cm(48, 34, 15, W / 2, 560), t, 291.4, 0.04, 12);
  if (t < 291.46) { bmap(ctx, cr, 'wide'); card(ctx, t, 284.16, 291.35, 1, 'ALEXANDER THE GREAT', [['alexander', 0], ['darius', 1]]); return; }
  if (t < 302.0) { bmap(ctx, cr, 'wide'); const [mx, my] = P(cr, 22.3, 40.8); site(ctx, mx, my, 1, t); chip(ctx, 'MACEDON', mx, my - 60, pop(t - 292.77), { size: 30 }); chip(ctx, 'KING AT 20', mx + 40, my + 60, pop(t - 293.38), { size: 30, stroke: C.yellow });
    PERSIA.forEach((k, i) => fillW(ctx, cr, k, '#7A3E9D', 0.55 * clamp((t - 298.03 - i * 0.05) / 0.5), '#D7B8F0')); if (t > 298.0) goldLabel(ctx, 'PERSIAN EMPIRE', ...P(cr, 54, 31), 60, pop(t - 298.03));
    arrowGeo(ctx, cr, [22.5, 40.7], [27.5, 39.8], clamp((t - 296.33) / 0.7), C.gold, 12, -0.3); chip(ctx, 'BIGGEST EMPIRE ON EARTH', W / 2, 150, pop(t - 299.25), { size: 40, stroke: C.yellow }); person(ctx, 'alexander', 300, 1010, 280, { k: pop(t - 291.6) }); return; }
  if (t < 314.78) { gaugamela(ctx, t, 0); stamp(ctx, 'GAUGAMELA · 331 BC', 420, 880, t, 302.19, { size: 56, color: '#7A1F1F', rot: -3, bg: 'rgba(255,255,255,0.94)', until: 309.0 });
    chip(ctx, 'A FLAT PLAIN… LEVELED', 1500, 560, pop(t - 306.27), { size: 30 }); chip(ctx, '🗡️ BLADED CHARIOTS', 300, 480, pop(t - 308.57), { size: 30, bg: '#5B2A86', stroke: '#FFF' }); lossTag(ctx, 300, 900, 'BADLY OUTNUMBERED', pop(t - 312.51), false); person(ctx, 'alexander', 1680, 1010, 220, { k: pop(t - 311.8) }); return; }
  if (t < 328.71) { gaugamela(ctx, t, 1); chip(ctx, 'OFF TO THE SIDE ➡️', 1600, 900, win(t, 319.17, 320.9), { size: 30 }); chip(ctx, 'A GAP OPENS', 1350, 470, win(t, 320.9, 322.6), { size: 30, stroke: C.yellow }); chip(ctx, 'STRAIGHT FOR DARIUS', 1350, 470, win(t, 322.6, 325.2), { size: 30, stroke: C.yellow });
    if (t > 325.2) chip(ctx, 'DARIUS FLED 🏃', 960, 150, pop(t - 325.29), { size: 44 }); stamp(ctx, 'THE EMPIRE FELL', 960, 560, t, 326.47, { size: 84, rot: -5, bg: 'rgba(255,255,255,0.94)' }); return; }
  if (t < 340.04) { const c = drift(cm(48, 34, 13, W / 2, 560), t, 328.7, 0.03, 12); bmap(ctx, c, 'wide'); routeLine(ctx, c, AX, clamp((t - 329.37) / 4.2), C.gold, 10);
    [['EGYPT', 30.5, 27.5, 330.43], ['PERSIA', 53, 31, 330.97], ['AFGHANISTAN', 66, 34, 331.55], ['INDIA', 76, 27, 333.0]].forEach(([n, lo, la, t0]) => goldLabel(ctx, n, ...P(c, lo, la), 40, pop(t - t0)));
    odometer(ctx, t, 333.79, 1.2, 0, 10000, v => `${fmt(Math.round(v / 100) * 100)}+ MILES`, W / 2, 150, 80, {}); [['🐘', 335.63], ['🌊', 336.14], ['🏔️', 336.73]].forEach(([e, t0], i) => emo(ctx, e, 1500 + i * 110, 900, 70, pop(t - t0))); lossTag(ctx, W / 2, 260, 'UNBEATEN IN BATTLE', pop(t - 337.92), true); return; }
  if (t < 354.68) { const c = cm(75.2, 31.6, 220, W / 2, 560); bmap(ctx, c, 'route'); ctx.save(); ctx.strokeStyle = '#3A86FF'; ctx.lineWidth = 22; ctx.beginPath(); const rv = [[74.2, 32.6], [74.8, 32.0], [75.2, 31.5], [75.0, 31.0], [74.5, 30.6]].map(p => P(c, ...p)); rv.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p)); ctx.stroke(); ctx.restore();
    chip(ctx, 'WHAT FINALLY STOPPED HIM?', W / 2, 150, win(t, 340.3, 341.8), { size: 44 }); if (t > 341.8) { chip(ctx, 'NOT AN ENEMY…', W / 2, 150, win(t, 341.86, 342.8), { size: 44 }); stamp(ctx, 'HIS OWN ARMY', W / 2, 160, t, 342.8, { size: 84, rot: -4, bg: 'rgba(255,255,255,0.94)', until: 349.0 }); }
    ['hoplite0', 'hoplite1', 'hoplite2', 'hoplite0', 'hoplite1'].forEach((h, i) => person(ctx, h, 760 + i * 150, 1000, 200, { k: pop(t - 345.67 - i * 0.1) })); if (t > 346.6) emo(ctx, '🚫', 1060, 560, 110, pop(t - 346.95));
    person(ctx, 'alexander', 340, 1010, 280, { k: 1, flip: t > 349.9 }); chip(ctx, 'HYPHASIS RIVER · 326 BC', 340, 470, pop(t - 344.27), { size: 26 }); stamp(ctx, 'DEAD AT 32', W / 2, 160, t, 352.25, { size: 84, color: '#7A1F1F', rot: -4, bg: 'rgba(255,255,255,0.94)' }); return; }
}
// ------------------------------------------------------------------ the rule + ending (354.68–385.59)
function chRule(ctx, t) {
  if (t < 371.69) { const c = drift(CW, t, 354.7, 0.04, 17); bmap(ctx, c, 'wide');
    const R = [['suvorov', 8.6, 46.65, 'MOUNTAINS', 356.97, '🏔️'], ['subutai', 37.6, 47.2, 'STEPPE', 358.4, '🐎'], ['khalid', 35.95, 32.75, 'GORGES', 359.84, '🏞️'], ['yi', 126.31, 34.57, 'STRAIT', 361.27, '🌊'], ['alexander', 43.3, 36.36, 'PLAIN → TRAP', 362.68, '⚔️']];
    const OFF = [[-150, -10], [20, -110], [30, 100], [0, 60], [190, 30]]; R.forEach(([nm, lo, la, lab, t0, e], i) => { const [x, y] = P(c, lo, la); site(ctx, x, y, 1, t); const [ox, oy] = OFF[i]; emo(ctx, e, x + ox, y + oy - 40, 54, pop(t - t0)); chip(ctx, lab, x + ox, y + oy + 10, pop(t - t0), { size: 24 }); });
    chip(ctx, 'WHAT MADE THEM UNBEATABLE?', W / 2, 150, win(t, 354.79, 356.8), { size: 44 }); if (t > 366.0) kinetic(ctx, 'THEY MADE THE MAP FIGHT FOR THEM', 150, pop(t - 366.1), 64); return; }
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#16404D'); g.addColorStop(1, '#0D2B36'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = C.land; ctx.strokeStyle = C.coast; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(420, 820, 150, 70, -0.2, 0, 7); ctx.fill(); ctx.stroke(); person(ctx, 'napoleon_sad', 420, 830, 200, { k: pop(t - 371.8) });
  chip(ctx, 'SAINT HELENA', 420, 950, pop(t - 374.5), { size: 28 }); lossTag(ctx, 420, 520, 'LOST 7', pop(t - 372.29), false); chip(ctx, '⛓️ DIED A PRISONER', 1150, 420, pop(t - 373.88) * popOut(376.5 - t), { size: 48 }); emo(ctx, '🌊', 1150, 620, 120, pop(t - 375.87) * popOut(376.5 - t));
  ['suvorov', 'subutai', 'khalid', 'yi', 'alexander'].forEach((n, i) => person(ctx, n, 900 + i * 210, 1000, 200, { k: pop(t - 376.67 - i * 0.1) })); lossTag(ctx, 1320, 470, '0 LOSSES', pop(t - 377.65), true);
  if (t > 378.6) { const kc = clamp((t - 378.7) / 0.4); dim(ctx, 0.88 * kc); title(ctx, 'NEVER LOST', 300, pop(t - 378.8), 120); seal(ctx, 1700, 860, pop(t - 379.4)); chip(ctx, 'SUBSCRIBE FOR MORE MAP STORIES', 640, 900, pop(t - 379.6), { size: 34, stroke: C.yellow }); }
}
// ------------------------------------------------------------------ storyboard
const CUTS = [12.18, 38.08, 43.42, 58.16, 64.02, 76.1, 90.61, 99.71, 104.87, 117.73, 129.21, 140.69, 149.19, 154.81, 166.71, 174.19, 194.68, 205.12, 212.49, 217.76, 229.52, 244.32, 253.26, 273.6, 284.16, 291.46, 302.0, 314.78, 328.71, 340.04, 354.68, 371.69];
function scene(ctx, t) {
  if (t < 12.18) chOpen(ctx, t); else if (t < 38.08) chPromise(ctx, t); else if (t < 99.71) chSuvorov(ctx, t); else if (t < 149.19) chSubutai(ctx, t); else if (t < 212.49) chKhalid(ctx, t);
  else if (t < 284.16) chYi(ctx, t); else if (t < 354.68) chAlexander(ctx, t); else chRule(ctx, t);
  const litN = t < 38.08 ? 0 : t < 99.71 ? 5 : t < 149.19 ? 4 : t < 212.49 ? 3 : t < 284.16 ? 2 : t < 354.68 ? 1 : 0; if (litN && !(t > 205.12 && t < 212.49)) countRow5(ctx, t, litN);
  for (const tc of CUTS) { const d = t - tc; if (d > -0.15 && d < 0.15) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(d) / 0.15; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  flash(ctx, clamp((t - 9.66) / 0.3)); flash(ctx, clamp((t - 262.52) / 0.3)); flash(ctx, clamp((t - 326.47) / 0.3)); flash(ctx, clamp((t - 137.23) / 0.3), '#FFD0D0');
}
const QUESTION = 'WHO WAS THE GREATEST GENERAL EVER? 👇';
const NOSUBS = new URLSearchParams(location.search).has('nosubs');
function drawText(ctx, t) { if (NOSUBS) return; for (const [t0, t1, txt] of CAPTIONS) { const k = win(t, t0, t1, .2, .14); if (k > 0) styledText(ctx, txt, W / 2, CAPTION.y + 80, CAPTION.size, { k, shadow: CAPTION.shadow, maxW: 1700 }); } }
function vignette(ctx) { const g = ctx.createRadialGradient(W / 2, H * .5, H * .45, W / 2, H * .5, H * 1.0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.4)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function renderAt(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  scene(ctx, t); vignette(ctx); if (t < 378.6) drawText(ctx, t);
  if (t > 378.9) styledText(ctx, QUESTION, W / 2, 620, 58, { k: pop(t - 378.9), fill: C.yellow, stroke: C.goldDark, rot: -2, maxW: 1700 });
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
