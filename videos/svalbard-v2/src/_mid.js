// ================================================================== chapters (v2: one deal, followed from no-man's-land to the sea)
const WS = 'rgba(255,255,255,0.95)';
const SVC = ctr(10.6, 5.6, 92, 960, 470, NORTHUP);
function sign(ctx, x, y, s, k, text, col = '#1F5E3A') {   // a road sign on a post
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#5A5A5A'; ctx.fillRect(-8, -40, 16, 220); setFont(ctx, 'Montserrat', 54); const w = ctx.measureText(text).width + 80;
  ctx.fillStyle = col; ctx.strokeStyle = '#FFF'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-w / 2, -130, w, 110, 14); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, -73); ctx.restore(); }
function booth(ctx, x, y, s, k) {   // an empty passport booth
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#C9D3DA'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.fillRect(-150, -260, 300, 260); ctx.strokeRect(-150, -260, 300, 260);
  ctx.fillStyle = '#BFE6F5'; ctx.fillRect(-120, -230, 240, 110); ctx.strokeRect(-120, -230, 240, 110); ctx.fillStyle = '#1F3C88'; ctx.fillRect(-150, -320, 300, 60); ctx.strokeRect(-150, -320, 300, 60);
  setFont(ctx, 'Montserrat', 30); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PASSPORTS', 0, -290); ctx.restore(); }
function ch1(ctx, t) {   // 0–13.41 a plane lands; nobody asks for a visa
  snowLand(ctx, t); ctx.fillStyle = '#5E666C'; ctx.fillRect(0, 700, W, 70); ctx.fillStyle = '#FFF'; for (let x = 0; x < W; x += 160) ctx.fillRect(x + 40, 730, 80, 10);
  const u = clamp((t - 0.1) / 2.6), px = lerp(150, 1300, easeOut(u)), py = lerp(300, 650, easeOut(Math.min(1, u * 1.15)));
  plane(ctx, px, py, 1.25, 1, lerp(0.16, 0, clamp(u * 1.3)));
  odometer(ctx, t, 0.87, 1.0, 0, 800, (v, uu) => uu < 1 ? Math.round(v) + ' MILES' : '800 MILES', 960, 130, 64, { k: popOut(4.9 - t) });
  if (t > 1.9 && t < 4.9) { chip(ctx, 'FROM THE NORTH POLE', 960, 215, pop(t - 2.0), { size: 30 }); styledText(ctx, '(1,300 KM)', 960, 275, 28, { k: pop(t - 2.3), shadow: 2 }); }
  booth(ctx, 300, 760, 0.9, pop(t - 4.9)); if (t > 5.0) { emo(ctx, '🪑', 300, 690, 60, pop(t - 5.18)); chip(ctx, 'NOBODY THERE', 300, 820, pop(t - 5.53), { size: 24 }); }
  const walkers = [['us_biz', 3.0], ['ca', 3.3], ['dk', 3.6], ['prk', 3.9]];
  walkers.forEach(([nm, t0], i) => { if (t < t0) return; const x = lerp(1250, 620 + i * 240, easeOut(clamp((t - t0) / 1.6))) + Math.max(0, t - 6) * 18; person(ctx, nm, x, 900, 180, { k: pop(t - t0), flip: true, sq: 0.03 * Math.sin(t * 9 + i) }); if (t > t0 + 0.8) emo(ctx, '🧳', x + 75, 900, 50, 1); });
  stamp(ctx, 'NO VISA', 1080, 230, t, 6.0, { size: 74, rot: -6, bg: WS, color: '#1E9E57', until: 8.4 });
  stamp(ctx, 'NO WORK PERMIT', 1400, 360, t, 7.57, { size: 60, rot: 5, bg: WS, color: '#1E9E57', until: 8.4 });
  if (t > 8.4) { kinetic(ctx, 'ANY COUNTRY ON EARTH 🌍', 160, pop(t - 8.59), 84); SIGN.slice(0, 12).forEach((iso, i) => rectFlag(ctx, iso, 380 + i * 105, 300, 80, pop(t - 9.13 - i * 0.04), Math.sin(i * 5) * 0.06)); }
  if (t > 10.8) { panel(ctx, 960, 470, 1100, 110, pop(t - 10.95), 'rgba(30,158,87,0.95)', '#FFF'); txt(ctx, t < 12.0 ? 'PAY YOUR OWN WAY…' : 'PAY YOUR OWN WAY → YOU CAN STAY', 960, 472, 44, pop(t - 10.95)); }
}
function ch2(ctx, t) {   // 13.41–22.06 this is Svalbard: size, halfway, Norway owns it
  const c = pmPath(ctr(14, 9, 24, 960, 560, NORTHUP), ctr(6, 2, 22, 960, 560, NORTHUP), t, 13.5, 1.6); polarMap(ctx, c, { detail: c.s > 18 ? 'barents' : null, ice: clamp((t - 17.3) / 0.6) * 0.6, hl: { svalbard: clamp((t - 13.97) / 0.3), nor: clamp((t - 18.12) / 0.3) * popOut(20.4 - t, 0.4) } });
  const [sx, sy] = ml(c, 17, 78.6), [nx, ny] = ml(c, 18.9, 69.6), [px, py] = mp(c, 0, 0);
  if (t > 13.9) { ring(ctx, sx, sy, 90, t, C.yellow); chip(ctx, 'SVALBARD', sx + 230, sy, pop(t - 13.97), { size: 40, stroke: C.yellow }); }
  if (t > 15.1) chip(ctx, 'FROZEN ISLANDS', sx + 230, sy + 60, pop(t - 15.21) * popOut(17.4 - t), { size: 26 });
  if (t > 16.1) { panel(ctx, 1560, 560, 520, 300, pop(t - 16.21)); txt(ctx, '≈ WEST VIRGINIA', 1560, 480, 40, pop(t - 16.61), C.yellow); odometer(ctx, t, 16.61, 0.8, 0, 23600, (v, u) => (u < 1 ? Math.round(v / 100) * 100 : 23600).toLocaleString('en-US') + ' SQ MI', 1560, 570, 52); txt(ctx, '(61,000 KM²)', 1560, 650, 28, pop(t - 17.3)); }
  if (t > 17.5) { lineTo2(ctx, [[nx, ny], [sx, sy], [px, py]], clamp((t - 17.53) / 1.4), C.yellow, 6, [14, 10]); northPole(ctx, px, py + 4, 120, pop(t - 18.78)); chip(ctx, 'NORWAY', nx + 110, ny + 20, pop(t - 18.12), { size: 28 }); chip(ctx, 'NORTH POLE', px, py - 170, pop(t - 18.78), { size: 28 }); chip(ctx, 'HALFWAY', sx - 220, sy + 10, pop(t - 17.53), { size: 26, stroke: C.yellow }); }
  if (t > 19.5) { person(ctx, 'no', 300, 960, 210, { k: pop(t - 19.63), sq: 0.015 * Math.sin(t * 5) }); rectFlag(ctx, 'nor', sx, sy, 90, pop(t - 19.98), -0.05); }
  stamp(ctx, 'EVERY MAP AGREES', 1500, 860, t, 20.64, { size: 58, rot: -4, bg: WS, color: '#BA0C2F' });
}
function ch3(ctx, t) {   // 22.06–31.05 and yet: 40+ countries, Russia's town, North Korea
  parchment(ctx, t, 1); kinetic(ctx, 'AND YET…', 150, pop(t - 22.17) * popOut(22.9 - t), 100);
  if (t > 22.85) { odometer(ctx, t, 23.0, 0.7, 0, 40, (v, u) => (u < 1 ? Math.round(v) : '40+') + ' COUNTRIES', 600, 150, 76); SIGN.forEach((iso, i) => rectFlag(ctx, iso, 280 + (i % 8) * 92, 280 + Math.floor(i / 8) * 74, 76, pop(t - 23.15 - i * 0.04), Math.sin(i * 7) * 0.06)); chip(ctx, 'THE LEGAL RIGHT TO…', 600, 540, pop(t - 24.19), { size: 30, stroke: C.yellow }); }
  [['🏠', 24.84, 'LIVE'], ['💼', 25.45, 'WORK'], ['🐟', 25.93, 'FISH'], ['⛏️', 26.5, 'MINE']].forEach(([e, t0, lab], i) => { emo(ctx, e, 300 + i * 200, 680, 90, pop(t - t0)); chip(ctx, lab, 300 + i * 200, 770, pop(t - t0 - 0.05), { size: 26 }); });
  if (t > 27.3) { person(ctx, 'ru_miner', 1310, 940, 240, { k: pop(t - 27.44), sq: 0.015 * Math.sin(t * 5) }); chip(ctx, 'ITS OWN COAL TOWN', 1310, 420, pop(t - 28.17), { size: 28, bg: '#0039A6', stroke: '#FFF' }); }
  if (t > 29.0) { person(ctx, 'prk', 1660, 940, 240, { k: pop(t - 29.14), sq: 0.015 * Math.sin(t * 5 + 1) }); chip(ctx, 'NORTH KOREA SIGNED UP', 1660, 340, pop(t - 29.86), { size: 26, bg: '#024FA2', stroke: '#FFF' }); emo(ctx, '😮', 1800, 480, 70, pop(t - 30.21)); }
}
function ch4(ctx, t) {   // 31.05–42.82 one deal, one condition; the story ahead
  const c = ctr(10.6, 5.6, 70, 960, 520, NORTHUP); polarMap(ctx, c, { detail: 'barents', hl: { svalbard: 1 } }); const [sx, sy] = ml(c, 17, 78.6);
  SIGN.forEach((iso, i) => { const a = i / SIGN.length * Math.PI * 2 - Math.PI / 2, r = 330 + (i % 2) * 40; rectFlag(ctx, iso, sx + Math.cos(a) * r * 1.35, sy + Math.sin(a) * r, 60, pop(t - 31.2 - i * 0.03) * popOut(36.0 - t), 0); });
  if (t > 31.9 && t < 36.0) { scrollDoc(ctx, 1650, 560, 1.0, pop(t - 32.25), 'ONE DEAL', { rot: -3 }); chip(ctx, 'PARIS · 100 YEARS AGO', 960, 120, pop(t - 33.01), { size: 34 }); stamp(ctx, 'ONE CONDITION', 960, 880, t, 34.59, { size: 62, rot: -4, bg: WS, color: '#BA0C2F' }); }
  if (t > 36.0) { dim(ctx, 0.55 * clamp((t - 36.0) / 0.3)); kinetic(ctx, 'THE STORY OF THAT DEAL', 170, pop(t - 36.16), 80);
    [['📜', 'THE DEAL', 37.38], ['🏘️', 'THE STRANGEST TOWN', 39.02], ['🌊', 'TESTED AT SEA', 41.48]].forEach(([e, lab, t0], i) => { const x = 380 + i * 580; if (i) sarrow(ctx, x - 360, 560, x - 230, 560, clamp((t - t0 + 0.3) / 0.4), C.gold, 8); panel(ctx, x, 560, 440, 260, pop(t - t0)); emo(ctx, e, x, 520, 110, pop(t - t0)); txt(ctx, lab, x, 640, 30, pop(t - t0), C.yellow); }); }
}
function ch5(ctx, t) {   // 42.82–54.55 nobody's land: whalers, hunters, miners, no laws
  parchment(ctx, t, 1); const c = ctr(10.2, 5.3, 150, 560, 560, NORTHUP); ctx.save(); ctx.beginPath(); ctx.arc(560, 560, 400, 0, 7); ctx.clip(); polarMap(ctx, c, { detail: 'sval' }); ctx.fillStyle = 'rgba(160,110,40,0.35)'; ctx.fillRect(0, 0, W, H); ctx.restore(); ctx.strokeStyle = '#5A3A1E'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(560, 560, 400, 0, 7); ctx.stroke();
  chip(ctx, 'FOR CENTURIES…', 960, 110, win(t, 45.1, 47.5), { size: 34 });
  stamp(ctx, "NOBODY'S LAND", 560, 560, t, 44.17, { size: 64, rot: -8, bg: WS, color: '#5A3A1E' });
  [['nld', 47.6, 'DUTCH WHALERS'], ['gbr', 48.01, 'ENGLISH WHALERS']].forEach(([iso, t0, lab], i) => { shipSide(ctx, 1200 + i * 380, 330, 0.7, pop(t - t0), { kind: 'sail' }); rectFlag(ctx, iso, 1200 + i * 380, 170, 70, pop(t - t0)); chip(ctx, lab, 1200 + i * 380, 410, pop(t - t0 - 0.05), { size: 24 }); });
  emo(ctx, '🦊', 1200, 560, 80, pop(t - 49.55)); chip(ctx, 'HUNTERS', 1200, 640, pop(t - 49.6), { size: 24 }); emo(ctx, '⛏️', 1580, 560, 80, pop(t - 50.3)); chip(ctx, 'MINERS FROM EVERYWHERE', 1580, 640, pop(t - 50.4), { size: 24 });
  [['👮', 51.85], ['⚖️', 52.5], ['📜', 53.28]].forEach(([e, t0], i) => iconX(ctx, e, 1160 + i * 220, 790, 90, pop(t - t0), pop(t - t0 - 0.2)));
  if (t > 51.6) chip(ctx, 'NO POLICE · NO COURTS · NO LAWS', 1380, 900, pop(t - 51.7), { size: 28, stroke: C.red });
}
function ch6(ctx, t) {   // 54.55–67.41 the American, "Longyear City" (modest), renamed Longyearbyen
  snowLand(ctx, t); houses(ctx, t, 820, 1, { x0: 1300, dx: 220, cols: ['#C8102E', '#F2B830', '#2E86C1'] });
  stamp(ctx, 'AN AMERICAN 🇺🇸', 960, 150, t, 55.65, { size: 60, rot: -4, bg: WS, color: '#1F3C88', until: 58.7 });
  person(ctx, 'us_biz', 460, 1000, 320, { k: pop(t - 56.4), sq: 0.015 * Math.sin(t * 5) }); chip(ctx, 'JOHN MUNRO LONGYEAR', 460, 400, pop(t - 56.69), { size: 30, stroke: C.yellow }); chip(ctx, 'BUSINESSMAN FROM MICHIGAN', 460, 460, pop(t - 58.32), { size: 24 });
  if (t > 58.8) { emo(ctx, '⛏️', 760, 560, 80, pop(t - 59.18)); stamp(ctx, '1906', 960, 170, t, 60.0, { size: 80, rot: -6, bg: WS, color: '#1F3C88', until: 61.6 }); }
  const re = clamp((t - 64.6) / 0.35); if (t > 61.5) { sign(ctx, 1000, 700, 1.0, pop(t - 61.73) * (1 - re) + (re > 0 ? 0 : 0), 'LONGYEAR CITY', '#1F3C88'); if (re > 0) sign(ctx, 1000, 700, 1.0, re, 'LONGYEARBYEN', '#1F5E3A'); }
  if (t > 62.6 && t < 64.4) { emo(ctx, '😏', 600, 560, 90, pop(t - 62.8)); stamp(ctx, 'MODEST.', 1380, 250, t, 62.8, { size: 70, rot: -6, bg: WS, color: '#5A3A1E' }); }
  if (t > 63.4) { rectFlag(ctx, 'nor', 1000, 380, 100, pop(t - 63.54) * (t > 64.4 ? 1 : 1)); if (t < 65.2) chip(ctx, 'NORWAY RENAMES IT', 1000, 300, pop(t - 63.86), { size: 28 }); }
  if (t > 65.2) chip(ctx, '"BYEN" = "THE TOWN" → LONGYEAR TOWN', 1000, 300, pop(t - 65.42), { size: 30, stroke: C.yellow });
}
function ch7(ctx, t) {   // 67.41–82.46 nervous powers; Paris 1920; Norway gets it on one condition
  if (t < 72.0) { darkBg(ctx, '#2A2418', '#4A3B22'); emo(ctx, '⛏️', 560, 420, 140, pop(t - 68.04)); iconX(ctx, '⚖️', 900, 420, 120, pop(t - 68.65), pop(t - 68.9)); chip(ctx, 'COAL + NO LAWS', 730, 560, pop(t - 68.77), { size: 32 });
    ['gbr', 'fra2', 'usa', 'ita', 'jpn'].forEach((iso, i) => rectFlag(ctx, iso, 1180 + (i % 3) * 170, 360 + Math.floor(i / 3) * 140, 120, pop(t - 69.45 - i * 0.08)));
    if (t > 70.2) { emo(ctx, '😬', 1520, 700, 110, pop(t - 70.3)); chip(ctx, 'NERVOUS POWERS', 1350, 820, pop(t - 70.3), { size: 30, stroke: C.yellow }); } if (t > 71.0) chip(ctx, 'AFTER WORLD WAR ONE', 960, 140, pop(t - 71.13), { size: 36 }); return; }
  parchment(ctx, t, 1); eiffel(ctx, 1700, 760, 1.2, pop(t - 72.41)); chip(ctx, 'PARIS', 1700, 830, pop(t - 72.41), { size: 30 });
  stamp(ctx, '1920', 1300, 150, t, 72.95, { size: 90, rot: -6, bg: WS, color: '#BA0C2F' }); scrollDoc(ctx, 520, 470, 1.5, pop(t - 74.08), 'SVALBARD TREATY', { rot: -3 });
  if (t > 74.6) { person(ctx, 'no', 1050, 1000, 250, { k: pop(t - 74.73), sq: 0.015 * Math.sin(t * 5) }); chip(ctx, 'NORWAY GETS SVALBARD', 1050, 420, pop(t - 75.07) * popOut(77.1 - t), { size: 28 }); }
  stamp(ctx, 'ON ONE CONDITION', 1250, 330, t, 76.1, { size: 60, rot: -4, bg: WS, until: 77.1 });
  if (t > 77.1) { SIGN.slice(0, 14).forEach((iso, i) => rectFlag(ctx, iso, 260 + (i % 7) * 100, 790 + Math.floor(i / 7) * 80, 76, pop(t - 77.24 - i * 0.04))); chip(ctx, 'EVERY COUNTRY THAT SIGNS…', 1100, 300, pop(t - 77.24), { size: 30 }); chip(ctx, '= SAME RIGHTS AS NORWEGIANS', 1100, 370, pop(t - 78.58), { size: 30, stroke: C.yellow }); }
  [['🏠', 79.85, 'LIVE'], ['🐟', 80.27, 'FISH'], ['🎯', 80.69, 'HUNT'], ['⛏️', 81.2, 'MINE']].forEach(([e, t0, lab], i) => { emo(ctx, e, 1150 + i * 130, 520, 80, pop(t - t0)); chip(ctx, lab, 1150 + i * 130, 600, pop(t - t0 - 0.05), { size: 22 }); });
}
function ch8(ctx, t) {   // 82.46–91.75 callback to the plane: the rules don't apply
  if (t < 85.8) { snowLand(ctx, t); ctx.fillStyle = '#5E666C'; ctx.fillRect(0, 700, W, 70); plane(ctx, 1300, 650, 1.25, 1, 0); booth(ctx, 300, 760, 0.9, 1); chip(ctx, 'REMEMBER THE PLANE?', 960, 150, pop(t - 84.0), { size: 40, stroke: C.yellow }); return; }
  darkBg(ctx, '#0B1A24', '#16303B'); kinetic(ctx, 'NORMAL RULES DON\'T APPLY', 120, pop(t - 86.02), 72);
  panel(ctx, 520, 540, 760, 480, pop(t - 86.42)); panel(ctx, 1400, 540, 760, 480, pop(t - 88.07), 'rgba(11,13,18,0.85)', C.yellow);
  txt(ctx, 'MAINLAND NORWAY', 520, 360, 40, pop(t - 86.42)); rectFlag(ctx, 'nor', 520, 460, 100, pop(t - 86.6)); [['VISA', 86.77], ['PERMIT', 87.29]].forEach(([lab, t0], i) => chip(ctx, `${lab} NEEDED`, 520, 580 + i * 80, pop(t - t0), { size: 32 }));
  txt(ctx, 'SVALBARD', 1400, 360, 40, pop(t - 88.07), C.yellow); [['NO VISA ❌', 88.83], ['NO PERMIT ❌', 89.44], ['ANY NATIONALITY 🌍', 90.11]].forEach(([lab, t0], i) => chip(ctx, lab, 1400, 480 + i * 85, pop(t - t0), { size: 32 }));
}
function ch9(ctx, t) {   // 91.75–104.32 the catch: every flight changes planes in Schengen Norway
  const c = ctr(...pj(17, 70), 26, 960, 560, NORTHUP); polarMap(ctx, c, { detail: 'barents', hl: { nor: clamp((t - 95.0) / 0.4), svalbard: 0.6 } });
  kinetic(ctx, 'ONE CATCH', 150, pop(t - 92.12) * popOut(93.0 - t), 96);
  const os = ml(c, 10.75, 59.91), tr = ml(c, 18.95, 69.65), ly = ml(c, 15.63, 78.22);
  if (t > 93.0) { const [x, y] = lineTo2(ctx, [os, tr, ly], clamp((t - 93.22) / 2.0), '#FFFFFF', 6, [14, 10]); plane(ctx, x, y, 0.28, 1, -1.3); chip(ctx, 'OSLO / TROMSØ', os[0] + 180, os[1], pop(t - 93.9), { size: 26 }); chip(ctx, 'LONGYEARBYEN', ly[0] - 200, ly[1], pop(t - 93.4), { size: 26 }); }
  if (t > 95.8) { const [nx, ny] = ml(c, 13, 64.5); rectFlag(ctx, 'eu', nx - 240, ny, 110, pop(t - 96.13)); chip(ctx, 'SCHENGEN ZONE', nx - 240, ny + 80, pop(t - 96.41), { size: 28, bg: '#003399', stroke: '#FFCC00' }); chip(ctx, 'SVALBARD: NOT SCHENGEN', ly[0] - 200, ly[1] + 60, pop(t - 96.8), { size: 22 }); }
  if (t > 97.4) { panel(ctx, 1520, 330, 600, 280, pop(t - 97.66)); emo(ctx, '🛂', 1285, 330, 110, pop(t - 97.66)); txt(ctx, 'SCHENGEN VISA?', 1615, 280, 36, pop(t - 98.32), C.yellow); txt(ctx, 'JUST TO CHANGE PLANES', 1615, 350, 26, pop(t - 99.79)); }
  if (t > 101.0) { chip(ctx, 'THE ISLAND: OPEN ✅', 1520, 620, pop(t - 101.23), { size: 32, stroke: '#1E9E57' }); chip(ctx, 'THE ROAD THERE: NOT ALWAYS ⚠️', 1520, 700, pop(t - 102.28), { size: 32, stroke: C.yellow }); }
}
function ch10(ctx, t) {   // 104.32–115.82 Longyearbyen: dozens of languages, Thais and Swedes, polar bears, rifles
  snowLand(ctx, t); houses(ctx, t, 740, i => pop(t - 104.6 - i * 0.07));
  chip(ctx, 'LONGYEARBYEN', 960, 150, pop(t - 105.93), { size: 48, stroke: C.yellow });
  if (t > 106.7 && t < 111.5) { ['Hej!', 'สวัสดี', 'Hei!', 'Hello!', 'Привет!', 'Kumusta!'].forEach((s, i) => bubble(ctx, 260 + i * 280, 300 + (i % 2) * 60, s, 30, [0, 60], pop(t - 106.92 - i * 0.1))); }
  if (t > 108.0 && t < 111.6) { rectFlag(ctx, 'nor', 660, 820, 110, pop(t - 108.45)); chip(ctx, 'NORWEGIANS', 660, 895, pop(t - 108.45), { size: 22 }); rectFlag(ctx, 'tha', 960, 820, 110, pop(t - 110.08)); chip(ctx, 'THAIS', 960, 895, pop(t - 110.08), { size: 22 }); rectFlag(ctx, 'swe', 1260, 820, 110, pop(t - 110.67)); chip(ctx, 'SWEDES', 1260, 895, pop(t - 110.67), { size: 22 }); }
  if (t > 111.5) { const bx = lerp(W + 150, 1480, easeOut(clamp((t - 111.6) / 1.2))); emo(ctx, '🐻‍❄️', bx, 640 + Math.sin(t * 6) * 4, 150, 1); bearSign(ctx, 260, 760, 1, pop(t - 111.8)); }
  if (t > 113.4) { rifle(ctx, 1000, 330, 1.3, pop(t - 113.9)); chip(ctx, 'CARRY A RIFLE WHEN YOU LEAVE', 1000, 450, pop(t - 114.0), { size: 28, stroke: C.yellow }); }
}
function ch11(ctx, t) {   // 115.82–132.13 house rules: no cats, no burials, so: move here yes, stay forever no
  snowLand(ctx, t, { snow: true }); panel(ctx, 960, 480, 1500, 640, pop(t - 115.95), 'rgba(250,246,233,0.97)', '#5A3A1E');
  txt(ctx, 'HOUSE RULES', 960, 220, 56, pop(t - 116.59), '#5A3A1E', 'Playfair');
  if (t > 117.4) { iconX(ctx, '🐈', 420, 400, 120, pop(t - 117.59), pop(t - 118.05)); txt(ctx, 'CATS: BANNED', 420, 500, 30, pop(t - 118.05), '#BA0C2F'); emo(ctx, '🐦', 420, 580, 70, pop(t - 119.04)); txt(ctx, 'TO PROTECT THE BIRDS', 420, 650, 22, pop(t - 119.28), '#333'); }
  if (t > 120.0) { iconX(ctx, '🪦', 960, 400, 120, pop(t - 120.33), pop(t - 120.63)); txt(ctx, 'NO BURIALS', 960, 500, 30, pop(t - 120.63), '#BA0C2F'); txt(ctx, 'SINCE THE 1950s', 960, 545, 24, pop(t - 121.59), '#333'); emo(ctx, '🧊', 960, 610, 60, pop(t - 122.94)); txt(ctx, "PERMAFROST: BODIES DON'T DECAY", 960, 670, 22, pop(t - 123.58), '#333'); }
  if (t > 124.8) { emo(ctx, '✈️', 1500, 400, 120, pop(t - 125.12)); txt(ctx, 'SERIOUSLY ILL?', 1500, 500, 30, pop(t - 125.25), '#1F3C88'); txt(ctx, 'FLOWN TO THE MAINLAND', 1500, 545, 22, pop(t - 126.26), '#333'); }
  if (t > 127.2) { dim(ctx, 0.45 * clamp((t - 127.3) / 0.3)); chip(ctx, 'MOVE HERE? ✅', 960, 820, pop(t - 128.34), { size: 40, stroke: '#1E9E57' }); stamp(ctx, 'STAY FOREVER? ❌', 960, 400, t, 129.93, { size: 70, rot: -5, bg: WS, color: '#BA0C2F' }); }
}
function ch12(ctx, t) {   // 132.13–148.64 money: taxes stay on Svalbard; 0% sales tax; 8% vs 22%
  if (t < 140.0) { darkBg(ctx); kinetic(ctx, 'THE DEAL SHAPED MONEY', 140, pop(t - 132.31), 76); scrollDoc(ctx, 560, 520, 1.1, pop(t - 133.99), 'THE TREATY', { rot: -3 });
    chip(ctx, 'TAXES RAISED ON SVALBARD…', 1340, 380, pop(t - 134.55), { size: 30 }); chip(ctx, '…ARE SPENT ON SVALBARD', 1340, 450, pop(t - 136.4), { size: 30, stroke: C.yellow });
    if (t > 137.6) { iconX(ctx, '🏛️', 1340, 620, 100, pop(t - 137.79), pop(t - 138.23)); chip(ctx, 'NOT IN OSLO', 1340, 720, pop(t - 138.23), { size: 26 }); }
    if (t > 138.9) stamp(ctx, 'KEPT LOW', 560, 860, t, 139.41, { size: 60, rot: -5, bg: WS, color: '#1E9E57' }); return; }
  if (t < 144.85) { snowLand(ctx, t, { snow: false }); emo(ctx, '🛒', 300, 470, 110, pop(t - 140.22)); chip(ctx, 'BUY SOMETHING IN LONGYEARBYEN', 960, 120, pop(t - 140.35), { size: 32 });
    const rc = (x, lab, t0) => { const k = pop(t - t0); panel(ctx, x, 560, 420, 500, k, '#FBFBF6', C.ink); if (k <= 0) return; txt(ctx, lab, x, 370, 30, k, C.ink); rectFlag(ctx, 'nor', x, 450, 80, k); txt(ctx, 'SALES TAX', x, 570, 30, k, '#555'); };
    rc(900, 'MAINLAND', 141.0); if (t > 142.5) odometer(ctx, t, 142.63, 0.6, 0, 25, (v) => Math.round(v) + '%', 900, 680, 96, { col: '#C8102E' });
    rc(1440, 'SVALBARD', 141.61); if (t > 143.9) { txt(ctx, '0%', 1440, 680, 110, pop(t - 144.02), '#1E9E57'); stamp(ctx, 'SKIPPED', 1440, 240, t, 144.02, { size: 60, rot: -8, bg: WS, color: '#1E9E57' }); } return; }
  darkBg(ctx); txt(ctx, 'INCOME TAX · BASIC RATE', 960, 140, 44, pop(t - 145.05), C.yellow);
  const base = 820; ctx.strokeStyle = '#FFF'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(560, base); ctx.lineTo(1360, base); ctx.stroke();
  bar(ctx, 760, base, 220, 520, 8 / 22, '#2EC4B6', '', clamp((t - 146.21) / 0.5)); bar(ctx, 1160, base, 220, 520, 1, '#E63946', '', clamp((t - 147.34) / 0.5));
  if (t > 146.1) { txt(ctx, '8%', 760, base - 520 * 8 / 22 - 50, 70, pop(t - 146.21), '#2EC4B6'); txt(ctx, 'SVALBARD', 760, base + 40, 28, pop(t - 146.21)); }
  if (t > 147.2) { txt(ctx, '22%', 1160, base - 570, 70, pop(t - 147.34), '#E63946'); txt(ctx, 'MAINLAND', 1160, base + 40, 28, pop(t - 147.34)); }
}
function ch13(ctx, t) {   // 148.64–163.07 war: NATO, but no fortress, no base, no soldiers; a governor; rifles for bears
  const c = ctr(10.2, 5.3, 120, 1180, 560, NORTHUP); polarMap(ctx, c, { detail: 'sval', hl: { svalbard: 0.5 } });
  kinetic(ctx, 'AND IT SHAPED WAR', 140, pop(t - 149.32) * popOut(152.4 - t), 80);
  if (t > 150.3) { person(ctx, 'no', 300, 980, 240, { k: pop(t - 150.45), sq: 0.015 * Math.sin(t * 5) }); chip(ctx, 'NORWAY IS IN NATO', 300, 400, pop(t - 151.13), { size: 28, bg: '#1F3C88', stroke: '#FFF' }); }
  if (t > 152.4) { iconX(ctx, '🏰', 980, 380, 120, pop(t - 152.75), pop(t - 153.1)); chip(ctx, 'NO FORTRESS', 980, 490, pop(t - 152.75), { size: 26 }); iconX(ctx, '⚓', 1280, 600, 120, pop(t - 153.65), pop(t - 154.0)); chip(ctx, 'NO NAVAL BASE', 1280, 710, pop(t - 153.65), { size: 26 }); iconX(ctx, '🪖', 1580, 380, 120, pop(t - 156.03), pop(t - 156.4)); chip(ctx, 'NO SOLDIERS', 1580, 490, pop(t - 156.03), { size: 26 }); }
  stamp(ctx, 'EVER.', 1180, 180, t, 154.98, { size: 70, rot: -5, bg: WS, color: '#BA0C2F', until: 157.2 });
  if (t > 157.2) { chip(ctx, 'IN CHARGE: A GOVERNOR', 1180, 170, pop(t - 158.35), { size: 34, stroke: C.yellow }); }
  if (t > 159.0) { panel(ctx, 1500, 860, 680, 150, pop(t - 159.19)); txt(ctx, 'MOST COMMON GUN IN TOWN:', 1500, 830, 26, pop(t - 159.37), C.yellow); rifle(ctx, 1400, 890, 0.8, pop(t - 160.6), 0); emo(ctx, '🐻‍❄️', 1700, 880, 60, pop(t - 161.56)); }
}
function ch14(ctx, t) {   // 163.07–178.25 Barentsburg
  if (t < 168.8) { const c = ctr(10.4, 5.85, 230, 960, 520, NORTHUP); polarMap(ctx, c, { detail: 'sval' }); const ly = ml(c, 15.63, 78.22), bb = ml(c, 14.21, 78.07);
    chip(ctx, 'A RUSSIAN TOWN ON NORWEGIAN LAND', 960, 140, pop(t - 163.18), { size: 34, stroke: C.yellow });
    chip(ctx, 'LONGYEARBYEN 🇳🇴', ly[0] + 150, ly[1] - 70, pop(t - 163.5), { size: 26 }); const pts = [ly, [lerp(ly[0], bb[0], 0.5) + 40, lerp(ly[1], bb[1], 0.5) + 90], bb]; const [x, y] = lineTo2(ctx, pts, clamp((t - 166.14) / 1.4), '#FFF', 6, [12, 8]); if (t > 166.1) emo(ctx, '🚤', x, y - 10, 80, pop(t - 166.32));
    if (t > 167.3) { const k = pop(t - 167.42), fl = clamp((t - 167.82) / 0.3); panel(ctx, bb[0] - 60, bb[1] + 120, 360, 90, k, fl > 0.5 ? '#B3121B' : '#1F3C88', '#FFF'); txt(ctx, fl > 0.5 ? 'БАРЕНЦБУРГ' : 'SIGNS…', bb[0] - 60, bb[1] + 122, 36, k); }
    return; }
  townRU(ctx, t, { flag: t < 174.6 ? 'rus' : t < 175.7 ? 'nld' : 'sov', lenin: 1 }); chip(ctx, 'BARENTSBURG', 960, 130, pop(t - 169.35), { size: 48, stroke: C.yellow });
  if (t > 170.2 && t < 174.6) chip(ctx, 'A FEW HUNDRED PEOPLE', 400, 260, pop(t - 170.3), { size: 28 });
  if (t > 170.9) { person(ctx, 'ru_miner', 1600, 1000, 240, { k: pop(t - 171.07), sq: 0.015 * Math.sin(t * 5) }); if (t < 174.6) chip(ctx, "RUSSIAN STATE COAL COMPANY", 1500, 260, pop(t - 171.96), { size: 28, bg: '#0039A6', stroke: '#FFF' }); }
  if (t > 173.6) { chip(ctx, 'LENIN', 960, 360, pop(t - 174.0), { size: 30 }); }
  if (t > 174.6) { rectFlag(ctx, 'nld', 500, 230, 110, pop(t - 174.73)); chip(ctx, 'BUILT BY THE DUTCH', 500, 330, pop(t - 174.73), { size: 28 }); }
  if (t > 175.6) { rectFlag(ctx, 'sov', 1420, 230, 110, pop(t - 175.72)); chip(ctx, 'BOUGHT BY THE SOVIETS', 1420, 330, pop(t - 175.72), { size: 28 }); stamp(ctx, '1930s', 960, 470, t, 176.68, { size: 70, rot: -6, bg: WS, color: '#CC0000' }); }
}
function ch15(ctx, t) {   // 178.25–194.04 Pyramiden, still waiting
  if (t < 179.9) { const c = ctr(10.4, 5.6, 150, 960, 560, NORTHUP); polarMap(ctx, c, { detail: 'sval' }); const p = ml(c, 16.33, 78.66), bb = ml(c, 14.21, 78.07); chip(ctx, 'BARENTSBURG', bb[0] - 140, bb[1] + 40, 1, { size: 24 }); sarrow(ctx, bb[0], bb[1] - 20, p[0] - 20, p[1] + 30, clamp((t - 178.4) / 0.6), C.yellow, 9); if (t > 179.0) { ring(ctx, p[0], p[1], 50, t, C.yellow); chip(ctx, 'PYRAMIDEN', p[0] + 170, p[1] - 30, pop(t - 179.11), { size: 34, stroke: C.yellow }); } return; }
  const ghost = clamp((t - 182.2) / 1.0); snowLand(ctx, t, { sky1: ghost > 0.5 ? '#5C6D7E' : '#7FB2D6', sky2: '#C9D6DE' });
  ctx.fillStyle = '#8A7E6E'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(1180, 640); ctx.lineTo(1500, 230); ctx.lineTo(1820, 640); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#F4FBFF'; ctx.beginPath(); ctx.moveTo(1500, 230); ctx.lineTo(1440, 310); ctx.lineTo(1560, 310); ctx.closePath(); ctx.fill();
  for (const [x, w, h, col] of [[260, 280, 240, '#B5523B'], [600, 240, 200, '#A0664A'], [900, 220, 260, '#B5523B']]) { ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(x - w / 2, 720 - h, w, h); ctx.strokeRect(x - w / 2, 720 - h, w, h); ctx.fillStyle = ghost > 0.5 ? '#2C3036' : '#FFD86B'; for (let yy = 720 - h + 30; yy < 690; yy += 50) for (let xx = x - w / 2 + 24; xx < x + w / 2 - 20; xx += 46) ctx.fillRect(xx, yy, 20, 24); }
  if (t < 183.6) { if (t < 180.9) { poleFlag(ctx, 'swe', 1100, 720, 0.9, pop(t - 180.0), t); chip(ctx, 'FOUNDED BY SWEDES', 1100, 460, pop(t - 180.34), { size: 26 }); } else { poleFlag(ctx, 'sov', 1100, 720, 0.9, pop(t - 180.9), t); chip(ctx, 'BOUGHT BY THE SOVIETS', 1100, 460, pop(t - 181.35), { size: 26 }); } }
  stamp(ctx, 'ABANDONED · 1998', 960, 150, t, 182.75, { size: 70, rot: -6, bg: WS, color: '#3A3A3A', until: 186.6 });
  if (t > 182.0 && t < 184.6) { const wk = clamp((t - 182.14) / 1.8); for (let i = 0; i < 3; i++) person(ctx, 'ru_miner', lerp(600 + i * 120, -200 + i * 120, wk), 980, 170, { k: 1, flip: true, sq: 0.03 * Math.sin(t * 12 + i) }); }
  [['🏠', 183.95, 'HOUSES', 360], ['🏊', 184.57, 'SWIMMING POOL', 640], ['🎹', 185.56, 'GRAND PIANO', 920]].forEach(([e, t0, lab, x]) => { if (t < t0) return; emo(ctx, e, x, 790, 90, pop(t - t0)); chip(ctx, lab, x, 875, pop(t - t0 - 0.05), { size: 22 }); });
  if (t > 187.4) { const k = pop(t - 187.6); ctx.save(); ctx.translate(1180, 880); ctx.scale(k, k); ctx.fillStyle = '#8A8F94'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillRect(-60, -140, 120, 140); ctx.strokeRect(-60, -140, 120, 140); ctx.beginPath(); ctx.ellipse(0, -220, 56, 72, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); chip(ctx, 'NORTHERNMOST LENIN 🏆', 1180, 560, pop(t - 188.35), { size: 28, stroke: C.yellow }); }
  if (t > 190.0) { emo(ctx, '👀', 1180, 650, 60, pop(t - 190.45)); chip(ctx, 'STILL STARING AT THE GLACIER', 960, 260, pop(t - 190.14) * popOut(191.7 - t), { size: 34 }); }
  if (t > 191.6) { emo(ctx, '⏳', 1360, 700, 80, pop(t - 191.93)); chip(ctx, 'STILL WAITING FOR THE MINERS…', 960, 260, pop(t - 191.7), { size: 34, stroke: C.yellow }); }
}
function ch16(ctx, t) {   // 194.04–199.82 Norway can't send them home
  darkBg(ctx, '#0B1A24', '#16303B'); person(ctx, 'no_mad', 520, 1000, 300, { k: pop(t - 194.28), sq: 0.03 * Math.sin(t * 8) }); person(ctx, 'ru_miner', 1400, 1000, 300, { k: pop(t - 194.6), flip: true, sq: 0.015 * Math.sin(t * 5) });
  if (t > 194.6 && t < 196.3) { bubble(ctx, 800, 380, 'GO HOME!', 54, [-80, 110], pop(t - 195.01)); redX(ctx, 800, 380, 150, pop(t - 195.77)); }
  if (t > 196.3) { scrollDoc(ctx, 960, 300, 1.0, pop(t - 196.4), 'THE DEAL', { rot: -3 }); stamp(ctx, 'SAME RIGHTS FOR EVERYONE', 960, 560, t, 196.68, { size: 52, rot: -4, bg: WS, color: '#1E9E57' }); }
}
const SEAV = ctr(...pj(27, 75.2), 44, 960, 600, NORTHUP);
function crack(ctx, x, y, k) { if (k <= 0) return; ctx.save(); ctx.strokeStyle = '#FFF'; ctx.lineWidth = 6; ctx.shadowColor = '#000'; ctx.shadowBlur = 8; const pts = [[0, 0], [40, 60], [10, 120], [70, 200], [40, 280]]; lineTo2(ctx, pts.map(([a, b]) => [x + a, y + b]), k, '#FFFFFF', 6); ctx.restore(); }
function ch17(ctx, t) {   // 199.82–219.57 out at sea it cracks: thin strip then, 200 miles now; Russia and the EU say no
  const c = t < 202.2 ? pmPath(ctr(10.6, 5.6, 92, 960, 540, NORTHUP), SEAV, t, 199.9, 1.0) : SEAV; polarMap(ctx, c, { detail: c.s > 18 ? 'barents' : null, hl: { svalbard: 0.6 } });
  if (t < 204.2) { chip(ctx, 'ON LAND: IT WORKS ✅', 960, 140, pop(t - 200.05), { size: 34, stroke: '#1E9E57' }); if (t > 202.1) chip(ctx, 'OUT AT SEA…', 960, 220, pop(t - 202.24), { size: 34, stroke: C.yellow }); crack(ctx, 1400, 420, clamp((t - 203.57) / 0.4)); return; }
  if (t < 213.0) { zoneKey(ctx, c, 'strip', clamp((t - 204.62) / 0.5), '#FFFFFF', { a: 0.5, lw: 3, dash: [] }); stamp(ctx, '1920', 1560, 200, t, 204.62, { size: 70, rot: -6, bg: WS, color: '#1F3C88', until: 207.5 }); if (t < 207.5) chip(ctx, 'A THIN STRIP OF WATER', 960, 140, pop(t - 206.3), { size: 32 });
    if (t > 207.5) { zoneKey(ctx, c, 'fpz', clamp((t - 208.18) / 1.2), C.yellow, { t }); chip(ctx, 'TODAY', 1560, 200, pop(t - 207.64), { size: 34, stroke: C.yellow }); odometer(ctx, t, 208.89, 0.8, 0, 200, (v, u) => Math.round(v) + ' MILES OF OCEAN', 960, 140, 60); styledText(ctx, '(320 KM)', 960, 210, 28, { k: pop(t - 209.8), shadow: 2 }); }
    if (t > 211.0) { person(ctx, 'no_talk', 260, 1000, 230, { k: pop(t - 211.09), sq: 0.015 * Math.sin(t * 5) }); bubble(ctx, 470, 380, "NORWAY'S RULES", 34, [-80, 120], pop(t - 212.03)); } return; }
  zoneKey(ctx, c, 'strip', 1, '#FFFFFF', { a: 0.5, lw: 3, dash: [] }); zoneKey(ctx, c, 'fpz', 1, '#BA0C2F', { t, a: 0.3 }); person(ctx, 'no_talk', 260, 1000, 230, { k: 1 });
  person(ctx, 'ru_talk', 1480, 1000, 220, { k: pop(t - 213.21), flip: true }); bubble(ctx, 1480, 470, 'NO!', 44, [0, 100], pop(t - 213.75)); person(ctx, 'eu_talk', 1760, 1000, 220, { k: pop(t - 214.41), flip: true }); bubble(ctx, 1760, 470, 'NO!', 44, [0, 100], pop(t - 215.43));
  if (t > 215.8) { panel(ctx, 900, 300, 900, 200, pop(t - 215.95)); txt(ctx, 'EVERYONE SHARES THE ISLANDS', 900, 260, 34, pop(t - 216.08)); txt(ctx, '→ EVERYONE SHARES THE SEA', 900, 330, 34, pop(t - 217.58), C.yellow); }
}
function ch18(ctx, t) {   // 219.57–236.48 October 2005: the Elektron sails off with two inspectors
  const go = clamp((t - 228.48) / 3.2), shipX = 1120 + easeIn(go) * 520, cgX = 420 - easeIn(clamp((t - 229.2) / 2.4)) * 200;
  sea(ctx, t, 600, { speed: go * 6 }); cgShip(ctx, cgX, 640, 0.9, 1, { t }); trawler(ctx, shipX, 650, 1.0, 1, { t }); if (go > 0) wake(ctx, shipX - 200, 680, 300, t);
  stamp(ctx, 'OCTOBER 2005', 960, 140, t, 219.77, { size: 84, rot: -5, bg: WS, color: '#1F3C88', until: 222.9 });
  if (t > 221.2 && t < 222.9) chip(ctx, 'THE ARGUMENT TURNS INTO A CHASE', 960, 250, pop(t - 221.42), { size: 32, stroke: C.yellow });
  for (let i = 0; i < 2; i++) { const t0 = 223.14 + i * 0.4, u = clamp((t - t0 - 0.5) / 1.3), x = lerp(cgX + 40 + i * 70, shipX - 20 + i * 80, easeIO(u)), y = lerp(616, 632, u) - Math.sin(u * Math.PI) * 110; if (t > t0) person(ctx, 'no_insp', x, y, 150, { k: pop(t - t0), sq: 0.02 * Math.sin(t * 6 + i) }); }
  chip(ctx, '2 NORWEGIAN INSPECTORS', 420, 330, win(t, 223.2, 226.0), { size: 28, bg: '#BA0C2F', stroke: '#FFF' }); chip(ctx, 'RUSSIAN TRAWLER "ELEKTRON"', 1120, 330, win(t, 224.39, 227.6), { size: 28, bg: '#7A1E1E', stroke: '#FFF' });
  if (t > 225.9 && t < 227.7) chip(ctx, 'ACCUSED OF BREAKING FISHING RULES', 960, 200, pop(t - 226.05), { size: 30 });
  if (t > 227.6) { person(ctx, 'ru_capt', shipX - 190, 632, 160, { k: pop(t - 227.79), sq: 0.02 * Math.sin(t * 5) }); if (t < 229.0) emo(ctx, '😏', shipX - 110, 410, 70, pop(t - 228.2)); }
  if (t > 228.4 && t < 230.2) kinetic(ctx, "HE DIDN'T STOP!", 200, pop(t - 228.48), 110);
  if (t > 230.2 && t < 232.1) chip(ctx, 'WITH 2 INSPECTORS STILL ON BOARD 😳', 960, 200, pop(t - 230.36), { size: 36, stroke: C.yellow });
  if (t > 232.1) { panel(ctx, 960, 260, 1100, 200, pop(t - 232.14)); txt(ctx, 'PLAN: A QUICK CHECK ✅', 960, 220, 40, pop(t - 232.82)); txt(ctx, 'REALITY: A 5-DAY TRIP TO RUSSIA 🧳', 960, 300, 40, pop(t - 233.9), C.yellow); }
}
function ch19(ctx, t) {   // 236.48–247.8 five days, 30-ft waves, Russian waters; the question isn't settled
  const c = SEAV; polarMap(ctx, c, { detail: 'barents', hl: { svalbard: 0.6, rus: clamp((t - 241.9) / 0.3) * 0.6 } }); zoneKey(ctx, c, 'fpz', 1, '#BFE6F5', { t, a: 0.15 });
  const u = clamp((t - 236.8) / 5.2); chaseMap(ctx, t, c, Math.max(0.03, u), { show: true });
  chip(ctx, "NORWAY'S COAST GUARD FOLLOWS", 960, 140, pop(t - 236.59) * popOut(240.6 - t), { size: 32 });
  odometer(ctx, t, 237.96, 3.2, 0, 5, (v) => `DAY ${Math.max(1, Math.round(v))}`, 1620, 260, 64, { k: popOut(243.0 - t) });
  if (t > 239.0) { emo(ctx, '🌊', 360, 300, 110, pop(t - 239.01) * popOut(242.0 - t)); chip(ctx, 'WAVES UP TO 30 FT', 360, 400, pop(t - 239.57) * popOut(242.0 - t), { size: 28 }); styledText(ctx, '(9 M)', 360, 450, 24, { k: pop(t - 239.9) * popOut(242.0 - t), shadow: 2 }); }
  if (t > 241.9) chip(ctx, 'RUSSIAN WATERS', ...ml(c, 40, 71.8), pop(t - 242.01), { size: 26, bg: '#0039A6', stroke: '#FFF' });
  stamp(ctx, 'CHASE OVER', 960, 220, t, 243.12, { size: 64, rot: -5, bg: WS, until: 245.6 });
  if (t > 244.2) { person(ctx, 'no_insp', 300, 1000, 200, { k: pop(t - 244.35) }); person(ctx, 'no_insp', 440, 1000, 200, { k: pop(t - 244.55) }); chip(ctx, 'SENT HOME 🏠', 370, 520, pop(t - 244.97), { size: 26 }); }
  if (t > 245.6) stamp(ctx, 'QUESTION: NOT SETTLED', 1100, 220, t, 245.8, { size: 52, rot: -4, bg: WS, color: '#BA0C2F' });
}
function ch20(ctx, t) {   // 247.8–262.98 twelve years later: a crab
  if (t < 255.2) { sea(ctx, t, 560); kinetic(ctx, 'TWELVE YEARS LATER…', 170, pop(t - 247.91) * popOut(250.7 - t), 74); stamp(ctx, '2017', 960, 150, t, 250.9, { size: 84, rot: -6, bg: WS, color: '#1F3C88', until: 255.1 });
    if (t > 249.9 && t < 250.8) crab(ctx, 960, 560, 1.0, t, pop(t - 250.03), 0.5);
    const bx = lerp(1300, 900, clamp((t - 251.0) / 2)); if (t > 251.8) { trawler(ctx, bx, 640, 0.8, pop(t - 252.02), { t, flag: false }); poleFlagSmall(ctx, 'eu', bx - 150, 624, 1, t); chip(ctx, 'EU BOAT', bx, 360, pop(t - 252.87), { size: 28, bg: '#003399', stroke: '#FFF' }); cgShip(ctx, 330, 650, 0.7, pop(t - 252.02), { t }); stamp(ctx, 'ARRESTED', 400, 380, t, 252.38, { size: 52, rot: -6, bg: WS, color: '#BA0C2F' }); }
    if (t > 253.6) { crab(ctx, 1500, 900, 0.9, t, pop(t - 253.76)); chip(ctx, 'SNOW CRAB 🦀', 1500, 820, pop(t - 254.05), { size: 28, stroke: C.yellow }); } return; }
  darkBg(ctx, '#1F1A14', '#3A3024'); court(ctx, 960, 760, 1.4, pop(t - 255.3)); chip(ctx, "NORWAY'S SUPREME COURT", 960, 860, pop(t - 256.73), { size: 34, stroke: C.yellow });
  if (t > 257.6) { panel(ctx, 960, 180, 1100, 180, pop(t - 257.77)); txt(ctx, 'IS A SNOW CRAB…', 960, 130, 36, pop(t - 259.26)); txt(ctx, 'A FISH 🐟', 720, 210, 48, pop(t - 260.03), '#5EC8FF'); txt(ctx, 'OR', 960, 210, 34, pop(t - 260.82)); txt(ctx, 'SEA FLOOR 🪨?', 1210, 210, 48, pop(t - 261.55), C.yellow); }
  crab(ctx, 1620, 560, 0.8, t, pop(t - 258.5), 0.3);
}
function ch21(ctx, t) {   // 262.98–275.24 it walks: sea floor, Norway's; no comment from the crab
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1E5E78'); g.addColorStop(1, '#071C2A'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#4A3F2E'; ctx.strokeStyle = '#2A2318'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 820); for (let x = 0; x <= W; x += 80) ctx.lineTo(x, 820 + Math.sin(x * 0.01) * 16); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill(); ctx.stroke();
  const cx = lerp(300, 1200, clamp((t - 263.6) / 6)); crab(ctx, cx, 750, 1.0, t, 1, t < 270.6 ? 1 : 0); if (t < 265.2) chip(ctx, 'WALKS ALONG THE BOTTOM', 960, 160, pop(t - 264.0), { size: 32 });
  if (t > 265.2) { ctx.save(); ctx.globalAlpha = 0.4 * clamp((t - 266.3) / 0.4); ctx.fillStyle = '#BA0C2F'; ctx.fillRect(0, 830, W, 250); ctx.restore(); if (t < 268.9) chip(ctx, '= PART OF THE SEA FLOOR', 960, 160, pop(t - 265.71), { size: 34, stroke: C.yellow }); }
  if (t > 267.9) { rectFlag(ctx, 'nor', 260, 860, 130, pop(t - 268.13)); chip(ctx, "NORWAY'S SEA FLOOR", 260, 770, pop(t - 268.13), { size: 26 }); }
  if (t > 268.9 && t < 270.8) txt(ctx, 'ONE CRAB · ONE RULING', 960, 160, 52, pop(t - 269.08), C.yellow);
  if (t > 270.7) { emo(ctx, '🎤', cx + 200, 600, 80, pop(t - 270.85)); ctx.save(); ctx.translate(cx, 560); ctx.rotate(-0.06); const k = pop(t - 271.38); ctx.scale(k, k); ctx.fillStyle = '#FFF'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-150, -55, 300, 110, 12); ctx.fill(); ctx.stroke(); setFont(ctx, 'Montserrat', 38); ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('NO COMMENT', 0, 2); ctx.restore(); }
  if (t > 272.7) stamp(ctx, 'BIGGER ARGUMENT: STILL OPEN', 1300, 300, t, 272.98, { size: 54, rot: -4, bg: WS });
}
function ch22(ctx, t) {   // 275.24–end: why can anyone live here? share it; on land, they still do
  if (t < 277.8) { const c = SVC; polarMap(ctx, c, { detail: 'barents', hl: { svalbard: 1 } }); kinetic(ctx, 'SO WHY CAN ANYONE LIVE HERE?', 160, pop(t - 275.35), 76); return; }
  parchment(ctx, t, 1); scrollDoc(ctx, 960, 420, 1.3, pop(t - 278.0), '1920', { rot: -2 });
  person(ctx, 'no', 960, 1000, 260, { k: pop(t - 279.83), sq: 0.015 * Math.sin(t * 5) }); SIGN.slice(0, 8).forEach((iso, i) => rectFlag(ctx, iso, i < 4 ? 160 + i * 130 : 1240 + (i - 4) * 130, 860, 100, pop(t - 279.18 - i * 0.05)));
  if (t > 280.2 && t < 283.0) chip(ctx, "A FROZEN NO-MAN'S-LAND", 960, 150, pop(t - 280.34), { size: 34 });
  if (t > 283.0) kinetic(ctx, 'ONE CONDITION: SHARE IT 🤝', 160, pop(t - 283.14), 80);
  stamp(ctx, 'ON LAND… THEY STILL DO', 1530, 650, t, 284.15, { size: 48, rot: -4, bg: WS, color: '#1E9E57' });
}
const END = 286.6;
const BEATS_T = [13.41, 22.06, 31.05, 42.82, 54.55, 67.41, 82.46, 91.75, 104.32, 115.82, 132.13, 148.64, 163.07, 178.25, 194.04, 199.82, 219.57, 236.48, 247.8, 262.98, 275.24];
const CUTS = BEATS_T.concat([72.0, 85.8, 140.0, 144.85, 168.8, 179.9, 255.2, 277.8]).sort((a, b) => a - b);
const CH = [ch1, ch2, ch3, ch4, ch5, ch6, ch7, ch8, ch9, ch10, ch11, ch12, ch13, ch14, ch15, ch16, ch17, ch18, ch19, ch20, ch21, ch22];
function scene(ctx, t) {
  let i = 0; while (i < BEATS_T.length && t >= BEATS_T[i]) i++; CH[i](ctx, t);
  for (const tc of CUTS) { const d = t - tc; if (d > -0.15 && d < 0.15) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(d) / 0.15; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  flash(ctx, clamp((t - 6.0) / 0.3)); flash(ctx, clamp((t - 34.59) / 0.3)); flash(ctx, clamp((t - 144.02) / 0.3)); flash(ctx, clamp((t - 243.12) / 0.3));
  if (t > END) { const kc = clamp((t - END) / 0.4); dim(ctx, 0.9 * kc); if (t > END + 0.4) darkBg(ctx); title(ctx, 'WHY CAN ANYONE LIVE HERE?', 330, pop(t - END - 0.05), 100);
    chip(ctx, 'SUBSCRIBE · EVERY BORDER HAS A STORY', W / 2, 770, pop(t - END - 0.6), { size: 34 }); atlasSeal(ctx, W / 2, 140, pop(t - END - 0.8));
    [['no', 360], ['ru_miner', 660], ['us_biz', 960], ['eu_talk', 1260], ['no_insp', 1560]].forEach(([nm, x], i) => person(ctx, nm, x, 1060, 150, { k: pop(t - END - 0.3 - i * 0.08), sq: 0.015 * Math.sin(t * 5 + i) })); }
}
const QUESTION = 'WOULD YOU MOVE TO SVALBARD? 👇';
