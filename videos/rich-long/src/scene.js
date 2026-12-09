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
function shipSide(ctx, x, y, s, k, o = {}) {   // a ship in side view: o.kind 'sail' | 'tanker' | 'ice'
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k * (o.flip ? -1 : 1), s * k); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.lineJoin = 'round';
  if (o.kind === 'sail') { ctx.fillStyle = '#5A3A1E'; ctx.beginPath(); ctx.moveTo(-90, 0); ctx.lineTo(90, 0); ctx.lineTo(70, 34); ctx.lineTo(-76, 34); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#3A2A1A'; ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(-30, -130); ctx.moveTo(30, 0); ctx.lineTo(30, -120); ctx.stroke();
    ctx.fillStyle = '#EDE3C8'; ctx.strokeStyle = C.ink; for (const [mx, top] of [[-30, -126], [30, -116]]) { ctx.beginPath(); ctx.moveTo(mx - 34, top + 10); ctx.quadraticCurveTo(mx, top - 4, mx + 34, top + 10); ctx.lineTo(mx + 30, top + 60); ctx.quadraticCurveTo(mx, top + 52, mx - 30, top + 60); ctx.closePath(); ctx.fill(); ctx.stroke(); } }
  else { const ice = o.kind === 'ice'; ctx.fillStyle = ice ? '#C8102E' : '#2B2B33'; ctx.beginPath(); ctx.moveTo(-150, 0); ctx.lineTo(140, 0); ctx.lineTo(ice ? 170 : 160, -8); ctx.lineTo(ice ? 120 : 130, 40); ctx.lineTo(-140, 40); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (ice) { ctx.fillStyle = '#FFF'; ctx.fillRect(-150, 0, 300, 10); ctx.fillStyle = '#F4F1EA'; ctx.fillRect(-60, -70, 120, 70); ctx.strokeRect(-60, -70, 120, 70); ctx.fillStyle = '#C8102E'; ctx.fillRect(-20, -100, 40, 30); ctx.strokeRect(-20, -100, 40, 30); }
    else { ctx.fillStyle = '#F4F1EA'; ctx.fillRect(-140, -56, 70, 56); ctx.strokeRect(-140, -56, 70, 56); ctx.fillStyle = '#B3121B'; ctx.fillRect(-122, -86, 30, 30); ctx.strokeRect(-122, -86, 30, 30); ctx.strokeStyle = '#888'; ctx.lineWidth = 4; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-50 + i * 38, -2); ctx.lineTo(-50 + i * 38, -14); ctx.stroke(); } } }
  ctx.restore(); }
function iconX(ctx, e, x, y, s, k, kx) { emo(ctx, e, x, y, s, k); if (kx > 0) redX(ctx, x, y, s * 1.1, kx); }
function lineTo2(ctx, pts, k, col, w, dash) {   // draw a polyline progressively (pts in screen coords)
  if (k <= 0) return pts[0]; let tot = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; } const L = tot * clamp(k);
  const path = () => { ctx.beginPath(); ctx.moveTo(...pts[0]); let acc = 0; for (let i = 1; i < pts.length; i++) { const d = seg[i - 1]; if (acc + d >= L) { const u = (L - acc) / d; ctx.lineTo(lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)); break; } ctx.lineTo(...pts[i]); acc += d; } };
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash); ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = w + 6; path(); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = w; path(); ctx.stroke(); ctx.restore();
  let acc = 0; for (let i = 1; i < pts.length; i++) { if (acc + seg[i - 1] >= L) { const u = (L - acc) / seg[i - 1]; return [lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)]; } acc += seg[i - 1]; } return pts[pts.length - 1]; }
// claim zones (schematic, after the UN submissions): every one of the big three overlaps the pole
function label(ctx, txt, x, y, k, o = {}) { chip(ctx, txt, x, y, k, { size: o.size || 30, stroke: o.stroke, bg: o.bg }); }
function atlasSeal(ctx, x, y, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.15); ctx.scale(k, k); ctx.strokeStyle = C.gold; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, 0, 92, 0, 7); ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 78, 0, 7); ctx.stroke();
  setFont(ctx, 'Montserrat', 32); ctx.fillStyle = C.gold; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('ATLASLY', 0, -4); setFont(ctx, 'Montserrat', 13); ctx.fillText('EVERY BORDER HAS A STORY', 0, 28); ctx.restore(); }
Object.assign(ISO_FLAG, {
  tha: triH(['#A51931', '#F4F5F8', '#2D2A4A', '#2D2A4A', '#F4F5F8', '#A51931']),
  phl: (g, x, y, w, h) => { g.fillStyle = '#0038A8'; g.fillRect(x, y, w, h / 2); g.fillStyle = '#CE1126'; g.fillRect(x, y + h / 2, w, h / 2); g.fillStyle = '#FFF'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w * 0.43, y + h / 2); g.lineTo(x, y + h); g.closePath(); g.fill(); g.fillStyle = '#FCD116'; g.beginPath(); g.arc(x + w * 0.15, y + h / 2, h * 0.1, 0, 7); g.fill(); },
  sov: (g, x, y, w, h) => { g.fillStyle = '#CC0000'; g.fillRect(x, y, w, h); g.fillStyle = '#FFD700'; starPath(g, x + w * 0.16, y + h * 0.2, h * 0.08); g.fill(); g.strokeStyle = '#FFD700'; g.lineWidth = Math.max(1, h * 0.05); g.beginPath(); g.arc(x + w * 0.16, y + h * 0.42, h * 0.1, Math.PI * 0.1, Math.PI * 1.1); g.stroke(); },
  eu: (g, x, y, w, h) => { g.fillStyle = '#003399'; g.fillRect(x, y, w, h); g.fillStyle = '#FFCC00'; for (let i = 0; i < 12; i++) { starPath(g, x + w / 2 + Math.cos(i * Math.PI / 6) * h * 0.33, y + h / 2 + Math.sin(i * Math.PI / 6) * h * 0.33, h * 0.06); g.fill(); } },
});
function sea(ctx, t, top = 560, o = {}) {   // side-view sky + sea with swell
  let g = ctx.createLinearGradient(0, 0, 0, top); g.addColorStop(0, o.dusk ? '#4A5D7A' : '#8FC6E0'); g.addColorStop(1, o.dusk ? '#C9A7A0' : '#E3F4FB'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, top);
  ctx.fillStyle = 'rgba(255,255,255,0.7)'; for (let i = 0; i < 4; i++) { const x = ((i * 530 - t * 18) % (W + 400) + W + 400) % (W + 400) - 200; ctx.beginPath(); ctx.ellipse(x, 120 + i * 40, 130, 26, 0, 0, 7); ctx.ellipse(x + 70, 104 + i * 40, 80, 26, 0, 0, 7); ctx.fill(); }
  g = ctx.createLinearGradient(0, top, 0, H); g.addColorStop(0, '#2C7A8C'); g.addColorStop(1, '#0E3248'); ctx.fillStyle = g; ctx.fillRect(0, top, W, H - top);
  ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 3; for (let i = 0; i < 7; i++) { ctx.beginPath(); for (let x = 0; x <= W; x += 30) ctx.lineTo(x, top + 30 + i * 70 + Math.sin(x * 0.02 + t * (2 + (o.speed || 0)) + i) * 6); ctx.stroke(); } }
function panel(ctx, x, y, w, h, k, col = 'rgba(11,13,18,0.85)', stroke = C.gold) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = col; ctx.strokeStyle = stroke; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 24); ctx.fill(); ctx.stroke(); ctx.restore(); }
function txt(ctx, s, x, y, size, k = 1, col = '#FFF', font = 'Montserrat') { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); setFont(ctx, font, size); ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, 0); ctx.restore(); }
function bar(ctx, x, base, w, hmax, v, col, lab, k) { if (k <= 0) return; const h = hmax * v * easeOut(clamp(k)); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(x - w / 2, base - h, w, h); ctx.strokeRect(x - w / 2, base - h, w, h); }
function pointAt(pts, u) { let tot = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; } let L = tot * clamp(u), acc = 0; for (let i = 1; i < pts.length; i++) { if (acc + seg[i - 1] >= L) { const v = (L - acc) / seg[i - 1]; return [lerp(pts[i - 1][0], pts[i][0], v), lerp(pts[i - 1][1], pts[i][1], v)]; } acc += seg[i - 1]; } return pts[pts.length - 1]; }
const WS = 'rgba(255,255,255,0.95)';
const NOSUBS = new URLSearchParams(location.search).has('nosubs');
function drawText(ctx, t) { if (NOSUBS) return; for (const [t0, t1, s] of CAPTIONS) { const k = win(t, t0, t1, .2, .14); if (k > 0) { setFont(ctx, CAPTION.font, CAPTION.size); const w = Math.min(1700, ctx.measureText(s).width) + 56; ctx.save(); ctx.globalAlpha = 0.5 * clamp(k); ctx.fillStyle = '#05080A'; ctx.beginPath(); ctx.roundRect(W / 2 - w / 2, CAPTION.y + 80 - 36, w, 72, 18); ctx.fill(); ctx.restore(); styledText(ctx, s, W / 2, CAPTION.y + 80, CAPTION.size, { k, shadow: CAPTION.shadow, maxW: 1700 }); } } }
function vignette(ctx) { const g = ctx.createRadialGradient(W / 2, H * .5, H * .45, W / 2, H * .5, H * 1.0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.4)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }

// ================================================================== Why are some countries rich and others poor? (16:9)
Object.assign(ISO_FLAG, {
  chl: (g, x, y, w, h) => { g.fillStyle = '#D52B1E'; g.fillRect(x, y, w, h); g.fillStyle = '#FFF'; g.fillRect(x, y, w, h / 2); g.fillStyle = '#0039A6'; g.fillRect(x, y, h / 2, h / 2); g.fillStyle = '#FFF'; starPath(g, x + h / 4, y + h / 4, h * 0.13); g.fill(); },
  bol: triH(['#D52B1E', '#F9E300', '#007934']),
  esp: triH(['#AA151B', '#F1BF00', '#F1BF00', '#AA151B']),
  che: (g, x, y, w, h) => { g.fillStyle = '#D52B1E'; g.fillRect(x, y, w, h); g.fillStyle = '#FFF'; const s = h * 0.18, cx = x + w / 2, cy = y + h / 2; g.fillRect(cx - s / 2, cy - s * 1.6, s, s * 3.2); g.fillRect(cx - s * 1.6, cy - s / 2, s * 3.2, s); },
  sgp: (g, x, y, w, h) => { g.fillStyle = '#FFF'; g.fillRect(x, y, w, h); g.fillStyle = '#EF3340'; g.fillRect(x, y, w, h / 2); g.fillStyle = '#FFF'; g.beginPath(); g.arc(x + w * 0.16, y + h * 0.25, h * 0.15, 0, 7); g.fill(); g.fillStyle = '#EF3340'; g.beginPath(); g.arc(x + w * 0.2, y + h * 0.25, h * 0.14, 0, 7); g.fill(); },
  kor: (g, x, y, w, h) => { g.fillStyle = '#FFF'; g.fillRect(x, y, w, h); const cx = x + w / 2, cy = y + h / 2, r = h * 0.22; g.fillStyle = '#003478'; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); g.fillStyle = '#C60C30'; g.beginPath(); g.arc(cx, cy, r, Math.PI, 0); g.fill(); g.fillStyle = '#111'; for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.fillRect(cx + dx * w * 0.3 - h * 0.07, cy + dy * h * 0.3 - h * 0.06, h * 0.14, h * 0.12); },
});
const NIGHT = '#151B22';
function wmap(ctx, c, o = {}) {   // Mercator map (kit cam/camMatrix): 'det' when zoomed in, 'wide' for the globe
  ctx.fillStyle = o.night ? '#05090E' : C.ocean; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = o.night ? 0.3 : 0.7; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  const M = camMatrix(c), land = new Path2D(); land.addPath(wpath(c.z >= 14 ? 'det' : 'wide'), M);
  if (!o.night) { ctx.save(); ctx.translate(7, 10); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fill(land, 'evenodd'); ctx.restore(); ctx.save(); ctx.strokeStyle = 'rgba(44,106,120,0.6)'; ctx.lineWidth = 12; ctx.stroke(land); ctx.restore(); }
  ctx.fillStyle = o.night ? NIGHT : (o.land || C.land); ctx.fill(land, 'evenodd');
  ctx.save(); ctx.clip(land, 'evenodd'); ctx.globalAlpha = o.night ? 0.25 : 0.85; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  if (o.dim) { ctx.save(); ctx.clip(land, 'evenodd'); ctx.fillStyle = 'rgba(30,30,24,' + (0.45 * o.dim) + ')'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  ctx.strokeStyle = o.night ? '#2E3A46' : C.coast; ctx.lineWidth = 2; ctx.stroke(land); return land; }
const scr = (c, pts) => pts.map(([lo, la]) => P(c, lo, la));
function lineGeo(lines) { return lines.map(l => { const a = []; for (let i = 0; i < l.length; i += 2) a.push([l[i], l[i + 1]]); return a; }); }
function river(ctx, c, pts, col, w, k = 1, t = 0, flow = false) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = 0.4; lineTo2(ctx, scr(c, pts), k, col, w + 10); ctx.restore();
  ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 16; lineTo2(ctx, scr(c, pts), k, col, w); ctx.restore();
  if (flow) { ctx.save(); ctx.lineDashOffset = -t * 60; lineTo2(ctx, scr(c, pts), k, 'rgba(255,255,255,0.85)', Math.max(2, w * 0.35), [18, 46]); ctx.restore(); } }
