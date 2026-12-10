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
Object.assign(ISO_FLAG, { per: triV(['#D91023', '#FFFFFF', '#D91023']) });
const PERC2 = '#8FB339', LOA = -21.45, B24 = -24.0, COPPER = '#E08A3C';
const LL = { antof: [-70.40, -23.65], cobija: [-70.27, -22.55], toco: [-70.20, -22.09], meji: [-70.45, -23.10], angamos: [-70.52, -23.02], calama: [-68.93, -22.46],
  chuqui: [-68.90, -22.29], sanpedro: [-68.20, -22.91], arica: [-70.31, -18.48], lapaz: [-68.15, -16.50], iquique: [-70.15, -20.21], camarones: [-70.27, -19.20], tacna: [-70.25, -18.01], uyuni: [-67.5, -20.2] };
const LCOAST = [[-70.061, -21.448], [-70.083, -21.483], [-70.074, -21.538], [-70.15, -21.653], [-70.15, -21.862], [-70.192, -21.884], [-70.172, -21.932], [-70.248, -22.328], [-70.241, -22.488], [-70.281, -22.566], [-70.313, -22.791], [-70.292, -22.902], [-70.356, -23.03], [-70.425, -23.089], [-70.484, -23.086], [-70.506, -23.01], [-70.562, -23.06], [-70.568, -23.2], [-70.6, -23.244], [-70.585, -23.424], [-70.632, -23.517], [-70.539, -23.532], [-70.497, -23.469], [-70.413, -23.511], [-70.391, -23.577], [-70.421, -23.685], [-70.499, -23.785], [-70.526, -23.996]];
const SALAR = [[-68.35, -23.05], [-68.12, -23.1], [-68.02, -23.4], [-68.06, -23.8], [-68.25, -23.95], [-68.45, -23.72], [-68.5, -23.35]];
const RAILP = [[-70.31, -18.48], [-70.0, -18.3], [-69.75, -18.05], [-69.6, -17.8], [-69.45, -17.6], [-69.1, -17.15], [-68.75, -16.9], [-68.3, -16.65], [-68.15, -16.5]];
const CORR = [[-70.37, -18.35], [-70.0, -18.2], [-69.8, -17.95], [-69.5, -17.6]];
const ANDES = [[-75, 8], [-77, 2], [-78.2, -3], [-76, -10], [-72, -14.5], [-69.2, -17], [-68.2, -21], [-68.6, -26], [-70, -32], [-71, -38], [-72, -44], [-73.2, -50]];
const MINES = [[-68.90, -22.29], [-68.88, -22.20], [-68.83, -21.92], [-69.27, -22.80], [-69.34, -22.88], [-69.07, -22.95], [-68.80, -23.40], [-69.52, -23.43], [-69.07, -24.27], [-69.07, -24.22]];
const CSA = cam(-63, -21, 14, 560), CMAPW = cam(-66.6, -19.6, 60, 540), CLIT = cam(-69.3, -22.7, 170, 540), CCAL = cam(-69.6, -23.0, 200, 540), CRAIL = cam(-69.25, -17.55, 230, 540),
  CPERU = cam(-69.6, -20.6, 92, 540), CCH = cam(-68.75, -22.38, 720, 560), CREG = cam(-69.2, -23.2, 128, 540), CSAL = cam(-68.55, -23.25, 280, 520), CANG = cam(-70.75, -23.15, 300, 540), CTITI = cam(-69.35, -15.85, 900, 540);
const ease = (t, a, d) => easeIO(clamp((t - a) / d));
const geo = (pts) => [pts.flat()];
function latClip(ctx, c, top, bot) { const y0 = top == null ? -9e3 : P(c, 0, top)[1], y1 = bot == null ? 9e3 : P(c, 0, bot)[1]; ctx.beginPath(); ctx.rect(-9e3, y0, 3e4, y1 - y0); ctx.clip(); }
function polyW(ctx, c, pts, fill, a, stroke, lw = 3) { const s = scr(c, pts); ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); s.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p)); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } ctx.restore(); }
function mapB(ctx, c, t, o = {}) {   // Chile / Bolivia / Peru map. o.y1879: 1879 borders (Tarapacá + Arica Peru's, Loa→24°S Bolivia's); o.lost 0→1 turns them Chilean
  const land = wmap(ctx, c, { dim: o.dim }); fillW(ctx, c, 'bol', BOLC, 0.55); fillW(ctx, c, 'chl', CHLC, 0.32); fillW(ctx, c, 'per', PERC2, 0.2);
  const y = clamp(o.y1879 || 0), L = clamp(o.lost || 0);
  if (y > 0) {
    ctx.save(); latClip(ctx, c, null, LOA); fillW(ctx, c, 'chl', C.land, y * (1 - (o.lostPeru ?? L))); fillW(ctx, c, 'chl', PERC2, 0.2 * y * (1 - (o.lostPeru ?? L))); ctx.restore();
    ctx.save(); latClip(ctx, c, LOA, B24); fillW(ctx, c, 'antof', C.land, y); fillW(ctx, c, 'antof', mixCol(BOLC, CHLC, L), lerp(0.55, 0.32, L)); ctx.restore(); }
  if (o.glow > 0) { ctx.save(); latClip(ctx, c, LOA, B24); fillW(ctx, c, 'antof', '#FFE68A', 0.4 * o.glow * (0.75 + 0.25 * Math.sin(t * 5)), '#FFF3B0'); ctx.restore(); }
  if (o.region > 0) fillW(ctx, c, 'antof', COPPER, 0.45 * o.region, '#FFD2A6');
  fillW(ctx, c, 'titicaca', C.ocean, 1); strokeW(ctx, c, 'titicaca', C.coast, 2);
  strokeW(ctx, c, 'bol', 'rgba(20,20,22,0.55)', 2); strokeW(ctx, c, 'chl', 'rgba(20,20,22,0.45)', 2);
  if (o.oldline > 0) { const y24 = P(c, 0, B24)[1], [xa] = P(c, -70.6, B24), [xb] = P(c, -67.2, B24); ctx.save(); ctx.globalAlpha = clamp(o.oldline); ctx.setLineDash([16, 10]); ctx.strokeStyle = '#FFF'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(xa, y24); ctx.lineTo(lerp(xa, xb, clamp(o.oldline)), y24); ctx.stroke(); ctx.restore(); }
  return land; }
function coastGlow(ctx, c, k, t) { if (k <= 0) return; ctx.save(); ctx.shadowColor = '#FFE68A'; ctx.shadowBlur = 18; lineTo2(ctx, scr(c, LCOAST), k, '#FFE68A', 7 + Math.sin(t * 6)); ctx.restore(); }
function town(ctx, x, y, s, k, col = '#E9D7B0') { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; [[-22, -18, 18, 18], [0, -26, 20, 26], [20, -14, 16, 14]].forEach(([bx, by, bw, bh], i) => { ctx.fillStyle = i === 1 ? '#D8C08F' : col; ctx.fillRect(bx, by, bw, bh); ctx.strokeRect(bx, by, bw, bh); }); ctx.restore(); }
function pitIcon(ctx, x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); for (let i = 0; i < 5; i++) { const r = 1 - i * 0.18; ctx.fillStyle = mixCol('#C9A27A', '#6B4A32', i / 4); ctx.strokeStyle = 'rgba(40,25,15,0.75)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, i * 2.5, 46 * r, 30 * r, 0, 0, 7); ctx.fill(); ctx.stroke(); } ctx.fillStyle = COPPER; ctx.beginPath(); ctx.ellipse(0, 11, 8, 5, 0, 0, 7); ctx.fill(); ctx.restore(); }
function note(ctx, x, y, s, k, face, o = {}) {   // a pinned evidence note; o.flip 0 = '?', 1 = face; o.x = red X; o.glow
  if (k <= 0) return; const f = o.flip ?? 1, sx = Math.max(0.05, Math.abs(Math.cos(Math.PI * clamp(f)))); ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s * k * sx, s * k);
  if (o.glow > 0) { ctx.save(); ctx.shadowColor = '#FFE27A'; ctx.shadowBlur = 40 * o.glow; ctx.fillStyle = 'rgba(255,226,122,' + (0.7 * o.glow) + ')'; ctx.fillRect(-110, -120, 220, 240); ctx.restore(); }
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(-92, -98, 200, 220); const face1 = f > 0.5;
  ctx.fillStyle = face1 ? (face.bg || '#FBF3DC') : '#E3D6B6'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillRect(-100, -110, 200, 220); ctx.strokeRect(-100, -110, 200, 220);
  if (face1) { styledText(ctx, face.icon, 0, -18, 92, { shadow: 0 }); setFont(ctx, 'Montserrat', 26); ctx.fillStyle = face.col || C.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; (face.lab || '').split('\n').forEach((l, i) => ctx.fillText(l, 0, 62 + i * 30)); }
  else { setFont(ctx, 'Montserrat', 120); ctx.fillStyle = '#9C8A62'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 0, 6); }
  ctx.fillStyle = o.pin || '#D7263D'; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, -100, 13, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
  if (o.x > 0) redX(ctx, x, y, 170 * s, o.x); }
function cork(ctx) { ctx.fillStyle = '#A9784A'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = 0.9; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore(); const r = rnd(5); ctx.fillStyle = 'rgba(70,40,15,0.25)'; for (let i = 0; i < 260; i++) { ctx.beginPath(); ctx.arc(r() * W, r() * H, 1 + r() * 3, 0, 7); ctx.fill(); } ctx.strokeStyle = '#5A3A1E'; ctx.lineWidth = 26; ctx.strokeRect(13, 13, W - 26, H - 26); }
function string(ctx, a, b, k) { if (k <= 0) return; ctx.save(); ctx.strokeStyle = '#C0392B'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(a[0], a[1] - 100); const mx = lerp(a[0], b[0], clamp(k)), my = lerp(a[1] - 100, b[1] - 100, clamp(k)); ctx.quadraticCurveTo((a[0] + mx) / 2, Math.max(a[1], my) - 40, mx, my); ctx.stroke(); ctx.restore(); }
const F_BEACH = { icon: '🏖️', lab: 'A BEACH' }, F_DOOR = { icon: '🚪', lab: 'A DOOR\nTO THE WORLD' }, F_TAX = { icon: '💰', lab: 'A TAX' }, F_GROUND = { icon: '⛏️', lab: 'COPPER\nGROUND', col: '#9A4A12' }, F_SALT = { icon: '🔋', lab: 'LITHIUM\nSALT FLAT', col: '#1F6FB2' }, F_1879 = { icon: '⚓', lab: 'FEB 14\n1879', bg: '#E9DCC0' };
const TRK = [F_BEACH, F_DOOR, F_TAX, F_GROUND, F_SALT];
function trkTimes() { return [T(3, 'beach'), T(9, 'ports'), T(10, 'half'), T(12, 'half'), T(14, 'gram')]; }
function tracker(ctx, t) {   // top-right: what Bolivia lost, filled in as the story finds it
  if (t < BS(4) || t > BS(17)) return; const k = pop(t - BS(4)) * popOut(BS(17) - t), tt = trkTimes();
  ctx.save(); ctx.globalAlpha = 0.95 * clamp(k); ctx.fillStyle = 'rgba(10,20,26,0.78)'; ctx.strokeStyle = C.gold; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(1418, 18, 484, 142, 18); ctx.fill(); ctx.stroke(); ctx.restore();
  setFont(ctx, 'Montserrat', 18); ctx.save(); ctx.globalAlpha = clamp(k); ctx.fillStyle = C.gold; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('WHAT BOLIVIA LOST', 1660, 38); ctx.restore();
  TRK.forEach((f, i) => { const x = 1470 + i * 95, y = 100, r = t - tt[i], fl = i === 0 ? 1 : clamp(r / 0.35); note(ctx, x, y, 0.3, k, f, { flip: fl, glow: r > 0 && r < 1.4 ? 1 - r / 1.4 : 0, pin: i === 0 ? '#888' : '#D7263D' });
    if (i === 0 && t > tt[0]) { setFont(ctx, 'Montserrat', 30); ctx.fillStyle = '#E2463A'; ctx.textAlign = 'center'; ctx.fillText('?', x + 24, y - 14); } }); }

// ------------------------------------------------------------------ backdrops
function lakeScene(ctx, t) {
  let g = ctx.createLinearGradient(0, 0, 0, 560); g.addColorStop(0, '#5FA8D8'); g.addColorStop(1, '#D6ECF6'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 560);
  const pk = [[0, 470], [180, 380], [330, 445], [520, 300], [700, 425], [900, 330], [1100, 430], [1320, 260], [1500, 405], [1700, 320], [1920, 420]];
  ctx.fillStyle = '#8C8FA6'; ctx.beginPath(); ctx.moveTo(0, 562); pk.forEach(p => ctx.lineTo(...p)); ctx.lineTo(W, 562); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#F4F7FA'; for (const [x, y] of pk.filter(p => p[1] < 400)) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 62, y + 48); ctx.lineTo(x - 22, y + 36); ctx.lineTo(x, y + 54); ctx.lineTo(x + 24, y + 38); ctx.lineTo(x + 60, y + 46); ctx.closePath(); ctx.fill(); }
  g = ctx.createLinearGradient(0, 560, 0, H); g.addColorStop(0, '#3F86A8'); g.addColorStop(1, '#1D4E66'); ctx.fillStyle = g; ctx.fillRect(0, 560, W, H - 560);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 3; for (let i = 0; i < 7; i++) { ctx.beginPath(); for (let x = 0; x <= W; x += 30) ctx.lineTo(x, 592 + i * 62 + Math.sin(x * 0.02 + t * 2 + i) * 5); ctx.stroke(); } }
