
// ================================================================== Yi Sun-sin: 13 ships vs 130 (9:16)
function starPath(g, x, y, r) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r; g.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)); } g.closePath(); }
Object.assign(ISO_FLAG, {
  kor: (g, x, y, w, h) => { g.fillStyle = '#FFF'; g.fillRect(x, y, w, h); g.fillStyle = '#CD2E3A'; g.beginPath(); g.arc(x + w / 2, y + h / 2, h * 0.25, Math.PI, 0); g.fill(); g.fillStyle = '#0047A0'; g.beginPath(); g.arc(x + w / 2, y + h / 2, h * 0.25, 0, Math.PI); g.fill(); },
});
function cm(cx, lat, z, sx = W / 2, sy = 900) { return { cx, cy: -mercY(lat), z, sx, sy, rot: 0, tilt: 1 }; }
function camLerp(a, b, u) { const e = easeIO(u); return { cx: lerp(a.cx, b.cx, e), cy: lerp(a.cy, b.cy, e), z: Math.exp(lerp(Math.log(a.z), Math.log(b.z), e)), sx: W / 2, sy: lerp(a.sy, b.sy, e), rot: 0, tilt: 1 }; }
function bmap(ctx, c, key) {
  ctx.fillStyle = C.ocean; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = 0.7; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  const land = new Path2D(); land.addPath(wpath(key), camMatrix(c));
  ctx.save(); ctx.translate(7, 10); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fill(land, 'evenodd'); ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(44,106,120,0.6)'; ctx.lineWidth = 12; ctx.stroke(land); ctx.restore();
  ctx.fillStyle = C.land; ctx.fill(land, 'evenodd'); ctx.save(); ctx.clip(land, 'evenodd'); ctx.globalAlpha = 0.85; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.strokeStyle = C.coast; ctx.lineWidth = 2.2; ctx.stroke(land); }
function boat(ctx, x, y, s, col, rot = 0, sink = 0, gold) {   // a small warship seen from above
  if (sink >= 1) return; ctx.save(); ctx.translate(x, y + sink * 10); ctx.rotate(rot + sink * 0.8); ctx.scale(s, s); ctx.globalAlpha = 1 - sink; ctx.fillStyle = col; ctx.strokeStyle = gold ? C.gold : C.ink; ctx.lineWidth = gold ? 5 : 3;
  ctx.beginPath(); ctx.moveTo(26, 0); ctx.quadraticCurveTo(10, -11, -22, -9); ctx.lineTo(-22, 9); ctx.quadraticCurveTo(10, 11, 26, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.fillRect(-6, -7, 6, 14); ctx.restore(); }
function clockFace(ctx, x, y, r, hh, mm, k, label) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = '#FFF'; ctx.strokeStyle = C.ink; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(Math.sin(a) * r * 0.8, -Math.cos(a) * r * 0.8); ctx.lineTo(Math.sin(a) * r * 0.92, -Math.cos(a) * r * 0.92); ctx.stroke(); }
  const ma = mm / 60 * Math.PI * 2, ha = (hh % 12 + mm / 60) / 12 * Math.PI * 2; ctx.lineCap = 'round'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(ha) * r * 0.5, -Math.cos(ha) * r * 0.5); ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = '#E63946'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(ma) * r * 0.78, -Math.cos(ma) * r * 0.78); ctx.stroke(); ctx.restore();
  if (label) styledText(ctx, label, x, y + r + 46, 36, { k, fill: '#FFF', shadow: 3 }); }
function burst(ctx, x, y, s, k) { if (k <= 0 || k >= 1) return; ctx.save(); ctx.translate(x, y); const e = easeOut(k); ctx.globalAlpha = 1 - easeIn(k);
  ctx.fillStyle = '#FFD43B'; ctx.strokeStyle = '#E63946'; ctx.lineWidth = 5; ctx.beginPath(); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, r = s * e * (i % 2 ? 0.5 : 1); ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(0, 0, s * 0.25 * e, 0, 7); ctx.fill(); ctx.restore(); }
