// Thumbnail (1280x720) for "Germany Is Younger Than the United States".  node thumbnail.cjs out.jpg
// The story at a glance, bright: the 300-piece patchwork that became Germany on the left; on the right a grown-up American (1776)
// next to baby Germany (1871) with a pacifier; big "YOUNGER THAN THE USA?!" — readable without the title. Bottom-right kept clear.
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await pg.goto('file://' + path.resolve(__dirname, '..', 'dist', 'germany_long.html') + '?render=1'); await pg.waitForFunction(() => window.READY === true);
  const d = await pg.evaluate(() => {
    const cv = document.getElementById('cv'), ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0);
    const c = cam(14.6, 50.4, 62, 600); baseMap(ctx, c); mosaic(ctx, c, 0, { k: 1 });
    ctx.save(); const g = ctx.createLinearGradient(900, 0, 1920, 0); g.addColorStop(0, 'rgba(255,240,200,0)'); g.addColorStop(0.35, 'rgba(255,236,190,0.88)'); g.addColorStop(1, 'rgba(255,230,170,0.95)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
    person(ctx, 'us_cape', 1180, 1010, 420); person(ctx, 'de_baby', 1560, 990, 300);
    const badge = (x, y, txt, bg) => { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.06); setFont(ctx, 'Montserrat', 92); const w = ctx.measureText(txt).width + 70; ctx.fillStyle = bg; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-w / 2, -64, w, 128, 28); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 4); ctx.restore(); };
    badge(1255, 340, '1776', '#3C3B6E'); badge(1560, 470, '1871', '#D52B1E');
    styledText(ctx, 'GERMANY IS', 560, 150, 120, { fill: '#FFFFFF', stroke: '#141416', shadow: 12, rot: -3, maxW: 1000 });
    styledText(ctx, 'YOUNGER?!', 560, 300, 190, { fill: '#FFD43B', stroke: '#3A2A08', shadow: 14, rot: -3, maxW: 1000 });
    { const x = 420, y = 900, txt = '300 PIECES → 1'; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.04); setFont(ctx, 'Montserrat', 66); const w = ctx.measureText(txt).width + 80;
      ctx.fillStyle = '#E63946'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-w / 2, -52, w, 104, 22); ctx.fill(); ctx.stroke(); ctx.restore();
      styledText(ctx, txt, x, y + 2, 66, { fill: '#FFFFFF', shadow: 0, rot: -2.3 }); }
    const o = document.createElement('canvas'); o.width = 1280; o.height = 720; const gg = o.getContext('2d'); gg.imageSmoothingQuality = 'high'; gg.drawImage(cv, 0, 0, 1280, 720); return o.toDataURL('image/jpeg', 0.92);
  });
  fs.writeFileSync(process.argv[2], Buffer.from(d.split(',')[1], 'base64')); await b.close();
})();
