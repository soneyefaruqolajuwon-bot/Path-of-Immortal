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
// ================================================================== Where did the slave ships really go? (16:9, 18 beats)
// Tone: serious and restrained. Captives are never cartoon characters: they are quiet silhouettes and numbers.
Object.assign(ISO_FLAG, {
  prt: (g, x, y, w, h) => { g.fillStyle = '#DA291C'; g.fillRect(x, y, w, h); g.fillStyle = '#046A38'; g.fillRect(x, y, w * 0.4, h); g.fillStyle = '#FFE900'; g.beginPath(); g.arc(x + w * 0.4, y + h / 2, h * 0.2, 0, 7); g.fill(); },
  bra: (g, x, y, w, h) => { g.fillStyle = '#009C3B'; g.fillRect(x, y, w, h); g.fillStyle = '#FFDF00'; g.beginPath(); g.moveTo(x + w * 0.08, y + h / 2); g.lineTo(x + w / 2, y + h * 0.1); g.lineTo(x + w * 0.92, y + h / 2); g.lineTo(x + w / 2, y + h * 0.9); g.fill(); g.fillStyle = '#002776'; g.beginPath(); g.arc(x + w / 2, y + h / 2, h * 0.22, 0, 7); g.fill(); },
});
const LL = { mobile: [-88.04, 30.69], ouidah: [2.08, 6.36], salvador: [-38.5, -12.97], jamaica: [-77.3, 18.1], charleston: [-79.93, 32.78], lisbon: [-9.14, 38.72],
  liverpool: [-2.98, 53.4], stome: [6.6, 0.3], kongo: [14.5, -5.5], benin: [5.6, 6.3], virginia: [-78.6, 37.5], maryland: [-76.7, 39.0], alabama: [-86.8, 32.6],
  mississippi: [-89.7, 32.7], louisiana: [-91.9, 31.0], africa: [5.5, 4.5], angola: [12.5, -8.8] };
const FIRE = '#FF7A1A', EMBER = '#FFB347', BLOOD = '#C8432B', SUGAR = '#F4EBD0', ATL = cam(-36, 9, 12.2, 470), ATLW = cam(-36, 16, 10.2, 520);
const GULF = cam(6.5, 2.5, 62, 500), USE = cam(-84, 34.6, 66, 520), USW = cam(-90, 36, 22, 480);

