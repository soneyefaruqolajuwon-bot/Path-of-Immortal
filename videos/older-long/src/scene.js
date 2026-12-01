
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
// ------------------------------------------------------------------ places
const PL = { gorkha: [84.63, 28.0], ktm: [85.32, 27.7], adwa: [38.9, 14.16], tangier: [-5.81, 35.78], titano: [12.45, 43.94], urgell: [1.46, 42.36], east: [-75, 39], rabat: [-6.8, 34.0] };
const CW = cm(15, 28, 5.3, W / 2, 560);
// ------------------------------------------------------------------ chapter 0: the 1776 map
const GONE = [['deu', 9.55, 10.3, 51.2], ['ita', 10.84, 12.5, 42.8], ['can', 12.01, -100, 58], ['mex', 12.53, -102, 23.5], ['bra', 13.05, -52, -10], ['ind', 13.6, 79, 22]];
function chMap(ctx, t) {   // 0–38.51
  const c = t < 22.9 ? drift(CW, t, 0, 0.05, 22) : drift(CW, t, 22.9, 0.03, 15); bmap(ctx, c, 'wide');
  const glow = clamp((t - 6.03) / 0.6), cut = clamp((t - 19.6) / 0.9);
  if (glow > 0) { ctx.save(); ctx.globalAlpha = 0.55 * glow * (1 - cut); fillW(ctx, c, 'wide', GOLD, 1); ctx.restore(); }
  for (const [k, t0, lo, la] of GONE) { const g = clamp((t - t0) / 0.35); if (g <= 0) continue; fillW(ctx, c, k, DARK, 0.85 * g * (1 - cut)); if (t < 19.6) stamp(ctx, 'GONE', ...P(c, lo, la), t, t0, { size: 30, rot: -8, bg: 'rgba(255,255,255,0.9)' }); }
  if (t > 15.5 && t < 19.8) { ctx.save(); ctx.globalAlpha = 0.55 * clamp((t - 15.6) / 0.4) * (1 - cut); fillW(ctx, c, 'afr', DARK, 1); ctx.restore(); fillW(ctx, c, 'eth', GOLD, 0.9 * (1 - cut)); fillW(ctx, c, 'mar', GOLD, 0.9 * (1 - cut)); }
  if (cut > 0) GEO.surv.forEach((iso, i) => lit(ctx, c, iso.toLowerCase(), clamp((t - 19.7 - i * 0.03) / 0.4)));
  fillW(ctx, c, 'usal', '#6E8FB8', t < 22.9 ? 0.9 : 0.9, '#CFE3FF'); // the newborn USA
  const [ux, uy] = P(c, -97, 39); flagPin(ctx, 'usa', ux, uy, 30, 1);
  if (t < 6.0) { stamp(ctx, 'JULY 4, 1776', W / 2, 150, t, -1, { size: 96, color: '#7A1F1F', rot: -4, bg: 'rgba(255,255,255,0.94)' }); person(ctx, 'us_rebel', 360, 980, 230, { k: 1, sq: 0.02 * Math.sin(t * 5) }); }
  if (t > 5.7 && t < 9.3) chip(ctx, 'SWITCH OFF EVERY COUNTRY THAT DIDN’T EXIST YET', W / 2, 150, win(t, 5.78, 9.3), { size: 40 });
  if (t > 17.0 && t < 22.9) { odometer(ctx, t, 17.53, 1.0, 0, 195, v => `${Math.round(v)} COUNTRIES TODAY`, W / 2, 150, 80, { k: popOut(19.7 - t) }); odometer(ctx, t, 19.99, 1.0, 195, 24, v => `~${Math.round(v)} IN 1776`, W / 2, 150, 92, {}); chip(ctx, 'IN A FORM YOU’D STILL RECOGNIZE', W / 2, 250, pop(t - 20.7), { size: 32 }); }
  if (t > 22.9) {   // three teasers as silhouettes
    dim(ctx, 0.55 * clamp((t - 23.0) / 0.4)); kinetic(ctx, 'STRANGER THAN YOU THINK', 150, win(t, 23.17, 25.2), 80);
    const T = [['uk_1801', 'TECHNICALLY YOUNGER\nTHAN AMERICA', 420, 25.31], ['ad_pres', 'BEGGED TO BE\nRULED AGAIN', 960, 27.70], ['sm', 'SAID NO TO\nNAPOLEON', 1500, 31.72]];
    for (const [nm, txt, x, t0] of T) { const k = pop(t - t0); if (k <= 0) continue; silhouette(ctx, g => person(g, nm, x, 800, 300, { k }), 0); styledText(ctx, '?', x, 380, 120, { k, fill: C.yellow, stroke: C.goldDark }); styledText(ctx, txt, x, 870, 40, { k, fill: '#FFF', stroke: C.ink }); }
    if (t > 34.6) { countRow(ctx, t, 0, pop(t - 34.77)); chip(ctx, '6 COUNTRIES · OLDEST LAST', W / 2, 150, pop(t - 35.15), { size: 44, stroke: C.yellow }); }
  }
}
function chGiants(ctx, t) {   // 38.51–57.98
  if (t < 50.8) { const c = drift(cm(60, 40, 7.2, W / 2, 560), t, 38.5, 0.05, 12); bmap(ctx, c, 'wide');
    const G = [['fra', 41.93, 2.5, 46.5], ['esp', 42.55, -3.7, 40], ['prt', 43.05, -8.2, 39.6], ['rus', 43.75, 60, 60], ['irn', 44.19, 54, 32.5], ['chn', 44.83, 104, 34], ['jpn', 45.36, 138, 36.5]];
    for (const [k, t0, lo, la] of G) { lit(ctx, c, k, clamp((t - t0) / 0.3)); flagPin(ctx, k, ...P(c, lo, la), 30, pop(t - t0)); }
    chip(ctx, 'THE GIANTS WERE THERE TOO…', W / 2, 140, win(t, 39.71, 46.2), { size: 44 });
    [['RULERS', 47.28, 560], ['BORDERS', 47.97, 960], ['EVEN NAMES', 48.89, 1360]].forEach(([s, t0, x]) => chip(ctx, '🔄 ' + s, x, 140, pop(t - t0), { size: 40, bg: '#7A1F1F', stroke: '#FFF' }));
    if (t > 48.89) { const [x, y] = P(c, 54, 32.5); chip(ctx, 'PERSIA → IRAN', x, y + 70, pop(t - 49.1), { size: 30 }); }
    return; }
  darkBg(ctx, '#2A1A12', '#120C08'); const c = cm(137, 36, 60, 1400, 560);
  ctx.save(); ctx.beginPath(); ctx.roundRect(1020, 160, 780, 640, 26); ctx.clip(); bmap(ctx, c, 'asia'); lit(ctx, c, 'jpn', 1); ctx.restore(); ctx.strokeStyle = C.gold; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(1020, 160, 780, 640, 26); ctx.stroke();
  const [ox, oy] = P(c, 135.5, 34.7); ring(ctx, ox, oy, 36, t, C.yellow); chip(ctx, 'OSAKA', ox, oy + 60, 1, { size: 26 });
  person(ctx, 'builder', 520, 980, 330, { k: pop(t - 51.65), sq: 0.02 * Math.sin(t * 6) });
  // a little temple roof the builder made
  if (t > 51.9) { const k = pop(t - 52.06); ctx.save(); ctx.translate(780, 900); ctx.scale(k, k); ctx.fillStyle = '#B5523B'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-170, -160); ctx.quadraticCurveTo(0, -260, 170, -160); ctx.lineTo(120, -140); ctx.lineTo(-120, -140); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#E9DFC8'; ctx.fillRect(-100, -140, 200, 140); ctx.strokeRect(-100, -140, 200, 140); ctx.fillStyle = '#7A1F1F'; ctx.fillRect(-30, -90, 60, 90); ctx.restore(); }
  stamp(ctx, 'FOUNDED 578', 520, 230, t, 53.32, { size: 72, color: '#7A1F1F', rot: -5, bg: 'rgba(255,255,255,0.94)' });
  odometer(ctx, t, 54.54, 1.5, 0, 1198, v => `${fmt(Math.round(v))} YEARS OLD IN 1776`, 520, 380, 58, {});
}
// ------------------------------------------------------------------ the countdown row (top-left)
function countRow(ctx, t, litN, k = 1) { if (k <= 0) return; for (let i = 0; i < 6; i++) { const n = 6 - i, x = 80 + i * 74, on = n === litN, done = litN && n > litN;
  ctx.save(); ctx.globalAlpha = k * (done ? 0.45 : 1); ctx.translate(x, 70); ctx.scale((on ? 1.15 : 1) * k, (on ? 1.15 : 1) * k); ctx.fillStyle = on ? C.gold : 'rgba(11,13,18,0.85)'; ctx.strokeStyle = C.gold; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 29, 0, 7); ctx.fill(); ctx.stroke();
  setFont(ctx, 'Montserrat', 25); ctx.fillStyle = on ? C.ink : C.gold; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(`#${n}`, 0, 2); ctx.restore(); } }
