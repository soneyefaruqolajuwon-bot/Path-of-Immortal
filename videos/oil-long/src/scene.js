
function starPath(g, x, y, r) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r; g.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)); } g.closePath(); }
// ================================================================== oil-curse long-form
function bmap(ctx, c, key) {   // base map with a chosen land layer
  ctx.fillStyle = C.ocean; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = 0.7; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  const land = new Path2D(); land.addPath(wpath(key), camMatrix(c));
  ctx.save(); ctx.translate(7, 10); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fill(land, 'evenodd'); ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(44,106,120,0.6)'; ctx.lineWidth = 12; ctx.stroke(land); ctx.restore();
  ctx.fillStyle = C.land; ctx.fill(land, 'evenodd'); ctx.save(); ctx.clip(land, 'evenodd'); ctx.globalAlpha = 0.85; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.strokeStyle = C.coast; ctx.lineWidth = 2.2; ctx.stroke(land); }
function cm(cx, lat, z, sx = W / 2, sy = 540) { return { cx, cy: -mercY(lat), z, sx, sy, rot: 0, tilt: 1 }; }
function hi(ctx, c, key, col, a = 1, glow = '#F4D03F') { fillW(ctx, c, key, col, a, glow); }   // highlighted land with a gold rim
const RED = '#D9383A';
function rig(ctx, x, y, s, k, t) {   // offshore oil platform
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.lineJoin = 'round';
  ctx.strokeStyle = '#2B2F33'; ctx.lineWidth = 6; for (const lx of [-30, 30]) { ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx * 0.8, 40); ctx.stroke(); }
  ctx.fillStyle = '#7E868E'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillRect(-46, -14, 92, 16); ctx.strokeRect(-46, -14, 92, 16);
  ctx.beginPath(); ctx.moveTo(-14, -14); ctx.lineTo(0, -70); ctx.lineTo(14, -14); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-9, -32); ctx.lineTo(9, -32); ctx.moveTo(-5, -50); ctx.lineTo(5, -50); ctx.stroke();
  ctx.fillStyle = '#E63946'; ctx.fillRect(18, -36, 24, 22); ctx.strokeRect(18, -36, 24, 22);
  const f = 0.8 + 0.2 * Math.sin(t * 14); ctx.fillStyle = '#FFB13B'; ctx.beginPath(); ctx.moveTo(40, -36); ctx.quadraticCurveTo(52, -60 * f, 46, -76 * f); ctx.quadraticCurveTo(58, -56, 50, -36); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-60, 40); for (let i = 0; i <= 12; i++) ctx.lineTo(-60 + i * 10, 40 + Math.sin(i + t * 3) * 3); ctx.stroke(); ctx.restore(); }
function derrick(ctx, x, y, s, k, t) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(0, -90); ctx.lineTo(26, 0); ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-17, -30); ctx.lineTo(17, -30); ctx.moveTo(-9, -60); ctx.lineTo(9, -60); ctx.stroke();
  const a = Math.sin(t * 3) * 0.25; ctx.save(); ctx.translate(0, -88); ctx.rotate(a); ctx.fillStyle = '#C9A227'; ctx.fillRect(-46, -8, 92, 16); ctx.strokeRect(-46, -8, 92, 16); ctx.restore(); ctx.fillStyle = '#141416'; ctx.beginPath(); ctx.ellipse(0, 4, 34, 8, 0, 0, 7); ctx.fill(); ctx.restore(); }
function gasRig(ctx, x, y, s, k, t) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#9AA0A3'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(-30, -26, 22, 28, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(16, -22, 18, 24, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#5A5F66'; ctx.fillRect(40, -90, 10, 90); ctx.strokeRect(40, -90, 10, 90); const f = 0.8 + 0.2 * Math.sin(t * 12); ctx.fillStyle = '#4FC3F7'; ctx.beginPath(); ctx.moveTo(40, -90); ctx.quadraticCurveTo(45, -130 * f, 50, -90); ctx.fill(); ctx.restore(); }
function govBuilding(ctx, x, y, s, k, label = 'GOVERNMENT') { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#EDE6D6'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-180, -110); ctx.lineTo(0, -200); ctx.lineTo(180, -110); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillRect(-170, -110, 340, 22); ctx.strokeRect(-170, -110, 340, 22);
  for (let i = 0; i < 5; i++) { ctx.fillRect(-150 + i * 70, -88, 26, 160); ctx.strokeRect(-150 + i * 70, -88, 26, 160); } ctx.fillRect(-180, 72, 360, 24); ctx.strokeRect(-180, 72, 360, 24);
  setFont(ctx, 'Montserrat', 24); ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, 0, -136); ctx.restore(); }
function coinPath(ctx, t, A, B, k, n = 5, lift = 80) { if (k <= 0) return; for (let i = 0; i < n; i++) { const u = ((t * 0.8 + i / n) % 1); emo(ctx, '🪙', lerp(A[0], B[0], u), lerp(A[1], B[1], u) - Math.sin(Math.PI * u) * lift, 40, k); } }
function blueprintBg(ctx, t) { ctx.fillStyle = '#0F5CA8'; ctx.fillRect(0, 0, W, H); ctx.strokeStyle = '#2D7BC6'; ctx.lineWidth = 2; for (let x = 0; x <= W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y <= H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); } }
function darkBg(ctx, a = '#0B1A24', b = '#16303B') { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function shipIcon(ctx, x, y, s, k, cargo = '#E63946') { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#2B2F33'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-70, -10); ctx.lineTo(70, -10); ctx.lineTo(54, 16); ctx.lineTo(-58, 16); ctx.closePath(); ctx.fill(); ctx.stroke();
  [cargo, '#3A86FF', '#F4D03F'].forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(-50 + i * 34, -34, 30, 24); ctx.strokeRect(-50 + i * 34, -34, 30, 24); }); ctx.fillStyle = '#F4F1EA'; ctx.fillRect(42, -40, 18, 30); ctx.strokeRect(42, -40, 18, 30); ctx.restore(); }
function scoreChip(ctx, x, y, score, k, col) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = 'rgba(8,20,28,0.92)'; ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-110, -56, 220, 112, 22); ctx.fill(); ctx.stroke(); ctx.restore();
  styledText(ctx, `${score}/100`, x, y - 6, 54, { k, fill: col, stroke: C.ink }); styledText(ctx, 'CORRUPTION INDEX', x, y + 34, 18, { k, fill: '#C8D2D6', shadow: 0 }); }
function magnifier(ctx, x, y, r, k) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k); ctx.strokeStyle = '#2B2F33'; ctx.lineWidth = 28; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + r * 0.7, y + r * 0.7); ctx.lineTo(x + r * 1.5, y + r * 1.5); ctx.stroke();
  ctx.strokeStyle = '#C9A227'; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.fillStyle = 'rgba(200,240,255,0.18)'; ctx.fill(); ctx.restore(); }

