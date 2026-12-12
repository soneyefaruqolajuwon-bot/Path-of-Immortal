// ================================================================== shared helpers (from rich-long)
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

// ================================================================== Why are some countries rich and others poor? Chile vs Bolivia (16:9, 18 beats)
const TLD = window.TLD || { w: {}, beats: [] };   // the voice's own word times (tools/render.py writes src/tl_data.js); nominal == real
function WT(b, w, n = 0) { let c = 0; for (const x of (TLD.w[b] || [])) if (x[0] === w) { if (c === n) return x[1]; c++; } return 1e9; }
const T = WT;
const BS = b => { const x = (TLD.beats || []).find(q => q[0] === b); return x ? x[1] : 1e9; };
function castle(ctx, x, y, s, k, iso, t, lift = 1, iso2, u = 0) {   // a stone keep flying its ruler's flag; u 0→1 swaps iso → iso2 (lowered, then raised)
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#C9C1AE'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4;
  ctx.fillRect(-40, -60, 80, 60); ctx.strokeRect(-40, -60, 80, 60); for (let i = 0; i < 4; i++) { ctx.fillRect(-40 + i * 22, -72, 14, 14); ctx.strokeRect(-40 + i * 22, -72, 14, 14); }
  ctx.fillRect(-14, -100, 28, 40); ctx.strokeRect(-14, -100, 28, 40); ctx.fillStyle = '#4A3A2A'; ctx.beginPath(); ctx.arc(0, -10, 12, Math.PI, 0); ctx.lineTo(12, 0); ctx.lineTo(-12, 0); ctx.closePath(); ctx.fill(); ctx.restore();
  const fx = x, fy = y - 100 * s * k; if (!iso2 || u <= 0) poleFlag2(ctx, iso, fx, fy, 0.45 * s * k, t, lift); else if (u < 0.5) poleFlag2(ctx, iso, fx, fy, 0.45 * s * k, t, 1 - u * 2); else poleFlag2(ctx, iso2, fx, fy, 0.45 * s * k, t, u * 2 - 1); }
function poleFlag2(ctx, iso, x, y, s, t, lift) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#3A2A1A'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -150); ctx.stroke();
  const fy = -150 + (1 - clamp(lift)) * 110; ctx.save(); ctx.beginPath(); ctx.rect(3, fy - 2, 104, 68); ctx.clip(); ISO_FLAG[iso](ctx, 3, fy, 100, 64); ctx.restore(); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.strokeRect(3, fy, 100, 64); ctx.restore(); }
// ================================================================== How Did America Buy Half Its Land? (16:9, 36 beats, ~9 min)
// Through-line: the LAND METER (top right) fills deal by deal and only crosses 50% with Alaska. Every deal opens on its own scene.
Object.assign(ISO_FLAG, {
  usa: (g, x, y, w, h) => { for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? '#FFFFFF' : '#B22234'; g.fillRect(x, y + i * h / 13, w, h / 13 + 0.5); } g.fillStyle = '#3C3B6E'; g.fillRect(x, y, w * 0.42, h * 7 / 13); },
  fra: (g, x, y, w, h) => { ['#0055A4', '#FFFFFF', '#EF4135'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x + i * w / 3, y, w / 3 + 0.5, h); }); },
  esp: (g, x, y, w, h) => { g.fillStyle = '#AA151B'; g.fillRect(x, y, w, h); g.fillStyle = '#F1BF00'; g.fillRect(x, y + h / 4, w, h / 2); },
  mex: (g, x, y, w, h) => { ['#006847', '#FFFFFF', '#CE1126'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x + i * w / 3, y, w / 3 + 0.5, h); }); g.fillStyle = '#8A5A2B'; g.beginPath(); g.arc(x + w / 2, y + h / 2, h * 0.14, 0, 7); g.fill(); },
  rus: (g, x, y, w, h) => { ['#FFFFFF', '#0039A6', '#D52B1E'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x, y + i * h / 3, w, h / 3 + 0.5); }); },
  gbr: (g, x, y, w, h) => { g.fillStyle = '#012169'; g.fillRect(x, y, w, h); g.strokeStyle = '#FFF'; g.lineWidth = h * 0.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y + h); g.moveTo(x + w, y); g.lineTo(x, y + h); g.stroke(); g.strokeStyle = '#C8102E'; g.lineWidth = h * 0.07; g.stroke(); g.fillStyle = '#FFF'; g.fillRect(x + w / 2 - h * 0.17, y, h * 0.34, h); g.fillRect(x, y + h / 2 - h * 0.17, w, h * 0.34); g.fillStyle = '#C8102E'; g.fillRect(x + w / 2 - h * 0.1, y, h * 0.2, h); g.fillRect(x, y + h / 2 - h * 0.1, w, h * 0.2); },
  hti: (g, x, y, w, h) => { g.fillStyle = '#00209F'; g.fillRect(x, y, w, h / 2); g.fillStyle = '#D21034'; g.fillRect(x, y + h / 2, w, h / 2); },
});
const CONUS = cam(-97, 38, 27, 560), NA = cam(-122, 53, 12.5, 540), ATLC = cam(-42, 34, 11.5, 540), CARIB = cam(-76, 22, 34, 540), MEXC = cam(-104, 28, 26, 540), SWC = cam(-110.5, 32.6, 80, 560);
const GOLD = '#FFD23F', ORANGE = '#FFB020', TEAL = '#20C8BE', RED = '#E83C3C', PURPLE = '#A05AE6', GREEN = '#3CC85A';
const REG = {
  louisiana: [[-89.4, 28.8], [-91.2, 31], [-91.2, 33], [-90.1, 35], [-89.2, 37], [-91.4, 40.3], [-91.1, 42.6], [-91.6, 44.4], [-92.9, 45.6], [-95.2, 49.5], [-113.6, 49.5], [-113, 47.6], [-111.2, 45], [-110.7, 43.2], [-106.6, 42], [-105.6, 38.6], [-104.6, 37], [-100, 37], [-100, 34.6], [-94.4, 33.6], [-94.0, 31.0], [-93.8, 29.0]],
  florida: [[-91.6, 31.0], [-87.6, 31.0], [-85.0, 31.0], [-81.9, 30.6], [-81.3, 30.7], [-79.5, 27], [-79.8, 24.0], [-82.5, 24.0], [-83.5, 28.8], [-85.5, 29.4], [-88.0, 29.8], [-89.8, 29.6]],
  cession: [[-126, 42], [-111.05, 42], [-111.05, 41], [-107.0, 41], [-106.2, 40], [-106.0, 38.5], [-105.3, 37], [-105.3, 34], [-106.6, 32.0], [-108.2, 31.8], [-109.0, 32.7], [-114.7, 32.7], [-117.2, 32.5], [-126, 32.5]],
  gadsden: [[-114.8, 32.72], [-109.0, 32.72], [-108.2, 31.8], [-106.6, 31.85], [-108.2, 31.33], [-111.07, 31.33], [-114.8, 32.5]],
  texas: [[-106.6, 32.0], [-103.06, 32.0], [-103.06, 36.5], [-100, 36.5], [-100, 34.56], [-94.04, 33.55], [-94.04, 31], [-93.8, 29.4], [-97.2, 25.5], [-99.2, 26.5], [-101.4, 29.8], [-104.5, 29.4], [-106.6, 31.8]],
  oregon: [[-126, 49.5], [-111, 49.5], [-111, 44.5], [-111.05, 42], [-126, 42]],
  alaska: [[-180, 72], [-129, 72], [-129, 50], [-180, 50]],
};
const COL = { louisiana: ORANGE, florida: TEAL, cession: RED, gadsden: PURPLE, alaska: GREEN, texas: '#8C96A8', oregon: '#8C96A8' };
const ADAMS_ONIS = [[-93.85, 29.7], [-94.04, 32], [-94.04, 33.55], [-100, 34.56], [-100, 37.7], [-106.3, 39.2], [-106.3, 42], [-124.3, 42]];
const NUECES = [[-97.4, 27.8], [-98.5, 28.4], [-99.8, 29.3], [-100.3, 30.0]], RIOG = [[-97.2, 25.95], [-99.1, 26.4], [-100.4, 28.2], [-101.5, 29.8], [-104.4, 29.6], [-106.5, 31.8], [-106.7, 35], [-106.4, 37.5]];
const LL = { orleans: [-90.07, 29.95], paris: [2.35, 48.86], washington: [-77.04, 38.9], haiti: [-72.3, 18.9], tucson: [-110.97, 32.22], mexcity: [-99.13, 19.43], veracruz: [-96.13, 19.17], sitka: [-135.33, 57.05], sutter: [-120.89, 38.8], prudhoe: [-148.3, 70.3], klondike: [-139.4, 64.06], mesilla: [-106.8, 32.27] };

function usClip(ctx, c, fn) { ctx.save(); const p = new Path2D(); p.addPath(wpath('usa'), camMatrix(c)); ctx.clip(p, 'evenodd'); fn(); ctx.restore(); }
function polyPath(c, pts) { const p = new Path2D(); pts.forEach(([lo, la], i) => { const [x, y] = P(c, lo, la); i ? p.lineTo(x, y) : p.moveTo(x, y); }); p.closePath(); return p; }
function region(ctx, c, name, k, o = {}) {   // a purchase lit up inside the real US outline
  if (k <= 0) return; const p = polyPath(c, REG[name]), col = o.col || COL[name];
  usClip(ctx, c, () => { ctx.save(); ctx.globalAlpha = clamp(k) * (o.a ?? 0.92); if (o.glow !== false) { ctx.shadowColor = col; ctx.shadowBlur = 30; } ctx.fillStyle = col; ctx.fill(p); ctx.restore();
    if (o.hatch) { ctx.save(); ctx.clip(p); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 4; for (let x = -1200; x < W + 1200; x += 26) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 800, H); ctx.stroke(); } ctx.restore(); }
    ctx.save(); ctx.globalAlpha = clamp(k); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3; ctx.stroke(p); ctx.restore(); });
}
function usMap(ctx, c, t, o = {}) { const land = wmap(ctx, c); fillW(ctx, c, 'usa', '#56606E', 0.45); strokeW && strokeW(ctx, c, 'usa', '#20262E', 2, 0.8); if (o.dim) dim(ctx, o.dim); return land; }
function lineLL(ctx, c, pts, k, col, w, dash) { if (k <= 0) return; return lineTo2(ctx, pts.map(p => P(c, ...p)), k, col, w, dash); }
function pin(ctx, c, ll, k, col = GOLD, r = 13) { if (k <= 0) return; const [x, y] = P(c, ...ll); ctx.save(); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, r * pop(k), 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); return [x, y]; }
function tagPrice(ctx, x, y, text, k, rot = -6, size = 46) {   // a price tag
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180); ctx.scale(pop(k), pop(k)); setFont(ctx, 'Anton', size); const tw = ctx.measureText(text).width, w = tw + 70, h = size * 1.35;
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.moveTo(-w / 2 + 6, 8); ctx.lineTo(-w / 2 + 40, -h / 2 + 8); ctx.lineTo(w / 2 + 6, -h / 2 + 8); ctx.lineTo(w / 2 + 6, h / 2 + 8); ctx.lineTo(-w / 2 + 40, h / 2 + 8); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#FFEC78'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.lineTo(-w / 2 + 34, -h / 2); ctx.lineTo(w / 2, -h / 2); ctx.lineTo(w / 2, h / 2); ctx.lineTo(-w / 2 + 34, h / 2); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(-w / 2 + 24, 0, 7, 0, 7); ctx.fill(); ctx.fillStyle = '#1E4A1E'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 16, 2); ctx.restore();
}
function room(ctx, t, o = {}) {   // a candle-lit 1800s room: wall, window, floor, table
  const night = o.night ?? 0.4; let g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, mixCol('#6B4E3A', '#2A1E18', night)); g.addColorStop(0.68, mixCol('#8A6A4E', '#3A2A20', night)); g.addColorStop(0.68, '#3A2618'); g.addColorStop(1, '#22160E'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.strokeStyle = 'rgba(0,0,0,0.12)'; ctx.lineWidth = 3; for (let x = 0; x < W; x += 120) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H * 0.68); ctx.stroke(); } ctx.restore();
  const wx = o.wx ?? 1500; ctx.fillStyle = night > 0.6 ? '#0E1830' : '#9CC4E4'; ctx.fillRect(wx - 130, 120, 260, 330); ctx.strokeStyle = '#3A2414'; ctx.lineWidth = 14; ctx.strokeRect(wx - 130, 120, 260, 330); ctx.beginPath(); ctx.moveTo(wx, 120); ctx.lineTo(wx, 450); ctx.moveTo(wx - 130, 285); ctx.lineTo(wx + 130, 285); ctx.stroke();
  if (night > 0.6) { ctx.fillStyle = '#F2F2E0'; ctx.beginPath(); ctx.arc(wx + 60, 190, 26, 0, 7); ctx.fill(); }
  if (o.table !== false) { ctx.fillStyle = '#5A3A22'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(560, 700, 800, 40); ctx.strokeRect(560, 700, 800, 40); ctx.fillRect(600, 740, 30, 220); ctx.fillRect(1290, 740, 30, 220); }
  if (o.candle !== false) candle(ctx, o.cx ?? 960, 700, t, o.burn ?? 0);
}
function candle(ctx, x, y, t, burn = 0) { const h = 90 * (1 - burn * 0.75); ctx.save(); const g = ctx.createRadialGradient(x, y - h - 20, 4, x, y - h - 20, 360); g.addColorStop(0, 'rgba(255,200,110,0.45)'); g.addColorStop(1, 'rgba(255,170,80,0)'); ctx.fillStyle = g; ctx.fillRect(x - 400, y - h - 400, 800, 800);
  ctx.fillStyle = '#F2E8D0'; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.fillRect(x - 14, y - h, 28, h); ctx.strokeRect(x - 14, y - h, 28, h); const f = 1 + 0.12 * Math.sin(t * 13) + 0.06 * Math.sin(t * 29); ctx.fillStyle = '#FFB347'; ctx.beginPath(); ctx.ellipse(x, y - h - 18 * f, 9, 20 * f, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#FFF2B0'; ctx.beginPath(); ctx.ellipse(x, y - h - 14 * f, 4, 10 * f, 0, 0, 7); ctx.fill(); ctx.restore(); }
function dateCard(ctx, s, x, y, k, size = 72) { styledText(ctx, s, x, y, size, { k, font: 'Playfair Display', fill: '#F7EBCB', stroke: '#2A1A10' }); }
function quoteCard(ctx, text, who, k, y = 470) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 1.5); ctx.fillStyle = 'rgba(244,235,211,0.96)'; ctx.strokeStyle = '#5A4630'; ctx.lineWidth = 6; const w = 1300, h = 300; ctx.translate(W / 2, y); ctx.scale(0.9 + 0.1 * pop(k), 0.9 + 0.1 * pop(k)); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 20); ctx.fill(); ctx.stroke();
  setFont(ctx, 'Playfair Display', 54); ctx.fillStyle = '#2A1A10'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const lines = text.split('\n'); lines.forEach((l, i) => ctx.fillText(l, 0, -40 + (i - (lines.length - 1) / 2) * 66 + 10)); setFont(ctx, CAPTION.font, 30); ctx.fillStyle = '#6A5236'; ctx.fillText('— ' + who, 0, h / 2 - 40); ctx.restore(); }