function tracer(ctx, x0, y0, x1, y1, u) { if (u <= 0 || u >= 1) return; const x = lerp(x0, x1, u), y = lerp(y0, y1, u); ctx.save(); ctx.strokeStyle = 'rgba(255,230,150,0.9)'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(lerp(x0, x1, Math.max(0, u - 0.25)), lerp(y0, y1, Math.max(0, u - 0.25))); ctx.lineTo(x, y); ctx.stroke(); ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(x, y, 7, 0, 7); ctx.fill(); ctx.restore(); }
function rays(ctx, t, col = 'rgba(244,208,63,0.10)', cx = W / 2, cy = 820) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 0.15); ctx.fillStyle = col; for (let i = 0; i < 14; i++) { ctx.rotate(Math.PI / 7); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-90, -1500); ctx.lineTo(90, -1500); ctx.closePath(); ctx.fill(); } ctx.restore(); }
function darkBg(ctx, a = '#0B1A24', b = '#16303B') { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function youTag(ctx, x, y, k, t) { if (k <= 0) return; chip(ctx, 'YOU', x, y - 8 * Math.abs(Math.sin(t * 4)), k, { size: 30, bg: C.gold, fill: C.ink, stroke: C.ink }); }

// ------------------------------------------------------------------ the strait (schematic, vertical): Japanese come from the top
const NAR = 1050;
const nar = y => Math.exp(-(((y - NAR) / 330) ** 2));
const LX = y => 90 + 300 * nar(y) + Math.sin(y * 0.021) * 14, RX = y => 990 - 300 * nar(y) + Math.sin(y * 0.017 + 1) * 14;
const KOR = Array.from({ length: 13 }, (_, i) => i < 7 ? [375 + i * 55, 1190] : [402 + (i - 7) * 55, 1252]);
function strait(ctx, t, o = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1A4A58'); g.addColorStop(1, '#0D2B36'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalAlpha = 0.6; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  const sh = o.shake ? [Math.sin(t * 63) * o.shake * 8, Math.cos(t * 51) * o.shake * 8] : [0, 0]; ctx.save(); ctx.translate(...sh);
  for (const side of [0, 1]) { ctx.save(); ctx.fillStyle = C.land; ctx.strokeStyle = C.coast; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(side ? W + 20 : -20, -20);
    for (let y = -20; y <= H + 20; y += 30) ctx.lineTo(side ? RX(y) : LX(y), y); ctx.lineTo(side ? W + 20 : -20, H + 20); ctx.closePath();
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowOffsetX = side ? 6 : -6; ctx.shadowBlur = 8; ctx.fill(); ctx.restore(); ctx.save(); ctx.clip(); ctx.globalAlpha = 0.85; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore(); ctx.stroke(); ctx.restore(); }
  styledText(ctx, 'JINDO ISLAND', 150, 1000, 30, { k: o.labels ?? 1, fill: 'rgba(255,255,255,0.75)', shadow: 2, rot: -90 }); styledText(ctx, 'KOREA', 930, 1000, 30, { k: o.labels ?? 1, fill: 'rgba(255,255,255,0.75)', shadow: 2, rot: 90 });
  // current chevrons
  const dir = o.dir ?? 1, sp = o.speed ?? 240; ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.42)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = 0; i < 22; i++) { const ph = (i * 0.618) % 1, y = (((i * 173 + (o.flow ?? t * sp * dir)) % (H + 200)) + H + 200) % (H + 200) - 100, x = lerp(LX(y) + 45, RX(y) - 45, ph);
    ctx.beginPath(); ctx.moveTo(x - 16, y - 14 * dir); ctx.lineTo(x, y); ctx.lineTo(x + 16, y - 14 * dir); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, y - 40 * dir); ctx.lineTo(x, y); ctx.stroke(); }
  ctx.restore();
  // the Japanese fleet: 12 columns, funnelled by the coasts
  if (o.jp !== false) { const adv = o.adv || 0, jam = o.jam || 0, sunk = o.sunk || 0, r = rnd(4);
    for (let i = 0; i < 133; i++) { const row = Math.floor(i / 12), col = i % 12, jx = (r() - 0.5), jy = (r() - 0.5);
      const y = 190 + row * 50 + adv - jam * row * 26 + jy * 40 * jam + (o.dy || 0), u = (col + 0.5) / 12 + jx * 0.06 * jam, x = lerp(LX(y) + 30, RX(y) - 30, u);
      const s = (i % 9 === 0 || i % 9 === 4) ? clamp(sunk * 1.4 - (i % 5) * 0.08) : 0;
      boat(ctx, x, y, 0.92, '#F4F1EA', Math.PI / 2 + jam * Math.sin(i * 2.3) * 0.9, s); } }
  // Korea's 13
  const ka = o.korAdv || 0; KOR.forEach(([x, y], i) => boat(ctx, x, y - ka * 170 - (i < 7 ? 0 : ka * 20), 1.25, '#B3121B', -Math.PI / 2, 0, i === 3));
  ctx.restore();
  if (o.sunset > 0) { ctx.save(); ctx.globalAlpha = 0.45 * o.sunset; const sg = ctx.createLinearGradient(0, 0, 0, H); sg.addColorStop(0, '#FF8C42'); sg.addColorStop(0.6, '#C2410C'); sg.addColorStop(1, '#3B0D2E'); ctx.fillStyle = sg; ctx.globalCompositeOperation = 'multiply'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
}
const FLAG = () => KOR[3];