function desert(ctx, t, o = {}) {   // side view of the Atacama
  const dusk = clamp(o.dusk || 0); let g = ctx.createLinearGradient(0, 0, 0, 620); g.addColorStop(0, mixCol('#7FB6D6', '#2A2340', dusk)); g.addColorStop(1, mixCol('#F3E3C3', '#C9775A', dusk)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 620);
  if (!o.nosun) { const sx = 1560, sy = 190 + dusk * 300; const rg = ctx.createRadialGradient(sx, sy, 10, sx, sy, 170); rg.addColorStop(0, 'rgba(255,248,210,1)'); rg.addColorStop(0.35, 'rgba(255,236,160,0.9)'); rg.addColorStop(1, 'rgba(255,236,160,0)'); ctx.fillStyle = rg; ctx.fillRect(sx - 170, sy - 170, 340, 340); }
  ctx.fillStyle = mixCol('#B48A64', '#6E4A4A', dusk); ctx.beginPath(); ctx.moveTo(0, 620); [[0, 520], [260, 450], [520, 500], [760, 420], [1040, 480], [1300, 400], [1600, 470], [1920, 430], [1920, 620]].forEach(p => ctx.lineTo(...p)); ctx.closePath(); ctx.fill();
  g = ctx.createLinearGradient(0, 600, 0, H); g.addColorStop(0, mixCol('#E2C392', '#9C6E50', dusk)); g.addColorStop(1, mixCol('#C49A68', '#6B4636', dusk)); ctx.fillStyle = g; ctx.fillRect(0, 600, W, H - 600);
  const r = rnd(9); ctx.strokeStyle = 'rgba(120,80,45,0.55)'; ctx.lineWidth = 2; for (let i = 0; i < 46; i++) { let x = r() * W, y = 640 + r() * 420; ctx.beginPath(); ctx.moveTo(x, y); for (let j = 0; j < 4; j++) { x += (r() - 0.5) * 140; y += (r() - 0.3) * 40; ctx.lineTo(x, y); } ctx.stroke(); }
  ctx.save(); ctx.globalAlpha = 0.25 * (1 - dusk); ctx.strokeStyle = '#FFF'; ctx.lineWidth = 3; for (let i = 0; i < 4; i++) { ctx.beginPath(); for (let x = 0; x <= W; x += 20) ctx.lineTo(x, 590 + i * 14 + Math.sin(x * 0.03 + t * 4 + i * 2) * 4); ctx.stroke(); } ctx.restore();
  if (o.devil) { const x = (300 + t * 70) % (W + 200) - 100; ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#E8D2A8'; for (let i = 0; i < 9; i++) { const yy = 760 - i * 30; ctx.beginPath(); ctx.ellipse(x + Math.sin(t * 9 + i) * (6 + i * 2), yy, 18 + i * 7, 9, 0, 0, 7); ctx.fill(); } ctx.restore(); } }
function underground(ctx, t, o = {}) {   // cross-section: thin desert strip on top, the ground below
  let g = ctx.createLinearGradient(0, 0, 0, 300); g.addColorStop(0, '#7FB6D6'); g.addColorStop(1, '#F3E3C3'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 300);
  ctx.fillStyle = '#B48A64'; ctx.beginPath(); ctx.moveTo(0, 300); [[0, 250], [400, 210], [800, 250], [1200, 200], [1600, 245], [1920, 220], [1920, 300]].forEach(p => ctx.lineTo(...p)); ctx.closePath(); ctx.fill();
  g = ctx.createLinearGradient(0, 300, 0, H); g.addColorStop(0, '#C79A66'); g.addColorStop(1, '#5E3E2A'); ctx.fillStyle = g; ctx.fillRect(0, 300, W, H - 300);
  ctx.strokeStyle = 'rgba(60,35,20,0.35)'; ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { ctx.beginPath(); for (let x = 0; x <= W; x += 40) ctx.lineTo(x, 380 + i * 110 + Math.sin(x * 0.006 + i) * 18); ctx.stroke(); }
  const r = rnd(3); ctx.fillStyle = 'rgba(60,40,25,0.45)'; for (let i = 0; i < 70; i++) { ctx.beginPath(); ctx.ellipse(r() * W, 330 + r() * 700, 8 + r() * 26, 5 + r() * 14, r() * 3, 0, 7); ctx.fill(); }
  if (o.crust > 0) { ctx.save(); ctx.globalAlpha = clamp(o.crust); ctx.fillStyle = '#F6F2E6'; ctx.fillRect(0, 300, W, 46); ctx.fillStyle = '#FFF'; const rr = rnd(21); for (let i = 0; i < 40; i++) { const x = rr() * W, y = 306 + rr() * 36, s = 3 + 3 * Math.abs(Math.sin(t * 4 + i)); ctx.fillRect(x - s / 2, y - s / 2, s, s); } ctx.restore(); }
  if (o.glints > 0) { const rr = rnd(33); for (let i = 0; i < 18; i++) { const x = 200 + rr() * 1500, y = 560 + rr() * 380, a = clamp(o.glints) * (0.5 + 0.5 * Math.sin(t * 5 + i * 1.7)); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = COPPER; ctx.shadowColor = '#FFB066'; ctx.shadowBlur = 18; ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fill(); ctx.restore(); } } }
function veins(g) { g.lineCap = 'round'; g.lineJoin = 'round'; const V = [[[120, 640], [380, 600], [560, 700], [820, 650], [1060, 760], [1340, 700], [1620, 780], [1840, 740]], [[300, 860], [560, 820], [760, 900], [1020, 850], [1300, 930], [1560, 880]], [[880, 480], [960, 560], [900, 650], [1020, 760], [980, 880]], [[1420, 470], [1500, 560], [1440, 690]]];
  for (const [w, c] of [[30, '#9A4E1E'], [16, COPPER], [6, '#FFC58A']]) { g.strokeStyle = c; g.lineWidth = w; for (const v of V) { g.beginPath(); v.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); } } }
function portScene(ctx, t, o = {}) {   // Antofagasta, 1879: ships in the bay, the quay, the nitrate company, the customs house
  let g = ctx.createLinearGradient(0, 0, 0, 470); g.addColorStop(0, '#9CC3D5'); g.addColorStop(1, '#F1E2C2'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 470);
  ctx.fillStyle = '#B88E62'; ctx.beginPath(); ctx.moveTo(760, 470); [[900, 380], [1060, 420], [1250, 330], [1450, 400], [1650, 320], [1920, 390], [1920, 470]].forEach(p => ctx.lineTo(...p)); ctx.closePath(); ctx.fill();
  g = ctx.createLinearGradient(0, 470, 0, 720); g.addColorStop(0, '#3D7F93'); g.addColorStop(1, '#24566A'); ctx.fillStyle = g; ctx.fillRect(0, 470, W, 250);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 3; for (let i = 0; i < 4; i++) { ctx.beginPath(); for (let x = 0; x <= W; x += 30) ctx.lineTo(x, 500 + i * 55 + Math.sin(x * 0.02 + t * 2 + i) * 4); ctx.stroke(); }
  [[230, 0.95], [560, 0.8], [800, 0.6]].forEach(([x, s], i) => { const y = 655 - i * 40 + Math.sin(t * 1.5 + i) * 4; ironclad(ctx, x, y, s, 1, 'chl', t); });
  ctx.fillStyle = '#CDB48A'; ctx.fillRect(0, 720, W, H - 720); ctx.fillStyle = '#7A5A3A'; ctx.fillRect(0, 712, W, 16);
  ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillStyle = '#E3D2AE'; ctx.fillRect(1330, 545, 280, 175); ctx.strokeRect(1330, 545, 280, 175); ctx.fillStyle = '#7A5A3A'; ctx.fillRect(1440, 630, 60, 90); ctx.strokeRect(1440, 630, 60, 90);
  ctx.fillStyle = '#5A3A1E'; ctx.fillRect(1350, 560, 240, 40); setFont(ctx, 'Montserrat', 20); ctx.fillStyle = '#F4D03F'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('NITRATE & RAILWAY CO.', 1470, 581);
  poleFlag(ctx, 'chl', 1590, 545, 0.55, 1, t, 1);
  ctx.fillStyle = '#F0E6D0'; ctx.fillRect(1640, 480, 270, 240); ctx.strokeRect(1640, 480, 270, 240); ctx.fillStyle = '#9C6B3C'; ctx.beginPath(); ctx.moveTo(1625, 482); ctx.lineTo(1775, 420); ctx.lineTo(1925, 482); ctx.closePath(); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 3; i++) { ctx.fillStyle = '#5B7FA0'; ctx.fillRect(1668 + i * 80, 540, 46, 60); ctx.strokeRect(1668 + i * 80, 540, 46, 60); } ctx.fillStyle = '#5A3A1E'; ctx.fillRect(1745, 640, 60, 80); ctx.strokeRect(1745, 640, 60, 80);
  setFont(ctx, 'Montserrat', 18); ctx.fillStyle = C.ink; ctx.fillText('ADUANA', 1775, 620);
  const u = clamp(o.flip || 0); if (u < 0.5) poleFlag(ctx, 'bol', 1775, 420, 0.7, 1, t, 1 - u * 2); else poleFlag(ctx, 'chl', 1775, 420, 0.7, 1, t, u * 2 - 1); }
function ironclad(ctx, x, y, s, k, iso, t, o = {}) {   // a low ironclad: hull, turret, funnel, mast + flag
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k * (o.flip ? -1 : 1), s * k); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.lineJoin = 'round';
  ctx.fillStyle = '#2E3238'; ctx.beginPath(); ctx.moveTo(-150, -8); ctx.lineTo(150, -8); ctx.lineTo(175, -18); ctx.lineTo(130, 26); ctx.lineTo(-140, 26); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#4A5058'; ctx.beginPath(); ctx.ellipse(50, -22, 34, 16, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillRect(16, -38, 68, 16); ctx.strokeRect(16, -38, 68, 16); ctx.fillStyle = '#222'; ctx.fillRect(80, -34, 40, 8);
  ctx.fillStyle = '#3A3A40'; ctx.fillRect(-40, -70, 26, 62); ctx.strokeRect(-40, -70, 26, 62); ctx.fillStyle = '#B33'; ctx.fillRect(-40, -70, 26, 10);
  ctx.strokeStyle = '#3A2A1A'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-90, -8); ctx.lineTo(-90, -120); ctx.stroke();
  for (let i = 0; i < 3; i++) { const u = (t * 0.8 + i / 3) % 1; ctx.globalAlpha = 0.7 * (1 - u); ctx.fillStyle = '#9A9A9A'; ctx.beginPath(); ctx.arc(-27 - u * 50, -82 - u * 50, 9 + u * 16, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; ctx.restore();
  if (iso) poleFlag(ctx, iso, x - 90 * s * k * (o.flip ? -1 : 1), y - 118 * s * k, 0.42 * s * k, 1, t, 1); }
function plaza(ctx, t) {   // La Paz street, Illimani behind
  let g = ctx.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, '#6FB0E0'); g.addColorStop(1, '#E6F2F8'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 640);
  ctx.fillStyle = '#8E8FA8'; ctx.beginPath(); ctx.moveTo(900, 640); [[1150, 330], [1270, 250], [1360, 300], [1450, 210], [1560, 290], [1680, 240], [1920, 520], [1920, 640]].forEach(p => ctx.lineTo(...p)); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#F6F8FB'; ctx.beginPath(); ctx.moveTo(1170, 320); [[1270, 250], [1360, 300], [1450, 210], [1560, 290], [1680, 240], [1760, 330], [1640, 330], [1560, 360], [1450, 300], [1360, 360], [1270, 320]].forEach(p => ctx.lineTo(...p)); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#A88C6E'; ctx.beginPath(); ctx.moveTo(0, 700); [[0, 590], [300, 560], [700, 600], [1100, 570], [1500, 600], [1920, 575], [1920, 700]].forEach(p => ctx.lineTo(...p)); ctx.closePath(); ctx.fill();
  const r = rnd(12); for (let i = 0; i < 110; i++) { const x = r() * W, y = 575 + r() * 105; ctx.fillStyle = ['#C96F4A', '#D9A066', '#E8D7B0', '#B5523B'][i % 4]; ctx.fillRect(x, y, 26 + r() * 30, 18 + r() * 20); }
  ctx.fillStyle = '#6B6B70'; ctx.fillRect(0, 700, W, H - 700); ctx.fillStyle = '#9A9AA0'; ctx.fillRect(0, 690, W, 14); ctx.fillStyle = '#F2F2F2'; for (let x = (-(t * 60) % 160); x < W; x += 160) ctx.fillRect(x, 880, 80, 10); }
