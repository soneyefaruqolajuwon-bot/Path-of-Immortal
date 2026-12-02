// Atlasly profile picture (800x800): a gold map pin with a bold "A", over a faint globe grid in the channel palette.
const fs = require('fs'), path = require('path'); const { chromium } = require('playwright');
const F = p => 'data:font/woff2;base64,' + fs.readFileSync(path.join(__dirname, '..', 'chicago-short', 'assets', 'fonts', p)).toString('base64');
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 800, height: 800 } });
  await pg.setContent(`<style>@font-face{font-family:M;font-weight:800;src:url(${F('montserrat-latin-800-normal.woff2')})}</style><canvas id=c width=800 height=800></canvas>`);
  const data = await pg.evaluate(async () => {
    await document.fonts.load('800 100px M'); const c = document.getElementById('c'), g = c.getContext('2d'), S = 800, cx = 400;
    let gr = g.createRadialGradient(400, 340, 60, 400, 400, 560); gr.addColorStop(0, '#2C6A78'); gr.addColorStop(0.55, '#1E4D5C'); gr.addColorStop(1, '#0D2B36'); g.fillStyle = gr; g.fillRect(0, 0, S, S);
    // faint globe: circle + meridians + parallels
    g.save(); g.translate(400, 400); g.strokeStyle = 'rgba(244,208,63,0.16)'; g.lineWidth = 5; const R = 330;
    g.beginPath(); g.arc(0, 0, R, 0, 7); g.stroke();
    for (const k of [0.35, 0.7]) { g.beginPath(); g.ellipse(0, 0, R * k, R, 0, 0, 7); g.stroke(); }
    g.beginPath(); g.moveTo(0, -R); g.lineTo(0, R); g.stroke();
    for (const y of [-0.5, 0, 0.5]) { const yy = y * R, w = Math.sqrt(R * R - yy * yy); g.beginPath(); g.moveTo(-w, yy); g.lineTo(w, yy); g.stroke(); }
    g.restore();
    // shadow under the pin
    g.fillStyle = 'rgba(0,0,0,0.35)'; g.beginPath(); g.ellipse(cx, 706, 130, 26, 0, 0, 7); g.fill();
    // the pin (teardrop)
    const pin = new Path2D(), hr = 238, hy = 318, tip = 690; const a = Math.asin(hr / (tip - hy));
    pin.moveTo(cx, tip); pin.lineTo(cx - hr * Math.cos(a), hy + hr * Math.sin(a)); pin.arc(cx, hy, hr, Math.PI - a, a, false); pin.closePath();
    g.save(); g.shadowColor = 'rgba(0,0,0,0.45)'; g.shadowBlur = 30; g.shadowOffsetY = 14; gr = g.createLinearGradient(0, 80, 0, 690); gr.addColorStop(0, '#FFE27A'); gr.addColorStop(1, '#E0A91E'); g.fillStyle = gr; g.fill(pin); g.restore();
    g.lineJoin = 'round'; g.lineWidth = 16; g.strokeStyle = '#141416'; g.stroke(pin);
    // inner disc + the A
    g.fillStyle = '#1E4D5C'; g.beginPath(); g.arc(cx, hy, 176, 0, 7); g.fill(); g.lineWidth = 10; g.stroke();
    g.font = '800 280px M'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = 'rgba(0,0,0,0.4)'; g.fillText('A', cx + 7, hy + 102 + 9);
    g.fillStyle = '#FFFFFF'; g.fillText('A', cx, hy + 102);
    return c.toDataURL('image/png');
  });
  fs.writeFileSync(process.argv[2], Buffer.from(data.split(',')[1], 'base64')); await b.close();
})();
