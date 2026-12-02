// Thumbnail (1280x720) for 'Generals Who Never Lost a Battle': the Alexander Mosaic (Pompeii, public domain) framed
// large and glowing ("0 LOSSES") against Napoleon on Saint Helena (old postcard, public domain) small and dimmed
// ("LOST 7"), over the Mapheld map with Alexander's campaign route. node thumbnail.cjs out.jpg
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const img = f => 'data:image/jpeg;base64,' + fs.readFileSync(path.resolve(__dirname, '..', 'assets', 'photos', f)).toString('base64');
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await pg.goto('file://' + path.resolve(__dirname, '..', 'dist', 'generals_long.html') + '?render=1'); await pg.waitForFunction(() => window.READY === true);
  const data = await pg.evaluate(async ([A, N]) => {
    const load = s => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = s; });
    const alex = await load(A), nap = await load(N);
    const cv = document.getElementById('cv'), ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0);
    const c = cm(45, 33, 11, W / 2 + 120, 560); bmap(ctx, c, 'wide');
    ctx.save(); ctx.globalAlpha = 0.12; ctx.fillStyle = '#FFF6D0'; ctx.fillRect(0, 0, W, H); ctx.restore();
    routeLine(ctx, c, AX, 1, '#F4D03F', 12);
    const frame = (im, sx, sy, sw, sh, x, y, w, h, rot, glow, gray) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
      if (glow) { ctx.shadowColor = 'rgba(255,215,90,0.95)'; ctx.shadowBlur = 70; } else { ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14; }
      ctx.fillStyle = glow ? '#F4D03F' : '#2A2A2E'; ctx.fillRect(-w / 2 - 18, -h / 2 - 18, w + 36, h + 36); ctx.shadowColor = 'transparent';
      if (gray) ctx.filter = 'grayscale(0.75) brightness(0.8) contrast(1.05)'; ctx.drawImage(im, sx, sy, sw, sh, -w / 2, -h / 2, w, h); ctx.filter = 'none';
      ctx.strokeStyle = glow ? '#FFF2B0' : '#555'; ctx.lineWidth = 5; ctx.strokeRect(-w / 2, -h / 2, w, h); ctx.restore(); };
    // Napoleon (left, smaller, dimmed): crop the figure, drop the caption corner
    frame(nap, 150, 110, 520, 560, 400, 690, 440, 474, -0.05, false, true);
    // Alexander (right, big, glowing): crop the face, armour and horse's head
    frame(alex, 240, 85, 540, 422, 1290, 560, 860, 672, 0.03, true, false);
    const tag = (x, y, txt, bg, size, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); setFont(ctx, 'Montserrat', size); const w = ctx.measureText(txt).width + size * 0.9;
      ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8; ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -size * 0.72, w, size * 1.44, 22); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.strokeStyle = '#FFF'; ctx.lineWidth = 7; ctx.stroke();
      ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 4); ctx.restore(); };
    tag(400, 975, "LOST 7", '#C8202A', 80, -0.05); tag(1020, 860, '0 LOSSES', '#1E9E57', 104, 0.03);
    styledText(ctx, 'NEVER', 420, 140, 170, { fill: '#FFFFFF', stroke: '#141416', shadow: 18, rot: -4, maxW: 760 });
    styledText(ctx, 'LOST', 420, 300, 190, { fill: '#FFD43B', stroke: '#3A2A08', shadow: 18, rot: -4, maxW: 760 });
    const o = document.createElement('canvas'); o.width = 1280; o.height = 720; const g = o.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(cv, 0, 0, 1280, 720); return o.toDataURL('image/jpeg', 0.93);
  }, [img('alexander_mosaic.jpg'), img('napoleon_st_helena.jpg')]);
  fs.writeFileSync(process.argv[2], Buffer.from(data.split(',')[1], 'base64')); await b.close();
})();