function salarScene(ctx, t) {
  let g = ctx.createLinearGradient(0, 0, 0, 520); g.addColorStop(0, '#5FA8E0'); g.addColorStop(1, '#D8EEF8'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 520);
  ctx.fillStyle = '#9A7F8E'; ctx.beginPath(); ctx.moveTo(0, 520); [[0, 470], [300, 400], [520, 460], [820, 380], [1100, 450], [1400, 360], [1700, 440], [1920, 410], [1920, 520]].forEach(p => ctx.lineTo(...p)); ctx.closePath(); ctx.fill();
  g = ctx.createLinearGradient(0, 520, 0, H); g.addColorStop(0, '#EEF2F4'); g.addColorStop(1, '#D6DEE3'); ctx.fillStyle = g; ctx.fillRect(0, 520, W, H - 520);
  ctx.strokeStyle = 'rgba(150,165,175,0.6)'; ctx.lineWidth = 2; for (let j = 1; j < 12; j++) { const y = 520 + Math.pow(j / 12, 1.8) * 560; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); } for (let i = -14; i <= 14; i++) { ctx.beginPath(); ctx.moveTo(W / 2 + i * 40, 520); ctx.lineTo(W / 2 + i * 260, H); ctx.stroke(); } }
function court(ctx, t, o = {}) {
  let g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5A3A22'); g.addColorStop(1, '#3A2414'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 6; for (let x = 0; x < W; x += 160) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 560); ctx.stroke(); }
  emo(ctx, '⚖️', W / 2, 150, 110, 1);
  for (let i = 0; i < 15; i++) { const x = 330 + i * 90, y = 420; ctx.fillStyle = '#16161A'; ctx.beginPath(); ctx.moveTo(x - 32, 470); ctx.lineTo(x - 20, y - 24); ctx.lineTo(x + 20, y - 24); ctx.lineTo(x + 32, 470); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#FFF'; ctx.fillRect(x - 10, y - 26, 20, 12); ctx.fillStyle = '#D9A877'; ctx.beginPath(); ctx.arc(x, y - 46, 20, 0, 7); ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.stroke();
    if (o.vote > 0) { const k = pop(o.vote - i * 0.06); if (k > 0) styledText(ctx, i < 12 ? '✗' : '✓', x, y - 100, 40, { k, fill: i < 12 ? '#FF5A5A' : '#4CD47A', shadow: 2 }); } }
  ctx.fillStyle = '#6B4226'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(260, 450, 1400, 120); ctx.strokeRect(260, 450, 1400, 120); ctx.fillStyle = '#7A5A3A'; ctx.fillRect(0, 570, W, H - 570); }
function pitX(ctx, t, o = {}) {   // cross-section of the Chuquicamata pit (260 → 900 px = 850 m) with two Empire State Buildings
  let g = ctx.createLinearGradient(0, 0, 0, 260); g.addColorStop(0, '#7FB6D6'); g.addColorStop(1, '#F3E3C3'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 260);
  g = ctx.createLinearGradient(0, 260, 0, H); g.addColorStop(0, '#B07A4E'); g.addColorStop(1, '#5E3E2A'); ctx.fillStyle = g; ctx.fillRect(0, 260, W, H - 260);
  const pts = [[300, 260]]; for (let i = 0; i < 8; i++) { const x = 300 + i * 65, y = 260 + i * 80; pts.push([x + 65, y], [x + 65, y + 80]); } pts.push([1100, 900]); for (let i = 7; i >= 0; i--) { const x = 1620 - i * 65, y = 260 + i * 80; pts.push([x - 65, y + 80], [x - 65, y]); } pts.push([1620, 260]);
  ctx.save(); ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p)); ctx.closePath(); g = ctx.createLinearGradient(0, 260, 0, 900); g.addColorStop(0, '#F3E3C3'); g.addColorStop(1, '#E3C9A0'); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#4A2E1C'; ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
  if (o.esb > 0) { esb(ctx, 960, 900, 287, pop(o.esb), false); esb(ctx, 960, 613, 287, pop(o.esb - 0.35), true); }
  emo(ctx, '🚚', 420 + Math.sin(t * 0.6) * 30, 410, 46, 1); }
function esb(ctx, x, base, h, k, ant) { if (k <= 0) return; ctx.save(); ctx.translate(x, base); ctx.scale(k, k); const w = h * 0.32; ctx.fillStyle = '#3A4250'; ctx.strokeStyle = '#121418'; ctx.lineWidth = 3;
  const tiers = [[w, 0.62], [w * 0.72, 0.18], [w * 0.5, 0.12], [w * 0.28, 0.08]]; let y = 0; for (const [tw, f] of tiers) { ctx.fillRect(-tw / 2, y - h * f, tw, h * f); ctx.strokeRect(-tw / 2, y - h * f, tw, h * f); y -= h * f; }
  if (ant) { ctx.fillRect(-3, y - h * 0.16, 6, h * 0.16); } ctx.fillStyle = 'rgba(255,230,140,0.8)'; for (let r = 0; r < 14; r++) for (let c = 0; c < 4; c++) ctx.fillRect(-w / 2 + 8 + c * (w - 16) / 4, -h * 0.6 + r * h * 0.042, 6, 5); ctx.restore(); }
function postStamp(ctx, x, y, s, k, t) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.05); ctx.scale(s * k, s * k); ctx.fillStyle = '#FFF'; for (let i = -6; i <= 6; i++) for (const sy of [-1, 1]) { ctx.beginPath(); ctx.arc(i * 26, sy * 170, 10, 0, 7); ctx.fill(); } for (let i = -6; i <= 6; i++) for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(sx * 170, i * 26, 10, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#FFF'; ctx.fillRect(-170, -170, 340, 340); ctx.fillStyle = '#2F6B3A'; ctx.fillRect(-150, -150, 300, 300); ctx.fillStyle = '#E9DCC0'; ctx.fillRect(-132, -132, 264, 220);
  setFont(ctx, 'Montserrat', 26); ctx.fillStyle = '#F4D03F'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('BOLIVIA', 0, 120); setFont(ctx, 'Playfair Display', 26); ctx.fillStyle = C.ink;
  ['¿RENDIRME YO?', '¡QUE SE RINDA', 'SU ABUELA…!'].forEach((l, i) => ctx.fillText(l, 0, -60 + i * 40)); ctx.restore(); }

// ------------------------------------------------------------------ beats
function b1(ctx, t) {   // a navy with no ocean · Chile 4× richer · same continent, mountains, Spanish past
  const tO = T(1, 'and'), tT = T(1, 'today') - 0.15, tS = T(1, 'same') - 0.15;
  if (t < tO) { lakeScene(ctx, t); navyBoat(ctx, 860, 720, 2.2, pop(t - 0.1), t); person(ctx, 'bol_sailor', 1070, 704, 150, { k: pop(t - 0.35), sq: 0.02 * Math.sin(t * 6) });
    for (const [x, s] of [[300, 0.7], [1550, 0.6]]) navyBoat(ctx, x + Math.sin(t * 0.7 + x) * 8, 640, s, pop(t - T(1, 'navy')), t);
    chip(ctx, "BOLIVIA'S NAVY", W / 2, 80, pop(t - T(1, 'navy')), { size: 40 });
    odometer(ctx, t, T(1, 'five'), 0.7, 0, 5000, (v) => Math.round(v).toLocaleString('en-US') + ' SAILORS', 960, 220, 96); return; }
  if (t < tT) { const c = camMix(CTITI, cam(-66.5, -18.5, 26, 540), ease(t, tO, 0.9)); mapB(ctx, c, t); const [x, y] = P(c, -69.3, -15.9); emo(ctx, '⚓', x, y, 40, 1);
    mapLabel(ctx, c, -80, -20, 'PACIFIC OCEAN', 34, clamp((t - tO - 0.4) * 3)); stamp(ctx, 'NO OCEAN', 1300, 760, t, T(1, 'ocean'), { size: 96, rot: -6, bg: WS }); return; }
  if (t < tS) { darkBg(ctx); hdr(ctx, 'INCOME PER PERSON · 2024', pop(t - tT - 0.1));
    person(ctx, 'chl', 520, 900, 270, { k: pop(t - T(1, 'chile')), sq: 0.015 * Math.sin(t * 5) }); coinStack(ctx, 790, 900, 17, clamp((t - T(1, 'chile')) / 0.9), 100); odometer(ctx, t, T(1, 'chile') + 0.1, 0.9, 0, 16710, v => '$' + Math.round(v).toLocaleString('en-US'), 790, 580, 70);
    person(ctx, 'bol_sad', 1340, 900, 270, { k: pop(t - T(1, 'than')), sq: 0.015 * Math.sin(t * 5) }); coinStack(ctx, 1610, 900, 4, clamp((t - T(1, 'than')) / 0.5), 100); odometer(ctx, t, T(1, 'than') + 0.1, 0.6, 0, 4001, v => '$' + Math.round(v).toLocaleString('en-US'), 1610, 790, 70);
    stamp(ctx, '4× RICHER', W / 2, 330, t, T(1, 'four'), { size: 92, rot: -5, bg: WS, color: '#1E9E57' }); return; }
  const c = camMix(cam(-63, -21, 9, 560), CSA, ease(t, tS, 1.2)); mapB(ctx, c, t); fillW(ctx, c, 'chl', CHLC, 0.45, '#FFB0A8'); fillW(ctx, c, 'bol', BOLC, 0.35, '#FFF1A8');
  const [cx, cy] = P(c, -71.5, -32), [bx, by] = P(c, -64.8, -16.5); flagPin(ctx, 'chl', cx - 40, cy, 30, pop(t - tS)); flagPin(ctx, 'bol', bx, by, 30, pop(t - tS - 0.1));
  const k2 = clamp((t - T(1, 'mountains') + 0.2) / 1.2); if (k2 > 0) { ctx.save(); ctx.setLineDash([]); lineTo2(ctx, scr(c, ANDES), k2, '#6B4A2B', 10); ctx.restore(); scr(c, ANDES).forEach(([x, y], i) => { if (i / ANDES.length < k2) emo(ctx, '⛰️', x, y, 34, 1); }); }
  rectFlag(ctx, 'esp', W / 2 + 470, 420, 150, pop(t - T(1, 'spanish')), -0.06);
  [['SAME CONTINENT', T(1, 'continent')], ['SAME MOUNTAINS', T(1, 'mountains')], ['SAME SPANISH PAST', T(1, 'spanish')]].forEach(([s, t0], i) => chip(ctx, s + ' ✓', 1460, 620 + i * 90, pop(t - t0), { size: 34, stroke: C.yellow }));
}
function b2(ctx, t) {   // February 14, 1879: the auction that never happens
  portScene(ctx, t, { flip: clamp((t - T(2, 'nobody')) / 1.0) });
  const tO = T(2, 'officials'), tA = T(2, 'auction'), tB = T(2, 'bidders'), tC = T(2, 'chance'), tSo = T(2, 'chilean', 1);
  // the auction table
  if (t > tO - 0.2) { ctx.save(); ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.fillStyle = '#5A3A1E'; ctx.fillRect(865, 600, 10, 140); ctx.fillStyle = '#F4EBD3'; ctx.fillRect(760, 560, 220, 80); ctx.strokeRect(760, 560, 220, 80); setFont(ctx, 'Montserrat', 30); ctx.fillStyle = '#7A1F1F'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('AUCTION', 870, 600); ctx.restore();
    person(ctx, 'bol_off', 1090, 930, 210, { k: pop(t - tO), sq: 0.015 * Math.sin(t * 5) });
    ctx.fillStyle = '#7A5230'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(960, 800, 270, 26); ctx.strokeRect(960, 800, 270, 26); ctx.fillRect(975, 826, 18, 110); ctx.fillRect(1197, 826, 18, 110); }
  stamp(ctx, 'SEIZED', 1470, 650, t, T(2, 'company'), { size: 44, rot: -8, bg: WS, until: tB });
  if (t > T(2, 'refusing') - 0.1 && t < tB) { person(ctx, 'chl', 1500, 930, 190, { k: pop(t - T(2, 'refusing')) }); coinStack(ctx, 1640, 925, 5, 1, 70); redX(ctx, 1640, 880, 90, clamp((t - T(2, 'refusing') - 0.3) / 0.4)); }
  if (t > T(2, 'its') && t < T(2, 'tax')) kinetic(ctx, 'ITS CRIME?', 220, pop(t - T(2, 'crime')), 110);
  { const k = win(t, T(2, 'tax'), tB - 0.1, 0.3, 0.25); if (k > 0) { dim(ctx, 0.45 * k); scrollDoc(ctx, W / 2, 440, 1.5, k, 'NEW TAX', { lines: 0 }); styledText(ctx, '10¢', W / 2, 410, 130, { k: k * pop(t - T(2, 'ten')), fill: '#7A1F1F', stroke: '#FFF', shadow: 0 });
    txt(ctx, 'PER QUINTAL', W / 2, 520, 34, k * pop(t - T(2, 'hundred')), C.ink); txt(ctx, '(≈100 LB OF NITRATE)', W / 2, 565, 26, k * pop(t - T(2, 'hundred') - 0.1), '#5A3A1E'); } }
  if (t > tB - 0.1 && t < tSo + 0.6) { for (let i = 0; i < 3; i++) emo(ctx, '🪑', 600 + i * 110, 900, 80, pop(t - tB - i * 0.08)); chip(ctx, 'BIDDERS', 710, 790, pop(t - tB), { size: 30 }); }
  stamp(ctx, 'CANCELLED', 870, 600, t, tC, { size: 46, rot: -10, bg: WS });
  if (t > tSo - 0.1) { for (let i = 0; i < 6; i++) { const x = Math.min(-160 + (t - tSo) * 330 + i * 150, 560 + i * 60); person(ctx, 'chl_soldier', x, 960 - (i % 2) * 30, 170, { k: pop(t - tSo - i * 0.05), sq: 0.03 * Math.sin(t * 10 + i) }); }
    chip(ctx, '500 CHILEAN SOLDIERS', 520, 300, pop(t - T(2, 'soldiers')), { size: 34, stroke: CHLC }); }
  if (t > T(2, 'nobody') - 0.1) chip(ctx, 'NO SHOTS FIRED', 1775, 360, pop(t - T(2, 'shot')), { size: 30, stroke: '#FFF' });
  if (t < T(2, 'officials') + 1.0) stamp(ctx, 'FEBRUARY 14, 1879', W / 2, 260, t, T(2, 'february'), { size: 76, rot: -4, bg: WS, color: '#5A3A1E', until: T(2, 'officials') + 0.8 });
  if (t > T(2, 'antofagasta') - 0.1 && t < T(2, 'its')) inset(ctx, t, T(2, 'antofagasta'), T(2, 'its'));
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(236,212,170,0.55)'; ctx.fillRect(0, 0, W, H); ctx.restore();
}
function inset(ctx, t, t0, t1) { const k = pop(t - t0) * popOut(t1 - t), x = 260, y = 290; if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-x, -y);
  ctx.save(); ctx.beginPath(); ctx.roundRect(x - 200, y - 200, 400, 400, 24); ctx.clip(); const c = { ...cam(-67.3, -20.8, 26, 0), sx: x, sy: y }; c.cy = -mercY(-20.8); mapB(ctx, c, t, { y1879: 1 }); const [ax, ay] = P(c, ...LL.antof); ring(ctx, ax, ay, 22, t); mapLabel(ctx, c, -64.5, -17.2, 'BOLIVIA', 26); ctx.restore();
  ctx.strokeStyle = C.gold; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(x - 200, y - 200, 400, 400, 24); ctx.stroke(); chip(ctx, 'ANTOFAGASTA, BOLIVIA', x, y + 230, 1, { size: 26 }); ctx.restore(); }
