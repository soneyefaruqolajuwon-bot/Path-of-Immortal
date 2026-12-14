function darkBg(ctx, a = '#0B1A24', b = '#16303B') { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function lineTo2(ctx, pts, k, col, w, dash) {   // progressive polyline (screen coords); returns the pen position
  if (k <= 0) return pts[0]; let tot = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; } const L = tot * clamp(k);
  let end = pts[0]; const path = () => { ctx.beginPath(); ctx.moveTo(...pts[0]); let acc = 0; for (let i = 1; i < pts.length; i++) { const d = seg[i - 1]; if (acc + d >= L) { const u = (L - acc) / d; end = [lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)]; ctx.lineTo(...end); return; } ctx.lineTo(...pts[i]); acc += d; end = pts[i]; } };
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash); ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = w + 6; path(); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = w; path(); ctx.stroke(); ctx.restore(); return end; }
function iconX(ctx, e, x, y, s, k, kx) { emo(ctx, e, x, y, s, k); if (kx > 0) redX(ctx, x, y, s * 1.1, kx); }
const scr = (c, pts) => pts.map(([lo, la]) => P(c, lo, la));
const WS = 'rgba(255,255,255,0.95)';
function pointAt(pts, u) { let tot = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; } let L = tot * clamp(u), acc = 0; for (let i = 1; i < pts.length; i++) { if (acc + seg[i - 1] >= L) { const v = (L - acc) / seg[i - 1]; return [lerp(pts[i - 1][0], pts[i][0], v), lerp(pts[i - 1][1], pts[i][1], v)]; } acc += seg[i - 1]; } return pts[pts.length - 1]; }
const TLD = window.TLD || { w: {} };
function WT(b, w, n = 0) { let c = 0; for (const x of (TLD.w[b] || [])) if (x[0] === w) { if (c === n) return x[1]; c++; } return 1e9; }
const T = WT, BS = b => { const x = (TLD.beats || []).find(q => q[0] === b); return x ? x[1] : 1e9; };
// ================================================================== Russia and Japan Never Made Peace (Kuril Islands, 9:16 Short)
// Lessons applied: both countries named in line one (Loophole), the whole Short stays on the map (Baarle), date stamps carry the history.
const JAP = cam(143.5, 43.2, 46, 760), HOK = cam(146.6, 44.15, 230, 800), NOS = cam(145.84, 43.39, 9000, 860);
const RU_COL = '#B8574B', JP_COL = '#E8E1D0', DISP = '#F4C542', SOV_COL = '#C8322B';
const isDisp = i => GEO.chainMeta[i][1] < 45.6;
const DISP_IDX = GEO.chainMeta.map((m, i) => i).filter(isDisp);
const BIG4 = (() => { const f = (lo, la) => DISP_IDX.reduce((b, i) => Math.hypot(GEO.chainMeta[i][0] - lo, GEO.chainMeta[i][1] - la) < Math.hypot(GEO.chainMeta[b][0] - lo, GEO.chainMeta[b][1] - la) ? i : b, DISP_IDX[0]); return { iturup: f(147.75, 45.03), kunashir: f(145.94, 44.13), shikotan: f(146.78, 43.79), habomai: f(146.1, 43.48) }; })();
const NOSAPPU = [145.817, 43.385], KAIGARA = [145.85, 43.383];
function chainPath(i) { const k = 'ch' + i; if (WPC[k]) return WPC[k]; const r = GEO.chain[i], p = new Path2D(); for (let j = 0; j < r.length; j += 2) { const x = r[j], y = -mercY(r[j + 1]); j ? p.lineTo(x, y) : p.moveTo(x, y); } p.closePath(); return (WPC[k] = p); }
function seaMap(ctx, c, o = {}) {
  ctx.fillStyle = C.ocean; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = 0.7; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  fillW(ctx, c, 'wide', C.land, 1); fillW(ctx, c, 'rus', RU_COL, 0.55 * (o.ru ?? 1)); fillW(ctx, c, 'jpn', JP_COL, 0.7 * (o.jp ?? 1)); strokeW(ctx, c, 'wide', C.coast, 2, 0.7);
}
function islandFill(ctx, c, i, col, a = 1, glow = 0) { if (a <= 0) return; ctx.save(); ctx.setTransform(camMatrix(c)); if (glow > 0) { ctx.shadowColor = col; ctx.shadowBlur = 30 * glow; } ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fill(chainPath(i)); ctx.strokeStyle = col; ctx.lineWidth = 3 / c.z; ctx.stroke(chainPath(i)); ctx.restore(); }
function sovFlag(ctx, x, y, s, k) {   // a small Soviet flag planted on an island (a capture, not a pin)
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(pop(k) * s, pop(k) * s); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -70); ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.rect(0, -70, 48, 32); ctx.clip(); ISO_FLAG.sov(ctx, 0, -70, 48, 32); ctx.restore(); ctx.strokeRect(0, -70, 48, 32); ctx.restore(); }
function lighthouse(ctx, x, y, s, k, beam = 0) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(pop(k) * s, pop(k) * s);
  if (beam > 0) { ctx.save(); ctx.globalAlpha = 0.35 * beam; ctx.fillStyle = '#FFF3B0'; ctx.beginPath(); ctx.moveTo(0, -96); ctx.lineTo(140, -130); ctx.lineTo(140, -62); ctx.fill(); ctx.restore(); }
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(22, 0); ctx.lineTo(14, -84); ctx.lineTo(-14, -84); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#C0392B'; ctx.fillRect(-18, -40, 36, 14); ctx.strokeRect(-18, -40, 36, 14); ctx.fillStyle = '#FFE27A'; ctx.fillRect(-12, -104, 24, 20); ctx.strokeRect(-12, -104, 24, 20);
  ctx.fillStyle = '#2E2E2E'; ctx.beginPath(); ctx.moveTo(-18, -104); ctx.lineTo(0, -122); ctx.lineTo(18, -104); ctx.fill(); ctx.stroke(); ctx.restore(); }