function card(ctx, t, t0, t1, n, name, cast) { numCard(ctx, t, t0, t1, n, name, k => cast.forEach(([nm, x], i) => person(ctx, nm, x < W / 2 ? 330 : 1590, 1020, 280, { k: k * pop(t - t0 - 0.3 - i * 0.12), sq: 0.02 * Math.sin(t * 5 + i) }))); }
// ------------------------------------------------------------------ #6 Great Britain
function chBritain(ctx, t) {   // 57.98–94.02
  const c = drift(cm(-4, 54.6, 75, W / 2 + 80, 560), t, 57.9, 0.05, 30); bmap(ctx, c, 'eu');
  lit(ctx, c, 'gbr', t > 62.7 ? clamp((t - 67.03) / 0.4) : 0.5); if (t > 76.5) lit(ctx, c, 'irl', clamp((t - 76.63) / 0.4), '#7FB069', '#D8F3C9');
  if (t < 62.77) { card(ctx, t, 57.98, 62.6, 6, 'GREAT BRITAIN', [['gb_king', 560], ['us_rebel', 1360]]); return; }
  if (t < 74.56) { stamp(ctx, '1707', 400, 200, t, 67.03, { size: 100, color: '#7A1F1F', rot: -5, bg: 'rgba(255,255,255,0.94)' });
    if (t < 69.85) { chip(ctx, 'ENGLAND + SCOTLAND', ...P(c, -2, 56.2), pop(t - 68.3), { size: 34 }); goldLabel(ctx, 'GREAT BRITAIN', ...P(c, -1.5, 52.6), 60, pop(t - 69.22)); }
    person(ctx, 'gb_king', 1560, 1000, 280, { k: pop(t - 63.0), sq: 0.02 * Math.sin(t * 4) });
    if (t > 69.8) { dim(ctx, 0.45 * clamp((t - 69.9) / 0.3)); timeline(ctx, 300, 1620, 520, clamp((t - 69.9) / 0.8), [[1707, 'GREAT BRITAIN', C.gold, 70.0], [1776, 'THE REVOLUTION', '#6E8FB8', 70.5]], { from: 1690, to: 1790, t }); odometer(ctx, t, 72.06, 0.9, 0, 69, v => `JUST ${Math.round(v)} YEARS OLD`, W / 2, 300, 84, {}); }
    return; }
  if (t < 84.53) { stamp(ctx, '1801', 400, 200, t, 78.24, { size: 100, color: '#7A1F1F', rot: -5, bg: 'rgba(255,255,255,0.94)' }); if (t < 79.35) { goldLabel(ctx, '+ IRELAND', ...P(c, -8, 53.2), 52, pop(t - 76.7)); goldLabel(ctx, 'UNITED KINGDOM', ...P(c, -3, 51.2), 56, pop(t - 78.8)); }
    if (t > 79.3) { dim(ctx, 0.5 * clamp((t - 79.4) / 0.3)); timeline(ctx, 300, 1620, 520, clamp((t - 79.4) / 0.8), [[1776, 'USA', '#6E8FB8', 79.5], [1801, 'UNITED KINGDOM', C.gold, 79.9]], { from: 1765, to: 1810, t });
      person(ctx, 'us_rebel', 520, 1000, 240, { k: pop(t - 80.0) }); person(ctx, 'uk_1801', 1400, 1000, 240, { k: pop(t - 80.3) }); kinetic(ctx, 'UK: 25 YEARS YOUNGER!', 260, pop(t - 80.93), 84); }
    return; }
  dim(ctx, 0.55); const morph = clamp((t - 86.16) / 0.5), fo = popOut(88.1 - t);
  bigFlag(ctx, 'gbro', 560, 420, 420, pop(t - 84.7) * fo); styledText(ctx, '1707', 560, 200, 60, { k: pop(t - 84.7) * fo, fill: '#FFF', stroke: C.ink });
  bigFlag(ctx, 'gbr', 1360, 420, 420, morph * fo); styledText(ctx, '1801', 1360, 200, 60, { k: morph * fo, fill: C.yellow, stroke: C.goldDark }); if (morph > 0 && t < 88) sarrow(ctx, 820, 420, 1110, 420, morph, C.gold, 12);
  if (morph > 0.5) chip(ctx, '+ RED DIAGONAL FOR IRELAND', 1360, 660, pop(t - 86.8) * fo, { size: 32, stroke: C.yellow });
  if (t > 88.0) { dim(ctx, 0.35 * clamp((t - 88.1) / 0.3)); person(ctx, 'franklin', 760, 1010, 300, { k: pop(t - 88.19) }); chip(ctx, 'FRANKLIN: BORN 1706', 760, 470, pop(t - 88.94), { size: 40, stroke: C.yellow }); chip(ctx, 'GREAT BRITAIN: 1707', 1300, 560, pop(t - 90.5), { size: 40, bg: '#012169', stroke: '#FFF' }); kinetic(ctx, 'OLDER THAN THE COUNTRY!', 260, pop(t - 91.16), 80); }
}
// ------------------------------------------------------------------ #5 Nepal
function chNepal(ctx, t) {   // 94.02–140.98
  const c = drift(cm(84.5, 27.8, 120, W / 2, 560), t, 94, 0.05, 20); bmap(ctx, c, 'asia');
  if (t < 98.03) { lit(ctx, c, 'npl', 0.5); card(ctx, t, 94.02, 97.9, 5, 'NEPAL', [['prithvi', 560], ['gurkha', 1360]]); return; }
  if (t < 114.99) { lit(ctx, c, 'npl', clamp((t - 108.73) / 0.5)); mountains(ctx, ...P(c, 87.5, 29.0), 1.1, pop(t - 99.27)); mountains(ctx, ...P(c, 82.5, 30.2), 0.9, pop(t - 99.5));
    const r = rnd(5); for (let i = 0; i < 14; i++) { const lo = 80.5 + r() * 7.5, la = 27.0 + r() * 2.5; const k = pop(t - 100.0 - i * 0.04) * (1 - clamp((t - 108.73) / 0.5)); if (k > 0) { const [x, y] = P(c, lo, la); ctx.save(); ctx.globalAlpha = 0.9 * k; ctx.fillStyle = ['#E63946', '#3A86FF', '#2A9D8F', '#F4D03F', '#9B5DE5'][i % 5]; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 18, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); } }
    chip(ctx, 'A PATCHWORK OF LITTLE KINGDOMS', W / 2, 140, win(t, 100.0, 103.0), { size: 40 });
    const [gx, gy] = P(c, ...PL.gorkha); ring(ctx, gx, gy, 30, t, C.yellow); chip(ctx, 'GORKHA', gx, gy + 56, pop(t - 103.23), { size: 30 });
    if (t > 103.7) person(ctx, 'prithvi', 360, 1000, 280, { k: pop(t - 103.8) }); chip(ctx, 'PRITHVI NARAYAN SHAH', 360, 520, win(t, 104.13, 113.0), { size: 30, stroke: C.yellow });
    arrowGeo(ctx, c, PL.gorkha, PL.ktm, clamp((t - 105.11) / 2.4), C.gold, 10, 0.3); const [kx, ky] = P(c, ...PL.ktm); chip(ctx, 'KATHMANDU', kx + 30, ky + 60, pop(t - 107.54), { size: 30 });
    odometer(ctx, t, 105.35, 1.2, 0, 25, v => `${Math.round(v)} YEARS`, 1500, 300, 70, { k: popOut(108.6 - t) });
    stamp(ctx, '1768', 1500, 220, t, 108.73, { size: 100, color: '#7A1F1F', rot: -5, bg: 'rgba(255,255,255,0.94)' }); goldLabel(ctx, 'NEPAL', ...P(c, 84.2, 28.3), 72, pop(t - 111.25));
    chip(ctx, '8 YEARS BEFORE THE US', 1500, 360, pop(t - 112.25), { size: 38, stroke: C.yellow }); return; }
  if (t < 130.44) { lit(ctx, c, 'npl', 1); fillW(ctx, c, 'ind', '#C0392B', 0.75 * clamp((t - 118.2) / 0.5), '#FF8A8A'); flagPin(ctx, 'gbr', ...P(c, 80.5, 25.0), 34, pop(t - 116.12)); chip(ctx, 'BRITISH INDIA', ...P(c, 80.5, 23.6), pop(t - 118.2), { size: 30, bg: '#7A1F1F', stroke: '#FFF' });
    arrowGeo(ctx, c, [82.5, 25.2], [84.0, 27.9], clamp((t - 118.72) / 0.8), '#E63946', 12, -0.2); swords(ctx, ...P(c, 84.0, 28.3), 1.0, pop(t - 119.3) * popOut(122.0 - t), t);
    stamp(ctx, '1814–16', 360, 200, t, 115.6, { size: 70, color: '#7A1F1F', rot: -5, bg: 'rgba(255,255,255,0.94)', until: 121.8 }); chip(ctx, 'NEPAL LOST LAND', W / 2, 140, win(t, 120.36, 121.9), { size: 40, bg: '#7A1F1F', stroke: '#FFF' });
    if (t > 121.9) { dim(ctx, 0.45 * clamp((t - 122.0) / 0.3)); person(ctx, 'gurkha', 760, 1000, 300, { k: pop(t - 122.06) }); person(ctx, 'redcoat', 1160, 1000, 300, { k: pop(t - 122.69) }); stamp(ctx, 'RECRUITED!', 960, 260, t, 124.09, { size: 90, color: '#1E9E57', rot: -5, bg: 'rgba(255,255,255,0.94)', until: 127.4 }); chip(ctx, 'GURKHAS STILL SERVE TODAY', 960, 400, win(t, 125.39, 127.4), { size: 38, stroke: C.yellow });
      stamp(ctx, 'NEVER COLONIZED ✓', 960, 260, t, 127.62, { size: 84, color: '#1E9E57', rot: -5, bg: 'rgba(255,255,255,0.94)' }); } return; }
  dim(ctx, 0.6); const fk = pop(t - 133.07);
  if (t < 136.4) { bigFlag(ctx, 'irl', 420, 440, 300, fk * 0.9); bigFlag(ctx, 'jpn', 1500, 440, 300, fk * 0.9);
    if (fk > 0) { ctx.save(); ctx.translate(960, 460); ctx.scale(fk * 1.2, fk * 1.2); ctx.fillStyle = '#DC143C'; ctx.strokeStyle = '#003893'; ctx.lineWidth = 16; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-110, -170); ctx.lineTo(110, -40); ctx.lineTo(-30, -40); ctx.lineTo(110, 130); ctx.lineTo(-110, 130); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(-50, -70, 26, 0, Math.PI); ctx.fill(); ctx.beginPath(); ctx.arc(-50, 60, 30, 0, 7); ctx.fill(); ctx.restore(); }
    chip(ctx, 'THE ONLY NON-RECTANGLE NATIONAL FLAG', W / 2, 140, pop(t - 133.63), { size: 40, stroke: C.yellow }); return; }
  clockFace(ctx, 640, 470, 170, 5, 30, pop(t - 136.67), 'INDIA'); clockFace(ctx, 1280, 470, 170, 5, 45 * clamp((t - 137.0) / 0.8) + 30 * (1 - clamp((t - 137.0) / 0.8)), pop(t - 136.9), 'NEPAL');
  kinetic(ctx, '+15 MINUTES', 160, pop(t - 137.24), 90);
}
// ------------------------------------------------------------------ #4 Morocco
function chMorocco(ctx, t) {   // 140.98–193.06
  if (t < 162.89) { const c = drift(cm(-40, 33, 13, W / 2, 560), t, 141, 0.05, 20); bmap(ctx, c, 'wide'); lit(ctx, c, 'mar', 1); fillW(ctx, c, 'usal', '#6E8FB8', 0.85, '#CFE3FF');
    if (t < 145.43) { card(ctx, t, 140.98, 145.3, 4, 'MOROCCO', [['sultan', 560], ['washington', 1360]]); return; }
    stamp(ctx, '1777', 960, 160, t, 145.62, { size: 96, color: '#7A1F1F', rot: -5, bg: 'rgba(255,255,255,0.94)' });
    person(ctx, 'us_rebel', 330, 1000, 260, { k: pop(t - 146.9) }); [['BROKE 💸', 148.23, 420], ['AT WAR ⚔️', 148.87, 520], ['RECOGNIZED BY ~NOBODY', 150.02, 620]].forEach(([s, t0, y]) => chip(ctx, s, 330, y, win(t, t0, 151.4), { size: 30, bg: '#7A1F1F', stroke: '#FFF' }));
    person(ctx, 'sultan', 1600, 1000, 280, { k: pop(t - 151.56) }); chip(ctx, 'ROOTS: OVER 1,200 YEARS', 1600, 470, win(t, 154.05, 157.0), { size: 30, stroke: C.yellow });
    if (t > 155.9) { for (let i = 0; i < 3; i++) { const u = clamp((t - 156.0 - i * 0.3) / 2.2), A = P(c, -66 + i * 3, 37 - i * 3), B = P(c, -10, 33.5 + i); ship(ctx, lerp(A[0], B[0], easeIO(u)), lerp(A[1], B[1], easeIO(u)), 0.55, pop(t - 156.0 - i * 0.3), '#F4F1EA', 'usa'); } chip(ctx, 'AMERICAN SHIPS: WELCOME ⚓', ...P(c, -8, 29.5), pop(t - 156.82), { size: 30 }); }
    if (t > 157.9) { chip(ctx, 'OFTEN CALLED THE FIRST COUNTRY', 960, 280, pop(t - 157.97), { size: 40, stroke: C.yellow }); chip(ctx, 'TO RECOGNIZE THE UNITED STATES', 960, 370, pop(t - 159.48), { size: 40, stroke: C.yellow }); arrowGeo(ctx, c, PL.rabat, PL.east, clamp((t - 160.31) / 1.0), C.gold, 10, -0.25); }
    return; }
  if (t < 179.39) { const c = drift(cm(-2, 36, 34, W / 2, 560), t, 162.9, 0.05, 16); bmap(ctx, c, 'eu'); lit(ctx, c, 'mar', 1);
    const nk = popOut(172.7 - t); bigFlag(ctx, 'gbr', 360, 260, 220, pop(t - 165.47) * nk); redX(ctx, 360, 260, 140, clamp((t - 166.2) / 0.3) * nk); chip(ctx, 'NO MORE BRITISH NAVY', 360, 420, pop(t - 165.76) * nk, { size: 30, bg: '#7A1F1F', stroke: '#FFF' });
    const pk = pop(t - 169.13); if (pk > 0) { for (let i = 0; i < 2; i++) { const [x, y] = P(c, 2 + i * 6, 37.8 + i * 0.4); ship(ctx, x + Math.sin(t * 2 + i) * 10, y, 0.8, pk, '#141416'); emo(ctx, '☠️', x, y - 70, 48, pk); } chip(ctx, 'PIRATES OFF NORTH AFRICA', ...P(c, 5, 39.6), pk, { size: 30, bg: '#141416', stroke: '#FFF' }); }
    if (t > 170.6) { const [x, y] = P(c, -6.5, 34.2); emo(ctx, '⚓', x, y, 70, pop(t - 171.83)); chip(ctx, 'SAFE HARBOR', x, y + 70, pop(t - 172.13), { size: 32, stroke: C.yellow }); }
    if (t > 172.7) { dim(ctx, 0.45 * clamp((t - 172.8) / 0.3)); person(ctx, 'washington', 420, 1000, 300, { k: pop(t - 172.88) }); stamp(ctx, '1789', 420, 240, t, 174.78, { size: 80, color: '#7A1F1F', rot: -5, bg: 'rgba(255,255,255,0.94)' });
      quoteCard(ctx, 1200, 520, 900, 380, pop(t - 176.42, 0.4), '"Great and\nmagnanimous Friend"', '— GEORGE WASHINGTON TO THE SULTAN'); }
    return; }
  const c = drift(cm(-5.81, 35.7, 900, 1300, 520), t, 179.4, 0.05, 14); darkBg(ctx);
  if (t < 186.9) { const k = pop(t - 179.61, 0.4); ctx.save(); ctx.translate(700, 520); ctx.rotate(-0.02); ctx.scale(k, k); ctx.fillStyle = '#F4EBD3'; ctx.strokeStyle = C.ink; ctx.lineWidth = 7; ctx.fillRect(-300, -280, 600, 560); ctx.strokeRect(-300, -280, 600, 560); ctx.restore();
    styledText(ctx, 'TREATY OF\nFRIENDSHIP', 700, 380, 56, { k, fill: '#2B2B33', stroke: '#F4EBD3', shadow: 0, font: 'Playfair Display' }); styledText(ctx, '1786', 700, 560, 90, { k, fill: '#7A1F1F', stroke: '#F4EBD3', shadow: 0 }); flagPin(ctx, 'usa', 560, 700, 40, k); flagPin(ctx, 'mar', 840, 700, 40, k);
    odometer(ctx, t, 182.54, 1.4, 0, 240, v => `${Math.round(v)} YEARS UNBROKEN`, 1400, 420, 70, {}); chip(ctx, 'LONGEST UNBROKEN TREATY IN US HISTORY', 1400, 560, pop(t - 183.1), { size: 30, stroke: C.yellow }); return; }
  const m = cm(-5.81, 35.75, 300, 1350, 540); ctx.save(); ctx.beginPath(); ctx.roundRect(900, 140, 900, 760, 26); ctx.clip(); bmap(ctx, m, 'eu'); lit(ctx, m, 'mar', 0.6); ctx.restore(); ctx.strokeStyle = C.gold; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(900, 140, 900, 760, 26); ctx.stroke();
  const [tx, ty] = P(m, ...PL.tangier); ring(ctx, tx, ty, 30, t, C.yellow); chip(ctx, 'TANGIER', tx, ty + 56, 1, { size: 30 });
  building(ctx, 480, 820, 1.6, pop(t - 187.08)); chip(ctx, 'TANGIER AMERICAN LEGATION', 480, 900, pop(t - 187.3), { size: 32 }); chip(ctx, '1ST US PROPERTY ABROAD', 480, 200, pop(t - 188.0), { size: 40, stroke: C.yellow }); stamp(ctx, 'STILL THERE TODAY ✓', 480, 320, t, 190.92, { size: 54, color: '#1E9E57', rot: -5, bg: 'rgba(255,255,255,0.94)' });
}
// ------------------------------------------------------------------ #3 Ethiopia
function chEthiopia(ctx, t) {   // 193.06–258.33
  if (t < 220.95) { const c0 = cm(20, 5, 9.5, W / 2, 560), c1 = cm(39, 12, 30, W / 2, 560); const c = t < 212.0 ? drift(c0, t, 193, 0.04, 18) : camMix(c0, c1, (t - 212.0) / 1.2); bmap(ctx, c, 'afr');
    if (t < 198.21) { lit(ctx, c, 'eth', 0.6); card(ctx, t, 193.06, 198.1, 3, 'ETHIOPIA', [['menelik', 560], ['it_general', 1360]]); return; }
    const scr = clamp((t - 208.46) / 1.2); if (scr > 0) { ctx.save(); ctx.globalAlpha = 0.6 * scr; fillW(ctx, c, 'afr', '#8C5A50', 1); ctx.restore(); fillW(ctx, c, 'lbr', GOLD, 0.9 * scr, GLOW); chip(ctx, 'EUROPE CARVES UP AFRICA', W / 2, 140, win(t, 208.46, 211.6), { size: 40, bg: '#7A1F1F', stroke: '#FFF' }); }
    lit(ctx, c, 'eth', 1); goldLabel(ctx, 'ETHIOPIA', ...P(c, 39.5, 8.0), 64, pop(t - 199.77) * (t < 212 ? 1 : 0));
    if (t < 207.5) { emo(ctx, '👑', ...P(c, 39.5, 12.5), 80, pop(t - 200.36)); chip(ctx, 'ROYAL LINE: KING SOLOMON & THE QUEEN OF SHEBA', W / 2, 140, pop(t - 202.65) * popOut(207.4 - t), { size: 34 }); mountains(ctx, ...P(c, 39, 6.5), 0.9, pop(t - 204.88) * popOut(207.4 - t)); chip(ctx, 'HIGHLANDS ⛰️', ...P(c, 40, 4.6), pop(t - 205.22) * popOut(207.4 - t), { size: 30 }); }
    if (t > 210.8) { stamp(ctx, '1896', 360, 200, t, 210.9, { size: 96, color: '#7A1F1F', rot: -5, bg: 'rgba(255,255,255,0.94)' }); fillW(ctx, c, 'eri', '#4F8F5F', 0.9, '#C9F2D0'); flagPin(ctx, 'ita', ...P(c, 38.5, 15.7), 30, pop(t - 212.08));
      arrowGeo(ctx, c, [39.0, 15.6], PL.adwa, clamp((t - 212.37) / 0.7), '#E63946', 10, 0.2); const [ax, ay] = P(c, ...PL.adwa); swords(ctx, ax, ay - 20, 1.2, pop(t - 213.34), t); chip(ctx, 'ADWA', ax, ay + 70, pop(t - 213.74), { size: 34 });
      if (t > 214.2) { person(ctx, 'menelik', 1500, 1000, 290, { k: pop(t - 214.44) }); person(ctx, 'it_general', 420, 1000, 270, { k: pop(t - 214.6) }); stamp(ctx, 'CRUSHED!', 960, 300, t, 215.29, { size: 90, rot: -6, bg: 'rgba(255,255,255,0.94)', until: 216.9 }); chip(ctx, 'ITALY RECOGNIZES ETHIOPIA', 960, 300, pop(t - 217.12), { size: 44, stroke: C.yellow }); } }
    return; }
  if (t < 243.53) { parchment(ctx, t, 1); styledText(ctx, 'THE 1889 TREATY', W / 2, 120, 64, { k: pop(t - 223.74), fill: '#2B2B33', stroke: '#E9D9B4', shadow: 0, font: 'Playfair Display' });
    const tear = clamp((t - 238.07) / 0.5);
    [[560, 'AMHARIC COPY', 'eth', 'COULD', '#1E9E57', 228.7], [1360, 'ITALIAN COPY', 'ita', 'MUST', '#B3121B', 232.45]].forEach(([x, lab, iso, word, col, t0], i) => { const k = pop(t - 226.0 - i * 0.3); if (k <= 0) return;
      ctx.save(); ctx.translate(x + (i ? 1 : -1) * tear * 60, 560); ctx.rotate((i ? 1 : -1) * (0.02 + tear * 0.12)); ctx.scale(k, k); ctx.fillStyle = '#F7EED8'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.fillRect(-300, -300, 600, 600); ctx.strokeRect(-300, -300, 600, 600); ctx.fillStyle = '#B9A389'; for (let j = 0; j < 6; j++) ctx.fillRect(-240, -160 + j * 52, j === 3 ? 300 : 480, 14); ctx.restore();
      flagPin(ctx, iso, x - 220, 300, 34, k); styledText(ctx, lab, x + 20, 300, 36, { k, fill: '#2B2B33', stroke: '#F7EED8', shadow: 0 }); styledText(ctx, `"${word}"`, x, 690, 96, { k: pop(t - t0), fill: col, stroke: '#F7EED8', shadow: 0, rot: -3 }); });
    stamp(ctx, 'PROTECTORATE?!', 1360, 470, t, 235.24, { size: 64, rot: -8, bg: 'rgba(255,255,255,0.94)', until: 237.9 });
    if (t > 236.1) person(ctx, 'menelik', 960, 1030, 280, { k: pop(t - 236.3) }); if (tear > 0) chip(ctx, 'TORN UP! 💥', 960, 470, pop(t - 238.3), { size: 46, bg: '#7A1F1F', stroke: '#FFF' });
    kinetic(ctx, 'WAR OVER ONE WORD…', 210, win(t, 239.34, 241.6), 80); stamp(ctx, '…AND LOST', 960, 210, t, 241.67, { size: 84, rot: -6, bg: 'rgba(255,255,255,0.94)' }); return; }
  if (t < 250.2) { const c = drift(cm(20, 5, 9.5, W / 2, 560), t, 243.5, 0.03, 8); bmap(ctx, c, 'afr'); ctx.save(); ctx.globalAlpha = 0.6; fillW(ctx, c, 'afr', '#8C5A50', 1); ctx.restore(); lit(ctx, c, 'eth', 1); lit(ctx, c, 'lbr', pop(t - 244.29));
    goldLabel(ctx, 'ETHIOPIA', ...P(c, 39.5, 8.0), 56, 1); goldLabel(ctx, 'LIBERIA', ...P(c, -9.5, 4.5), 48, pop(t - 244.29)); flagPin(ctx, 'lbr', ...P(c, -9.5, 8.8), 28, pop(t - 244.4)); flagPin(ctx, 'eth', ...P(c, 39.5, 12.0), 30, 1);
    chip(ctx, 'NEVER COLONIES', W / 2, 140, pop(t - 246.24), { size: 44, stroke: C.yellow }); chip(ctx, '(ITALY OCCUPIED ETHIOPIA 1936–41)', W / 2, 230, pop(t - 247.0), { size: 26 }); return; }
  darkBg(ctx); const k = pop(t - 250.56, 0.4);
  for (let i = 0; i < 13; i++) { const big = i < 12, x = big ? 280 + (i % 6) * 140 : 1130, y = big ? 360 + Math.floor(i / 6) * 160 : 440, kk = pop(t - 250.6 - i * 0.07); if (kk <= 0) continue; ctx.save(); ctx.translate(x, y); ctx.scale(kk, kk); ctx.fillStyle = big ? '#F4EBD3' : '#F4D03F'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(-56, -60, big ? 112 : 70, 120); ctx.strokeRect(-56, -60, big ? 112 : 70, 120); ctx.restore();
    styledText(ctx, big ? String(i + 1) : '13', x + (big ? 0 : -21), y, 40, { k: kk, fill: '#2B2B33', stroke: big ? '#F4EBD3' : '#F4D03F', shadow: 0 }); }
  chip(ctx, '12 MONTHS × 30 DAYS + A SHORT 13TH', 700, 640, pop(t - 251.67), { size: 30 });
  styledText(ctx, '2026', 1550, 330, 110, { k: pop(t - 252.3), fill: '#FFF', stroke: C.ink }); styledText(ctx, '2019', 1550, 520, 150, { k: pop(t - 253.66), fill: C.yellow, stroke: C.goldDark, rot: -4 }); flagPin(ctx, 'eth', 1340, 520, 40, pop(t - 253.66)); flagPin(ctx, 'usa', 1340, 330, 34, pop(t - 252.3));
  kinetic(ctx, 'IT’S STILL 7 YEARS AGO', 820, pop(t - 255.96), 84);
}
// ------------------------------------------------------------------ #2 Andorra
function chAndorra(ctx, t) {   // 258.33–327.75
  const c = drift(cm(1.0, 42.5, 140, W / 2, 560), t, 258.3, 0.05, 30); bmap(ctx, c, 'pyr'); fillW(ctx, c, 'fra', '#6E8FB8', 0.45); fillW(ctx, c, 'esp', '#C08A5A', 0.45);
  const [ax, ay] = P(c, 1.55, 42.55); lit(ctx, c, 'and', 1); ring(ctx, ax, ay, 26, t, C.yellow);
  const lk = t < 265.24 ? 0 : 1; goldLabel(ctx, 'FRANCE', ...P(c, 4.2, 44.5), 52, lk); goldLabel(ctx, 'SPAIN', ...P(c, -0.5, 41.3), 52, lk);
  if (t < 265.24) { card(ctx, t, 258.33, 265.1, 2, 'ANDORRA', [['ad_bishop', 560], ['ad_pres', 1360]]); return; }
  goldLabel(ctx, 'ANDORRA', ax, ay - 60, 46, 1);
  if (t < 280.0) { stamp(ctx, '1278', 960, 160, t, 265.43, { size: 96, color: '#7A1F1F', rot: -5, bg: 'rgba(255,255,255,0.94)', until: 272.4 }); chip(ctx, 'HIGH IN THE PYRENEES ⛰️', ax, ay + 70, pop(t - 269.87), { size: 28 });
    person(ctx, 'count1278', 420, 1000, 280, { k: pop(t - 266.44) }); person(ctx, 'bishop1278', 1500, 1000, 280, { k: pop(t - 267.19) }); chip(ctx, 'FRENCH COUNT', 420, 470, pop(t - 266.77), { size: 28 }); chip(ctx, 'SPANISH BISHOP', 1500, 470, pop(t - 267.63), { size: 28 });
    swords(ctx, 960, 760, 1.2, pop(t - 268.12) * popOut(272.4 - t), t);
    if (t > 272.5) { stamp(ctx, 'SHARE IT', 960, 200, t, 272.7, { size: 84, color: '#1E9E57', rot: -5, bg: 'rgba(255,255,255,0.94)', until: 275.0 }); chip(ctx, '2 RULERS · 1 VALLEY', 960, 760, pop(t - 273.41), { size: 44, stroke: C.yellow }); }
    if (t > 275.0) { chip(ctx, 'NEITHER COULD TAKE IT WITHOUT WAR', 960, 200, pop(t - 275.15), { size: 38 }); sarrow(ctx, 700, 560, ax - 40, ay, clamp((t - 275.4) / 0.4), '#6E8FB8', 10); sarrow(ctx, 1220, 560, ax + 40, ay + 20, clamp((t - 275.5) / 0.4), '#C08A5A', 10); } return; }
  if (t < 291.56) { chip(ctx, 'COUNT’S TITLE → KINGS OF FRANCE', 960, 160, pop(t - 281.31) * popOut(283.6 - t), { size: 38 }); emo(ctx, '👑', 420, 600, 120, pop(t - 282.07) * popOut(283.6 - t));
    if (t > 283.6) { flash(ctx, clamp((t - 283.98) / 0.3)); bigFlag(ctx, 'fra', 420, 520, 300, pop(t - 284.0)); stamp(ctx, '1793: DEAL CANCELLED', 960, 200, t, 284.86, { size: 64, rot: -5, bg: 'rgba(255,255,255,0.94)' }); chip(ctx, 'A RELIC OF THE OLD KINGS', 960, 330, pop(t - 287.31), { size: 34 });
      chip(ctx, 'ANDORRA: FREE?!', ax, ay + 80, pop(t - 288.77), { size: 40, stroke: C.yellow }); } return; }
  if (t < 306.88) { kinetic(ctx, 'IT ASKED TO BE RULED AGAIN', 160, win(t, 293.22, 295.8), 76);
    const th = clamp((t - 295.95) / 0.6); if (th > 0 && t < 297.5) { sarrow(ctx, 1300, 700, ax + 30, ay + 30, th, '#E63946', 14); chip(ctx, 'SPAIN COULD SWALLOW IT', 1300, 780, pop(t - 296.75), { size: 34, bg: '#7A1F1F', stroke: '#FFF' }); }
    stamp(ctx, '1806', 960, 160, t, 297.63, { size: 90, color: '#7A1F1F', rot: -5, bg: 'rgba(255,255,255,0.94)', until: 300.7 }); person(ctx, 'napoleon', 420, 1000, 290, { k: pop(t - 298.57) * popOut(302.4 - t) }); chip(ctx, 'NAPOLEON TAKES THE TITLE BACK', 420, 470, win(t, 299.05, 302.3), { size: 28 });
    if (t > 302.3) { person(ctx, 'ad_pres', 420, 1000, 290, { k: pop(t - 302.55) }); emo(ctx, '👑', 420, 380, 90, pop(t - 303.08)); chip(ctx, 'CO-PRINCE', 420, 470, pop(t - 303.32), { size: 36, stroke: C.yellow }); chip(ctx, 'TODAY: THE FRENCH PRESIDENT', 960, 160, pop(t - 304.31), { size: 44, bg: '#0055A4', stroke: '#FFF' }); flagPin(ctx, 'fra', 640, 470, 36, pop(t - 304.88)); } return; }
  if (t < 321.78) { person(ctx, 'ad_bishop', 1500, 1000, 290, { k: pop(t - 307.0) }); chip(ctx, 'A TRIBUTE FOR THE PRINCES', 960, 160, win(t, 309.55, 313.6), { size: 40 });
    [['🍖', 311.41, 0], ['🧀', 311.9, 1], ['🐔', 312.89, 2]].forEach(([e, t0, i]) => { const u = clamp((t - t0) / 0.9); if (t > t0) emo(ctx, e, lerp(ax, 1500 - 80 + i * 80, easeIO(u)), lerp(ay, 520, easeIO(u)) - Math.sin(Math.PI * u) * 160, 84, 1); });
    stamp(ctx, 'CONSTITUTION: 1993', 960, 160, t, 315.61, { size: 60, color: '#7A1F1F', rot: -5, bg: 'rgba(255,255,255,0.94)', until: 316.9 });
    if (t > 316.9) { ballot(ctx, 420, 900, 1.3, pop(t - 317.29), t); chip(ctx, 'PRINCE CHOSEN BY FRENCH VOTERS', 960, 160, pop(t - 318.37), { size: 40, stroke: C.yellow }); } return; }
  stamp(ctx, 'NO ARMY', 960, 180, t, 323.05, { size: 90, rot: -5, bg: 'rgba(255,255,255,0.94)' });
  const ek = pop(t - 325.1); flagPin(ctx, 'fra', ...P(c, 1.4, 43.5), 44, ek); emo(ctx, '👀', ...P(c, 2.4, 43.5), 60, ek); flagPin(ctx, 'esp', ...P(c, 1.0, 41.6), 44, pop(t - 325.32)); emo(ctx, '👀', ...P(c, 2.0, 41.6), 60, pop(t - 325.32));
  chip(ctx, 'TWO NEIGHBORS WATCHING EACH OTHER', 960, 300, pop(t - 325.72), { size: 38, stroke: C.yellow });
}
// ------------------------------------------------------------------ #1 San Marino
function chSanMarino(ctx, t) {   // 327.75–417.92
  if (t < 332.9) { const c = cm(12.4, 43.3, 90, W / 2, 560); bmap(ctx, c, 'ita'); lit(ctx, c, 'smr', 1); card(ctx, t, 327.75, 332.8, 1, 'SAN MARINO', [['marinus', 560], ['sm', 1360]]); return; }
  if (t < 349.14) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#9ED5EA'); g.addColorStop(1, '#E9F4F7'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    titano(ctx, 1120, 1080, 1.4, pop(t - 338.36, 0.5), t); stamp(ctx, '301 AD', 360, 180, t, 333.36, { size: 96, color: '#7A1F1F', rot: -5, bg: 'rgba(255,255,255,0.94)', until: 343.9 });
    const climb = clamp((t - 338.4) / 3.6); person(ctx, 'marinus', lerp(380, 1030, easeIO(climb)), lerp(1040, 640, easeIO(climb)), 220, { k: pop(t - 334.43), sq: 0.03 * Math.sin(t * 8) });
    chip(ctx, 'FLEEING ROME’S PERSECUTION', 360, 300, win(t, 335.78, 338.2), { size: 32 }); chip(ctx, 'MOUNT TITANO', 1300, 300, pop(t - 338.97), { size: 40, stroke: C.yellow });
    if (t > 343.1) { const r = pop(t - 343.29); [[180, 0], [300, 1]].forEach(([x, i]) => { const fall = clamp((t - 343.56 - i * 0.1) / 0.6); ctx.save(); ctx.translate(x, 1060); ctx.rotate((i ? 1 : -1) * 1.3 * easeIn(fall)); ctx.scale(r, r); ctx.fillStyle = '#E9DFC8'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(-30, -300, 60, 300); ctx.strokeRect(-30, -300, 60, 300); ctx.fillRect(-44, -326, 88, 26); ctx.strokeRect(-44, -326, 88, 26); ctx.restore(); }); chip(ctx, 'ROME FELL', 240, 600, pop(t - 343.4), { size: 36, bg: '#7A1F1F', stroke: '#FFF' }); }
    [['POPES', 344.23], ['DUKES', 344.71], ['WARLORDS', 345.18]].forEach(([s, t0], i) => chip(ctx, s, 560 + i * 230, 180, win(t, t0, 346.5), { size: 32 }));
    stamp(ctx, 'SAN MARINO STAYED', 1120, 200, t, 347.34, { size: 70, color: '#1E9E57', rot: -5, bg: 'rgba(255,255,255,0.94)' }); return; }
  if (t < 360.17) { darkBg(ctx, '#1A2A3A', '#0B1A24'); titano(ctx, 960, 1180, 0.9, 0.4, t);
    clockFace(ctx, 380, 420, 140, 6, (t - 352.4) * 60 % 60, pop(t - 352.24), 'EVERY 6 MONTHS'); person(ctx, 'regent', 860, 1000, 280, { k: pop(t - 354.1) }); person(ctx, 'regent', 1160, 1000, 280, { k: pop(t - 354.3), flip: true });
    chip(ctx, '2 HEADS OF STATE AT ONCE', 1010, 300, pop(t - 354.46), { size: 40, stroke: C.yellow }); chip(ctx, 'CAPTAINS REGENT', 1010, 400, pop(t - 355.8), { size: 34 }); stamp(ctx, 'SINCE 1243', 1600, 200, t, 357.83, { size: 70, color: '#7A1F1F', rot: -5, bg: 'rgba(255,255,255,0.94)' }); return; }
  if (t < 375.62) { const c = drift(cm(12.0, 43.3, 75, W / 2, 560), t, 360, 0.05, 15); bmap(ctx, c, 'ita'); const uni = clamp((t - 367.31) / 0.8); fillW(ctx, c, 'ita', '#5FA06A', 0.75 * uni, '#C9F2D0'); lit(ctx, c, 'smr', 1);
    const [sx, sy] = P(c, ...PL.titano); ring(ctx, sx, sy, 28, t, C.yellow); goldLabel(ctx, 'SAN MARINO', sx + 30, sy - 60, 44, 1);
    if (t < 366.6) { stamp(ctx, '1797', 360, 180, t, 360.36, { size: 90, color: '#7A1F1F', rot: -5, bg: 'rgba(255,255,255,0.94)' }); person(ctx, 'napoleon', 420, 1000, 290, { k: pop(t - 361.46) }); person(ctx, 'sm', 1500, 1000, 290, { k: pop(t - 363.17) });
      bubble(ctx, 1500, 430, 'NO THANKS! 🙅', 40, [0, 70], pop(t - 363.96)); chip(ctx, 'BIGGER = MORE WORTH INVADING', 960, 160, pop(t - 364.79), { size: 38, stroke: C.yellow }); return; }
    chip(ctx, 'ITALY UNIFIES (1800s)', 960, 160, pop(t - 367.0), { size: 40 }); chip(ctx, 'LEFT ALONE ✓', sx + 30, sy + 70, pop(t - 369.95), { size: 32, stroke: C.yellow });
    if (t > 370.6) { person(ctx, 'garibaldi', 1500, 1000, 290, { k: pop(t - 373.35) }); chip(ctx, 'IT ONCE SHELTERED GARIBALDI', 1500, 470, pop(t - 371.67), { size: 30, stroke: C.yellow }); } return; }
  if (t < 385.79) { const c = drift(cm(12.4, 43.9, 300, W / 2, 560), t, 375.6, 0.04, 10); bmap(ctx, c, 'ita'); lit(ctx, c, 'smr', 1); stamp(ctx, '1944', 360, 180, t, 375.95, { size: 90, color: '#7A1F1F', rot: -5, bg: 'rgba(255,255,255,0.94)' });
    const fl = clamp((t - 377.36) / 1.6); ctx.save(); ctx.strokeStyle = '#E63946'; ctx.lineWidth = 10; ctx.setLineDash([24, 16]); ctx.beginPath(); for (let i = 0; i <= 30 * fl; i++) { const lo = 11.2 + i * 0.07, [x, y] = P(c, lo, 43.75 + Math.sin(i * 0.6) * 0.06); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); chip(ctx, 'WWII FRONT LINE', ...P(c, 11.6, 43.6), pop(t - 378.0), { size: 30, bg: '#7A1F1F', stroke: '#FFF' });
    const [sx, sy] = P(c, ...PL.titano); const r = rnd(9); for (let i = 0; i < 30; i++) { const ph = r(), ang = r() * 6.28, u = ((t - 380) * 0.4 + ph) % 1; if (t < 380) break; const d = 420 * (1 - u); emo(ctx, '🧍', sx + Math.cos(ang) * d, sy + Math.sin(ang) * d * 0.6, 34, 1); }
    odometer(ctx, t, 380.61, 0.8, 0, 15000, v => `${fmt(Math.round(v / 100) * 100)} PEOPLE`, 1500, 300, 64, {}); odometer(ctx, t, 382.72, 1.2, 0, 100000, v => `+${fmt(Math.round(v / 1000) * 1000)} REFUGEES`, 1500, 420, 74, { fill: '#7FE07F', stroke: '#0B3A12' }); return; }
  if (t < 397.87) { parchment(ctx, t, 1); scrollDoc(ctx, 520, 520, 1.6, pop(t - 386.03), 'CONSTITUTION'); stamp(ctx, '1600', 520, 220, t, 387.15, { size: 84, color: '#7A1F1F', rot: -5, bg: 'rgba(255,255,255,0.94)' }); chip(ctx, 'STILL IN USE', 520, 860, pop(t - 388.04), { size: 40, stroke: C.yellow });
    if (t > 389.0) { person(ctx, 'lincoln', 1400, 1000, 300, { k: pop(t - 389.21) }); chip(ctx, 'HONORARY CITIZEN (1861)', 1400, 450, pop(t - 390.36), { size: 32, stroke: C.yellow }); }
    if (t > 391.5) { dim(ctx, 0.88 * clamp((t - 391.6) / 0.3)); person(ctx, 'sm', 960, 1000, 320, { k: pop(t - 392.88) }); odometer(ctx, t, 394.08, 1.6, 0, 1475, v => fmt(Math.round(v)), W / 2, 330, 170, {}); chip(ctx, 'YEARS OLD IN 1776', W / 2, 480, pop(t - 396.16), { size: 46 }); } return; }
}
// ------------------------------------------------------------------ the rule + punchline
function chRule(ctx, t) {   // 397.87–429.91
  if (t < 417.92) { const c = drift(cm(20, 30, 9.5, W / 2, 560), t, 397.9, 0.04, 20); bmap(ctx, c, 'wide');
    const tiny = [['smr', 16.5, 46.5, 'TITANO', 406.81], ['and', -2.5, 41.0, 'PYRENEES', 407.6], ['npl', 84, 28, 'HIMALAYAS', 408.5], ['eth', 39.5, 9, 'ETHIOPIAN HIGHLANDS', 409.5]];
    lit(ctx, c, 'gbr', pop(t - 400.91), '#C0392B', '#FF8A8A'); lit(ctx, c, 'mar', pop(t - 401.34), '#C0392B', '#FF8A8A');
    if (t < 403.6) { chip(ctx, 'BIG ONES: SURVIVED BY BEING STRONG 💪', W / 2, 140, pop(t - 402.02), { size: 40 }); }
    for (const [k, lo, la, name, t0] of tiny) { lit(ctx, c, k, clamp((t - 403.81) / 0.4)); const [x, y] = P(c, lo, la); if (t > 404.5) mountains(ctx, x, y + 10, 0.32, pop(t - 405.85)); chip(ctx, name, x, y + 50, pop(t - t0), { size: 24, stroke: C.yellow }); }
    if (t > 403.6 && t < 410.8) chip(ctx, 'TINY ONES: MOUNTAINS ⛰️', W / 2, 140, pop(t - 403.81), { size: 44, stroke: C.yellow });
    [['TOO HARD TO REACH', 410.91], ['TOO SMALL TO BE WORTH IT', 412.05], ['TOO USEFUL TO BOTH NEIGHBORS', 414.88]].forEach(([s, t0], i) => chip(ctx, s, W / 2, 140 + i * 90, pop(t - t0) * (t > 410.8 ? 1 : 0), { size: 38, bg: i === 2 ? '#0055A4' : 'rgba(8,20,28,0.9)', stroke: '#FFF' }));
    return; }
  darkBg(ctx, '#2A1A30', '#120C18'); person(ctx, 'us_party', 600, 1000, 300, { k: pop(t - 418.0), sq: 0.02 * Math.sin(t * 5) }); person(ctx, 'sm', 1320, 1000, 320, { k: pop(t - 420.44) });
  styledText(ctx, '250', 600, 330, 120, { k: pop(t - 418.7), fill: '#FFF', stroke: C.ink }); styledText(ctx, '1,725', 1320, 330, 120, { k: pop(t - 420.64), fill: C.yellow, stroke: C.goldDark });
  kinetic(ctx, 'STILL THE NEW PART OF TOWN', 160, pop(t - 421.89), 80);
  if (t > 423.2) { const kc = clamp((t - 423.3) / 0.4); dim(ctx, 0.88 * kc); title(ctx, 'OLDER THAN THE USA', 300, pop(t - 423.4), 110); seal(ctx, 1700, 860, pop(t - 424.0)); chip(ctx, 'SUBSCRIBE FOR MORE MAP MYSTERIES', 640, 900, pop(t - 424.2), { size: 34, stroke: C.yellow }); }
}
// ------------------------------------------------------------------ the subscribe break (raw clock 193.06–202.53)
const SUB0 = 193.06, SUBD = 9.47;
function chSubscribe(ctx, t) {
  darkBg(ctx, '#3A1418', '#160A0C'); countRow(ctx, t, 4);
  person(ctx, 'sultan', 420, 1000, 300, { k: pop(t - 193.3), sq: 0.02 * Math.sin(t * 5) }); chip(ctx, '1777: ONE OF THE FIRST TO RECOGNIZE THE US', 420, 470, win(t, 194.15, 196.8), { size: 28 });
  seal(ctx, 1560, 330, pop(t - 196.94)); chip(ctx, 'RECOGNIZE THIS CHANNEL 👀', 1500, 500, pop(t - 197.43), { size: 34, stroke: C.yellow });
  const press = clamp((t - 198.15) / 0.25), done = t > 199.13, k = pop(t - 197.58);
  if (k > 0) { ctx.save(); ctx.translate(1000, 720); ctx.scale(k * (1 - 0.08 * press * (1 - clamp((t - 198.4) / 0.3))), k); ctx.fillStyle = done ? '#5A5A5F' : '#E62117'; ctx.strokeStyle = '#FFF'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-300, -80, 600, 160, 80); ctx.fill(); ctx.stroke(); ctx.restore();
    styledText(ctx, done ? 'SUBSCRIBED ✓' : '▶ SUBSCRIBE', 1000, 724, 64, { k, fill: '#FFF', shadow: 0 }); }
  if (t > 198.0 && t < 198.9) emo(ctx, '👆', 1080, 820 - 30 * Math.sin(clamp((t - 198.0) / 0.4) * Math.PI), 110, 1);
  chip(ctx, '1 SECOND · FREE', 1000, 900, pop(t - 199.8), { size: 40, stroke: C.yellow });
  if (t > 200.3) { scrollDoc(ctx, 1560, 760, 0.9, pop(t - 200.34), 'TREATY'); redX(ctx, 1560, 760, 170, clamp((t - 200.5) / 0.3)); chip(ctx, 'NO TREATY REQUIRED', 1560, 930, pop(t - 200.78), { size: 32 }); }
}
// ------------------------------------------------------------------ storyboard
const CUTS = [22.93, 38.51, 50.8, 57.98, 62.77, 74.56, 84.53, 94.02, 98.03, 114.99, 130.44, 140.98, 145.43, 162.89, 179.39, 186.9, 193.06, 198.21, 220.95, 243.53, 250.2, 258.33, 265.24, 327.75, 332.9, 349.14, 360.17, 375.62, 385.79, 397.87, 417.92];
function scene(ctx, t) {
  if (t < 38.51) chMap(ctx, t); else if (t < 57.98) chGiants(ctx, t); else if (t < 94.02) chBritain(ctx, t); else if (t < 140.98) chNepal(ctx, t); else if (t < 193.06) chMorocco(ctx, t);
  else if (t < 258.33) chEthiopia(ctx, t); else if (t < 327.75) chAndorra(ctx, t); else if (t < 397.87) chSanMarino(ctx, t); else chRule(ctx, t);
  const litN = t < 57.98 ? 0 : t < 94.02 ? 6 : t < 140.98 ? 5 : t < 193.06 ? 4 : t < 258.33 ? 3 : t < 327.75 ? 2 : t < 397.87 ? 1 : 0; if (litN) countRow(ctx, t, litN);
  for (const tc of CUTS) { const d = t - tc; if (d > -0.15 && d < 0.15) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(d) / 0.15; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  flash(ctx, clamp((t - 6.03) / 0.3)); flash(ctx, clamp((t - 19.99) / 0.3)); flash(ctx, clamp((t - 215.29) / 0.3), '#FFD0D0');
}
const QUESTION = 'WHICH COUNTRY’S REAL AGE SURPRISED YOU MOST? 👇';
const NOSUBS = new URLSearchParams(location.search).has('nosubs');
function drawText(ctx, t) { if (NOSUBS) return; for (const [t0, t1, txt] of CAPTIONS) { const k = win(t, t0, t1, .2, .14); if (k > 0) styledText(ctx, txt, W / 2, CAPTION.y + 80, CAPTION.size, { k, shadow: CAPTION.shadow, maxW: 1700 }); } }
function vignette(ctx) { const g = ctx.createRadialGradient(W / 2, H * .5, H * .45, W / 2, H * .5, H * 1.0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.4)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function renderAt(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  t = t < 38.51 ? t : t + 19.47;   // the 'giants' list was cut: the rest of the storyboard keeps its old clock
  const st = t < SUB0 ? t : t < SUB0 + SUBD ? -1 : t - SUBD;
  if (st < 0) chSubscribe(ctx, t); else scene(ctx, st);
  for (const tc of [38.51 + 19.47, SUB0, SUB0 + SUBD]) { const d = t - tc; if (d > -0.15 && d < 0.15) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(d) / 0.15; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  vignette(ctx); if (st < 423.2) drawText(ctx, t < 38.51 + 19.47 ? t : t - 19.47);
  if (st > 423.6) styledText(ctx, QUESTION, W / 2, 620, 58, { k: pop(st - 423.6), fill: C.yellow, stroke: C.goldDark, rot: -2, maxW: 1700 });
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