function cutFade(ctx, t, times) { for (const tc of times) { const d = t - tc; if (d > -0.14 && d < 0.14) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(d) / 0.14; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); } } }
function figure(ctx, x, y, h, col = '#1A1410', o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(h / 200, h / 200); if (o.flip) ctx.scale(-1, 1); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, -170, 22, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(-30, -142); ctx.quadraticCurveTo(-40, -70, -26, 0); ctx.lineTo(26, 0); ctx.quadraticCurveTo(40, -70, 30, -142); ctx.closePath(); ctx.fill(); if (o.hat) { ctx.fillRect(-34, -192, 68, 8); ctx.beginPath(); ctx.arc(0, -192, 22, Math.PI, 0); ctx.fill(); } ctx.restore(); }
function gunSmoke(ctx, x, y, t, t0) { const e = t - t0; if (e < 0 || e > 1.6) return; ctx.save(); for (let i = 0; i < 6; i++) { ctx.globalAlpha = 0.7 * (1 - e / 1.6); ctx.fillStyle = '#E8E4DC'; ctx.beginPath(); ctx.arc(x + i * 18 * e * 4, y - i * 6 - e * 30, 20 + e * 40, 0, 7); ctx.fill(); } ctx.restore(); }

function desk(ctx) { const g = ctx.createRadialGradient(W / 2, H / 2, 100, W / 2, H / 2, 1200); g.addColorStop(0, '#5A4230'); g.addColorStop(1, '#22160E'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore(); }
function docPhoto(ctx, name, t, t0, dur, o = {}) {   // a real archive document (user-supplied, public domain) on a desk, slow push-in toward a focus point
  const im = IMG[name]; if (!im) return; desk(ctx); const u = clamp((t - t0) / dur), k = pop(t - t0 + 0.15);
  const fit = Math.min((o.maxW || 1500) / im.width, (o.maxH || 900) / im.height), z = fit * lerp(1, o.zoom || 1.25, easeIO(u)) * (0.92 + 0.08 * k);
  const [fx, fy] = o.focus || [0.5, 0.5], cx = W / 2 - (fx - 0.5) * im.width * (z - fit), cy = (o.cy || H / 2) - (fy - 0.5) * im.height * (z - fit);
  ctx.save(); ctx.translate(cx, cy); ctx.rotate((o.rot ?? -1.5) * Math.PI / 180); ctx.globalAlpha = clamp(k * 1.4); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18;
  ctx.fillStyle = '#EFE6CF'; ctx.fillRect(-im.width * z / 2, -im.height * z / 2, im.width * z, im.height * z); ctx.shadowColor = 'transparent'; ctx.drawImage(im, -im.width * z / 2, -im.height * z / 2, im.width * z, im.height * z); ctx.restore();
  if (o.label) chip(ctx, o.label, W / 2, 80, pop(t - t0 - 0.25), { size: 30, stroke: GOLD });
  const v = ctx.createRadialGradient(W / 2, H / 2, 500, W / 2, H / 2, 1150); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.5)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
}

// ---------------------------------------------------------------- the land meter (top right) and the running bill
function stepVal(t, steps) { let v = steps[0][1]; for (let i = 1; i < steps.length; i++) { const [tt, val] = steps[i]; if (t >= tt) v = lerp(steps[i - 1][1] === undefined ? v : v, val, easeIO(clamp((t - tt) / 1.3))); } return v; }
let MSTEPS = null, PSTEPS = null;
function meterSteps() { if (MSTEPS) return; MSTEPS = [[0, 0], [T(11, 'jumps'), 23.4], [T(15, 'ticks'), 25.4], [T(24, 'leaps'), 40.4], [T(27, 'paid'), 41.2], [T(34, 'crosses') - 0.6, 57.4]]; PSTEPS = [[0, 0], [T(9, 'fifteen'), 15], [T(14, 'five'), 20], [T(22, 'fifteen'), 38.25], [T(27, 'ten'), 48.25], [T(32, 'seven'), 55.45]]; }
function chain(t, steps) { let v = 0; for (let i = 1; i < steps.length; i++) { const [tt, val] = steps[i], prev = steps[i - 1][1]; if (t >= tt) v = lerp(prev, val, easeIO(clamp((t - tt) / 1.3))); else break; } return v; }
function meter(ctx, t, k = 1) {
  meterSteps(); if (k <= 0 || t < T(4, 'piece')) return; const kk = clamp((t - T(4, 'piece')) / 0.5) * k, v = chain(t, MSTEPS), paid = chain(t, PSTEPS);
  const x = 1420, y = 34, w = 470, h = 132; ctx.save(); ctx.globalAlpha = kk; ctx.fillStyle = 'rgba(10,14,20,0.82)'; ctx.strokeStyle = GOLD; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.fill(); ctx.stroke();
  setFont(ctx, CAPTION.font, 24); ctx.fillStyle = '#E8E0CC'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('LAND BOUGHT', x + 22, y + 30); ctx.textAlign = 'right'; ctx.fillText('PAID', x + w - 22, y + 30);
  setFont(ctx, 'Anton', 46); ctx.textAlign = 'left'; ctx.fillStyle = v >= 50 ? '#7CFF8A' : GOLD; ctx.fillText(Math.round(v) + '%', x + 22, y + 72); ctx.textAlign = 'right'; ctx.fillStyle = '#FFFFFF'; ctx.fillText('$' + (paid < 10 ? paid.toFixed(1) : paid.toFixed(paid % 1 ? 1 : 0)).replace(/\.0$/, '') + 'M', x + w - 22, y + 72);
  const bx = x + 22, by = y + 102, bw = w - 44, bh = 16; ctx.fillStyle = '#2A323C'; ctx.fillRect(bx, by, bw, bh); ctx.fillStyle = v >= 50 ? '#3CC85A' : ORANGE; ctx.fillRect(bx, by, bw * v / 100, bh); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx + bw / 2, by - 8); ctx.lineTo(bx + bw / 2, by + bh + 8); ctx.stroke();
  setFont(ctx, CAPTION.font, 18); ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'center'; ctx.fillText('HALF', bx + bw / 2, by + bh + 20); ctx.restore();
}