function b3(ctx, t) {   // most people say: a beach. Bolivia lost a lot more than sand.
  cork(ctx); const S = [[440, 360], [1480, 360], [440, 760], [1480, 760]], C0 = [960, 560];
  ctx.save(); ctx.fillStyle = '#FBF3DC'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.translate(W / 2, 110); ctx.rotate(-0.01); ctx.fillRect(-560, -46, 1120, 92); ctx.strokeRect(-560, -46, 1120, 92); setFont(ctx, 'Montserrat', 44); ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('WHAT DID BOLIVIA LOSE THAT DAY?', 0, 4); ctx.restore();
  note(ctx, C0[0], C0[1], 1.15, pop(t - T(3, 'ask')), F_1879, { rot: 0.02 });
  const tb = T(3, 'beach'), tm = T(3, 'but'); [['A BEACH!', 640, 260], ['THE BEACH.', 1290, 250], ['A BEACH?', 960, 300]].forEach(([s, x, y], i) => { const k = win(t, T(3, 'say') - 0.3 + i * 0.12, tb + 0.6, 0.25, 0.2); if (k > 0) chip(ctx, s, x, y, k, { size: 34, bg: '#FFF', fill: C.ink, stroke: C.ink }); });
  string(ctx, C0, S[0], clamp((t - tb) / 0.4)); note(ctx, S[0][0], S[0][1], 1, pop(t - tb), F_BEACH, { rot: -0.05 });
  for (let i = 1; i < 4; i++) { const t0 = tm + 0.25 + (i - 1) * 0.35; string(ctx, C0, S[i], clamp((t - t0) / 0.4)); note(ctx, S[i][0], S[i][1], 1, pop(t - t0), {}, { flip: 0, rot: [0.04, 0.06, -0.04][i - 1] }); }
  if (t > T(3, 'sand')) { const k = pop(t - T(3, 'sand')); emo(ctx, '⏳', 440, 590, 70, k * popOut(T(3, 'paying') - t)); }
  if (t > T(3, 'paying') - 0.1) for (let i = 0; i < 6; i++) { const u = ((t - T(3, 'paying')) * 0.7 + i / 6) % 1; emo(ctx, '🪙', 1200 + i * 60, 500 + u * 360, 50, pop(t - T(3, 'paying') - i * 0.05) * (1 - u)); }
}
function b4(ctx, t) {   // the map: coast, four ports, a province bigger than Ohio → today the coast is Chile's; the Atacama; why fight, why so fast?
  const tL = T(4, 'looks') - 0.15, tW = T(4, 'so') - 0.12;
  if (t < tL) { const c = camMix(CMAPW, CLIT, ease(t, T(4, 'coast') - 0.3, 1.4)), L = clamp((t - T(4, 'today') - 0.2) / 1.6); mapB(ctx, c, t, { y1879: 1, lost: L, glow: win(t, T(4, 'slice'), T(4, 'today'), 0.4, 0.4) });
    chip(ctx, L < 0.5 ? '1879' : 'TODAY', 150, 80, pop(t - T(4, 'start')), { size: 44, stroke: L < 0.5 ? BOLC : CHLC });
    coastGlow(ctx, c, clamp((t - T(4, 'coast')) / 1.2), t);
    if (t > T(4, 'miles') - 0.6) odometer(ctx, t, T(4, 'two') - 0.1, 1.0, 0, 250, v => Math.round(v) + ' MILES', 600, 330, 72, { k: popOut(T(4, 'four') + 0.6 - t) });
    [LL.toco, LL.cobija, LL.meji, LL.antof].forEach((p, i) => { const [x, y] = P(c, ...p); port(ctx, x - 40, y + 14, 0.55, pop(t - T(4, 'four') - i * 0.12), L > 0.55 ? 'chl' : 'bol', t); });
    mapLabel(ctx, c, -67.0, -21.0, 'BOLIVIA', 40, 1); mapLabel(ctx, c, -71.6, -20.2, 'PACIFIC', 30, 1);
    { const k = win(t, T(4, 'ohio') - 0.25, T(4, 'every'), 0.3, 0.25); if (k > 0) { panel(ctx, 1420, 520, 840, 360, k, 'rgba(15,92,168,0.92)', '#FFF'); ctx.save(); ctx.globalAlpha = clamp(k);
      bar1(ctx, 1080, 430, 640 * 1.0 * ease(t, T(4, 'ohio') - 0.1, 0.6), BOLC, "BOLIVIA'S COAST PROVINCE (1879)", '59,600 SQ MI'); bar1(ctx, 1080, 600, 640 * 0.752 * ease(t, T(4, 'ohio') + 0.1, 0.6), '#FFFFFF', 'OHIO', '44,800 SQ MI'); ctx.restore(); } }
    return; }
  if (t < tW) { desert(ctx, t, { devil: true }); kinetic(ctx, 'WORTHLESS?', 260, pop(t - T(4, 'worthless')), 120);
    chip(ctx, 'DRIEST NON-POLAR DESERT ON EARTH', W / 2, 820, pop(t - T(4, 'driest')), { size: 40, stroke: C.yellow }); const u = clamp((t - tL) / 4); emo(ctx, '☁️', 300 + u * 1300, 240, 130 * (1 - u * 0.8), 1 - u); return; }
  mapB(ctx, CLIT, t, { lost: 1, y1879: 1, glow: 1 }); dim(ctx, 0.35); kinetic(ctx, 'WHY FIGHT A WAR FOR THIS?', 300, pop(t - T(4, 'why')), 84);
  if (t > T(4, 'how') - 0.1) { emo(ctx, '⏱️', W / 2, 640, 170 * (1 + 0.05 * Math.sin(t * 12)), pop(t - T(4, 'how'))); kinetic(ctx, '…SO FAST?', 820, pop(t - T(4, 'fast')), 90, 2); } }
function bar1(ctx, x, y, len, col, lab, val) { setFont(ctx, 'Montserrat', 26); ctx.fillStyle = '#FFF'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(lab, x, y - 44); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillRect(x, y - 24, len, 48); ctx.strokeRect(x, y - 24, len, 48); setFont(ctx, 'Montserrat', 28); ctx.fillStyle = col === '#FFFFFF' ? C.ink : C.ink; ctx.fillText(val, x + 14, y + 2); }
function b5(ctx, t) {   // barely Bolivian: 3 in 4 Chilean; cities beyond the Andes; no warships; letters of marque
  const tA = T(5, 'bolivia\'s', 1) - 0.15, tWar = T(5, 'and') - 0.12, tP = T(5, 'so') - 0.12;
  if (t < tA) { portScene(ctx, t, { flip: 1 }); dim(ctx, 0.3); hdr(ctx, 'ANTOFAGASTA, 1878 CENSUS', pop(t - T(5, 'barely')));
    for (let i = 0; i < 8; i++) { const chl = i % 4 !== 3; person(ctx, chl ? 'chl' : 'bol_sad', 300 + i * 190, 940, 150, { k: pop(t - T(5, 'three') - i * 0.06), sq: 0.02 * Math.sin(t * 6 + i) }); }
    stamp(ctx, '3 IN 4 WERE CHILEAN', W / 2, 330, t, T(5, 'chilean'), { size: 70, rot: -5, bg: WS, color: CHLC }); return; }
  if (t < tWar) { plateau(ctx, t, {}); chip(ctx, 'THE COAST', 300, 680, pop(t - tA), { size: 34 }); chip(ctx, "BOLIVIA'S CITIES", 1350, 250, pop(t - T(5, 'cities')), { size: 34, stroke: BOLC });
    town(ctx, 1250, 340, 2.4, pop(t - T(5, 'cities'))); town(ctx, 1500, 340, 2.0, pop(t - T(5, 'cities') - 0.1));
    kinetic(ctx, 'THE ANDES', 520, pop(t - T(5, 'andes')), 80, -8); return; }
  if (t < tP) { sea(ctx, t, 560); ctx.fillStyle = '#CDB48A'; ctx.fillRect(1300, 600, 620, 480); poleFlag(ctx, 'bol', 1600, 640, 0.9, 1, t, 1); hdr(ctx, "BOLIVIA'S NAVY IN 1879", pop(t - T(5, 'coastline') + 0.3));
    for (let i = 0; i < 3; i++) { const x = 250 + i * 330; ctx.save(); ctx.setLineDash([14, 10]); ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 5; ctx.strokeRect(x - 120, 590, 240, 80); ctx.restore(); }
    stamp(ctx, 'NOT ONE WARSHIP', 600, 420, t, T(5, 'warship'), { size: 76, rot: -5, bg: WS }); return; }
  parchment(ctx, t, 1); person(ctx, 'bol_gen', 400, 960, 260, { k: pop(t - T(5, 'president')), sq: 0.015 * Math.sin(t * 5) }); chip(ctx, "BOLIVIA'S PRESIDENT", 400, 470, pop(t - T(5, 'president')), { size: 28, stroke: BOLC });
  scrollDoc(ctx, 1000, 470, 1.3, pop(t - T(5, 'license')), 'LETTER OF MARQUE', { rot: -4 }); txt(ctx, 'RAID CHILE FOR BOLIVIA', 1000, 560, 22, pop(t - T(5, 'raid')), '#7A1F1F');
  { const k = pop(t - T(5, 'job')); if (k > 0) { ctx.save(); ctx.translate(1520, 480); ctx.rotate(0.05); ctx.scale(k, k); ctx.fillStyle = '#F2E2B8'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(-190, -230, 380, 460); ctx.strokeRect(-190, -230, 380, 460); setFont(ctx, 'Playfair Display', 58); ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('WANTED', 0, -170); styledText(ctx, '☠️', 0, -30, 150, { shadow: 0 }); setFont(ctx, 'Montserrat', 34); ctx.fillText('PIRATES', 0, 110); setFont(ctx, 'Montserrat', 22); ctx.fillText('APPLY: BOLIVIA', 0, 170); ctx.restore(); } }
  if (t > T(5, 'didn\'t')) { redX(ctx, 1520, 480, 300, clamp((t - T(5, 'didn\'t')) / 0.4)); } }
function riverX(ctx, t, o = {}) {   // the Topáter crossing outside Calama: a dry riverbed with water at the bottom, two broken bridges
  desert(ctx, t, {}); ctx.fillStyle = '#A07A50'; ctx.beginPath(); ctx.moveTo(760, 722); ctx.lineTo(850, 860); ctx.lineTo(1070, 860); ctx.lineTo(1160, 722); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#5FA8C8'; ctx.fillRect(850, 828, 220, 32); ctx.fillStyle = 'rgba(255,255,255,0.6)'; for (let x = 850 + (t * 60) % 40; x < 1066; x += 40) ctx.fillRect(x, 838, 18, 4);
  for (const [dy, s] of [[-18, 0.8], [0, 1]]) { ctx.save(); ctx.translate(0, dy); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillStyle = '#8B5A2B';
    for (const [x0, y0, x1, y1] of [[760, 722, 940, 790], [1160, 722, 990, 800]]) { ctx.save(); ctx.translate(x0, y0); ctx.rotate(Math.atan2(y1 - y0, x1 - x0)); const L = Math.hypot(x1 - x0, y1 - y0) * s; ctx.fillRect(0, -9, L, 18); ctx.strokeRect(0, -9, L, 18); ctx.restore(); }
    ctx.fillStyle = '#6B4A2B'; ctx.fillRect(748, 700, 14, 40); ctx.fillRect(1158, 700, 14, 40); ctx.restore(); } }