const RIV = '#5FD3FF', GOLDB = '#F4C542';
function latStrip(ctx, c, la0, la1, col, a, land) {   // a band of latitude, optionally clipped to land
  if (a <= 0) return; const y0 = P(c, 0, la1)[1], y1 = P(c, 0, la0)[1]; ctx.save(); if (land) ctx.clip(land, 'evenodd'); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(0, y0, W, y1 - y0); ctx.restore(); }
function latLine(ctx, c, la, col, k, lab) { if (k <= 0) return; const y = P(c, 0, la)[1]; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.setLineDash([18, 12]); ctx.globalAlpha = clamp(k); ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W * clamp(k * 1.5), y); ctx.stroke(); ctx.restore(); if (lab) chip(ctx, lab, 150, y - 26, pop(k), { size: 24 }); }
function lights(ctx, c, key, n, seed, col, k, t, size = 5) {   // scattered city lights inside a country (illustrative)
  if (k <= 0) return; const M = camMatrix(c), p = new Path2D(); p.addPath(wpath(key), M); const r = rnd(seed); ctx.save(); ctx.clip(p, 'evenodd'); ctx.globalCompositeOperation = 'lighter';
  const b = GEO[key].flat ? null : null; let pts = 0, tries = 0; const [x0, y0] = P(c, 124, 43.2), [x1, y1] = P(c, 130.5, 33);
  while (pts < n && tries < n * 30) { tries++; const x = lerp(x0, x1, r()), y = lerp(y0, y1, r()); if (!ctx.isPointInPath(p, x, y, 'evenodd')) continue; pts++; const s = size * (0.5 + r() * 1.3) * (1 + 0.15 * Math.sin(t * 3 + pts)); const g = ctx.createRadialGradient(x, y, 0, x, y, s * 3); g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,200,80,0)'); ctx.globalAlpha = clamp(k) * (0.6 + r() * 0.4); ctx.fillStyle = g; ctx.fillRect(x - s * 3, y - s * 3, s * 6, s * 6); }
  ctx.restore(); }
function port(ctx, x, y, s, k, iso, t) {   // a harbour: quay, crane and the flag of whoever controls it
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.lineJoin = 'round';
  ctx.fillStyle = '#7A5A3A'; ctx.fillRect(-60, -6, 120, 20); ctx.strokeRect(-60, -6, 120, 20); ctx.fillStyle = '#C8B48A'; ctx.fillRect(-34, -46, 44, 40); ctx.strokeRect(-34, -46, 44, 40);
  ctx.fillStyle = '#F2B830'; ctx.fillRect(22, -96, 12, 90); ctx.strokeRect(22, -96, 12, 90); ctx.fillRect(16, -108, 64, 12); ctx.strokeRect(16, -108, 64, 12); ctx.beginPath(); ctx.moveTo(72, -96); ctx.lineTo(72, -66); ctx.stroke(); ctx.restore();
  if (iso) poleFlag(ctx, iso, x - 30 * s * k, y - 44 * s * k, 0.55 * s * k, 1, t); }