// ---------------------------------------------------------------- beats
function b1(ctx, t) {   // Paris, April 11, 1803: Livingston has spent months trying to buy ONE city. The answer: no.
  const t0 = BS(1); room(ctx, t, { night: 0.35 });
  person(ctx, 'usa_dip', 700, 860, 360, { k: pop(t - t0 - 0.4) }); person(ctx, 'fra', 1230, 860, 360, { k: pop(t - t0 - 0.7), flip: true });
  dateCard(ctx, 'PARIS · APRIL 11, 1803', W / 2, 110, pop(t - t0 - 0.05));
  chip(ctx, 'ROBERT LIVINGSTON · U.S. DIPLOMAT', 700, 895, win(t, T(1, 'livingston'), T(1, 'new') - 0.1), { size: 28 });
  if (t > T(1, 'one') - 0.2) { const k = pop(t - T(1, 'one') + 0.2); ctx.save(); ctx.translate(W / 2, 300); ctx.scale(k * 0.8, k * 0.8); ctx.fillStyle = 'rgba(14,42,51,0.95)'; ctx.strokeStyle = GOLD; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-210, -150, 420, 300, 18); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.roundRect(-205, -145, 410, 290, 14); ctx.clip();
    const c = cam(-90.07, 29.95, 140, 0); c.sx = 0; c.sy = 0; c.cy = -mercY(29.95); const land = new Path2D(); land.addPath(wpath('det'), camMatrix(c)); ctx.fillStyle = C.land; ctx.fill(land, 'evenodd'); ctx.restore(); pin(ctx, { ...c }, LL.orleans, 0);
    const [px, py] = [W / 2, 300]; ctx.save(); ctx.fillStyle = GOLD; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(px, py, 14 * k, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); chip(ctx, 'ONE CITY: NEW ORLEANS', W / 2, 450, pop(t - T(1, 'orleans')), { size: 32, stroke: GOLD }); }
  if (t > T(1, 'no') - 0.05) stamp(ctx, 'NO.', W / 2, 300, t, T(1, 'no'), { size: 110, color: '#E83C3C' });
}
function b2(ctx, t) {   // the French minister leans across the table: "What would you give… for the whole thing?"
  const t0 = BS(2); room(ctx, t, { night: 0.35 }); const lean = easeIO(clamp((t - T(2, 'leans')) / 0.8));
  person(ctx, t > T(2, 'what') ? 'usa_dip_shock' : 'usa_dip', 700, 860, 360, { sq: t > T(2, 'what') ? 0.04 * Math.sin(t * 20) * clamp(1 - (t - T(2, 'what')) / 0.6) : 0 });
  ctx.save(); ctx.translate(1230, 860); ctx.rotate(-0.12 * lean); person(ctx, 'fra', 0 - 60 * lean, 0, 360, { flip: true }); ctx.restore();
  chip(ctx, 'THE FRENCH FOREIGN MINISTER', 1230, 895, win(t, T(2, 'french') - 0.1, T(2, 'what') - 0.2), { size: 28 });
  if (t > T(2, 'what') - 0.15) bubble(ctx, 1080, 320, 'WHAT WOULD YOU GIVE…', 54, [80, 120], pop(t - T(2, 'what') + 0.1));
  if (t > T(2, 'for') - 0.1) bubble(ctx, 1150, 470, '…FOR THE WHOLE THING?', 60, [40, 110], pop(t - T(2, 'for') + 0.05));
}
function b3(ctx, t) {   // not the city: ALL of Louisiana, 800,000+ sq mi, Mississippi to the Rockies · his orders: $10M for one city and a strip of coast
  const t0 = BS(3), c = camMix(cam(-90.07, 29.95, 70, 560), CONUS, clamp((t - t0) / 1.6)); usMap(ctx, c, t);
  const ks = clamp((t - T(3, 'all') + 0.9) / 0.4), kr = clamp((t - T(3, 'all')) / 0.6);
  if (ks > 0 && kr < 1) usClip(ctx, c, () => { ctx.save(); ctx.globalAlpha = ks * (1 - kr); ctx.fillStyle = '#05070A'; ctx.fill(polyPath(c, REG.louisiana)); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.stroke(polyPath(c, REG.louisiana)); ctx.restore(); });
  region(ctx, c, 'louisiana', kr); pin(ctx, c, LL.orleans, 1, GOLD, 12);
  styledText(ctx, 'ALL OF LOUISIANA', W / 2, 140, 96, { k: pop(t - T(3, 'all')), fill: ORANGE, stroke: '#4A2A00', rot: -2 });
  odometer(ctx, t, T(3, 'eight'), 1.4, 0, 828000, v => fmt(Math.round(v / 1000) * 1000) + ' SQ MI', 560, 900, 70, { rot: -2 });
  if (t > T(3, 'mississippi') - 0.2) { lineLL(ctx, c, [[-90.2, 31], [-91.2, 37], [-91.3, 43], [-94, 47]], clamp((t - T(3, 'mississippi') + 0.2) / 0.6), '#5AB4FF', 7); chip(ctx, 'MISSISSIPPI', ...P(c, -88.6, 41), pop(t - T(3, 'mississippi')), { size: 26 }); }
  if (t > T(3, 'rocky') - 0.2) chip(ctx, 'ROCKY MOUNTAINS', ...P(c, -111, 44), pop(t - T(3, 'rocky')), { size: 26 });
  if (t > T(3, 'orders') - 0.3) { dim(ctx, 0.35 * clamp((t - T(3, 'orders') + 0.3) / 0.4)); scrollDoc(ctx, 1500, 560, 1.05, pop(t - T(3, 'orders') + 0.2), '', { rot: 4, lines: 5 }); styledText(ctx, '$10M', 1500, 520, 96, { k: pop(t - T(3, 'ten')), fill: '#1E4A1E', stroke: '#FFFFFF', rot: 4 }); chip(ctx, 'ONE CITY + A STRIP OF COAST', 1500, 760, pop(t - T(3, 'city', 1)), { size: 28 }); }
  if (t > T(3, 'nobody') - 0.1) kinetic(ctx, 'NOBODY IMAGINED THIS', 260, pop(t - T(3, 'nobody')), 74, -2);
}
function b4(ctx, t) {   // 19 days later they sign · a habit begins: the US will pay for MORE than half its land · 5 deals, 4 sellers
  const t0 = BS(4), tp = T(4, 'piece');
  if (t < tp - 0.15) { cutWorld(ctx, 1, 'parchment', t); scrollDoc(ctx, W / 2, 540, 1.6, pop(t - t0 + 0.1), '', { lines: 8 }); dateCard(ctx, 'APRIL 30, 1803', W / 2, 150, pop(t - t0), 80);
    odometer(ctx, t, t0 + 0.1, 0.8, 0, 19, v => Math.round(v) + ' DAYS LATER', W / 2, 860, 70, { rot: -2 });
    const ks = clamp((t - T(4, 'sign') + 0.1) / 0.7); if (ks > 0) { ctx.save(); ctx.strokeStyle = '#1A1A40'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i <= 40 * ks; i++) { const x = 840 + i * 6, y = 640 + Math.sin(i * 0.9) * 14; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); }
    if (t > T(4, 'habit') - 0.2) kinetic(ctx, 'A HABIT BEGINS', 300, pop(t - T(4, 'habit')), 80, -2); }
  else { usMap(ctx, CONUS, t, { dim: 0.25 }); region(ctx, CONUS, 'louisiana', 0.25, { glow: false });
    styledText(ctx, 'MORE THAN HALF', 800, 220, 110, { k: pop(t - T(4, 'more')), fill: GOLD, stroke: C.goldDark, rot: -2 });
    chip(ctx, 'OF TODAY\'S UNITED STATES, PAID FOR', 800, 320, pop(t - T(4, 'land')), { size: 32 });
    chip(ctx, '5 DEALS', 720, 470, pop(t - T(4, 'five')), { size: 44, stroke: GOLD }); chip(ctx, '4 SELLERS', 1200, 470, pop(t - T(4, 'four')), { size: 44, stroke: GOLD });
    ['fra_nap', 'esp', 'mex', 'rus'].forEach((nm, i) => person(ctx, nm, 600 + i * 240, 960, 260, { k: pop(t - T(4, 'sellers') - i * 0.12), sq: 0.015 * Math.sin(t * 4 + i) }));
    if (t > T(4, 'running') - 0.2) kinetic(ctx, 'WHAT WERE THEY RUNNING FROM?', 640, pop(t - T(4, 'running')), 60, -2, '#FFFFFF'); }
  meter(ctx, t);
}
function b5(ctx, t) {   // Jefferson's alarm: Spain secretly handed Louisiana back to France · weak Spain OK, Napoleon's France not · "one single spot… New Orleans"
  const t0 = BS(5), tq = T(5, 'jefferson', 1);
  if (t < tq - 0.2) { usMap(ctx, CONUS, t, { dim: 0.15 }); region(ctx, CONUS, 'louisiana', 0.55, { glow: false, col: '#C99A4A' });
    person(ctx, 'usa_pres', 1600, 870, 330, { k: pop(t - T(5, 'president')) }); chip(ctx, 'PRESIDENT THOMAS JEFFERSON', 1600, 895, win(t, T(5, 'thomas') - 0.1, T(5, 'spain') - 0.1), { size: 26 });
    const [cx, cy] = P(CONUS, -98, 41.5); const u = clamp((t - T(5, 'handed')) / 1.2); castle(ctx, cx, cy, 2.0, pop(t - T(5, 'spain') + 0.3), 'esp', t, 1, 'fra', u);
    chip(ctx, 'SECRETLY', cx, cy + 70, win(t, T(5, 'secretly') - 0.1, T(5, 'spain', 1)), { size: 30, stroke: '#FF5A4A' });
    chip(ctx, 'SPAIN: WEAK', 520, 260, pop(t - T(5, 'weak')), { size: 34 }); chip(ctx, 'FRANCE: NAPOLEON', 520, 340, pop(t - T(5, 'napoleon')), { size: 34, stroke: '#FF5A4A' }); }
  else { cutWorld(ctx, 1, 'parchment', t); person(ctx, 'usa_pres', 1650, 870, 300, { k: 1 });
    quoteCard(ctx, '"There is on the globe one single spot,\nthe possessor of which is our natural\nand habitual enemy. It is New Orleans."', 'Thomas Jefferson, 1802', pop(t - tq + 0.1), 460); }
  meter(ctx, t);
}
function b6(ctx, t) {   // western farmers floated crops down the Mississippi through New Orleans · whoever held the port could choke half the country · Jefferson sends Livingston, then Monroe
  const t0 = BS(6), c = cam(-88, 36, 44, 540); usMap(ctx, c, t, { dim: 0.1 }); const R = [[-79.9, 40.4], [-84.5, 39.1], [-89.1, 37.0], [-89.6, 35.0], [-91.1, 32.3], [-91.2, 31], [-90.07, 29.95], [-89.3, 29.2]];
  lineLL(ctx, c, R, 1, '#5AB4FF', 9);
  if (t > T(6, 'appalachian') - 0.2) chip(ctx, 'APPALACHIANS', ...P(c, -80.5, 37.5), pop(t - T(6, 'appalachian')), { size: 26 });
  for (let i = 0; i < 5; i++) { const u = ((t - T(6, 'floated')) * 0.18 + i * 0.2) % 1; if (t < T(6, 'floated')) break; const pts = R.map(p => P(c, ...p)); const [x, y] = pointAt(pts, u); bargeSide(ctx, x, y, 0.28, 1); }
  const [ox, oy] = P(c, ...LL.orleans); pin(ctx, c, LL.orleans, 1, GOLD, 14); chip(ctx, 'NEW ORLEANS', ox + 150, oy - 10, pop(t - T(6, 'orleans')), { size: 28, stroke: GOLD });
  if (t > T(6, 'whoever') - 0.2) { ctx.save(); const k = pop(t - T(6, 'whoever') + 0.2); ctx.translate(ox, oy - 70); ctx.scale(k, k); ctx.fillStyle = '#C9A227'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-40, -10, 80, 64, 8); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -10, 26, Math.PI, 0); ctx.lineWidth = 12; ctx.stroke(); ctx.restore(); kinetic(ctx, 'HOLD THE PORT = CHOKE THE COUNTRY', 260, pop(t - T(6, 'choke')), 50, -2, '#FFFFFF'); }
  if (t > T(6, 'so') - 0.2) { dim(ctx, 0.5 * clamp((t - T(6, 'so') + 0.2) / 0.4)); person(ctx, 'usa_pres', 520, 870, 320, { k: pop(t - T(6, 'jefferson')) }); person(ctx, 'usa_dip', 960, 870, 320, { k: pop(t - T(6, 'livingston')) }); person(ctx, 'usa_dip_flat', 1400, 870, 320, { k: pop(t - T(6, 'monroe')) });
    chip(ctx, 'LIVINGSTON', 960, 470, pop(t - T(6, 'livingston')), { size: 26 }); chip(ctx, 'JAMES MONROE', 1400, 470, pop(t - T(6, 'monroe')), { size: 26 }); chip(ctx, 'GO BUY IT', 960, 380, pop(t - T(6, 'buy')), { size: 40, stroke: GOLD }); }
  meter(ctx, t);
}
function b7(ctx, t) {   // Napoleon's attention: Saint-Domingue (Haiti) · tens of thousands of soldiers · rebels fight on, yellow fever · his brother-in-law dies
  const t0 = BS(7), c = camMix(CONUS, CARIB, clamp((t - T(7, 'look')) / 1.4)); usMap(ctx, c, t, { dim: 0.1 });
  const [hx, hy] = P(c, ...LL.haiti); if (t > T(7, 'caribbean') - 0.3) { ring(ctx, hx, hy, 70, t, '#FF5A4A'); chip(ctx, 'SAINT-DOMINGUE (HAITI)', hx, hy - 110, pop(t - T(7, 'saint')), { size: 32, stroke: '#FF5A4A' }); }
  if (t > T(7, 'sent') - 0.2) { const u = clamp((t - T(7, 'sent') + 0.2) / 1.6); for (let i = 0; i < 5; i++) navyBoat(ctx, lerp(W + 100, hx + 140 + i * 70, easeOut(clamp(u * 1.2 - i * 0.05))), hy + 60 + (i % 2) * 50, 0.35, 1, t + i); odometer(ctx, t, T(7, 'tens'), 1.2, 0, 30000, v => fmt(Math.round(v / 1000) * 1000) + '+ SOLDIERS', 560, 860, 64, { rot: -2 }); }
  if (t > T(7, 'crush') - 0.2) person(ctx, 'fra_nap', 300, 870, 300, { k: pop(t - T(7, 'crush') + 0.2) * (1 - clamp((t - T(7, 'haitian') + 0.2) / 0.3)) });
  if (t > T(7, 'haitian') - 0.2) { person(ctx, 'hti', 300, 870, 310, { k: pop(t - T(7, 'haitian')) }); chip(ctx, 'THE REBELS FIGHT ON', 300, 895, pop(t - T(7, 'rebels')), { size: 26, stroke: '#FF5A4A' }); swords(ctx, hx - 40, hy - 10, 0.7, pop(t - T(7, 'fought')), t); }
  if (t > T(7, 'yellow') - 0.2) { const k = clamp((t - T(7, 'yellow') + 0.2) / 0.8); ctx.save(); ctx.globalAlpha = 0.35 * k; const g = ctx.createRadialGradient(hx, hy, 10, hx, hy, 420); g.addColorStop(0, '#E8D23C'); g.addColorStop(1, 'rgba(232,210,60,0)'); ctx.fillStyle = g; ctx.fillRect(hx - 440, hy - 440, 880, 880); ctx.restore(); chip(ctx, 'YELLOW FEVER', hx + 260, hy + 210, pop(t - T(7, 'fever')), { size: 36, stroke: '#E8D23C' }); }
  if (t > T(7, 'even') - 0.2) chip(ctx, "NAPOLEON'S BROTHER-IN-LAW · DIED OF IT", W / 2, 170, pop(t - T(7, 'died')), { size: 32, stroke: '#FF5A4A' });
  meter(ctx, t);
}
function b8(ctx, t) {   // without the island, Louisiana is an empty, expensive problem · war with Britain · British navy would seize New Orleans · Napoleon needs money now
  const t0 = BS(8); usMap(ctx, CONUS, t, { dim: 0.15 }); region(ctx, CONUS, 'louisiana', 0.7, { col: '#C99A4A', glow: false });
  if (t > T(8, 'empty') - 0.2) { styledText(ctx, 'EMPTY.', 1000, 300, 90, { k: pop(t - T(8, 'empty')), fill: '#FFFFFF', stroke: '#111' }); styledText(ctx, 'EXPENSIVE.', 1060, 410, 90, { k: pop(t - T(8, 'expensive')), fill: '#FFFFFF', stroke: '#111' }); }
  if (t > T(8, 'britain') - 0.2) { const [ox, oy] = P(CONUS, ...LL.orleans); const u = clamp((t - T(8, 'british') + 0.4) / 1.6); for (let i = 0; i < 3; i++) navyBoat(ctx, lerp(W + 100, ox + 140 + i * 110, easeOut(u)), oy + 90 + i * 30, 0.4, pop(t - T(8, 'britain')), t + i);
    person(ctx, 'gbr', 1720, 870, 260, { k: pop(t - T(8, 'britain')) }); chip(ctx, 'BRITISH NAVY', ox + 300, oy + 20, pop(t - T(8, 'navy')), { size: 30 }); }
  if (t > T(8, 'napoleon') - 0.2) { person(ctx, 'fra_nap', 300, 870, 320, { k: pop(t - T(8, 'napoleon') + 0.2) }); coinStack(ctx, 470, 980, 8, clamp((t - T(8, 'money')) / 0.6)); kinetic(ctx, 'MONEY. NOW.', 200, pop(t - T(8, 'now')), 96, -3); }
  meter(ctx, t);
}
function b9(ctx, t) {   // deal of the century, barely affordable · Monroe sold his silverware and china · borrowed · $15M · under 3¢ an acre
  const t0 = BS(9); cutWorld(ctx, 1, 'parchment', t); kinetic(ctx, 'THE DEAL OF THE CENTURY', 170, win(t, t0, T(9, 'monroe') - 0.1), 80, -2, '#2A1A10');
  if (t > T(9, 'monroe') - 0.2 && t < T(9, 'united') - 0.3) { person(ctx, 'usa_dip_flat', 560, 920, 360, { k: pop(t - T(9, 'monroe') + 0.2) }); chip(ctx, 'JAMES MONROE', 560, 895, pop(t - T(9, 'monroe')), { size: 28 });
    emo(ctx, '🍴', 1060, 500, 170, pop(t - T(9, 'silverware'))); emo(ctx, '🫖', 1360, 480, 180, pop(t - T(9, 'china'))); emo(ctx, '🍽️', 1220, 640, 170, pop(t - T(9, 'china') - 0.15)); tagPrice(ctx, 1230, 780, 'SOLD', pop(t - T(9, 'sold')), -8, 52); chip(ctx, 'TO PAY FOR HIS TRIP TO PARIS', 1230, 300, pop(t - T(9, 'trip')), { size: 30 }); }
  if (t > T(9, 'united') - 0.3) { chip(ctx, 'THE U.S. BORROWED THE MONEY', W / 2, 260, pop(t - T(9, 'united')), { size: 36, stroke: '#FF5A4A' }); odometer(ctx, t, T(9, 'fifteen') - 0.3, 1.2, 0, 15e6, v => '$' + fmt(Math.round(v / 1e5) * 1e5), W / 2, 500, 140, { rot: -2 }); tagPrice(ctx, W / 2, 720, 'UNDER 3¢ AN ACRE', pop(t - T(9, 'less')), -4, 58); }
  meter(ctx, t);
}
function b10(ctx, t) {   // Jefferson thought the Constitution didn't allow buying foreign land · drafted an amendment · party talked him out of it · Senate approved in October
  const t0 = BS(10); cutWorld(ctx, 1, 'parchment', t);
  ctx.save(); const k = pop(t - T(10, 'constitution') + 0.3); ctx.translate(780, 540); ctx.scale(k, k); ctx.fillStyle = '#F4EBD3'; ctx.strokeStyle = '#5A4630'; ctx.lineWidth = 6; ctx.fillRect(-300, -380, 600, 760); ctx.strokeRect(-300, -380, 600, 760); setFont(ctx, 'Playfair Display', 64); ctx.fillStyle = '#2A1A10'; ctx.textAlign = 'center'; ctx.fillText('We the People', 0, -280); ctx.fillStyle = '#B8A98A'; for (let i = 0; i < 14; i++) ctx.fillRect(-240, -200 + i * 40, 480 - (i % 4) * 40, 10); ctx.restore();
  person(ctx, 'usa_pres', 1500, 870, 340, { k: pop(t - T(10, 'jefferson') + 0.2) });
  if (t > T(10, 'didn\'t') - 0.1) { styledText(ctx, '?', 1680, 400, 200, { k: pop(t - T(10, 'didn\'t')), fill: '#FF5A4A', stroke: '#3A0A0A' }); chip(ctx, 'NO POWER TO BUY FOREIGN LAND?', 780, 895, win(t, T(10, 'give'), T(10, 'drafted')), { size: 30, stroke: '#FF5A4A' }); }
  if (t > T(10, 'drafted') - 0.1) { scrollDoc(ctx, 1150, 420, 0.8, pop(t - T(10, 'drafted')), '', { rot: -8, lines: 6 }); chip(ctx, 'AMENDMENT (DRAFT)', 1150, 230, pop(t - T(10, 'amendment')), { size: 28 }); redX(ctx, 1150, 420, 260, clamp((t - T(10, 'talked')) / 0.4)); }
  if (t > T(10, 'senate') - 0.1) stamp(ctx, 'SENATE: APPROVED · OCT 1803', 780, 540, t, T(10, 'approved'), { size: 58, color: '#2E8B3A', rot: -10 });
}
function b11(ctx, t) {   // nearly doubled in size · 15 states · meter jumps to 23% · "Let the land rejoice, for you have bought Louisiana for a song"
  const t0 = BS(11), tq = T(11, 'one', 1);
  if (t < T(11, 'nearly') - 0.12) { docPhoto(ctx, 'doc_louisiana', t, t0 - 0.1, 2.0, { maxW: 900, maxH: 980, zoom: 1.45, focus: [0.55, 0.78], rot: 1.5, label: 'REAL DOCUMENT · LOUISIANA HANDOVER, 1804' }); meter(ctx, t); return; }
  usMap(ctx, CONUS, t, { dim: 0.1 });
  const k2 = clamp((t - T(11, 'doubled')) / 0.8); region(ctx, CONUS, 'louisiana', 1);
  if (t > T(11, 'doubled') - 0.3) styledText(ctx, '×2', 420, 460, 160, { k: pop(t - T(11, 'doubled')), fill: GOLD, stroke: C.goldDark, rot: -4 });
  if (t > T(11, 'fifteen') - 0.2) chip(ctx, 'ALL OR PART OF 15 STATES', W / 2, 170, pop(t - T(11, 'fifteen')), { size: 38, stroke: ORANGE });
  if (t > T(11, 'meter') - 0.2 && t < tq - 0.1) { ctx.save(); ctx.strokeStyle = GOLD; ctx.lineWidth = 6; ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.roundRect(1410, 24, 490, 152, 22); ctx.stroke(); ctx.restore(); sarrow(ctx, 1320, 260, 1500, 180, pop(t - T(11, 'meter')), GOLD, 8); }
  if (t > tq - 0.1) { dim(ctx, 0.4 * clamp((t - tq) / 0.4)); quoteCard(ctx, '"Let the Land rejoice, for you have\nbought Louisiana for a Song."', 'Gen. Horatio Gates to Jefferson, 1803', pop(t - T(11, 'let') + 0.1), 560); }
  meter(ctx, t);
}
function b12(ctx, t) {   // deal 2 starts with an army: 1818, Jackson marches into Spanish Florida chasing Seminole fighters · seizes Spanish forts · executes two British subjects
  const t0 = BS(12), c = cam(-84, 30.5, 58, 520); usMap(ctx, c, t, { dim: 0.1 }); region(ctx, c, 'florida', 0.7, { glow: false, col: TEAL, a: 0.6 });
  kinetic(ctx, 'DEAL #2', 150, win(t, t0, T(12, 'it') - 0.1), 110, -3); if (t > T(12, 'army') - 0.2 && t < T(12, 'eighteen')) kinetic(ctx, 'IT STARTED WITH AN ARMY', 150, pop(t - T(12, 'army')), 72, -2, '#FFFFFF');
  dateCard(ctx, '1818', 260, 140, pop(t - T(12, 'eighteen')), 90);
  const forts = [[-87.2, 30.4], [-84.2, 30.15]]; forts.forEach((ll, i) => { const [x, y] = P(c, ...ll); const u = clamp((t - T(12, 'seized') - i * 0.4) / 1.0); castle(ctx, x, y, 1.4, pop(t - T(12, 'spanish') + 0.3), 'esp', t, 1, 'usa', u); });
  const u = clamp((t - T(12, 'marched')) / 3.2); const pts = [[-84.5, 32.4], [-84.4, 31.0], [-84.2, 30.4], [-86.0, 30.6], [-87.2, 30.6]].map(p => P(c, ...p)); lineTo2(ctx, pts, u, '#3C6EAA', 10, [18, 12]); const [jx, jy] = pointAt(pts, u);
  person(ctx, 'usa_mil', jx, jy + 40, 230, { k: pop(t - T(12, 'general')) }); chip(ctx, 'GEN. ANDREW JACKSON', jx, jy + 80, win(t, T(12, 'andrew') - 0.1, T(12, 'chasing')), { size: 26 });
  if (t > T(12, 'seminole') - 0.2) chip(ctx, 'CHASING SEMINOLE FIGHTERS', W / 2, 895, win(t, T(12, 'seminole') - 0.1, T(12, 'he') - 0.1), { size: 30 });
  if (t > T(12, 'executed') - 0.1) stamp(ctx, '2 BRITISH SUBJECTS EXECUTED', 1150, 430, t, T(12, 'executed'), { size: 46, color: '#E83C3C', rot: -6 });
  meter(ctx, t);
}
function b13(ctx, t) {   // some wanted Jackson punished · Adams saw an opening · Spain stretched thin (independence wars) · "a derelict, open to every enemy" · control it or hand it over
  const t0 = BS(13), ts = T(13, 'spain');
  if (t < ts - 0.15) { room(ctx, t, { night: 0.1, wx: 400 }); person(ctx, 'usa_mil', 520, 860, 300, { k: 1 }); chip(ctx, 'PUNISH HIM?', 520, 380, pop(t - T(13, 'punished')), { size: 40, stroke: '#FF5A4A' }); person(ctx, 'usa_dip', 1340, 860, 360, { k: pop(t - T(13, 'john') + 0.2) }); chip(ctx, 'JOHN QUINCY ADAMS · SECRETARY OF STATE', 1340, 895, pop(t - T(13, 'secretary')), { size: 26 }); kinetic(ctx, 'AN OPENING', 220, pop(t - T(13, 'opening')), 80, -2); }
  else if (t < T(13, 'adams', 1) - 0.15) { const c = cam(-70, 0, 13, 540); usMap(ctx, c, t, { dim: 0.1 }); const sp = [[-99, 19.4], [-74, 4.6], [-77, -12], [-66, 10.5], [-58, -34.6], [-70.6, -33.4]];
    sp.forEach((ll, i) => { const [x, y] = P(c, ...ll); swords(ctx, x, y, 0.9, pop(t - T(13, 'colonies') - i * 0.12), t + i); }); person(ctx, 'esp', 1600, 870, 300, { k: pop(t - ts) }); chip(ctx, 'STRETCHED THIN', 1600, 895, pop(t - T(13, 'stretched')), { size: 28 }); chip(ctx, 'WARS OF INDEPENDENCE ACROSS LATIN AMERICA', 760, 140, pop(t - T(13, 'fighting')), { size: 32, stroke: '#FF5A4A' }); }
  else { cutWorld(ctx, 1, 'parchment', t); quoteCard(ctx, '"A derelict, open to the occupancy\nof every enemy…"', 'John Quincy Adams on Florida', pop(t - T(13, 'called')), 330);
    if (t > T(13, 'choice') - 0.2) { chip(ctx, 'CONTROL IT', 640, 720, pop(t - T(13, 'control')), { size: 48, stroke: '#FFFFFF' }); chip(ctx, 'OR HAND IT OVER', 1280, 720, pop(t - T(13, 'hand')), { size: 48, stroke: GOLD }); } }
  meter(ctx, t);
}
function b14(ctx, t) {   // Spain handed it over · Spain didn't receive a dollar · US pays up to $5M in its own citizens' claims · "the Florida Purchase"
  const t0 = BS(14); cutWorld(ctx, 1, 'parchment', t); person(ctx, 'esp', 520, 870, 360, { k: 1 }); person(ctx, 'usa_dip', 1400, 870, 360, { k: 1 });
  const u = clamp((t - T(14, 'handed')) / 1.0); scrollDoc(ctx, lerp(700, 1200, easeIO(u)), 520, 0.6, pop(t - t0), '', { lines: 4, rot: -6 }); chip(ctx, 'FLORIDA', lerp(700, 1200, easeIO(u)), 380, pop(t - t0), { size: 30, stroke: TEAL });
  if (t > T(14, 'single') - 0.2) { styledText(ctx, '$0', 520, 300, 170, { k: pop(t - T(14, 'single')), fill: '#FF5A4A', stroke: '#3A0A0A', rot: -4 }); chip(ctx, 'TO SPAIN', 520, 420, pop(t - T(14, 'dollar')), { size: 34 }); }
  if (t > T(14, 'five') - 0.3) { odometer(ctx, t, T(14, 'five') - 0.2, 0.9, 0, 5e6, v => 'UP TO $' + fmt(Math.round(v / 1e5) * 1e5), 1400, 190, 64, { rot: -2 }); chip(ctx, 'CLAIMS AMERICANS HAD AGAINST SPAIN', 1400, 300, pop(t - T(14, 'claims')), { size: 28 }); }
  if (t > T(14, 'basically') - 0.2) { const k = clamp((t - T(14, 'paid')) / 0.8); ctx.save(); ctx.strokeStyle = '#2E8B3A'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(1400, 640, 120, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 1.8 * k); ctx.stroke(); ctx.restore(); emo(ctx, '💵', 1400, 640, 90, pop(t - T(14, 'paid'))); }
  if (t > T(14, 'called') - 0.2) kinetic(ctx, '"THE FLORIDA PURCHASE"', 160, pop(t - T(14, 'florida')), 80, -2);
  meter(ctx, t);
}
function b15(ctx, t) {   // the same treaty drew the first border across the continent to the Pacific · 1821 the flag goes up, Jackson governs Florida · meter 25%
  const t0 = BS(15), c = CONUS, tw = T(15, 'when'); usMap(ctx, c, t, { dim: 0.1 }); region(ctx, c, 'louisiana', 0.9, { glow: false }); region(ctx, c, 'florida', 1);
  if (t < tw - 0.15) { lineLL(ctx, c, ADAMS_ONIS, clamp((t - T(15, 'drew')) / 2.6), '#FFFFFF', 8, [20, 12]); chip(ctx, 'FIRST BORDER COAST TO COAST', W / 2, 160, pop(t - T(15, 'first')), { size: 40, stroke: GOLD }); if (t > T(15, 'pacific') - 0.2) chip(ctx, 'PACIFIC', ...P(c, -128, 42), pop(t - T(15, 'pacific')), { size: 28 }); }
  else { const [fx, fy] = P(c, -82, 29); poleFlag(ctx, 'usa', fx, fy, 1.2, pop(t - tw), t, clamp((t - T(15, 'went')) / 0.8)); dateCard(ctx, '1821', fx, 200, pop(t - T(15, 'eighteen')), 90); person(ctx, 'usa_mil', 1640, 870, 320, { k: pop(t - T(15, 'andrew')) }); chip(ctx, 'GOVERNOR: ANDREW JACKSON', 1640, 895, pop(t - T(15, 'jackson')), { size: 28, stroke: TEAL }); }
  meter(ctx, t);
}
function b16(ctx, t) {   // Jan 24, 1848: in California's hills, carpenter James Marshall spots something shiny in a mill ditch: gold · California is still legally Mexico
  const t0 = BS(16); let g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#9CC8E8'); g.addColorStop(0.55, '#E8D8A8'); g.addColorStop(0.56, '#6E8B3D'); g.addColorStop(1, '#3E5A22'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#5A7A3A'; ctx.beginPath(); ctx.moveTo(0, 600); for (let x = 0; x <= W; x += 80) ctx.lineTo(x, 520 + Math.sin(x * 0.006) * 70); ctx.lineTo(W, 620); ctx.lineTo(0, 620); ctx.fill();
  ctx.fillStyle = '#3E6A9A'; ctx.beginPath(); ctx.moveTo(0, 820); ctx.bezierCurveTo(600, 760, 1200, 900, W, 800); ctx.lineTo(W, 900); ctx.bezierCurveTo(1200, 1000, 600, 860, 0, 920); ctx.fill();
  ctx.save(); ctx.translate(1450, 600); ctx.fillStyle = '#8A6A44'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(-180, -200, 360, 200); ctx.strokeRect(-180, -200, 360, 200); ctx.beginPath(); ctx.moveTo(-210, -200); ctx.lineTo(0, -300); ctx.lineTo(210, -200); ctx.closePath(); ctx.fillStyle = '#6A4A2E'; ctx.fill(); ctx.stroke(); ctx.rotate(t * 0.8); ctx.strokeStyle = '#5A3A1E'; ctx.lineWidth = 12; for (let i = 0; i < 6; i++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 140); ctx.stroke(); } ctx.restore();
  figure(ctx, 760, 860, 230, '#2A2018', { hat: 1 }); chip(ctx, 'JAMES MARSHALL · CARPENTER', 760, 895, win(t, T(16, 'james') - 0.1, T(16, 'flakes')), { size: 26 });
  dateCard(ctx, 'JANUARY 24, 1848', W / 2, 110, pop(t - t0 - 0.05), 76); if (t > T(16, 'california') - 0.2) chip(ctx, 'CALIFORNIA', W / 2, 200, pop(t - T(16, 'california')), { size: 34 });
  if (t > T(16, 'shiny') - 0.2) { for (let i = 0; i < 9; i++) { const x = 840 + (i % 3) * 40 + Math.sin(i) * 10, y = 860 + Math.floor(i / 3) * 18, s = (0.5 + 0.5 * Math.sin(t * 6 + i)) * pop(t - T(16, 'shiny') - i * 0.05); ctx.save(); ctx.fillStyle = '#FFE066'; ctx.translate(x, y); ctx.rotate(Math.PI / 4); ctx.fillRect(-6 * s, -6 * s, 12 * s, 12 * s); ctx.restore(); } }
  if (t > T(16, 'gold') - 0.1) kinetic(ctx, 'GOLD.', 400, pop(t - T(16, 'gold')), 160, -4);
  if (t > T(16, 'still') - 0.2) { wavyFlag(ctx, 'mex', 300, 700, 180, t, pop(t - T(16, 'still'))); chip(ctx, 'STILL LEGALLY MEXICO', 300, 560, pop(t - T(16, 'mexico')), { size: 32, stroke: '#CE1126' }); }
}
function b17(ctx, t) {   // nine days later, Mexico signs it away · neither side knows about the gold
  const t0 = BS(17); cutWorld(ctx, 1, 'parchment', t); odometer(ctx, t, t0, 1.0, 24, 33, v => { const d = Math.round(v); return d <= 31 ? 'JAN ' + d : 'FEB ' + (d - 31); }, W / 2, 230, 110, { rot: -2 });
  chip(ctx, '9 DAYS LATER', W / 2, 360, pop(t - T(17, 'nine')), { size: 40, stroke: GOLD }); scrollDoc(ctx, W / 2, 680, 1.1, pop(t - T(17, 'signs')), '', { lines: 6 });
  person(ctx, 'mex', 520, 870, 320, { k: pop(t - T(17, 'mexico')) }); person(ctx, 'usa_dip', 1400, 870, 320, { k: pop(t - T(17, 'mexico') - 0.1) });
  if (t > T(17, 'neither') - 0.2) { chip(ctx, '?', 520, 600, pop(t - T(17, 'neither')), { size: 60 }); chip(ctx, '?', 1400, 600, pop(t - T(17, 'side')), { size: 60 }); kinetic(ctx, 'NOBODY KNOWS ABOUT THE GOLD', 920, pop(t - T(17, 'gold')), 60, -2); }
  meter(ctx, t);
}
function b18(ctx, t) {   // it started with Texas: broke away 1836, joined the US 1845 · where did Texas end? Mexico: the Nueces · Texas: the Rio Grande
  const t0 = BS(18), c = cam(-100, 30, 64, 540); usMap(ctx, c, t, { dim: 0.1 });
  region(ctx, c, 'texas', pop(t - T(18, 'texas')), { col: '#4A78B4' });
  dateCard(ctx, '1836: INDEPENDENT', 380, 160, pop(t - T(18, 'thirty')), 60); if (t > T(18, 'joined') - 0.2) dateCard(ctx, '1845: JOINS THE U.S.', 380, 250, pop(t - T(18, 'forty')), 60);
  if (t > T(18, 'mexico', 1) - 0.3) { lineLL(ctx, c, NUECES, clamp((t - T(18, 'nueces') + 0.4) / 0.8), '#CE1126', 9); const [nx, ny] = P(c, -98.6, 29.0); chip(ctx, "MEXICO: THE NUECES", nx + 200, ny - 60, pop(t - T(18, 'nueces')), { size: 30, stroke: '#CE1126' }); }
  if (t > T(18, 'texas', 3) - 0.3) { lineLL(ctx, c, RIOG, clamp((t - T(18, 'rio') + 0.5) / 1.0), '#4A9AFF', 9); const [rx, ry] = P(c, -101.5, 28.0); chip(ctx, 'TEXAS: THE RIO GRANDE', rx - 120, ry + 90, pop(t - T(18, 'rio')), { size: 30, stroke: '#4A9AFF' });
    usClip(ctx, c, () => { ctx.save(); ctx.globalAlpha = 0.5 * clamp((t - T(18, 'rio')) / 0.6); ctx.fillStyle = '#FFD23F'; const p = polyPath(c, [...NUECES, [-100.3, 30.0], [-101.5, 29.8], ...RIOG.slice(0, 3).reverse()]); ctx.fill(p); ctx.restore(); }); }
  meter(ctx, t);
}
function b19(ctx, t) {   // President Polk campaigned on reaching the Pacific · sends troops into the disputed land · Mexican forces attack · May 1846: war
  const t0 = BS(19), c = cam(-100, 30, 64, 540); usMap(ctx, c, t, { dim: 0.15 }); region(ctx, c, 'texas', 1, { col: '#4A78B4', glow: false });
  person(ctx, 'usa_pres', 1620, 870, 330, { k: pop(t - T(19, 'president')) }); chip(ctx, 'PRESIDENT JAMES POLK', 1620, 895, win(t, T(19, 'james') - 0.1, T(19, 'he')), { size: 26 }); if (t > T(19, 'pacific') - 0.3 && t < T(19, 'he')) chip(ctx, '→ TO THE PACIFIC', 1620, 560, pop(t - T(19, 'pacific')), { size: 36, stroke: GOLD });
  if (t > T(19, 'sent') - 0.2) { const pts = [[-97.4, 27.8], [-97.4, 26.2]].map(p => P(c, ...p)); lineTo2(ctx, pts, clamp((t - T(19, 'sent')) / 0.8), '#3C6EAA', 10); const [x, y] = pts[1]; person(ctx, 'usa_mil', x, y + 20, 160, { k: pop(t - T(19, 'troops')) }); }
  if (t > T(19, 'mexican') - 0.2) { const [x, y] = P(c, -98.2, 25.9); person(ctx, 'mex', x, y + 40, 160, { k: pop(t - T(19, 'mexican')) }); swords(ctx, ...P(c, -97.8, 26.4), 0.8, pop(t - T(19, 'attacked')), t); }
  if (t > T(19, 'congress') - 0.2) stamp(ctx, 'WAR · MAY 1846', 820, 420, t, T(19, 'declared'), { size: 90, color: '#E83C3C', rot: -6 });
  meter(ctx, t);
}
function b20(ctx, t) {   // lopsided: US takes California & New Mexico, lands on Mexico's coast, fights inland · Sept 1847 Mexico City falls · the Niños Héroes of Chapultepec
  const t0 = BS(20), tc = T(20, 'mexico', 2), c = MEXC;
  if (t < tc - 0.15) { usMap(ctx, c, t, { dim: 0.1 }); chip(ctx, 'A LOPSIDED FIGHT', W / 2, 140, win(t, t0, T(20, 'american')), { size: 40 });
    const a1 = [[-104, 37], [-112, 36], [-119, 35.5]], a2 = [[-104, 37], [-106, 35.7]], a3 = [[-90, 24], [-96.1, 19.2], [-98, 19.3], [-99.13, 19.43]];
    lineLL(ctx, c, a1, clamp((t - T(20, 'california')) / 1.0), '#3C6EAA', 12); lineLL(ctx, c, a2, clamp((t - T(20, 'new')) / 0.6), '#3C6EAA', 12); chip(ctx, 'CALIFORNIA', ...P(c, -119, 37.5), pop(t - T(20, 'california')), { size: 28 }); chip(ctx, 'NEW MEXICO', ...P(c, -106, 37.6), pop(t - T(20, 'new')), { size: 28 });
    lineLL(ctx, c, a3, clamp((t - T(20, 'landed')) / 2.4), '#3C6EAA', 12); chip(ctx, 'VERACRUZ', ...P(c, -94.5, 18.0), pop(t - T(20, 'coast')), { size: 26 });
    const [mx, my] = P(c, ...LL.mexcity); castle(ctx, mx, my, 1.6, 1, 'mex', t, 1, 'usa', clamp((t - T(20, 'captured')) / 1.0)); dateCard(ctx, 'SEPTEMBER 1847', 1500, 900, pop(t - T(20, 'september')), 64); }
  else { let g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#E8C89A'); g.addColorStop(1, '#8A6A44'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#7A6A4A'; ctx.beginPath(); ctx.moveTo(400, 1080); ctx.quadraticCurveTo(960, 420, 1520, 1080); ctx.fill(); castle(ctx, 960, 640, 2.6, 1, 'mex', t);
    chip(ctx, 'CHAPULTEPEC CASTLE', W / 2, 140, pop(t - T(20, 'chapultepec')), { size: 40 }); for (let i = 0; i < 6; i++) figure(ctx, 720 + i * 96, 980, 150, '#1A1A2A'); kinetic(ctx, 'LOS NIÑOS HÉROES', 250, pop(t - T(20, 'ni')), 92, -2, '#FFFFFF'); chip(ctx, 'THE BOY HEROES', W / 2, 360, pop(t - T(20, 'boy')), { size: 40, stroke: '#CE1126' }); }
  meter(ctx, t);
}
function b21(ctx, t) {   // callback: Livingston bought more than he was sent for · this deal's rule-breaker: clerk Nicholas Trist · Polk orders him home · he keeps negotiating
  const t0 = BS(21), tp = T(21, 'polk\'s');
  if (t < tp - 0.15) { room(ctx, t, { night: 0.35 }); ctx.save(); ctx.globalAlpha = 0.85; ctx.filter = 'sepia(0.8)'; person(ctx, 'usa_dip', W / 2, 900, 380, { k: 1 }); ctx.restore(); chip(ctx, 'REMEMBER LIVINGSTON?', 760, 120, pop(t - t0), { size: 44, stroke: GOLD }); chip(ctx, 'BOUGHT FAR MORE THAN HE WAS SENT FOR', W / 2, 895, pop(t - T(21, 'bought')), { size: 30 }); if (t > T(21, 'rule') - 0.2) kinetic(ctx, 'A NEW RULE-BREAKER', 330, pop(t - T(21, 'rule')), 72, -2); }
  else { room(ctx, t, { night: 0.2, wx: 400 }); person(ctx, 'usa_dip', 1100, 900, 380, { k: pop(t - tp) }); chip(ctx, 'NICHOLAS TRIST · STATE DEPT. CLERK', 1100, 895, pop(t - T(21, 'nicholas')), { size: 28 });
    if (t > T(21, 'polk') - 0.2) { const u = clamp((t - T(21, 'ordered')) / 1.0); ctx.save(); ctx.translate(lerp(-200, 760, easeOut(u)), 420); ctx.rotate(-0.2 + u * 0.2); ctx.fillStyle = '#F4EBD3'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(-150, -100, 300, 200); ctx.strokeRect(-150, -100, 300, 200); setFont(ctx, 'Anton', 52); ctx.fillStyle = '#B22234'; ctx.textAlign = 'center'; ctx.fillText('COME HOME', 0, 10); setFont(ctx, CAPTION.font, 24); ctx.fillStyle = '#333'; ctx.fillText('— PRESIDENT POLK', 0, 60); ctx.restore(); }
    if (t > T(21, 'kept') - 0.2) { redX(ctx, 760, 420, 260, clamp((t - T(21, 'kept')) / 0.4)); kinetic(ctx, 'KEPT NEGOTIATING ANYWAY', 200, pop(t - T(21, 'negotiating')), 72, -2); } }
  meter(ctx, t);
}
function b22(ctx, t) {   // the treaty took 55% of Mexico: CA, NV, UT, most AZ & NM, parts of CO & WY · US paid $15M + ~$3M debts · Polk furious, sent it anyway · Trist fired
  const t0 = BS(22), tp = T(22, 'polk'), c = cam(-108, 33, 22, 560);
  if (t < tp - 0.15) { usMap(ctx, c, t, { dim: 0.1 }); region(ctx, c, 'cession', clamp((t - T(22, 'took')) / 0.8)); styledText(ctx, '55% OF MEXICO', 760, 150, 100, { k: pop(t - T(22, 'fifty')), fill: RED, stroke: '#3A0A0A', rot: -2 });
    [['CALIFORNIA', 'california', -119.5, 37.2], ['NEVADA', 'nevada', -116.8, 39.3], ['UTAH', 'utah', -111.7, 39.4], ['ARIZONA', 'arizona', -111.7, 34.4], ['NEW MEXICO', 'mexico', -106.1, 34.3]].forEach(([s, w, lo, la], i) => chip(ctx, s, ...P(c, lo, la), pop(t - T(22, w, w === 'mexico' ? 1 : 0)), { size: 26 }));
    if (t > T(22, 'paid') - 0.2) { odometer(ctx, t, T(22, 'fifteen') - 0.2, 1.0, 0, 15e6, v => '$' + fmt(Math.round(v / 1e5) * 1e5), 1460, 620, 76, { rot: -2 }); chip(ctx, '+ ~$3M IN DEBTS COVERED', 1460, 720, pop(t - T(22, 'debts')), { size: 30 }); } }
  else { room(ctx, t, { night: 0.1, wx: 400 }); person(ctx, 'usa_pres', 700, 900, 360, { k: 1, sq: t < T(22, 'but') ? 0.03 * Math.sin(t * 24) : 0 }); chip(ctx, 'FURIOUS', 700, 360, win(t, T(22, 'furious') - 0.1, T(22, 'but')), { size: 48, stroke: '#FF5A4A' });
    if (t > T(22, 'but') - 0.1) { scrollDoc(ctx, 1200, 520, 0.9, pop(t - T(22, 'deal')), '', { lines: 6 }); chip(ctx, 'WHAT HE ORIGINALLY ASKED FOR', 1200, 760, pop(t - T(22, 'originally')), { size: 28, stroke: '#2E8B3A' }); }
    if (t > T(22, 'senate') - 0.2) chip(ctx, '→ SENATE', 1200, 300, pop(t - T(22, 'senate')), { size: 40 });
    if (t > T(22, 'trist', 1) - 0.1) { person(ctx, 'usa_dip_shock', 1620, 870, 300, { k: pop(t - T(22, 'trist', 1)) }); stamp(ctx, 'FIRED', 1620, 640, t, T(22, 'fired'), { size: 90, color: '#E83C3C', rot: -10 }); } }
  meter(ctx, t);
}
function b23(ctx, t) {   // was it a purchase? on paper yes; in reality the US paid for land its army already held · Mexico remembers an invasion · both true at once
  const t0 = BS(23); darkBg(ctx, '#121A24', '#0A1018');
  const tilt = 0.15 * Math.sin(clamp((t - T(23, 'reality')) / 1.5) * Math.PI) ; ctx.save(); ctx.translate(W / 2, 560); ctx.strokeStyle = '#C9A227'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, -260); ctx.lineTo(0, 260); ctx.moveTo(-160, 260); ctx.lineTo(160, 260); ctx.stroke(); ctx.rotate(tilt); ctx.beginPath(); ctx.moveTo(-420, -240); ctx.lineTo(420, -240); ctx.stroke(); ctx.restore();
  const pan = (x, s, k, col) => { if (k <= 0) return; chip(ctx, s, x, 560 + (x < W / 2 ? -1 : 1) * Math.sin(tilt) * 420 * -1 + 0, k, { size: 40, stroke: col }); };
  kinetic(ctx, 'SO… WAS IT A PURCHASE?', 250, pop(t - t0), 80, -2);
  pan(560, 'ON PAPER: A PURCHASE', pop(t - T(23, 'paper')), '#2E8B3A'); pan(1360, 'IN REALITY: CONQUERED FIRST', pop(t - T(23, 'reality')), '#FF5A4A');
  if (t > T(23, 'mexico') - 0.2) { person(ctx, 'mex', 300, 870, 300, { k: pop(t - T(23, 'mexico')) }); chip(ctx, 'IN MEXICO: AN INVASION', 300, 640, pop(t - T(23, 'invasion')), { size: 30, stroke: '#CE1126' }); }
  if (t > T(23, 'both') - 0.2) kinetic(ctx, 'BOTH ARE TRUE', 900, pop(t - T(23, 'both')), 90, -2, '#FFFFFF');
  meter(ctx, t);
}
function b24(ctx, t) {   // the gold: ~300,000 people rush to California · ~$2 BILLION produced · Mexico never saw a cent · meter 40%
  const t0 = BS(24), c = CONUS; usMap(ctx, c, t, { dim: 0.1 }); region(ctx, c, 'louisiana', 0.8, { glow: false }); region(ctx, c, 'florida', 0.8, { glow: false }); region(ctx, c, 'cession', 1);
  const [sx, sy] = P(c, ...LL.sutter); if (t > T(24, 'around') - 0.3) { const r = rnd(5); for (let i = 0; i < 160; i++) { const u = clamp(((t - T(24, 'around')) * 0.5 + r() * 0.8) % 1.2); const sx0 = r() < 0.6 ? lerp(-500, W, r()) : W + 40, sy0 = r() < 0.6 ? H + 40 : lerp(100, H, r()); const x = lerp(sx0, sx, u), y = lerp(sy0, sy, u); ctx.fillStyle = '#FFFFFF'; ctx.globalAlpha = 0.8 * (1 - u); ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
    odometer(ctx, t, T(24, 'three'), 1.3, 0, 300000, v => '~' + fmt(Math.round(v / 1000) * 1000) + ' PEOPLE', 1240, 820, 64, { rot: -2 }); }
  if (t > T(24, 'produced') - 0.2) { odometer(ctx, t, T(24, 'two'), 1.2, 0, 2e9, v => '$' + (v / 1e9).toFixed(1) + ' BILLION', W / 2, 200, 100, { rot: -2, fill: GOLD }); coinStack(ctx, sx + 80, sy + 40, 10, clamp((t - T(24, 'billion')) / 0.8), 70); }
  if (t > T(24, 'mexico') - 0.1) chip(ctx, 'MEXICO NEVER SAW A CENT', W / 2, 320, pop(t - T(24, 'mexico')), { size: 36, stroke: '#CE1126' });
  meter(ctx, t);
}
function b25(ctx, t) {   // deal 4 was about a train: a Pacific railroad's best southern route ran through Mexican desert · both countries claimed La Mesilla · soldiers nervous
  const t0 = BS(25), c = SWC; usMap(ctx, c, t, { dim: 0.1 }); kinetic(ctx, 'DEAL #4', 150, win(t, t0, T(25, 'by')), 110, -3);
  if (t > T(25, 'railroad') - 0.3) { const pts = [[-116.5, 32.6], [-114.6, 32.7], [-112, 32.2], [-110.9, 32.2], [-108.5, 32.3], [-106.6, 32.0], [-104, 32.4]].map(p => P(c, ...p)); ctx.save(); ctx.strokeStyle = '#4A3A2A'; ctx.lineWidth = 14; const k = clamp((t - T(25, 'railroad')) / 2.0); lineTo2(ctx, pts, k, '#4A3A2A', 14); lineTo2(ctx, pts, k, '#D9C38F', 4, [12, 14]); ctx.restore(); const [x, y] = pointAt(pts, k); train(ctx, x - 70, y - 30, 0.5, t); }
  if (t > T(25, 'desert') - 0.2) { region(ctx, c, 'gadsden', clamp((t - T(25, 'still')) / 0.6), { col: '#C9A227', hatch: true, glow: false }); chip(ctx, 'STILL MEXICO', ...P(c, -111.5, 31.0), pop(t - T(25, 'mexican')), { size: 30, stroke: '#CE1126' }); }
  if (t > T(25, 'la') - 0.2) { const [x, y] = P(c, ...LL.mesilla); ring(ctx, x, y, 60, t, '#FF5A4A'); chip(ctx, 'LA MESILLA · CLAIMED BY BOTH', x, y - 90, pop(t - T(25, 'mesilla')), { size: 30, stroke: '#FF5A4A' }); }
  if (t > T(25, 'soldiers') - 0.2) { person(ctx, 'usa_mil', 520, 870, 260, { k: pop(t - T(25, 'soldiers')), sq: 0.03 * Math.sin(t * 18) }); person(ctx, 'mex_panic', 1400, 870, 260, { k: pop(t - T(25, 'both', 1)), sq: 0.03 * Math.sin(t * 18 + 1) }); }
  meter(ctx, t);
}
function b26(ctx, t) {   // James Gadsden, railroad executive from South Carolina · in Mexico City, Santa Anna back in power and short on money
  const t0 = BS(26); room(ctx, t, { night: 0.15 }); person(ctx, 'usa_dip', 650, 880, 360, { k: pop(t - T(26, 'james') + 0.2) }); chip(ctx, 'JAMES GADSDEN · RAILROAD EXECUTIVE', 650, 895, pop(t - T(26, 'railroad')), { size: 28 });
  if (t > T(26, 'santa') - 0.3) { person(ctx, 'mex', 1300, 880, 360, { k: pop(t - T(26, 'santa') + 0.2) }); chip(ctx, 'SANTA ANNA · BACK IN POWER', 1300, 895, pop(t - T(26, 'power')), { size: 28 }); }
  if (t > T(26, 'short') - 0.2) { styledText(ctx, '$', 1300, 330, 140, { k: pop(t - T(26, 'money')), fill: '#2E8B3A', stroke: '#FFFFFF' }); redX(ctx, 1300, 330, 180, clamp((t - T(26, 'money')) / 0.4)); }
  meter(ctx, t);
}
function b27(ctx, t) {   // 1853: $10M for ~30,000 sq mi of dry, flat land · southern AZ + a slice of NM incl. Tucson · the border that still stands · unpopular in Mexico, Santa Anna out within 2 years
  const t0 = BS(27), tt = T(27, 'the', 2), c = SWC;
  if (t < tt - 0.15) { usMap(ctx, c, t, { dim: 0.1 }); region(ctx, c, 'gadsden', clamp((t - T(27, 'paid')) / 0.8)); dateCard(ctx, '1853', 300, 150, pop(t - T(27, 'eighteen')), 90);
    odometer(ctx, t, T(27, 'ten') - 0.2, 0.9, 0, 10e6, v => '$' + fmt(Math.round(v / 1e5) * 1e5), W / 2, 160, 96, { rot: -2 }); odometer(ctx, t, T(27, 'thirty') - 0.2, 0.9, 0, 30000, v => '~' + fmt(Math.round(v / 100) * 100) + ' SQ MI', W / 2, 270, 60, { rot: -2, fill: '#FFFFFF' });
    const [tx, ty] = P(c, ...LL.tucson); pin(ctx, c, LL.tucson, clamp((t - T(27, 'tucson')) / 0.3), GOLD, 14); chip(ctx, 'TUCSON', tx + 110, ty, pop(t - T(27, 'tucson')), { size: 28 });
    if (t > T(27, 'drew') - 0.2) lineLL(ctx, c, [[-114.8, 32.5], [-111.07, 31.33], [-108.2, 31.33], [-108.2, 31.8], [-106.6, 31.85]], clamp((t - T(27, 'drew')) / 1.2), '#FFFFFF', 8);
    if (t > T(27, 'still') - 0.2) chip(ctx, 'THE BORDER THAT STILL STANDS', W / 2, 895, pop(t - T(27, 'stands')), { size: 34, stroke: GOLD }); }
  else { room(ctx, t, { night: 0.3 }); person(ctx, 'mex_panic', 960, 880, 380, { k: 1, sq: 0.02 * Math.sin(t * 10) }); chip(ctx, 'DEEPLY UNPOPULAR IN MEXICO', W / 2, 200, pop(t - T(27, 'unpopular')), { size: 38, stroke: '#CE1126' }); if (t > T(27, 'forced') - 0.1) stamp(ctx, 'OUT BY 1855', 1420, 480, t, T(27, 'forced'), { size: 80, color: '#E83C3C', rot: -8 }); }
  meter(ctx, t);
}
function b28(ctx, t) {   // not every piece was bought: Texas joined on its own · Oregon split with Britain by treaty, no money · after four purchases: 41%, still short of half
  const t0 = BS(28), c = CONUS; usMap(ctx, c, t, { dim: 0.1 }); ['louisiana', 'florida', 'cession', 'gadsden'].forEach(r => region(ctx, c, r, 1, { glow: false }));
  region(ctx, c, 'texas', pop(t - T(28, 'texas')), { hatch: true, glow: false }); region(ctx, c, 'oregon', pop(t - T(28, 'oregon')), { hatch: true, glow: false });
  chip(ctx, 'NOT BOUGHT: JOINED', ...P(c, -99, 31), pop(t - T(28, 'joined')), { size: 28 }); chip(ctx, 'NOT BOUGHT: TREATY, $0', ...P(c, -119, 46), pop(t - T(28, 'treaty')), { size: 28 });
  if (t > T(28, 'after') - 0.2) { ctx.save(); ctx.strokeStyle = GOLD; ctx.lineWidth = 6; ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.roundRect(1410, 24, 490, 152, 22); ctx.stroke(); ctx.restore(); kinetic(ctx, 'STILL SHORT OF HALF', 300, pop(t - T(28, 'still')), 86, -2); }
  meter(ctx, t);
}
function b29(ctx, t) {   // the last deal, from the other side of the world · March 29, 1867, Washington: Seward plays cards at home · the Russian minister: the Tsar will sell Alaska · meet tomorrow
  const t0 = BS(29), tm = T(29, 'march');
  if (t < tm - 0.15) { const c = cam(160, 55, 4.2, 560); usMap(ctx, c, t, { dim: 0.1 }); kinetic(ctx, 'THE LAST DEAL', 200, pop(t - t0), 100, -3); const [ax, ay] = P(c, -150, 63); ring(ctx, ax, ay, 80, t, GREEN); }
  else { room(ctx, t, { night: 0.9, cx: 960 }); for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(820 + i * 60, 690); ctx.rotate(-0.3 + i * 0.15); ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.fillRect(-22, -32, 44, 64); ctx.strokeRect(-22, -32, 44, 64); ctx.fillStyle = i % 2 ? '#B22234' : '#111'; setFont(ctx, 'Anton', 28); ctx.textAlign = 'center'; ctx.fillText(['A', 'K', 'Q', 'J', '10'][i], 0, 10); ctx.restore(); }
    dateCard(ctx, 'WASHINGTON · MARCH 29, 1867', 760, 110, pop(t - tm), 70); person(ctx, 'usa_dip', 600, 880, 360, { k: pop(t - T(29, 'william') + 0.2) }); chip(ctx, 'WILLIAM SEWARD · SECRETARY OF STATE', 600, 895, pop(t - T(29, 'seward')), { size: 26 });
    if (t > T(29, 'russian') - 0.3) { person(ctx, 'rus', 1340, 880, 360, { k: pop(t - T(29, 'russian') + 0.2) }); chip(ctx, 'THE RUSSIAN MINISTER', 1340, 895, pop(t - T(29, 'minister')), { size: 26 }); }
    if (t > T(29, 'sell') - 0.2) bubble(ctx, 1260, 360, 'THE TSAR WILL SELL ALASKA', 46, [60, 110], pop(t - T(29, 'sell')));
    if (t > T(29, 'tomorrow') - 0.2) bubble(ctx, 1300, 500, 'MEET TOMORROW?', 40, [40, 90], pop(t - T(29, 'tomorrow'))); }
  meter(ctx, t);
}
function b30(ctx, t) {   // "Why wait until tomorrow?" · all night by candlelight · 4 a.m.: signed
  const t0 = BS(30); const burn = clamp((t - T(30, 'two')) / 3.2); room(ctx, t, { night: 0.95, burn });
  person(ctx, 'usa_dip', 600, 880, 360, { k: 1 }); person(ctx, 'rus', 1340, 880, 360, { k: 1 });
  if (t < T(30, 'the') - 0.1) bubble(ctx, 640, 340, 'WHY WAIT UNTIL TOMORROW?', 52, [-20, 110], pop(t - T(30, 'why') + 0.1));
  const ang = clamp((t - T(30, 'two')) / 3.0) * Math.PI * 2 * 1.4; ctx.save(); ctx.translate(1600, 300); ctx.fillStyle = '#F4EBD3'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 110, 0, 7); ctx.fill(); ctx.stroke(); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(ang) * 80, -Math.cos(ang) * 80); ctx.stroke(); ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(ang / 12 + 2.6) * 55, -Math.cos(ang / 12 + 2.6) * 55); ctx.stroke(); ctx.restore();
  if (t > T(30, 'four') - 0.2) { chip(ctx, '4:00 A.M.', 1600, 460, pop(t - T(30, 'four')), { size: 40, stroke: GOLD }); scrollDoc(ctx, 960, 560, 0.7, pop(t - T(30, 'treaty')), '', { lines: 5 }); }
  if (t > T(30, 'signed') - 0.1) stamp(ctx, 'SIGNED', 960, 560, t, T(30, 'signed'), { size: 80, color: '#2E8B3A', rot: -8 });
  meter(ctx, t);
}
function b31(ctx, t) {   // why Russia hurried: lost the Crimean War to Britain & France · Alaska next to British Canada, indefensible · sea otters nearly extinct · offered in 1859, US Civil War delayed it · better sell to a friend than lose it to an enemy
  const t0 = BS(31), c = cam(-140, 58, 9.5, 560); usMap(ctx, c, t, { dim: 0.1 }); region(ctx, c, 'alaska', 0.6, { glow: false, col: '#E8E8E8' });
  if (t > T(31, 'crimean') - 0.3 && t < T(31, 'alaska') - 0.1) { dim(ctx, 0.5); person(ctx, 'rus', 960, 870, 320, { k: 1, sq: 0.02 * Math.sin(t * 10) }); person(ctx, 'gbr', 600, 870, 300, { k: pop(t - T(31, 'britain')) }); person(ctx, 'fra_nap', 1320, 870, 300, { k: pop(t - T(31, 'france')) }); chip(ctx, 'LOST THE CRIMEAN WAR', W / 2, 300, pop(t - T(31, 'crimean')), { size: 44, stroke: '#FF5A4A' }); }
  if (t > T(31, 'british') - 0.3) { usClip; const [cx, cy] = P(c, -122, 58); wavyFlag(ctx, 'gbr', cx, cy, 120, t, pop(t - T(31, 'british'))); chip(ctx, 'BRITISH CANADA', cx, cy + 80, pop(t - T(31, 'canada')), { size: 30 }); }
  if (t > T(31, 'couldn\'t') - 0.2 && t < T(31, 'the', 1) + 1.0) chip(ctx, "COULDN'T DEFEND IT", W / 2, 180, pop(t - T(31, 'defend')), { size: 40, stroke: '#FF5A4A' });
  if (t > T(31, 'sea') - 0.2) { emo(ctx, '🦦', 360, 790, 170, pop(t - T(31, 'otters'))); redX(ctx, 360, 790, 200, clamp((t - T(31, 'extinction')) / 0.4)); chip(ctx, 'FUR TRADE: HUNTED OUT', 360, 895, pop(t - T(31, 'hunted')), { size: 26 }); }
  if (t > T(31, 'russia', 2) - 0.2) { dateCard(ctx, 'FIRST OFFER: 1859', 1500, 820, pop(t - T(31, 'eighteen')), 54); chip(ctx, 'DELAYED BY THE CIVIL WAR', 1500, 895, pop(t - T(31, 'civil')), { size: 28 }); }
  if (t > T(31, 'better') - 0.2) kinetic(ctx, 'SELL TO A FRIEND, NOT LOSE IT TO AN ENEMY', 180, pop(t - T(31, 'better')), 54, -2, '#FFFFFF');
  meter(ctx, t);
}
function b32(ctx, t) {   // $7.2M, about 2 cents an acre, more than twice the size of Texas · people laughed: "Seward's Folly"
  const t0 = BS(32), tb = T(32, 'back');
  if (t < T(32, 'more') - 0.12) { docPhoto(ctx, 'doc_check', t, t0, 4.6, { maxW: 1400, maxH: 660, zoom: 1.12, focus: [0.4, 0.45], cy: 470, label: 'THE REAL CHECK · U.S. TREASURY, AUGUST 1868' }); odometer(ctx, t, T(32, 'seven') - 0.2, 1.0, 0, 7.2e6, v => '$' + fmt(Math.round(v / 1e5) * 1e5), W / 2, 860, 90, { rot: -2 }); tagPrice(ctx, 1560, 820, '~2¢ AN ACRE', pop(t - T(32, 'cents')), -6, 50); }
  else if (t < tb - 0.15) { const c = cam(-125, 52, 10, 560); usMap(ctx, c, t, { dim: 0.1 }); region(ctx, c, 'alaska', 1); odometer(ctx, t, T(32, 'seven') - 0.2, 1.0, 0, 7.2e6, v => '$' + fmt(Math.round(v / 1e5) * 1e5), W / 2, 160, 110, { rot: -2 }); tagPrice(ctx, 1460, 420, '~2¢ AN ACRE', pop(t - T(32, 'cents')), -6, 54);
    if (t > T(32, 'twice') - 0.2) { usClip(ctx, c, () => {}); const [ax, ay] = P(c, -125, 46); region(ctx, c, 'texas', 0); ctx.save(); const k = pop(t - T(32, 'twice')); ctx.globalAlpha = 0.9; chip(ctx, 'MORE THAN 2× THE SIZE OF TEXAS', ax + 200, ay + 180, k, { size: 44, stroke: GREEN }); ctx.restore(); } }
  else { cutWorld(ctx, 1, 'parchment', t); ctx.save(); const k = pop(t - tb + 0.1); ctx.translate(W / 2, 520); ctx.rotate(-0.04); ctx.scale(k, k); ctx.fillStyle = '#F2EBDA'; ctx.strokeStyle = '#333'; ctx.lineWidth = 6; ctx.fillRect(-520, -330, 1040, 660); ctx.strokeRect(-520, -330, 1040, 660); setFont(ctx, 'Playfair Display', 54); ctx.fillStyle = '#111'; ctx.textAlign = 'center'; ctx.fillText('THE DAILY GAZETTE · 1867', 0, -250); ctx.fillRect(-470, -220, 940, 6);
      setFont(ctx, 'Anton', 120); ctx.fillText("SEWARD'S FOLLY", 0, -60); setFont(ctx, CAPTION.font, 40); ctx.fillText('$7.2 MILLION FOR A BOX OF ICE?', 0, 30); ctx.fillStyle = '#BBB'; for (let i = 0; i < 5; i++) ctx.fillRect(-470, 90 + i * 40, 440, 10), ctx.fillRect(30, 90 + i * 40, 440, 10); ctx.restore();
    if (t > T(32, 'laughed') - 0.2) chip(ctx, 'PLENTY OF PEOPLE LAUGHED', W / 2, 895, pop(t - T(32, 'laughed')), { size: 34 }); }
  meter(ctx, t);
}
function b33(ctx, t) {   // October, Sitka: soldiers line up · the Russian flag comes down… and gets stuck · three men free it · US flag up, cannons fire
  const t0 = BS(33); if (t < T(33, 'sitka') - 0.12) { docPhoto(ctx, 'doc_alaska', t, t0, 1.9, { maxW: 900, maxH: 1000, zoom: 1.5, focus: [0.5, 0.22], rot: -1, label: 'REAL DOCUMENT · ALASKA TRANSFER REPORT, 1868' }); meter(ctx, t); return; } let g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#9AB4CC'); g.addColorStop(0.62, '#D8E2EA'); g.addColorStop(0.62, '#6A7A5A'); g.addColorStop(1, '#4A5A3A'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#5A6E84'; ctx.beginPath(); ctx.moveTo(0, 670); ctx.lineTo(300, 420); ctx.lineTo(560, 600); ctx.lineTo(820, 380); ctx.lineTo(1150, 640); ctx.lineTo(1480, 430); ctx.lineTo(W, 620); ctx.lineTo(W, 670); ctx.fill();
  dateCard(ctx, 'SITKA · OCTOBER 18, 1867', 760, 110, pop(t - t0 - 0.05), 70);
  for (let i = 0; i < 7; i++) { figure(ctx, 200 + i * 70, 900, 150, '#2A3550'); figure(ctx, 1260 + i * 70, 900, 150, '#22306E'); }
  chip(ctx, 'RUSSIAN SOLDIERS', 410, 895, pop(t - T(33, 'russian')), { size: 26 }); chip(ctx, 'AMERICAN SOLDIERS', 1470, 895, pop(t - T(33, 'american')), { size: 26 });
  const px = W / 2, py = 900; ctx.strokeStyle = '#E8E8E8'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, 260); ctx.stroke();
  const tr = T(33, 'flag'), stuck = T(33, 'stuck'), free = T(33, 'free'), tu = T(33, 'flag', 1);
  let fy, iso = 'rus'; if (t < tr) fy = 270; else if (t < stuck) fy = lerp(270, 420, clamp((t - tr) / (stuck - tr))); else if (t < free) fy = 420 + Math.sin(t * 30) * 6; else if (t < tu - 0.3) fy = lerp(420, 840, clamp((t - free) / 0.6)); else { iso = 'usa'; fy = lerp(840, 270, easeOut(clamp((t - tu + 0.3) / 1.2))); }
  if (fy < 850) { ctx.save(); ctx.translate(px + 6, fy); ctx.beginPath(); ctx.rect(0, 0, 200, 128); ctx.clip(); ISO_FLAG[iso](ctx, 0, 0, 200, 128); ctx.restore(); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.strokeRect(px + 6, fy, 200, 128); }
  if (t > stuck - 0.1 && t < tu) { chip(ctx, 'STUCK!', px + 300, 450, pop(t - stuck), { size: 48, stroke: '#FF5A4A' }); for (let i = 0; i < 3; i++) figure(ctx, px - 60 - i * 50, 900, 170, '#2A3550', { flip: true }); chip(ctx, 'IT TOOK THREE MEN', px - 120, 700, pop(t - T(33, 'three')), { size: 28 }); }
  gunSmoke(ctx, 160, 820, t, T(33, 'cannons')); gunSmoke(ctx, 1760, 820, t, T(33, 'fired'));
  meter(ctx, t);
}
function b34(ctx, t) {   // then the riches: 1890s Klondike gateway + gold in Alaska · 1968 Prudhoe Bay oil, the largest US oil field · biggest state · the meter crosses half: 57%
  const t0 = BS(34), c = cam(-128, 54, 9, 560), tc = T(34, 'meter'); usMap(ctx, c, t, { dim: 0.1 }); ['louisiana', 'florida', 'cession', 'gadsden'].forEach(r => region(ctx, c, r, 1, { glow: false })); region(ctx, c, 'alaska', 1);
  if (t > T(34, 'klondike') - 0.3) { const [x, y] = P(c, ...LL.klondike); coinStack(ctx, x, y, 6, clamp((t - T(34, 'klondike')) / 0.6), 60); chip(ctx, 'KLONDIKE GOLD RUSH · 1890s', x + 60, y + 70, pop(t - T(34, 'klondike')), { size: 28, stroke: GOLD }); }
  if (t > T(34, 'oil') - 0.3) { const [x, y] = P(c, ...LL.prudhoe); ctx.save(); ctx.translate(x, y); ctx.scale(pop(t - T(34, 'oil')), pop(t - T(34, 'oil'))); ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.fillStyle = '#2B2F33'; ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(0, -120); ctx.lineTo(40, 0); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-28, -40); ctx.lineTo(28, -40); ctx.moveTo(-18, -80); ctx.lineTo(18, -80); ctx.stroke(); ctx.fillRect(-50, 0, 100, 16); ctx.restore(); chip(ctx, 'PRUDHOE BAY OIL · 1968', x + 300, y - 60, pop(t - T(34, 'prudhoe')), { size: 28 }); chip(ctx, 'LARGEST OIL FIELD EVER FOUND IN THE U.S.', W / 2, 895, win(t, T(34, 'largest'), T(34, 'today')), { size: 30 }); }
  if (t > T(34, 'biggest') - 0.2 && t < tc - 0.1) chip(ctx, 'THE BIGGEST STATE', W / 2, 895, pop(t - T(34, 'biggest')), { size: 36, stroke: GREEN });
  if (t > tc - 0.2) { ctx.save(); ctx.strokeStyle = '#7CFF8A'; ctx.lineWidth = 8; ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.roundRect(1405, 20, 500, 160, 24); ctx.stroke(); ctx.restore(); flash(ctx, clamp((t - T(34, 'crosses')) / 0.4), '#C8FFD0'); styledText(ctx, '57%', W / 2, 420, 220, { k: pop(t - T(34, 'fifty')), fill: '#7CFF8A', stroke: '#0A3A1A', rot: -3 }); kinetic(ctx, 'MORE THAN HALF', 600, pop(t - T(34, 'line')), 90, -2, '#FFFFFF'); }
  meter(ctx, t);
}
function b35(ctx, t) {   // add it up: Louisiana, Florida, the Mexican Cession, the railroad desert, Alaska · more than half of today's US · ~$55M counting debts
  const t0 = BS(35), c = cam(-122, 50, 10.5, 560); usMap(ctx, c, t, { dim: 0.15 });
  [['louisiana', 'louisiana', 0], ['florida', 'florida', 0], ['cession', 'cession', 0], ['gadsden', 'desert', 0], ['alaska', 'alaska', 0]].forEach(([r, w, n]) => region(ctx, c, r, clamp((t - T(35, w, n) + 0.2) / 0.5)));
  [['LOUISIANA', 'louisiana', -98, 42, '$15M'], ['FLORIDA', 'florida', -82, 28.5, '$5M'], ['MEXICAN CESSION', 'cession', -116, 37, '$18.25M'], ['GADSDEN', 'desert', -111, 30.5, '$10M'], ['ALASKA', 'alaska', -152, 64, '$7.2M']].forEach(([s, w, lo, la, p]) => { const [x, y] = P(c, lo, la); tagPrice(ctx, x, y, p, pop(t - T(35, w) - 0.1), -6, 34); });
  if (t > T(35, 'together') - 0.2) { dim(ctx, 0.35 * clamp((t - T(35, 'together')) / 0.4)); styledText(ctx, 'MORE THAN HALF', W / 2, 360, 120, { k: pop(t - T(35, 'more')), fill: GOLD, stroke: C.goldDark, rot: -2 }); odometer(ctx, t, T(35, 'fifty') - 0.2, 1.2, 0, 55.45e6, v => '~$' + (v / 1e6).toFixed(0) + ' MILLION', W / 2, 560, 110, { rot: -2, fill: '#FFFFFF' }); chip(ctx, 'COUNTING THE DEBTS IT COVERED', W / 2, 680, pop(t - T(35, 'counting')), { size: 32 }); }
  meter(ctx, t);
}
function b36(ctx, t) {   // every deal happened because a seller was in trouble: lost colony, crumbling empire, lost war, empty treasury, unaffordable war · back to Paris: "what would you give for the whole thing?"
  const t0 = BS(36), ta = T(36, 'and', 0);
  if (t < ta - 0.15) { darkBg(ctx, '#121A24', '#0A1018'); kinetic(ctx, 'EVERY SELLER WAS IN TROUBLE', 250, pop(t - t0), 76, -2);
    [['fra_nap', 'lost', 'A LOST COLONY'], ['esp', 'crumbling', 'A CRUMBLING EMPIRE'], ['mex', 'lost', 'A LOST WAR', 1], ['mex_panic', 'empty', 'AN EMPTY TREASURY'], ['rus', 'war', 'A WAR IT COULDN\'T AFFORD', 1]].forEach(([nm, w, lab, n], i) => { const x = 260 + i * 350, k = pop(t - T(36, w, n || 0)); person(ctx, nm, x, 860, 300, { k: pop(t - t0 - 0.5 - i * 0.15), sq: k > 0 && k < 1 ? 0.04 : 0 }); chip(ctx, lab, x, 895, k, { size: 24, stroke: GOLD }); }); }
  else { room(ctx, t, { night: 0.35 }); person(ctx, 'usa_dip', 700, 860, 360, { k: 1 }); person(ctx, 'fra', 1230, 860, 360, { k: 1, flip: true }); dateCard(ctx, 'PARIS · 1803', W / 2, 110, pop(t - T(36, 'paris')), 70);
    if (t > T(36, 'asked') - 0.2) bubble(ctx, 1150, 380, 'WHAT WOULD YOU GIVE FOR THE WHOLE THING?', 50, [60, 120], pop(t - T(36, 'asked'))); }
  meter(ctx, t);
}