// ------------------------------------------------------------------ cameras & places
const CAMS = { world: cm(15, 18, 5.4, W / 2, 540), car: cm(-66, 8.5, 62), eu: cm(9, 61, 24), nld: cm(5.4, 52.4, 150), afr: cm(15, 2, 13), gnq: cm(9.6, 2.6, 125), cal: cm(-118.7, 34.05, 320), bwa: cm(24.5, -22.2, 92) };
const EKO = [3.2, 56.5], MARA = [-71.6, 9.8], CCS = [-66.9, 10.5], GRO = [6.75, 53.25], MAL = [-118.78, 34.03], ORAPA = [25.37, -21.31];
function splitSides(ctx, t, mode) {   // left: Norway, right: Venezuela
  const zl = 1 + 0.02 * Math.sin(t * 0.4);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W / 2, H); ctx.clip(); const cL = cm(10, 62.5, 24 * zl, W / 4, 560); bmap(ctx, cL, 'eu'); hi(ctx, cL, 'nor', '#8FA06A', 0.85);
  rig(ctx, ...P(cL, ...EKO), 1.4, mode === 'end' ? pop(t - 374.0) : 1, t); goldLabel(ctx, 'NORWAY', ...P(cL, 13, 65), 64, mode === 'end' ? pop(t - 375.32) : 1 + 0.12 * Math.max(0, 1 - (t - 5.01) * 4) * (t > 5.01));
  if (mode === 'end') { const wk = pop(t - 377.78); if (wk > 0) { ctx.save(); const g = ctx.createRadialGradient(W / 4, 520, 30, W / 4, 520, 420); g.addColorStop(0, `rgba(255,236,170,${0.45 * clamp(wk)})`); g.addColorStop(1, 'rgba(255,236,170,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W / 2, H); ctx.restore(); emo(ctx, '👁️', W / 4, 330, 150, wk); } }
  ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(W / 2, 0, W / 2, H); ctx.clip(); const cR = cm(-66, 8.0, 62 * zl, W * 0.75, 560); bmap(ctx, cR, 'car'); hi(ctx, cR, 'ven', mode === 'crash' ? '#B04A3A' : '#8FA06A', 0.85, mode === 'crash' ? RED : '#F4D03F');
  [[-71.6, 9.8], [-64.5, 8.8], [-68.5, 7.2], [-63, 10.2]].forEach((p, i) => derrick(ctx, ...P(cR, ...p), 0.85, mode === 'end' ? pop(t - 375.84 - i * 0.1) : 1, t));
  goldLabel(ctx, 'VENEZUELA', ...P(cR, -66, 5.2), 64, mode === 'end' ? pop(t - 375.84) : 1 + 0.12 * Math.max(0, 1 - (t - 8.55) * 4) * (t > 8.55));
  if (mode === 'end' && t > 377.9) dim(ctx, 0.5 * clamp((t - 377.99) / 0.6));
  ctx.restore();
  ctx.fillStyle = C.gold; ctx.fillRect(W / 2 - 4, 0, 8, H);
  return [cL, cR]; }
function chSplit(ctx, t) {   // 0–27.37
  const crash = t > 21.0; splitSides(ctx, t, crash ? 'crash' : 'start');
  stamp(ctx, '1969', W / 2, 120, t, -1, { size: 96, color: '#7A1F1F', rot: -4, until: 12.7, bg: 'rgba(255,255,255,0.92)' });
  styledText(ctx, 'TWO OIL FORTUNES', W / 2, 250, 64, { k: t < 4.3 ? 1 : popOut(4.5 - t), fill: C.yellow, stroke: C.goldDark, rot: -2 });
  if (t < 13) { flagPin(ctx, 'nor', W / 4 - 330, 420, 40, 1); flagPin(ctx, 'ven', W * 0.75 + 330, 420, 40, 1);
    for (const [x, d] of [[W / 4, 0], [W * 0.75, 0.5]]) { const u = ((t * 0.9 + d) % 1); ctx.save(); ctx.globalAlpha = 0.8 * (1 - u); ctx.fillStyle = '#141416'; ctx.beginPath(); ctx.arc(x + (x < W / 2 ? -220 : 240), 760 - u * 200, 10 + u * 24, 0, 7); ctx.fill(); ctx.restore(); } }
  chip(ctx, 'STRUCK OIL UNDER THE NORTH SEA', W / 4, 260, win(t, 6.13, 12.8), { size: 30 });
  chip(ctx, 'ONE OF LATIN AMERICA’S RICHEST', W * 0.75, 820, win(t, 9.82, 12.8), { size: 30 });
  if (t > 12.8) {
    chip(ctx, '50 YEARS LATER', W / 2, 120, win(t, 13.0, 21.0), { size: 44, stroke: C.yellow });
    person(ctx, 'no_pig', W / 4 + 260, 960, 230, { k: pop(t - 14.58) });
    odometer(ctx, t, 15.86, 1.0, 0, 2, v => `$${v.toFixed(1)} TRILLION`, W / 4 - 40, 300, 84, { k: 1 });
    chip(ctx, '$300,000+ FOR EVERY NORWEGIAN', W / 4, 420, pop(t - 17.76), { size: 30, stroke: C.yellow });
    if (crash) { stamp(ctx, '2018', W * 0.75, 260, t, 22.09, { size: 80, color: '#7A1F1F', rot: -6, bg: 'rgba(255,255,255,0.92)' });
      odometer(ctx, t, 24.57, 1.0, 0, 1000000, v => `+${fmt(v)}%`, W * 0.75, 420, 84, { fill: '#FF5A5F', stroke: '#2A0A0C' }); chip(ctx, 'PRICES IN ONE YEAR', W * 0.75, 520, pop(t - 25.08), { size: 28, bg: '#B3121B', stroke: '#FFF' }); }
  }
}
const RES = [['oil', 45, 24], ['oil', 60, 61], ['oil', -66, 7.5], ['oil', 7.5, 6.5], ['oil', 44, 33], ['oil', 17, 27], ['oil', 68, 48], ['oil', -112, 57], ['oil', 9, 61], ['oil', 10, 1.6], ['oil', 30, 7.5], ['oil', 17, -12], ['dia', 24, -22], ['dia', 23, -3], ['dia', 115, 64], ['dia', -110, 64], ['dia', 135, -22]];
function chWorld(ctx, t) {   // 27.37–59.11
  const c = { ...CAMS.world, z: CAMS.world.z * (1 + 0.012 * Math.sin(t * 0.3)) }; bmap(ctx, c, 'wide');
  RES.forEach(([k, lo, la], i) => { const [x, y] = P(c, lo, la), kk = pop(t - 31.15 - i * 0.12) * (t > 51.3 ? 0.4 : 1); if (k === 'oil') derrick(ctx, x, y + 20, 0.42, kk, t + i); else emo(ctx, '💎', x, y, 38, kk); });
  const ck = clamp((t - 34.48) / 0.6);
  [['ven', 37.31], ['gnq', 41.28], ['ssd', 42.16]].forEach(([key, t0]) => hi(ctx, c, key, RED, ck * clamp((t - t0) / 0.4) * (0.75 + 0.25 * Math.sin(t * 5)), RED));
  kinetic(ctx, 'SAME TREASURE. OPPOSITE FATE.', 140, win(t, 27.48, 30.8), 74);
  chip(ctx, 'RESOURCE MAP', 300, 140, win(t, 30.95, 34.3), { size: 32 }); chip(ctx, '+ CORRUPTION MAP', W / 2, 140, win(t, 34.17, 36.9), { size: 36, bg: '#B3121B', stroke: '#FFF' });
  if (t < 51.3) { scoreChip(ctx, ...((p => [p[0] - 30, p[1] + 110])(P(c, -66, 7.5))), 10, pop(t - 38.39) * popOut(51.2 - t), RED);
    pinLabelAt(ctx, P(c, 10, 1.6), 'EQUATORIAL GUINEA', pop(t - 41.28) * popOut(51.2 - t), -170, 60); pinLabelAt(ctx, P(c, 30, 7.5), 'SOUTH SUDAN', pop(t - 42.16) * popOut(51.2 - t), 120, -40);
    title(ctx, 'THE RESOURCE CURSE', 140, win(t, 49.1, 51.3), 96); }
  if (t > 51.3) { dim(ctx, 0.5 * clamp((t - 51.4) / 0.4));
    [1, 2, 3].forEach(n => { const k = pop(t - 52.11 - (n - 1) * 0.15); ctx.save(); ctx.translate(560 + (n - 1) * 200, 380); ctx.scale(k, k); ctx.fillStyle = 'rgba(11,13,18,0.92)'; ctx.strokeStyle = C.gold; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 80, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); styledText(ctx, `#${n}`, 560 + (n - 1) * 200, 384, 70, { k, fill: C.gold, stroke: C.goldDark }); });
    styledText(ctx, '3 CLUES', 760, 520, 64, { k: pop(t - 52.47), fill: '#FFF', stroke: C.ink });
    const sk = pop(t - 53.81); if (sk > 0) { silhouette(ctx, g => { const cn = cm(15, 65, 9, 1330, 470), cb = cm(24.5, -22.2, 38, 1650, 470); fillW(g, cn, 'norm', '#8FA06A', 1); fillW(g, cb, 'bwa', '#75AADB', 1); }, 0);
      styledText(ctx, '?', 1330, 440, 90, { k: sk, fill: C.yellow, stroke: C.goldDark }); styledText(ctx, '?', 1650, 470, 90, { k: sk * (1 + 0.1 * Math.sin(t * 6) * clamp(t - 55.6)), fill: C.yellow, stroke: C.goldDark });
      styledText(ctx, '+ 2 ESCAPES', 1490, 620, 56, { k: sk, fill: '#FFF', stroke: C.ink }); chip(ctx, 'ONE NOBODY EXPECTS', 1620, 720, win(t, 55.6, 59.0), { size: 30, stroke: C.yellow }); }
  }
}
function pinLabelAt(ctx, p, text, k, dx, dy) { if (k <= 0) return; const [x, y] = p; ctx.save(); ctx.globalAlpha = clamp(k); ctx.strokeStyle = '#FFF'; ctx.lineWidth = 3; ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + dx, y + dy); ctx.stroke(); ctx.restore(); chip(ctx, text, x + dx, y + dy, k, { size: 26, bg: '#7A1F1F', stroke: '#FFF' }); }
function chPerez(ctx, t) {   // 59.11–135.81: clue #1
  if (t < 78.6) {   // the minister and the money
    const c = { ...CAMS.car, z: CAMS.car.z * (1 + 0.015 * clamp((t - 63.8) / 15)) }; bmap(ctx, c, 'car'); hi(ctx, c, 'ven', '#8FA06A', 0.85);
    [[-71.6, 9.8], [-64.5, 8.8], [-68.5, 7.2], [-63, 10.2]].forEach((p, i) => derrick(ctx, ...P(c, ...p), 0.9, 1, t + i));
    person(ctx, 'perez', 330, 960, 300, { k: pop(t - 63.98) });
    goldLabel(ctx, 'JUAN PABLO PÉREZ ALFONZO', W / 2 + 150, 120, 66, win(t, 64.52, 74.0)); chip(ctx, 'VENEZUELA’S OIL MINISTER', W / 2 + 150, 215, win(t, 66.56, 74.0), { size: 34 });
    chip(ctx, 'CO-FOUNDER OF OPEC · 1960', W / 2 + 150, 300, win(t, 68.3, 74.0), { size: 32, stroke: C.yellow });
    if (t > 74.0) { stamp(ctx, '1970s', W / 2 + 150, 140, t, 74.28, { size: 90, color: '#7A1F1F', rot: -6, bg: 'rgba(255,255,255,0.92)' });
      const [cx, cy] = P(c, ...CCS); ring(ctx, cx, cy, 60, t, C.gold); chip(ctx, 'CARACAS', cx, cy - 80, pop(t - 76.07), { size: 30 });
      if (t > 75.3) { const r = rnd(4); for (let i = 0; i < 24; i++) { const x = cx - 300 + r() * 600, sp = 300 + r() * 300; emo(ctx, '🪙', x, cy - 380 + ((t - 75.39) * sp + r() * 380) % 380, 40, popOut(78.55 - t)); } }
      bubble(ctx, 330, 470, '…a warning.', 30, [0, 60], win(t, 78.0, 78.6)); }
  } else if (t < 86.89) {   // the warning
    parchment(ctx, t);
    person(ctx, 'perez', 1560, 980, 320, {});
    const L = [['“TEN YEARS FROM NOW…', 79.36, C.ink, 56], ['TWENTY YEARS FROM NOW…', 80.35, C.ink, 56], ['YOU WILL SEE.', 81.5, C.ink, 56], ['OIL WILL BRING US RUIN.', 82.43, '#9B1C1C', 66], ['OIL IS THE', 84.0, '#7A1F1F', 70], ['DEVIL’S EXCREMENT.”', 84.55, '#7A1F1F', 92]];
    L.forEach(([s, t0, col, sz], i) => styledText(ctx, s, 700, 200 + i * 112, sz, { k: pop(t - t0), fill: col, shadow: 0, maxW: 1150, rot: i > 3 ? -2 : 0 }));
    chip(ctx, 'PÉREZ ALFONZO · 1970s', 1560, 1000 - 380 - 40, pop(t - 79.0), { size: 26 });
  } else if (t < 101.12) {   // taxes = accountability
    blueprintBg(ctx, t); govBuilding(ctx, 1380, 560, 1.4, pop(t - 87.3));
    [['farmer', 260, 93.58, 'FARMERS'], ['shopkeeper', 520, 93.95, 'SHOP OWNERS'], ['mechanic', 780, 94.7, 'FACTORY WORKERS']].forEach(([nm, x, t0, lab]) => { person(ctx, nm, x, 860, 210, { k: pop(t - Math.min(t0, 91.6)) }); chip(ctx, lab, x, 892, pop(t - t0), { size: 24 }); });
    if (t > 92.3) [260, 520, 780].forEach((x, i) => coinPath(ctx, t + i * 0.3, [x, 700], [1240, 560], popOut(100.9 - t), 3, 120));
    chip(ctx, 'NOTHING IN THE GROUND?', W / 2, 110, win(t, 90.58, 92.2), { size: 40 }); kinetic(ctx, 'TAX YOUR OWN PEOPLE', 120, win(t, 92.3, 95.7), 74);
    if (t > 95.75) { [260, 520, 780].forEach((x, i) => emo(ctx, '👀', x, 450 + Math.sin(t * 4 + i) * 6, 70, pop(t - 95.84 - i * 0.1))); kinetic(ctx, 'THEY WATCH WHERE IT GOES', 120, win(t, 97.75, 101.0), 70, -3, '#FFFFFF'); }
  } else if (t < 121.01) {   // no taxation without representation… flipped
    if (t < 107.9) { parchment(ctx, t, 1, '#E3CFA0'); person(ctx, 'colonist', 520, 980, 340, { k: pop(t - 101.2) }); chip(ctx, 'AMERICAN COLONIES · 1760s', 1300, 260, win(t, 102.98, 107.8), { size: 34 });
      styledText(ctx, '“NO TAXATION\nWITHOUT\nREPRESENTATION”', 1300, 560, 84, { k: pop(t - 105.54), fill: '#7A1F1F', stroke: '#F4EBD3', shadow: 6, rot: -3, maxW: 900 }); }
    else { blueprintBg(ctx, t); govBuilding(ctx, 960, 520, 1.3, 1); shipIcon(ctx, 1640, 820, 1.6, pop(t - 110.2));
      chip(ctx, 'FOREIGN OIL BUYERS', 1640, 920, pop(t - 111.9), { size: 26 }); if (t > 110.9) coinPath(ctx, t, [1600, 760], [1080, 560], 1, 6, 140);
      [['farmer', 220], ['shopkeeper', 400], ['mechanic', 580]].forEach(([nm, x]) => person(ctx, nm, x, 960, 180, { alpha: t > 113.06 ? 0.5 : 1 }));
      kinetic(ctx, 'OIL FLIPS THE RULE', 120, win(t, 108.11, 110.1), 74); chip(ctx, 'NO NEED FOR THEIR TAXES', W / 2, 120, win(t, 113.06, 114.8), { size: 40 });
      stamp(ctx, 'NO TAXATION… NO REPRESENTATION', W / 2, 140, t, 117.53, { size: 58, until: 120.9, bg: 'rgba(255,255,255,0.92)' }); }
  } else {   // 95% of exports
    darkBg(ctx); const k = clamp((t - 123.0) / 1.0), cx = 640, cy = 560, R = 300;
    ctx.save(); ctx.lineWidth = 110; ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke(); ctx.strokeStyle = '#2B2F33'; ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * 0.95 * easeOut(k)); ctx.stroke(); ctx.strokeStyle = '#E0B43A'; ctx.lineWidth = 90; ctx.stroke();
    ctx.strokeStyle = '#F4D03F'; ctx.lineWidth = 6; ctx.stroke(); ctx.restore(); styledText(ctx, `${Math.round(95 * easeOut(k))}%`, cx, cy - 20, 130, { fill: C.yellow, stroke: C.goldDark }); styledText(ctx, 'OIL', cx, cy + 90, 50, { fill: '#FFF' });
    chip(ctx, 'EVERYTHING VENEZUELA SOLD ABROAD · 2010s', cx, 140, pop(t - 121.12), { size: 32 });
    govBuilding(ctx, 1450, 600, 1.0, pop(t - 126.24)); const tk = pop(t - 128.46); if (tk > 0) { ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 8; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const x = 1250 + i * 10, y = 300 + Math.sin(i * 0.5 + t * 3) * 30 + (i > 28 ? (i - 28) * 8 : 0); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.globalAlpha = clamp(tk); ctx.stroke(); ctx.restore(); chip(ctx, 'WORKING FOR THE OIL PRICE', 1450, 200, tk, { size: 32, bg: '#B3121B', stroke: '#FFF' }); }
  }
  numCard(ctx, t, 59.22, 63.8, 1, 'THE MAN WHO CALLED OIL “THE DEVIL’S EXCREMENT”', k => derrick(ctx, 1580, 520, 1.6, k, t));
  numCard(ctx, t, 131.26, 135.7, 2, 'THE MONEY THAT KILLS EVERYTHING ELSE', k => emo(ctx, '💸', 1580, 420, 140, k));
}
function chDutch(ctx, t) {   // 135.81–194.16: clue #2
  if (t < 159.33) {
    const c = { ...CAMS.nld, z: CAMS.nld.z * (1 + 0.02 * clamp((t - 135.8) / 20)) }; bmap(ctx, c, 'eu'); hi(ctx, c, 'nld', '#8FA06A', 0.85);
    stamp(ctx, '1959', 1640, 150, t, 136.01, { size: 96, color: '#7A1F1F', rot: -6, until: 143.0, bg: 'rgba(255,255,255,0.92)' });
    const [gx, gy] = P(c, ...GRO); gasRig(ctx, gx, gy + 20, 1.2, pop(t - 139.03), t); chip(ctx, 'GRONINGEN GAS FIELD', gx, gy + 70, pop(t - 140.76), { size: 30, stroke: C.yellow });
    if (t > 143.0) { for (let i = 0; i < 3; i++) shipIcon(ctx, 120 + ((t - 143) * 90 + i * 200) % 560, 420 + i * 140, 0.9, pop(t - 143.1 - i * 0.2)); chip(ctx, 'FOREIGN BUYERS NEED DUTCH MONEY', 520, 300, win(t, 143.46, 146.3), { size: 30 }); }
    if (t > 146.3) { const u = easeOut((t - 146.52) / 1.0); sarrow(ctx, 1500, 900, 1500, lerp(900, 380, u), 1, '#2ECC71', 22); chip(ctx, 'DUTCH GUILDER ↑', 1500, 330, pop(t - 146.93), { size: 36, bg: '#1E9E57', stroke: '#FFF' }); }
    if (t > 148.1) { [[5.4, 51.6], [4.9, 52.2], [6.0, 52.0]].forEach((p, i) => factory(ctx, ...P(c, ...p), 1.7 * (1 - 0.4 * clamp((t - 149.3) / 1.0)), pop(t - 148.29 - i * 0.1), t)); chip(ctx, 'TOO EXPENSIVE TO SELL ABROAD', 1150, 880, win(t, 149.66, 153.0), { size: 32, bg: '#B3121B', stroke: '#FFF' }); person(ctx, 'nl_worry', 240, 980, 240, { k: pop(t - 148.5) }); }
    chip(ctx, '1977 · THE ECONOMIST NAMES IT', W / 2, 120, win(t, 153.29, 157.0), { size: 36 }); title(ctx, 'DUTCH DISEASE', 140, win(t, 157.29, 159.3), 110);
  } else if (t < 172.2) {   // the gold town
    parchment(ctx, t, 1, '#EAD9B0');
    const dig = t > 164.59, dry = t > 167.94;
    [[300, 'BAKERY'], [600, 'GARAGE'], [900, 'FARM']].forEach(([x, lab], i) => { ctx.save(); ctx.translate(x, 640); ctx.scale(pop(t - 159.6 - i * 0.1), pop(t - 159.6 - i * 0.1)); ctx.fillStyle = ['#E9C9A0', '#C9D2D6', '#D9B87A'][i]; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(-120, -140, 240, 180); ctx.strokeRect(-120, -140, 240, 180); ctx.fillStyle = '#7A3A2A'; ctx.beginPath(); ctx.moveTo(-140, -140); ctx.lineTo(0, -220); ctx.lineTo(140, -140); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = (dig ? '#2A1A10' : '#FFE9A8'); ctx.fillRect(-40, -60, 80, 100); ctx.strokeRect(-40, -60, 80, 100); setFont(ctx, 'Montserrat', 26); ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.fillText(lab, 0, -100); ctx.restore(); });
    // the gold mine
    ctx.save(); ctx.translate(1500, 760); ctx.fillStyle = '#5A3A22'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-300, 100); ctx.quadraticCurveTo(0, -260, 300, 100); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#1A0E08'; ctx.beginPath(); ctx.moveTo(-90, 100); ctx.quadraticCurveTo(0, -80, 90, 100); ctx.closePath(); ctx.fill(); ctx.restore();
    if (!dry) { const r = rnd(5); for (let i = 0; i < 9; i++) emo(ctx, '🟡', 1380 + r() * 240, 760 + r() * 60, 30, pop(t - 161.2)); } else stamp(ctx, 'EMPTY', 1500, 620, t, 167.94, { size: 70, bg: 'rgba(255,255,255,0.92)' });
    goldLabel(ctx, 'GOLD!', 1500, 520, 70, win(t, 161.24, 164.5));
    if (!dig) { [['baker', 300], ['mechanic', 600], ['farmer', 900]].forEach(([nm, x], i) => person(ctx, nm, x, 960, 200, { k: pop(t - [162.56, 163.09, 163.83][i]) })); }
    else { [0, 1, 2].forEach(i => { const x = lerp([300, 600, 900][i], 1300 + i * 160, easeIO((t - 164.6) / 1.0)); person(ctx, 'digger', x, 980, 200, { sq: 0.04 * Math.sin(t * 9 + i), alpha: t > 169.0 ? 0.6 : 1 }); }); }
    if (t > 166.0 && t < 167.9) { const r = rnd(8); for (let i = 0; i < 16; i++) emo(ctx, '🪙', 1200 + r() * 600, 300 + ((t - 166) * 400 + r() * 400) % 400, 38, popOut(167.9 - t)); kinetic(ctx, 'EVERYONE’S RICH!', 140, popOut(167.9 - t) * pop(t - 166.0), 80); }
    chip(ctx, 'EVERYONE QUITS TO DIG', W / 2, 120, win(t, 164.59, 165.9), { size: 40 });
    if (t > 169.0) { bubble(ctx, 300, 330, 'HOW DO I BAKE BREAD AGAIN?', 30, [0, 60], pop(t - 169.4)); }
  } else if (t < 190.2) {   // Venezuela: imports, the crash, empty shelves
    const c = { ...CAMS.car, z: CAMS.car.z * (1 + 0.015 * Math.sin(t * 0.5)) }; bmap(ctx, c, 'car'); hi(ctx, c, 'ven', t > 177.8 ? '#B04A3A' : '#8FA06A', 0.85, t > 177.8 ? RED : '#F4D03F');
    [[-69, 9], [-66, 8], [-63.5, 9.4], [-67.5, 6.5]].forEach((p, i) => emo(ctx, '🌾', ...P(c, ...p), 54, (1 - 0.8 * clamp((t - 175.6) / 1.2)) * pop(t - 172.4 - i * 0.1)));
    if (t > 175.3) { for (let i = 0; i < 3; i++) { const u = clamp((t - 175.5 - i * 0.4) / 2.0); shipIcon(ctx, lerp(1900, 1250 - i * 150, easeOut(u)), 300 + i * 70, 0.9, pop(t - 175.5 - i * 0.4), '#2ECC71'); } chip(ctx, 'CHEAPER TO IMPORT FOOD', W / 2, 120, win(t, 175.54, 177.8), { size: 40 }); }
    if (t > 177.8 && t < 181.9) { const ck = pop(t - 177.9); ctx.save(); ctx.translate(1400, 300); ctx.scale(ck, ck); ctx.fillStyle = 'rgba(8,20,28,0.92)'; ctx.strokeStyle = C.gold; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(-260, -150, 520, 300, 24); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#F4D03F'; ctx.lineWidth = 8; ctx.beginPath(); const pts = [[-220, -80], [-120, -86], [-40, -80], [20, -20], [80, 20], [140, 60], [220, 100]]; pts.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p)); ctx.stroke(); ctx.restore();
      stamp(ctx, '2014 CRASH', 1400, 300, t, 178.66, { size: 54, bg: 'rgba(255,255,255,0.92)' }); chip(ctx, 'NOTHING TO FALL BACK ON', W / 2, 120, win(t, 180.17, 181.9), { size: 40, bg: '#B3121B', stroke: '#FFF' }); }
    if (t > 181.9) { const sk = pop(t - 181.94, 0.4); ctx.save(); ctx.translate(1380, 560); ctx.scale(sk, sk); ctx.fillStyle = '#F4F1EA'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.fillRect(-300, -260, 600, 520); ctx.strokeRect(-300, -260, 600, 520); for (let i = 0; i < 4; i++) { ctx.fillStyle = '#8B5A2B'; ctx.fillRect(-280, -200 + i * 120, 560, 14); } ctx.restore(); if (sk > 0.8) emo(ctx, '🥫', 1220, 460, 50, 1); styledText(ctx, 'EMPTY SHELVES', 1380, 900, 50, { k: sk, fill: '#FFF', stroke: C.ink });
      odometer(ctx, t, 187.41, 0.9, 0, 1000000, v => `+${fmt(v)}% A YEAR`, 560, 160, 84, { fill: '#FF5A5F', stroke: '#2A0A0C' }); }
  } else {
    const c = CAMS.car; bmap(ctx, c, 'car'); dim(ctx, 0.3);
  }
  numCard(ctx, t, 190.31, 194.1, 3, 'THE FIGHT FOR THE FAUCET', k => emo(ctx, '🚰', 1580, 420, 140, k));
}
function faucet(ctx, x, y, s, k, t) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#E0B43A'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.roundRect(-160, -40, 260, 70, 24); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.roundRect(60, -40, 70, 160, 24); ctx.fill(); ctx.stroke(); ctx.fillRect(-20, -110, 40, 70); ctx.strokeRect(-20, -110, 40, 70); ctx.save(); ctx.translate(0, -120); ctx.rotate(Math.sin(t * 4) * 0.3); ctx.beginPath(); ctx.roundRect(-110, -18, 220, 36, 18); ctx.fill(); ctx.stroke(); ctx.restore();
  for (let i = 0; i < 3; i++) { const u = (t * 1.2 + i / 3) % 1; emo(ctx, '🪙', 95, 140 + u * 220, 40, 1 - u); } ctx.restore(); }