function b6(ctx, t) {   // Abaroa at the Topáter crossing, Calama, March 23, 1879
  const tR = T(6, 'about') - 0.15, tSt = T(6, 'bolivia', 0) - 0.15, tK = T(6, 'he', 2) - 0.1;
  if (t < tR) { const c = CCAL; mapB(ctx, c, t, { y1879: 1, lost: clamp((t - T(6, 'landing')) / 1.4) * 0.0 }); const A = P(c, ...LL.antof), Cm = P(c, ...LL.calama);
    town(ctx, Cm[0], Cm[1], 1.4, pop(t - T(6, 'calama') + 0.3)); chip(ctx, 'CALAMA', Cm[0], Cm[1] + 50, pop(t - T(6, 'calama')), { size: 30 });
    arrowPath(ctx, [A, [lerp(A[0], Cm[0], 0.5), lerp(A[1], Cm[1], 0.5) + 40], Cm], clamp((t - T(6, 'after')) / 1.6), CHLC, 9); chip(ctx, '5 WEEKS LATER', 1500, 250, pop(t - T(6, 'five')), { size: 34 }); return; }
  if (t < tSt) { riverX(ctx, t); const pb = clamp((t - T(6, 'pulled')) / 2.5), tA = T(6, 'abaroa');
    for (let i = 0; i < 4; i++) person(ctx, 'bol_sad', 1240 + i * 150 + pb * (500 + i * 40), 930, 150, { k: pop(t - T(6, 'about') - i * 0.06), sq: 0.02 * Math.sin(t * 6 + i), alpha: 1 - pb * 0.9 });
    odometer(ctx, t, T(6, 'hundred') - 0.1, 0.8, 0, 130, v => '~' + Math.round(v) + ' BOLIVIANS', 1480, 300, 54, { k: popOut(T(6, 'more') - t + 0.3) });
    for (let i = 0; i < 5; i++) person(ctx, 'chl_soldier', 140 + i * 130, 940 - (i % 2) * 24, 150, { k: pop(t - T(6, 'more') - i * 0.05), sq: 0.03 * Math.sin(t * 9 + i) });
    if (t > T(6, 'more') - 0.1) odometer(ctx, t, T(6, 'five') - 0.1, 0.8, 0, 500, v => Math.round(v) + '+ CHILEANS', 440, 300, 54, { k: popOut(T(6, 'when') - t + 0.6) });
    chip(ctx, 'TWO BROKEN BRIDGES', 960, 610, win(t, T(6, 'bridges') - 0.2, T(6, 'more') + 0.3), { size: 28 });
    if (t > tA - 0.2) { person(ctx, 'bol_abaroa', 1250, 950, 230, { k: pop(t - tA), sq: 0.015 * Math.sin(t * 5) }); chip(ctx, 'EDUARDO ABAROA · ENGINEER, 40', 1250, 420, pop(t - tA - 0.1) * popOut(T(6, 'told') - t), { size: 30, stroke: BOLC }); }
    bubble(ctx, 420, 470, 'SURRENDER!', 40, [40, 90], win(t, T(6, 'told'), T(6, 'legend') + 0.2));
    { const k = win(t, T(6, 'shouted'), T(6, 'plus') - 0.1); if (k > 0) bubble(ctx, 1320, 300, t > T(6, 'let') ? 'LET YOUR GRANDMOTHER SURRENDER!' : 'SURRENDER?', 38, [-60, 110], k); }
    { const k = win(t, T(6, 'plus'), T(6, 'bolivia', 0) - 0.1); if (k > 0) { panel(ctx, 1320, 300, 420, 120, k, '#111', '#FFF'); styledText(ctx, '#@!%*', 1320, 300, 70, { k, fill: '#FF5A5A' }); } }
    return; }
  if (t < tK) { parchment(ctx, t, 1); postStamp(ctx, W / 2, 450, 1.45, pop(t - tSt - 0.1), t); chip(ctx, 'SWEAR WORD: CUT', W / 2, 820, pop(t - T(6, 'without')), { size: 34, stroke: '#D7263D' }); return; }
  riverX(ctx, t); dim(ctx, 0.55 * clamp((t - tK) / 0.8)); person(ctx, 'bol_abaroa', 1250, 950, 230, { alpha: 1 - clamp((t - T(6, 'killed')) / 0.9) }); poleFlag(ctx, 'bol', 1450, 900, 1.0, 1, t, 1 - clamp((t - T(6, 'killed')) / 1.0)); chip(ctx, 'MARCH 23, 1879', W / 2, 200, pop(t - tK), { size: 40, stroke: BOLC }); }
function b7(ctx, t) {   // Peru joins; the Huáscar; Grau; trapped off Punta Angamos, on Bolivia's coast; Bolivia had nothing to send
  const tW = T(7, 'warships') - 0.2, tT = T(7, 'then') - 0.12, tN = T(7, 'bolivia', 1) - 0.15;
  if (t < tW) { const c = CPERU; mapB(ctx, c, t, { y1879: 1 }); const [px, py] = P(c, -71.5, -15.9), [bx, by] = P(c, -66.8, -18.6);
    person(ctx, 'per_grau', 520, 900, 220, { k: pop(t - T(7, 'peru')) }); person(ctx, 'bol_dip', 1420, 900, 220, { k: pop(t - T(7, 'bolivia')) });
    { const k = pop(t - T(7, 'alliance')); if (k > 0) { emo(ctx, '🤝', W / 2, 520, 140, k); chip(ctx, 'SECRET ALLIANCE · 1873', W / 2, 650, k, { size: 32 }); } }
    chip(ctx, 'PERU JOINS THE WAR', W / 2, 80, pop(t - T(7, 'joined')), { size: 38, stroke: '#D91023' }); return; }
  if (t < tT) { sea(ctx, t, 520); const ang = (t - tW) * 0.9, x = W / 2 + Math.cos(ang) * 520, y = 690 + Math.sin(ang) * 70;
    ironclad(ctx, x, y, 1.1, pop(t - tW), 'per', t, { flip: Math.sin(ang) > 0 }); chip(ctx, 'THE HUÁSCAR', x, y - 190, pop(t - T(7, 'hu')), { size: 30, stroke: '#D91023' });
    if (t > T(7, 'fourteen') - 0.2) { odometer(ctx, t, T(7, 'fourteen'), 0.8, 0, 14, v => Math.round(v) + ' TRANSPORTS', 420, 200, 64, { k: popOut(T(7, 'its', 1) - t + 0.2) }); for (let i = 0; i < 4; i++) { const sink = clamp((t - T(7, 'transport') - i * 0.3) / 1.2); shipSide(ctx, 230 + i * 170, 640 + sink * 60, 0.45, 1, { kind: 'sail' }); } }
    { const k = win(t, T(7, 'cavalry') - 0.3, T(7, 'its', 1)); if (k > 0) emo(ctx, '🐎', 480, 470, 110, k); }
    if (t > T(7, 'its', 1) - 0.2) { person(ctx, 'per_grau', 380, 1000, 240, { k: pop(t - T(7, 'its', 1)) }); chip(ctx, 'CAPTAIN MIGUEL GRAU', 380, 510, pop(t - T(7, 'grau')), { size: 30, stroke: '#D91023' });
      if (t > T(7, 'pulled')) for (let i = 0; i < 3; i++) emo(ctx, '🛟', 1250 + i * 150, 760 + Math.sin(t * 3 + i) * 8, 70, pop(t - T(7, 'pulled') - i * 0.12)); }
    return; }
  if (t < tN) { const c = CANG; mapB(ctx, c, t, { y1879: 1 }); const A = P(c, ...LL.angamos); const u = ease(t, tT + 0.4, 2.2);
    ironclad(ctx, A[0] - 160, A[1] + 30, 0.42, 1, 'per', t); ironclad(ctx, lerp(A[0] - 700, A[0] - 330, u), lerp(A[1] - 260, A[1] - 40, u), 0.42, 1, 'chl', t, { flip: true }); ironclad(ctx, lerp(A[0] - 700, A[0] - 300, u), lerp(A[1] + 320, A[1] + 120, u), 0.42, 1, 'chl', t, { flip: true });
    chip(ctx, 'PUNTA ANGAMOS · OCTOBER 1879', W / 2, 80, pop(t - T(7, 'october')), { size: 34 }); if (t > T(7, 'trapped')) ring(ctx, A[0] - 160, A[1] + 20, 80, t, '#FF5A5A');
    coastGlow(ctx, c, clamp((t - T(7, 'bolivia\'s')) / 0.8), t); chip(ctx, "BOLIVIA'S OWN COAST", A[0] + 280, A[1] - 90, pop(t - T(7, 'coast')), { size: 32, stroke: BOLC }); return; }
  sea(ctx, t, 560); ctx.fillStyle = '#CDB48A'; ctx.fillRect(1180, 600, 740, 480); person(ctx, 'bol_sad', 1500, 930, 240, { k: pop(t - tN), sq: 0.015 * Math.sin(t * 5) });
  chip(ctx, 'BOLIVIA: NOTHING TO SEND', 1500, 470, pop(t - T(7, 'nothing')), { size: 32, stroke: BOLC }); ctx.save(); ctx.setLineDash([14, 10]); ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 5; ctx.strokeRect(420, 600, 300, 90); ctx.restore(); }
function b8(ctx, t) {   // Chile owns the sea; Daza marches with wine, loses 200, turns back at Camarones; overthrown; Bolivia out by mid-1880
  const tM = T(8, 'bolivia\'s') - 0.15, tO = T(8, 'by') - 0.12;
  if (t < tM) { const c = CPERU; mapB(ctx, c, t, { y1879: 1 }); const pts = [[-71.2, -19.6], [-71.3, -20.2], [-71.0, -22.1]]; pts.forEach((p, i) => { const [x, y] = P(c, ...p); ironclad(ctx, x - 40, y, 0.32, pop(t - T(8, 'owned') - i * 0.12), 'chl', t); });
    [[-70.2, -19.6], [-70.15, -20.2], [-70.25, -22.1]].forEach((p, i) => { const [x, y] = P(c, ...p); arrowPath(ctx, [[x - 140, y], [x, y]], clamp((t - T(8, 'land') - i * 0.15) / 0.6), CHLC, 8); });
    chip(ctx, 'CHILE OWNS THE SEA', W / 2, 80, pop(t - T(8, 'sea')), { size: 38, stroke: CHLC }); return; }
  if (t < tO) { desert(ctx, t, {}); const tTurn = T(8, 'turned'), dir = t > tTurn ? -1 : 1, base = t < tTurn ? (t - tM) * 120 : (tTurn - tM) * 120 - (t - tTurn) * 160;
    for (let i = 0; i < 5; i++) { const x = 200 + base + i * 150; person(ctx, i === 0 ? 'bol_gen' : 'bol_sad', i === 0 ? x + 620 : x, 950 - (i % 2) * 20, i === 0 ? 230 : 150, { k: pop(t - tM - i * 0.05), flip: dir < 0, sq: 0.03 * Math.sin(t * 9 + i) }); }
    if (t > T(8, 'wine') - 0.1) for (let i = 0; i < 4; i++) emo(ctx, '🍷', 260 + base + i * 150, 690, 50, pop(t - T(8, 'wine') - i * 0.08));
    chip(ctx, 'WINE, NOT WATER', 520, 260, win(t, T(8, 'wine'), T(8, 'two') + 0.6), { size: 34, stroke: '#7A1F2A' }); odometer(ctx, t, T(8, 'two'), 0.6, 0, 200, v => '−' + Math.round(v) + ' MEN', 1400, 260, 70, { k: popOut(T(8, 'where') - t + 0.4) });
    { const k = pop(t - T(8, 'camarones') + 0.2); if (k > 0) { ctx.save(); ctx.translate(1700, 900); ctx.scale(k, k); ctx.fillStyle = '#6B4F2A'; ctx.fillRect(-8, -200, 16, 200); ctx.fillStyle = '#F4EBD3'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillRect(-150, -250, 300, 80); ctx.strokeRect(-150, -250, 300, 80); setFont(ctx, 'Montserrat', 26); ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CAMARONES RIVER', 0, -210); ctx.restore(); } }
    stamp(ctx, 'OVERTHROWN', W / 2, 420, t, T(8, 'overthrown'), { size: 90, rot: -6, bg: WS }); return; }
  const c = CMAPW; mapB(ctx, c, t, { y1879: 1 }); const [bx, by] = P(c, -65, -17.5); person(ctx, 'bol_sad', bx, by + 160, 200, { k: pop(t - tO) }); stamp(ctx, 'BOLIVIA: OUT OF THE WAR · 1880', W / 2, 160, t, T(8, 'out'), { size: 58, rot: -4, bg: WS, color: '#5A3A1E' }); }
function door(ctx, x, y, s, k, open) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); if (open > 0) { ctx.fillStyle = 'rgba(255,236,160,' + (0.9 * open) + ')'; ctx.fillRect(-60, -200, 120, 200); }
  ctx.strokeStyle = '#4A2E1C'; ctx.lineWidth = 16; ctx.strokeRect(-70, -210, 140, 210); const w = 120 * Math.max(0.08, Math.cos(open * 1.35)); ctx.fillStyle = '#8B5A2B'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillRect(-60, -200, w, 200); ctx.strokeRect(-60, -200, w, 200);
  ctx.fillStyle = '#F4D03F'; ctx.beginPath(); ctx.arc(-60 + w * 0.82, -100, 6, 0, 7); ctx.fill(); ctx.restore(); }
