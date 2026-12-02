// Atlasly profile picture in the channel's existing look: a real-world globe (Natural Earth, orthographic) between two
// white face profiles on a starry navy disc, with ATLASLY curved along the top and WORLD along the bottom.
//   node make_dp_globe.cjs out/atlasly_dp_globe.png
const fs = require('fs'), path = require('path'); const { chromium } = require('playwright');
const V = path.join(__dirname, '..');
const F = p => 'data:font/woff2;base64,' + fs.readFileSync(path.join(V, 'chicago-short', 'assets', 'fonts', p)).toString('base64');
const GEO = fs.readFileSync(path.join(V, 'oil-short-v2', 'src', 'geo_data.js'), 'utf8');
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 800, height: 800 } });
  await pg.setContent(`<style>@font-face{font-family:M;font-weight:800;src:url(${F('montserrat-latin-800-normal.woff2')})}</style><canvas id=c width=800 height=800></canvas><script>${GEO}</script>`);
  const data = await pg.evaluate(async () => {
    await document.fonts.load('800 100px M'); const c = document.getElementById('c'), g = c.getContext('2d'), S = 800, C = 400;
    // starry navy disc
    let gr = g.createRadialGradient(C, C, 50, C, C, 420); gr.addColorStop(0, '#1B4766'); gr.addColorStop(1, '#0A1E30'); g.fillStyle = gr; g.fillRect(0, 0, S, S);
    let s = 7; const r = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; g.fillStyle = '#FFF';
    for (let i = 0; i < 70; i++) { const x = r() * S, y = r() * S, d = Math.hypot(x - C, y - C); if (d < 250 || d > 395) continue; g.globalAlpha = 0.4 + 0.6 * r(); g.beginPath(); g.arc(x, y, 1 + r() * 2.2, 0, 7); g.fill(); } g.globalAlpha = 1;
    // globe: orthographic, centred on the Atlantic so Africa, Europe and the Americas show
    const R = 182, l0 = -15 * Math.PI / 180, p0 = 15 * Math.PI / 180;
    const proj = (lon, lat) => { const l = lon * Math.PI / 180 - l0, p = lat * Math.PI / 180, cc = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l);
      let x = Math.cos(p) * Math.sin(l), y = Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l); if (cc < 0) { const m = Math.hypot(x, y) || 1; x /= m; y /= m; } return [C + R * x, C - R * y, cc]; };
    g.save(); g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowBlur = 30; gr = g.createRadialGradient(C - 60, C - 70, 20, C, C, R); gr.addColorStop(0, '#4FA3E0'); gr.addColorStop(1, '#1D5E9E'); g.fillStyle = gr; g.beginPath(); g.arc(C, C, R, 0, 7); g.fill(); g.restore();
    g.save(); g.beginPath(); g.arc(C, C, R, 0, 7); g.clip(); const land = new Path2D();
    for (const ring of GEO.wide) { let any = false; const pts = []; for (let i = 0; i < ring.length; i += 2) { const q = proj(ring[i], ring[i + 1]); if (q[2] > 0) any = true; pts.push(q); } if (!any) continue; pts.forEach((q, i) => i ? land.lineTo(q[0], q[1]) : land.moveTo(q[0], q[1])); land.closePath(); }
    gr = g.createLinearGradient(0, C - R, 0, C + R); gr.addColorStop(0, '#6DBE4F'); gr.addColorStop(0.55, '#4E9E3A'); gr.addColorStop(1, '#3F8A33'); g.fillStyle = gr; g.fill(land, 'evenodd'); g.strokeStyle = 'rgba(20,50,30,0.6)'; g.lineWidth = 1.5; g.stroke(land);
    gr = g.createRadialGradient(C - 70, C - 80, 10, C, C, R * 1.05); gr.addColorStop(0, 'rgba(255,255,255,0.28)'); gr.addColorStop(0.6, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(0,0,30,0.35)'); g.fillStyle = gr; g.fillRect(C - R, C - R, R * 2, R * 2); g.restore();
    g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 3; g.beginPath(); g.arc(C, C, R, 0, 7); g.stroke();
    // two white face profiles looking at the globe
    const P = [[0.26, -0.05], [0.35, 0.06], [0.395, 0.2], [0.38, 0.29], [0.375, 0.32], [0.415, 0.39], [0.47, 0.46], [0.43, 0.49], [0.405, 0.505], [0.425, 0.555], [0.405, 0.59], [0.43, 0.635], [0.40, 0.68], [0.38, 0.71], [0.41, 0.775], [0.37, 0.83], [0.31, 0.86], [0.29, 0.98], [0.29, 1.1]];
    const face = (sd) => { const H = 430, top = C - H * 0.5, x0 = C - sd * (R + 14 + 0.47 * H); g.beginPath(); g.moveTo(x0 - sd * 400, top - 40);
      const Q = P.map(([px, py]) => [x0 + sd * px * H, top + py * H]); g.lineTo(...Q[0]); for (let i = 1; i < Q.length - 1; i++) { const mx = (Q[i][0] + Q[i + 1][0]) / 2, my = (Q[i][1] + Q[i + 1][1]) / 2; g.quadraticCurveTo(Q[i][0], Q[i][1], mx, my); } g.lineTo(...Q[Q.length - 1]); g.lineTo(x0 - sd * 400, top + 1.1 * H); g.closePath();
      g.save(); g.shadowColor = 'rgba(0,0,0,0.4)'; g.shadowBlur = 16; g.fillStyle = '#F4F7FA'; g.fill(); g.restore(); };
    g.save(); g.beginPath(); g.arc(C, C, 300, 0, 7); g.clip(); face(1); face(-1); g.restore();
    // ring + curved text
    g.strokeStyle = '#F4F7FA'; g.lineWidth = 6; g.beginPath(); g.arc(C, C, 300, 0, 7); g.stroke();
    const arcText = (t, rad, top, size, sp) => { g.font = '800 ' + size + 'px M'; g.fillStyle = '#FFFFFF'; g.textAlign = 'center'; g.textBaseline = 'middle'; const ws = [...t].map(ch => g.measureText(ch).width + sp), tot = ws.reduce((a, b) => a + b, 0) - sp;
      let a = (top ? -Math.PI / 2 : Math.PI / 2) + (top ? -1 : 1) * tot / 2 / rad; [...t].forEach((ch, i) => { const step = ws[i] / rad, am = a + (top ? 1 : -1) * (ws[i] - sp) / 2 / rad;
        g.save(); g.translate(C + Math.cos(am) * rad, C + Math.sin(am) * rad); g.rotate(am + (top ? Math.PI / 2 : -Math.PI / 2)); g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillText(ch, 3, 3); g.fillStyle = '#FFF'; g.fillText(ch, 0, 0); g.restore(); a += (top ? 1 : -1) * step; }); };
    arcText('ATLASLY', 345, true, 74, 8); arcText('WORLD', 348, false, 50, 10);
    for (const sd of [-1, 1]) { g.fillStyle = '#F4D03F'; g.beginPath(); g.arc(C + sd * 345, C, 9, 0, 7); g.fill(); }
    return c.toDataURL('image/png');
  });
  fs.writeFileSync(process.argv[2], Buffer.from(data.split(',')[1], 'base64')); await b.close();
})();