// ---------------------------------------------------------------- night river, schooner, fire
function nightRiver(ctx, t, o = {}) {
  const fire = clamp(o.fire || 0), hz = o.hz || 640, dawn = clamp(o.dawn || 0);
  let g = ctx.createLinearGradient(0, 0, 0, hz);
  g.addColorStop(0, mixCol('#070B16', '#2A3B5A', dawn)); g.addColorStop(0.7, mixCol(mixCol('#16233A', '#3A1A14', fire), '#C98A6A', dawn)); g.addColorStop(1, mixCol(mixCol('#283A52', '#7A2A12', fire), '#F2C48A', dawn));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, hz);
  if (dawn < 0.5) { const r = rnd(5); ctx.fillStyle = 'rgba(255,255,255,0.7)'; for (let i = 0; i < 90; i++) { const x = r() * W, y = r() * hz * 0.6, s = 1 + r() * 2; ctx.globalAlpha = (0.3 + 0.5 * Math.sin(t * 2 + i)) * (1 - fire * 0.7) * (1 - dawn * 2); ctx.fillRect(x, y, s, s); } ctx.globalAlpha = 1; }
  g = ctx.createLinearGradient(0, hz, 0, H); g.addColorStop(0, mixCol(mixCol('#0A121C', '#2A140C', fire), '#6A5A52', dawn)); g.addColorStop(1, '#03060A'); ctx.fillStyle = g; ctx.fillRect(0, hz, W, H - hz);
  // tree line with hanging moss
  const r = rnd(11); ctx.fillStyle = mixCol('#04060A', '#1C1A1E', dawn);
  ctx.beginPath(); ctx.moveTo(0, hz); for (let x = 0; x <= W + 40; x += 40) { const h = 30 + r() * 60 + (r() < 0.2 ? 60 : 0); ctx.quadraticCurveTo(x - 20, hz - h - 20, x, hz - h * 0.6); } ctx.lineTo(W, hz); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = mixCol('#04060A', '#1C1A1E', dawn); ctx.lineWidth = 2; for (let i = 0; i < 60; i++) { const x = r() * W, y = hz - 40 - r() * 50; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 4 + Math.sin(t + i) * 3, y + 20, x + 2, y + 30 + r() * 30); ctx.stroke(); }
  // water shimmer
  ctx.save(); ctx.globalAlpha = 0.35; ctx.strokeStyle = fire > 0.05 ? '#FF9A4A' : '#4A6A8A'; ctx.lineWidth = 2;
  for (let i = 0; i < 26; i++) { const y = hz + 14 + i * 16, x0 = (o.fx || W / 2) - 260 + Math.sin(i * 1.7 + t * 1.5) * 40; ctx.globalAlpha = (0.15 + 0.5 * fire) * (1 - i / 30); ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + 520 - i * 8, y); ctx.stroke(); }
  ctx.restore(); return hz;
}
function flames(ctx, cx, base, w, h, t, k, seed = 1) {
  if (k <= 0) return; const r = rnd(seed); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const glow = ctx.createRadialGradient(cx, base - h * 0.35 * k, 10, cx, base - h * 0.3 * k, Math.max(w, h) * 1.1 * k);
  glow.addColorStop(0, 'rgba(255,140,40,0.55)'); glow.addColorStop(1, 'rgba(255,80,20,0)'); ctx.fillStyle = glow; ctx.fillRect(cx - w * 2, base - h * 2, w * 4, h * 2.6);
  const n = Math.max(4, Math.round(w / 60));
  for (const [col, hs, ws] of [['rgba(200,40,10,0.85)', 1, 1], ['rgba(255,110,20,0.85)', 0.78, 0.75], ['rgba(255,190,60,0.9)', 0.55, 0.55], ['rgba(255,245,200,0.9)', 0.3, 0.32]]) {
    for (let i = 0; i < n; i++) {
      const mid = 1 - Math.abs((i + 0.5) / n - 0.5) * 1.1, x = cx - w / 2 + (i + 0.5) * w / n + (r() - 0.5) * 30, hh = h * k * hs * (0.35 + 0.65 * r()) * (0.55 + 0.6 * mid) * (0.82 + 0.18 * Math.sin(t * (6 + r() * 5) + i)), ww = (w / n) * 1.05 * ws;
      const sway = Math.sin(t * 5 + i * 1.3) * ww * 0.5;
      ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - ww, base); ctx.bezierCurveTo(x - ww * 1.25, base - hh * 0.45, x - ww * 0.2 + sway * 0.5, base - hh * 0.7, x + sway, base - hh); ctx.bezierCurveTo(x + ww * 0.2 + sway * 0.5, base - hh * 0.7, x + ww * 1.25, base - hh * 0.45, x + ww, base); ctx.closePath(); ctx.fill();
    }
  }
  ctx.restore();
}
function embers(ctx, cx, base, w, t, k, n = 50) { if (k <= 0) return; const r = rnd(9); ctx.save(); for (let i = 0; i < n; i++) { const sp = 60 + r() * 120, ph = r(), u = (t * sp / 600 + ph) % 1; const x = cx + (r() - 0.5) * w + Math.sin(t * 2 + i) * 30 * u, y = base - u * 520; ctx.globalAlpha = k * (1 - u); ctx.fillStyle = r() < 0.5 ? '#FFD27A' : '#FF8A3A'; ctx.beginPath(); ctx.arc(x, y, 2 + r() * 3, 0, 7); ctx.fill(); } ctx.restore(); }
function schooner(ctx, x, y, s, t, o = {}) {   // dark silhouette of a two-masted schooner, waterline at y
  const k = o.k === undefined ? 1 : o.k; if (k <= 0) return; ctx.save(); ctx.translate(x, y + Math.sin(t * 1.4) * 2 * s); ctx.scale(s, s); ctx.globalAlpha = k;
  const col = o.col || '#06070A', rim = o.rim || 0;
  ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-330, -40); ctx.lineTo(260, -44); ctx.lineTo(340, -86); ctx.lineTo(300, 0); ctx.lineTo(-300, 4); ctx.lineTo(-350, -30); ctx.closePath(); ctx.fill();
  ctx.lineWidth = 12; for (const [mx, top] of [[-110, -470], [110, -440]]) { ctx.beginPath(); ctx.moveTo(mx, -40); ctx.lineTo(mx, top); ctx.stroke(); }
  ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-110, -400); ctx.lineTo(-260, -360); ctx.moveTo(-110, -110); ctx.lineTo(-300, -110); ctx.moveTo(110, -380); ctx.lineTo(-30, -340); ctx.moveTo(110, -110); ctx.lineTo(-60, -110); ctx.moveTo(300, -60); ctx.lineTo(470, -150); ctx.stroke();
  ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-110, -470); ctx.lineTo(-330, -42); ctx.moveTo(-110, -470); ctx.lineTo(110, -440); ctx.lineTo(465, -148); ctx.moveTo(110, -440); ctx.lineTo(260, -46); ctx.stroke();
  const sails = clamp(1 - (o.burn || 0) * 1.3); if (sails > 0) { ctx.globalAlpha = k * sails; ctx.fillStyle = o.sail || '#0B0D12';
    for (const [mx, top] of [[-110, -400], [110, -380]]) { ctx.beginPath(); ctx.moveTo(mx - 6, top); ctx.lineTo(mx - 150, top + 40); ctx.lineTo(mx - 170, -118); ctx.lineTo(mx - 6, -118); ctx.closePath(); ctx.fill(); } ctx.globalAlpha = k; }
  if (rim > 0) { ctx.globalAlpha = k * rim; ctx.strokeStyle = '#FF9A4A'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-330, -40); ctx.lineTo(260, -44); ctx.lineTo(340, -86); ctx.stroke(); }
  ctx.restore();
  if (o.burn > 0) { flames(ctx, x - 20 * s, y - 40 * s, 560 * s, 420 * s, t, clamp(o.burn), 3); embers(ctx, x, y - 80 * s, 600 * s, t, clamp(o.burn), 70); }
}
function figureSil(ctx, x, y, h, o = {}) {   // a quiet human silhouette (feet at y), optional top hat / torch arm
  const k = o.k === undefined ? 1 : o.k; if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(h / 200 * k, h / 200 * k); if (o.flip) ctx.scale(-1, 1);
  ctx.fillStyle = o.col || '#05060A'; ctx.globalAlpha = o.alpha === undefined ? 1 : o.alpha;
  ctx.beginPath(); ctx.arc(0, -170, 22, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-30, -142); ctx.quadraticCurveTo(-40, -70, -26, 0); ctx.lineTo(26, 0); ctx.quadraticCurveTo(40, -70, 30, -142); ctx.closePath(); ctx.fill();
  if (o.hat) { ctx.fillRect(-28, -196, 56, 8); ctx.fillRect(-17, -236, 34, 42); }
  if (o.child) { }
  if (o.torch !== undefined) { ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(18, -130); ctx.lineTo(70, -170); ctx.stroke(); ctx.lineWidth = 7; ctx.strokeStyle = '#3A2414'; ctx.beginPath(); ctx.moveTo(66, -166); ctx.lineTo(92, -200); ctx.stroke(); }
  if (o.rim) { ctx.globalAlpha = o.rim; ctx.strokeStyle = o.rimCol || '#FF9A4A'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, -170, 22, -1.6, 0.6); ctx.stroke(); ctx.beginPath(); ctx.moveTo(30, -142); ctx.quadraticCurveTo(40, -70, 26, 0); ctx.stroke(); }
  ctx.restore();
  if (o.torch !== undefined && o.torch > 0) { const s = h / 200 * k, fx = x + (o.flip ? -92 : 92) * s, fy = y - 204 * s; flames(ctx, fx, fy, 34 * s, 70 * s, (o.t || 0), o.torch, 7); }
}
function crowd(ctx, x, y, cols, rows, gap, h, k, o = {}) {   // rows of small silhouettes standing for people (never cartoons)
  if (k <= 0) return; const n = cols * rows, shown = Math.round(n * clamp(k)); let i = 0;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { if (i++ >= shown) return; const a = o.fade ? clamp(1 - (o.fade - (n - i) / n) * 3) : 1; figureSil(ctx, x + c * gap + (r % 2) * gap * 0.5, y + r * gap * 0.9, h, { col: o.col || '#E9E2D2', alpha: (o.alpha || 0.9) * a }); }
}
// ---------------------------------------------------------------- map helpers
function atlMap(ctx, c, o = {}) { const land = wmap(ctx, c); dim(ctx, o.dim === undefined ? 0.28 : o.dim); return land; }
function qpts(c, a, ctrl, b, n = 48) { const A = P(c, ...a), Cc = P(c, ...ctrl), B = P(c, ...b); const out = []; for (let i = 0; i <= n; i++) { const u = i / n; out.push([(1 - u) ** 2 * A[0] + 2 * (1 - u) * u * Cc[0] + u * u * B[0], (1 - u) ** 2 * A[1] + 2 * (1 - u) * u * Cc[1] + u * u * B[1]]); } return out; }
function flow(ctx, pts, k, w, col, t, o = {}) {   // a thick glowing route, drawn progressively, with a head and moving dashes
  if (k <= 0) return; ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = o.glow === undefined ? 26 : o.glow; const end = lineTo2(ctx, pts, k, col, w); ctx.restore();
  ctx.save(); ctx.lineDashOffset = -t * 50; lineTo2(ctx, pts, k, 'rgba(255,255,255,0.55)', Math.max(2, w * 0.18), [14, 34]); ctx.restore();
  const i = Math.max(1, Math.min(pts.length - 1, Math.round((pts.length - 1) * clamp(k)))); const a = Math.atan2(end[1] - pts[i - 1][1], end[0] - pts[i - 1][0]), hs = Math.max(16, w * 1.2);
  ctx.save(); ctx.translate(end[0], end[1]); ctx.rotate(a); ctx.fillStyle = col; ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(hs * 1.3, 0); ctx.lineTo(-hs * 0.6, -hs); ctx.lineTo(-hs * 0.6, hs); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
}
function pinDot(ctx, c, ll, k, col = C.gold, r = 12) { if (k <= 0) return; const [x, y] = P(c, ...ll); ctx.save(); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, r * pop(k, 1), 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); return [x, y]; }
function bigNum(ctx, s, x, y, size, k, fill = C.yellow, rot = -3) { styledText(ctx, s, x, y, size, { k, fill, stroke: C.goldDark, rot }); }
function bars2(ctx, t, x, y, k, a, b, la, lb, o = {}) {   // two bars side by side for a stark comparison
  if (k <= 0) return; const maxH = o.h || 420, mx = Math.max(a, b);
  [[a, la, x - 270, o.ca || '#E9E2D2'], [b, lb, x + 270, o.cb || C.yellow]].forEach(([v, lab, bx, col], i) => {
    const kk = clamp((k - i * (o.lag || 0.35)) / 0.6); if (kk <= 0) return; const h = Math.max(6, maxH * v / mx * easeOut(kk));
    ctx.save(); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(bx - 80, y - h, 160, h); ctx.strokeRect(bx - 80, y - h, 160, h); ctx.restore();
    chip(ctx, lab, bx, y + 50, pop(kk * 0.6), { size: 28 }); bigNum(ctx, fmt(Math.round(v * easeOut(kk) / 1000) * 1000), bx, y - h - 50, 60, pop(kk * 0.6), col === C.yellow ? C.yellow : '#FFFFFF', 0); });
}
function sugarCane(ctx, x, y, h, t, k = 1, n = 9) { if (k <= 0) return; ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { const xx = x + i * 26, hh = h * k * (0.8 + 0.2 * Math.sin(i * 2.3)), sw = Math.sin(t * 1.5 + i) * 6; ctx.strokeStyle = '#6E8B3D'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(xx, y); ctx.quadraticCurveTo(xx + sw * 0.3, y - hh * 0.5, xx + sw, y - hh); ctx.stroke(); ctx.strokeStyle = '#4E6B2A'; ctx.lineWidth = 3; for (let j = 1; j < 5; j++) { const yy = y - hh * j / 5; ctx.beginPath(); ctx.moveTo(xx - 5, yy); ctx.lineTo(xx + 5, yy); ctx.stroke(); }
  ctx.strokeStyle = '#8FB34A'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(xx + sw, y - hh); ctx.quadraticCurveTo(xx + sw - 40, y - hh - 10, xx + sw - 60, y - hh + 26); ctx.moveTo(xx + sw, y - hh); ctx.quadraticCurveTo(xx + sw + 40, y - hh - 14, xx + sw + 64, y - hh + 20); ctx.stroke(); } ctx.restore(); }
function cottonBoll(ctx, x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#7A5A3A'; ctx.beginPath(); ctx.moveTo(-14, 8); ctx.lineTo(0, 30); ctx.lineTo(14, 8); ctx.fill(); ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#B8B0A0'; ctx.lineWidth = 2; for (const [dx, dy] of [[-12, 0], [12, 0], [0, -12], [0, 6]]) { ctx.beginPath(); ctx.arc(dx, dy, 13, 0, 7); ctx.fill(); ctx.stroke(); } ctx.restore(); }
function cutFade(ctx, t, times) { for (const tc of times) { const d = t - tc; if (d > -0.14 && d < 0.14) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(d) / 0.14; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); } } }
function kb(t, t0, d = 12, a = 1, b = 1.06) { return lerp(a, b, easeIO((t - t0) / d)); }   // slow push-in factor
function zoomed(ctx, z, cx, cy, fn) { ctx.save(); ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-cx, -cy); fn(); ctx.restore(); }