const END = T(36, 'thing') + 1.0;
function scene(ctx, t) {
  const S = [b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15, b16, b17, b18, b19, b20, b21, b22, b23, b24, b25, b26, b27, b28, b29, b30, b31, b32, b33, b34, b35, b36];
  let i = 35; for (let j = 1; j < 36; j++) if (t < BS(j + 1)) { i = j - 1; break; } S[i](ctx, t);
  const cuts = []; for (let j = 2; j <= 36; j++) if (![2, 11, 15, 17, 19, 24, 30].includes(j)) cuts.push(BS(j));
  [[4, 'piece'], [5, 'jefferson', 1], [13, 'spain'], [13, 'adams', 1], [20, 'mexico', 2], [21, 'polk\'s'], [22, 'polk'], [27, 'the', 2], [29, 'march'], [32, 'back'], [36, 'and', 0], [11, 'nearly'], [32, 'more'], [33, 'sitka']].forEach(([b, w, n]) => cuts.push(T(b, w, n || 0) - 0.15));
  cutFade(ctx, t, cuts);
  if (t > END) { const kc = clamp((t - END) / 0.4); dim(ctx, 0.9 * kc); if (t > END + 0.4) darkBg(ctx, '#07090D', '#111820');
    title(ctx, 'HOW DID AMERICA BUY HALF ITS LAND?', 300, pop(t - END - 0.05), 74); chip(ctx, 'SUBSCRIBE · EVERY BORDER HAS A STORY', W / 2, 780, pop(t - END - 0.6), { size: 34 }); atlasSeal(ctx, W / 2, 130, pop(t - END - 0.8)); }
}
const QUESTION = 'WHICH DEAL WAS THE BEST BARGAIN? 👇';
function thumb(ctx) { usMap(ctx, CONUS, 0); ['louisiana', 'florida', 'cession', 'gadsden'].forEach(r => region(ctx, CONUS, r, 1)); }
function renderAt(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  if (t >= 900) { thumb(ctx); return; }
  scene(ctx, t); vignette(ctx); if (t < END) drawText(ctx, t);
  if (t > END + 0.2) styledText(ctx, QUESTION, W / 2, 540, 62, { k: pop(t - END - 0.2), fill: C.yellow, stroke: C.goldDark, rot: -2, maxW: 1700 });
  ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = ctx.createPattern(NOISE_FINE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
}
window.renderAt = renderAt; window.READY = false;
loadAssets().then(() => {
  window.READY = true; if (new URLSearchParams(location.search).has('render')) return;
  const bar = document.getElementById('bar'), btn = document.getElementById('play'); document.getElementById('ctl').style.display = 'flex'; let playing = false, t = 0, last = 0;
  const draw = () => { renderAt(t); bar.value = t; };
  btn.onclick = () => { playing = !playing; btn.textContent = playing ? '❚❚' : '▶'; last = performance.now(); };
  bar.max = DURATION; bar.oninput = () => { t = +bar.value; draw(); };
  const tick = now => { if (playing) { t += (now - last) / 1000; if (t >= DURATION) t = 0; last = now; draw(); } requestAnimationFrame(tick); };
  requestAnimationFrame(tick); draw();
});