function b9(ctx, t) {   // a coast is a door; 1904; £300,000; a railway; trade through someone else's ports; back to the 10¢ tax
  const t04 = T(9, 'in') - 0.12, tRw = T(9, 'it', 1) - 0.12, tBk = T(9, 'which') - 0.12;
  if (t < t04) { const c = CLIT; mapB(ctx, c, t, { lost: 1, y1879: 1 }); const [x, y] = P(c, ...LL.antof); door(ctx, x + 10, y + 10, 1.1, pop(t - T(9, 'coast')), clamp((t - T(9, 'door')) / 0.6));
    if (t > T(9, 'goes')) for (let i = 0; i < 5; i++) { const u = ((t - T(9, 'goes')) * 0.45 + i / 5) % 1; emo(ctx, i % 2 ? '🚢' : '📦', lerp(x + 300, x - 400, u), y - 90 + (i % 2) * 40, 54, 1); }
    chip(ctx, 'A COAST IS A DOOR', W / 2, 80, pop(t - T(9, 'door')), { size: 40, stroke: C.yellow }); return; }
  if (t < tRw) { parchment(ctx, t, 1); scrollDoc(ctx, W / 2, 470, 1.6, pop(t - t04), 'TREATY · 1904', { lines: 6 }); person(ctx, 'chl', 420, 930, 240, { k: pop(t - t04 - 0.1) }); person(ctx, 'bol_dip', 1500, 930, 240, { k: pop(t - t04 - 0.2) });
    { const k = clamp((t - T(9, 'signed')) / 0.9); if (k > 0) { ctx.save(); ctx.strokeStyle = '#1B2A6B'; ctx.lineWidth = 4; ctx.beginPath(); for (let i = 0; i <= 40 * k; i++) ctx.lineTo(W / 2 - 120 + i * 6, 640 + Math.sin(i * 0.9) * 10); ctx.stroke(); ctx.restore(); } }
    stamp(ctx, 'FOR GOOD', W / 2 + 300, 600, t, T(9, 'good'), { size: 70, rot: -8, bg: WS });
    odometer(ctx, t, T(9, 'paid'), 1.1, 0, 300000, v => '£' + Math.round(v).toLocaleString('en-US'), W / 2, 800, 70); for (let i = 0; i < 5; i++) { const u = clamp((t - T(9, 'paid') - i * 0.15) / 0.8); if (u > 0 && u < 1) emo(ctx, '🪙', lerp(560, 1360, u), 700 - Math.sin(u * Math.PI) * 180, 54, 1); } return; }
  if (t < tBk) { const c = CRAIL; mapB(ctx, c, t, { lost: 1 }); const R = scr(c, RAILP), kR = clamp((t - T(9, 'railway') + 0.3) / 1.3); lineTo2(ctx, R, kR, '#2B2B2B', 12); ctx.save(); ctx.lineDashOffset = 0; lineTo2(ctx, R, kR, '#F4F1E6', 4, [10, 14]); ctx.restore();
    const [lx, ly] = P(c, ...LL.lapaz), [ax, ay] = P(c, ...LL.arica); town(ctx, lx, ly, 1.6, 1); chip(ctx, 'LA PAZ', lx + 40, ly + 50, 1, { size: 28 }); port(ctx, ax - 40, ay + 20, 0.8, 1, 'chl', t); chip(ctx, 'ARICA (CHILE)', ax - 160, ay + 70, 1, { size: 28, stroke: CHLC });
    if (kR > 0 && t < T(9, 'generous')) { const [x, y] = pointAt(R.slice().reverse(), clamp((t - T(9, 'railway')) / 1.4)); emo(ctx, '🚂', x, y - 20, 54, 1); }
    chip(ctx, 'ARICA–LA PAZ RAILWAY · DONE 1913', W / 2, 80, pop(t - T(9, 'railway')), { size: 32 }); stamp(ctx, 'GENEROUS…', 1350, 300, t, T(9, 'generous'), { size: 60, rot: -6, bg: WS, color: '#1E9E57', until: T(9, 'but', 1) });
    if (t > T(9, 'but', 1)) { for (let i = 0; i < 4; i++) { const u = ((t - T(9, 'but', 1)) * 0.35 + i / 4) % 1; const [x, y] = pointAt(R.slice().reverse(), u); emo(ctx, '🚚', x, y - 22, 46, 1); } stamp(ctx, "SOMEONE ELSE'S PORT", ax + 330, ay + 150, t, T(9, 'ports'), { size: 50, rot: -5, bg: WS }); }
    return; }
  portScene(ctx, t, { flip: 1 }); dim(ctx, 0.5); scrollDoc(ctx, W / 2, 420, 1.3, pop(t - tBk), 'THE 1878 TAX', { lines: 0 }); styledText(ctx, '10¢', W / 2, 400, 120, { k: pop(t - T(9, 'ten')), fill: '#7A1F1F', stroke: '#FFF', shadow: 0 });
  if (t > T(9, 'why') - 0.1) { person(ctx, 'chl_soldier', 380, 960, 220, { k: pop(t - T(9, 'why')) }); person(ctx, 'bol_gen', 1540, 960, 220, { k: pop(t - T(9, 'why') - 0.1), flip: true }); swords(ctx, W / 2, 760, 1.6, pop(t - T(9, 'war')), t); kinetic(ctx, 'A WAR OVER 10¢?', 160, pop(t - T(9, 'war')), 80); }
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(236,212,170,0.55)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function pie(ctx, x, y, r, v, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = '#4A5560'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + v * Math.PI * 2); ctx.closePath(); ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke(); ctx.restore(); }
function b10(ctx, t) {   // nitrate: fertilizer, gunpowder; the richest beds were Peru's; Chile taxes every ton; ≈ half the budget; railways, ports, schools
  const tWo = T(10, 'white') - 0.12, tF = T(10, 'to') - 0.12, tX = T(10, 'after') - 0.12, tH = T(10, 'for', 2) - 0.12, tR = T(10, 'it', 3) - 0.12;
  if (t < tWo) { underground(ctx, t, { crust: clamp((t - T(10, 'crusted')) / 0.8) }); kinetic(ctx, 'NITRATE', 160, pop(t - T(10, 'nitrate')), 110); chip(ctx, 'A WHITE SALT CRUST', W / 2, 420, pop(t - T(10, 'nitrate') - 0.2), { size: 34 }); return; }
  if (t < tF) { const c = cam(-30, 12, 6.8, 560); wmap(ctx, c); const A = [-70.4, -23.6]; [[-1, 51.5], [10, 53.5], [-74, 40.7], [2.3, 48.8]].forEach((b, i) => arrowGeo(ctx, c, A, b, clamp((t - tWo - i * 0.2) / 1.0), C.gold, 7, 0.2));
    chip(ctx, 'THE WHOLE WORLD WANTED IT', W / 2, 80, pop(t - T(10, 'world')), { size: 36 });
    { const k = pop(t - T(10, 'farmers')); if (k > 0) { panel(ctx, 470, 760, 520, 220, k, 'rgba(11,13,18,0.85)', '#7BC67B'); emo(ctx, '🌾', 340, 760, 110, k); txt(ctx, 'FERTILIZER', 560, 760, 40, k); } }
    { const k = pop(t - T(10, 'armies')); if (k > 0) { panel(ctx, 1450, 760, 520, 220, k, 'rgba(11,13,18,0.85)', '#FF8A5A'); emo(ctx, '💥', 1320, 760, 110, k); txt(ctx, 'GUNPOWDER', 1540, 760, 40, k); } } return; }
  if (t < tX) { const c = CPERU; mapB(ctx, c, t, { y1879: 1, lost: 0, lostPeru: clamp((t - T(10, 'took')) / 0.8) });
    const R = rnd(4); for (let i = 0; i < 26; i++) { const p = i < 18 ? [-70.0 + R() * 0.9 - 0.3, -19.4 - R() * 1.9] : [-70.0 + R() * 0.9 - 0.4, -22.0 - R() * 1.8]; const [x, y] = P(c, ...p); emo(ctx, '⚪', x, y, i < 18 ? 34 : 22, pop(t - tF - i * 0.02)); }
    { const [x, y] = P(c, -69.2, -20.0); chip(ctx, "PERU'S SOUTH: THE RICHEST BEDS", x + 250, y, pop(t - T(10, 'richest')), { size: 30, stroke: '#D91023' }); }
    stamp(ctx, 'CHILE TOOK THOSE TOO', 1300, 860, t, T(10, 'took'), { size: 50, rot: -5, bg: WS, color: CHLC }); return; }
  if (t < tH) { sea(ctx, t, 500); ctx.fillStyle = '#CDB48A'; ctx.fillRect(0, 700, W, H - 700); ironclad(ctx, 1650, 640, 0.9, 1, 'chl', t);
    ctx.fillStyle = '#5A3A1E'; ctx.fillRect(0, 760, 1500, 16); for (let i = 0; i < 9; i++) { const x = ((t - tX) * 220 + i * 190) % 1700 - 100; ctx.fillStyle = '#F4F1E6'; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x - 40, 712, 80, 50, 12); ctx.fill(); ctx.stroke(); if (x > 900) styledText(ctx, 'TAXED', x, 690, 22, { fill: '#D7263D', shadow: 0 }); }
    tollBooth(ctx, 900, 760, 2.2, 1); person(ctx, 'chl', 1080, 1000, 220, { k: pop(t - tX) }); coinStack(ctx, 1260, 990, Math.round(3 + (t - tX) * 4), 1, 80); chip(ctx, 'CHILE TAXES EVERY TON', W / 2, 80, pop(t - T(10, 'taxed')), { size: 38 }); return; }
  if (t < tR) { darkBg(ctx); hdr(ctx, "CHILE'S GOVERNMENT INCOME", pop(t - tH)); pie(ctx, 1150, 520, 270, 0.5 * ease(t, T(10, 'half') - 0.5, 0.8), pop(t - tH));
    odometer(ctx, t, T(10, 'half') - 0.4, 0.8, 0, 50, v => '≈' + Math.round(v) + '%', 1150, 520, 90, { fill: '#1A1A1A', stroke: '#FFF' }); chip(ctx, 'NITRATE TAX', 1520, 300, pop(t - T(10, 'half')), { size: 32, stroke: C.gold }); person(ctx, 'chl', 420, 940, 260, { k: pop(t - tH) }); return; }
  parchment(ctx, t, 1); person(ctx, 'chl', W / 2, 960, 260, { k: 1, sq: 0.015 * Math.sin(t * 5) }); [['🚂', 'RAILWAYS', T(10, 'railways'), 520], ['⚓', 'PORTS', T(10, 'ports'), 960], ['🏫', 'SCHOOLS', T(10, 'schools'), 1400]].forEach(([e, l, t0, x]) => { emo(ctx, e, x, 300, 140, pop(t - t0)); chip(ctx, l, x, 430, pop(t - t0 - 0.05), { size: 32 }); }); }
function b11(ctx, t) {   // a German chemist: nitrogen from air; factories; the boom collapses; "if it ended there"; the desert wasn't finished
  const tC = T(11, 'the') - 0.12, tI = T(11, 'if') - 0.12, tF = T(11, 'but') - 0.12;
  if (t < tC) { cutWorld(ctx, 1, 'blueprint', t); person(ctx, 'deu_chem', 600, 960, 280, { k: pop(t - T(11, 'german')) }); chip(ctx, 'A GERMAN CHEMIST · 1909', 600, 420, pop(t - T(11, 'chemist')), { size: 30, stroke: '#FFCE00' });
    for (let i = 0; i < 9; i++) { const u = ((t - T(11, 'pull')) * 0.5 + i / 9) % 1; if (t < T(11, 'pull')) break; const x = lerp(1500, 690, u), y = 680 + Math.sin(i * 2 + u * 6) * 120 * (1 - u); ctx.save(); ctx.globalAlpha = 1 - u * 0.6; ctx.fillStyle = '#7FD8FF'; ctx.strokeStyle = C.ink; ctx.lineWidth = 2; for (const d of [-12, 12]) { ctx.beginPath(); ctx.arc(x + d, y, 12, 0, 7); ctx.fill(); ctx.stroke(); } ctx.restore(); }
    chip(ctx, 'NITROGEN FROM THIN AIR', 1300, 300, pop(t - T(11, 'air')), { size: 34 });
    for (let i = 0; i < 3; i++) factory(ctx, 1180 + i * 220, 900, 2.6, pop(t - T(11, 'factories') - i * 0.12), t); return; }
  if (t < tI) { darkBg(ctx); hdr(ctx, "CHILE'S NITRATE BOOM", pop(t - tC)); const X0 = 300, X1 = 1620, Y0 = 820, pts = [[0, 0.06], [0.15, 0.25], [0.3, 0.42], [0.45, 0.55], [0.6, 0.78], [0.7, 0.95], [0.78, 0.6], [0.85, 0.88], [0.9, 0.98], [0.96, 0.25], [1, 0.3]].map(([u, v]) => [lerp(X0, X1, u), Y0 - v * 520]);
    ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(X0, 280); ctx.lineTo(X0, Y0); ctx.lineTo(X1, Y0); ctx.stroke(); ['1880', '1900', '1920', '1935'].forEach((s, i) => txt(ctx, s, lerp(X0, X1, i / 3), Y0 + 40, 26, 1, '#CCC'));
    const k = clamp((t - tC) / 1.6); lineTo2(ctx, pts, k, k > 0.85 ? '#FF5A5A' : C.gold, 10); if (t > T(11, 'collapsed')) { sarrow(ctx, 1500, 300, 1560, 640, pop(t - T(11, 'collapsed')), '#FF5A5A'); kinetic(ctx, 'COLLAPSED', 200, pop(t - T(11, 'collapsed')), 90, -3, '#FF8A8A'); } return; }
  if (t < tF) { darkBg(ctx); person(ctx, 'bol_sad', W / 2, 940, 260, { k: pop(t - tI) }); note(ctx, 560, 520, 1.1, pop(t - T(11, 'coast')), { icon: '🚪', lab: 'A COAST' }, { rot: -0.05 }); note(ctx, 1360, 520, 1.1, pop(t - T(11, 'boom', 1)), { icon: '💰', lab: 'AN OLD BOOM' }, { rot: 0.05 }); return; }
  underground(ctx, t, { glints: clamp((t - tF) / 0.8) }); dim(ctx, 0.35); kinetic(ctx, '…NOT FINISHED', 160, pop(t - T(11, 'finished')), 90); }
