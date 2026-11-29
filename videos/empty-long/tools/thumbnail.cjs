// Thumbnail (1280x720) for "Why Do 95% of Humans Live on Just 10% of Earth?".  node thumbnail.cjs out.jpg
// The story at a glance: the night world, lit in a few crowded patches, dark almost everywhere else; a lonely person out in the empty
// Australian centre asks "ANYONE?"; big "95% OF US / ON 10% OF THE LAND"; red tag "4 INVISIBLE WALLS". Bottom-right kept clear.
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await pg.goto('file://' + path.resolve(__dirname, '..', 'dist', 'empty_long.html') + '?render=1'); await pg.waitForFunction(() => window.READY === true);
  const d = await pg.evaluate(() => {
    const cv = document.getElementById('cv'), ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0);
    const c = cam(58, 6, 5.5, W / 2, 520);
    drawMap(ctx, c); ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#0B2A3A'; ctx.fillRect(0, 0, W, H); ctx.restore(); fillKeyC(ctx, c, 'wide', '#5E7A6A', 0.75, '#8FB0A0');
    mapLights(ctx, c, 1.8);
    // glow arrow to the brightest patch (South & East Asia)
    const [ax, ay] = P(c, 92, 26); ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.moveTo(ax - 330, ay - 170); ctx.quadraticCurveTo(ax - 170, ay - 220, ax - 40, ay - 50); ctx.stroke(); ctx.fillStyle = C.yellow; ctx.translate(ax - 40, ay - 50); ctx.rotate(0.95); ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(-30, -26); ctx.lineTo(-30, 26); ctx.closePath(); ctx.fill(); ctx.restore();
    // the lonely person in the empty centre of Australia
    const [ox, oy] = P(c, 132, -26); ctx.save(); const g = ctx.createRadialGradient(ox, oy - 120, 0, ox, oy - 120, 260); g.addColorStop(0, 'rgba(255,255,255,0.18)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ox, oy - 120, 260, 0, 7); ctx.fill(); ctx.restore();
    person(ctx, 'aus_point', ox + 250, oy + 130, 200, { flip: true });
    bubble(ctx, ox + 250, oy - 200, 'ANYONE OUT HERE?', 46, [-10, 80], 1);
    styledText(ctx, '95% OF US', 520, 170, 190, { fill: '#FFD43B', stroke: '#3A2A08', shadow: 14, rot: -3, maxW: 950 });
    styledText(ctx, 'ON 10% OF THE LAND', 520, 330, 88, { fill: '#FFFFFF', stroke: '#141416', shadow: 10, rot: -3, maxW: 950 });
    { const x = 400, y = 960, txt = '4 INVISIBLE WALLS'; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.04); setFont(ctx, 'Montserrat', 58); const w = ctx.measureText(txt).width + 80;
      ctx.fillStyle = '#E63946'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-w / 2, -48, w, 96, 20); ctx.fill(); ctx.stroke(); ctx.restore();
      styledText(ctx, txt, x, y + 2, 58, { fill: '#FFFFFF', shadow: 0, rot: -2.3 }); }
    const o = document.createElement('canvas'); o.width = 1280; o.height = 720; const gg = o.getContext('2d'); gg.imageSmoothingQuality = 'high'; gg.drawImage(cv, 0, 0, 1280, 720); return o.toDataURL('image/jpeg', 0.92);
  });
  fs.writeFileSync(process.argv[2], Buffer.from(d.split(',')[1], 'base64')); await b.close();
})();