function coinStack(ctx, x, y, n, k, w = 90) { if (k <= 0) return; const m = Math.round(n * clamp(k)); for (let i = 0; i < m; i++) { const yy = y - i * 16; ctx.fillStyle = '#C9971F'; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, yy, w / 2, 12, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#F4D03F'; ctx.beginPath(); ctx.ellipse(x, yy - 4, w / 2, 12, 0, 0, 7); ctx.fill(); ctx.stroke(); } }
function card(ctx, x, y, s, k, flip, face = {}, rot = 0) {   // a playing card; flip 0 = back, 1 = face
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const f = Math.cos(Math.PI * clamp(flip)); ctx.scale(s * k * Math.max(0.04, Math.abs(f)), s * k);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(-86, -116, 180, 250, 18); ctx.fill();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillStyle = f > 0 ? '#22324A' : (face.bg || '#FBF6E9'); ctx.beginPath(); ctx.roundRect(-90, -125, 180, 250, 18); ctx.fill(); ctx.stroke();
  if (f > 0) { ctx.strokeStyle = C.gold; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(-74, -109, 148, 218, 12); ctx.stroke(); ctx.fillStyle = C.gold; for (let i = -2; i <= 2; i++) for (let j = -3; j <= 3; j++) { ctx.beginPath(); ctx.arc(i * 26, j * 28, 4, 0, 7); ctx.fill(); } }
  else { styledText(ctx, face.icon || '?', 0, -22, 96, { shadow: 0 }); setFont(ctx, 'Montserrat', 24); ctx.fillStyle = face.col || C.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; (face.lab || '').split('\n').forEach((l, i) => ctx.fillText(l, 0, 66 + i * 28)); }
  ctx.restore(); }
function navyBoat(ctx, x, y, s, k, t) { if (k <= 0) return; ctx.save(); ctx.translate(x, y + Math.sin(t * 2.5) * 3); ctx.scale(s * k, s * k); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.lineJoin = 'round';
  ctx.fillStyle = '#7D8A96'; ctx.beginPath(); ctx.moveTo(-120, -10); ctx.lineTo(130, -10); ctx.lineTo(100, 26); ctx.lineTo(-100, 26); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#E8ECEF'; ctx.fillRect(-50, -50, 80, 40); ctx.strokeRect(-50, -50, 80, 40); ctx.fillRect(-30, -72, 36, 22); ctx.strokeRect(-30, -72, 36, 22);
  ctx.beginPath(); ctx.moveTo(0, -72); ctx.lineTo(0, -120); ctx.stroke(); ctx.restore(); poleFlag(ctx, 'bol', x + 2 * s * k, y - 118 * s * k, 0.45 * s * k, 1, t, 1); }
function bargeSide(ctx, x, y, s, k, n = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; for (let i = 0; i < n; i++) { const bx = -i * 250; ctx.fillStyle = '#4E5B63'; ctx.beginPath(); ctx.moveTo(bx - 115, -30); ctx.lineTo(bx + 115, -30); ctx.lineTo(bx + 100, 20); ctx.lineTo(bx - 100, 20); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#E2B84A'; ctx.beginPath(); ctx.moveTo(bx - 100, -30); ctx.quadraticCurveTo(bx, -88, bx + 100, -30); ctx.closePath(); ctx.fill(); ctx.stroke(); } ctx.restore(); }
function arrowPath(ctx, pts, k, col = C.gold, w = 9) { if (k <= 0) return; const end = lineTo2(ctx, pts, k, col, w); if (pts.length < 2) return; let i = 1, L = 0; const tot = pts.slice(1).reduce((a, p, j) => a + Math.hypot(p[0] - pts[j][0], p[1] - pts[j][1]), 0) * clamp(k); for (; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (L + d >= tot) break; L += d; } const a = pts[Math.min(i, pts.length - 1)], b = pts[Math.max(0, Math.min(i, pts.length - 1) - 1)], ang = Math.atan2(a[1] - b[1], a[0] - b[0]);
  ctx.save(); ctx.translate(end[0], end[1]); ctx.rotate(ang); ctx.fillStyle = col; ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(w * 2.4, 0); ctx.lineTo(-w * 1.2, -w * 1.8); ctx.lineTo(-w * 1.2, w * 1.8); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
function ticker(ctx, t, items, x, y, gap) { items.forEach(([e, lab, t0], i) => { emo(ctx, e, x + i * gap, y, 70, pop(t - t0)); chip(ctx, lab, x + i * gap, y + 70, pop(t - t0 - 0.05), { size: 24 }); }); }
function hdr(ctx, s, k, o = {}) { chip(ctx, s, W / 2, o.y || 70, k, { size: o.size || 38, stroke: o.stroke || C.gold, bg: o.bg }); }
function plateau(ctx, t, o = {}) {   // cross-section: sea, steep edge, high flat plateau ("a giant table")
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#8FC6E3'); g.addColorStop(1, '#D7ECF5'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = C.ocean; ctx.fillRect(0, 760, 560, H - 760); ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 4; for (let i = 0; i < 4; i++) { ctx.beginPath(); for (let x = 0; x <= 560; x += 10) ctx.lineTo(x, 790 + i * 50 + Math.sin(x * 0.04 + t * 3 + i) * 6); ctx.stroke(); }
  ctx.fillStyle = C.land; ctx.strokeStyle = C.coast; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(560, H); ctx.lineTo(560, 760); ctx.lineTo(620, 740); ctx.lineTo(670, 560); ctx.lineTo(700, 420); ctx.lineTo(740, 340); ctx.lineTo(W, 340); ctx.lineTo(W, H); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.globalAlpha = 0.6; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fill(); ctx.restore();
  if (o.table > 0) { ctx.save(); ctx.globalAlpha = clamp(o.table); ctx.fillStyle = '#9C6B3C'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.fillRect(720, 300, 1100, 44); ctx.strokeRect(720, 300, 1100, 44); for (const lx of [740, 1770]) { ctx.fillRect(lx, 344, 36, 420); ctx.strokeRect(lx, 344, 36, 420); } ctx.restore(); }
  if (o.river > 0) { const x1 = lerp(W, 740, clamp(o.river)); ctx.save(); ctx.fillStyle = 'rgba(95,211,255,0.95)'; ctx.fillRect(x1, 316, W - x1, 26); ctx.fillStyle = 'rgba(255,255,255,0.85)'; for (let x = x1; x < W; x += 60) ctx.fillRect(x + ((t * 120) % 60), 322, 22, 6); ctx.restore(); }
  if (o.fall > 0) { ctx.save(); ctx.strokeStyle = 'rgba(95,211,255,0.95)'; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(740, 330); ctx.lineTo(700, 430); ctx.lineTo(670, 570); ctx.lineTo(620, 745); ctx.stroke(); ctx.restore(); ctx.save(); ctx.globalAlpha = clamp(o.fall);
    ctx.fillStyle = 'rgba(255,255,255,0.9)'; for (let j = 0; j < 12; j++) { const u = (t * 1.4 + j / 12) % 1; ctx.beginPath(); ctx.arc(lerp(740, 620, u) + Math.sin(j * 3 + t * 6) * 10, lerp(340, 745, u), 10 + 8 * u, 0, 7); ctx.fill(); }
    for (let j = 0; j < 6; j++) { ctx.beginPath(); ctx.arc(590 + Math.sin(t * 7 + j) * 34, 762 + Math.cos(t * 5 + j) * 8, 16, 0, 7); ctx.fill(); } ctx.restore(); } }
function soil(ctx, t, o = {}) {   // cross-section of tropical soil: rain washes the nutrients down and away
  const g = ctx.createLinearGradient(0, 0, 0, 420); g.addColorStop(0, '#6E8796'); g.addColorStop(1, '#A9BFC9'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 420);
  const fade = clamp(o.worn || 0); ctx.fillStyle = mixCol('#5B3A22', '#9C8D7A', fade); ctx.fillRect(0, 420, W, 260); ctx.fillStyle = '#7A5A3A'; ctx.fillRect(0, 680, W, H - 680); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 420); ctx.lineTo(W, 420); ctx.stroke();
  const r = rnd(11); for (let i = 0; i < 140; i++) { const x = r() * W, y0 = 440 + r() * 220, drift = clamp(o.wash || 0) * (300 + r() * 300); const y = y0 + drift; if (y > H) continue; ctx.fillStyle = 'rgba(244,208,63,' + (0.9 * (1 - clamp((o.wash || 0) * 0.8))) + ')'; ctx.beginPath(); ctx.arc(x, y, 7, 0, 7); ctx.fill(); }
  if (o.rain > 0) { ctx.save(); ctx.globalAlpha = clamp(o.rain); ctx.strokeStyle = 'rgba(210,235,255,0.85)'; ctx.lineWidth = 3; const rr = rnd(3); for (let i = 0; i < 160; i++) { const x = rr() * W, y = ((rr() * 420 + t * 900) % 420); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 8, y + 30); ctx.stroke(); } ctx.restore(); }
  if (o.trees > 0) for (let i = 0; i < 9; i++) emo(ctx, '🌳', 120 + i * 210, 330, 190, pop(o.trees - i * 0.04));
  if (o.stumps > 0) for (let i = 0; i < 9; i++) emo(ctx, '🪵', 120 + i * 210, 395, 80, pop(o.stumps - i * 0.04)); }
// ------------------------------------------------------------------ cameras (Mercator; kit cam(cx, lat, z, sy))
const SAM = cam(-67.5, -20.5, 52, 470), ANTO = cam(-69.2, -21.5, 95, 470), TITI = cam(-69.2, -15.9, 230, 470), WORLD = cam(12, 18, 5.6, 470), KORE = cam(127.6, 38.0, 105, 470),
  TURK = cam(40, 37.5, 38, 470), EURA = cam(55, 40, 9.2, 500), AMER = cam(-80, 8, 6.6, 470), EURO = cam(10, 49, 21, 470), NAM = cam(-78, 43.5, 23, 470), AFR = cam(18, 0, 11.4, 470),
  CNG = cam(19, -3.5, 46, 470), LOWC = cam(13.9, -5.15, 300, 470), EAF = cam(34.6, -1.3, 85, 470), SWI = cam(7.2, 49.4, 52, 470), SING = cam(104, 1.2, 60, 470), BOLT = cam(-68.5, -20.5, 60, 470);
let CG = null, RH = null;
function RHINE() { return RH || (RH = lineGeo(GEO.riv.rhine).concat([[[8.88, 47.66], [8.3, 47.6], [7.59, 47.56], [7.55, 48.0], [7.8, 48.5], [8.23, 48.97]]])); }
function congo() { if (CG) return CG; const m = lineGeo([GEO.riv.congo[4]])[0]; const iK = m.findIndex(([x, y]) => x < 15.45 && y < -4.0), iM = m.findIndex(([x]) => x < 13.47);
  return (CG = { up: m.slice(0, iK + 1), rap: m.slice(iK, iM + 1), est: [[13.47, -5.82]].concat(m.slice(iM), [[12.75, -5.98], [12.25, -6.06]]), all: m.concat([[12.75, -5.98], [12.25, -6.06]]), trib: lineGeo(GEO.riv.congo.slice(0, 4)) }); }
function along(c, pts, u) { return pointAt(scr(c, pts), u); }
const BOLC = '#F2C230', CHLC = '#E2463A';
function bolMap(ctx, c, t, o = {}) { const land = wmap(ctx, c); fillW(ctx, c, 'bol', BOLC, 0.55); fillW(ctx, c, 'chl', CHLC, 0.32); fillW(ctx, c, 'per', '#8FB339', 0.18);
  if (o.lost !== undefined) fillW(ctx, c, 'antof', mixCol(BOLC, CHLC, clamp(o.lost)), 0.6 + 0.25 * clamp(o.lost), clamp(o.lost) > 0 && clamp(o.lost) < 1 ? '#FFF' : null);
  fillW(ctx, c, 'titicaca', C.ocean, 1); strokeW(ctx, c, 'titicaca', C.coast, 2); return land; }

// ------------------------------------------------------------------ chapters
function c1(ctx, t) {   // 0–12.42 cold open: 1879, Chile takes Antofagasta; Bolivia loses its coast
  const c = camMix(SAM, ANTO, (t - 0.2) / 4.5), lost = clamp((t - 9.5) / 0.5); bolMap(ctx, c, t, { lost });
  const [ax, ay] = P(c, -70.4, -23.65); port(ctx, ax - 40, ay + 30, 1.3, pop(t - 3.9), lost < 0.5 ? 'bol' : 'chl', t); chip(ctx, 'ANTOFAGASTA', ax - 60, ay + 80, pop(t - 4.05) * popOut(9.4 - t), { size: 30 });
  stamp(ctx, '1879', 230, 120, t, 0.11, { size: 96, rot: -6, bg: WS, color: '#5A3A1E', until: 7.0 });
  const mu = easeIO(clamp((t - 2.32) / 1.8)); for (let i = 0; i < 3; i++) person(ctx, 'chl_soldier', lerp(-200 + i * 130, 190 + i * 125, mu), 820 + (i % 2) * 24, 210, { k: pop(t - 2.32 - i * 0.1) * popOut(7.0 - t), sq: 0.02 * Math.sin(t * 9 + i) });
  if (t > 2.3 && t < 7.0) chip(ctx, 'CHILE', 320, 560, pop(t - 2.4) * popOut(7.0 - t), { size: 32, bg: '#0039A6', stroke: '#FFF' });
  const [bx, by] = P(c, -65.5, -17.5); chip(ctx, 'BOLIVIA', bx, by, pop(t - 0.4), { size: 40, bg: '#007934', stroke: '#FFF' });
  odometer(ctx, t, 7.38, 0.8, 1879, 1884, (v) => String(Math.round(v)), 230, 120, 96, { k: 1 });
  if (t > 9.5) { person(ctx, 'bol_sad', 1500, 900, 240, { k: pop(t - 10.2), sq: 0.015 * Math.sin(t * 5) }); stamp(ctx, 'COAST: GONE', 1300, 190, t, 10.38, { size: 70, rot: -5, bg: WS, color: '#BA0C2F' }); }
  if (t > 11.0) chip(ctx, 'FOR GOOD', 1300, 300, pop(t - 11.15), { size: 34, stroke: C.red });
}
function c2(ctx, t) {   // today: Chile 4x richer; a navy on a lake; the promise (follow a seed, see Bolivia's cards). Real-time words.
  const r = REAL(t), tB = WT(2, 'bolivia'), tF = WT(2, 'how') - 0.2, tc = WT(2, 'chile');
  if (r < tB - 0.1) { parchment(ctx, r, 1); hdr(ctx, 'WEALTH PER PERSON TODAY', pop(r - WT(2, 'today')), { stroke: C.yellow });
    person(ctx, 'chl', 520, 930, 300, { k: pop(r - tc), sq: 0.015 * Math.sin(r * 5) }); coinStack(ctx, 780, 880, 28, (r - tc - 0.2) / 1.4); chip(ctx, 'CHILE', 520, 470, pop(r - tc - 0.05), { size: 30, bg: '#0039A6', stroke: '#FFF' });
    person(ctx, 'bol_sad', 1240, 930, 300, { k: pop(r - tc - 0.25), sq: 0.015 * Math.sin(r * 5) }); coinStack(ctx, 1500, 880, 6, (r - tc - 0.35) / 0.8); chip(ctx, 'BOLIVIA', 1240, 470, pop(r - tc - 0.3), { size: 30, bg: '#007934', stroke: '#FFF' });
    stamp(ctx, '4× RICHER', 780, 230, r, WT(2, 'four'), { size: 84, rot: -6, bg: WS, color: '#1E9E57' }); return; }
  if (r < tF - 0.1) { const c = camMix(ANTO, TITI, (r - tB) / 1.2); bolMap(ctx, c, r, { lost: 1 });
    const [lx, ly] = P(c, -69.35, -15.85); navyBoat(ctx, lx, ly, 1.0, pop(r - tB - 0.3), r); chip(ctx, 'LAKE TITICACA', lx, ly + 110, pop(r - tB - 0.5), { size: 30 });
    person(ctx, 'bol_sailor', 1580, 960, 300, { k: pop(r - tB - 0.2), sq: 0.015 * Math.sin(r * 5) });
    odometer(ctx, r, WT(2, 'five'), 0.8, 0, 5000, (v) => Math.round(v).toLocaleString('en-US') + ' SAILORS', 960, 120, 76);
    stamp(ctx, 'ON A LAKE', 560, 300, r, WT(2, 'on') + 0.1, { size: 80, rot: -6, bg: WS, color: '#0B5E8A' }); return; }
  darkBg(ctx, '#0E2A20', '#1C4A36'); hdr(ctx, 'HOW CAN A MAP DO THAT?', pop(r - tF - 0.2), { stroke: C.yellow });   // the map deals every country a hand
  const td = WT(2, 'deals'), tv = WT(2, 'very'), tc1 = WT(2, 'chile', 1), tb1 = WT(2, 'bolivia', 1);
  emo(ctx, '🗺️', W / 2, 540, 240 * (1 + 0.03 * Math.sin(r * 4)), pop(r - WT(2, 'map')) * popOut(td + 0.25 - r));
  person(ctx, 'chl', 470, 1010, 280, { k: pop(r - td + 0.3), sq: 0.015 * Math.sin(r * 5) }); chip(ctx, 'CHILE', 470, 560, pop(r - tc1), { size: 30, bg: '#0039A6', stroke: '#FFF' });
  person(ctx, 'bol_sad', 1450, 1010, 280, { k: pop(r - td + 0.2), sq: 0.015 * Math.sin(r * 5) }); chip(ctx, 'BOLIVIA', 1450, 560, pop(r - tb1), { size: 30, bg: '#007934', stroke: '#FFF' });
  [470, 1450].forEach((px, h) => [-1, 0, 1].forEach((d, i) => { const t0 = td + 0.25 + (h * 3 + i) * 0.12, u = easeOut(clamp((r - t0) / 0.4));
    if (u > 0) card(ctx, lerp(W / 2, px + d * 150, u), lerp(-200, 330, u), 0.8, 1, 0, {}, d * 0.12 * u); }));
  if (r > tv - 0.1) chip(ctx, 'VERY DIFFERENT HANDS', W / 2, 760, pop(r - tv), { size: 40, stroke: C.yellow });
  if (r > WT(2, 'what') - 0.1) chip(ctx, 'WHAT WAS BOLIVIA HOLDING?', 1450, 475, pop(r - WT(2, 'what')), { size: 28, bg: '#007934', stroke: '#FFF' });
}
function c3(ctx, t) {   // 26.35–44.17 the map answer: mild + near water = 8% of land, half the economy
  const land = wmap(ctx, WORLD, { dim: clamp((t - 34.0) / 0.6) }); hdr(ctx, "MONEY ISN'T RANDOM", pop(t - 26.62) * popOut(28.3 - t));
  if (t > 28.2 && t < 31.0) { const r = rnd(7); for (let i = 0; i < 26; i++) { const lo = -120 + r() * 250, la = -30 + r() * 85; const [x, y] = P(WORLD, lo, la); emo(ctx, '💰', x, y, 38, pop(t - 28.4 - i * 0.03) * popOut(31.0 - t)); } chip(ctx, "THE WORLD'S MONEY", W / 2, 70, pop(t - 28.76) * popOut(31.0 - t), { size: 38, stroke: C.yellow }); }
  const mild = clamp((t - 31.84) / 0.5) * (1 - clamp((t - 34.2) / 0.6)); latStrip(ctx, WORLD, 23.5, 60, '#7CC36B', 0.55 * mild, land); latStrip(ctx, WORLD, -50, -23.5, '#7CC36B', 0.55 * mild, land);
  const tro = clamp((t - 32.61) / 0.4) * (1 - clamp((t - 34.2) / 0.6)); latStrip(ctx, WORLD, -23.5, 23.5, '#E2463A', 0.45 * tro, land); if (tro > 0) { const [x, y] = P(WORLD, -40, 0); chip(ctx, 'NOT TROPICAL ✗', 960, y, pop(t - 32.61) * tro, { size: 32, stroke: C.red }); }
  const fro = clamp((t - 33.44) / 0.4) * (1 - clamp((t - 34.2) / 0.6)); latStrip(ctx, WORLD, 60, 84, '#DFF4FB', 0.6 * fro, land); if (fro > 0) chip(ctx, 'NOT FROZEN ✗', 960, P(WORLD, 0, 66)[1], pop(t - 33.44) * fro, { size: 32, stroke: '#9ED5EA' });
  if (mild > 0) chip(ctx, 'MILD ✓', 1500, P(WORLD, 0, 42)[1], pop(t - 31.84) * mild, { size: 32, stroke: '#7CC36B' });
  if (t > 34.0) { fillW(ctx, WORLD, 'band', GOLDB, 0.95 * clamp((t - 34.16) / 1.2), '#FFE68A'); chip(ctx, 'MILD + NEAR A COAST OR BIG RIVER', W / 2, 70, pop(t - 34.4), { size: 36, stroke: GOLDB }); }
  if (t > 36.7) { panel(ctx, 420, 830, 660, 150, pop(t - 37.0)); odometer(ctx, t, 37.5, 0.7, 0, 8, (v) => '~' + Math.round(v) + '% OF THE LAND', 420, 830, 54, { rot: 0 }); }
  if (t > 39.0) { panel(ctx, 1440, 830, 820, 150, pop(t - 39.26), 'rgba(11,13,18,0.85)', GOLDB); odometer(ctx, t, 41.41, 0.8, 0, 50, (v) => '~' + Math.round(v) + '% OF THE ECONOMY', 1440, 830, 54, { rot: 0 }); if (t > 39.5 && t < 41.41) txt(ctx, 'ONE FAMOUS STUDY', 1440, 830, 40, pop(t - 39.6), C.yellow); }
}
function c4(ctx, t) {   // 44.17–61.55 not everything (the two Koreas) — the map deals the cards — follow a seed of wheat
  if (t < 53.0) { const night = clamp((t - 47.6) / 0.6); if (night < 1) { wmap(ctx, WORLD); fillW(ctx, WORLD, 'band', GOLDB, 0.95); kinetic(ctx, 'WHY THERE?', 200, pop(t - 44.39), 120); chip(ctx, "THE MAP ISN'T DESTINY", W / 2, 360, pop(t - 46.15), { size: 40 }); }
    if (night > 0) { ctx.save(); ctx.globalAlpha = night; wmap(ctx, KORE, { night: 1 }); lights(ctx, KORE, 'kor', 380, 3, 'rgba(255,214,110,1)', clamp((t - 48.5) / 1.0), t, 5); lights(ctx, KORE, 'prk', 6, 9, 'rgba(255,214,110,1)', clamp((t - 48.5) / 1.0), t, 4); ctx.restore();
      const [nx, ny] = P(KORE, 126.6, 40.3), [sx, sy] = P(KORE, 128, 36.2); chip(ctx, 'NORTH KOREA', nx, ny, pop(t - 48.0), { size: 34 }); chip(ctx, 'SOUTH KOREA', sx + 40, sy + 60, pop(t - 48.4), { size: 34 });
      person(ctx, 'prk', 360, 960, 280, { k: pop(t - 48.1), sq: 0.015 * Math.sin(t * 5) }); person(ctx, 'kor', 1560, 960, 280, { k: pop(t - 48.5), flip: true, sq: 0.015 * Math.sin(t * 5) });
      hdr(ctx, 'SAME MAP', pop(t - 49.62) * popOut(51.3 - t), { stroke: C.yellow }); stamp(ctx, '~30× RICHER', 1540, 260, t, 51.48, { size: 80, rot: -6, bg: WS, color: '#1E9E57' }); }
    return; }
  if (REAL(t) < WT(4, 'mountain') - 0.1) { darkBg(ctx, '#0E2A20', '#1C4A36'); rays(ctx, t, 'rgba(244,208,63,0.08)', W / 2, 520); hdr(ctx, 'BUT THE MAP DEALS THE CARDS', pop(t - 53.39), { size: 44, stroke: C.yellow });
    [-1, 0, 1].forEach((d, i) => { const u = easeOut(clamp((t - 53.79 - i * 0.22) / 0.5)); card(ctx, lerp(W / 2, W / 2 + d * 300, u), lerp(-200, 560, u), 1.3, 1, 0, {}, d * 0.12 * u); });
    return; }
  { const r = REAL(t), t0 = WT(4, 'mountain'); const c = camMix(cam(25, 38, 3.2, 470), cam(40, 37.5, 9.2, 470), (r - t0) / 2.0); wmap(ctx, c); const [mx, my] = P(c, 39.8, 37.7);   // the first card lands on a mountain in Turkey
    const u = easeOut(clamp((r - t0) / 0.8)); card(ctx, lerp(W / 2, mx, u), lerp(-160, my - 60, u), lerp(1.1, 0.45, u), 1, 0, {}, 0.35 * (1 - u)); chip(ctx, 'SOUTHEASTERN TURKEY', mx, my + 70, pop(r - WT(4, 'southeastern')), { size: 30 }); }
}
function c5(ctx, t) {   // 61.55–79.63 a mountain in southeastern Turkey; DNA; farming -> storage -> towns -> kings, armies, writing
  if (t < 73.2) { const c = camMix(cam(40, 37.5, 9.2, 470), TURK, (t - 61.6) / 1.3); wmap(ctx, c); fillW(ctx, c, 'tur', '#C9A227', 0.22 * clamp((t - 63.4) / 0.5));
    const [mx, my] = P(c, 39.8, 37.7); emo(ctx, '⛰️', mx, my - 30, 130, pop(t - 62.55)); chip(ctx, 'KARACADAĞ', mx, my + 50, pop(t - 63.0), { size: 30 }); if (t > 63.3) chip(ctx, 'SOUTHEASTERN TURKEY', mx, my + 100, pop(t - 64.11), { size: 26 });
    odometer(ctx, t, 64.8, 0.8, 0, 10000, (v) => Math.round(v).toLocaleString('en-US') + ' YEARS AGO', 960, 90, 64);
    if (t > 66.0) { emo(ctx, '🧬', 1520, 300, 150 * (1 + 0.04 * Math.sin(t * 4)), pop(t - 66.14)); chip(ctx, 'WHEAT DNA', 1520, 410, pop(t - 66.97), { size: 30 }); arrowPath(ctx, [[1440, 330], [1200, 420], [mx + 60, my - 50]], clamp((t - 68.5) / 0.9), C.yellow, 7); if (t > 69.3) chip(ctx, 'TRACED BACK HERE', 1240, 300, pop(t - 69.43), { size: 30, stroke: C.yellow }); }
    if (t > 70.0) { emo(ctx, '🧑‍🌾', mx - 260, my + 170, 120, pop(t - 70.56)); emo(ctx, '🌱', mx - 150, my + 210, 70, pop(t - 71.16)); kinetic(ctx, 'IT CHANGED EVERYTHING', 820, pop(t - 72.03), 70); }
    return; }
  parchment(ctx, t, 1); const steps = [['🌾', 'FARMING', 73.35], ['🏺', 'FOOD YOU\nCAN STORE', 73.94], ['🏘️', 'TOWNS', 76.03], ['👑', 'KINGS', 77.28], ['⚔️', 'ARMIES', 77.91], ['📜', 'WRITING', 78.49]];
  steps.forEach(([e, lab, t0], i) => { const x = 210 + i * 300, y = 460; emo(ctx, e, x, y, 140, pop(t - t0)); lab.split('\n').forEach((l, j) => chip(ctx, l, x, y + 120 + j * 50, pop(t - t0 - 0.05), { size: 30 })); if (i) arrowPath(ctx, [[x - 230, y], [x - 90, y]], clamp((t - t0 + 0.2) / 0.3), '#5A3A1E', 7); });
}
const BAND = [[-8, 40], [2, 45], [13, 42], [23, 39], [40, 37.7], [52, 34], [64, 39], [78, 41], [92, 38], [104, 35], [116, 36]];
function c6(ctx, t) {   // 79.63–106.23 the seed travels: Eurasia is wide; wheat spreads sideways along one band of climate
  const land = wmap(ctx, EURA); const kb = clamp((t - 92.3) / 0.6); latStrip(ctx, EURA, 30, 50, GOLDB, 0.35 * kb, land); if (kb > 0) chip(ctx, 'SAME BAND OF CLIMATE', 1560, P(EURA, 0, 50)[1] - 30, pop(t - 92.52), { size: 28, stroke: GOLDB });
  const [ox, oy] = P(EURA, 39.8, 37.7); emo(ctx, '🌾', ox, oy, 70, 1); hdr(ctx, 'THE SEED STARTS TO TRAVEL', pop(t - 80.11) * popOut(82.0 - t));
  if (t > 81.9 && t < 87.8) { panel(ctx, 1560, 300, 560, 300, pop(t - 82.12)); txt(ctx, 'WHEAT IS PICKY', 1560, 200, 40, pop(t - 82.12), C.yellow); emo(ctx, '🌡️', 1440, 320, 90, pop(t - 83.65)); txt(ctx, 'NEEDS A CLIMATE', 1620, 300, 28, pop(t - 83.65)); txt(ctx, 'LIKE HOME', 1620, 345, 28, pop(t - 84.06)); }
  if (t > 85.2 && t < 92.3) hdr(ctx, 'THE SHAPE OF THE LAND MATTERS', pop(t - 86.04), { stroke: C.yellow });
  if (t > 87.7) { const [sx, sy] = P(EURA, -4, 40), [cx, cy] = P(EURA, 112, 35); const k = clamp((t - 88.4) / 0.9); if (t < 97.2) { arrowPath(ctx, [[ox - 30, oy], [lerp(ox - 30, sx, k), lerp(oy, sy, k)]], k, C.yellow, 9); arrowPath(ctx, [[ox + 30, oy], [lerp(ox + 30, cx, k), lerp(oy, cy, k)]], k, C.yellow, 9); }
    if (t < 92.3) kinetic(ctx, 'EURASIA IS WIDE', 160, pop(t - 88.61), 90); chip(ctx, 'SPAIN', sx, sy + 60, pop(t - 90.56), { size: 28 }); chip(ctx, 'CHINA', cx, cy + 60, pop(t - 91.06), { size: 28 }); }
  if (t > 93.4) { BAND.forEach(([lo, la], i) => { const d = Math.abs(lo - 40); const t0 = lo < 40 ? 95.0 + (40 - lo) / 48 * 0.8 : 96.1 + (lo - 40) / 76 * 0.8; if (lo === 40) return; const [x, y] = P(EURA, lo, la); emo(ctx, '🌾', x, y, 56, pop(t - t0)); }); if (t < 101.5) kinetic(ctx, 'IT SPREADS SIDEWAYS', 160, pop(t - 94.36), 84); }
  if (t > 97.2) { const [sx, sy] = P(EURA, -4, 40), [cx, cy] = P(EURA, 108, 35); person(ctx, 'farm_esp', sx + 40, 960, 230, { k: pop(t - 97.43), sq: 0.015 * Math.sin(t * 5) }); person(ctx, 'farm_chn', cx, 960, 230, { k: pop(t - 98.41), flip: true, sq: 0.015 * Math.sin(t * 5) });
    if (t > 100.4) { emo(ctx, '☀️', sx + 40, 640, 80, pop(t - 101.0)); emo(ctx, '☀️', cx, 640, 80, pop(t - 101.13)); chip(ctx, 'SAME CROP · SAME SUN', W / 2, 900, pop(t - 99.98), { size: 32 }); } }
  if (t > 101.5) { kinetic(ctx, 'AND SO DID…', 160, pop(t - 101.6), 70); [['🐎', 101.74, -14], ['🐄', 102.21, 6], ['🛞', 102.8, 26], ['💡', 103.56, 46]].forEach(([e, t0, off], i) => { const u = ((t - t0) * 0.08 + i * 0.13) % 1; const lo = lerp(-6, 112, (u + i * 0.25) % 1); const [x, y] = P(EURA, lo, 41 + 3 * Math.sin(lo)); emo(ctx, e, x, y - 40, 92, pop(t - t0)); }); }
}
function c7(ctx, t) {   // 106.23–123.66 the Americas are tall: north-south through deserts, jungles, mountains; corn and llamas
  const land = wmap(ctx, AMER); hdr(ctx, 'THE AMERICAS', pop(t - 106.4) * popOut(109.0 - t));
  if (t > 107.5) { const [x0, y0] = P(AMER, -112, 58), [x1, y1] = P(AMER, -70, -50); const k = clamp((t - 107.8) / 0.8); ctx.save(); ctx.globalAlpha = popOut(113.6 - t); const ax = P(AMER, -42, 0)[0]; arrowPath(ctx, [[ax, 540], [ax, lerp(540, 140, k)]], k, C.yellow, 9); arrowPath(ctx, [[ax, 540], [ax, lerp(540, 880, k)]], k, C.yellow, 9); ctx.restore(); if (t < 113.6) kinetic(ctx, 'TALL, NOT WIDE', 160, pop(t - 107.8), 84); }
  const stripes = clamp((t - 113.4) / 0.6); if (stripes > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, P(AMER, -30, 0)[0], H); ctx.clip(); } if (stripes > 0) [[32, 25, '#E9C46A'], [25, 15, '#8FB339'], [15, 5, '#2A9D8F'], [5, -8, '#3A7D44'], [-8, -22, '#B08968'], [-22, -35, '#E9C46A']].forEach(([a, b, col]) => latStrip(ctx, AMER, b, a, col, 0.45 * stripes, land)); if (stripes > 0) ctx.restore();
  [['🏜️', -108, 30, 111.72], ['🌴', -78, 7, 112.22], ['⛰️', -70, -18, 112.83]].forEach(([e, lo, la, t0]) => { const [x, y] = P(AMER, lo, la); emo(ctx, e, x, y, 120, pop(t - t0) * popOut(115.3 - t)); });
  if (t > 109.1 && t < 115.3) { arrowPath(ctx, scr(AMER, [[-100, 50], [-104, 30], [-88, 14], [-76, 4], [-72, -16], [-68, -35]]), clamp((t - 109.5) / 3.0), '#FFFFFF', 7); }
  if (t > 113.4 && t < 115.4) chip(ctx, 'A NEW CLIMATE EVERY FEW HUNDRED MILES', W / 2, 70, pop(t - 113.9), { size: 34, stroke: C.yellow });
  if (t > 115.4) { const [mx, my] = P(AMER, -99, 19), [ux, uy] = P(AMER, -84, 37); emo(ctx, '🌽', mx, my, 80, pop(t - 115.67)); chip(ctx, 'MEXICO', mx - 90, my + 60, pop(t - 116.46), { size: 26 });
    arrowPath(ctx, [[mx + 20, my - 40], [lerp(mx, ux, 0.5) + 60, lerp(my, uy, 0.5)], [ux, uy + 30]], clamp((t - 116.6) / 2.6), C.yellow, 7); if (t > 118.5) emo(ctx, '🌽', ux, uy, 70, pop(t - 119.25)); chip(ctx, 'EASTERN U.S.', ux + 40, uy - 60, pop(t - 119.25), { size: 26 });
    if (t > 116.8) chip(ctx, 'TOOK THOUSANDS OF YEARS TO SPREAD', 640, 160, pop(t - 116.91), { size: 34, stroke: C.yellow }); }
  if (t > 120.3) { const [lx, ly] = P(AMER, -71, -14), [px, py] = P(AMER, -79, 8); emo(ctx, '🦙', lx, ly, 90, pop(t - 120.56)); chip(ctx, 'ANDES', lx + 90, ly + 50, pop(t - 121.19), { size: 26 }); arrowPath(ctx, [[lx, ly - 50], [px + 20, py + 30]], clamp((t - 120.9) / 0.7), '#FFFFFF', 7); redX(ctx, px + 20, py + 10, 90, clamp((t - 121.6) / 0.3)); if (t > 121.6) chip(ctx, 'NEVER MADE IT TO MEXICO', 1400, 860, pop(t - 121.78), { size: 32, stroke: C.red }); }
}
function c8(ctx, t) {   // 123.66–129.94 historians still argue; but it helps explain the head start
  cutWorld(ctx, 1, 'blueprint', t); hdr(ctx, 'AN IDEA HISTORIANS STILL ARGUE ABOUT', pop(t - 123.77), { size: 36 }); emo(ctx, '🤔', 360, 380, 160, pop(t - 124.2)); txt(ctx, 'JARED DIAMOND', 360, 520, 34, pop(t - 124.5), '#FFF'); txt(ctx, 'GUNS, GERMS, AND STEEL (1997)', 360, 570, 24, pop(t - 124.6), '#BFE3F5');
  const k = clamp((t - 126.6) / 1.3); [['EUROPE & ASIA', 1.0, '#F4C542', 127.48], ['THE AMERICAS', 0.55, '#8FB339', 127.9]].forEach(([lab, v, col, t0], i) => { const y = 380 + i * 170; ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.fillRect(760, y - 40, 1000, 80); ctx.fillStyle = col; ctx.fillRect(760, y - 40, 1000 * v * easeOut(k), 80); ctx.strokeStyle = '#FFF'; ctx.lineWidth = 4; ctx.strokeRect(760, y - 40, 1000, 80); chip(ctx, lab, 900, y - 70, pop(t - t0), { size: 26 }); emo(ctx, '🏃', 760 + 1000 * v * easeOut(k), y - 10, 70, pop(t - t0)); });
  stamp(ctx, 'A HEAD START', 1260, 760, t, 128.57, { size: 70, rot: -5, bg: WS, color: '#1E9E57' });
}
function c9(ctx, t) {   // 129.94–147.92 follow the wheat to market: float it; one barge = about 60 trucks
  if (t < 138.1) { parchment(ctx, t, 1); kinetic(ctx, "A HEAD START ISN'T MONEY", 150, pop(t - 130.26) * popOut(133.3 - t), 72); if (t < 133.3) { emo(ctx, '🌍', W / 2, 560, 300 * (1 + 0.02 * Math.sin(t * 3)), pop(t - 130.4) * popOut(133.3 - t)); for (let i = 0; i < 6; i++) { const a = t * 1.2 + i * Math.PI / 3; emo(ctx, '💰', W / 2 + Math.cos(a) * 260, 560 + Math.sin(a) * 200, 60, pop(t - 130.8 - i * 0.08) * popOut(133.3 - t)); } }
    if (t > 133.3) { hdr(ctx, 'THE SEED GOES TO MARKET', pop(t - 133.45), { stroke: C.yellow }); ctx.save(); ctx.translate(1300, 640); ctx.scale(pop(t - 133.8), pop(t - 133.8)); ctx.fillStyle = '#8B5A2B'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.fillRect(-260, -40, 520, 200); ctx.strokeRect(-260, -40, 520, 200); for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? '#FFF' : '#E2463A'; ctx.beginPath(); ctx.moveTo(-280 + i * 70, -200); ctx.lineTo(-210 + i * 70, -200); ctx.lineTo(-210 + i * 70, -120); ctx.quadraticCurveTo(-245 + i * 70, -90, -280 + i * 70, -120); ctx.closePath(); ctx.fill(); ctx.stroke(); } setFont(ctx, 'Montserrat', 44); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('MARKET', 0, 60); ctx.restore(); }
    if (t > 135.0) { for (let i = 0; i < 9; i++) emo(ctx, '🌾', 260 + (i % 3) * 120, 760 - Math.floor(i / 3) * 110, 100, pop(t - 135.3 - i * 0.12)); emo(ctx, '🍞', 700, 800, 80, pop(t - 136.4)); chip(ctx, 'MORE THAN THEY CAN EAT', 520, 920, pop(t - 136.0), { size: 30 }); }
    if (t > 137.3) stamp(ctx, 'SELL IT 💰', 1300, 900, t, 137.56, { size: 60, rot: -5, bg: WS, color: '#1E9E57' }); return; }
  sea(ctx, t, 560, {}); hdr(ctx, 'THE CHEAPEST WAY TO MOVE ANYTHING HEAVY', pop(t - 138.46) * popOut(142.9 - t), { size: 34 });
  if (t < 142.9) { ctx.fillStyle = '#B9A27A'; ctx.beginPath(); ctx.moveTo(0, 520); ctx.lineTo(880, 520); ctx.lineTo(980, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill(); ctx.strokeStyle = C.coast; ctx.lineWidth = 5; ctx.stroke(); ctx.fillStyle = '#8A7A5C'; ctx.fillRect(0, 610, 900, 70); const u = (t - 139.0) * 0.12; cart(ctx, 260 + u * 200, 620, 1.6, t); emo(ctx, '🐢', 260 + u * 200, 470, 70, pop(t - 139.8)); chip(ctx, 'OVERLAND: SLOW + COSTLY', 420, 380, pop(t - 139.8), { size: 28 }); bargeSide(ctx, 1560 - (t - 141.6) * 100, 640, 1.1, pop(t - 141.8)); kinetic(ctx, 'FLOAT IT', 260, pop(t - 142.16), 96); return; }
  bargeSide(ctx, 1480, 680, 1.6, pop(t - 143.6)); chip(ctx, 'ONE RIVER BARGE', 1480, 480, pop(t - 143.95), { size: 34 });
  const n = Math.round(70 * clamp((t - 145.0) / 1.2)); for (let i = 0; i < n; i++) emo(ctx, '🚚', 120 + (i % 10) * 82, 220 + Math.floor(i / 10) * 70, 58, 1); if (t > 145.0) chip(ctx, '= ABOUT 70 TRUCKS', 520, 690, pop(t - 145.93), { size: 44, stroke: C.yellow });
}
const SEAWAY = [[-52, 46.5], [-60, 47.8], [-64.5, 49.3], [-68.5, 48.8], [-71.2, 46.8], [-73.6, 45.5], [-75.6, 44.6], [-77.5, 43.6], [-79.2, 43.2], [-81.2, 42.3], [-82.6, 42.4], [-82.4, 44.6], [-84.4, 46.5], [-86.5, 47.0], [-89, 47.4], [-92.1, 46.78]];
const MISSP = [[-93.2, 44.95], [-91.6, 44.0], [-91.1, 42.6], [-90.4, 41.5], [-91.2, 40.2], [-90.2, 38.7], [-89.4, 37.0], [-90.0, 35.2], [-91.1, 33.4], [-91.5, 31.2], [-90.5, 30.4], [-89.6, 29.6], [-89.3, 29.15]];
function c10(ctx, t) {   // 147.92–171.01 easy water: Europe's coasts and the Rhine; the Great Lakes route to Duluth; the Mississippi
  if (t < 154.6) { const land = wmap(ctx, EURO); hdr(ctx, 'MONEY FLOWED TO EASY WATER', pop(t - 148.38), { stroke: RIV });
    if (t > 150.6) { ctx.save(); ctx.strokeStyle = RIV; ctx.shadowColor = RIV; ctx.shadowBlur = 18; ctx.lineWidth = 5; ctx.globalAlpha = clamp((t - 150.73) / 0.6); ctx.stroke(land); ctx.restore(); chip(ctx, 'WRAPPED IN COASTLINE', 560, 860, pop(t - 151.25), { size: 32 }); }
    RHINE().forEach(l => river(ctx, EURO, l, RIV, 8, clamp((t - 152.9) / 0.8), t, true)); if (t > 153.0) { const [x, y] = P(EURO, 7.6, 50.4); chip(ctx, 'RHINE', x + 90, y, pop(t - 153.1), { size: 28 }); } return; }
  const c = NAM, land = wmap(ctx, c); fillW(ctx, c, 'glakes', C.ocean, 1); strokeW(ctx, c, 'glakes', RIV, 2.5, 0.8);
  if (t < 157.2) kinetic(ctx, 'NORTH AMERICA', 140, pop(t - 154.79), 84); if (t > 155.6 && t < 157.3) chip(ctx, 'SOME OF THE BEST WATER ON EARTH', W / 2, 250, pop(t - 155.91), { size: 34, stroke: RIV });
  const u = easeIO(clamp((t - 157.6) / 4.4)); if (t > 157.3) { lineTo2(ctx, scr(c, SEAWAY), u, C.yellow, 7, [14, 10]); const [sx, sy] = along(c, SEAWAY, u); emo(ctx, '🚢', sx, sy - 30, 70, pop(t - 157.38));
    [['ATLANTIC', -55, 44, 158.3], ['ST. LAWRENCE', -70, 48.5, 159.12], ['GREAT LAKES', -84, 45.6, 160.3], ['DULUTH, MN', -92.1, 46.78, 161.59]].forEach(([lab, lo, la, t0]) => { const [x, y] = P(c, lo, la); chip(ctx, lab, x, y + 50, pop(t - t0) * popOut(165.3 - t), { size: 24 }); }); }
  odometer(ctx, t, 163.07, 1.0, 0, 2000, (v, uu) => (uu < 1 ? Math.round(v).toLocaleString('en-US') : '2,000+') + ' MILES INLAND', W / 2, 140, 66, { k: popOut(165.2 - t) });
  if (t > 163.6 && t < 165.2) styledText(ctx, '(3,200+ KM)', W / 2, 215, 32, { k: pop(t - 163.8) * popOut(165.2 - t), shadow: 2 });
  if (t > 165.2) { lineGeo(GEO.riv.trib).forEach(l => river(ctx, c, l, RIV, 4, 1, t)); lineGeo(GEO.riv.miss).forEach(l => river(ctx, c, l, RIV, 8, clamp((t - 165.4) / 0.8), t, true)); const [mx, my] = P(c, -90.6, 35); chip(ctx, 'MISSISSIPPI', mx - 170, my, pop(t - 165.5), { size: 30 });
    for (let i = 0; i < 3; i++) { const [bx, by] = along(c, MISSP, ((t - 166.2) * 0.12 + i * 0.3) % 1); emo(ctx, '🌾', bx + 30, by, 40, pop(t - 166.3 - i * 0.1)); }
    panel(ctx, 1500, 300, 620, 170, pop(t - 167.05), 'rgba(11,13,18,0.85)', C.yellow); txt(ctx, 'MORE THAN HALF', 1500, 270, 50, pop(t - 167.05), C.yellow); txt(ctx, "OF AMERICA'S GRAIN EXPORTS", 1500, 330, 28, pop(t - 167.5)); const [gx, gy] = P(c, -89.6, 28.6); chip(ctx, 'GULF OF MEXICO', gx, gy + 40, pop(t - 169.37), { size: 26 }); }
}
function c11(ctx, t) {   // 171.01–196.02 the tropics: wheat dies; malaria; no winter; 95% of deaths in Africa; every race behind
  if (t < 186.5) { const land = wmap(ctx, WORLD); const tk = clamp((t - 171.86) / 0.5); latStrip(ctx, WORLD, -23.5, 23.5, '#E2463A', 0.3 * tk, land); latLine(ctx, WORLD, 23.44, '#FFB4A2', tk, 'TROPIC OF CANCER'); latLine(ctx, WORLD, -23.44, '#FFB4A2', tk, 'TROPIC OF CAPRICORN');
    if (t < 176.4) hdr(ctx, "WHY DIDN'T THE TROPICS GET RICH?", pop(t - 171.2), { stroke: C.red });
    const [ex, ey] = P(WORLD, 15, 45), [tx, ty] = P(WORLD, 20, 5), u = easeIO(clamp((t - 173.9) / 1.6)), x = lerp(ex, tx, u), y = lerp(ey, ty, u), die = clamp((t - 175.6) / 0.6);
    if (t < 180.2) { ctx.save(); ctx.translate(x, y); ctx.rotate(die * 1.2); ctx.globalAlpha = 1 - die * 0.5; emo(ctx, '🌾', 0, 0, 90, pop(t - 173.77)); ctx.restore(); if (die > 0) { emo(ctx, '💀', x + 70, y - 60, 60, pop(t - 175.78)); chip(ctx, 'IT STARTS TO DIE', x, y + 90, pop(t - 175.78) * popOut(180.0 - t), { size: 30, stroke: C.red }); } }
    if (t > 176.4 && t < 180.1) { panel(ctx, 1560, 300, 480, 240, pop(t - 176.55)); emo(ctx, '🌡️', 1450, 300, 90, pop(t - 177.35)); txt(ctx, 'HOT', 1590, 260, 44, pop(t - 177.35), '#FF8A65'); txt(ctx, '+ WET', 1590, 330, 44, pop(t - 177.67), RIV); chip(ctx, 'AND SO DO PEOPLE', 1560, 460, pop(t - 178.99), { size: 30 }); }
    if (t > 180.0) { kinetic(ctx, 'MALARIA', 150, pop(t - 181.03), 130, -3, '#FF5A5A'); if (t < 181.0) hdr(ctx, 'ONE DISEASE', pop(t - 180.2), { stroke: C.red });
      const r = rnd(4); for (let i = 0; i < 26; i++) { const lo = -80 + r() * 200, la = -20 + r() * 40; const [x0, y0] = P(WORLD, lo, la); emo(ctx, '🦟', x0 + Math.sin(t * 3 + i) * 30, y0 + Math.cos(t * 2.4 + i) * 20, 60, pop(t - 181.9 - i * 0.03)); }
      if (t > 184.1) { panel(ctx, 1560, 820, 520, 150, pop(t - 184.2)); emo(ctx, '❄️', 1400, 820, 80, pop(t - 185.29)); redX(ctx, 1400, 820, 100, clamp((t - 185.4) / 0.3)); txt(ctx, 'NO WINTER', 1620, 800, 40, pop(t - 185.29)); txt(ctx, 'TO KNOCK THEM BACK', 1620, 850, 24, pop(t - 185.64)); } }
    return; }
  if (t < 191.85) { const c = camMix(WORLD, AFR, (t - 186.5) / 0.9), land = wmap(ctx, c); latStrip(ctx, c, -23.5, 23.5, '#E2463A', 0.3, land); fillW(ctx, c, 'band', GOLDB, 0);
    odometer(ctx, t, 187.39, 0.9, 0, 95, (v) => Math.round(v) + '% OF MALARIA DEATHS', 1420, 400, 52); if (t > 188.6) chip(ctx, 'HAPPEN IN AFRICA', 1420, 490, pop(t - 189.54), { size: 34 });
    if (t > 190.2) chip(ctx, 'MOST ARE YOUNG CHILDREN', 1420, 620, pop(t - 190.91), { size: 34, bg: '#3A0A12', stroke: '#FFF' }); return; }
  darkBg(ctx, '#2A3A2A', '#4A6A3A'); ctx.fillStyle = '#B5523B'; ctx.fillRect(0, 560, W, 300); ctx.strokeStyle = '#FFF'; ctx.lineWidth = 6; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(0, 560 + i * 100 + 100); ctx.lineTo(W, 560 + i * 100 + 100); ctx.stroke(); }
  ctx.fillStyle = '#FFF'; ctx.fillRect(700, 560, 14, 300); hdr(ctx, 'A COUNTRY WHERE PEOPLE KEEP FALLING SICK…', pop(t - 192.0), { size: 34 });
  [[1000, 640, 192.4, 70], [520, 760, 192.6, 45]].forEach(([x0, y0, t0, v]) => { ctx.save(); ctx.translate(x0 + (t - 192.4) * v, y0); ctx.scale(-1, 1); emo(ctx, '🏃', 0, 0, 260, pop(t - t0)); ctx.restore(); }); stamp(ctx, 'STARTS EVERY RACE BEHIND', 960, 330, t, 193.78, { size: 62, rot: -4, bg: WS, color: '#BA0C2F' });
}
function c12(ctx, t) {   // 196.02–206.66 tropical soil: rain washes nutrients out; a cleared rainforest wears out in a few years
  const clear = clamp((t - 202.9) / 0.5); soil(ctx, t, { rain: clamp((t - 197.7) / 0.5) * (1 - clamp((t - 200.6) / 0.4)), wash: clamp((t - 198.83) / 1.6), trees: (t - 200.8) * (1 - clear) + (clear >= 1 ? -9 : 0), stumps: t - 202.93, worn: clamp((t - 204.0) / 1.0) });
  hdr(ctx, 'THE GROUND WORKS AGAINST THEM TOO', pop(t - 196.13) * popOut(200.6 - t), { size: 36 }); if (t > 198.7 && t < 200.6) chip(ctx, 'NUTRIENTS WASHED AWAY', 960, 760, pop(t - 199.36), { size: 34, stroke: C.yellow });
  if (t > 200.6 && t < 202.9) hdr(ctx, 'A RAINFOREST LOOKS RICH…', pop(t - 200.85), { stroke: '#7CC36B' }); if (t > 202.9) hdr(ctx, 'CLEAR IT FOR FARMS…', pop(t - 202.93), { stroke: C.red });
  if (t > 204.0) stamp(ctx, 'WORN OUT IN A FEW YEARS', 960, 580, t, 204.54, { size: 60, rot: -4, bg: WS, color: '#5A3A1E' });
}
function c13(ctx, t) {   // 206.66–229.84 Africa's hard card: the plateau; the Congo; 90 miles vs 2,000
  if (t < 209.2) { darkBg(ctx, '#0E2A20', '#1C4A36'); hdr(ctx, 'A ROUGH HAND… TWICE', pop(t - 206.89), { size: 40, stroke: C.red }); const u = easeOut(clamp((t - 207.5) / 0.6)); card(ctx, W / 2, lerp(-200, 560, u), 2.0, 1, clamp((t - 208.3) / 0.4), { icon: '⛰️', lab: 'A HIGH\nPLATEAU', col: '#BA0C2F' }, -0.05); return; }
  if (t < 216.8) { plateau(ctx, t, { table: clamp((t - 211.1) / 0.4) * popOut(212.6 - t, 0.4), river: (t - 212.39) / 1.2, fall: (t - 214.07) / 0.5 });
    chip(ctx, 'HIGH PLATEAU', 1300, 260, pop(t - 210.11), { size: 36 }); stamp(ctx, 'LIKE A GIANT TABLE', 1300, 140, t, 211.62, { size: 60, rot: -4, bg: WS, color: '#5A3A1E', until: 212.9 });
    if (t > 212.6) hdr(ctx, 'RIVERS RUN ACROSS THE TOP…', pop(t - 212.76) * popOut(214.0 - t)); if (t > 214.0) hdr(ctx, '…THEN TUMBLE OFF THE EDGE', pop(t - 214.07), { stroke: C.yellow });
    if (t > 215.0) { emo(ctx, '🚢', 260, 760, 110, pop(t - 215.5)); chip(ctx, 'THE SEA', 260, 870, pop(t - 216.12), { size: 30 }); } return; }
  if (t < 225.4) { const g = congo(); const c = t < 221.6 ? CNG : camMix(CNG, LOWC, (t - 221.6) / 0.8); wmap(ctx, c); fillW(ctx, c, 'cod', '#C9A227', 0.2); g.trib.forEach(l => river(ctx, c, l, RIV, 5, 1, t)); river(ctx, c, g.all, RIV, 10, 1, t, true);
    if (t < 221.6) { hdr(ctx, 'THE CONGO', pop(t - 216.95), { stroke: RIV }); const base = 820, sc = 0.012; [[1300, 41000, '#2E9BD6', 217.4, 'CONGO']].forEach(([x, q, col, t0, lab]) => { const h = q * sc * easeOut(clamp((t - t0) / 0.6)); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(x - 90, base - h, 180, h); ctx.strokeRect(x - 90, base - h, 180, h); chip(ctx, lab, x, base + 40, pop(t - t0), { size: 26 }); });
      let y = 820; [['MISSISSIPPI', 16800, '#D9822B', 218.45], ['ST. LAWRENCE', 10100, '#C9A227', 219.22]].forEach(([n, q, col, t0]) => { const h = q * sc * easeOut(clamp((t - t0) / 0.45)); if (h <= 0) return; ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(1600 - 90, y - h, 180, h); ctx.strokeRect(1600 - 90, y - h, 180, h); txt(ctx, n, 1600, y - h / 2, 20, pop(t - t0 - 0.1)); y -= h; });
      stamp(ctx, 'COMBINED', 1600, 230, t, 220.69, { size: 54, rot: -6, bg: WS, color: '#BA0C2F' }); return; }
    const est = g.est.slice().reverse(), u = easeIO(clamp((t - 222.0) / 1.6)), [sx, sy] = along(c, est, u); lineTo2(ctx, scr(c, est), u, C.yellow, 6, [12, 10]); emo(ctx, '🚢', sx - 10, sy - 30, 70, 1); const [mx, my] = P(c, 13.47, -5.82); port(ctx, mx, my + 10, 0.8, 1, null, t);
    const rp = scr(c, g.rap); ctx.save(); lineTo2(ctx, rp, 1, '#FFFFFF', 14, [6, 14]); ctx.restore(); if (t > 223.9) { emo(ctx, '🛑', sx - 70, sy - 110, 60, pop(t - 224.4)); chip(ctx, 'RAPIDS', rp[Math.floor(rp.length / 2)][0], rp[Math.floor(rp.length / 2)][1] + 60, pop(t - 224.47), { size: 30 }); }
    odometer(ctx, t, 223.14, 0.8, 0, 90, (v) => Math.round(v) + ' MILES IN', W / 2, 120, 70); return; }
  darkBg(ctx); hdr(ctx, 'HOW FAR A SHIP CAN SAIL INLAND', pop(t - 225.61), { size: 38 }); const k = easeOut(clamp((t - 226.3) / 1.4));
  [['CONGO', 90, '#2E9BD6', 225.7], ['NORTH AMERICA', 2000, C.yellow, 226.44]].forEach(([lab, v, col, t0], i) => { const y = 380 + i * 240, w = 1200 * v / 2000 * (i ? k : clamp((t - 225.8) / 0.4)); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(260, y - 50, Math.max(4, w), 100); ctx.strokeRect(260, y - 50, Math.max(4, w), 100); chip(ctx, lab, 380, y - 90, pop(t - t0), { size: 28 }); txt(ctx, (i ? (k < 1 ? Math.round(2000 * k).toLocaleString('en-US') : '2,000+') : '90') + ' MILES', 260 + Math.max(4, w) + 170, y, 40, pop(t - t0)); });
}
const EAROUTE = [[39.67, -4.05], [38.5, -3.4], [36.82, -1.29], [35.3, -0.3], [34.1, 0.6], [32.58, 0.35], [31.0, -0.6], [30.06, -1.95]];
function c14(ctx, t) {   // 229.84–241.57 old cards still matter: 16 landlocked African countries; borders, fees, roads
  if (t < 234.7) { const r = REAL(t), tb = WT(14, 'bolivia'); wmap(ctx, AFR); fillW(ctx, AFR, 'landlocked', '#E9853A', 0.85 * clamp((r - WT(14, 'sixteen')) / 0.8), '#FFD1A6');
    hdr(ctx, 'THOSE CARDS STILL MATTER', pop(r - WT(14, 'those')) * popOut(tb - 0.1 - r)); if (r > tb - 0.1) hdr(ctx, 'BOLIVIA IS ONE OF…', pop(r - tb), { stroke: BOLC });
    odometer(ctx, r, WT(14, 'forty'), 0.8, 0, 44, (v) => Math.round(v) + ' COUNTRIES', 1450, 380, 50, { rot: -3 }); chip(ctx, 'NO COAST AT ALL', 1450, 470, pop(r - WT(14, 'coast')), { size: 36, stroke: '#E9853A' });
    chip(ctx, '16 OF THEM IN AFRICA', 1450, 550, pop(r - WT(14, 'sixteen')), { size: 32, stroke: '#E9853A' }); return; }
  const c = EAF; wmap(ctx, c); ['ken', 'uga', 'rwa'].forEach((k, i) => fillW(ctx, c, k, ['#C9A227', '#E9853A', '#8FB339'][i], 0.3)); [['KENYA', 37.5, 0.5], ['UGANDA', 32.4, 1.8], ['RWANDA', 29.4, -2.4]].forEach(([n, lo, la]) => { const [x, y] = P(c, lo, la); txt(ctx, n, x, y, 30, 1, 'rgba(255,255,255,0.8)'); });
  const pts = scr(c, EAROUTE), u = easeIO(clamp((t - 235.0) / 5.2)); lineTo2(ctx, pts, u, '#3A3A40', 14); lineTo2(ctx, pts, u, '#FFD43B', 3, [14, 12]); const [x, y] = pointAt(pts, u); emo(ctx, '🚚', x, y - 30, 70, pop(t - 235.14)); const [px, py] = P(c, 39.67, -4.05); port(ctx, px + 30, py + 20, 0.7, pop(t - 235.0), null, t); chip(ctx, 'MOMBASA PORT', px, py + 70, pop(t - 235.1), { size: 24 });
  hdr(ctx, 'EVERY CONTAINER THEY IMPORT…', pop(t - 235.14), { size: 34 });
  [[34.1, 0.6, 236.6], [30.6, -1.05, 238.0]].forEach(([lo, la, t0], i) => { const [bx, by] = P(c, lo, la); tollBooth(ctx, bx, by + 10, 0.9, pop(t - t0)); if (t > t0 + 0.5) emo(ctx, '💵', bx + 60, by - 60 - ((t - t0) * 40 % 40), 46, pop(t - t0 - 0.6)); });
  [["SOMEONE ELSE'S BORDER", 237.18], ["SOMEONE ELSE'S FEES", 238.46], ["SOMEONE ELSE'S ROADS", 240.31]].forEach(([lab, t0], i) => chip(ctx, lab, 1580, 500 + i * 80, pop(t - t0), { size: 30, stroke: C.yellow }));
}
function c15(ctx, t) {   // 241.57–265.56 cards aren't destiny: Switzerland (Rhine), Singapore (air conditioning), the two Koreas
  if (t < 248.0) { const c = SWI; wmap(ctx, c); fillW(ctx, c, 'che', '#E2463A', 0.55); kinetic(ctx, 'A BAD HAND CAN BE PLAYED WELL', 140, pop(t - 241.78) * popOut(243.1 - t), 84);
    const [cx, cy] = P(c, 8.2, 46.8); chip(ctx, 'SWITZERLAND', cx, cy + 90, pop(t - 243.23), { size: 30 }); if (t > 243.8) chip(ctx, 'NO COAST', cx, cy + 140, pop(t - 244.0), { size: 26, stroke: C.red });
    [['deu', 10.4, 51.2, 245.5], ['fra', 2.5, 47.2, 245.6], ['ita', 12.4, 45.4, 245.7], ['aut', 14.5, 47.6, 245.8]].forEach(([iso, lo, la, t0]) => { const [x, y] = P(c, lo, la); flagPin(ctx, iso, x, y, 30, pop(t - t0)); }); if (t > 245.3) chip(ctx, 'RICH NEIGHBORS', 1500, 860, pop(t - 245.5), { size: 30 });
    RHINE().forEach(l => river(ctx, c, l, RIV, 8, clamp((t - 246.4) / 0.8), t, true)); if (t > 246.8) { const [bx, by] = along(c, [[7.6, 47.56], [8.2, 49.0], [7.0, 50.8], [6.2, 51.85], [4.5, 51.9]], clamp((t - 246.95) / 1.0)); emo(ctx, '🛳️', bx, by - 26, 56, 1); chip(ctx, 'DOWN THE RHINE', 1500, 200, pop(t - 247.27), { size: 32, stroke: RIV }); } return; }
  if (t < 260.0) { const c = SING, land = wmap(ctx, c); fillW(ctx, c, 'sgp', '#E2463A', 0.9, '#FFF'); latLine(ctx, c, 0, '#FFB4A2', clamp((t - 249.3) / 0.6), 'EQUATOR'); const [sx, sy] = P(c, 103.85, 1.35);
    ring(ctx, sx, sy, 60, t, C.yellow); chip(ctx, 'SINGAPORE', sx, sy - 70, pop(t - 248.17), { size: 30 }); if (t > 250.5) chip(ctx, 'ONE OF THE RICHEST COUNTRIES ON EARTH', W / 2, 70, pop(t - 250.74), { size: 32, stroke: C.yellow });
    if (t > 252.2) { panel(ctx, 1480, 560, 700, 520, pop(t - 252.4)); person(ctx, 'sgp', 1300, 780, 260, { k: pop(t - 252.53), sq: 0.015 * Math.sin(t * 5) }); txt(ctx, 'LEE KUAN YEW', 1300, 360, 30, pop(t - 253.35), C.yellow);
      ctx.save(); ctx.translate(1640, 520); ctx.scale(pop(t - 254.4), pop(t - 254.4)); ctx.fillStyle = '#F2F2F2'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-130, -50, 260, 100, 14); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#9AA'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-110, 20 + (i % 2) * 6); ctx.lineTo(110, 20 + (i % 2) * 6); ctx.stroke(); }
      ctx.strokeStyle = 'rgba(160,220,255,0.9)'; ctx.lineWidth = 5; for (let i = 0; i < 4; i++) { const u = (t * 0.8 + i / 4) % 1; ctx.globalAlpha = 1 - u; ctx.beginPath(); ctx.moveTo(-90 + i * 60, 60 + u * 120); ctx.quadraticCurveTo(-70 + i * 60, 90 + u * 120, -90 + i * 60, 120 + u * 120); ctx.stroke(); } ctx.restore();
      txt(ctx, 'AIR CONDITIONING', 1640, 420, 30, pop(t - 254.56), RIV); if (t > 257.5) chip(ctx, 'PEOPLE COULD WORK THROUGH THE HEAT', 1480, 880, pop(t - 258.03), { size: 28, stroke: RIV }); } return; }
  wmap(ctx, KORE, { night: 1 }); lights(ctx, KORE, 'kor', 380, 3, 'rgba(255,214,110,1)', 1, t, 5); lights(ctx, KORE, 'prk', 6, 9, 'rgba(255,214,110,1)', 1, t, 4);
  person(ctx, 'prk', 360, 960, 280, { k: pop(t - 260.3), sq: 0.015 * Math.sin(t * 5) }); person(ctx, 'kor', 1560, 960, 280, { k: pop(t - 260.5), flip: true, sq: 0.015 * Math.sin(t * 5) });
  hdr(ctx, 'SAME CARDS', pop(t - 260.5), { stroke: C.yellow }); stamp(ctx, 'DIFFERENT PLAYERS', W / 2, 860, REAL(t), WT(15, 'different'), { size: 64, rot: -4, bg: WS, color: '#1E9E57' });
}
function c16(ctx, t) {   // so why? people write most of the story; the map writes the first page; the three cards; Chile two, Bolivia none
  const r = REAL(t), tP = WT(16, 'people'), tS = WT(16, 'our'), tC = WT(16, 'chile'); wmap(ctx, WORLD, { dim: 0.6 }); fillW(ctx, WORLD, 'band', GOLDB, 0.85);
  kinetic(ctx, 'SO… WHY ARE SOME COUNTRIES RICH?', 120, pop(r - WT(16, 'so')) * popOut(tP - 0.1 - r), 70);
  if (r > tP - 0.1 && r < tS - 0.1) { hdr(ctx, 'PEOPLE WRITE MOST OF THE STORY', pop(r - tP), { size: 40 }); if (r > WT(16, 'but') - 0.1) chip(ctx, 'BUT THE MAP WRITES THE FIRST PAGE', W / 2, 160, pop(r - WT(16, 'but')), { size: 40, stroke: C.yellow }); }
  if (r < tS - 0.1) return;
  if (r > tC - 0.2) dim(ctx, 0.45 * clamp((r - tC + 0.2) / 0.4)); hdr(ctx, 'THE CARDS', pop(r - tS), { stroke: C.yellow }); const mv = easeIO(clamp((r - tC + 0.2) / 0.6));
  [[CARD_SIDE, WT(16, 'continent'), 'NEITHER', '#7D8A96', WT(16, 'chile')], [CARD_WATER, WT(16, 'easy'), 'CHILE ✓', '#0039A6', WT(16, 'two')], [CARD_MILD, WT(16, 'mild'), 'CHILE ✓', '#0039A6', WT(16, 'two') + 0.15]].forEach(([f, t0, lab, bg, tl], i) => {
    const x = lerp(520 + i * 440, 700 + i * 260, mv), y = lerp(580, 330, mv); card(ctx, x, y, lerp(1.75, 0.95, mv), pop(r - tS - 0.2 - i * 0.08), clamp((r - t0 + 0.1) / 0.35), f, (i - 1) * 0.06 * (1 - mv));
    if (r > tl - 0.1) chip(ctx, lab, x, y + 165, pop(r - tl), { size: 28, bg, stroke: '#FFF' }); });
  if (r > tC - 0.2) { person(ctx, 'chl', 380, 1010, 260, { k: pop(r - tC), sq: 0.015 * Math.sin(r * 5) }); person(ctx, 'bol_sad', 1560, 1010, 260, { k: pop(r - WT(16, 'bolivia')), sq: 0.015 * Math.sin(r * 5) });
    stamp(ctx, 'BOLIVIA: NONE', 1560, 640, r, WT(16, 'none'), { size: 60, rot: -5, bg: WS, color: '#BA0C2F' }); }
}
function c17(ctx, t) {   // 277.32–end: Bolivia's trade still leaves through Chile's ports, including Antofagasta; every March they march for the sea
  if (t < 283.4) { const c = BOLT; bolMap(ctx, c, t, { lost: 1 }); hdr(ctx, 'AND BOLIVIA?', pop(t - 277.43) * popOut(279.0 - t), { stroke: BOLC });
    const [lpx, lpy] = P(c, -68.15, -16.5), [arx, ary] = P(c, -70.3, -18.48), [anx, any] = P(c, -70.4, -23.65); emo(ctx, '🏙️', lpx, lpy - 30, 60, pop(t - 277.6)); chip(ctx, 'LA PAZ', lpx + 30, lpy + 30, pop(t - 277.7), { size: 24 });
    port(ctx, arx - 30, ary + 20, 0.7, pop(t - 279.84), 'chl', t); port(ctx, anx - 30, any + 20, 0.7, pop(t - 280.87), 'chl', t); chip(ctx, 'ARICA', arx - 150, ary, pop(t - 280.0), { size: 24 }); chip(ctx, 'ANTOFAGASTA', anx - 190, any, pop(t - 281.31), { size: 26, stroke: C.red });
    [[[-68.15, -16.5], [-69.2, -17.6], [-70.3, -18.48]], [[-68.15, -16.5], [-67.6, -19.0], [-68.9, -22.0], [-70.4, -23.65]]].forEach((r, i) => { const pts = scr(c, r), u = easeIO(clamp((t - 278.72 - i * 0.9) / 1.8)); lineTo2(ctx, pts, u, '#3A3A40', 10); const [x, y] = pointAt(pts, u); emo(ctx, '🚚', x, y - 26, 54, pop(t - 278.72 - i * 0.9)); });
    if (t > 281.6) stamp(ctx, 'THE PORT IT LOST', 1400, 300, t, 282.32, { size: 64, rot: -5, bg: WS, color: '#BA0C2F' }); if (t < 281.4 && t > 279.5) chip(ctx, "THROUGH CHILE'S PORTS", 1400, 300, pop(t - 279.84), { size: 34 }); return; }
  sea(ctx, t, 560); ctx.fillStyle = '#C9B48A'; ctx.fillRect(0, 760, W, H - 760); chip(ctx, 'EVERY MARCH', W / 2, 90, pop(t - 283.52), { size: 40, stroke: C.gold });
  for (let i = 0; i < 7; i++) person(ctx, 'bol_march', -150 + ((t - 283.6) * 110 + i * 240), 930, 220, { k: pop(t - 283.73 - i * 0.06), sq: 0.03 * Math.sin(t * 8 + i) });
  if (t > 285.4) kinetic(ctx, '…FOR THE SEA', 260, pop(t - 285.69), 96);
}
const END = 286.6;
const CUTS = [12.42, 26.35, 44.17, 53.0, 61.55, 73.2, 79.63, 106.23, 123.66, 129.94, 138.1, 147.92, 154.6, 171.01, 186.5, 191.85, 196.02, 206.66, 209.2, 216.8, 225.4, 229.84, 234.7, 241.57, 248.0, 260.0, 265.56, 277.32, 283.4];
const TLD = window.TLD || { kr: [0, 1e6], kn: [0, 1e6], w: {} };   // real<->nominal knots + the voice's word times (tools/render.py)
function REAL(tn) { const a = TLD.kn, b = TLD.kr; if (tn <= a[0]) return b[0]; for (let i = 1; i < a.length; i++) if (tn <= a[i]) return b[i - 1] + (b[i] - b[i - 1]) * (tn - a[i - 1]) / Math.max(1e-6, a[i] - a[i - 1]); return b[b.length - 1] + tn - a[a.length - 1]; }
function WT(b, w, n = 0) { let c = 0; for (const x of (TLD.w[b] || [])) if (x[0] === w) { if (c === n) return x[1]; c++; } return 1e9; }
const CARD_SIDE = { icon: '↔️', lab: 'SIDEWAYS\nCONTINENT', col: '#C9971F' }, CARD_TALL = { icon: '↕️', lab: 'TALL\nCONTINENT', col: '#7D8A96', bg: '#E4E1D8' },
  CARD_WATER = { icon: '🌊', lab: 'EASY\nWATER', col: '#1F6FB2' }, CARD_MILD = { icon: '⛅', lab: 'MILD\nWEATHER', col: '#1E9E57' };
