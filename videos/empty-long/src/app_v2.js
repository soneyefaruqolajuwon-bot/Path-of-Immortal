
// ================================================================== v2: story beats (Klondike, Coober Pedy, La Rinconada, Fordlândia, Phoenix)
// Reused beats map onto the original storyboard clock (same audio clip ⇒ pure offset); new beats draw their own scenes.
const NB = [ // [beat, start, end, offset to old clock or null for a new scene, clamp]
  [1, 0, 8.53, 0], [2, 8.53, 19.22, 0], [3, 19.22, 34.51, 0], [4, 34.51, 47.45, 0], [5, 47.45, 58.57, null], [6, 58.57, 64.59, -11.12], [7, 64.59, 76.56, -11.12],
  [8, 76.56, 93.66, null], [9, 93.66, 109.13, null], [10, 109.13, 119.3, -29.542], [11, 119.3, 126.55, -29.56], [12, 126.55, 141.87, -29.57], [13, 141.87, 152.12, -29.57, 121.3],
  [14, 152.12, 155.76, null], [15, 155.76, 169.28, null], [16, 169.28, 174.69, null], [17, 174.69, 182.7, -48.27], [18, 182.7, 195.25, -48.28, 145.9], [19, 195.25, 211.11, -43.97],
  [20, 211.11, 225.2, null], [21, 225.2, 234.02, null], [22, 234.02, 242.13, -66.87], [23, 242.13, 258.57, -66.87], [24, 258.57, 272.58, null], [25, 272.58, 288.47, null],
  [26, 288.47, 305.8, -86.05], [27, 305.8, 312.84, null], [28, 312.84, 331.29, null], [29, 331.29, 342.43, -88.79], [30, 342.43, 350.28, null], [31, 350.28, 365.88, null]];
function beatAt(t) { for (const b of NB) if (t < b[2]) return b; return NB[NB.length - 1]; }
function houseIcon(ctx, x, y, s, k, col = '#F4F1EA', roof = '#B5523B') { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.fillRect(-16, -22, 32, 22); ctx.strokeRect(-16, -22, 32, 22);
  ctx.fillStyle = roof; ctx.beginPath(); ctx.moveTo(-20, -22); ctx.lineTo(0, -38); ctx.lineTo(20, -22); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
function thermo(ctx, x, y, h, frac, label, k, col = '#FF4D5E') { if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k); ctx.fillStyle = '#F4F1EA'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(x - 18, y - h, 36, h, 18); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y + 14, 30, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y + 14, 22, 0, 7); ctx.fill(); ctx.fillRect(x - 9, y - h * frac, 18, h * frac + 10); ctx.restore(); styledText(ctx, label, x, y - h - 40, 40, { k, fill: col, stroke: C.ink }); }
function meter(ctx, x, y, w, h, frac, label, k) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k); ctx.fillStyle = 'rgba(11,13,18,0.85)'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.fillRect(x, y - h, w, h); ctx.strokeRect(x, y - h, w, h);
  ctx.fillStyle = frac > 0.6 ? '#5BBF5B' : '#F4A300'; ctx.fillRect(x + 6, y - 6 - (h - 12) * frac, w - 12, (h - 12) * frac); ctx.restore(); styledText(ctx, label, x + w / 2, y - h - 36, 34, { k, fill: '#FFFFFF', stroke: C.ink }); styledText(ctx, `${Math.round(frac * 100)}%`, x + w / 2, y + 40, 40, { k, fill: C.yellow, stroke: C.goldDark }); }
function acUnit(ctx, x, y, s, k, t) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#DDE3E6'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-160, -110, 320, 220, 20); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#9AA6AC'; ctx.beginPath(); ctx.arc(-40, 0, 80, 0, 7); ctx.fill(); ctx.stroke(); ctx.save(); ctx.translate(-40, 0); ctx.rotate(t * 8); ctx.fillStyle = '#5A666C'; for (let i = 0; i < 3; i++) { ctx.rotate(2.094); ctx.beginPath(); ctx.ellipse(0, -38, 16, 36, 0, 0, 7); ctx.fill(); } ctx.restore();
  for (let i = 0; i < 6; i++) { ctx.fillStyle = '#7FD3FF'; ctx.fillRect(70, -80 + i * 28, 70, 10); } ctx.restore(); }