function dateCard(ctx, t, text, t0, k = 1) {   // calendar page, top-left; flips when the text changes
  if (k <= 0) return; const u = clamp((t - t0) / 0.25), x = 230, y = 330; ctx.save(); ctx.translate(x, y); ctx.scale(pop(k), pop(k) * (0.6 + 0.4 * easeOut(u)));
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.roundRect(-150, -100, 310, 210, 18); ctx.fill();
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-160, -110, 310, 210, 18); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#C0392B'; ctx.beginPath(); ctx.roundRect(-160, -110, 310, 60, [18, 18, 0, 0]); ctx.fill(); ctx.stroke();
  const [a, b] = text.split('|'); setFont(ctx, 'Montserrat', 40); ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(b, -5, -80);
  setFont(ctx, 'Montserrat', 78); ctx.fillStyle = '#141416'; ctx.fillText(a, -5, 18); ctx.restore(); }

// ---------------------------------------------------------------- beats
function s1(ctx, t) {   // Russia and Japan… never signed a peace treaty to end World War Two.
  const c = camMix(cam(143.5, 45, 30, 760), JAP, clamp(t / 4)); seaMap(ctx, c);
  const [rx, ry] = P(c, 135, 47.5), [jx, jy] = P(c, 139.5, 36.8);
  flagPin(ctx, 'rus', rx, ry, 44, pop(t - T(1, 'russia'))); flagPin(ctx, 'jpn', jx, jy, 44, pop(t - T(1, 'japan')));
  person(ctx, 'rus', 830, 1420, 240, { k: pop(t - T(1, 'russia') + 0.05), flip: true }); person(ctx, 'jpn', 250, 1420, 240, { k: pop(t - T(1, 'japan') + 0.05) });
  styledText(ctx, 'NO PEACE TREATY', W / 2, 260, 104, { k: pop(t + 0.4), fill: '#FFFFFF', stroke: '#111', rot: -2 });
  styledText(ctx, 'SINCE WORLD WAR II', W / 2, 380, 70, { k: pop(t - 0.25), fill: C.yellow, stroke: C.goldDark, rot: -2 });
}
function s2(ctx, t) {   // the tip of Japan · four islands · Northern Territories / Southern Kurils · closest is 2.3 miles from the shore
  const tz = T(2, 'closest') - 0.2, zoomIn = clamp((t - tz) / 1.1);
  const c = zoomIn > 0 ? camMix(HOK, NOS, zoomIn) : camMix(JAP, HOK, clamp((t - T(2, 'look')) / 1.3)); seaMap(ctx, c);
  const order = [BIG4.kunashir, BIG4.iturup, BIG4.shikotan, BIG4.habomai], t4 = T(2, 'four');
  DISP_IDX.forEach(i => islandFill(ctx, c, i, DISP, 0.95 * clamp((t - t4 - order.indexOf(i === BIG4.habomai || GEO.chainMeta[i][2] < 30 ? BIG4.habomai : i) * 0.12) / 0.25), 1 - zoomIn));
  if (zoomIn < 0.4) {
    order.forEach((i, n) => { const [x, y] = P(c, GEO.chainMeta[i][0], GEO.chainMeta[i][1]); styledText(ctx, String(n + 1), x, y - 10, 70, { k: pop(t - t4 - n * 0.12) * (1 - zoomIn * 2.5), fill: '#FFFFFF', stroke: '#111' }); });
    const kn = pop(t - T(2, 'northern')), ks = pop(t - T(2, 'southern'));
    flagPin(ctx, 'jpn', 210, 1270, 34, kn); chip(ctx, 'JAPAN: NORTHERN TERRITORIES', 590, 1270, kn, { size: 34, stroke: '#FFFFFF' });
    flagPin(ctx, 'rus', 210, 1370, 34, ks); chip(ctx, 'RUSSIA: SOUTHERN KURILS', 560, 1370, ks, { size: 34, stroke: RU_COL });
    const [hx, hy] = P(c, 142.8, 43.2); chip(ctx, 'HOKKAIDO, JAPAN', Math.max(200, hx - 60), hy + 70, pop(t - T(2, 'tip')), { size: 34 });
  }
  if (zoomIn > 0) {   // Cape Nosappu ↔ the closest islet, with its old lighthouse
    const [ax, ay] = P(c, ...NOSAPPU), [bx, by] = P(c, ...KAIGARA);
    ctx.save(); ctx.fillStyle = DISP; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(bx, by, 26 * zoomIn + 4, 16 * zoomIn + 3, 0.3, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
    lighthouse(ctx, ax - 10, ay, 0.9, zoomIn, clamp((t - T(2, 'japanese')) / 0.3)); lighthouse(ctx, bx, by, 0.6, zoomIn);
    const km = clamp((t - T(2, 'two') + 0.1) / 0.8); if (km > 0) { lineTo2(ctx, [[ax + 20, ay + 40], [bx - 20, by + 40]], km, C.yellow, 8, [18, 12]); }
    odometer(ctx, t, T(2, 'two'), 0.9, 0, 2.3, v => v.toFixed(1) + ' MILES', W / 2, 330, 120, { rot: -2 });
    if (t > T(2, 'shore') - 0.2) chip(ctx, '3.7 KM · CAPE NOSAPPU, JAPAN', W / 2, 460, pop(t - T(2, 'shore')), { size: 34 });
    chip(ctx, 'JAPAN', ax - 40, ay + 120, pop(t - tz - 0.6), { size: 34, stroke: '#FFFFFF' }); chip(ctx, 'HELD BY RUSSIA', bx + 40, by - 170, pop(t - tz - 0.7), { size: 34, stroke: RU_COL });
  }
}
function s3(ctx, t) {   // Aug 15 1945 surrender announced · 3 days later Soviet landings · island by island south · Sep 5 · 3 days AFTER the surrender was signed
  const c = camMix(cam(148.2, 46.6, 72, 820), cam(149.2, 47.2, 64, 830), clamp((t - BS(3)) / 14)); seaMap(ctx, c, { ru: 0.4 });
  const tA = T(3, 'august'), t18 = T(3, 'three'), tS = T(3, 'soviet'), tIB = T(3, 'island'), t5 = T(3, 'september');
  let date = 'AUG 15|1945', dt = tA; if (t > t18 - 0.05) { date = 'AUG 18|1945'; dt = t18; }
  const N = GEO.chain.length, take = i => lerp(tS + 0.6, t5 + 0.2, i / (N - 1));
  if (t > tIB) { const n = Math.min(N - 1, Math.floor((t - tS - 0.6) / ((t5 + 0.2 - tS - 0.6) / (N - 1)))); const days = Math.round(lerp(18, 36, clamp(n / (N - 1)))); date = (days <= 31 ? 'AUG ' + days : 'SEP ' + (days - 31)) + '|1945'; dt = take(n); }
  if (t > t5 - 0.05) { date = 'SEP 5|1945'; dt = t5; }
  for (let i = 0; i < N; i++) { const k = clamp((t - take(i)) / 0.3); if (k <= 0) continue; islandFill(ctx, c, i, SOV_COL, 0.9 * k, 1 - k); }
  // white flag over Tokyo when the surrender is announced
  const [tx, ty] = P(c, 142.6, 43.4); if (t > T(3, 'surrender') - 0.2) { ctx.save(); const k = pop(t - T(3, 'surrender')); ctx.translate(Math.max(120, tx), Math.min(ty, 1430)); ctx.scale(k, k); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -110); ctx.stroke(); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(0, -110); ctx.quadraticCurveTo(40, -120 + 8 * Math.sin(t * 6), 80, -104); ctx.lineTo(80, -64); ctx.quadraticCurveTo(40, -78 + 8 * Math.sin(t * 6 + 1), 0, -66); ctx.fill(); ctx.stroke(); ctx.restore(); }
  if (t > T(3, 'japan') - 0.1 && t < tS) chip(ctx, 'JAPAN WILL SURRENDER', W / 2, 1380, pop(t - T(3, 'announces')), { size: 40, stroke: '#FFFFFF' });
  // the push south: arrow from Kamchatka down the chain, Soviet flags planted as each big island falls
  if (t > tS - 0.1) { const pts = GEO.chainMeta.map(m => P(c, m[0] + 0.6, m[1])); const [kx, ky] = P(c, 156.6, 51.6); const prog = clamp((t - tS) / (t5 + 0.3 - tS)); lineTo2(ctx, [[kx, ky], ...pts], prog, SOV_COL, 12, [26, 14]);
    GEO.chainMeta.forEach((m, i) => { if (m[2] < 40) return; const [x, y] = P(c, m[0], m[1]); sovFlag(ctx, x, y, 0.9, clamp((t - take(i)) / 0.3)); });
    chip(ctx, 'SOVIET LANDINGS', W / 2 + 120, 1380, pop(t - tS), { size: 40, stroke: SOV_COL }); }
  dateCard(ctx, t, date, dt, pop(t - tA));
  if (t > T(3, 'after') - 0.2) { const k = pop(t - T(3, 'after')); dim(ctx, 0.45 * k); chip(ctx, 'SURRENDER SIGNED: SEP 2', W / 2, 760, k, { size: 46, stroke: '#FFFFFF' }); chip(ctx, 'LAST ISLANDS TAKEN: SEP 5', W / 2, 870, pop(t - T(3, 'after') - 0.25), { size: 46, stroke: SOV_COL });
    styledText(ctx, '+3 DAYS', W / 2, 1010, 110, { k: pop(t - T(3, 'signed')), fill: C.yellow, stroke: C.goldDark, rot: -3 }); }
}
function treaty(ctx, x, y, s, k, signed = 0, stampK = 0) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(pop(k) * s, pop(k) * s); ctx.rotate(-0.05);
  ctx.fillStyle = '#F6EED8'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-150, -190, 300, 380, 10); ctx.fill(); ctx.stroke();
  setFont(ctx, 'Playfair Display', 36); ctx.fillStyle = '#2A1A10'; ctx.textAlign = 'center'; ctx.fillText('PEACE TREATY', 0, -130);
  ctx.strokeStyle = 'rgba(60,40,20,.35)'; ctx.lineWidth = 4; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-110, -80 + i * 30); ctx.lineTo(110 - (i % 2) * 40, -80 + i * 30); ctx.stroke(); }
  ctx.strokeStyle = '#2A1A10'; ctx.lineWidth = 3; [[-120, -20], [20, 120]].forEach(([a, b]) => { ctx.beginPath(); ctx.moveTo(a, 140); ctx.lineTo(b, 140); ctx.stroke(); });
  ISO_FLAG.jpn(ctx, -95, 150, 40, 26); ISO_FLAG.rus(ctx, 50, 150, 40, 26); ctx.strokeRect(-95, 150, 40, 26); ctx.strokeRect(50, 150, 40, 26);
  if (stampK > 0) { ctx.save(); ctx.rotate(-0.25); ctx.scale(1 + 0.6 * (1 - easeOut(stampK)), 1 + 0.6 * (1 - easeOut(stampK))); ctx.globalAlpha = clamp(stampK * 2); ctx.strokeStyle = '#C0392B'; ctx.lineWidth = 8; ctx.strokeRect(-130, -10, 260, 80); setFont(ctx, 'Montserrat', 50); ctx.fillStyle = '#C0392B'; ctx.fillText('UNSIGNED', 0, 32); ctx.restore(); }
  ctx.restore(); }