function slot(ctx, x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.setLineDash([16, 12]); ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-90, -125, 180, 250, 18); ctx.stroke(); ctx.setLineDash([]); setFont(ctx, 'Montserrat', 110); ctx.fillStyle = '#E2463A'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('✗', 0, 0); ctx.restore(); }
function hands(ctx, r, o) {   // Chile (left) vs Bolivia (right), each with the card(s) the map dealt
  person(ctx, 'chl', 470, 1010, 280, { k: pop(r - o.t0), sq: 0.015 * Math.sin(r * 5) }); chip(ctx, 'CHILE', 470, 560, pop(r - o.t0 - 0.05), { size: 30, bg: '#0039A6', stroke: '#FFF' });
  person(ctx, 'bol_sad', 1450, 1010, 280, { k: pop(r - o.t0 - 0.12), sq: 0.015 * Math.sin(r * 5) }); chip(ctx, 'BOLIVIA', 1450, 560, pop(r - o.t0 - 0.15), { size: 30, bg: '#007934', stroke: '#FFF' });
  if (o.chl) card(ctx, 790, 720, 1.3, pop(r - o.tc), clamp((r - o.tc - 0.15) / 0.35), o.chl, 0.06); if (o.bol) card(ctx, 1130, 720, 1.3, pop(r - o.tb), clamp((r - o.tb - 0.15) / 0.35), o.bol, -0.06); else slot(ctx, 1130, 720, 1.3, pop(r - o.tb)); }