function chFaucet(ctx, t) {   // 194.16–248.17: clue #3
  if (t < 200.7) { darkBg(ctx); faucet(ctx, 960, 520, 1.6, pop(t - 194.3, 0.4), t);
    const pull = Math.sin(t * 5) * 12; person(ctx, 'cust0', 560 + pull, 980, 240, { k: pop(t - 196.79) }); person(ctx, 'cust2', 1380 + pull, 980, 240, { k: pop(t - 196.9), flip: true });
    ctx.save(); ctx.strokeStyle = '#7A5A3A'; ctx.lineWidth = 10; ctx.globalAlpha = clamp(pop(t - 197.0)); ctx.beginPath(); ctx.moveTo(620 + pull, 650); ctx.lineTo(800, 340); ctx.moveTo(1320 + pull, 650); ctx.lineTo(1120, 340); ctx.stroke(); ctx.restore();
    chip(ctx, 'A FEW WELLS = ALL THE WEALTH', W / 2, 110, win(t, 194.27, 196.7), { size: 40 }); kinetic(ctx, 'POWER = CONTROLLING THE FAUCET', 120, win(t, 198.76, 200.7), 66); }
  else if (t < 213.11) { const c0 = camMix(CAMS.afr, CAMS.gnq, (t - 200.8) / 1.4); bmap(ctx, c0, 'afr'); hi(ctx, c0, 'gnq', '#8FA06A', 0.9);
    goldLabel(ctx, 'EQUATORIAL GUINEA', ...P(c0, 10.5, 0.4), 66, pop(t - 201.0)); flagPin(ctx, 'gnq', ...P(c0, 11.3, 2.6), 34, pop(t - 201.6));
    [[8.4, 3.9], [8.9, 3.1], [9.1, 1.9]].forEach((p, i) => rig(ctx, ...P(c0, ...p), 0.9, pop(t - 204.5 - i * 0.15), t + i));
    stamp(ctx, '1990s', 1640, 160, t, 205.34, { size: 90, color: '#7A1F1F', rot: -6, until: 209.7, bg: 'rgba(255,255,255,0.92)' });
    chip(ctx, 'ONE OF AFRICA’S RICHEST PER PERSON…', W / 2, 120, win(t, 206.39, 209.0), { size: 36, stroke: C.yellow }); chip(ctx, '…ON PAPER', W / 2, 210, win(t, 209.06, 213.0), { size: 36 });
    chip(ctx, 'MOST PEOPLE STILL LIVE IN POVERTY', W / 2, 900, win(t, 209.84, 213.0), { size: 34, bg: '#B3121B', stroke: '#FFF' }); }
  else if (t < 231.43) { const c = { ...CAMS.cal, z: CAMS.cal.z * (1 + 0.02 * clamp((t - 213) / 18)) }; bmap(ctx, c, 'cal');
    const [mx, my] = P(c, ...MAL); chip(ctx, 'MALIBU, CALIFORNIA', mx + 80, my + 160, pop(t - 216.25), { size: 32 }); flagPin(ctx, 'usa', mx + 330, my - 220, 34, pop(t - 216.25));
    person(ctx, 'gq_son', 300, 960, 280, { k: pop(t - 213.84) }); chip(ctx, 'THE PRESIDENT’S SON', 300, 990 - 520, pop(t - 213.84), { size: 26 });
    chip(ctx, 'OFFICIAL SALARY: ~$100,000 / YEAR', W / 2 + 200, 120, win(t, 217.39, 231.3), { size: 34 });
    const hk = pop(t - 220.5); if (hk > 0) { ctx.save(); ctx.translate(mx, my - 40); ctx.scale(hk, hk); ctx.fillStyle = '#F4F1EA'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(-120, -70, 240, 90); ctx.strokeRect(-120, -70, 240, 90); ctx.fillStyle = '#9FD3E6'; for (let i = 0; i < 4; i++) ctx.fillRect(-100 + i * 54, -50, 36, 30); ctx.fillStyle = '#C0392B'; ctx.beginPath(); ctx.moveTo(-140, -70); ctx.lineTo(0, -130); ctx.lineTo(140, -70); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#4FC3F7'; ctx.fillRect(-120, 24, 240, 24); ctx.restore();
      chip(ctx, '$30,000,000 MANSION', mx, my - 200, hk, { size: 32, stroke: C.yellow }); }
    if (t > 222.7) car(ctx, mx + 230, my + 20, 1.4, false); chip(ctx, 'FERRARI', mx + 230, my + 70, pop(t - 222.81), { size: 24, bg: '#B3121B', stroke: '#FFF' });
    if (t > 224.2) { emo(ctx, '🧤', mx - 330, my - 30, 80, pop(t - 224.29)); chip(ctx, 'MICHAEL JACKSON MEMORABILIA', mx - 330, my + 40, pop(t - 224.4), { size: 24 }); }
    stamp(ctx, '2014 · US GOVERNMENT SEIZES ~$30M', W / 2 + 200, 260, t, 226.12, { size: 46, rot: -4, bg: 'rgba(255,255,255,0.92)' }); }
  else if (t < 241.0) { const c = CAMS.afr; bmap(ctx, c, 'afr'); hi(ctx, c, 'gnq', RED, 0.9, RED); const [gx, gy] = P(c, 10.3, 1.7);
    chip(ctx, 'CORRUPTION: NEAR THE BOTTOM', gx - 380, gy - 120, pop(t - 232.5), { size: 30, bg: '#B3121B', stroke: '#FFF' }); chip(ctx, 'NEAR THE VERY BOTTOM OF THE INDEX', W / 2, 120, win(t, 231.54, 235.3), { size: 36, bg: '#B3121B', stroke: '#FFF' }); ring(ctx, gx, gy, 50, t, RED);
    const pk = pop(t - 237.27); if (pk > 0) { faucet(ctx, 1400, 560, 0.9, pk, t); emo(ctx, '👑', 1400, 360, 90, pop(t - 238.11)); }
    kinetic(ctx, 'OIL BUILT A PRIZE', 120, win(t, 236.91, 240.9), 76); }
  else { darkBg(ctx); kinetic(ctx, 'ALWAYS A CURSE?', 200, win(t, 241.11, 243.3), 84);
    const rv = clamp((t - 246.3) / 0.4); silhouette(ctx, g => { const cn = cm(15, 65, 13, 640, 640); fillW(g, cn, 'norm', '#8FA06A', 1, '#F4D03F'); }, rv);
    silhouette(ctx, g => { const cb = cm(24.5, -22.2, 46, 1280, 640); fillW(g, cb, 'bwa', '#75AADB', 1); }, 0);
    styledText(ctx, '?', 1280, 640, 110, { k: pop(t - 244.6), fill: C.yellow, stroke: C.goldDark }); if (rv < 1) styledText(ctx, '?', 640, 600, 110, { k: pop(t - 244.6) * (1 - rv), fill: C.yellow, stroke: C.goldDark });
    goldLabel(ctx, 'NORWAY', 640, 900, 60, rv); chip(ctx, 'TWO ESCAPES', W / 2, 120, win(t, 244.26, 248.1), { size: 40, stroke: C.yellow }); stamp(ctx, 'NOT QUITE', W / 2, 330, t, 243.41, { size: 90, color: '#1E9E57', until: 248.1, bg: 'rgba(255,255,255,0.92)' }); }
}
function chNorway(ctx, t) {   // 248.17–287.8
  if (t < 263.72) { const c = { ...CAMS.eu, z: CAMS.eu.z * (1 + 0.02 * clamp((t - 248) / 15)) }; bmap(ctx, c, 'eu'); hi(ctx, c, 'nor', '#8FA06A', 0.9);
    rig(ctx, ...P(c, ...EKO), 1.2, pop(t - 250.38), t); chip(ctx, 'EKOFISK · 1969', ...((p => [p[0], p[1] + 80])(P(c, ...EKO))), pop(t - 251.0), { size: 28 });
    kinetic(ctx, 'THE FIRST ESCAPE', 120, win(t, 248.28, 250.1), 80); chip(ctx, 'IT SLOWED DOWN 🐢', W / 2, 120, win(t, 254.61, 255.7), { size: 44 });
    person(ctx, 'no_point', 1600, 980, 280, { k: pop(t - 249.4) });
    if (t > 255.7) { stamp(ctx, '1971', 1500, 150, t, 255.86, { size: 90, color: '#7A1F1F', rot: -6, bg: 'rgba(255,255,255,0.92)' }); const tk = pop(t - 258.37, 0.4);
      for (const sd of [-1, 1]) { ctx.save(); ctx.translate(420 + sd * 130, 560); ctx.scale(tk, tk); ctx.fillStyle = '#B8B2A6'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-110, 220); ctx.lineTo(-110, -150); ctx.quadraticCurveTo(0, -260, 110, -150); ctx.lineTo(110, 220); ctx.closePath(); ctx.fill(); ctx.stroke();
        setFont(ctx, 'Playfair Display', 34); ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; (sd < 0 ? ['I', 'II', 'III', 'IV', 'V'] : ['VI', 'VII', 'VIII', 'IX', 'X']).forEach((n, i) => ctx.fillText(n, 0, -130 + i * 68)); ctx.restore(); }
      chip(ctx, 'THE 10 OIL COMMANDMENTS', 420, 880, pop(t - 259.31), { size: 36, stroke: C.yellow }); chip(ctx, 'OIL MUST WORK FOR THE PUBLIC', W / 2, 120, win(t, 260.76, 263.6), { size: 36 }); } }
  else if (t < 280.82) { blueprintBg(ctx, t);
    const pk = pop(t - 264.34, 0.4); ctx.save(); ctx.translate(820, 560); ctx.scale(pk * 2.6, pk * 2.6); ctx.fillStyle = '#F7A8C4'; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, 0, 100, 72, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(92, -12, 28, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.ink; ctx.fillRect(-26, -78, 52, 10); for (const lx of [-60, -20, 30, 64]) { ctx.fillStyle = '#F7A8C4'; ctx.fillRect(lx - 9, 56, 18, 28); ctx.strokeRect(lx - 9, 56, 18, 28); } ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(98, -16, 4, 0, 7); ctx.fill(); ctx.restore();
    if (pk > 0.8) { ctx.save(); ctx.translate(820, 700); ctx.fillStyle = '#C9A227'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.fillRect(-60, -10, 120, 90); ctx.strokeRect(-60, -10, 120, 90); ctx.beginPath(); ctx.arc(0, -10, 40, Math.PI, 0); ctx.lineWidth = 14; ctx.stroke(); ctx.restore(); chip(ctx, 'STRICT PUBLIC RULES', 820, 860, pop(t - 265.6), { size: 28 }); }
    rig(ctx, 1600, 420, 1.4, pop(t - 264.0), t); coinPath(ctx, t, [1560, 380], [900, 380], pop(t - 265.0), 5, 120); kinetic(ctx, 'THE WORLD’S LARGEST PIGGY BANK', 120, win(t, 264.64, 269.6), 66);
    chip(ctx, 'INVESTED ALL OVER THE WORLD 🌍', W / 2, 220, win(t, 267.8, 269.6), { size: 34 });
    if (t > 269.7) { const sk = pop(t - 271.7); ctx.save(); ctx.translate(1500, 640); ctx.scale(sk, sk); ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.beginPath(); ctx.arc(0, 0, 130, 0, 7); ctx.fill(); ctx.fillStyle = C.yellow; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 130, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * 0.03); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#FFF'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 130, 0, 7); ctx.stroke(); ctx.restore();
      chip(ctx, 'SPEND ONLY ~3% A YEAR', 1500, 820, sk, { size: 32, stroke: C.yellow }); }
    if (t > 273.9) odometer(ctx, t, 274.67, 0.9, 0, 2, v => `$${v.toFixed(1)} TRILLION`, 820, 220, 92, { k: 1 });
    if (t > 276.4) { person(ctx, 'no_pig', 260, 980, 260, { k: pop(t - 276.43) }); scoreChip(ctx, 260, 360, 81, pop(t - 277.81), '#F4D03F'); } }
  else { darkBg(ctx); const c = { ...CAMS.eu, sx: 640 }; chip(ctx, 'ALREADY RICH & WELL RUN', 640, 160, win(t, 281.56, 283.9), { size: 38 });
    silhouette(ctx, g => { const cn = cm(15, 65, 13, 640, 640); fillW(g, cn, 'norm', '#8FA06A', 1, '#F4D03F'); }, 1);
    silhouette(ctx, g => { const cb = cm(24.5, -22.2, 46, 1280, 640); fillW(g, cb, 'bwa', '#75AADB', 1); }, 0);
    styledText(ctx, '?', 1280, 640, 130 * (1 + 0.08 * Math.sin(t * 6)), { k: pop(t - 284.0), fill: C.yellow, stroke: C.goldDark });
    kinetic(ctx, 'THE ONE THAT SHOULDN’T HAVE BEEN POSSIBLE', 120, win(t, 284.03, 287.7), 58); }
}
function chBots(ctx, t) {   // 287.8–356.56
  if (t < 316.51) { const z = t < 305.76 ? 1 : 1 + 0.25 * easeIO((t - 305.8) / 1.5); const c = { ...CAMS.bwa, z: CAMS.bwa.z * z * (1 + 0.01 * Math.sin(t * 0.5)), cx: t < 305.76 ? CAMS.bwa.cx : lerp(CAMS.bwa.cx, 25.0, easeIO((t - 305.8) / 1.5)), cy: t < 305.76 ? CAMS.bwa.cy : lerp(CAMS.bwa.cy, -mercY(-21.6), easeIO((t - 305.8) / 1.5)) };
    bmap(ctx, c, 'afr'); const rv = clamp((t - 288.02) / 0.4);
    if (rv < 1) silhouette(ctx, g => fillW(g, c, 'bwa', '#75AADB', 1), rv); else hi(ctx, c, 'bwa', '#75AADB', 0.9, '#E0F2FF');
    goldLabel(ctx, 'BOTSWANA', ...P(c, 23.3, -23.6), 72, pop(t - 288.1)); flagPin(ctx, 'bwa', ...P(c, 21.6, -19.2), 40, pop(t - 288.3));
    if (t < 305.76) { stamp(ctx, '1966 · INDEPENDENCE', 1460, 260, t, 290.25, { size: 56, color: '#7A1F1F', rot: -5, until: 296.5, bg: 'rgba(255,255,255,0.92)' });
      chip(ctx, 'ONE OF THE POOREST COUNTRIES ON EARTH', W / 2, 120, win(t, 291.94, 296.5), { size: 34, bg: '#B3121B', stroke: '#FFF' });
      odometer(ctx, t, 293.9, 0.8, 0, 7, v => `${Math.round(v)} MILES PAVED`, 1460, 400, 74, { k: popOut(296.5 - t) });
      const [gx, gy] = P(c, 25.9, -24.65), pk = clamp((t - 293.9) / 0.8); if (pk > 0) { ctx.save(); ctx.strokeStyle = '#1E1E22'; ctx.lineWidth = 20; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + 26 * pk, gy - 30 * pk); ctx.stroke(); ctx.restore(); } ring(ctx, gx, gy, 40, t, C.yellow);
      person(ctx, 'seretse', 300, 980, 300, { k: pop(t - 297.56) }); goldLabel(ctx, 'SERETSE KHAMA', 1450, 140, 72, win(t, 297.56, 305.6)); chip(ctx, 'FIRST PRESIDENT', 1450, 230, win(t, 297.6, 305.6), { size: 32 });
      stamp(ctx, 'BANISHED BY BRITAIN', 1450, 360, t, 299.83, { size: 54, until: 302.2, bg: 'rgba(255,255,255,0.92)' }); chip(ctx, 'FOR MARRYING AN ENGLISHWOMAN · 1948', 1450, 470, win(t, 300.84, 302.2), { size: 28 });
      chip(ctx, 'CAME BACK → LED INDEPENDENCE', 1450, 360, win(t, 302.25, 305.6), { size: 34, stroke: C.yellow }); }
    else { stamp(ctx, '1967', 1600, 150, t, 306.53, { size: 96, color: '#7A1F1F', rot: -6, until: 311.0, bg: 'rgba(255,255,255,0.92)' });
      const [ox, oy] = P(c, ...ORAPA), dk = pop(t - 308.12); ctx.save(); const g = ctx.createRadialGradient(ox, oy, 5, ox, oy, 170); g.addColorStop(0, `rgba(190,245,255,${0.7 * clamp(dk)})`); g.addColorStop(1, 'rgba(190,245,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ox, oy, 170, 0, 7); ctx.fill(); ctx.restore(); emo(ctx, '💎', ox, oy, 110, dk);
      chip(ctx, 'ORAPA · ONE OF THE RICHEST DIAMOND MINES', ox, oy + 110, win(t, 308.64, 316.4), { size: 28 });
      kinetic(ctx, 'AND HERE’S THE TWIST', 120, win(t, 311.04, 312.1), 76);
      const bk = clamp((t - 312.14) / 0.5); if (bk > 0) { fillW(ctx, c, 'bam', 'rgba(244,208,63,0.35)', bk, '#F4D03F'); chip(ctx, 'HIS OWN PEOPLE’S LAND', W / 2, 120, bk, { size: 40, stroke: C.yellow }); }
      person(ctx, 'seretse', 300, 980, 280, { k: pop(t - 313.5) }); } }
  else if (t < 332.32) { parchment(ctx, t, 1, '#E3CFA0');
    person(ctx, t < 318.4 ? 'seretse' : 'seretse_law', 300, 980, 320, {}); chip(ctx, 'HE COULD HAVE KEPT THEM', W / 2 + 200, 120, win(t, 316.62, 318.4), { size: 40 });
    if (t > 318.4 && t < 324.6) { styledText(ctx, 'DIAMONDS → THE WHOLE COUNTRY', 1150, 260, 62, { k: pop(t - 319.7), fill: '#1E5AA8', stroke: '#F4EBD3', shadow: 4, maxW: 1200 });
      [['👑', 'CHIEF'], ['👑', 'TRIBE'], ['👑', 'HIS OWN']].forEach(([e, l], i) => { const x = 850 + i * 300, k = pop(t - 321.6 - i * 0.6); emo(ctx, e, x, 520, 110, k); styledText(ctx, l, x, 620, 34, { k, fill: C.ink, shadow: 0 }); redX(ctx, x, 540, 140, clamp((t - 321.9 - i * 0.6) / 0.3)); }); }
    if (t > 324.6) { const pk = pop(t - 325.84); ctx.save(); ctx.translate(1150, 560); ctx.scale(pk, pk); ctx.fillStyle = '#75AADB'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 220, -Math.PI / 2, Math.PI / 2); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#5A5F66'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 220, Math.PI / 2, Math.PI * 1.5); ctx.closePath(); ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 220, 0, 7); ctx.stroke(); ctx.restore();
      styledText(ctx, '50 / 50', 1150, 560, 90, { k: pk, fill: '#FFF', stroke: C.ink }); chip(ctx, 'BOTSWANA', 1150 + 150, 860, pk, { size: 30 }); chip(ctx, 'DE BEERS', 1150 - 150, 860, pk, { size: 30 });
      chip(ctx, 'THE MONEY, IN THE OPEN 📖', 1150, 200, win(t, 328.67, 332.2), { size: 40, stroke: C.yellow }); } }
  else if (t < 343.54) {   // the kgotla
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#F2B66B'); g.addColorStop(0.6, '#E8C890'); g.addColorStop(1, '#B98A4E'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#5A3A22'; ctx.fillRect(930, 360, 60, 420); ctx.fillStyle = '#4E6B3A'; ctx.beginPath(); ctx.ellipse(960, 330, 520, 120, 0, 0, 7); ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.stroke();
    ctx.fillStyle = '#A0784A'; ctx.fillRect(0, 900, W, 180);
    goldLabel(ctx, 'THE KGOTLA', W / 2, 110, 84, win(t, 336.2, 343.4)); chip(ctx, 'OLDER THAN THE COUNTRY ITSELF', W / 2, 200, win(t, 334.47, 337.3), { size: 34 });
    person(ctx, 'chief', 960, 980, 280, { k: pop(t - 338.6) }); chip(ctx, 'EVEN THE CHIEF LISTENS', 960, 520 - 20, win(t, 339.24, 343.4), { size: 30, stroke: C.yellow });
    [['villager0', 360], ['villager1', 600], ['villager2', 1320], ['villager0', 1560]].forEach(([nm, x], i) => person(ctx, nm, x, 1000, 220, { k: pop(t - 336.9 - i * 0.12), flip: x > 960 }));
    [['WE NEED ROADS!', 360], ['SCHOOLS!', 600], ['CLEAN WATER!', 1320], ['CLINICS!', 1560]].forEach(([s, x], i) => bubble(ctx, x, 620, s, 28, [0, 50], win(t, 340.83 + i * 0.25, 343.4))); }
  else {   // the payoff
    const c = { ...CAMS.bwa, z: CAMS.bwa.z * (1 + 0.01 * Math.sin(t * 0.5)) }; bmap(ctx, c, 'afr'); hi(ctx, c, 'bwa', '#75AADB', 0.9, '#E0F2FF');
    [['🛣️', 26.3, -22.5, 344.73], ['🏫', 24.2, -21.2, 345.32], ['🏥', 23.0, -23.8, 345.93], ['🏫', 25.6, -20.6, 346.1], ['🛣️', 22.5, -21.5, 346.3]].forEach(([e, lo, la, t0]) => emo(ctx, e, ...P(c, lo, la), 64, pop(t - t0)));
    chip(ctx, 'ROADS · SCHOOLS · CLINICS', W / 2, 120, win(t, 344.4, 346.6), { size: 40 });
    if (t > 346.6) { const gk = clamp((t - 346.78) / 2.0); ctx.save(); ctx.translate(1400, 420); ctx.fillStyle = 'rgba(8,20,28,0.9)'; ctx.strokeStyle = C.gold; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(-300, -170, 600, 340, 24); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#2ECC71'; ctx.lineWidth = 9; ctx.beginPath(); for (let i = 0; i <= 30 * gk; i++) { const x = -260 + i * 17, y = 130 - Math.pow(i / 30, 1.6) * 260; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
      chip(ctx, 'ONE OF THE FASTEST-GROWING ECONOMIES', 1400, 640, pop(t - 348.27), { size: 26, stroke: C.yellow }); }
    if (t > 350.4) { scoreChip(ctx, 420, 420, 58, pop(t - 351.08), '#F4D03F'); flagPin(ctx, 'eu', 330, 560, 30, pop(t - 353.21)); styledText(ctx, '> SEVERAL EU\nCOUNTRIES', 480, 560, 30, { k: pop(t - 353.21), fill: '#FFF', shadow: 3 }); }
    person(ctx, 'bw_diamond', 1700, 1000, 220, { k: pop(t - 343.65) }); }
}
function chRule(ctx, t) {   // 356.56–386.4
  if (t < 373.89) { const c = { ...CAMS.world, z: CAMS.world.z * (1 + 0.015 * Math.sin(t * 0.3)) }; bmap(ctx, c, 'wide');
    hi(ctx, c, 'norm', '#E0B43A', 0.9); hi(ctx, c, 'bwa', '#E0B43A', 0.9); hi(ctx, c, 'ven', RED, 0.85, RED); hi(ctx, c, 'gnq', RED, 0.85, RED);
    kinetic(ctx, 'THE REAL RULE ON THE MAP', 120, win(t, 356.67, 361.8), 72);
    const mk = pop(t - 361.86), path = t < 368.4 ? [P(c, 15, 60), P(c, 24.5, -22)] : [P(c, -66, 8), P(c, 10, 1.6)], u = t < 368.4 ? clamp((t - 364.1) / 3.0) : clamp((t - 368.4) / 3.0);
    const mx = lerp(path[0][0], path[1][0], easeIO(u)), my = lerp(path[0][1], path[1][1], easeIO(u)); magnifier(ctx, mx, my, 110, mk);
    chip(ctx, 'A GIANT MAGNIFYING GLASS 🔍', W / 2, 220, win(t, 362.45, 364.0), { size: 36 });
    chip(ctx, 'LEADERS ANSWER TO PEOPLE → RICHER', W / 2, 980 - 100, win(t, 364.12, 368.3), { size: 34, stroke: C.yellow }); if (t > 366.8 && t < 368.4) emo(ctx, '✨', mx, my, 90, 1);
    chip(ctx, 'NOBODY WATCHING → MORE CORRUPTION', W / 2, 980 - 100, win(t, 368.42, 373.7), { size: 34, bg: '#B3121B', stroke: '#FFF' }); if (t > 371.3) { ctx.save(); ctx.strokeStyle = RED; ctx.lineWidth = 6; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(mx + Math.cos(i * 1.3) * 90, my + Math.sin(i * 1.3) * 90); ctx.stroke(); } ctx.restore(); } }
  else { splitSides(ctx, t, 'end'); stamp(ctx, '1969', W / 2, 120, t, 374.09, { size: 90, color: '#7A1F1F', rot: -4, until: 377.7, bg: 'rgba(255,255,255,0.92)' });
    kinetic(ctx, 'ONLY ONE WAS WATCHING', 160, win(t, 377.78, 379.5), 84, -3, '#FFFFFF');
    if (t > 379.4) { const kc = clamp((t - 379.45) / 0.4); dim(ctx, 0.9 * kc); title(ctx, 'OIL… OR NOTHING?', 300, pop(t - 379.55), 110); seal(ctx, 1700, 860, pop(t - 380.2)); chip(ctx, 'SUBSCRIBE FOR MORE MAP MYSTERIES', 640, 900, pop(t - 380.4), { size: 34, stroke: C.yellow }); } }
}