function s4(ctx, t) {   // 1956 · ended the state of war · Moscow promised the two smaller islands back · once a peace treaty was signed
  const c = camMix(cam(147.5, 46, 40, 800), HOK, clamp((t - T(4, 'moscow') + 0.3) / 1.2)); seaMap(ctx, c);
  DISP_IDX.forEach(i => islandFill(ctx, c, i, RU_COL, 0.9));
  styledText(ctx, '1956', W / 2, 300, 150, { k: pop(t - T(4, 'nineteen')), font: 'Playfair Display', grad: ['#F9E27D', '#F4D03F'], stroke: C.goldDark });
  if (t < T(4, 'moscow') - 0.1) chip(ctx, 'STATE OF WAR: ENDED', W / 2, 440, pop(t - T(4, 'ended')), { size: 44, stroke: '#FFFFFF' });
  const kp = clamp((t - T(4, 'two', 1) + 0.15) / 0.4);
  [BIG4.shikotan, BIG4.habomai].forEach(i => islandFill(ctx, c, i, '#7FD17A', 0.95 * kp, kp));
  DISP_IDX.filter(i => GEO.chainMeta[i][2] < 30 && GEO.chainMeta[i][1] < 43.7).forEach(i => islandFill(ctx, c, i, '#7FD17A', 0.95 * kp, kp));
  if (kp > 0) { const [sx, sy] = P(c, 146.6, 43.7), [hx, hy] = P(c, 145.3, 43.35); sarrow(ctx, sx + 60, sy + 120, hx + 40, hy + 60, clamp((t - T(4, 'smaller')) / 0.5), '#7FD17A', 12); chip(ctx, 'PROMISED BACK', sx + 40, sy + 210, pop(t - T(4, 'islands')), { size: 40, stroke: '#7FD17A' }); }
  if (t > T(4, 'once') - 0.15) { dim(ctx, 0.35 * clamp((t - T(4, 'once')) / 0.3)); treaty(ctx, W / 2, 960, 1.2, clamp((t - T(4, 'once') + 0.1) / 0.3)); styledText(ctx, 'ONLY AFTER A PEACE TREATY', W / 2, 440, 60, { k: pop(t - T(4, 'treaty')), fill: '#FFFFFF', stroke: '#111', rot: -2 }); }
}
function s5(ctx, t) {   // 70 years later, nobody has signed it · from the tip of Japan people stand on the shore · look across at the islands that never came back
  const tz = T(5, 'so') - 0.1, kz = clamp((t - tz) / 1.4);
  const c = camMix(HOK, cam(146.0, 43.7, 750, 900), kz); seaMap(ctx, c);
  DISP_IDX.forEach(i => islandFill(ctx, c, i, RU_COL, 0.9, 0));
  if (t > T(5, 'islands') - 0.2) DISP_IDX.forEach(i => islandFill(ctx, c, i, DISP, 0.6 * clamp((t - T(5, 'islands') + 0.2) / 0.4) * (0.75 + 0.25 * Math.sin(t * 5)), 1));
  if (t < tz + 0.3) { const ky = 1 - kz * 3; treaty(ctx, W / 2, 900, 1.25, ky, 0, clamp((t - T(5, 'nobody')) / 0.3));
    odometer(ctx, t, T(5, 'seventy'), 0.8, 1956, 2026, v => String(Math.round(v)), W / 2, 330, 140, { rot: -2 }); }
  if (kz > 0) { const [ax, ay] = P(c, ...NOSAPPU); lighthouse(ctx, ax - 10, ay, 0.8, kz);
    const kp = clamp((t - T(5, 'people') + 0.15) / 0.3); person(ctx, 'jpn_look', ax - 60, ay + 40, 150, { k: pop(kp) }); person(ctx, 'jpn_look', ax - 190, ay + 70, 135, { k: pop(kp - 0.15) });
    chip(ctx, 'CAPE NOSAPPU, JAPAN', W / 2, 1380, pop(t - T(5, 'tip')), { size: 36, stroke: '#FFFFFF' });
    if (t > T(5, 'look') - 0.1) { const [bx, by] = P(c, 146.5, 43.7); lineTo2(ctx, [[ax + 20, ay - 60], [bx, by]], clamp((t - T(5, 'look')) / 0.6), '#FFFFFF', 6, [10, 14]); }
    styledText(ctx, 'NEVER CAME BACK', W / 2, 360, 96, { k: pop(t - T(5, 'never')), fill: C.yellow, stroke: C.goldDark, rot: -2 }); }
}