function overlays(ctx, t) {
  const r = REAL(t);
  const s5 = WT(5, 'people'); if (r > s5 && r < s5 + 3.4) { const k = pop(r - s5) * popOut(s5 + 3.2 - r), x = 1690, y = 900;   // subscribe: the seed holds up a sign
    ctx.save(); ctx.globalAlpha = clamp(k); ctx.strokeStyle = '#6B4A2B'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(x - 40, y - 40); ctx.lineTo(x - 110, y - 120); ctx.stroke(); ctx.restore();
    emo(ctx, '🌾', x, y, 170 * (1 + 0.03 * Math.sin(r * 6)), k); chip(ctx, 'SUBSCRIBE · EVERY BORDER HAS A STORY', x - 300, y - 140, k, { size: 30, stroke: C.red }); }
  const s6 = WT(6, "that's"); if (r > s6 - 0.1 && t < 106.23) { dim(ctx, 0.62 * clamp((r - s6 + 0.1) / 0.3)); card(ctx, W / 2, 540, 1.9, pop(r - s6), clamp((r - WT(6, 'card')) / 0.35), CARD_SIDE);
    chip(ctx, 'A CARD WORTH HAVING', W / 2, 150, pop(r - WT(6, 'worth')), { size: 40, stroke: C.yellow }); }
  const s7 = WT(7, 'so'); if (r > s7 - 0.1 && t < 123.66) { darkBg(ctx, '#0E2A20', '#1C4A36'); hdr(ctx, 'THE CARD THEY BOTH DREW', pop(r - s7), { stroke: C.yellow });
    hands(ctx, r, { t0: s7, chl: CARD_TALL, bol: CARD_TALL, tc: WT(7, 'drew'), tb: WT(7, 'drew') + 0.1 }); stamp(ctx, 'STILL A TIE', W / 2, 330, r, WT(7, 'tie'), { size: 84, rot: -5, bg: WS, color: '#5A3A1E' }); }
  const s10 = WT(10, 'remember'); if (r > s10 - 0.1 && t < 171.01) { const tc = WT(10, 'card');
    if (r < tc - 0.1) { const c = ANTO; bolMap(ctx, c, r, { lost: 1 }); const [ax, ay] = P(c, -70.4, -23.65); port(ctx, ax - 40, ay + 30, 1.3, 1, 'chl', r); chip(ctx, 'ANTOFAGASTA', ax - 60, ay + 80, pop(r - s10 - 0.2), { size: 30 }); kinetic(ctx, 'REMEMBER?', 200, pop(r - s10), 110); }
    else { darkBg(ctx, '#0E2A20', '#1C4A36'); hdr(ctx, 'THE CARD BOLIVIA LOST', pop(r - tc), { stroke: C.yellow }); hands(ctx, r, { t0: tc, bol: null, tb: WT(10, 'lost'), chl: CARD_WATER, tc: WT(10, 'kept') });
      stamp(ctx, 'TIE BROKEN', W / 2, 330, r, WT(10, 'broken'), { size: 84, rot: -5, bg: WS, color: '#1E9E57' }); } }
  const s12 = WT(12, 'bolivia') - 0.3, sc = WT(12, "chile's"); if (r > s12 && t < 206.66) {
    if (r < sc - 0.15) { const c = cam(-64.8, -16.8, 44, 470); bolMap(ctx, c, r, { lost: 1 }); hdr(ctx, 'AND BOLIVIA?', pop(r - s12), { stroke: BOLC });
      const tt = WT(12, 'tropical'), tq = WT(12, 'cold'); [[-63.5, -14.5], [-61.5, -17.0], [-64.5, -11.5], [-60.5, -15.0]].forEach(([lo, la], i) => { const [x, y] = P(c, lo, la); emo(ctx, '🌴', x, y, 80, pop(r - tt - i * 0.08)); });
      { const [x, y] = P(c, -62.5, -15.5); chip(ctx, 'TROPICAL LOWLAND · ⅔', x, y + 80, pop(r - tt), { size: 30, stroke: '#1E9E57' }); }
      [[-68.3, -18.0], [-67.4, -19.6]].forEach(([lo, la], i) => { const [x, y] = P(c, lo, la); emo(ctx, '🥶', x, y, 70, pop(r - tq - i * 0.1)); }); { const [x, y] = P(c, -67.8, -19.0); chip(ctx, 'COLD HIGH PLATEAU', x, y + 80, pop(r - tq), { size: 30, stroke: '#9ED5EA' }); } }
    else { parchment(ctx, r, 1); hdr(ctx, "CHILE'S HEARTLAND", pop(r - sc), { stroke: C.yellow }); person(ctx, 'chl', 560, 980, 300, { k: pop(r - sc), sq: 0.015 * Math.sin(r * 5) });
      emo(ctx, '☀️', 1480, 300, 130, pop(r - WT(12, 'santiago'))); chip(ctx, 'SANTIAGO: WEATHER LIKE CALIFORNIA', 1100, 450, pop(r - WT(12, 'weather')), { size: 32, stroke: C.yellow });
      card(ctx, 1500, 720, 1.25, pop(r - WT(12, 'another') + 0.2), clamp((r - WT(12, 'another')) / 0.35), CARD_MILD, -0.05); stamp(ctx, 'ANOTHER CARD TO CHILE', 1020, 640, r, WT(12, 'card'), { size: 48, rot: -4, bg: WS, color: '#1E9E57' }); } }
  // the running score, between the reveals
  const sT = WT(7, 'tie') + 0.8, inReveal = (r > s7 - 0.1 && t < 123.66) || (r > s10 - 0.1 && t < 171.01) || (r > s12 && t < 206.66) || r < sT || t >= 265.56;
  if (!inReveal) { const tb = WT(10, 'broken'), ta = WT(12, 'another'), ch = (r > tb ? 1 : 0) + (r > ta ? 1 : 0), last = ch === 2 ? ta : ch === 1 ? tb : sT;
    chip(ctx, 'CHILE ' + ch + ' · 0 BOLIVIA', 1680, 56, Math.min(pop(r - sT), 0.7 + 0.3 * pop(r - last - 0.6)), { size: 32, stroke: C.yellow }); }
}
function scene(ctx, t) {
  const S = [[12.42, c1], [26.35, c2], [44.17, c3], [61.55, c4], [79.63, c5], [106.23, c6], [123.66, c7], [129.94, c8], [147.92, c9], [171.01, c10], [196.02, c11], [206.66, c12], [229.84, c13], [241.57, c14], [265.56, c15], [277.32, c16], [1e9, c17]];
  for (const [t1, f] of S) if (t < t1) { f(ctx, t); break; }
  overlays(ctx, t);
  const rt = REAL(t); for (const tc of CUTS) { const d = rt - REAL(tc); if (d > -0.15 && d < 0.15) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(d) / 0.15; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  flash(ctx, clamp((t - 9.66) / 0.3)); flash(ctx, clamp((t - 34.16) / 0.3)); flash(ctx, clamp((t - 51.48) / 0.3)); flash(ctx, clamp((t - 181.03) / 0.3), '#FF8A80');
  if (t > END) { const kc = clamp((t - END) / 0.4); dim(ctx, 0.9 * kc); if (t > END + 0.4) darkBg(ctx); title(ctx, 'WHY ARE SOME COUNTRIES RICH?', 330, pop(t - END - 0.05), 96);
    chip(ctx, 'SUBSCRIBE · EVERY BORDER HAS A STORY', W / 2, 770, pop(t - END - 0.6), { size: 34 }); atlasSeal(ctx, W / 2, 140, pop(t - END - 0.8));
    [['chl', 360], ['bol_sailor', 660], ['farm_esp', 960], ['sgp', 1260], ['kor', 1560]].forEach(([nm, x], i) => person(ctx, nm, x, 1060, 150, { k: pop(t - END - 0.3 - i * 0.08), sq: 0.015 * Math.sin(t * 5 + i) })); }
}
const QUESTION = 'WHICH COUNTRY GOT THE BEST MAP? 👇';
function thumb(ctx) {   // thumbnail: the glowing gold band on the world map + 3 big words + rich vs poor
  const c = cam(20, 30, 6.4, 560); wmap(ctx, c, { dim: 0.8 }); fillW(ctx, c, 'band', GOLDB, 1, '#FFE68A'); fillW(ctx, c, 'band', '#FFE68A', 0.5, '#FFF3B0');
  const g = ctx.createLinearGradient(0, 0, 1150, 0); g.addColorStop(0, 'rgba(5,15,20,0.75)'); g.addColorStop(1, 'rgba(5,15,20,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1150, H);
  const big = (txt, y, fill) => { ctx.save(); ctx.font = '800 220px "Anton", sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
    ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowOffsetX = 8; ctx.shadowOffsetY = 12; ctx.shadowBlur = 10; ctx.strokeStyle = '#0B0D14'; ctx.lineWidth = 26; ctx.strokeText(txt, 70, y); ctx.shadowColor = 'transparent'; ctx.fillStyle = fill; ctx.fillText(txt, 70, y); ctx.restore(); };
  big('THE MAP', 330, '#FFFFFF'); big('DECIDES?', 580, '#F7C23E');
  person(ctx, 'chl', 1480, 930, 300, { k: 1 }); coinStack(ctx, 1730, 1030, 26, 1, 110); person(ctx, 'bol_sad', 1000, 930, 300, { k: 1 }); coinStack(ctx, 1220, 1030, 4, 1, 110);
  ctx.save(); ctx.translate(1660, 140); ctx.rotate(-0.06); setFont(ctx, 'Montserrat', 64); const pw = ctx.measureText('RICH vs POOR').width + 90; ctx.fillStyle = '#F2545B'; ctx.strokeStyle = '#0B0D14'; ctx.lineWidth = 9; ctx.beginPath(); ctx.roundRect(-pw / 2, -62, pw, 124, 62); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('RICH vs POOR', 0, 4); ctx.restore(); }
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