// ---------------------------------------------------------------- beats
function b1(ctx, t) {   // July 1860, Mobile River, after dark: a captain with a torch… sets his own ship on fire
  const t0 = BS(1), ign = T(1, 'fire'), burn = clamp((t - ign + 0.3) / 1.2);
  zoomed(ctx, kb(t, t0, 11, 1.0, 1.12), 960, 600, () => {
    nightRiver(ctx, t, { fire: burn * 0.9, fx: 900 });
    schooner(ctx, 900, 700, 0.95, t, { burn, rim: burn });
    figureSil(ctx, 1450, 760, 220, { torch: 1, t, rim: 0.5 + burn * 0.5, k: clamp((t - T(1, 'captain')) / 0.5) });
    if (t > T(1, 'stacks') && t < ign + 0.2) { ctx.save(); ctx.fillStyle = '#3A2414'; for (let i = 0; i < Math.min(10, Math.floor((t - T(1, 'stacks')) * 3)); i++) { ctx.fillRect(760 + (i % 5) * 46, 640 - Math.floor(i / 5) * 18, 40, 14); } ctx.restore(); }
  });
  styledText(ctx, 'JULY 1860', 360, 150, 84, { k: pop(t - t0 - 0.05), font: 'Playfair Display', fill: '#F2E6C8', stroke: '#2A1A10' });
  chip(ctx, 'MOBILE RIVER, ALABAMA', 360, 245, pop(t - T(1, 'mobile')), { size: 30, stroke: EMBER });
  chip(ctx, 'CAPTAIN WILLIAM FOSTER', 1460, 830, win(t, T(1, 'william') - 0.2, ign - 0.3), { size: 28, stroke: EMBER });
  flash(ctx, clamp((t - ign) / 0.35), '#FFB066');
}
function b2(ctx, t) {   // a slave ship, the Clotilda · ~110 people from present-day Benin · illegal for 50+ years · burned the evidence
  const t0 = BS(2), ill = T(2, 'bringing'), ev = T(2, 'burned');
  zoomed(ctx, kb(t, t0, 16, 1.06, 1.18), 900, 650, () => { nightRiver(ctx, t, { fire: 1, fx: 900 }); schooner(ctx, 900, 700, 0.95, t, { burn: 1, rim: 1 }); });
  dim(ctx, 0.25);
  styledText(ctx, 'THE CLOTILDA', W / 2, 150, 110, { k: pop(t - T(2, 'clotilda')), font: 'Playfair Display', fill: '#F2E6C8', stroke: '#2A1A10' });
  // inset: the route, Benin -> Mobile
  const ki = win(t, T(2, 'hours') - 0.2, ill - 0.1); if (ki > 0) { ctx.save(); ctx.translate(1480, 520); ctx.scale(0.85, 0.85); ctx.scale(ki, ki); ctx.fillStyle = 'rgba(8,12,18,0.92)'; ctx.strokeStyle = EMBER; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-380, -230, 760, 460, 24); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(-370, -220, 740, 440, 20); ctx.clip(); const c = cam(-42, 18, 6.2, 0); c.sx = 0; c.sy = 0; c.cy = -mercY(18);
    const land = new Path2D(); land.addPath(wpath('wide'), camMatrix(c)); ctx.fillStyle = '#0E2A33'; ctx.fillRect(-380, -230, 760, 460); ctx.fillStyle = '#5E5A42'; ctx.fill(land, 'evenodd');
    flow(ctx, qpts(c, LL.ouidah, [-40, 36], LL.mobile), clamp((t - T(2, 'taken')) / 1.6), 7, FIRE, t, { glow: 10 }); pinDot(ctx, c, LL.ouidah, clamp((t - T(2, 'benin') + 0.3) / 0.3), FIRE, 9); pinDot(ctx, c, LL.mobile, 1, C.gold, 9);
    ctx.restore(); chip(ctx, '~110 PEOPLE', 1480, 750, pop(t - T(2, 'hundred') * 1), { size: 34, stroke: EMBER }); chip(ctx, 'FROM PRESENT-DAY BENIN', 1480, 815, pop(t - T(2, 'benin')) * ki, { size: 28 }); }
  if (t > ill) { stamp(ctx, 'ILLEGAL SINCE 1808', 1590, 330, t, ill + 0.3, { size: 58, color: '#FF5A4A', until: ev - 0.15 }); bigNum(ctx, '50+ YEARS', 1590, 470, 84, win(t, T(2, 'fifty') - 0.1, ev - 0.15)); }
  if (t > ev - 0.1) { kinetic(ctx, 'BURNED THE EVIDENCE', 760, pop(t - ev), 96, -2, '#FFD27A'); }
}
let VOY = null;
function voyages() { if (VOY) return VOY; const r = rnd(41), out = []; const AFR = [[-16, 14], [-12, 9], [-4, 5], [2, 6], [6, 4], [9, 1], [12, -6], [13, -9], [13.5, -12]], AME = [[-38.5, -13], [-43, -23], [-35, -8], [-61, 14], [-77, 18], [-72, 19], [-66, 18], [-80, 23], [-59, 13], [-55, 5], [-80, 33], [-76, 37], [-90, 29.5], [-75, 10]];
  for (let i = 0; i < 260; i++) { const a = AFR[Math.floor(r() * AFR.length)], b = AME[Math.floor(r() * AME.length)]; out.push([a, [(a[0] + b[0]) / 2 + (r() - 0.5) * 16, (a[1] + b[1]) / 2 + 8 + r() * 14], b, r()]); } return (VOY = out); }