function walkers(ctx, sp, t, k, n = 26) { if (k <= 0) return; for (let i = 0; i < n; i++) { const u = ((t * 0.08 + i / n) % 1) * clamp(k * 1.2); const q = pointAlong(sp, u); ctx.fillStyle = '#FFE7A0'; ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.arc(q[0], q[1], 5, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
const KLON = { sea: [[-122.33, 47.6], [-124.5, 49.5], [-128.5, 52.5], [-132.5, 55.5], [-135.31, 59.45]], land: [[-135.31, 59.45], [-135.2, 60.2], [-135.9, 61.3], [-137.5, 62.6], [-139.43, 64.06]] };
function newScene(ctx, t, b) {
  const n = b[0], k = clamp((t - b[1]) / 0.3) * (t > b[2] - 0.3 ? clamp((b[2] - t) / 0.3) : 1);
  // ---------- 5: let's try to move into the empty 90%
  if (n === 5) { const c = cam(15, 22, 5.6); ctx.save(); ctx.globalAlpha = k; drawMap(ctx, c); night(ctx, 0.55); mapLights(ctx, c, 0.9); ctx.restore();
    [[95, 64], [10, 23], [88, 33], [-62, -5]].forEach(([lo, la], i) => { const [x, y] = P(c, lo, la); emojiDisc(ctx, WALLS[i][1], x, y, 46, pop(t - 53.14 - i * 0.15) * k, WALLS[i][2]); chip(ctx, ['⛏️ TRIED', '🏠 TRIED', '⛏️ TRIED', '🏭 TRIED'][i], x, y + 72, pop(t - 55.86 - i * 0.2) * k, { size: 26, stroke: '#7CFC9A' }); });
    chip(ctx, "LET'S TRY SOMETHING", W / 2, 140, win(t, 47.6, 48.9), { size: 44 }); chip(ctx, 'LEAVE THE CROWDED 10%…', W / 2, 140, win(t, 48.99, 51.0), { size: 44 });
    styledText(ctx, '…MOVE INTO THE EMPTY 90%', W / 2, 140, 72, { k: win(t, 51.07, 53.0), fill: C.yellow, stroke: C.goldDark, rot: -2 });
    if (t > 51.3) { const a = P(c, 10, 48), z = P(c, 95, 62), u = easeIO((t - 51.36) / 1.5); styledText(ctx, '🚚', lerp(a[0], z[0], u), lerp(a[1], z[1], u) - 10, 70, { k: k * (1 - clamp((t - 53.6) / 0.4)), shadow: 0 }); }
    styledText(ctx, '4 WALLS · 4 PLACES TO TRY', W / 2, 140, 66, { k: win(t, 53.14, 55.4), fill: '#FFFFFF', stroke: C.ink, rot: -2 }); chip(ctx, 'PEOPLE HAVE TRIED EVERY SINGLE ONE', W / 2, 140, win(t, 55.45, 58.3), { size: 42 }); }
  // ---------- 8–9: the Klondike gold rush, then the cold wins
  if (n === 8 || n === 9) { const c = cam(-131, 57.0, 16.5, W / 2 + 180, 600); ctx.save(); ctx.globalAlpha = k; drawMap(ctx, c); fillKeyC(ctx, c, 'can', '#C9D7C9', 1, C.coast); fillKeyC(ctx, c, 'usa', C.land, 1, C.coast);
      const frost = n === 9 ? clamp((t - 94.43) / 1.2) : 0; if (frost > 0) fillKeyC(ctx, c, 'can', '#E8F6FB', 0.85 * frost, '#FFFFFF');
      const sea = KLON.sea.map(p => P(c, p[0], p[1])), land = KLON.land.map(p => P(c, p[0], p[1])), rk = n === 8 ? clamp((t - 82.85) / 2.2) : 1;
      const p1 = partial(sea, clamp(rk * 2)), p2 = partial(land, clamp(rk * 2 - 1)); ctx.lineWidth = 6; ctx.setLineDash([14, 10]); ctx.strokeStyle = '#7FD3FF'; if (p1) ctx.stroke(p1); ctx.strokeStyle = n === 9 && t > 97.0 ? '#8A6A4A' : C.gold; if (p2) ctx.stroke(p2); ctx.setLineDash([]);
      if (n === 8 && t > 83.0) walkers(ctx, [...sea, ...land.slice(1)], t, clamp((t - 83.0) / 1.0) * (t < 85.5 ? 1 : 0.4), t < 85.5 ? 40 : 14);
      if (n === 9 && t > 97.0) { ctx.strokeStyle = '#141416'; ctx.lineWidth = 5; land.slice(1).forEach(([x, y], i) => { const kk = clamp((t - 97.05 - i * 0.1) / 0.3); if (kk <= 0) return; ctx.beginPath(); ctx.moveTo(x - 18, y - 10); ctx.lineTo(x - 4, y + 4); ctx.lineTo(x + 6, y - 6); ctx.lineTo(x + 18, y + 10); ctx.stroke(); }); }
      ctx.restore(); wallRow(ctx, t, 1, k);
      const [dx, dy] = P(c, -139.43, 64.06), grow = n === 8 ? easeOut((t - 87.75) / 2.5) : 1 - easeIO((t - 102.54) / 1.6), sink = n === 9 ? clamp((t - 97.9) / 0.8) : 0;
      if (n === 8 && t < 82.6) for (let i = 0; i < 6; i++) { const a = i * 1.05 + t; styledText(ctx, '🪙', dx + Math.cos(a) * 70, dy + Math.sin(a) * 46 - 20, 46, { k: k * pop(t - 77.88 - i * 0.08), shadow: 0 }); }
      if (grow > 0.02) { ctx.save(); ctx.translate(dx, dy); ctx.rotate(0.12 * sink); for (let i = 0; i < 7; i++) houseIcon(ctx, (i - 3) * 30 * (0.5 + grow), 10 + (i % 2) * 14 + 22 * sink, 1.4, clamp(grow * 7 - i)); ctx.restore(); }
      chip(ctx, 'DAWSON CITY', dx, dy + 74, win(t, 88.4, 108.9), { size: 30 }); chip(ctx, 'SEATTLE', ...P(c, -122.33, 46.4), win(t, 82.9, 89.2), { size: 28 }); chip(ctx, 'SKAGWAY', ...P(c, -133.0, 59.0), win(t, 83.6, 89.2), { size: 28 });
      if (n === 8) { stamp(ctx, '1896', 1600, 300, t, 76.78, { size: 100, color: '#C9A227', rot: -6, until: 82.4 }); goldLabel(ctx, 'THE YUKON', ...P(c, -136, 63.0), 56, win(t, 79.66, 82.6));
        styledText(ctx, 'THE BIGGEST GOLD RUSH IN HISTORY', W / 2, 880, 64, { k: win(t, 80.49, 82.7), fill: C.yellow, stroke: C.goldDark, rot: -2 });
        odometer(ctx, t, 83.01, 1.4, 0, 100000, (v, u) => u < 1 ? `${fmt(v)}` : '~100,000 SET OUT', W / 2, 880, 70, { k: t < 85.3 ? 1 : popOut(85.5 - t) });
        styledText(ctx, 'ONLY ~30,000–40,000 MADE IT', W / 2, 880, 64, { k: win(t, 85.5, 87.6), fill: '#FFFFFF', stroke: C.ink, rot: -2 });
        odometer(ctx, t, 89.4, 1.4, 0, 30000, (v, u) => u < 1 ? `DAWSON CITY: ${fmt(v)}` : 'DAWSON CITY: ~30,000', W / 2, 880, 66, { k: t < 93.4 ? 1 : popOut(93.6 - t) });
        person(ctx, 'canada', 1700, 1000, 240, { k: win(t, 84.3, 93.4) }); }
      else { styledText(ctx, 'THEN THE COLD WON', W / 2, 880, 80, { k: win(t, 93.77, 96.2), fill: '#BFE6F5', stroke: '#1E4D5C', rot: -2 });
        chip(ctx, '🧊 PERMAFROST', ...P(c, -128, 63.5), win(t, 96.36, 102.4), { size: 32 }); chip(ctx, 'CRACKED ROADS', W / 2, 880, win(t, 97.05, 97.85), { size: 38 }); chip(ctx, 'SINKING BUILDINGS', W / 2, 880, win(t, 97.9, 98.9), { size: 38 });
        chip(ctx, 'SHORT SUMMERS · BRUTAL WINTERS', W / 2, 880, win(t, 98.97, 101.0), { size: 38 }); chip(ctx, '🌱 ALMOST NOTHING GROWS', W / 2, 880, win(t, 101.09, 102.5), { size: 38 });
        styledText(ctx, 'WITHIN A FEW YEARS… GONE', W / 2, 880, 70, { k: win(t, 102.54, 104.6), fill: '#FF7A59', stroke: C.ink, rot: -2 });
        odometer(ctx, t, 104.9, 1.6, 30000, 1600, (v, u) => u < 1 ? `${fmt(v)}` : 'TODAY: ~1,600 PEOPLE', W / 2, 880, 70, { k: t < 108.8 ? 1 : popOut(109.0 - t) }); } }
  // ---------- 14–16: Coober Pedy — living under the desert
  if (n === 14) { scene(ctx, 121.3); const c = cam(134, -27, 24, W / 2, 580), [x, y] = P(c, 134, -25); ring(ctx, x, y, 80, t, '#FF7A59'); chip(ctx, 'WHAT ABOUT THE MIDDLE?', W / 2, 200, win(t, 152.23, 155.6), { size: 46, stroke: '#FF7A59' }); }
  if (n === 15 || n === 16) {
    if (n === 15 && t < 158.1) { scene(ctx, 121.3); const c = cam(134, -27, 24, W / 2, 580), [x, y] = P(c, 134.75, -29.01); cityIcon(ctx, x, y, 1.3, pop(t - 155.87)); goldLabel(ctx, 'COOBER PEDY', x, y + 50, 56, win(t, 156.05, 158.0)); chip(ctx, 'OPAL-MINING TOWN', x, y + 115, win(t, 157.02, 158.0), { size: 30 }); }
    const kc = n === 15 ? clamp((t - 158.0) / 0.4) : 1;
    if (kc > 0) { ctx.save(); ctx.globalAlpha = kc * (n === 16 ? (t > 174.4 ? clamp((174.69 - t) / 0.3) : 1) : 1);
      const sky = ctx.createLinearGradient(0, 0, 0, 430); sky.addColorStop(0, '#F28C38'); sky.addColorStop(1, '#F6C46B'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, 430);
      ctx.fillStyle = '#C2502E'; ctx.fillRect(0, 430, W, H - 430); ctx.fillStyle = '#9C3F24'; for (let i = 0; i < 6; i++) ctx.fillRect(0, 520 + i * 95, W, 6);
      for (let i = 0; i < 5; i++) { const x = 180 + i * 380; ctx.fillStyle = '#D9B48A'; ctx.beginPath(); ctx.arc(x, 432, 50, Math.PI, 0); ctx.fill(); }
      // dugouts
      const rooms = [[330, 650, 'HOME 🛋️', 163.56], [860, 720, 'CHURCH ⛪', 164.01], [1390, 650, 'HOTEL 🛏️', 164.7]];
      for (const [x, y, lab, t0] of rooms) { const kk = n === 16 ? 1 : pop(t - t0 + 2.0 * 0); const rk = n === 16 ? 1 : clamp((t - 162.44) / 0.6); if (rk <= 0) continue;
        ctx.fillStyle = '#F2D8B0'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(x - 190 * rk, y - 90, 380 * rk, 180, 60); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#7A4A2A'; ctx.fillRect(x - 8, 432, 16, y - 90 - 432); setFont(ctx, 'Montserrat', 40); ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; if ((n === 16) || t > t0) ctx.fillText(lab, x, y); }
      setFont(ctx, 'Montserrat', 120); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('☀️', 1700, 150); ctx.restore();
      thermo(ctx, 140, 380, 230, n === 15 ? clamp((t - 158.7) / 1.5) : 1, '100°F+', kc * win(t, 158.7, 174.4));
      if (n === 15 && t > 166.5) thermo(ctx, 1740, 900, 160, 0.45, '~75°F BELOW', win(t, 166.53, 169.2), '#3FA9E0');
      chip(ctx, 'ABOUT HALF THE TOWN MOVED UNDERGROUND', W / 2, 250, win(t, 161.19, 166.4), { size: 40 }); chip(ctx, 'STAYS COOL ALL YEAR', W / 2, 250, win(t, 166.53, 169.2), { size: 44, stroke: '#3FA9E0' });
      if (n === 16) { styledText(ctx, "YOU DON'T LIVE ON THE DESERT…", W / 2, 250, 70, { k: win(t, 169.39, 172.5), fill: '#FFFFFF', stroke: C.ink, rot: -2 }); styledText(ctx, '…YOU LIVE UNDER IT', W / 2, 250, 84, { k: win(t, 172.55, 174.5), fill: C.yellow, stroke: C.goldDark, rot: -3 }); person(ctx, 'aus_cheer', 600, 760, 170, { k: pop(t - 170.0) }); }
      wallRow(ctx, t, 2, kc); } }
  // ---------- 20–21: La Rinconada — the highest town on Earth
  if (n === 20 || n === 21) { const cA = cam(-71, -15, 18, W / 2, 560), cR = cam(-69.45, -14.63, 70, W / 2, 600), z = n === 20 ? easeIO((t - 213.65) / 1.4) : 1, c = camLerp(cA, cR, z);
    ctx.save(); ctx.globalAlpha = k; drawMap(ctx, c); { const r = rnd(21); for (let i = 0; i < 22; i++) { const lo = -72.5 + r() * 6, la = -18 + r() * 7.5; if (Math.hypot(lo + 69.45, la + 14.63) < 0.9) continue; mountainIcon(ctx, ...P(c, lo, la), 0.9 + z * 0.5, 1); } } ctx.restore(); wallRow(ctx, t, 3, k);
    const [rx, ry] = P(c, -69.45, -14.63); cityIcon(ctx, rx, ry, 1.6, n === 20 ? pop(t - 214.99) : 1, '#C9CCD2');
    if (n === 20) { chip(ctx, 'SOME PEOPLE CLIMB RIGHT UP THE WALL', W / 2, 200, win(t, 211.22, 213.6), { size: 40 }); goldLabel(ctx, 'LA RINCONADA, PERU', rx, ry + 70, 56, win(t, 215.0, 225.0)); chip(ctx, 'THE HIGHEST TOWN ON EARTH', W / 2, 200, win(t, 215.92, 217.5), { size: 44 });
      odometer(ctx, t, 217.65, 1.5, 0, 16700, (v, u) => u < 1 ? `${fmt(v)} FT` : '~16,700 FT (5,100 M)', W / 2, 200, 70, { k: t < 219.5 ? 1 : popOut(219.7 - t) });
      chip(ctx, '⛏️ TENS OF THOUSANDS OF GOLD MINERS', W / 2, 200, win(t, 219.64, 221.6), { size: 40 }); chip(ctx, 'HALF THE OXYGEN OF THE COAST', W / 2, 200, win(t, 222.35, 225.0), { size: 40 });
      meter(ctx, 1640, 820, 110, 380, 1 - 0.5 * clamp((t - 221.69) / 1.6), 'OXYGEN', win(t, 221.4, 225.0)); }
    else { meter(ctx, 1640, 820, 110, 380, 0.5 + 0.03 * Math.sin(t * 5), 'OXYGEN', win(t, 225.2, 233.8));
      chip(ctx, 'NO PROPER ROADS', W / 2, 200, win(t, 225.31, 226.1), { size: 42 }); chip(ctx, '❄️ FREEZING NIGHTS', W / 2, 200, win(t, 226.21, 227.2), { size: 42 }); chip(ctx, '😮‍💨 EVERY BREATH A STRUGGLE', W / 2, 200, win(t, 227.35, 228.7), { size: 42 });
      styledText(ctx, 'THEY STAY FOR ONE REASON…', W / 2, 200, 66, { k: win(t, 228.78, 230.2), fill: '#FFFFFF', stroke: C.ink, rot: -2 }); styledText(ctx, 'GOLD ✨', W / 2, 200, 110, { k: win(t, 230.28, 233.8), fill: C.yellow, stroke: C.goldDark, rot: -3 });
      if (t > 230.3) for (let i = 0; i < 8; i++) { const a = i * 0.8 + t; styledText(ctx, '🪙', rx + Math.cos(a) * 110, ry - 40 + Math.sin(a) * 60, 46, { k: pop(t - 230.3 - i * 0.06) * k, shadow: 0 }); }
      chip(ctx, 'WITHOUT IT, NOBODY WOULD LIVE THIS HIGH', W / 2, 920 - 40, win(t, 230.98, 233.8), { size: 36 }); } }
  // ---------- 24–25: Fordlândia
  if (n === 24 || n === 25) { const cS = cam(-60, -8, 13, W / 2, 560), cF = cam(-55.3, -3.9, 60, W / 2, 600), z = n === 24 ? easeIO((t - 263.13) / 1.2) : 1, c = camLerp(cS, cF, z);
    ctx.save(); ctx.globalAlpha = k; drawMap(ctx, c); fillKeyC(ctx, c, 'amazon', '#2E7D32', 0.75, '#1B4D1F'); ctx.restore(); wallRow(ctx, t, 4, k);
    const [fx, fy] = P(c, -55.5, -3.83), town = n === 24 ? clamp((t - 263.67) / 3.0) : 1, blight = n === 25 ? clamp((t - 274.33) / 3.2) : 0, jungle = n === 25 ? clamp((t - 281.5) / 4.5) : 0;
    if (z > 0.5) { for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const tk = n === 24 ? pop(t - 266.35 - (r * 9 + i) * 0.02) : 1; treeIcon(ctx, fx + 160 + i * 42, fy - 120 + r * 50, 1.3, tk); if (blight > 0) { ctx.save(); ctx.globalAlpha = blight * 0.85; ctx.fillStyle = '#7A5A2A'; ctx.beginPath(); ctx.arc(fx + 160 + i * 42, fy - 120 + r * 50 - 20, 22, 0, 7); ctx.fill(); ctx.restore(); } }
      for (let i = 0; i < 8; i++) houseIcon(ctx, fx - 260 + (i % 4) * 70, fy - 60 + Math.floor(i / 4) * 70, 1.6, clamp(town * 8 - i), '#F4F1EA', '#3C5A99');
      if (town > 0.6 || n === 25) { styledText(ctx, '🏥', fx - 300, fy + 110, 60, { k: n === 24 ? pop(t - 268.39) : 1, shadow: 0 }); styledText(ctx, '⛳', fx - 120, fy + 120, 60, { k: n === 24 ? pop(t - 269.2) : 1, shadow: 0 }); }
      if (jungle > 0) { const r = rnd(3); for (let i = 0; i < 30; i++) treeIcon(ctx, fx - 330 + r() * 360, fy - 110 + r() * 260, 1.5, clamp(jungle * 30 - i)); }
      if (n === 25 && t > 277.5) for (let i = 0; i < 7; i++) styledText(ctx, '🐛', fx + 170 + (i * 53) % 340, fy - 140 + (i * 37) % 120 + Math.sin(t * 6 + i) * 6, 36, { k: win(t, 277.62, 280.5), shadow: 0 }); }
    if (n === 24) { stamp(ctx, '1928', 1600, 300, t, 258.76, { size: 100, color: '#3C5A99', rot: -6, until: 263.0 }); chip(ctx, 'THE RICHEST CAR MAKER IN THE WORLD', W / 2, 200, win(t, 259.7, 263.0), { size: 40 });
      chip(ctx, '🚗 HENRY FORD', W / 2, 200, win(t, 263.13, 266.2), { size: 44 }); chip(ctx, 'RUBBER FOR HIS TIRES', fx + 330, fy + 30, win(t, 266.35, 272.3), { size: 30 });
      chip(ctx, 'HOUSES · A HOSPITAL · EVEN A GOLF COURSE', W / 2, 200, win(t, 267.7, 270.3), { size: 40 }); goldLabel(ctx, 'FORDLÂNDIA', fx - 150, fy + 210, 70, win(t, 270.51, 272.4)); }
    else { styledText(ctx, 'THE JUNGLE HAD OTHER PLANS', W / 2, 200, 70, { k: win(t, 272.69, 274.2), fill: '#7CFC9A', stroke: '#1B4D1F', rot: -2 }); chip(ctx, 'BLIGHT + INSECTS', W / 2, 200, win(t, 276.42, 278.3), { size: 42 });
      stamp(ctx, 'WORKERS RIOT', W / 2, 520, t, 278.74, { size: 80, until: 280.6 }); chip(ctx, 'FORD NEVER EVEN VISITED', W / 2, 200, win(t, 280.74, 282.0), { size: 42 });
      chip(ctx, '💸 MILLIONS OF DOLLARS POURED IN', W / 2, 200, win(t, 283.21, 285.4), { size: 40 }); styledText(ctx, 'SOLD IN 1945 FOR A TINY FRACTION', W / 2, 200, 62, { k: win(t, 285.51, 288.3), fill: C.yellow, stroke: C.goldDark, rot: -2 }); } }
  // ---------- 27–28: the twist — the air conditioner, and Phoenix
  if (n === 27) { cutWorld(ctx, k, 'blueprint', t); WALLS.forEach(([nm, e, col], i) => brickWall(ctx, 330 + i * 420, 860, 220, 140, k * 0.8, col, clamp((t - 308.52) / 0.6)));
    styledText(ctx, 'THE TWIST', W / 2, 160, 100, { k: win(t, 306.09, 307.2), fill: C.yellow, stroke: C.goldDark, rot: -3 }); chip(ctx, 'ONE MACHINE BROKE MORE WALLS THAN ANY GOLD RUSH', W / 2, 160, win(t, 307.28, 310.5), { size: 38 });
    acUnit(ctx, W / 2, 470, 1.2, pop(t - 309.6) * k, t); styledText(ctx, 'THE AIR CONDITIONER', W / 2, 160, 84, { k: win(t, 310.68, 312.6), fill: '#7FD3FF', stroke: C.ink, rot: -2 }); }
  if (n === 28) { const c = cam(-112.5, 34.5, 34, W / 2, 600); ctx.save(); ctx.globalAlpha = k; drawMap(ctx, c); fillKeyC(ctx, c, 'usa', mixCol(C.land, '#E3A85B', 0.5), 1, C.coast); ctx.restore();
    const [px, py] = P(c, -112.07, 33.45), g = easeOut((t - 316.44) / 2.2); cityIcon(ctx, px, py, 1.0 + 2.2 * g, pop(t - 313.81)); goldLabel(ctx, 'PHOENIX, ARIZONA', px, py + 60, 56, win(t, 313.81, 331.0));
    odometer(ctx, t, 314.82, 0.8, 0, 100000, (v, u) => u < 1 ? `1950: ${fmt(v)}` : '1950: ~100,000 PEOPLE', W / 2, 200, 66, { k: t < 316.2 ? 1 : popOut(316.4 - t) });
    odometer(ctx, t, 316.6, 1.8, 100000, 5000000, (v, u) => u < 1 ? `TODAY: ${fmt(v)}` : 'TODAY: ~5,000,000 (METRO)', W / 2, 200, 66, { k: t < 319.0 ? 1 : popOut(319.2 - t) });
    thermo(ctx, 1700, 800, 280, clamp((t - 319.88) / 1.4) * 0.95, '110°F+', win(t, 319.6, 322.0));
    acUnit(ctx, 330, 420, 0.55, win(t, 322.19, 324.2), t); chip(ctx, '❄️ AIR CONDITIONING + 🚰 GIANT PIPELINES', W / 2, 200, win(t, 322.19, 324.2), { size: 38 });
    [['KLONDIKE', 324.63], ['COOBER PEDY', 325.34], ['HENRY FORD', 326.14]].forEach(([s, t0], i) => { const x = 560 + i * 400, kk = win(t, t0, 327.8); chip(ctx, s, x, 880 - 60, kk, { size: 34 }); redX(ctx, x, 880 - 60, 70, clamp((t - t0 - 0.3) / 0.3) * kk); });
    styledText(ctx, 'AN EMPTY PLACE THAT FEELS LIVABLE ✓', W / 2, 200, 60, { k: win(t, 327.95, 331.0), fill: '#7CFC9A', stroke: C.ink, rot: -2 }); }
  // ---------- 30–31: the walls still stand; where would you build?
  if (n === 30 || n === 31) { starfield(ctx, t); globe(ctx, t, { l0: lerp(-20, 50, clamp((t - 342.43) / 22)), p0: 18, k: clamp((t - 342.43) / 0.4), lights: 1 });
    if (n === 30) { styledText(ctx, 'WE THINK WE CONQUERED THE PLANET', W / 2, 110, 60, { k: win(t, 342.54, 344.3), fill: '#FFFFFF', stroke: C.ink, rot: -2 }); styledText(ctx, '8 BILLION OF US · ON 1/10 OF IT', W / 2, 110, 66, { k: win(t, 344.57, 347.4), fill: C.yellow, stroke: C.goldDark, rot: -2 });
      styledText(ctx, '…AND THE WALLS ARE STILL STANDING', W / 2, 110, 60, { k: win(t, 347.52, 350.1), fill: '#FFFFFF', stroke: C.ink, rot: -2 }); [[640, 330], [1280, 330], [600, 820], [1320, 820]].forEach(([x, y], i) => brickWall(ctx, x, y, 140, 90, pop(t - 347.65 - i * 0.12), WALLS[i][2])); }
    else { dim(ctx, 0.6 * clamp((t - 350.28) / 0.4)); styledText(ctx, 'WHERE WOULD YOU BUILD?', W / 2, 140, 84, { k: win(t, 350.39, 365.8), fill: C.yellow, stroke: C.goldDark, rot: -2 });
      [['ICE', 'THE GOLD RUSH', '🪙', 351.84], ['DESERT', 'THE UNDERGROUND TOWN', '🏠', 353.38], ['MOUNTAINS', 'WHERE THE AIR RUNS OUT', '😮‍💨', 355.36], ['JUNGLE', 'THE TOWN THAT BEAT FORD', '🌿', 357.06]].forEach(([a, s, e, t0], i) => {
        const x = 300 + i * 440, kk = pop(t - t0); emojiDisc(ctx, e, x, 400, 90, kk, WALLS[i][2]); styledText(ctx, a, x, 540, 44, { k: kk, fill: WALLS[i][2], stroke: C.ink }); styledText(ctx, s, x, 600, 28, { k: kk, fill: '#FFFFFF', stroke: C.ink, maxW: 400 }); });
      if (t > 359.8) { chip(ctx, '🔔 SUBSCRIBE FOR MORE MAP STORIES', W / 2, 900, pop(t - 360.2), { size: 40, bg: '#E62117', fill: '#FFFFFF', stroke: '#7A0C08' }); seal(ctx, 1720, 900, pop(t - 360.6)); } } }
  if (n === 5 || n === 8) flash(ctx, clamp((t - b[1]) / 0.35));
}
const QUESTION2 = 'WHERE WOULD YOU BUILD: ICE, DESERT, MOUNTAINS, OR JUNGLE? 👇';
function renderAt(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  const b = beatAt(t);
  if (b[3] === null) newScene(ctx, t, b); else { let to = t + b[3]; if (b[4] !== undefined) to = Math.min(to, b[4]); scene(ctx, to); }
  vignette(ctx); if (t < 359.8) drawText(ctx, t);
  if (t > 358.4) { const y = t < 359.8 ? 760 : lerp(760, 740, easeIO((t - 359.8) / 0.5)); styledText(ctx, QUESTION2, W / 2, y, 52, { k: pop(t - 358.4), fill: C.yellow, stroke: C.goldDark, rot: -2, maxW: 1800 }); }
  ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = ctx.createPattern(NOISE_FINE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
}