// ------------------------------------------------------------------ storyboard
function scene(ctx, t) {
  if (t < 27.37) chSplit(ctx, t); else if (t < 59.11) chWorld(ctx, t); else if (t < 135.81) chPerez(ctx, t); else if (t < 194.16) chDutch(ctx, t);
  else if (t < 248.17) chFaucet(ctx, t); else if (t < 287.8) chNorway(ctx, t); else if (t < 356.56) chBots(ctx, t); else chRule(ctx, t);
  const lit = t < 59.11 ? 0 : t < 131.15 ? 1 : t < 190.2 ? 2 : t < 241 ? 3 : 0; if (lit) clueRow(ctx, lit);
  for (const tc of [27.37, 59.11, 78.6, 86.89, 101.12, 107.9, 121.01, 135.81, 159.33, 172.2, 194.16, 200.7, 213.11, 231.43, 241.0, 248.17, 263.72, 280.82, 287.8, 316.51, 332.32, 343.54, 356.56, 373.89]) { const d = t - tc; if (d > -0.15 && d < 0.15) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(d) / 0.15; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  flash(ctx, clamp((t - 84.55) / 0.3)); flash(ctx, clamp((t - 288.02) / 0.3)); flash(ctx, clamp((t - 117.53) / 0.3), '#FFD0D0');
}
function clueRow(ctx, lit) { for (let i = 0; i < 3; i++) { const n = i + 1, x = 90 + i * 84, on = n === lit, done = n < lit; ctx.save(); ctx.globalAlpha = done ? 0.45 : 1; ctx.translate(x, 74); ctx.scale(on ? 1.15 : 1, on ? 1.15 : 1); ctx.fillStyle = on ? C.gold : 'rgba(11,13,18,0.85)'; ctx.strokeStyle = C.gold; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 32, 0, 7); ctx.fill(); ctx.stroke();
  setFont(ctx, 'Montserrat', 28); ctx.fillStyle = on ? C.ink : C.gold; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(`#${n}`, 0, 2); ctx.restore(); } }
const QUESTION = 'WOULD YOU RATHER START A COUNTRY WITH OIL OR NOTHING? 👇';
const NOSUBS = new URLSearchParams(location.search).has('nosubs');
function drawText(ctx, t) { if (NOSUBS) return; for (const [t0, t1, txt] of CAPTIONS) { const k = win(t, t0, t1, .2, .14); if (k > 0) styledText(ctx, txt, W / 2, CAPTION.y + 80, CAPTION.size, { k, shadow: CAPTION.shadow, maxW: 1700 }); } }
function vignette(ctx) { const g = ctx.createRadialGradient(W / 2, H * .5, H * .45, W / 2, H * .5, H * 1.0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.4)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function renderAt(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  scene(ctx, t); vignette(ctx); if (t < 379.4) drawText(ctx, t);
  if (t > 379.7) styledText(ctx, QUESTION, W / 2, 620, 58, { k: pop(t - 379.7), fill: C.yellow, stroke: C.goldDark, rot: -2, maxW: 1700 });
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