function b3(ctx, t) {   // the last known slave ship to reach the US · one of ~36,000 voyages · where did all the others go?
  const t0 = BS(3), pull = clamp((t - T(3, 'one') + 0.4) / 2.2);
  const c = camMix(cam(-88.04, 30.69, 160, 540), ATLW, pull);
  atlMap(ctx, c, { dim: 0.35 });
  if (pull < 0.6) { const [x, y] = P(c, ...LL.mobile); flames(ctx, x, y + 6, 40 * (1 - pull), 70 * (1 - pull), t, clamp(1 - pull * 1.7), 5); }
  pinDot(ctx, c, LL.mobile, clamp((t - t0) / 0.4), FIRE, 13);
  chip(ctx, 'THE LAST KNOWN SLAVE SHIP TO THE US', W / 2, 160, win(t, T(3, 'last') - 0.2, T(3, 'one') - 0.1), { size: 36, stroke: EMBER });
  if (pull > 0) { const V = voyages(), kk = clamp((t - T(3, 'thirty')) / 2.6); ctx.save(); ctx.globalAlpha = 0.28; for (const [a, m, b, d] of V) { if (d > kk) continue; lineTo2(ctx, qpts(c, a, m, b, 20), 1, '#F2E6C8', 1.6); } ctx.restore();
    odometer(ctx, t, T(3, 'thirty'), 1.8, 0, 36000, v => '~' + fmt(Math.round(v / 100) * 100) + ' VOYAGES', W / 2, 150, 76, { rot: -2 }); }
  if (t > T(3, 'where') - 0.2) kinetic(ctx, 'WHERE DID THE OTHERS GO?', 780, pop(t - T(3, 'where') + 0.1), 88, -2);
}
function b4(ctx, t) {   // one map, three arrows: 12.5M forced onto ships · Brazil ~5M · Caribbean ~4M · US 388,000 (<4%)
  const t0 = BS(4); const c = ATL; atlMap(ctx, c, { dim: 0.3 });
  { const kv = 1 - clamp((t - T(4, 'twelve') + 0.5) / 1.0); if (kv > 0) { ctx.save(); ctx.globalAlpha = 0.28 * kv; for (const [a, m, b] of voyages()) lineTo2(ctx, qpts(c, a, m, b, 20), 1, '#F2E6C8', 1.6); ctx.restore(); } }
  const tb = T(4, 'brazil'), tc = T(4, 'caribbean'), tu = T(4, 'united'), tl = T(4, 'less');
  fillW(ctx, c, 'bra', '#009C3B', 0.35 * clamp((t - tb) / 0.5)); fillW(ctx, c, 'usa', '#3C6EAA', 0.3 * clamp((t - tu) / 0.5));
  const SRC = [6, 3];
  // Africa coast glow + 12.5M counter
  const ka = clamp((t - T(4, 'twelve') + 0.3) / 0.6); if (ka > 0) { const [x, y] = P(c, 8, 2); ctx.save(); const g = ctx.createRadialGradient(x, y, 10, x, y, 220); g.addColorStop(0, 'rgba(255,170,80,' + 0.45 * ka + ')'); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g; ctx.fillRect(x - 240, y - 240, 480, 480); ctx.restore(); }
  odometer(ctx, t, T(4, 'twelve'), 2.0, 0, 12.5e6, (v, u) => (v / 1e6).toFixed(1) + ' MILLION', 1500, 170, 74, { rot: -2 });
  chip(ctx, 'FORCED ONTO SHIPS IN AFRICA', 1500, 255, pop(t - T(4, 'forced')), { size: 28, stroke: EMBER });
  flow(ctx, qpts(c, SRC, [-12, -10], LL.salvador), clamp((t - tb + 0.4) / 1.1), 46, FIRE, t);
  flow(ctx, qpts(c, SRC, [-30, 18], LL.jamaica), clamp((t - tc + 0.6) / 1.2), 38, '#FF9A3A', t);
  flow(ctx, qpts(c, SRC, [-38, 40], LL.charleston), clamp((t - tu) / 1.4), 5, '#F2E6C8', t, { glow: 8 });
  const lab = (ll, s, k, dy = -70, col) => { if (k <= 0) return; const [x, y] = P(c, ...ll); chip(ctx, s, x, y + dy, pop(k), { size: 32, stroke: col || C.gold }); };
  lab(LL.salvador, 'BRAZIL · ~4.9 MILLION', t - T(4, 'five'), 90, FIRE);
  lab(LL.jamaica, 'CARIBBEAN · ~4 MILLION', t - T(4, 'caribbean'), 70, '#FF9A3A');
  lab(LL.charleston, 'USA · 388,000', t - T(4, 'three'), -60, '#F2E6C8');
  if (t > tl - 0.1) { bigNum(ctx, 'LESS THAN 4%', 470, 560, 92, pop(t - tl + 0.05)); }
}
function b5(ctx, t) {   // second number: by 1860 the US held almost 4 million · fewer ships, more people · doesn't add up · follow the sugar
  const t0 = BS(5); darkBg(ctx, '#0A1018', '#141E28');
  const ka = clamp((t - t0) / 0.6), kb_ = clamp((t - T(5, 'four') + 0.3) / 0.8);
  bars2(ctx, t, W / 2, 740, Math.min(ka, 1) * 0.55 + kb_ * 0.45, 388000, 3950000, 'ARRIVED BY SHIP', 'ENSLAVED IN THE US, 1860', { lag: 0.45, h: 440 });
  chip(ctx, 'MORE THAN ANYWHERE ELSE IN THE AMERICAS', W / 2, 90, win(t, T(5, 'more') - 0.1, T(5, 'far') - 0.1), { size: 32 });
  if (t > T(5, 'far')) { chip(ctx, 'FAR FEWER SHIPS', 420, 160, pop(t - T(5, 'far')), { size: 34 }); chip(ctx, 'FAR MORE PEOPLE', 1500, 160, pop(t - T(5, 'far', 1)), { size: 34, stroke: C.yellow }); }
  if (t > T(5, 'those') - 0.1) { styledText(ctx, '≠', W / 2, 520, 220, { k: pop(t - T(5, 'add')), fill: '#FF5A4A', stroke: '#3A0A0A' }); }
  if (t > T(5, 'until')) { dim(ctx, 0.55 * clamp((t - T(5, 'until')) / 0.4)); kinetic(ctx, 'FOLLOW THE SUGAR', 470, pop(t - T(5, 'sugar') + 0.1), 110, -2, SUGAR); }
}
function b6(ctx, t) {   // 1486 · São Tomé, an empty island · Portugal ships in convicts, exiles… and enslaved Africans from Kongo & Benin · sugar cane
  const t0 = BS(6), z = camMix(cam(6.5, 2.5, 26, 500), GULF, clamp((t - t0 - 0.3) / 2.5)); atlMap(ctx, z, { dim: 0.22 });
  const [ix, iy] = P(z, ...LL.stome); ring(ctx, ix, iy, 46, t, EMBER);
  styledText(ctx, '1486', 360, 150, 110, { k: win(t, t0, T(6, 'nobody')), font: 'Playfair Display', fill: '#F2E6C8', stroke: '#2A1A10' });
  chip(ctx, 'SÃO TOMÉ', ix, iy - 80, pop(t - T(6, 'tom') + 0.2), { size: 36, stroke: EMBER });
  chip(ctx, 'NOBODY LIVES HERE', ix, iy + 80, win(t, T(6, 'nobody'), T(6, 'so') - 0.1), { size: 28 });
  person(ctx, 'prt_plain', 330, 840, 210, { k: pop(t - T(6, 'portuguese')), sq: 0.015 * Math.sin(t * 4) });
  // arrivals: convicts, exiles (from Portugal, top), then the captives from the mainland (Kongo & Benin)
  const tk = T(6, 'enslaved');
  if (t > T(6, 'convicts') - 0.2) { flow(ctx, [[ix - 520, -20], [ix - 260, iy - 200], [ix - 50, iy - 40]], clamp((t - T(6, 'convicts') + 0.2) / 0.8), 10, '#C9D6DF', t, { glow: 6 }); chip(ctx, 'CONVICTS · EXILES', ix - 470, 110, pop(t - T(6, 'convicts')), { size: 26 }); }
  if (t > tk - 0.3) { for (const [ll, nm, d] of [[LL.kongo, 'KONGO', 0], [LL.benin, 'BENIN', 0.3]]) { const [x, y] = P(z, ...ll); flow(ctx, [[x, y], [lerp(x, ix, 0.5), lerp(y, iy, 0.5) - 40], [ix + 20, iy + 10]], clamp((t - tk - d + 0.2) / 1.0), 12, FIRE, t, { glow: 14 }); chip(ctx, nm, x, y - 40, pop(t - T(6, nm.toLowerCase())), { size: 26, stroke: EMBER }); }
    crowd(ctx, ix - 70, iy + 140, 6, 2, 26, 46, clamp((t - tk) / 1.5), { col: '#E9E2D2' }); }
  if (t > T(6, 'plant') - 0.2) { ctx.save(); ctx.globalAlpha = clamp((t - T(6, 'plant') + 0.2) / 0.4); sugarCane(ctx, 1380, 840, 170, t, clamp((t - T(6, 'plant')) / 0.8), 12); ctx.restore(); chip(ctx, 'SUGAR CANE', 1530, 620, pop(t - T(6, 'sugar')), { size: 30, stroke: '#8FB34A' }); }
}
function b7(ctx, t) {   // works horribly well · by the 1530s the world's biggest sugar producer · the blueprint: a crop, an island, people never paid
  const t0 = BS(7), tb = T(7, 'blueprint');
  if (t < tb - 0.2) { atlMap(ctx, GULF, { dim: 0.25 }); const [ix, iy] = P(GULF, ...LL.stome); sugarCane(ctx, 80, 900, 230, t, 1, 16); sugarCane(ctx, 1450, 900, 210, t, 1, 16);
    for (let i = 0; i < 9; i++) { const k = clamp((t - t0 - 0.4 - i * 0.18) / 0.4); const u = ((t - t0) * 0.35 + i / 9) % 1; ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = SUGAR; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; const x = lerp(ix, 1800, u), y = lerp(iy, 120, u) - Math.sin(u * 3.14) * 80; ctx.fillRect(x - 14, y - 14, 28, 28); ctx.strokeRect(x - 14, y - 14, 28, 28); ctx.restore(); }
    styledText(ctx, '1530s', 360, 150, 100, { k: pop(t - T(7, 'fifteen')), font: 'Playfair Display', fill: '#F2E6C8', stroke: '#2A1A10' });
    kinetic(ctx, "WORLD'S BIGGEST SUGAR PRODUCER", 760, pop(t - T(7, 'biggest')), 70, -2, SUGAR); }
  else { cutWorld(ctx, 1, 'blueprint', t); hdr(ctx, "PORTUGAL'S BLUEPRINT", pop(t - tb), { y: 120, size: 44 });
    const items = [['crop', T(7, 'crop'), 'A CROP'], ['isl', T(7, 'island', 1), 'AN ISLAND'], ['ppl', T(7, 'people'), 'PEOPLE WHO ARE NEVER PAID']];
    items.forEach(([kind, ti, lab], i) => { const x = 420 + i * 540, k = pop(t - ti + 0.1); if (k <= 0) return; ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 4; ctx.setLineDash([12, 8]); ctx.strokeRect(x - 200 * k, 300, 400 * k, 380); ctx.restore();
      if (kind === 'crop') sugarCane(ctx, x - 110, 620, 250, t, k, 9);
      if (kind === 'isl') { ctx.save(); ctx.translate(x, 560); ctx.scale(k, k); ctx.fillStyle = '#E8D9A8'; ctx.beginPath(); ctx.ellipse(0, 40, 160, 46, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#6E8B3D'; ctx.beginPath(); ctx.ellipse(0, 10, 110, 60, 0, Math.PI, 0); ctx.fill(); ctx.strokeStyle = '#FFF'; ctx.lineWidth = 3; for (let j = 0; j < 4; j++) { ctx.beginPath(); ctx.moveTo(-200 + j * 20, 100 + j * 12); ctx.lineTo(200 - j * 20, 100 + j * 12); ctx.stroke(); } ctx.restore(); }
      if (kind === 'ppl') { crowd(ctx, x - 120, 520, 5, 2, 56, 90, k, { col: '#E9E2D2' }); ctx.save(); ctx.globalAlpha = k; emo(ctx, '🪙', x + 120, 380, 70, k); redX(ctx, x + 120, 380, 90, clamp((t - T(7, 'paid')) / 0.4)); ctx.restore(); }
      chip(ctx, lab, x, 730, k, { size: 28 }); }); }
}
function b8(ctx, t) {   // the blueprint crosses to Brazil · Spain, Britain, France, Netherlands copy it in the Caribbean · Portugal ~6M · Britain 3M+
  const t0 = BS(8), c = camMix(GULF, ATL, clamp((t - t0) / 2.0)); atlMap(ctx, c, { dim: 0.25 });
  fillW(ctx, c, 'bra', '#009C3B', 0.4 * clamp((t - T(8, 'brazil')) / 0.5), '#7CFFB0');
  flow(ctx, qpts(c, LL.stome, [-14, -4], LL.salvador), clamp((t - T(8, 'crosses') + 0.2) / 1.4), 20, SUGAR, t, { glow: 14 });
  if (t > T(8, 'plantations') - 0.2 && t < T(8, 'spain') + 0.2) { const [x, y] = P(c, -45, -12); sugarCane(ctx, x - 160, y + 90, 120, t, clamp((t - T(8, 'plantations')) / 0.8), 14); chip(ctx, 'BIGGER PLANTATIONS', x, y - 100, pop(t - T(8, 'bigger')), { size: 28, stroke: '#8FB34A' }); }
  if (t > T(8, 'hunger') - 0.2 && t < T(8, 'spain')) bigNum(ctx, 'MORE WORKERS. ALWAYS.', W / 2, 160, 72, pop(t - T(8, 'hunger')), SUGAR);
  const isl = [[-61, 14.5], [-72, 19], [-77.3, 18.1], [-66, 18.2], [-61.5, 16.2], [-59.5, 13.1]];
  if (t > T(8, 'caribbean') - 0.3) isl.forEach((ll, i) => { const [x, y] = P(c, ...ll); ring(ctx, x, y, 26, t + i * 0.2, '#FF9A3A'); });
  const who = [['esp', 'spain'], ['gbr', 'britain'], ['fra', 'france'], ['nld', 'netherlands']];
  const kOut = 1 - clamp((t - T(8, 'portugal') + 0.3) / 0.4);
  who.forEach(([nm, w], i) => person(ctx, nm, 1180 + i * 175, 800, 165, { k: pop(t - T(8, w)) * kOut, sq: 0.015 * Math.sin(t * 4 + i) }));
  if (t > T(8, 'portugal') - 0.2) { ctx.save(); ctx.fillStyle = 'rgba(5,10,16,0.78)'; ctx.fillRect(0, 0, W, H); ctx.restore();
    person(ctx, 'prt', 640, 840, 230, { k: pop(t - T(8, 'portugal')) }); person(ctx, 'gbr', 1280, 840, 230, { k: pop(t - T(8, 'britain', 1)) });
    odometer(ctx, t, T(8, 'close'), 1.6, 0, 5.8e6, v => '~' + (v / 1e6).toFixed(1) + ' MILLION', 640, 300, 70, { rot: -2 });
    odometer(ctx, t, T(8, 'three'), 1.2, 0, 3.3e6, v => '~' + (v / 1e6).toFixed(1) + ' MILLION', 1280, 300, 70, { rot: -2 });
    chip(ctx, 'CARRIED ACROSS THE ATLANTIC', W / 2, 160, pop(t - T(8, 'carry')), { size: 30, stroke: EMBER }); }
}
function b9(ctx, t) {   // how the trade ran: Europe → Africa (cloth, metal, guns) → captives sold by rulers & traders → Middle Passage (1.8M died) → sugar & rum home
  const t0 = BS(9), tm = T(9, 'then'), c = cam(-25, 22, 10.5, 520);
  if (t < tm - 0.15 || t > T(9, 'ships', 1) - 0.25) { atlMap(ctx, c, { dim: 0.3 });
    const EU = [-4, 48], AF = [4, 6], AM = [-70, 18];
    flow(ctx, qpts(c, EU, [-14, 30], AF), clamp((t - T(9, 'left') + 0.2) / 1.0), 12, '#C9D6DF', t, { glow: 8 });
    [['🧵', 'cloth'], ['⚙️', 'metal'], ['🔫', 'guns']].forEach(([e, w], i) => { const [x, y] = P(c, -16, 36 - i * 7); emo(ctx, e, x - 30, y, 60, pop(t - T(9, w))); });
    if (t > T(9, 'african') - 0.2) { const [x, y] = P(c, ...AF); pinDot(ctx, c, AF, clamp((t - T(9, 'african')) / 0.3), EMBER, 14); chip(ctx, 'SOLD BY LOCAL RULERS & TRADERS', x + 40, y + 90, pop(t - T(9, 'rulers')), { size: 26, stroke: EMBER }); chip(ctx, 'OFTEN PRISONERS OF WARS INLAND', x + 40, y + 150, pop(t - T(9, 'prisoners')), { size: 24 }); }
    flow(ctx, qpts(c, AF, [-34, -6], AM), clamp((t - tm + 0.1) / 1.0), 20, FIRE, t);
    flow(ctx, qpts(c, AM, [-44, 44], EU), clamp((t - T(9, 'ships', 1) + 0.1) / 1.2), 12, SUGAR, t, { glow: 8 });
    if (t > T(9, 'sugar', 0) - 0.3) { const [x, y] = P(c, -40, 42); chip(ctx, 'SUGAR · RUM', x, y - 50, pop(t - T(9, 'sugar')), { size: 30, stroke: SUGAR }); }
    chip(ctx, 'EUROPE', ...P(c, EU[0] + 6, EU[1] + 4), pop(t - t0 - 0.2), { size: 26 }); chip(ctx, 'AFRICA', ...P(c, 18, 12), pop(t - t0 - 0.35), { size: 26 }); chip(ctx, 'THE AMERICAS', ...P(c, -80, 30), pop(t - t0 - 0.5), { size: 26 });
    chip(ctx, 'HOW THE TRADE RAN', 330, 80, win(t, t0, T(9, 'african')), { size: 36 }); }
  else {   // the crossing: a ship's hold in cutaway, rows of silhouettes; weeks, sometimes months; 1.8 million died at sea
    sea(ctx, t, 430, { dusk: true }); dim(ctx, 0.35);
    ctx.save(); ctx.translate(960, 560); ctx.fillStyle = '#3A2A1E'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-760, -130); ctx.lineTo(760, -130); ctx.lineTo(640, 230); ctx.lineTo(-640, 230); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1A120C'; ctx.fillRect(-680, -90, 1360, 280); ctx.strokeStyle = '#5A4430'; ctx.lineWidth = 4; for (let i = -600; i <= 600; i += 120) { ctx.beginPath(); ctx.moveTo(i, -90); ctx.lineTo(i, 190); ctx.stroke(); } ctx.restore();
    crowd(ctx, 330, 560, 16, 2, 82, 96, clamp((t - tm) / 1.6), { col: '#9A9080', alpha: 0.85 });
    chip(ctx, 'THE MIDDLE PASSAGE', W / 2, 150, pop(t - T(9, 'middle')), { size: 44, stroke: EMBER });
    chip(ctx, 'WEEKS · SOMETIMES MONTHS', 520, 260, pop(t - T(9, 'weeks')), { size: 28 }); chip(ctx, 'CHAINED BELOW DECK', 1400, 260, pop(t - T(9, 'chained')), { size: 28 });
    if (t > T(9, 'more') - 0.2) { dim(ctx, 0.5 * clamp((t - T(9, 'more')) / 0.5)); odometer(ctx, t, T(9, 'one'), 1.6, 0, 1.8e6, v => (v / 1e6).toFixed(1) + ' MILLION', W / 2, 470, 120, { rot: -2, fill: '#F2E6C8' }); chip(ctx, 'DIED AT SEA', W / 2, 600, pop(t - T(9, 'died')), { size: 40, stroke: '#F2E6C8' }); } }
}
function b10(ctx, t) {   // so why did the ships to Brazil and the Caribbean never stop coming?
  const t0 = BS(10), c = ATL; atlMap(ctx, c, { dim: 0.45 });
  const SRC = [6, 3], p = 0.5 + 0.5 * Math.sin(t * 3);
  flow(ctx, qpts(c, SRC, [-12, -10], LL.salvador), 1, 46 + 6 * p, FIRE, t); flow(ctx, qpts(c, SRC, [-30, 18], LL.jamaica), 1, 38 + 6 * p, '#FF9A3A', t);
  for (let i = 0; i < 4; i++) { const u = ((t - t0) * 0.45 + i / 4) % 1; const pts = qpts(c, SRC, [-12, -10], LL.salvador); const [x, y] = pointAt(pts, u); schooner(ctx, x, y + 10, 0.09, t, { col: '#F2E6C8' }); const p2 = qpts(c, SRC, [-30, 18], LL.jamaica), [x2, y2] = pointAt(p2, (u + 0.37) % 1); schooner(ctx, x2, y2 + 10, 0.08, t, { col: '#F2E6C8' }); }
  kinetic(ctx, 'WHY DID THE SHIPS NEVER STOP?', 170, pop(t - t0 - 0.1), 80, -2);
}
function b11(ctx, t) {   // sugar killed faster than people could be born: cane in the heat, boiling houses at night · Jamaica: deaths > births · replaced… with the next ship
  const t0 = BS(11), tj = T(11, 'on');
  if (t < tj - 0.15) { const night = clamp((t - T(11, 'feeding') + 0.3) / 0.6);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, mixCol('#F2B24A', '#0A0E18', night)); g.addColorStop(0.6, mixCol('#F7D58A', '#1A1420', night)); g.addColorStop(1, mixCol('#8A6A3A', '#0A0A0E', night)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (night < 1) { ctx.save(); ctx.globalAlpha = 1 - night; ctx.fillStyle = '#FFF4C0'; ctx.beginPath(); ctx.arc(1600, 170, 90 + 6 * Math.sin(t * 2), 0, 7); ctx.fill(); ctx.restore(); }
    sugarCane(ctx, 40, 860, 300, t, 1, 70); for (let i = 0; i < 6; i++) figureSil(ctx, 260 + i * 260, 880, 200, { col: '#0A0A0E', k: clamp((t - t0 - i * 0.12) / 0.4) });
    if (night > 0) { ctx.save(); ctx.globalAlpha = night; ctx.fillStyle = '#1A1410'; ctx.fillRect(0, 560, W, H - 560); for (let i = 0; i < 4; i++) { const x = 360 + i * 400; ctx.fillStyle = '#2A2420'; ctx.beginPath(); ctx.ellipse(x, 700, 130, 40, 0, 0, 7); ctx.fill(); flames(ctx, x, 770, 200, 90, t, 1, 20 + i); ctx.fillStyle = '#4A3A2E'; ctx.beginPath(); ctx.ellipse(x, 690, 120, 34, 0, 0, 7); ctx.fill();
        ctx.fillStyle = 'rgba(240,230,210,0.35)'; for (let j = 0; j < 3; j++) { const u = ((t * 0.5 + j / 3 + i * 0.2) % 1); ctx.beginPath(); ctx.arc(x + Math.sin(t + j) * 30, 650 - u * 200, 30 + u * 30, 0, 7); ctx.fill(); } figureSil(ctx, x + 170, 860, 190, { col: '#05050A', rim: 0.7 }); } ctx.restore(); }
    kinetic(ctx, 'SUGAR KILLED FASTER THAN BIRTHS', 150, win(t, t0, T(11, 'cutting') + 0.6), 70, -2, SUGAR);
    chip(ctx, 'CUTTING CANE IN THE HEAT', W / 2, 160, win(t, T(11, 'cutting'), T(11, 'feeding') - 0.1), { size: 34 }); chip(ctx, 'BOILING HOUSES, ALL NIGHT', W / 2, 160, pop(t - T(11, 'boiling')), { size: 34, stroke: EMBER }); }
  else { darkBg(ctx, '#0A1018', '#141E28'); hdr(ctx, 'JAMAICA, YEAR AFTER YEAR', pop(t - tj), { y: 110 });
    const kb2 = clamp((t - T(11, 'deaths') + 0.2) / 0.8); const base = 650;
    [['BIRTHS', 230, '#8FD18F', 'births'], ['DEATHS', 380, '#FF6A5A', 'deaths']].forEach(([lab, h, col, w], i) => { const k = clamp((t - T(11, w) + 0.2) / 0.6); const x = 420 + i * 260; ctx.save(); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(x - 90, base - h * easeOut(k), 180, h * easeOut(k)); ctx.strokeRect(x - 90, base - h * easeOut(k), 180, h * easeOut(k)); ctx.restore(); chip(ctx, lab, x, base + 50, pop(k), { size: 30 }); });
    // the "workforce" tank drains, a ship refills it
    const tx = 1380, ty = 600, lvl = 0.75 - 0.35 * clamp((t - T(11, 'plantation')) / 1.6) + 0.35 * clamp((t - T(11, 'next')) / 0.8);
    if (t > T(11, 'plantation') - 0.3) { const k = pop(t - T(11, 'plantation') + 0.3); ctx.save(); ctx.translate(tx, ty); ctx.scale(k, k); ctx.strokeStyle = '#FFF'; ctx.lineWidth = 6; ctx.strokeRect(-170, -260, 340, 340); ctx.save(); ctx.beginPath(); ctx.rect(-167, -257, 334, 334); ctx.clip(); crowd(ctx, -150, 80 - 334 * lvl, 7, 7, 46, 44, 1, { col: '#E9E2D2', alpha: 0.85 }); ctx.restore(); ctx.restore();
      chip(ctx, 'ONE PLANTATION', tx, ty + 140, k, { size: 28 });
      if (t > T(11, 'replaced') - 0.2) { const u = clamp((t - T(11, 'with') + 0.4) / 1.4); schooner(ctx, lerp(W + 200, tx + 330, easeOut(u)), ty - 300, 0.22, t, { col: '#F2E6C8' }); chip(ctx, 'REPLACED, NOT GROWN', tx, 170, pop(t - T(11, 'replaced')), { size: 32, stroke: '#FF6A5A' }); } } }
}
function b12(ctx, t) {   // the US was different (not kind) · grew by birth · 1808 ban on new captives · the trade didn't end, it moved inland
  const t0 = BS(12), c = camMix(cam(-96, 38, 16, 520), USW, clamp((t - t0) / 6)); atlMap(ctx, c, { dim: 0.25 }); fillW(ctx, c, 'usa', '#3C6EAA', 0.25 + 0.12 * Math.sin(t * 2.5) * clamp((t - t0) / 0.5), '#9CC8FF');
  kinetic(ctx, 'THE US WAS DIFFERENT', 200, win(t, T(12, 'different') - 0.2, T(12, 'not') - 0.1), 84, -2, '#F2E6C8');
  chip(ctx, 'NOT BECAUSE SLAVERY WAS KIND', W / 2, 140, win(t, T(12, 'not') - 0.1, T(12, 'its') - 0.1), { size: 36, stroke: '#FF6A5A' });
  if (t > T(12, 'grew') - 0.3) { const k = clamp((t - T(12, 'grew') + 0.3) / 2.4); crowd(ctx, 540, 520, 14, 4, 40, 44, k, { col: '#E9E2D2' }); chip(ctx, 'GREW BY BIRTH', 820, 760, pop(t - T(12, 'birth')), { size: 32, stroke: '#8FD18F' }); }
  if (t > T(12, 'congress') - 0.2) { ctx.save(); ctx.fillStyle = 'rgba(5,10,16,0.6)'; ctx.fillRect(0, 0, W, H); ctx.restore(); person(ctx, 'usa_law', 1480, 940, 260, { k: pop(t - T(12, 'congress')) }); stamp(ctx, '1808: NO NEW CAPTIVES', 1000, 360, t, T(12, 'banned'), { size: 54, color: '#FF5A4A' }); }
  if (t > T(12, 'didn\'t') - 0.1) bigNum(ctx, 'IT MOVED INLAND', 760, 600, 92, pop(t - T(12, 'moved')));
}
function b13(ctx, t) {   // cotton boom · 1810–1860 ~1 million sold from Virginia & Maryland, forced south to Alabama, Mississippi, Louisiana · families split
  const t0 = BS(13), th = T(13, 'husbands');
  if (t < th - 0.15) { const c = USE; atlMap(ctx, c, { dim: 0.2 }); fillW(ctx, c, 'usa', '#3C6EAA', 0.22);
    const r = rnd(3); for (let i = 0; i < 40; i++) { const lo = lerp(-93, -83.5, r()), la = lerp(30.5, 34.6, r()); const [x, y] = P(c, lo, la); cottonBoll(ctx, x, y, 0.9, pop(t - t0 - 0.2 - i * 0.03)); }
    chip(ctx, 'COTTON BOOM', ...P(c, -88.5, 35.8), pop(t - T(13, 'cotton')), { size: 32 });
    styledText(ctx, '1810 – 1860', 360, 150, 84, { k: pop(t - T(13, 'between')), font: 'Playfair Display', fill: '#F2E6C8', stroke: '#2A1A10' });
    for (const [s, nm] of [[LL.virginia, 'virginia'], [LL.maryland, 'maryland']]) { pinDot(ctx, c, s, clamp((t - T(13, nm)) / 0.3), '#F2E6C8', 12); }
    chip(ctx, 'VIRGINIA', ...P(c, -79.2, 38.3), pop(t - T(13, 'virginia')), { size: 26 }); chip(ctx, 'MARYLAND', ...P(c, -76.2, 40.0), pop(t - T(13, 'maryland')), { size: 26 });
    [['alabama', LL.alabama], ['mississippi', LL.mississippi], ['louisiana', LL.louisiana]].forEach(([w, d], i) => { flow(ctx, qpts(c, i === 1 ? LL.maryland : LL.virginia, [(LL.virginia[0] + d[0]) / 2, 37.5], d), clamp((t - T(13, 'forced') - i * 0.25) / 1.4), 12, FIRE, t, { glow: 12 }); chip(ctx, w.toUpperCase(), ...P(c, d[0], d[1] - 1.1), pop(t - T(13, w)), { size: 26, stroke: EMBER }); });
    odometer(ctx, t, T(13, 'one'), 1.6, 0, 1e6, v => '~' + fmt(Math.round(v / 1000) * 1000), 1500, 620, 82, { rot: -2 }); chip(ctx, 'FORCED SOUTH', 1500, 705, pop(t - T(13, 'forced')), { size: 30, stroke: EMBER }); chip(ctx, 'MOST OF THEM SOLD', 1500, 775, pop(t - T(13, 'sold')), { size: 30, stroke: '#FF6A5A' }); }
  else { darkBg(ctx, '#0A1018', '#121A24'); const gap = easeIO(clamp((t - th) / 1.4)) * 360, gap2 = easeIO(clamp((t - T(13, 'children')) / 1.4)) * 360;
    const g1 = gap * 0.72; figureSil(ctx, 520 - g1 * 0.5, 720, 300, { col: '#E9E2D2' }); figureSil(ctx, 640 + g1 * 0.5, 720, 285, { col: '#E9E2D2' });
    if (t > T(13, 'children') - 0.3) { figureSil(ctx, 1300 - gap2 * 0.4, 720, 280, { col: '#E9E2D2', k: pop(t - T(13, 'children') + 0.3) }); figureSil(ctx, 1420 + gap2 * 0.5, 720, 150, { col: '#E9E2D2', k: pop(t - T(13, 'children') + 0.2) }); }
    ctx.save(); ctx.strokeStyle = 'rgba(255,90,74,0.8)'; ctx.lineWidth = 5; ctx.setLineDash([16, 12]); ctx.beginPath(); ctx.moveTo(580, 380); ctx.lineTo(580, 760); ctx.stroke(); if (t > T(13, 'children')) { ctx.beginPath(); ctx.moveTo(1365, 380); ctx.lineTo(1365, 760); ctx.stroke(); } ctx.restore(); }
}
function b14(ctx, t) {   // that's how 388,000 became 4 million: not more ships · more generations, born into slavery and sold inside the borders
  const t0 = BS(14); darkBg(ctx, '#0A1018', '#141E28');
  odometer(ctx, t, T(14, 'three'), 0.6, 0, 388000, v => fmt(v), 480, 260, 90, { rot: -2, fill: '#F2E6C8' });
  if (t > T(14, 'became') - 0.1) { sarrow(ctx, 760, 260, 1060, 260, clamp((t - T(14, 'became')) / 0.4), C.gold, 12); odometer(ctx, t, T(14, 'four'), 0.8, 388000, 3950000, v => fmt(v), 1410, 260, 100, { rot: -2 }); }
  if (t > T(14, 'not') - 0.2) { const k = pop(t - T(14, 'not')); schooner(ctx, 520, 640, 0.32, t, { col: '#F2E6C8', k }); redX(ctx, 540, 540, 220, clamp((t - T(14, 'ships')) / 0.4)); chip(ctx, 'NOT MORE SHIPS', 520, 760, k, { size: 32, stroke: '#FF6A5A' }); }
  if (t > T(14, 'generations') - 0.3) { for (let g = 0; g < 4; g++) { const k = clamp((t - T(14, 'generations') - g * 0.35) / 0.4); crowd(ctx, 1150 + 0, 700 - g * 95, 3 + g * 2, 1, 50, 70, k, { col: '#E9E2D2', alpha: 0.9 - g * 0.08 }); }
    chip(ctx, 'MORE GENERATIONS', 1380, 790, pop(t - T(14, 'generations')), { size: 32, stroke: C.yellow }); chip(ctx, 'SOLD INSIDE THE COUNTRY', 1380, 160, pop(t - T(14, 'sold')), { size: 28, stroke: EMBER }); }
}
function b15(ctx, t) {   // closing: Britain bans 1807 · US a year later · Brazil buys the longest; 1888 last in the Americas to end slavery
  const t0 = BS(15); cutWorld(ctx, 1, 'parchment', t); hdr(ctx, 'THE ATLANTIC TRADE CLOSES', pop(t - t0), { y: 110, size: 40 });
  ctx.save(); ctx.strokeStyle = '#4A3A22'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(180, 560); ctx.lineTo(180 + 1560 * clamp((t - t0) / 1.2), 560); ctx.stroke(); ctx.restore();
  [['gbr_law', 'britain', '1807', 380], ['usa_law', 'united', '1808', 760], ['bra_law', 'eighty', '1888', 1500]].forEach(([nm, w, yr, x]) => { const k = pop(t - T(15, w) + 0.1); person(ctx, nm, x, 520, 220, { k }); styledText(ctx, yr, x, 640, 70, { k, font: 'Playfair Display', fill: '#2A1A10', stroke: 'rgba(255,255,255,0.4)', shadow: 0 }); });
  chip(ctx, 'BAN', 380, 730, pop(t - T(15, 'banned')), { size: 28 }); chip(ctx, 'BAN', 760, 730, pop(t - T(15, 'later')), { size: 28 });
  chip(ctx, 'CUBA KEPT BUYING UNTIL 1867', 1250, 225, win(t, T(15, 'cuba') - 0.1, T(15, 'eighty') + 0.4), { size: 30, stroke: '#FF6A5A' });
  chip(ctx, 'LAST IN THE AMERICAS TO END SLAVERY', 1380, 730, pop(t - T(15, 'last')), { size: 28, stroke: '#009C3B' });
}
function b16(ctx, t) {   // the gamble: Timothy Meaher bet he could sneak a shipload in under the officers' noses · he did · then Foster burned the ship
  const t0 = BS(16), tb = T(16, 'then');
  if (t < tb - 0.15) { nightRiver(ctx, t, { fire: 0, fx: 900 }); { const mg = ctx.createRadialGradient(1500, 330, 10, 1500, 330, 420); mg.addColorStop(0, 'rgba(190,215,255,0.35)'); mg.addColorStop(1, 'rgba(190,215,255,0)'); ctx.fillStyle = mg; ctx.fillRect(1000, 0, 920, 800); ctx.fillStyle = '#E8EEF8'; ctx.beginPath(); ctx.arc(1560, 200, 46, 0, 7); ctx.fill(); } const u = clamp((t - t0 - 0.2) / 6.8);
    schooner(ctx, lerp(-300, 760, easeIO(u)), 700, 0.6, t, { col: '#0A0C14' });
    figureSil(ctx, 1500, 860, 260, { hat: 1, col: '#0B0C12', rim: 1, rimCol: '#BFD6FF', k: pop(t - T(16, 'backer')) }); chip(ctx, 'TIMOTHY MEAHER · BUSINESSMAN', 1500, 920, pop(t - T(16, 'timothy')), { size: 26 });
    chip(ctx, 'THE BET', 1500, 470, pop(t - T(16, 'bet')), { size: 40, stroke: C.gold });
    // customs officers looking the other way (US caped officers would be wrong here: these are silhouettes with lanterns)
    if (t > T(16, 'officers') - 0.3) for (let i = 0; i < 2; i++) { figureSil(ctx, 1100 + i * 120, 820, 170, { col: '#0B0C12', flip: true, rim: 0.8, rimCol: '#FFD27A', k: pop(t - T(16, 'officers') + 0.3 - i * 0.1) }); const [lx, ly] = [1100 + i * 120 - 40, 700]; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(lx, ly, 2, lx, ly, 60); g.addColorStop(0, 'rgba(255,220,130,0.8)'); g.addColorStop(1, 'rgba(255,200,100,0)'); ctx.fillStyle = g; ctx.fillRect(lx - 60, ly - 60, 120, 120); ctx.restore(); }
    chip(ctx, 'GAMBLE', 360, 150, win(t, T(16, 'gamble') - 0.1, T(16, 'its')), { size: 40, stroke: EMBER });
    if (t > T(16, 'did') - 0.1) stamp(ctx, 'HE DID', 560, 300, t, T(16, 'did'), { size: 70, color: '#FF5A4A' }); }
  else { const burn = clamp((t - tb) / 0.8); nightRiver(ctx, t, { fire: burn, fx: 900 }); schooner(ctx, 900, 700, 0.95, t, { burn, rim: burn }); figureSil(ctx, 1450, 760, 220, { torch: 1, t, rim: 0.8 }); chip(ctx, 'FOSTER', 1450, 830, pop(t - T(16, 'foster')), { size: 28, stroke: EMBER }); }
}
function b17(ctx, t) {   // refused to be erased · after the Civil War, Kossola (Cudjo Lewis) and 31 others built a town: Africatown · descendants still live there
  const t0 = BS(17), dawn = clamp((t - t0) / 3.0); nightRiver(ctx, t, { dawn, hz: 700 });
  const g = ctx.createRadialGradient(960, 700, 20, 960, 700, 900); g.addColorStop(0, 'rgba(255,200,120,' + 0.35 * dawn + ')'); g.addColorStop(1, 'rgba(255,180,100,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  chip(ctx, 'AFTER THE CIVIL WAR', W / 2, 120, win(t, T(17, 'after'), T(17, 'kossola')), { size: 32 });
  if (t > T(17, 'kossola') - 0.2) { const k = pop(t - T(17, 'kossola') + 0.2); figureSil(ctx, 520, 880, 330, { col: '#0E0C10', k, rim: 0.9 }); chip(ctx, 'KOSSOLA', 520, 470, k, { size: 40, stroke: C.gold }); chip(ctx, 'CALLED "CUDJO LEWIS"', 520, 540, pop(t - T(17, 'cudjo')), { size: 26 }); }
  if (t > T(17, 'thirty') - 0.2) { bigNum(ctx, '+31 OTHERS', 520, 300, 66, pop(t - T(17, 'thirty'))); }
  // houses rise one by one
  const tb = T(17, 'built'); for (let i = 0; i < 8; i++) { const k = pop(t - tb - i * 0.22); if (k <= 0) continue; const x = 900 + i * 125, y = 760 - (i % 2) * 30; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = '#2A2226'; ctx.strokeStyle = '#0A0808'; ctx.lineWidth = 4; ctx.fillRect(-46, -70, 92, 70); ctx.strokeRect(-46, -70, 92, 70); ctx.beginPath(); ctx.moveTo(-58, -68); ctx.lineTo(0, -120); ctx.lineTo(58, -68); ctx.closePath(); ctx.fillStyle = '#3A2E30'; ctx.fill(); ctx.stroke();
    const lit = clamp((t - T(17, 'descendants') - i * 0.1) / 0.4); ctx.fillStyle = mixCol('#1A1418', '#FFD27A', lit); ctx.fillRect(-16, -50, 32, 28); ctx.restore(); }
  if (t > T(17, 'africatown') - 0.1) { ctx.save(); ctx.translate(1340, 560); ctx.scale(pop(t - T(17, 'africatown')), pop(t - T(17, 'africatown'))); ctx.fillStyle = '#E9DDC0'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.fillRect(-230, -50, 460, 100); ctx.strokeRect(-230, -50, 460, 100); setFont(ctx, 'Playfair Display', 66); ctx.fillStyle = '#2A1A10'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('AFRICATOWN', 0, 4); ctx.restore(); }
  chip(ctx, 'DESCENDANTS STILL LIVE HERE', 1340, 160, pop(t - T(17, 'descendants')), { size: 30, stroke: C.gold });
}
function b18(ctx, t) {   // 2019: researchers find the burned hull, still in the Mobile River · Foster burned it so the story would sink · it didn't
  const t0 = BS(18), tf = T(18, 'foster');
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0E3240'); g.addColorStop(1, '#03090E'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalAlpha = 0.25; for (let i = 0; i < 7; i++) { const x = 200 + i * 260 + Math.sin(t * 0.6 + i) * 40; const lg = ctx.createLinearGradient(x, 0, x + 120, H); lg.addColorStop(0, 'rgba(160,220,230,0.5)'); lg.addColorStop(1, 'rgba(160,220,230,0)'); ctx.fillStyle = lg; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 70, 0); ctx.lineTo(x + 200, H); ctx.lineTo(x + 60, H); ctx.fill(); } ctx.restore();
  ctx.fillStyle = '#1E1A14'; ctx.beginPath(); ctx.moveTo(0, 860); for (let x = 0; x <= W; x += 60) ctx.lineTo(x, 850 + Math.sin(x * 0.01) * 18); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
  // the burned hull: charred ribs half buried
  const kh = clamp((t - T(18, 'found') + 0.4) / 1.2); ctx.save(); ctx.globalAlpha = 0.25 + 0.75 * kh; ctx.translate(960, 850); ctx.strokeStyle = '#2E2216'; ctx.lineWidth = 18; ctx.lineCap = 'round';
  for (let i = -6; i <= 6; i++) { ctx.beginPath(); ctx.moveTo(i * 70, 0); ctx.quadraticCurveTo(i * 76, -120 + Math.abs(i) * 8, i * 90 + 10, -170 + Math.abs(i) * 14); ctx.stroke(); } ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(-460, 0); ctx.lineTo(460, 0); ctx.stroke(); ctx.restore();
  // a researcher's light sweeping
  const sx = 960 + Math.sin(t * 0.8) * 300; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const lg = ctx.createRadialGradient(sx, 760, 10, sx, 760, 380); lg.addColorStop(0, 'rgba(200,240,255,' + 0.35 * kh + ')'); lg.addColorStop(1, 'rgba(200,240,255,0)'); ctx.fillStyle = lg; ctx.fillRect(sx - 400, 380, 800, 700); ctx.restore();
  ctx.save(); ctx.fillStyle = 'rgba(220,240,255,0.5)'; for (let i = 0; i < 24; i++) { const u = ((t * 0.3 + i / 24) % 1); ctx.beginPath(); ctx.arc(300 + (i * 137) % 1400 + Math.sin(t + i) * 10, H - u * H, 3 + (i % 3) * 2, 0, 7); ctx.fill(); } ctx.restore();
  styledText(ctx, '2019', 360, 150, 110, { k: pop(t - T(18, 'twenty') + 0.1), font: 'Playfair Display', fill: '#E8F4F8', stroke: '#0A1A20' });
  chip(ctx, 'THE CLOTILDA, FOUND', W / 2, 300, win(t, T(18, 'clotilda'), tf - 0.1), { size: 40, stroke: C.gold }); chip(ctx, 'STILL IN THE MOBILE RIVER', W / 2, 380, win(t, T(18, 'mobile') - 0.1, tf - 0.1), { size: 30 });
  if (t > tf - 0.1 && t < T(18, 'it', 2) - 0.1) { ctx.save(); ctx.globalAlpha = 0.6; flames(ctx, 960, 840, 600, 260, t, clamp(1 - (t - tf) / 2.5), 31); ctx.restore(); }
  if (t > T(18, 'didn\'t') - 0.25) { dim(ctx, 0.5 * clamp((t - T(18, 'didn\'t') + 0.25) / 0.5)); title(ctx, "IT DIDN'T.", 470, pop(t - T(18, 'didn\'t') + 0.1), 150); }
}

const END = T(18, 'didn\'t') + 1.4;
function scene(ctx, t) {
  const S = [b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15, b16, b17, b18]; let i = 17; for (let j = 1; j < 18; j++) if (t < BS(j + 1)) { i = j - 1; break; }
  S[i](ctx, t);
  const cuts = []; for (let j = 2; j <= 18; j++) if (![3, 10].includes(j)) cuts.push(BS(j));
  [[7, 'blueprint'], [9, 'then'], [9, 'ships', 1], [11, 'on'], [13, 'husbands'], [16, 'then']].forEach(([b, w, n]) => cuts.push(T(b, w, n || 0) - 0.15));
  cutFade(ctx, t, cuts);
  if (t > END) { const kc = clamp((t - END) / 0.4); dim(ctx, 0.9 * kc); if (t > END + 0.4) darkBg(ctx, '#07090D', '#111820');
    title(ctx, 'WHERE DID THE SLAVE SHIPS GO?', 300, pop(t - END - 0.05), 86);
    chip(ctx, 'SUBSCRIBE · EVERY BORDER HAS A STORY', W / 2, 780, pop(t - END - 0.6), { size: 34 }); atlasSeal(ctx, W / 2, 130, pop(t - END - 0.8)); }
}
const QUESTION = 'DID YOU KNOW ONLY 4% LANDED IN THE US? 👇';
function thumb(ctx) { nightRiver(ctx, 0.7, { fire: 1, fx: 760 }); schooner(ctx, 760, 700, 1.05, 0.7, { burn: 1, rim: 1 }); }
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