// ------------------------------------------------------------------ scenes (storyboard = voiceover clock)
function s1(ctx, t) {   // 0–8.88 the king, the torture, the begging
  parchment(ctx, t, 1); rays(ctx, t, 'rgba(120,70,20,0.06)', W / 2, 900);
  stamp(ctx, '1597 · KOREA', 300, 200, t, -1, { size: 64, color: '#7A1F1F', rot: -5, bg: 'rgba(255,255,255,0.94)', until: 6.2 });
  person(ctx, t > 3.14 ? 'yi_chained' : 'yi', 320, 1270, 340, { k: 1, sq: 0.015 * Math.sin(t * 5) }); styledText(ctx, 'YOU 👇', 320, 560 - 10 * Math.abs(Math.sin(t * 4)), 76, { k: popOut(3.1 - t), fill: C.yellow, stroke: C.goldDark, rot: -4 });
  if (t > 2.4) { person(ctx, 'seonjo', 770, 1270, 330, { k: pop(t - 2.48), sq: 0.015 * Math.sin(t * 5 + 1) }); chip(ctx, 'YOUR KING', 770, 560, win(t, 2.55, 4.5), { size: 34 }); }
  stamp(ctx, 'ARRESTED & TORTURED', 540, 420, t, 3.6, { size: 56, rot: -6, bg: 'rgba(255,255,255,0.94)', until: 6.25 });
  if (t > 4.55 && t < 6.3) { emo(ctx, '🙏', 900, 760, 90, pop(t - 4.9)); bubble(ctx, 760, 520, 'PLEASE COME BACK!', 40, [-20, 70], pop(t - 4.65) * popOut(6.25 - t)); }
  if (t > 6.25) { const k = pop(t - 6.3); dim(ctx, 0.35 * clamp((t - 6.3) / 0.3)); ctx.save(); ctx.translate(540, 420); ctx.scale(k, k); ctx.fillStyle = C.ocean; ctx.strokeStyle = C.gold; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(-430, -200, 860, 400, 26); ctx.fill(); ctx.stroke(); ctx.restore();
    if (k > 0.9) { const sk = clamp((t - 6.7) / 1.3); for (let i = 0; i < 21; i++) boat(ctx, 200 + (i % 7) * 113, 320 + Math.floor(i / 7) * 95, 1.8, '#B3121B', 0, clamp(sk * 1.5 - (i % 5) * 0.12)); }
    chip(ctx, "YOUR NAVY (WHILE YOU WERE GONE)", 540, 190, pop(t - 6.5), { size: 30 }); stamp(ctx, 'GONE', 540, 430, t, 7.95, { size: 120, rot: -8, bg: 'rgba(255,255,255,0.94)' }); }
}
function s2(ctx, t) {   // 8.88–12.69 13 vs 130+
  strait(ctx, t, { adv: 0 }); const [fx, fy] = FLAG(); youTag(ctx, fx, fy - 70, pop(t - 9.0), t);
  if (t > 9.2) ring(ctx, 540, 1220, 170, t, '#FF5A5F'); odometer(ctx, t, 9.22, 0.5, 0, 13, v => `${Math.round(v)}`, 170, 1210, 150, { fill: '#FF5A5F', stroke: C.ink });
  odometer(ctx, t, 10.6, 1.25, 0, 130, (v, u) => `${Math.round(v)}${u >= 1 ? '+' : ''}`, 540, 130, 150, { fill: '#FFFFFF', stroke: C.ink }); styledText(ctx, 'VS', 170, 1080, 60, { k: pop(t - 10.0), fill: '#FFF', stroke: C.ink });
}
function s3(ctx, t) {   // 12.69–22.64 the sane plan, the worst place, the strait
  if (t < 15.3) { strait(ctx, t, { adv: 0 }); dim(ctx, 0.55 * clamp((t - 12.7) / 0.3)); chip(ctx, 'THE SANE PLAN:', 540, 560, pop(t - 12.85), { size: 46 });
    emo(ctx, '🏃💨', 540 + Math.sin(t * 10) * 10, 800, 200, pop(t - 13.1)); kinetic(ctx, 'RUN!', 1040, pop(t - 13.8), 150, -4, '#FFFFFF'); redX(ctx, 540, 860, 520, clamp((t - 14.5) / 0.35)); return; }
  if (t < 17.55) { const a = cm(127.7, 36.0, 190, W / 2, 900), b = cm(126.25, 34.55, 1500, W / 2, 900), u = clamp((t - 15.45) / 1.7), c = camLerp(a, b, u);
    bmap(ctx, c, c.z > 900 ? 'strait' : 'korea'); const [x, y] = P(c, 126.31, 34.572);
    if (u < 0.5) { fillW(ctx, c, 'jpn', '#D9D3C0', 0.5 * (1 - u * 2)); goldLabel(ctx, 'KOREA', ...P(c, 128.0, 36.4), 90, clamp(1.4 - u * 2.4)); }
    ring(ctx, x, y, 60, t); kinetic(ctx, 'THE WORST PLACE\nTO FIGHT', 260, pop(t - 15.6), 96);
    if (u >= 1) chip(ctx, 'MYEONGNYANG STRAIT', x, y + 120, pop(t - 17.2), { size: 36 }); return; }
  const fast = clamp((t - 18.9) / 0.4), flipping = t > 19.7 && t < 22.3;
  let flow = t * 240 + fast * (t - 18.9) * 360; if (flipping) { const ph = Math.floor((t - 19.7) / 0.65); flow = 18.9 * 240 + (ph % 2 ? -1 : 1) * ((t - 19.7) % 0.65) * 700 + ph * 40; }
  const dir = flipping ? (Math.floor((t - 19.7) / 0.65) % 2 ? -1 : 1) : 1;
  strait(ctx, t, { jp: false, flow, dir });
  sarrow(ctx, LX(NAR) + 12, NAR, RX(NAR) - 12, NAR, pop(t - 17.95), C.gold, 9); sarrow(ctx, RX(NAR) - 12, NAR, LX(NAR) + 12, NAR, pop(t - 17.95), C.gold, 9);
  chip(ctx, 'ONLY ~1,000 FT WIDE (300 M)', 540, 930, pop(t - 18.1), { size: 34, stroke: C.yellow });
  chip(ctx, '⚡ ONE OF THE FASTEST CURRENTS IN KOREA', 540, 180, win(t, 18.9, 19.8), { size: 30 });
  if (t > 19.7) { chip(ctx, 'IT FLIPS ~4 TIMES A DAY', 540, 180, pop(t - 19.75), { size: 40, stroke: C.yellow }); clockFace(ctx, 540, 520, 120, 6 + (t - 19.7) * 9, ((t - 19.7) * 540) % 60, pop(t - 19.85));
    emo(ctx, dir > 0 ? '⬇️' : '⬆️', 540, 1250, 110, 1); }
}
function s4(ctx, t) {   // 22.64–31.75 the charge, you hold
  const adv = 300 * easeOut(clamp((t - 23.3) / 3.0)), hits = t > 30.1;
  strait(ctx, t, { adv, shake: hits ? 0.5 : 0 }); const [fx, fy] = FLAG(); youTag(ctx, fx, fy - 70, 1, t);
  chip(ctx, '🌅 MORNING', 540, 130, win(t, 22.8, 24.8), { size: 40 }); chip(ctx, 'THE CURRENT IS ON THEIR SIDE ⬇️', 540, 130, win(t, 24.85, 26.0), { size: 36, stroke: C.yellow });
  chip(ctx, "YOU DON'T MOVE", 540, 130, win(t, 26.05, 27.05), { size: 44 }); chip(ctx, '⚓ ANCHOR. HOLD.', 540, 130, win(t, 27.05, 28.65), { size: 44, stroke: C.yellow });
  if (t > 27.1) emo(ctx, '⚓', fx + 70, fy + 30, 60, pop(t - 27.13));
  if (t > 28.6) { clockFace(ctx, 935, 1250, 78, 8 + (t - 28.7) * 2.2, ((t - 28.7) * 180) % 60, pop(t - 28.75)); chip(ctx, 'FOR HOURS…', 540, 130, pop(t - 28.75), { size: 44 }); }
  if (hits) { const r = rnd(9); for (let i = 0; i < 14; i++) { const t0 = 30.15 + i * 0.1 + r() * 0.08, [kx, ky] = KOR[Math.floor(r() * 13)], jx = lerp(LX(840) + 40, RX(840) - 40, r());
      tracer(ctx, jx, 860 + adv - 300, kx, ky, clamp((t - t0) / 0.22)); burst(ctx, kx + (r() - 0.5) * 30, ky, 46, clamp((t - t0 - 0.22) / 0.35)); } }
}
function s5(ctx, t) {   // 31.75–40.71 the tide turns, the jam
  const flip = t > 32.6, jam = easeIO(clamp((t - 35.2) / 2.6)), smash = t > 37.85 && t < 40.0;
  let flow = flip ? 32.6 * 240 - (t - 32.6) * 300 : t * 240;
  strait(ctx, t, { adv: 300, jam, dir: flip ? -1 : 1, flow, shake: smash ? 0.7 : 0, dy: -jam * 40 }); const [fx, fy] = FLAG(); youTag(ctx, fx, fy - 70, 1, t);
  kinetic(ctx, 'THE TIDE TURNS ↩️', 200, win(t, 32.6, 35.0), 100);
  if (t > 33.85) { emo(ctx, '⬆️', 160, 900, 90, pop(t - 33.92) * popOut(37.0 - t)); emo(ctx, '⬆️', 920, 900, 90, pop(t - 34.0) * popOut(37.0 - t)); }
  chip(ctx, 'THE SEA SHOVES THEM BACK', 540, 130, win(t, 35.2, 37.75), { size: 40, stroke: C.yellow });
  if (smash) { const r = rnd(21); for (let i = 0; i < 12; i++) { const t0 = 37.9 + i * 0.16, x = lerp(LX(500) + 60, RX(500) - 60, r()), y = 330 + r() * 420; burst(ctx, x, y, 60, clamp((t - t0) / 0.4)); } }
  stamp(ctx, 'JAMMED 🚧', 540, 560, t, 39.35, { size: 100, rot: -6, bg: 'rgba(255,255,255,0.94)' });
}
function s6(ctx, t) {   // 40.71–42.38 attack
  const ka = easeOut(clamp((t - 41.3) / 0.9)); strait(ctx, t, { adv: 300, jam: 1, dir: -1, flow: 32.6 * 240 - (t - 32.6) * 300, dy: -40, korAdv: ka, shake: t > 41.45 ? 0.6 : 0 });
  if (t > 41.45) { const r = rnd(31); for (let i = 0; i < 10; i++) { const t0 = 41.5 + i * 0.08, [kx, ky] = KOR[Math.floor(r() * 13)], x = lerp(LX(700) + 60, RX(700) - 60, r()), y = 560 + r() * 260; tracer(ctx, kx, ky - ka * 170, x, y, clamp((t - t0) / 0.2)); burst(ctx, x, y, 54, clamp((t - t0 - 0.2) / 0.35)); } }
  kinetic(ctx, 'ATTACK!', 300, pop(t - 41.45), 170, -6, '#FF5A5F');
}
function s7(ctx, t) {   // 42.38–47.34 by sunset
  strait(ctx, t, { adv: 300, jam: 1, dir: -1, flow: 32.6 * 240 - (t - 32.6) * 300, dy: -40, korAdv: 1, sunk: clamp((t - 42.6) / 2.4), sunset: clamp((t - 42.45) / 1.0) });
  emo(ctx, '🌇', 540, 120, 90, pop(t - 42.55)); odometer(ctx, t, 43.35, 1.1, 0, 30, (v, u) => `~${Math.round(v)} SHIPS DESTROYED`, 540, 250, 74, {});
  stamp(ctx, 'YOUR LOSSES: 0', 540, 620, t, 45.9, { size: 92, color: '#1E9E57', rot: -6, bg: 'rgba(255,255,255,0.95)' });
}
function s8(ctx, t) {   // 47.34–50.81 your name is…
  darkBg(ctx, '#0B1A24', '#1E3A44'); rays(ctx, t, 'rgba(244,208,63,0.09)', W / 2, 950); const rv = clamp((t - 48.1) / 0.35);
  silhouette(ctx, g => person(g, 'yi', 540, 1300, 430, { k: pop(t - 47.4), sq: 0.012 * Math.sin(t * 5) }), rv);
  if (t < 48.1) styledText(ctx, '?', 540, 330, 160, { k: pop(t - 47.5), fill: C.yellow, stroke: C.goldDark });
  title(ctx, 'YI SUN-SIN', 300, pop(t - 48.12), 128); chip(ctx, 'ADMIRAL OF KOREA · 1545–1598', 540, 430, pop(t - 48.5), { size: 30 });
  stamp(ctx, 'NEVER LOST A BATTLE', 540, 560, t, 49.3, { size: 62, color: '#1E9E57', rot: -5, bg: 'rgba(255,255,255,0.95)' });
}
function s9(ctx, t) {   // 50.81–end the twist
  darkBg(ctx, '#0B1A24', '#16303B'); rays(ctx, t, 'rgba(255,255,255,0.04)', W / 2, 900);
  if (t < 56.5) { const pod = (x, h, n, k) => { if (k <= 0) return; ctx.save(); ctx.translate(x, 1330); ctx.scale(1, k); ctx.fillStyle = n === 1 ? '#C9A227' : '#9AA3A8'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.fillRect(-150, -h, 300, h); ctx.strokeRect(-150, -h, 300, h); ctx.restore(); styledText(ctx, `#${n}`, x, 1330 - h / 2, 90, { k, fill: '#FFF', stroke: C.ink }); };
    pod(300, 160, 2, pop(t - 50.95)); pod(780, 280, 1, pop(t - 51.6));
    person(ctx, 'yi', 300, 1172, 260, { k: pop(t - 51.05), sq: 0.015 * Math.sin(t * 5) }); chip(ctx, 'ONLY #2', 300, 640, pop(t - 51.3), { size: 40, stroke: C.yellow });
    if (t < 52.5) styledText(ctx, '?', 780, 860, 220, { k: pop(t - 51.76), fill: C.yellow, stroke: C.goldDark });
    else silhouette(ctx, g => person(g, 'alexander', 780, 1052, 300, { k: pop(t - 52.5), sq: 0.012 * Math.sin(t * 5) }), 0);
    chip(ctx, 'THE GREATEST UNDEFEATED GENERAL', 540, 200, win(t, 52.6, 54.4), { size: 38 }); chip(ctx, 'FINALLY STOPPED BY… ONE THING', 540, 200, pop(t - 54.45), { size: 38, stroke: C.yellow });
    if (t > 55.3) styledText(ctx, '🤔', 980, 520, 90, { k: pop(t - 55.4), shadow: 0 }); return; }
  silhouette(ctx, g => person(g, 'alexander', 260, 1300, 300, { k: 1, sq: 0.012 * Math.sin(t * 5) }), 0); styledText(ctx, '#1', 260, 640, 80, { k: 1, fill: C.gold, stroke: C.ink });
  ['hoplite0', 'hoplite1', 'hoplite2'].forEach((h, i) => person(ctx, h, 560 + i * 190, 1300, 230, { k: pop(t - 56.6 - i * 0.12), flip: true, sq: 0.02 * Math.sin(t * 6 + i) }));
  stamp(ctx, 'HIS OWN SOLDIERS', 540, 260, t, 56.65, { size: 76, rot: -5, bg: 'rgba(255,255,255,0.94)' });
  if (t > 57.7) { emo(ctx, '🚫', 750, 700, 120, pop(t - 57.8)); bubble(ctx, 760, 520, 'NOT ONE MORE STEP!', 44, [40, 80], pop(t - 58.35)); }
}
const END = 60.4, QT = 59.35;
const CUTS = [8.88, 12.69, 15.3, 17.55, 22.64, 47.34, 50.81, 56.5];
function scene(ctx, t) {
  if (t < 8.88) s1(ctx, t); else if (t < 12.69) s2(ctx, t); else if (t < 22.64) s3(ctx, t); else if (t < 31.75) s4(ctx, t); else if (t < 40.71) s5(ctx, t);
  else if (t < 42.38) s6(ctx, t); else if (t < 47.34) s7(ctx, t); else if (t < 50.81) s8(ctx, t); else s9(ctx, t);
  for (const tc of CUTS) { const d = t - tc; if (d > -0.12 && d < 0.12) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(d) / 0.12; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  flash(ctx, clamp((t - 3.6) / 0.3), '#FFD0D0'); flash(ctx, clamp((t - 32.6) / 0.3)); flash(ctx, clamp((t - 41.45) / 0.3)); flash(ctx, clamp((t - 48.1) / 0.3), '#FFF2B0'); flash(ctx, clamp((t - 56.6) / 0.3));
  if (t > END) { const kc = clamp((t - END) / 0.3); dim(ctx, 0.85 * kc); title(ctx, 'NEVER LOST', 470, pop(t - END - 0.05), 130);
    if (window.TIKTOK) { const kc2 = pop(t - END - 0.2); chip(ctx, 'FULL VIDEO ON YOUTUBE', W / 2, 1180, kc2, { size: 50 }); styledText(ctx, 'SEARCH: MAPHELD', W / 2, 1290, 64, { k: kc2 * (1 + 0.04 * Math.sin(t * 8)), fill: C.yellow, stroke: C.goldDark, rot: -2 }); }
    else { person(ctx, 'yi', 360, 1330, 250, { k: pop(t - END - 0.25) }); silhouette(ctx, g => person(g, 'alexander', 720, 1330, 260, { k: pop(t - END - 0.35) }), 0); styledText(ctx, '?', 720, 1000, 100, { k: pop(t - END - 0.5), fill: C.yellow, stroke: C.goldDark }); } }
}
const QUESTION = 'WHO DO YOU THINK\nIS #1? 👇';
const CAPTIONS = [
  [0.0, 1.25, "You're an admiral"], [1.25, 2.75, 'A few months ago, your own king'], [2.75, 4.5, 'had you arrested and tortured'], [4.5, 6.2, "Now he's begging you to come back"], [6.2, 7.75, 'because the navy you warned him about'], [7.75, 8.75, 'is GONE'],
  [8.95, 10.45, 'You have 13 ships'], [10.45, 12.55, 'The enemy has more than 130'],
  [12.75, 14.4, 'Any sane admiral would run'], [14.4, 15.3, 'Instead…'], [15.3, 17.45, 'you pick the worst possible place to fight'], [17.55, 19.6, 'A strait so narrow and so fast'], [19.6, 20.7, 'the sea itself'], [20.7, 22.5, 'changes direction several times a day'],
  [22.7, 24.85, 'In the morning, the Japanese fleet charges in'], [24.85, 26.0, 'with the current behind them'], [26.0, 26.95, "You don't move"], [26.95, 28.6, 'You anchor… and you hold'], [28.6, 30.2, 'For hours, your 13 ships'], [30.2, 31.6, 'take hit after hit'],
  [31.85, 33.5, 'And then… the tide turns'], [33.5, 34.6, 'The current flips'], [34.6, 36.8, 'Now the sea is shoving their giant fleet'], [36.8, 37.8, 'backward… into itself'], [37.8, 39.25, 'Ships smash into ships'], [39.25, 40.6, 'The channel jams'],
  [40.8, 42.3, "That's when you ATTACK"],
  [42.45, 44.45, 'By sunset, around 30 enemy warships'], [44.45, 45.3, 'are destroyed'], [45.3, 47.25, "You haven't lost a single one"],
  [47.45, 48.95, 'Your name is Yi Sun-sin'], [48.95, 50.7, 'And you never lost a battle'],
  [50.9, 52.45, "But he's not even number one"], [52.45, 54.4, 'The greatest undefeated general in history'], [54.4, 56.5, 'was finally stopped by just one thing'], [56.5, 57.7, 'his own soldiers'], [57.7, 59.35, 'who refused to march another step'],
];
const CAP_Y = 1440;
function drawText(ctx, t) { for (const [t0, t1, txt] of CAPTIONS) { const k = t0 === 0 ? (t < t1 ? 1 : 0) * popOut(t1 - t, 0.18) : win(t, t0, t1, .22, .16); if (k > 0) styledText(ctx, txt, W / 2, CAP_Y, CAPTION.size, { k, shadow: CAPTION.shadow, maxW: 960 }); } }
function vignette(ctx) { const g = ctx.createRadialGradient(W / 2, H * .45, H * .35, W / 2, H * .5, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.42)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function renderAt(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  scene(ctx, t); vignette(ctx); if (t < QT) drawText(ctx, t);
  if (t > QT) { const y = t < END ? 1440 : lerp(1440, 830, easeIO((t - END) / 0.45)); styledText(ctx, QUESTION, W / 2, y, 66, { k: pop(t - QT), fill: C.yellow, stroke: C.goldDark, rot: -2, maxW: 1000 }); }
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
