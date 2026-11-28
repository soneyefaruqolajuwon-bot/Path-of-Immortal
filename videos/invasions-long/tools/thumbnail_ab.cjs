// Two bright A/B thumbnails (1280x720).  node thumbnail_ab.cjs outA.jpg outB.jpg
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await pg.goto('file://' + path.resolve(__dirname, '..', 'dist', 'invasions_long.html') + '?render=1'); await pg.waitForFunction(() => window.READY === true);
  const shot = v => pg.evaluate(v => {
    const cv = document.getElementById('cv'), ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0);
    const bright = () => { ctx.save(); ctx.globalAlpha = 0.2; ctx.fillStyle = '#FFF6D0'; ctx.fillRect(0, 0, W, H); ctx.restore(); };
    if (v === 'C') {
      // C: the #1 story as a picture: a huge landing force wades ashore in the fog... onto an island where nobody is home
      const sky = ctx.createLinearGradient(0, 0, 0, 640); sky.addColorStop(0, '#7F97A3'); sky.addColorStop(1, '#D9E2E4'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, 660);
      const sea = ctx.createLinearGradient(0, 600, 0, H); sea.addColorStop(0, '#3C7E8C'); sea.addColorStop(1, '#173E4A'); ctx.fillStyle = sea; ctx.fillRect(0, 620, W, H - 620);
      // the island (right) with the empty camp
      ctx.save(); ctx.fillStyle = '#8A855C'; ctx.strokeStyle = '#2C3531'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(1080, 700); ctx.quadraticCurveTo(1300, 560, 1500, 600); ctx.quadraticCurveTo(1640, 470, 1790, 560); ctx.quadraticCurveTo(1880, 600, W + 20, 640); ctx.lineTo(W + 20, 730); ctx.lineTo(1080, 730); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
      sprite(ctx, 'empty_base', 1530, 640, 380, { ay: 0.9 });
      styledText(ctx, '?', 1440, 400, 130, { fill: '#FFD43B', stroke: '#3A2A08', shadow: 8, rot: -10 }); styledText(ctx, '?', 1640, 360, 100, { fill: '#FFD43B', stroke: '#3A2A08', shadow: 8, rot: 12 });
      // fog drifting across the island
      for (const [x, y, rx, ry, a] of [[1250, 640, 220, 30, 0.4], [1820, 560, 200, 40, 0.4], [1500, 715, 380, 26, 0.35], [900, 650, 300, 26, 0.3]]) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#F2F5F6'; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.fill(); ctx.restore(); }
      // more of the 34,000 behind: landing craft and rows of helmets heading for the island
      for (const [x, y, w] of [[700, 690, 150], [930, 705, 190], [1110, 760, 200]]) sprite(ctx, 'craft', x, y, w, { ay: 0.7 });
      for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) { const w = 64 + r * 14, x = 680 + i * (w * 0.62) - r * 30, feet = 770 + r * 46 + w * 0.9;
        person(ctx, (i + r) % 2 ? 'us_soldier' : 'can_soldier', x, feet, w, {}); ctx.fillStyle = sea; ctx.fillRect(x - w * 0.6, feet - w * 0.62, w * 1.2, w * 0.7); }
      // the landing force (left), waist-deep in the sea
      const troops = [[150, 1010, 260, 'can_soldier'], [360, 980, 270, 'us_soldier'], [610, 1000, 260, 'can_soldier'], [800, 960, 240, 'us_soldier'], [260, 1180, 380, 'us_soldier'], [560, 1200, 400, 'can_soldier']];
      for (const [x, y, w, n] of troops) person(ctx, n, x, y, w, {});
      ctx.save(); ctx.fillStyle = 'rgba(30,77,92,0.9)'; ctx.beginPath(); ctx.moveTo(0, 940); for (let x = 0; x <= 1000; x += 40) ctx.lineTo(x, 940 + Math.sin(x / 50) * 10); ctx.lineTo(1000, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 5; ctx.beginPath(); for (let x = 0; x <= 1000; x += 40) ctx[x ? 'lineTo' : 'moveTo'](x, 940 + Math.sin(x / 50) * 10); ctx.stroke(); ctx.restore();
      // text
      styledText(ctx, '34,000 SOLDIERS', 520, 130, 120, { fill: '#FFFFFF', stroke: '#141416', shadow: 12, rot: -3, maxW: 950 });
      styledText(ctx, 'VS NOBODY', 1450, 165, 150, { fill: '#FF4D5E', stroke: '#141416', shadow: 12, rot: 3, maxW: 760 });
      { const x = 470, y = 1010, txt = 'AND IT STILL WENT WRONG'; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.04); setFont(ctx, 'Montserrat', 50); const w = ctx.measureText(txt).width + 70;
        ctx.fillStyle = '#E63946'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-w / 2, -42, w, 84, 18); ctx.fill(); ctx.stroke(); ctx.restore();
        styledText(ctx, txt, x, y + 2, 50, { fill: '#FFFFFF', shadow: 0, rot: -2.3 }); }
      const o = document.createElement('canvas'); o.width = 1280; o.height = 720; const gg = o.getContext('2d'); gg.imageSmoothingQuality = 'high'; gg.drawImage(cv, 0, 0, 1280, 720); return o.toDataURL('image/jpeg', 0.92);
    }
    if (v === 'A') {
      const c = { cx: 9.53, cy: -mercY(47.14), z: 900, rot: 0, tilt: 1, sx: W * 0.6, sy: H * 0.5 }; drawMap(ctx, c); fillKey(ctx, c, 'che', '#DA291C', 0.45, null); fillKey(ctx, c, 'lie', '#F4D03F', 0.7, '#002B7F'); fillKey(ctx, c, 'aut', '#9A9568', 1, null); for (const k of ['che', 'lie', 'aut', 'deu', 'ita']) strokeKey(ctx, c, k, '#2C3531', 3); bright();
      const [lx, ly] = P(c, 9.53, 47.14); ctx.save(); ctx.strokeStyle = '#FF2D3D'; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.shadowColor = '#FF2D3D'; ctx.shadowBlur = 20; ctx.beginPath(); ctx.moveTo(lx - 360, ly + 200); ctx.quadraticCurveTo(lx - 200, ly - 40, lx - 50, ly); ctx.stroke(); ctx.fillStyle = '#FF2D3D'; ctx.beginPath(); ctx.moveTo(lx + 10, ly + 10); ctx.lineTo(lx - 70, ly - 40); ctx.lineTo(lx - 50, ly + 40); ctx.fill(); ctx.restore();
      ring(ctx, lx, ly, 70, 0.3, '#FFD43B'); person(ctx, 'swiss_map', 1660, 1090, 440);
      const lg = ctx.createLinearGradient(0, 0, W * 0.45, 0); lg.addColorStop(0, 'rgba(10,20,26,0.85)'); lg.addColorStop(1, 'rgba(10,20,26,0)'); ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);
      styledText(ctx, 'INVADED', 440, 330, 170, { fill: '#FFFFFF', stroke: '#141416', shadow: 12, rot: -3 }); styledText(ctx, 'BY ACCIDENT?!', 470, 540, 170, { fill: '#FFD43B', stroke: '#3A2A08', shadow: 12, rot: -3, maxW: 820 });
    } else {
      const c = { cx: -182.45, cy: -mercY(51.98), z: 1300, rot: 0, tilt: 1, sx: W * 0.6, sy: H * 0.55 }; drawMap(ctx, c); bright(); const [kx, ky] = P(c, -182.45, 51.98);
      sprite(ctx, 'empty_base', kx, ky + 30, 220, { ay: 0.9 }); fog(ctx, 3, 0.25);
      for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; person(ctx, i % 2 ? 'can_soldier' : 'us_soldier', kx + Math.cos(a) * 330, ky + Math.sin(a) * 140 + 60, 150); }
      ctx.save(); ctx.fillStyle = 'rgba(10,20,26,0.82)'; ctx.fillRect(0, 0, W, 300); ctx.restore();
      styledText(ctx, '34,000 SOLDIERS', 620, 150, 120, { fill: '#FFD43B', stroke: '#3A2A08', shadow: 10, rot: -2 }); styledText(ctx, 'vs 0', 1500, 150, 150, { fill: '#FF4D5E', stroke: '#141416', shadow: 10, rot: 2 });
    }
    const o = document.createElement('canvas'); o.width = 1280; o.height = 720; const gg = o.getContext('2d'); gg.imageSmoothingQuality = 'high'; gg.drawImage(cv, 0, 0, 1280, 720); return o.toDataURL('image/jpeg', 0.92);
  }, v);
  for (const [v, out] of [['A', process.argv[2]], ['B', process.argv[3]], ['C', process.argv[4]]].filter(x => x[1])) { const d = await shot(v); fs.writeFileSync(out, Buffer.from(d.split(',')[1], 'base64')); }
  await b.close();
})();
