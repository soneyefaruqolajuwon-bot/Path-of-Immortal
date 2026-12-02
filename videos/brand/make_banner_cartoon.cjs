// Atlasly channel banner (2560x1440), matching the cartoon-globe profile picture. Text + globe sit inside the 1546x423
// mobile safe area. Based on: a bright animated-look globe (real continents, flat colours, thick outlines,
// glossy highlight) with a gold orbit and a little plane, and ATLASLY on a gold ribbon. 800x800.
//   node make_banner_cartoon.cjs out/atlasly_banner_cartoon.png
const fs = require('fs'), path = require('path'); const { chromium } = require('playwright');
const V = path.join(__dirname, '..');
const F = p => 'data:font/woff2;base64,' + fs.readFileSync(path.join(V, 'chicago-short', 'assets', 'fonts', p)).toString('base64');
const GEO = fs.readFileSync(path.join(V, 'oil-short-v2', 'src', 'geo_data.js'), 'utf8');
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1280, height: 720 } });
  await pg.setContent(`<style>@font-face{font-family:M;font-weight:800;src:url(${F('montserrat-latin-800-normal.woff2')})}</style><canvas id=c width=2560 height=1440></canvas><script>${GEO}</script>`);
  const data = await pg.evaluate(async () => {
    await document.fonts.load('800 100px M'); const c = document.getElementById('c'), g = c.getContext('2d'), W = 2560, H = 1440, INK = '#0E2238';
    g.lineJoin = 'round'; g.lineCap = 'round';
    let gr = g.createRadialGradient(1700, 700, 100, 1280, 720, 1500); gr.addColorStop(0, '#24557A'); gr.addColorStop(0.45, '#123553'); gr.addColorStop(1, '#081A2B'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    let s = 23; const r = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
    for (let i = 0; i < 260; i++) { const x = r() * W, y = r() * H, rr = 1.5 + r() * 3; g.globalAlpha = 0.35 + 0.6 * r(); g.fillStyle = '#FFF'; if (r() < 0.12) { g.save(); g.translate(x, y); g.beginPath(); for (let q = 0; q < 8; q++) { const a = q * Math.PI / 4, d = q % 2 ? rr : rr * 3.4; g.lineTo(Math.cos(a) * d, Math.sin(a) * d); } g.closePath(); g.fill(); g.restore(); } else { g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill(); } } g.globalAlpha = 1;
    // desktop-only flourish (outside the mobile safe area): a dotted flight path with a little plane
    g.save(); g.setLineDash([18, 22]); g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 6; g.beginPath(); g.moveTo(80, 470); g.quadraticCurveTo(560, 210, 1150, 330); g.stroke(); g.restore();
    g.save(); g.translate(1180, 338); g.rotate(0.22); g.scale(1.4, 1.4); g.fillStyle = '#FFF'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(34, 0); g.quadraticCurveTo(26, -9, -26, -7); g.lineTo(-34, -18); g.lineTo(-40, -18); g.lineTo(-34, 0); g.lineTo(-40, 18); g.lineTo(-34, 18); g.lineTo(-26, 7); g.quadraticCurveTo(26, 9, 34, 0); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(6, -6); g.lineTo(-10, -34); g.lineTo(-18, -34); g.lineTo(-10, -6); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.moveTo(6, 6); g.lineTo(-10, 34); g.lineTo(-18, 34); g.lineTo(-10, 6); g.closePath(); g.fill(); g.stroke(); g.restore();
    const GX = 1795, GY = 718, R = 178, k = R / 235;
    // orbit (back half, behind the globe)
    const orbit = (front) => { g.save(); g.translate(GX, GY); g.rotate(-0.32); g.beginPath(); g.ellipse(0, 0, R * 1.32, R * 0.42, 0, front ? 0 : Math.PI, front ? Math.PI : 2 * Math.PI); g.strokeStyle = INK; g.lineWidth = 16 * k; g.stroke(); g.strokeStyle = '#F4D03F'; g.lineWidth = 8 * k; g.stroke(); g.restore(); };
    orbit(false);
    // globe
    const l0 = -25 * Math.PI / 180, p0 = 18 * Math.PI / 180;
    const proj = (lon, lat) => { const l = lon * Math.PI / 180 - l0, p = lat * Math.PI / 180, cc = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l);
      let x = Math.cos(p) * Math.sin(l), y = Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l); if (cc < 0) { const m = Math.hypot(x, y) || 1; x /= m; y /= m; } return [GX + R * x, GY - R * y, cc]; };
    g.save(); g.shadowColor = 'rgba(0,0,0,0.45)'; g.shadowBlur = 40 * k; g.shadowOffsetY = 18 * k; g.fillStyle = '#3FA9F5'; g.beginPath(); g.arc(GX, GY, R, 0, 7); g.fill(); g.restore();
    g.save(); g.beginPath(); g.arc(GX, GY, R, 0, 7); g.clip();
    const land = new Path2D(); for (const ring of GEO.wide) { let any = false; const pts = []; for (let i = 0; i < ring.length; i += 2) { const q = proj(ring[i], ring[i + 1]); if (q[2] > 0.02) any = true; pts.push(q); } if (!any) continue; pts.forEach((q, i) => i ? land.lineTo(q[0], q[1]) : land.moveTo(q[0], q[1])); land.closePath(); }
    g.fillStyle = '#7ED957'; g.fill(land, 'evenodd'); g.strokeStyle = INK; g.lineWidth = 3.5 * k; g.stroke(land);
    // cartoon shading: a darker crescent bottom-right, gloss top-left
    g.save(); g.beginPath(); g.arc(GX, GY, R + 2, 0, 7); g.arc(GX - 46 * k, GY - 52 * k, R * 1.02, 0, 7, true); g.fillStyle = 'rgba(10,40,90,0.28)'; g.fill('evenodd'); g.restore();
    g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 12 * k; g.beginPath(); g.arc(GX, GY, R - 26, Math.PI * 1.08, Math.PI * 1.32); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.arc(GX + Math.cos(Math.PI * 1.4) * (R - 26 * k), GY + Math.sin(Math.PI * 1.4) * (R - 26 * k), 7 * k, 0, 7); g.fill();
    g.restore();
    g.strokeStyle = INK; g.lineWidth = 10 * k; g.beginPath(); g.arc(GX, GY, R, 0, 7); g.stroke();
    // little clouds
    const cloud = (x, y, k) => { g.save(); g.translate(x, y); g.scale(k, k); g.fillStyle = '#FFF'; g.strokeStyle = INK; g.lineWidth = 4 / k; const cp = new Path2D(); cp.arc(-22, 6, 18, 0, 7); cp.arc(0, -6, 24, 0, 7); cp.arc(24, 6, 17, 0, 7); cp.rect(-40, 6, 80, 18); g.stroke(cp); g.fill(cp); g.restore(); };
    cloud(GX + 150 * k, GY - 175 * k, 1.1 * k); cloud(GX - 205 * k, GY + 40 * k, 0.85 * k);
    // orbit front half + the plane riding it
    orbit(true);
    g.save(); g.translate(GX, GY); g.rotate(-0.32); const pa = 0.62 * Math.PI; const px = Math.cos(pa) * R * 1.32, py = Math.sin(pa) * R * 0.42; g.translate(px, py); g.scale(k, k); g.rotate(Math.atan2(R * 0.42 * Math.cos(pa), -R * 1.32 * Math.sin(pa)) + Math.PI);
    g.fillStyle = '#FFF'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(34, 0); g.quadraticCurveTo(26, -9, -26, -7); g.lineTo(-34, -18); g.lineTo(-40, -18); g.lineTo(-34, 0); g.lineTo(-40, 18); g.lineTo(-34, 18); g.lineTo(-26, 7); g.quadraticCurveTo(26, 9, 34, 0); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(6, -6); g.lineTo(-10, -34); g.lineTo(-18, -34); g.lineTo(-10, -6); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.moveTo(6, 6); g.lineTo(-10, 34); g.lineTo(-18, 34); g.lineTo(-10, 6); g.closePath(); g.fill(); g.stroke(); g.restore();
    // tagline
    const txt = (t, x, y, sz, fill) => { g.font = '800 ' + sz + 'px M'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineWidth = sz * 0.13; g.strokeStyle = INK; g.strokeText(t, x, y); g.fillStyle = fill; g.fillText(t, x, y); };
    g.save(); g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowOffsetY = 8; g.shadowBlur = 14; txt('EVERY BORDER', 590, 620, 112, '#FFFFFF'); g.font = '800 112px M'; const wh = g.measureText('HAS A ').width; txt('HAS A ', 590, 748, 112, '#FFFFFF'); txt('STORY', 590 + wh, 748, 112, '#F4D03F'); g.restore();
    g.font = '800 38px M'; const pill = 'NEW MAP MYSTERIES EVERY WEEK', pw = g.measureText(pill).width + 64; g.fillStyle = '#F4D03F'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(596, 838, pw, 66, 33); g.fill(); g.stroke(); g.fillStyle = INK; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(pill, 628, 873);
    return c.toDataURL('image/png');
  });
  fs.writeFileSync(process.argv[2], Buffer.from(data.split(',')[1], 'base64')); await b.close();
})();
