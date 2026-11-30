// Thumbnail C (1280x720): the famous circle — more people live inside it than outside it. A curiosity gap that complements the
// title "90% of Earth Is Almost Empty" instead of repeating it. Bottom-right kept clear.
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await pg.goto('file://' + path.resolve(__dirname, '..', 'dist', 'empty_long.html') + '?render=1'); await pg.waitForFunction(() => window.READY === true);
  const d = await pg.evaluate(() => {
    const cv = document.getElementById('cv'), ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0);
    const c = cam(62, 18, 6.2, W / 2 + 40, 560);
    drawMap(ctx, c); ctx.save(); ctx.globalAlpha = 0.3; ctx.fillStyle = '#0B2A3A'; ctx.fillRect(0, 0, W, H); ctx.restore(); fillKeyC(ctx, c, 'wide', '#6E8A78', 0.75, '#9FC0B0');
    mapLights(ctx, c, 2.0);
    // geodesic circle, 2,500 miles (~4,000 km) around a point near Myanmar
    const lat0 = 21.5 * Math.PI / 180, lon0 = 99.6 * Math.PI / 180, dd = 4000 / 6371, pts = [];
    for (let i = 0; i <= 180; i++) { const br = i / 180 * 2 * Math.PI; const la = Math.asin(Math.sin(lat0) * Math.cos(dd) + Math.cos(lat0) * Math.sin(dd) * Math.cos(br)); const lo = lon0 + Math.atan2(Math.sin(br) * Math.sin(dd) * Math.cos(lat0), Math.cos(dd) - Math.sin(lat0) * Math.sin(la)); pts.push(P(c, lo * 180 / Math.PI, la * 180 / Math.PI)); }
    ctx.save(); ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath();
    ctx.fillStyle = 'rgba(255,212,59,0.16)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,212,59,0.45)'; ctx.lineWidth = 34; ctx.stroke(); ctx.strokeStyle = '#FFD43B'; ctx.lineWidth = 12; ctx.shadowColor = '#FFD43B'; ctx.shadowBlur = 30; ctx.stroke(); ctx.restore();
    styledText(ctx, 'MORE PEOPLE IN HERE', 760, 110, 100, { fill: '#FFD43B', stroke: '#3A2A08', shadow: 12, rot: -3, maxW: 1100 });
    const [ax, ay] = P(c, 99.6, 21.5); sarrow(ctx, 1180, 175, ax - 60, ay - 160, 1, '#FFD43B', 16);
    styledText(ctx, '…THAN OUT HERE', 470, 820, 96, { fill: '#FFFFFF', stroke: '#141416', shadow: 10, rot: -3, maxW: 900 });
    const o = document.createElement('canvas'); o.width = 1280; o.height = 720; const gg = o.getContext('2d'); gg.imageSmoothingQuality = 'high'; gg.drawImage(cv, 0, 0, 1280, 720); return o.toDataURL('image/jpeg', 0.92);
  });
  fs.writeFileSync(process.argv[2], Buffer.from(d.split(',')[1], 'base64')); await b.close();
})();
