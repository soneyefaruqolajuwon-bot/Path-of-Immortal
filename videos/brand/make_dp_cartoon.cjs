// Atlasly profile picture, cartoon style: a bright animated-look globe (real continents, flat colours, thick outlines,
// glossy highlight) with a gold orbit and a little plane, and ATLASLY on a gold ribbon. 800x800.
//   node make_dp_cartoon.cjs out/atlasly_dp_cartoon.png
const fs = require('fs'), path = require('path'); const { chromium } = require('playwright');
const V = path.join(__dirname, '..');
const F = p => 'data:font/woff2;base64,' + fs.readFileSync(path.join(V, 'chicago-short', 'assets', 'fonts', p)).toString('base64');
const GEO = fs.readFileSync(path.join(V, 'oil-short-v2', 'src', 'geo_data.js'), 'utf8');
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 800, height: 800 } });
  await pg.setContent(`<style>@font-face{font-family:M;font-weight:800;src:url(${F('montserrat-latin-800-normal.woff2')})}</style><canvas id=c width=800 height=800></canvas><script>${GEO}</script>`);
  const data = await pg.evaluate(async () => {
    await document.fonts.load('800 100px M'); const c = document.getElementById('c'), g = c.getContext('2d'), S = 800, C = 400, INK = '#0E2238';
    g.lineJoin = 'round'; g.lineCap = 'round';
    // background: navy with a soft glow and stars
    let gr = g.createRadialGradient(C, 360, 60, C, 400, 460); gr.addColorStop(0, '#24557A'); gr.addColorStop(0.5, '#123553'); gr.addColorStop(1, '#081A2B'); g.fillStyle = gr; g.fillRect(0, 0, S, S);
    let s = 11; const r = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
    for (let i = 0; i < 60; i++) { const x = r() * S, y = r() * S; if (Math.hypot(x - C, y - 370) < 300) continue; const rr = 1.5 + r() * 2.5; g.globalAlpha = 0.5 + 0.5 * r(); g.fillStyle = '#FFF'; if (r() < 0.15) { g.save(); g.translate(x, y); g.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, q = k % 2 ? rr : rr * 3.2; g.lineTo(Math.cos(a) * q, Math.sin(a) * q); } g.closePath(); g.fill(); g.restore(); } else { g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill(); } } g.globalAlpha = 1;
    const GX = 400, GY = 350, R = 235;
    // orbit (back half, behind the globe)
    const orbit = (front) => { g.save(); g.translate(GX, GY); g.rotate(-0.32); g.beginPath(); g.ellipse(0, 0, R * 1.32, R * 0.42, 0, front ? 0 : Math.PI, front ? Math.PI : 2 * Math.PI); g.strokeStyle = INK; g.lineWidth = 16; g.stroke(); g.strokeStyle = '#F4D03F'; g.lineWidth = 8; g.stroke(); g.restore(); };
    orbit(false);
    // globe
    const l0 = -25 * Math.PI / 180, p0 = 18 * Math.PI / 180;
    const proj = (lon, lat) => { const l = lon * Math.PI / 180 - l0, p = lat * Math.PI / 180, cc = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l);
      let x = Math.cos(p) * Math.sin(l), y = Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l); if (cc < 0) { const m = Math.hypot(x, y) || 1; x /= m; y /= m; } return [GX + R * x, GY - R * y, cc]; };
    g.save(); g.shadowColor = 'rgba(0,0,0,0.45)'; g.shadowBlur = 40; g.shadowOffsetY = 18; g.fillStyle = '#3FA9F5'; g.beginPath(); g.arc(GX, GY, R, 0, 7); g.fill(); g.restore();
    g.save(); g.beginPath(); g.arc(GX, GY, R, 0, 7); g.clip();
    const land = new Path2D(); for (const ring of GEO.wide) { let any = false; const pts = []; for (let i = 0; i < ring.length; i += 2) { const q = proj(ring[i], ring[i + 1]); if (q[2] > 0.02) any = true; pts.push(q); } if (!any) continue; pts.forEach((q, i) => i ? land.lineTo(q[0], q[1]) : land.moveTo(q[0], q[1])); land.closePath(); }
    g.fillStyle = '#7ED957'; g.fill(land, 'evenodd'); g.strokeStyle = INK; g.lineWidth = 3.5; g.stroke(land);
    // cartoon shading: a darker crescent bottom-right, gloss top-left
    g.save(); g.beginPath(); g.arc(GX, GY, R + 2, 0, 7); g.arc(GX - 46, GY - 52, R * 1.02, 0, 7, true); g.fillStyle = 'rgba(10,40,90,0.28)'; g.fill('evenodd'); g.restore();
    g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 12; g.beginPath(); g.arc(GX, GY, R - 26, Math.PI * 1.08, Math.PI * 1.32); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.arc(GX + Math.cos(Math.PI * 1.4) * (R - 26), GY + Math.sin(Math.PI * 1.4) * (R - 26), 7, 0, 7); g.fill();
    g.restore();
    g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.arc(GX, GY, R, 0, 7); g.stroke();
    // little clouds
    const cloud = (x, y, k) => { g.save(); g.translate(x, y); g.scale(k, k); g.fillStyle = '#FFF'; g.strokeStyle = INK; g.lineWidth = 4 / k; const cp = new Path2D(); cp.arc(-22, 6, 18, 0, 7); cp.arc(0, -6, 24, 0, 7); cp.arc(24, 6, 17, 0, 7); cp.rect(-40, 6, 80, 18); g.stroke(cp); g.fill(cp); g.restore(); };
    cloud(GX + 150, GY - 175, 1.1); cloud(GX - 205, GY + 40, 0.85);
    // orbit front half + the plane riding it
    orbit(true);
    g.save(); g.translate(GX, GY); g.rotate(-0.32); const pa = 0.62 * Math.PI; const px = Math.cos(pa) * R * 1.32, py = Math.sin(pa) * R * 0.42; g.translate(px, py); g.rotate(Math.atan2(R * 0.42 * Math.cos(pa), -R * 1.32 * Math.sin(pa)) + Math.PI);
    g.fillStyle = '#FFF'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(34, 0); g.quadraticCurveTo(26, -9, -26, -7); g.lineTo(-34, -18); g.lineTo(-40, -18); g.lineTo(-34, 0); g.lineTo(-40, 18); g.lineTo(-34, 18); g.lineTo(-26, 7); g.quadraticCurveTo(26, 9, 34, 0); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(6, -6); g.lineTo(-10, -34); g.lineTo(-18, -34); g.lineTo(-10, -6); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.moveTo(6, 6); g.lineTo(-10, 34); g.lineTo(-18, 34); g.lineTo(-10, 6); g.closePath(); g.fill(); g.stroke(); g.restore();
    // ribbon with ATLASLY
    const RY = 572, RW = 500, RH = 116;
    const tail = sd => { g.beginPath(); g.moveTo(GX + sd * (RW / 2 - 40), RY - RH / 2 + 26); g.lineTo(GX + sd * (RW / 2 + 40), RY - RH / 2 + 26); g.lineTo(GX + sd * (RW / 2 + 14), RY + 14 + 26 / 2); g.lineTo(GX + sd * (RW / 2 + 40), RY + RH / 2 + 26); g.lineTo(GX + sd * (RW / 2 - 40), RY + RH / 2 + 26); g.closePath(); g.fillStyle = '#C9921E'; g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke(); };
    tail(-1); tail(1);
    g.save(); g.shadowColor = 'rgba(0,0,0,0.4)'; g.shadowBlur = 20; g.shadowOffsetY = 10; gr = g.createLinearGradient(0, RY - RH / 2, 0, RY + RH / 2); gr.addColorStop(0, '#FFE27A'); gr.addColorStop(1, '#F2B830'); g.fillStyle = gr;
    g.beginPath(); g.moveTo(GX - RW / 2, RY - RH / 2); g.quadraticCurveTo(GX, RY - RH / 2 - 26, GX + RW / 2, RY - RH / 2); g.lineTo(GX + RW / 2, RY + RH / 2); g.quadraticCurveTo(GX, RY + RH / 2 - 26, GX - RW / 2, RY + RH / 2); g.closePath(); g.fill(); g.restore();
    g.strokeStyle = INK; g.lineWidth = 9; g.stroke();
    // text along the ribbon's gentle arch
    g.font = '800 90px M'; g.textAlign = 'center'; g.textBaseline = 'middle'; const T = 'ATLASLY', sp = 6; const ws = [...T].map(ch => g.measureText(ch).width + sp), tot = ws.reduce((a, v) => a + v, 0) - sp; let x = GX - tot / 2;
    [...T].forEach((ch, i) => { const cx = x + (ws[i] - sp) / 2, u = (cx - GX) / (RW / 2), cy = RY + 4 - 13 * (1 - u * u) + 13, rot = u * 0.09; g.save(); g.translate(cx, cy); g.rotate(rot); g.lineWidth = 12; g.strokeStyle = INK; g.strokeText(ch, 0, 0); g.fillStyle = '#FFFFFF'; g.fillText(ch, 0, 0); g.restore(); x += ws[i]; });
    return c.toDataURL('image/png');
  });
  fs.writeFileSync(process.argv[2], Buffer.from(data.split(',')[1], 'base64')); await b.close();
})();
