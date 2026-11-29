// Two bright A/B thumbnails (1280x720) that don't reveal the answer.  node thumbnail_ab.cjs outA.jpg outB.jpg
// A: "NEITHER?!": Sydney and Melbourne fight over the crown while a sheep wears it.
// B: SYDNEY ✗ MELBOURNE ✗: both cities crossed out, a big "?" where the capital should be.
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await pg.goto('file://' + path.resolve(__dirname, '..', 'dist', 'canberra_long.html') + '?render=1'); await pg.waitForFunction(() => window.READY === true);
  const shot = v => pg.evaluate(v => {
    const cv = document.getElementById('cv'), ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0);
    const c = { cx: 147.6, cy: -mercY(-35.2), z: 92, rot: 0, tilt: 1, sx: W * 0.5, sy: H * 0.5 };
    drawMap(ctx, c);
    ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = '#FFF6D0'; ctx.fillRect(0, 0, W, H); ctx.restore();   // brighten
    const [sx, sy] = P(c, ...GEO.places.sydney), [mx, my] = P(c, ...GEO.places.melbourne);
    if (v === 'B') { sprite(ctx, 'opera_house', sx, sy, 200, { ay: 0.9 }); styledText(ctx, 'SYDNEY', sx, sy + 66, 56, { fill: '#fff', stroke: '#141416', shadow: 6 });
      sprite(ctx, 'tram', mx, my, 190, { ay: 0.9 }); styledText(ctx, 'MELBOURNE', mx + 40, my + 66, 56, { fill: '#fff', stroke: '#141416', shadow: 6 }); }
    const X = (x, y, s) => { ctx.save(); ctx.strokeStyle = '#FF2D3D'; ctx.lineWidth = s * 0.16; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.moveTo(x - s / 2, y - s / 2); ctx.lineTo(x + s / 2, y + s / 2); ctx.moveTo(x + s / 2, y - s / 2); ctx.lineTo(x - s / 2, y + s / 2); ctx.stroke(); ctx.restore(); };
    if (v === 'C') {
      // C: the story at a glance: Sydney vs Melbourne grab for the crown... and it flies to a brand-new city being built in between
      const [cx_, cy_] = P(c, 149.13, -35.28);
      // the two cities, named, on the map
      sprite(ctx, 'opera_house', sx, sy, 170, { ay: 0.9 }); sprite(ctx, 'tram', mx, my, 160, { ay: 0.9 });
      chip(ctx, 'SYDNEY', sx + 30, sy + 60, 1, { size: 40 }); chip(ctx, 'MELBOURNE', mx, my + 60, 1, { size: 40 });
      // the new city under construction (crane + parliament), with the crown landing on it
      { const g = ctx.createRadialGradient(cx_, cy_, 0, cx_, cy_, 230); g.addColorStop(0, 'rgba(255,212,59,0.65)'); g.addColorStop(1, 'rgba(255,212,59,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx_, cy_, 230, 0, 7); ctx.fill(); }
      sprite(ctx, 'parliament', cx_ + 20, cy_ + 30, 250, { ay: 0.9 });
      ctx.save(); ctx.strokeStyle = '#F4A300'; ctx.lineWidth = 10; ctx.lineCap = 'round'; const bx = cx_ - 120, by = cy_ + 40;
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by - 330); ctx.lineTo(bx + 150, by - 330); ctx.moveTo(bx, by - 330); ctx.lineTo(bx - 70, by - 330); ctx.stroke();
      ctx.lineWidth = 4; ctx.strokeStyle = '#141416'; for (let y = by; y > by - 330; y -= 30) { ctx.beginPath(); ctx.moveTo(bx - 8, y); ctx.lineTo(bx + 8, y - 30); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(bx + 140, by - 330); ctx.lineTo(bx + 140, by - 300); ctx.stroke(); ctx.fillStyle = '#5A5A60'; ctx.fillRect(bx - 90, by - 345, 40, 30); ctx.restore();
      sprite(ctx, 'crown', cx_ + 20, cy_ - 175, 170, { rot: -6 });
      // the rivals grabbing for it
      person(ctx, 'melbourne_tug', 330, 960, 400, { flip: true }); person(ctx, 'sydney_tug', 1640, 960, 400, { flip: true });
      styledText(ctx, 'SYDNEY vs MELBOURNE', 960, 140, 120, { fill: '#FFFFFF', stroke: '#141416', shadow: 12, rot: -2, maxW: 1700 });
      { const x = 760, y = 1000, txt = "THE WINNER DIDN'T EXIST YET"; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.03); setFont(ctx, 'Montserrat', 52); const w = ctx.measureText(txt).width + 70;
        ctx.fillStyle = '#E63946'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-w / 2, -44, w, 88, 18); ctx.fill(); ctx.stroke(); ctx.restore();
        styledText(ctx, txt, x, y + 2, 52, { fill: '#FFFFFF', shadow: 0, rot: -1.7 }); }
    } else if (v === 'A') {
      // the two rivals, big, tugging; a sheep in the middle wears the crown
      person(ctx, 'melbourne_tug', 330, 1150, 520, {}); person(ctx, 'sydney_tug', 1590, 1150, 520, { flip: true });
      ctx.save(); ctx.strokeStyle = '#8B5A2B'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(600, 790); ctx.quadraticCurveTo(960, 860, 1320, 790); ctx.stroke(); ctx.restore();
      sprite(ctx, 'sheep', 960, 1010, 480, { ay: 0.9 }); sprite(ctx, 'crown', 1000, 690, 240, { rot: 10 });
      styledText(ctx, 'NEITHER?!', 960, 230, 230, { fill: '#FFD43B', stroke: '#3A2A08', shadow: 14, rot: -3, maxW: 1500 });
    } else {
      X(sx, sy - 30, 190); X(mx, my - 30, 190);
      person(ctx, 'melbourne_sulk', 300, 1150, 470, {}); person(ctx, 'sydney_sulk', 1620, 1150, 470, { flip: true });
      styledText(ctx, '?', 960, 650, 420, { fill: '#FFD43B', stroke: '#3A2A08', shadow: 16, rot: 6 });
      styledText(ctx, "AUSTRALIA'S CAPITAL?", 960, 170, 130, { fill: '#FFFFFF', stroke: '#141416', shadow: 12, rot: -2, maxW: 1700 });
    }
    const o = document.createElement('canvas'); o.width = 1280; o.height = 720; const gg = o.getContext('2d'); gg.imageSmoothingQuality = 'high'; gg.drawImage(cv, 0, 0, 1280, 720); return o.toDataURL('image/jpeg', 0.92);
  }, v);
  for (const [v, out] of [['A', process.argv[2]], ['B', process.argv[3]], ['C', process.argv[4]]].filter(x => x[1])) fs.writeFileSync(out, Buffer.from((await shot(v)).split(',')[1], 'base64'));
  await b.close();
})();
