// Thumbnail (1280x720): the staircase of ages. America (1776) on the bottom step, then Nepal (1768),
// Great Britain (1707, the pre-1801 Union flag) and San Marino (301 AD) on top. Every hand visible.
// node thumbnail.cjs out.jpg
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await pg.goto('file://' + path.resolve(__dirname, '..', 'dist', 'older_long.html') + '?render=1'); await pg.waitForFunction(() => window.READY === true);
  const data = await pg.evaluate(() => {
    const cv = document.getElementById('cv'), ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0);
    const c = cm(-10, 30, 7.0, W / 2, 560); bmap(ctx, c, 'wide');
    ctx.save(); ctx.globalAlpha = 0.15; ctx.fillStyle = '#FFF6D0'; ctx.fillRect(0, 0, W, H); ctx.restore();
    const vg = ctx.createLinearGradient(0, 0, W, 0); vg.addColorStop(0, 'rgba(8,24,31,0.55)'); vg.addColorStop(0.5, 'rgba(8,24,31,0.1)'); vg.addColorStop(1, 'rgba(8,24,31,0)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
    // the staircase
    const steps = [[880, 1000, 300], [1160, 880, 300], [1440, 740, 300], [1720, 590, 330]];
    steps.forEach(([x, top, w], i) => { ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(x - w / 2 + 14, top + 14, w, H - top); ctx.fillStyle = '#D9C48A'; ctx.strokeStyle = '#141416'; ctx.lineWidth = 6; ctx.fillRect(x - w / 2, top, w, H - top + 10); ctx.strokeRect(x - w / 2, top, w, H - top + 10);
      ctx.fillStyle = '#EADBA8'; ctx.beginPath(); ctx.moveTo(x - w / 2, top); ctx.lineTo(x - w / 2 + 34, top - 34); ctx.lineTo(x + w / 2 + 34, top - 34); ctx.lineTo(x + w / 2, top); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#B8A46C'; ctx.beginPath(); ctx.moveTo(x + w / 2, top); ctx.lineTo(x + w / 2 + 34, top - 34); ctx.lineTo(x + w / 2 + 34, H + 10); ctx.lineTo(x + w / 2, H + 10); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); });
    const cast = [['us_rebel', 880, 995, 250, '1776', '#22306E'], ['np', 1160, 875, 250, '1768', '#22306E'], ['gb_king', 1440, 735, 260, '1707', '#22306E'], ['sm', 1730, 585, 280, '301 AD', '#141416']];
    const badge = (x, y, txt, bg) => { ctx.save(); setFont(ctx, 'Montserrat', 54); const w = ctx.measureText(txt).width + 46; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 6; ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(x - w / 2, y - 40, w, 80, 14); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.strokeStyle = '#FFF'; ctx.lineWidth = 5; ctx.stroke(); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, x, y + 3); ctx.restore(); };
    cast.forEach(([nm, x, feet, w, yr, bg]) => { person(ctx, nm, x, feet, w, {}); badge(x, feet - w * 1.66, yr, bg); });
    styledText(ctx, 'OLDER THAN', 470, 230, 150, { fill: '#FFFFFF', stroke: '#141416', shadow: 16, rot: -2, maxW: 880 });
    styledText(ctx, 'AMERICA?!', 450, 410, 170, { fill: '#FFD43B', stroke: '#3A2A08', shadow: 16, rot: -2, maxW: 860 });
    { ctx.save(); ctx.translate(380, 590); ctx.rotate(-0.03); setFont(ctx, "Montserrat", 62); const t = '250 VS 1,725 YEARS', w = ctx.measureText(t).width + 70; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 8; ctx.fillStyle = '#E8434B'; ctx.beginPath(); ctx.roundRect(-w / 2, -52, w, 104, 26); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.strokeStyle = '#FFF'; ctx.lineWidth = 6; ctx.stroke(); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(t, 0, 4); ctx.restore(); }
    const o = document.createElement('canvas'); o.width = 1280; o.height = 720; const gg = o.getContext('2d'); gg.imageSmoothingQuality = 'high'; gg.drawImage(cv, 0, 0, 1280, 720); return o.toDataURL('image/jpeg', 0.93);
  });
  fs.writeFileSync(process.argv[2], Buffer.from(data.split(',')[1], 'base64')); await b.close();
})();