// ------------------------------------------------------------------ assembly
const END = T(5, 'back') + 0.9, QT = T(5, 'and') - 0.1;
function cutFade(ctx, t, times) { for (const tc of times) { const d = t - tc; if (d > -0.12 && d < 0.12) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(d) / 0.12; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); } } }
function scene(ctx, t) {
  const S = [s1, s2, s3, s4, s5]; let i = 4; for (let j = 1; j < 5; j++) if (t < BS(j + 1)) { i = j - 1; break; } S[i](ctx, t);
  cutFade(ctx, t, [BS(3), BS(4)]);
  if (t > END) { const kc = clamp((t - END) / 0.3); dim(ctx, 0.85 * kc); if (t > END + 0.3) darkBg(ctx);
    styledText(ctx, 'STILL NO\nPEACE TREATY', W / 2, 420, 110, { k: pop(t - END - 0.05), font: 'Playfair Display', grad: ['#F9E27D', '#F4D03F'], stroke: C.goldDark });
    if (window.TIKTOK) { const kc2 = pop(t - END - 0.2); chip(ctx, 'EVERY BORDER HAS A STORY', W / 2, 1180, kc2, { size: 44 }); styledText(ctx, 'FOLLOW FOR MORE', W / 2, 1290, 72, { k: kc2 * (1 + 0.04 * Math.sin(t * 8)), fill: C.yellow, stroke: C.goldDark, rot: -2 }); }
    else chip(ctx, 'SUBSCRIBE · EVERY BORDER HAS A STORY', W / 2, 1180, pop(t - END - 0.25), { size: 34 }); }
}
const QUESTION = 'WOULD YOU TAKE 2 ISLANDS\nOR HOLD OUT FOR 4? 👇';
const CAP_Y = 1600;
function drawText(ctx, t) { for (const [t0, t1, s] of (window.CAPTIONS || [])) { const k = t0 < 0.2 ? (t < t1 ? 1 : 0) * popOut(t1 - t, 0.18) : win(t, t0, t1, .22, .16); if (k > 0) { setFont(ctx, CAPTION.font || 'Montserrat', CAPTION.size); const w = Math.min(980, ctx.measureText(s).width) + 50; ctx.save(); ctx.globalAlpha = 0.5 * clamp(k); ctx.fillStyle = '#05080A'; ctx.beginPath(); ctx.roundRect(W / 2 - w / 2, CAP_Y - CAPTION.size * 0.8, w, CAPTION.size * 1.6, 18); ctx.fill(); ctx.restore(); styledText(ctx, s, W / 2, CAP_Y, CAPTION.size, { k, shadow: CAPTION.shadow, maxW: 960 }); } } }
function vignette(ctx) { const g = ctx.createRadialGradient(W / 2, H * .45, H * .35, W / 2, H * .5, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.42)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function renderAt(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  scene(ctx, t); vignette(ctx); if (t < QT) drawText(ctx, t);
  if (t > QT) { const y = t < END ? CAP_Y : lerp(CAP_Y, 830, easeIO((t - END) / 0.45)); styledText(ctx, QUESTION, W / 2, y, 72, { k: pop(t - QT), fill: C.yellow, stroke: C.goldDark, rot: -2, maxW: 1000 }); }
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