function b12(ctx, t) {   // copper: Chuquicamata 1915; Calama, where Abaroa died; the Guggenheims; unanimous 1971; two Empire States deep; the region ≈ half; Chile #1
  const tCh = T(12, 'in') - 0.12, tG = T(12, 'an') - 0.12, tV = T(12, 'in', 1) - 0.12, tP = T(12, 'today') - 0.12, tRg = T(12, 'the', 4) - 0.12, tW = T(12, 'and', 0) - 0.12;
  if (t < tCh) { underground(ctx, t, {}); silhouette(ctx, veins, clamp((t - T(12, 'copper')) / 0.4)); if (t > T(12, 'copper')) kinetic(ctx, 'COPPER', 160, pop(t - T(12, 'copper')), 130, -3, '#FFB066'); return; }
  if (t < tV) { const c = CCH; mapB(ctx, c, t, { lost: 1, y1879: 1 }); const [px, py] = P(c, ...LL.chuqui), [cx, cy] = P(c, ...LL.calama); pitIcon(ctx, px, py, 2.2, pop(t - T(12, 'chuquicamata') + 0.2)); chip(ctx, 'CHUQUICAMATA · 1915', px, py - 100, pop(t - T(12, 'fifteen')), { size: 32, stroke: COPPER });
    town(ctx, cx, cy, 2.2, pop(t - T(12, 'town'))); chip(ctx, t > T(12, 'calama') ? 'CALAMA' : 'BOLIVIAN UNTIL 1879', cx, cy + 70, pop(t - T(12, 'town')), { size: 30, stroke: BOLC });
    if (t > T(12, 'abaroa') - 0.1) { person(ctx, 'bol_abaroa', cx - 330, cy + 290, 170, { k: pop(t - T(12, 'abaroa')) }); chip(ctx, 'WHERE ABAROA DIED', cx - 330, cy - 20, pop(t - T(12, 'died')), { size: 26 }); }
    if (t > tG) { panel(ctx, 1470, 300, 640, 170, pop(t - tG), 'rgba(11,13,18,0.88)', C.gold); rectFlag(ctx, 'usa', 1250, 300, 110, pop(t - T(12, 'american'))); txt(ctx, 'THE GUGGENHEIMS', 1530, 275, 34, pop(t - T(12, 'guggenheims'))); txt(ctx, 'OF NEW YORK', 1530, 325, 26, pop(t - T(12, 'york')), '#DDD'); }
    return; }
  if (t < tP) { parchment(ctx, t, 1); hdr(ctx, "CHILE'S CONGRESS · 1971", pop(t - tV), { stroke: CHLC }); for (let i = 0; i < 40; i++) { const x = 360 + (i % 10) * 135, y = 330 + Math.floor(i / 10) * 120; emo(ctx, '👤', x, y, 60, pop(t - T(12, 'voted') - i * 0.015)); if (t > T(12, 'vote') + i * 0.012) styledText(ctx, '✓', x + 32, y - 30, 40, { fill: '#1E9E57', shadow: 0 }); }
    stamp(ctx, 'UNANIMOUS', W / 2, 840, t, T(12, 'unanimous'), { size: 84, rot: -5, bg: WS, color: '#1E9E57' }); return; }
  if (t < tRg) { pitX(ctx, t, { esb: t - T(12, 'two') + 0.2 }); hdr(ctx, 'CHUQUICAMATA TODAY', pop(t - tP)); odometer(ctx, t, T(12, 'deep') - 0.3, 0.8, 0, 2790, v => Math.round(v).toLocaleString('en-US') + ' FT DEEP', 1560, 560, 54); txt(ctx, '(850 M)', 1560, 630, 30, pop(t - T(12, 'deep') + 0.3)); chip(ctx, '2 × EMPIRE STATE BUILDING', 520, 560, pop(t - T(12, 'empire')), { size: 28 }); return; }
  if (t < tW) { const c = CREG; mapB(ctx, c, t, { lost: 1, region: 1, oldline: clamp((t - tRg) / 1.2) }); MINES.forEach((p, i) => { const [x, y] = P(c, ...p); pitIcon(ctx, x, y, 0.75, pop(t - T(12, 'digs') - i * 0.06)); });
    mapLabel(ctx, c, -69.3, -24.6, 'ANTOFAGASTA REGION', 34, pop(t - tRg)); { const [x, y] = P(c, -67.2, B24); chip(ctx, 'OLD BORDER', x + 70, y, pop(t - tRg - 0.4), { size: 22 }); }
    panel(ctx, 1500, 760, 560, 200, pop(t - T(12, 'half')), 'rgba(11,13,18,0.88)', COPPER); pie(ctx, 1330, 760, 70, 0.5, pop(t - T(12, 'half'))); txt(ctx, "≈ ½ OF CHILE'S", 1580, 730, 34, pop(t - T(12, 'half'))); txt(ctx, 'COPPER', 1580, 785, 34, pop(t - T(12, 'half')), COPPER); return; }
  const c = WORLD; wmap(ctx, c, { dim: 0.4 }); fillW(ctx, c, 'chl', COPPER, 0.95, '#FFD2A6'); const [x, y] = P(c, -71, -30); emo(ctx, '🥇', x + 120, y - 40, 120, pop(t - T(12, 'biggest'))); chip(ctx, '#1 COPPER PRODUCER ON EARTH', x + 470, y + 80, pop(t - T(12, 'producer')), { size: 36, stroke: COPPER }); }
function b13(ctx, t) {   // the region: 2% of people, 13% of the economy; Abaroa's great-grandson; their copper mines in the same desert
  const tG = T(13, 'and', 1) - 0.12, tM = T(13, 'their') - 0.12;
  if (t < tG) { darkBg(ctx); hdr(ctx, 'THE REGION · SHARE OF CHILE', pop(t - BS(13))); const base = 820;
    bar(ctx, 700, base, 220, 560, 2 / 13, '#9ED5EA', '', clamp((t - T(13, 'two')) / 0.6)); bar(ctx, 1220, base, 220, 560, 1, COPPER, '', clamp((t - T(13, 'thirteen')) / 0.8));
    odometer(ctx, t, T(13, 'two'), 0.6, 0, 2, v => Math.round(v) + '%', 700, base - 160, 70); odometer(ctx, t, T(13, 'thirteen'), 0.8, 0, 13, v => Math.round(v) + '%', 1220, base - 620, 70);
    txt(ctx, 'PEOPLE', 700, base + 50, 34, pop(t - T(13, 'people'))); txt(ctx, 'ECONOMY', 1220, base + 50, 34, pop(t - T(13, 'economy'))); return; }
  if (t < tM) { parchment(ctx, t, 1); person(ctx, 'bol_abaroa', 520, 900, 230, { k: pop(t - tG) }); chip(ctx, 'ABAROA', 520, 440, pop(t - tG), { size: 30, stroke: BOLC }); arrowPath(ctx, [[700, 650], [1000, 600], [1220, 650]], clamp((t - T(13, 'great')) / 0.8), '#7A5A3A', 8); chip(ctx, '…GREAT-GRANDSON', 960, 520, pop(t - T(13, 'grandson')), { size: 30 });
    person(ctx, 'chl', 1420, 900, 230, { k: pop(t - T(13, 'grandson')) }); coinStack(ctx, 1640, 900, Math.round(clamp((t - T(13, 'richest')) / 0.8) * 22), 1, 100); chip(ctx, "ONE OF CHILE'S RICHEST FAMILIES", 1420, 300, pop(t - T(13, 'richest')), { size: 32, stroke: C.gold }); return; }
  const c = CREG; mapB(ctx, c, t, { lost: 1, y1879: 1, glow: 0.6 }); [[-69.07, -22.95], [-69.6, -22.6], [-69.34, -22.88]].forEach((p, i) => { const [x, y] = P(c, ...p); pitIcon(ctx, x, y, 1.2, pop(t - T(13, 'mining') - i * 0.1)); }); chip(ctx, 'THEIR COPPER MINES', W / 2, 80, pop(t - T(13, 'copper')), { size: 36, stroke: COPPER }); }
function b14(ctx, t) {   // the salt flat next door; San Pedro, Abaroa's birthplace, Bolivian too; all Chile's lithium; phones; #2 producer
  const tL = T(14, 'today') - 0.12, tPh = T(14, 'it\'s') - 0.12;
  if (t < tL) { const c = CSAL; mapB(ctx, c, t, { lost: 1, y1879: 1, glow: win(t, T(14, 'bolivian'), tL, 0.3, 0.2) }); polyW(ctx, c, SALAR, '#F4F6F8', 0.95 * pop(t - T(14, 'salt')), '#9AB', 3); mapLabel(ctx, c, -68.25, -23.5, 'SALAR DE ATACAMA', 28, pop(t - T(14, 'flat')));
    const [sx, sy] = P(c, ...LL.sanpedro); town(ctx, sx, sy, 1.8, pop(t - T(14, 'village'))); chip(ctx, 'SAN PEDRO DE ATACAMA', sx, sy - 70, pop(t - T(14, 'san')), { size: 28 }); if (t > T(14, 'born')) { person(ctx, 'bol_abaroa', sx - 300, sy + 300, 150, { k: pop(t - T(14, 'born')) }); chip(ctx, "ABAROA'S BIRTHPLACE", sx - 300, sy - 10, pop(t - T(14, 'born') - 0.1), { size: 24, stroke: BOLC }); }
    stamp(ctx, 'BOLIVIAN UNTIL 1879', 1400, 840, t, T(14, 'bolivian'), { size: 50, rot: -5, bg: WS, color: '#5A3A1E' }); return; }
  salarScene(ctx, t); for (let i = 0; i < 6; i++) { const x = 200 + i * 270, y = 760; ctx.fillStyle = ['#3FD0C9', '#7FE3D4', '#B8F0E2', '#3FD0C9', '#5AC8E0', '#9BE6D8'][i]; ctx.strokeStyle = '#FFF'; ctx.lineWidth = 6; ctx.fillRect(x - 110, y - 50, 220, 100); ctx.strokeRect(x - 110, y - 50, 220, 100); }
  chip(ctx, "100% OF CHILE'S LITHIUM", W / 2, 120, pop(t - T(14, 'gram')), { size: 40, stroke: '#3FD0C9' }); emo(ctx, '🔋', 520, 400, 140, pop(t - T(14, 'lithium')));
  if (t > tPh) { emo(ctx, '📱', 1000, 400, 140, pop(t - T(14, 'phone'))); emo(ctx, '🥈', 1450, 400, 140, pop(t - T(14, 'second'))); chip(ctx, '#2 LITHIUM PRODUCER', 1450, 540, pop(t - T(14, 'biggest')), { size: 30 }); } }
