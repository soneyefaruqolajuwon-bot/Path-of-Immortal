// Thumbnail E (1280x720): "banned... still used?!" — the front door is padlocked (US ban on chips to China), but a glowing server in
// Malaysia streams its power into China over a data line ending in a laptop login. Readable without the title; bottom-right kept clear.
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await pg.goto('file://' + path.resolve(__dirname, '..', 'dist', 'nvidia_long.html') + '?render=1'); await pg.waitForFunction(() => window.READY === true);
  const d = await pg.evaluate(() => {
    const cv = document.getElementById('cv'), ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0);
    const c = { cx: 112, cy: -mercY(16), z: 20.5, rot: 0, tilt: 1, sx: W * 0.62, sy: H * 0.56 };
    drawMap(ctx, c); ctx.save(); ctx.globalAlpha = 0.22; ctx.fillStyle = '#FFF6D0'; ctx.fillRect(0, 0, W, H); ctx.restore();
    fillKey(ctx, c, 'chn', 'rgba(255,60,60,0.38)', 1); chinaWall(ctx, c, 1, 0.3, 1.6);
    const L = pts => pts.map(p => P(c, p[0], p[1]));
    // the side window: data line Johor -> Shanghai
    const sp = L([[103.9, 1.6], [110.5, 11], [117, 21], [121.4, 31.2]]);
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); sp.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.strokeStyle = 'rgba(37,227,255,0.35)'; ctx.lineWidth = 46; ctx.stroke(); ctx.strokeStyle = '#0B2A3A'; ctx.lineWidth = 22; ctx.stroke(); ctx.strokeStyle = '#25E3FF'; ctx.lineWidth = 12; ctx.setLineDash([10, 18]); ctx.stroke(); ctx.restore();
    // the server in Malaysia, glowing
    const [jx, jy] = sp[0]; ctx.save(); const g = ctx.createRadialGradient(jx, jy - 120, 10, jx, jy - 120, 260); g.addColorStop(0, 'rgba(118,255,120,0.55)'); g.addColorStop(1, 'rgba(118,255,120,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(jx, jy - 120, 260, 0, 7); ctx.fill(); ctx.restore();
    rack(ctx, jx, jy + 70, 1.9, 1, 0.4); chipIcon(ctx, jx, jy - 140, 1.5, 1);
    styledText(ctx, 'MALAYSIA', jx, jy + 130, 52, { fill: '#FFFFFF', stroke: '#141416', shadow: 8 });
    // the login in Shanghai
    const [lx, ly] = sp[sp.length - 1]; ctx.save(); ctx.translate(lx + 10, ly - 30); ctx.fillStyle = '#2B2F33'; ctx.strokeStyle = '#141416'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-90, -70, 180, 120, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#25E3FF'; ctx.fillRect(-76, -56, 152, 92); ctx.fillStyle = '#5A5F66'; ctx.beginPath(); ctx.moveTo(-120, 50); ctx.lineTo(120, 50); ctx.lineTo(100, 74); ctx.lineTo(-100, 74); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-50, -26, 100, 22); ctx.fillStyle = '#2ECC71'; ctx.beginPath(); ctx.roundRect(-50, 4, 100, 24, 6); ctx.fill(); ctx.restore();
    chip(ctx, 'LOGIN ✓', lx + 10, ly - 130, 1, { size: 44, bg: '#1E9E57', stroke: '#FFFFFF' });
    // the front door: padlocked at China's border
    const [px, py] = P(c, 108.5, 21.5); ctx.save(); ctx.translate(px - 40, py); ctx.lineWidth = 7; ctx.strokeStyle = '#141416';
    ctx.beginPath(); ctx.arc(0, -60, 46, Math.PI, 0); ctx.lineWidth = 22; ctx.strokeStyle = '#141416'; ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = '#B8C0C8'; ctx.stroke();
    ctx.fillStyle = '#F4D03F'; ctx.strokeStyle = '#141416'; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(-74, -64, 148, 120, 16); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#141416'; ctx.beginPath(); ctx.arc(0, -16, 14, 0, 7); ctx.fill(); ctx.fillRect(-6, -16, 12, 40); ctx.restore();

    styledText(ctx, 'CHINA', ...P(c, 104, 33.5), 96, { fill: '#FFFFFF', stroke: '#7A0F17', shadow: 10, rot: -3 });
    // headline
    styledText(ctx, 'BANNED…', 440, 300, 150, { fill: '#FFFFFF', stroke: '#141416', shadow: 12, rot: -4, maxW: 820 });
    styledText(ctx, 'STILL USED?!', 440, 470, 150, { fill: '#FFD43B', stroke: '#3A2A08', shadow: 14, rot: -4, maxW: 820 });
    styledText(ctx, 'AI CHIPS', 300, 140, 70, { fill: '#76FF78', stroke: '#0B2A12', shadow: 8, rot: -4 });
    const o = document.createElement('canvas'); o.width = 1280; o.height = 720; const gg = o.getContext('2d'); gg.imageSmoothingQuality = 'high'; gg.drawImage(cv, 0, 0, 1280, 720); return o.toDataURL('image/jpeg', 0.92);
  });
  fs.writeFileSync(process.argv[2], Buffer.from(d.split(',')[1], 'base64')); await b.close();
})();
