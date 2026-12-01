// Two thumbnail concepts (1280x720) for the resource-curse long-form.  node thumbnail.cjs outA.jpg outB.jpg
// A: split — Norway glowing gold with a fat piggy bank vs Venezuela burning red with an empty shelf; "SAME OIL. OPPOSITE FATE."
// B: Botswana — one of the poorest countries on Earth, holding a giant diamond, next to a red oil derrick; "DIAMONDS SAVED THEM?"
// Both readable without the title, bright, one focal mystery each; bottom-right kept clear for the timestamp.
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await pg.goto('file://' + path.resolve(__dirname, '..', 'dist', 'oil_long.html') + '?render=1'); await pg.waitForFunction(() => window.READY === true);
  const shot = v => pg.evaluate(v => {
    const cv = document.getElementById('cv'), ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0);
    const bright = () => { ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = '#FFF6D0'; ctx.fillRect(0, 0, W, H); ctx.restore(); };
    if (v === 'A') {
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W / 2, H); ctx.clip(); const cL = cm(12, 64, 22, W / 4, 600); bmap(ctx, cL, 'eu'); bright(); hi(ctx, cL, 'norm', '#E0B43A', 0.95, '#FFF2B0');
      ctx.save(); const g = ctx.createRadialGradient(W / 4, 560, 40, W / 4, 560, 520); g.addColorStop(0, 'rgba(255,230,140,0.45)'); g.addColorStop(1, 'rgba(255,230,140,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W / 2, H); ctx.restore();
      person(ctx, 'no_pig', W / 4 - 160, 1070, 330); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(W / 2, 0, W / 2, H); ctx.clip(); const cR = cm(-66, 8, 60, W * 0.75, 600); bmap(ctx, cR, 'car'); hi(ctx, cR, 'ven', '#C0392B', 0.95, '#FF8A8A');
      derrick(ctx, W * 0.75 + 220, 800, 2.2, 1, 0.3); person(ctx, 've_leader', W * 0.75 - 200, 1070, 320); ctx.restore();
      ctx.fillStyle = '#F4D03F'; ctx.fillRect(W / 2 - 6, 0, 12, H);
      styledText(ctx, 'SAME OIL.', W / 2, 150, 150, { fill: '#FFFFFF', stroke: '#141416', shadow: 14, rot: -3, maxW: 1300 });
      styledText(ctx, 'OPPOSITE FATE', W / 2, 300, 130, { fill: '#FFD43B', stroke: '#3A2A08', shadow: 14, rot: -3, maxW: 1300 });
      const tag = (x, y, txt, bg) => { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.05); setFont(ctx, 'Montserrat', 70); const w = ctx.measureText(txt).width + 70; ctx.fillStyle = bg; ctx.strokeStyle = '#FFF'; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(-w / 2, -54, w, 108, 24); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 3); ctx.restore(); };
      tag(W / 4 + 60, 450, '$2 TRILLION', '#1E9E57'); tag(W * 0.75 + 20, 450, '+1,000,000%', '#B3121B');
    } else {
      const c = cm(23.5, -22.5, 70, W * 0.42, 560); bmap(ctx, c, 'afr'); bright(); hi(ctx, c, 'bwa', '#75AADB', 0.95, '#E0F2FF');
      const [ox, oy] = [W * 0.42 + 40, 520]; ctx.save(); const g = ctx.createRadialGradient(ox, oy, 10, ox, oy, 360); g.addColorStop(0, 'rgba(190,245,255,0.75)'); g.addColorStop(1, 'rgba(190,245,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ox, oy, 360, 0, 7); ctx.fill(); ctx.restore();
      styledText(ctx, '💎', ox, oy, 300, { shadow: 0 });
      person(ctx, 'seretse', 340, 1060, 400);
      // (no second focal point: the diamond is the mystery)
      styledText(ctx, 'DIAMONDS', 1300, 150, 140, { fill: '#FFFFFF', stroke: '#141416', shadow: 14, rot: -3, maxW: 1100 });
      styledText(ctx, 'SAVED THEM?', 1300, 300, 140, { fill: '#FFD43B', stroke: '#3A2A08', shadow: 14, rot: -3, maxW: 1100 });
      { const x = 520, y = 160, txt = 'POOREST · 1966'; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.04); setFont(ctx, 'Montserrat', 56); const w = ctx.measureText(txt).width + 70; ctx.fillStyle = '#B3121B'; ctx.strokeStyle = '#FFF'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-w / 2, -46, w, 92, 20); ctx.fill(); ctx.stroke(); ctx.restore(); styledText(ctx, txt, x, y + 2, 56, { fill: '#FFF', shadow: 0, rot: -2.3 }); }
    }
    const o = document.createElement('canvas'); o.width = 1280; o.height = 720; const gg = o.getContext('2d'); gg.imageSmoothingQuality = 'high'; gg.drawImage(cv, 0, 0, 1280, 720); return o.toDataURL('image/jpeg', 0.92);
  }, v);
  fs.writeFileSync(process.argv[2], Buffer.from((await shot('A')).split(',')[1], 'base64'));
  fs.writeFileSync(process.argv[3], Buffer.from((await shot('B')).split(',')[1], 'base64'));
  await b.close();
})();