function b15(ctx, t) {   // 1975: a corridor along the Peruvian border, in a swap; Peru must agree; Peru: share Arica three ways; Chile says no; ties cut 1978
  const t75 = T(15, 'and') - 0.12, tCut = T(15, 'by', 1) - 0.12;
  if (t < t75) { plaza(ctx, t); person(ctx, 'bol_dip', 760, 960, 260, { k: pop(t - BS(15)) }); bubble(ctx, 1200, 360, '🌊', 120, [-150, 110], pop(t - T(15, 'coast'))); return; }
  if (t < tCut) { const c = CRAIL; mapB(ctx, c, t, { lost: 1 }); const C2 = scr(c, CORR), kC = clamp((t - T(15, 'corridor') + 0.2) / 1.0); ctx.save(); ctx.shadowColor = '#FFE68A'; ctx.shadowBlur = 20; lineTo2(ctx, C2, kC, '#FFE27A', 22); ctx.restore();
    chip(ctx, '1975', 150, 80, pop(t - T(15, 'nineteen')), { size: 44, stroke: BOLC }); const [ax, ay] = P(c, ...LL.arica); town(ctx, ax + 30, ay, 1.6, 1); chip(ctx, 'ARICA', ax + 30, ay + 60, 1, { size: 26 });
    if (t > T(15, 'exchange') - 0.1) { const [x, y] = P(c, -68.9, -18.2); ctx.save(); ctx.globalAlpha = pop(t - T(15, 'exchange')); ctx.fillStyle = 'rgba(242,194,48,0.6)'; ctx.strokeStyle = '#FFF'; ctx.lineWidth = 3; ctx.setLineDash([8, 6]); ctx.fillRect(x - 60, y - 40, 120, 80); ctx.strokeRect(x - 60, y - 40, 120, 80); ctx.restore(); chip(ctx, '⇄ SWAP', x, y + 70, pop(t - T(15, 'exchange')), { size: 26 }); }
    if (t > T(15, 'peru\'s') - 0.1) { ctx.save(); latClip(ctx, c, null, -18.6); fillW(ctx, c, 'chl', PERC2, 0.45 * pop(t - T(15, 'peru\'s')), '#D91023'); ctx.restore(); stamp(ctx, 'PERU MUST AGREE', 1400, 300, t, T(15, 'agree'), { size: 54, rot: -5, bg: WS, color: '#D91023', until: T(15, 'share') }); }
    if (t > T(15, 'share') - 0.1) { ['chl', 'per', 'bol'].forEach((iso, i) => flagPin(ctx, iso, ax - 90 + i * 90 + 30, ay - 90, 28, pop(t - T(15, 'share') - i * 0.1))); chip(ctx, 'SHARE ARICA, 3 WAYS?', 1400, 300, pop(t - T(15, 'arica')), { size: 34, stroke: '#D91023' }); }
    if (t > T(15, 'no')) { redX(ctx, 1400, 300, 200, clamp((t - T(15, 'no')) / 0.4)); } return; }
  darkBg(ctx); person(ctx, 'chl', 520, 920, 240, { k: 1 }); person(ctx, 'bol_dip', 1400, 920, 240, { k: 1, flip: true }); emo(ctx, '🔗', W / 2, 560, 150, popOut(T(15, 'cut') - t + 0.1)); if (t > T(15, 'cut')) emo(ctx, '💔', W / 2, 560, 150, pop(t - T(15, 'cut'))); stamp(ctx, 'TIES CUT · 1978', W / 2, 260, t, T(15, 'ties'), { size: 70, rot: -5, bg: WS }); }
function b16(ctx, t) {   // the World Court: 2013 → 2018, No, 12–3; the navy still patrols a lake
  const tR = T(16, 'remember') - 0.12;
  if (t < tR) { court(ctx, t, { vote: t - T(16, 'twelve') }); person(ctx, 'bol_dip', 420, 960, 230, { k: pop(t - BS(16)) }); person(ctx, 'chl', 1500, 960, 230, { k: pop(t - BS(16) - 0.1) });
    chip(ctx, t < T(16, 'in', 1) ? 'WORLD COURT · 2013' : 'THE RULING · 2018', W / 2, 640, pop(t - T(16, 'court')), { size: 34 }); bubble(ctx, 560, 560, 'NEGOTIATE!', 38, [-60, 90], win(t, T(16, 'negotiate') - 0.3, T(16, 'in', 1)));
    stamp(ctx, 'NO', W / 2, 820, t, T(16, 'no'), { size: 110, rot: -6, bg: WS }); if (t > T(16, 'twelve')) kinetic(ctx, '12 – 3', 300, pop(t - T(16, 'twelve')), 110); return; }
  lakeScene(ctx, t); navyBoat(ctx, 860, 720, 2.2, 1, t); person(ctx, 'bol_sailor', 1070, 704, 150, { k: 1 }); chip(ctx, 'LAKE TITICACA', W / 2, 90, pop(t - T(16, 'lake')), { size: 40, stroke: '#9ED5EA' }); kinetic(ctx, 'REMEMBER?', 250, pop(t - tR), 90); }
function board(ctx, t, o) {   // the final evidence board
  cork(ctx); const C0 = [960, 520], S = [[330, 330], [1590, 330], [330, 760], [1590, 760], [960, 820]], F = [F_BEACH, F_DOOR, F_TAX, F_GROUND, F_SALT];
  note(ctx, C0[0], C0[1], 1.1, 1, F_1879, {}); F.forEach((f, i) => { const r = t - o.times[i], on = i === 0 ? 1 : clamp(r / 0.35); if (i > 0) string(ctx, C0, S[i], clamp(r / 0.4)); note(ctx, S[i][0], S[i][1], i === 4 ? 0.82 : 1, 1, f, { flip: on, glow: i > 0 && r > 0 && r < 1.5 ? 1 - r / 1.5 : 0, x: i === 0 ? clamp((t - o.beachX) / 0.4) : 0, rot: [-0.05, 0.05, 0.04, -0.04, 0][i] }); }); }
function b17(ctx, t) {   // so what did Bolivia lose? not a beach; a door; a share of the tax desert; the copper ground; the salt flat; Chile's own choices; Bolivia's own lithium
  const tU = T(17, 'and', 2) - 0.12;
  if (t < tU) { board(ctx, t, { beachX: T(17, 'beach'), times: [0, T(17, 'door'), T(17, 'tax'), T(17, 'ground'), T(17, 'salt')] }); chip(ctx, 'WHAT BOLIVIA LOST', W / 2, 80, pop(t - BS(17)), { size: 40, stroke: C.gold });
    stamp(ctx, "CHILE'S OWN CHOICES BUILT THE REST", W / 2, 215, t, T(17, 'choices'), { size: 40, rot: -3, bg: WS, color: '#1E9E57' }); return; }
  salarScene(ctx, t); person(ctx, 'bol_sailor', 700, 960, 250, { k: pop(t - tU) }); chip(ctx, 'SALAR DE UYUNI · BOLIVIA', W / 2, 110, pop(t - tU), { size: 38, stroke: BOLC }); emo(ctx, '🔋', 1250, 560, 170, pop(t - T(17, 'lithium'))); chip(ctx, "ONE OF EARTH'S BIGGEST LITHIUM DEPOSITS", W / 2, 820, pop(t - T(17, 'deposits')), { size: 32 }); }
function b18(ctx, t) {   // the answer: where you sit, what's under your feet, what you do with both; Bolivia lost the first two; every March 23rd…; this is what they're marching for
  const tM = T(18, 'but') - 0.12, tF = T(18, 'this') - 0.15;
  if (t < tM) { darkBg(ctx, '#0E2A20', '#1C4A36'); kinetic(ctx, 'WHY ARE SOME COUNTRIES RICH?', 150, pop(t - BS(18)), 70);
    [['📍', 'WHERE YOU SIT', T(18, 'where')], ['⛏️', "WHAT'S UNDER YOUR FEET", T(18, 'under')], ['🛠️', 'WHAT YOU DO WITH BOTH', T(18, 'do')]].forEach(([e, l, t0], i) => { const x = 380 + i * 580; emo(ctx, e, x, 470, 170, pop(t - t0)); chip(ctx, l, x, 640, pop(t - t0 - 0.05), { size: 30, stroke: C.yellow }); if (i < 2 && t > T(18, 'first')) redX(ctx, x, 470, 200, clamp((t - T(18, 'first') - i * 0.2) / 0.4));
      if (i === 2 && t > T(18, 'third')) ring(ctx, x, 470, 140, t, C.gold); });
    if (t > T(18, 'lost') - 0.1) chip(ctx, 'BOLIVIA LOST THESE IN ONE WAR', 670, 790, pop(t - T(18, 'lost')), { size: 30, stroke: '#FF5A5A' }); if (t > T(18, 'still') - 0.1) chip(ctx, 'STILL UP TO BOLIVIA', 1540, 790, pop(t - T(18, 'still')), { size: 30, stroke: C.gold }); return; }
  if (t < tF) { plaza(ctx, t); for (let i = 0; i < 7; i++) person(ctx, 'bol_march', -180 + (t - tM) * 120 + i * 240, 960, 200, { k: pop(t - tM - i * 0.06), sq: 0.03 * Math.sin(t * 8 + i) }); chip(ctx, 'EVERY MARCH 23 · DAY OF THE SEA', W / 2, 90, pop(t - T(18, 'march')), { size: 38, stroke: BOLC }); return; }
  const c = camMix(CMAPW, CLIT, ease(t, tF, 2.0)); mapB(ctx, c, t, { lost: 1, y1879: 1, glow: 1 }); coastGlow(ctx, c, 1, t);
  [['🚪', LL.antof, -60, 0], ['💰', [-69.6, -22.3], 0, 0], ['⛏️', LL.chuqui, 0, 0], ['🔋', [-68.25, -23.5], 0, 0]].forEach(([e, p, dx], i) => { const [x, y] = P(c, ...p); emo(ctx, e, x + dx, y, 64, pop(t - tF - 0.4 - i * 0.2)); }); }

// ------------------------------------------------------------------ assembly
const END = T(18, 'for', 1) + 0.7;
function scene(ctx, t) {
  const S = [b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15, b16, b17, b18]; let i = 17; for (let j = 1; j < 18; j++) if (t < BS(j + 1)) { i = j - 1; break; }
  S[i](ctx, t); tracker(ctx, t);
  const cuts = []; for (let j = 2; j <= 18; j++) cuts.push(BS(j));
  [[1, 'and'], [1, 'today'], [1, 'same'], [4, 'looks'], [4, 'so'], [5, 'bolivia\'s', 1], [5, 'and'], [5, 'so'], [6, 'about'], [6, 'bolivia', 0], [6, 'he', 2], [7, 'warships'], [7, 'then'], [7, 'bolivia', 1], [8, 'bolivia\'s'], [8, 'by'], [9, 'in'], [9, 'it', 1], [9, 'which'],
    [10, 'white'], [10, 'to'], [10, 'after'], [10, 'for', 2], [10, 'it', 3], [11, 'the'], [11, 'if'], [11, 'but'], [12, 'in'], [12, 'in', 1], [12, 'today'], [12, 'the', 4], [12, 'and', 0], [13, 'and', 1], [13, 'their'], [14, 'today'], [15, 'and'], [15, 'by', 1], [16, 'remember'], [17, 'and', 2], [18, 'but'], [18, 'this']].forEach(([b, w, n]) => cuts.push(T(b, w, n || 0) - 0.13));
  for (const tc of cuts) { const d = t - tc; if (d > -0.12 && d < 0.12) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(d) / 0.12; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  flash(ctx, clamp((t - T(1, 'ocean')) / 0.3)); flash(ctx, clamp((t - T(12, 'copper')) / 0.3), '#FFB066');
  if (t > END) { const kc = clamp((t - END) / 0.4); dim(ctx, 0.9 * kc); if (t > END + 0.4) darkBg(ctx); title(ctx, 'WHY ARE SOME COUNTRIES RICH?', 300, pop(t - END - 0.05), 92);
    chip(ctx, 'SUBSCRIBE · EVERY BORDER HAS A STORY', W / 2, 760, pop(t - END - 0.6), { size: 34 }); atlasSeal(ctx, W / 2, 130, pop(t - END - 0.8));
    [['chl', 330], ['bol_abaroa', 600], ['per_grau', 870], ['bol_sailor', 1140], ['deu_chem', 1410], ['bol_gen', 1660]].forEach(([nm, x], i) => person(ctx, nm, x, 1060, 140, { k: pop(t - END - 0.3 - i * 0.08), sq: 0.015 * Math.sin(t * 5 + i) })); }
}
const QUESTION = 'WHICH LOSS HURT BOLIVIA MOST? 👇';
function thumb(ctx) {   // thumbnail: Chile vs Bolivia on the map, the lost coast glowing, 2–3 big words
  const c = cam(-66.8, -20.6, 70, 560); mapB(ctx, c, 0, { lost: 1, y1879: 1, glow: 1 }); coastGlow(ctx, c, 1, 0.3); fillW(ctx, c, 'antof', '#FFE68A', 0.35, '#FFF3B0');
  const g = ctx.createLinearGradient(0, 0, 1100, 0); g.addColorStop(0, 'rgba(5,15,20,0.8)'); g.addColorStop(1, 'rgba(5,15,20,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1100, H);
  const big = (s, y, fill) => { ctx.save(); ctx.font = '800 210px "Anton", sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowOffsetX = 8; ctx.shadowOffsetY = 12; ctx.shadowBlur = 10; ctx.strokeStyle = '#0B0D14'; ctx.lineWidth = 26; ctx.strokeText(s, 70, y); ctx.shadowColor = 'transparent'; ctx.fillStyle = fill; ctx.fillText(s, 70, y); ctx.restore(); };
  big('4× RICHER', 330, '#FFFFFF'); big('WHY?', 560, '#F7C23E');
  person(ctx, 'chl', 1180, 960, 300, { k: 1 }); coinStack(ctx, 1400, 1040, 24, 1, 110); person(ctx, 'bol_sad', 1650, 960, 300, { k: 1 }); coinStack(ctx, 1850, 1040, 5, 1, 110);
  const [x, y] = P(c, ...LL.antof); emo(ctx, '⛏️', x + 30, y - 120, 110, 1); }
function drawText2(ctx, t) { drawText(ctx, t); }
function renderAt(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  if (t >= 900) { thumb(ctx); return; }
  scene(ctx, t); vignette(ctx); if (t < END) drawText2(ctx, t);
  if (t > END + 0.2) { styledText(ctx, QUESTION, W / 2, 540, 64, { k: pop(t - END - 0.2), fill: C.yellow, stroke: C.goldDark, rot: -2, maxW: 1700 }); ['🚪 THE DOOR', '💰 THE TAX', '⛏️ THE COPPER', '🔋 THE LITHIUM'].forEach((s, i) => chip(ctx, s, 390 + i * 380, 650, pop(t - END - 0.4 - i * 0.08), { size: 30 })); }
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
