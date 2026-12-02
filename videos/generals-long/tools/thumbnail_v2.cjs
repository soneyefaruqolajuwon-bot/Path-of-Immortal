// Thumbnail v2 (1280x720): the map is ripped open to reveal Alexander (Alexander Mosaic, public domain) in warm gold;
// Napoleon (Saint Helena postcard, public domain) is a torn grey scrap in the cold corner with a red LOST 7 stamp;
// a gold laurel wreath around a giant 0 bridges the tear. node thumbnail_v2.cjs out.jpg
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const img = f => 'data:image/jpeg;base64,' + fs.readFileSync(path.resolve(__dirname, '..', 'assets', 'photos', f)).toString('base64');
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await pg.goto('file://' + path.resolve(__dirname, '..', 'dist', 'generals_long.html') + '?render=1'); await pg.waitForFunction(() => window.READY === true);
  const data = await pg.evaluate(async ([A, N]) => {
    const load = s => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = s; });
    const alex = await load(A), nap = await load(N);
    const cv = document.getElementById('cv'), ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0);
    // 1) the map, graded cold on the left
    bmap(ctx, cm(40, 36, 9.5, W / 2, 560), 'wide');
    let g = ctx.createLinearGradient(0, 0, 1100, 0); g.addColorStop(0, 'rgba(10,25,45,0.72)'); g.addColorStop(1, 'rgba(10,25,45,0.15)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // 2) the tear: a jagged edge running top to bottom
    const r = rnd(7), edge = []; for (let y = -20; y <= H + 20; y += 34) edge.push([lerp(930, 690, y / H) + (r() - 0.5) * 70, y]);
    const tear = new Path2D(); tear.moveTo(W + 10, -20); edge.forEach(([x, y]) => tear.lineTo(x, y)); tear.lineTo(W + 10, H + 20); tear.closePath();
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 40; ctx.shadowOffsetX = -14; ctx.fillStyle = '#F2E6C8'; ctx.translate(-16, 0); ctx.fill(tear); ctx.restore();   // paper lip
    ctx.save(); ctx.clip(tear);
    ctx.filter = 'contrast(1.32) saturate(1.45) brightness(1.0)'; ctx.drawImage(alex, 170, 70, 600, 470, 640, -40, 1500, 1175); ctx.filter = 'none';   // Alexander's face, huge
    g = ctx.createRadialGradient(1320, 430, 60, 1320, 430, 900); g.addColorStop(0, 'rgba(255,214,110,0.30)'); g.addColorStop(1, 'rgba(255,160,40,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'screen'; for (let i = 0; i < 9; i++) { const a = -2.4 + i * 0.22; ctx.fillStyle = 'rgba(255,220,140,0.06)'; ctx.beginPath(); ctx.moveTo(1320, 330); ctx.lineTo(1320 + Math.cos(a) * 1600, 330 + Math.sin(a) * 1600); ctx.lineTo(1320 + Math.cos(a + 0.08) * 1600, 330 + Math.sin(a + 0.08) * 1600); ctx.closePath(); ctx.fill(); }
    g = ctx.createRadialGradient(W, 0, 40, W, 0, 620); g.addColorStop(0, 'rgba(40,22,8,0.55)'); g.addColorStop(1, 'rgba(40,22,8,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);   // darken the beige top-right corner
    ctx.restore();
    // 3) Napoleon: a torn grey scrap, tilted, with a red stamp
    ctx.save(); ctx.translate(300, 790); ctx.rotate(-0.09);
    const sc = new Path2D(), rr = rnd(3), Wd = 430, Ht = 470; sc.moveTo(-Wd / 2, -Ht / 2); for (let x = -Wd / 2; x <= Wd / 2; x += 24) sc.lineTo(x, -Ht / 2 + (rr() - 0.5) * 16); for (let y = -Ht / 2; y <= Ht / 2; y += 24) sc.lineTo(Wd / 2 + (rr() - 0.5) * 16, y); for (let x = Wd / 2; x >= -Wd / 2; x -= 24) sc.lineTo(x, Ht / 2 + (rr() - 0.5) * 16); for (let y = Ht / 2; y >= -Ht / 2; y -= 24) sc.lineTo(-Wd / 2 + (rr() - 0.5) * 16, y); sc.closePath();
    ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14; ctx.fillStyle = '#EDE6D6'; ctx.fill(sc); ctx.shadowColor = 'transparent';
    ctx.save(); ctx.scale(0.92, 0.92); ctx.clip(sc); ctx.filter = 'grayscale(1) contrast(1.15) brightness(0.85)'; ctx.drawImage(nap, 150, 100, 520, 560, -Wd / 2, -Ht / 2, Wd, Ht); ctx.filter = 'none'; ctx.restore();
    ctx.save(); ctx.rotate(-0.2); setFont(ctx, 'Montserrat', 104); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const tw = ctx.measureText('LOST 7').width + 70;
    ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6; ctx.fillStyle = 'rgba(255,248,236,0.92)'; ctx.fillRect(-tw / 2, -74, tw, 148); ctx.shadowColor = 'transparent';   // filled stamp so it reads at phone size
    ctx.strokeStyle = '#B00A14'; ctx.lineWidth = 18; ctx.strokeRect(-tw / 2, -74, tw, 148); ctx.lineJoin = 'round'; ctx.lineWidth = 6; ctx.strokeStyle = '#5A0006'; ctx.strokeText('LOST 7', 0, 6); ctx.fillStyle = '#C8101C'; ctx.fillText('LOST 7', 0, 6); ctx.restore(); ctx.restore();
    // 4) the laurel wreath with a giant 0, bridging the tear
    const cx = 800, cy = 600, R = 175;
    for (const sd of [-1, 1]) for (let i = 0; i < 11; i++) { const a = Math.PI / 2 + sd * (0.35 + i * 0.24), x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R;
      ctx.save(); ctx.translate(x, y); ctx.rotate(a + sd * 0.9); const lg = ctx.createLinearGradient(-30, 0, 30, 0); lg.addColorStop(0, '#FFE58A'); lg.addColorStop(1, '#C9921E'); ctx.fillStyle = lg; ctx.strokeStyle = '#3A2A08'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.ellipse(0, 0, 44, 18, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
    styledText(ctx, '0', cx, cy - 8, 300, { fill: '#FFD43B', stroke: '#3A2A08', shadow: 22 });
    ctx.save(); ctx.translate(cx, cy + 205); ctx.rotate(-0.03); ctx.fillStyle = '#B3121B'; ctx.strokeStyle = '#FFF'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-200, -40); ctx.lineTo(200, -40); ctx.lineTo(170, 0); ctx.lineTo(200, 40); ctx.lineTo(-200, 40); ctx.lineTo(-170, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    setFont(ctx, 'Montserrat', 54); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('LOSSES', 0, 4); ctx.restore();
    // 5) title
    styledText(ctx, 'NEVER', 330, 140, 180, { fill: '#FFFFFF', stroke: '#08181F', shadow: 20, rot: -4, maxW: 600 }); styledText(ctx, 'LOST', 470, 300, 200, { fill: '#FFD43B', stroke: '#3A2A08', shadow: 20, rot: -4, maxW: 560 });
    const o = document.createElement('canvas'); o.width = 1280; o.height = 720; const og = o.getContext('2d'); og.imageSmoothingQuality = 'high'; og.drawImage(cv, 0, 0, 1280, 720); return o.toDataURL('image/jpeg', 0.93);
  }, [img('alexander_mosaic.jpg'), img('napoleon_st_helena.jpg')]);
  fs.writeFileSync(process.argv[2], Buffer.from(data.split(',')[1], 'base64')); await b.close();
})();
