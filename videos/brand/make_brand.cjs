// Atlasly brand kit: the mascot "Atlas" (a curious explorer in the channel's character style) as a profile picture
// (800x800) and a channel banner (2560x1440, text inside the 1546x423 safe area).
//   node make_brand.cjs out/
const fs = require('fs'), path = require('path'); const { chromium } = require('playwright');
const V = path.join(__dirname, '..');
const F = p => 'data:font/woff2;base64,' + fs.readFileSync(path.join(V, 'chicago-short', 'assets', 'fonts', p)).toString('base64');
const GEO = fs.readFileSync(path.join(V, 'oil-short-v2', 'src', 'geo_data.js'), 'utf8');
const DRAW = `
const INK = '#141416', SKIN = '#F2C9A0', TEAL = '#1E4D5C', GOLD = '#F4D03F', OLIVE = '#8A855C';
function globeBg(g, W, H, cx, cy, R, a = 0.16) {
  const gr = g.createRadialGradient(cx, cy * 0.85, R * 0.15, cx, cy, Math.max(W, H) * 0.75); gr.addColorStop(0, '#2C6A78'); gr.addColorStop(0.55, TEAL); gr.addColorStop(1, '#0D2B36'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.save(); g.translate(cx, cy); g.strokeStyle = 'rgba(244,208,63,' + a + ')'; g.lineWidth = R * 0.015;
  g.beginPath(); g.arc(0, 0, R, 0, 7); g.stroke(); for (const k of [0.35, 0.7]) { g.beginPath(); g.ellipse(0, 0, R * k, R, 0, 0, 7); g.stroke(); }
  g.beginPath(); g.moveTo(0, -R); g.lineTo(0, R); g.stroke(); for (const y of [-0.5, 0, 0.5]) { const yy = y * R, w = Math.sqrt(R * R - yy * yy); g.beginPath(); g.moveTo(-w, yy); g.lineTo(w, yy); g.stroke(); } g.restore(); }
function worldMap(g, W, H, z, cx, cy) {   // equirect-ish Mercator world in channel colours
  const mercY = lat => Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)) * 180 / Math.PI;
  g.fillStyle = TEAL; g.fillRect(0, 0, W, H); const p = new Path2D();
  for (const r of GEO.wide) { for (let i = 0; i < r.length; i += 2) { const x = (r[i] - cx) * z + W / 2, y = (-mercY(r[i + 1]) + mercY(cy)) * z + H / 2; i ? p.lineTo(x, y) : p.moveTo(x, y); } p.closePath(); }
  g.save(); g.translate(8, 12); g.fillStyle = 'rgba(0,0,0,0.28)'; g.fill(p, 'evenodd'); g.restore(); g.fillStyle = OLIVE; g.fill(p, 'evenodd'); g.strokeStyle = '#2C3531'; g.lineWidth = 3; g.stroke(p); }
// Atlas: head centre (x, y), head radius r. Pith helmet, raised eyebrow, smirk, magnifying glass (hand drawn on top).
function atlas(g, x, y, r, o = {}) {
  g.save(); g.translate(x, y); g.lineJoin = 'round'; g.lineCap = 'round'; const lw = r * 0.05;
  const ink = (w = lw) => { g.strokeStyle = INK; g.lineWidth = w; g.stroke(); };
  // body: khaki shirt, collar, red scarf
  g.fillStyle = '#B79A63'; g.beginPath(); g.moveTo(-r * 0.75, r * 0.85); g.quadraticCurveTo(-r * 1.25, r * 1.1, -r * 1.35, r * 2.6); g.lineTo(r * 1.35, r * 2.6); g.quadraticCurveTo(r * 1.25, r * 1.1, r * 0.75, r * 0.85); g.closePath(); g.fill(); ink();
  g.fillStyle = '#8E7444'; for (const sd of [-1, 1]) { g.beginPath(); g.rect(sd * r * 0.62 - r * 0.2, r * 1.6, r * 0.4, r * 0.32); g.fill(); ink(lw * 0.7); }   // pockets
  g.fillStyle = '#C1272D'; g.beginPath(); g.moveTo(-r * 0.62, r * 0.8); g.quadraticCurveTo(0, r * 1.25, r * 0.62, r * 0.8); g.lineTo(r * 0.5, r * 1.05); g.quadraticCurveTo(0, r * 1.38, -r * 0.5, r * 1.05); g.closePath(); g.fill(); ink();
  g.beginPath(); g.moveTo(r * 0.12, r * 1.2); g.lineTo(r * 0.38, r * 1.75); g.lineTo(r * 0.05, r * 1.7); g.closePath(); g.fill(); ink();
  // head
  g.fillStyle = SKIN; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); ink(lw * 1.2);
  g.fillStyle = 'rgba(232,120,110,0.35)'; for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * r * 0.55, r * 0.32, r * 0.17, r * 0.11, 0, 0, 7); g.fill(); }
  g.fillStyle = '#3A2614'; g.beginPath(); g.moveTo(-r * 0.95, -r * 0.3); g.quadraticCurveTo(-r * 0.9, -r * 0.85, 0, -r * 0.9); g.quadraticCurveTo(r * 0.9, -r * 0.85, r * 0.95, -r * 0.3); g.quadraticCurveTo(r * 0.6, -r * 0.62, 0, -r * 0.66); g.quadraticCurveTo(-r * 0.6, -r * 0.62, -r * 0.95, -r * 0.3); g.closePath(); g.fill();
  // eyes looking toward the lens (right, slightly up)
  for (const sd of [-1, 1]) { const ex = sd * r * 0.36, ey = -r * 0.05; g.fillStyle = '#FFF'; g.beginPath(); g.ellipse(ex, ey, r * 0.17, r * 0.21, 0, 0, 7); g.fill(); ink(lw * 0.8);
    g.fillStyle = INK; g.beginPath(); g.arc(ex + r * 0.06, ey - r * 0.03, r * 0.1, 0, 7); g.fill(); g.fillStyle = '#FFF'; g.beginPath(); g.arc(ex + r * 0.09, ey - r * 0.08, r * 0.035, 0, 7); g.fill(); }
  // brows: left arched high (curious), right flatter (knowing)
  g.strokeStyle = '#3A2614'; g.lineWidth = lw * 1.4; g.beginPath(); g.moveTo(-r * 0.56, -r * 0.33); g.quadraticCurveTo(-r * 0.38, -r * 0.55, -r * 0.16, -r * 0.42); g.stroke();
  g.beginPath(); g.moveTo(r * 0.16, -r * 0.33); g.quadraticCurveTo(r * 0.38, -r * 0.4, r * 0.58, -r * 0.33); g.stroke();
  // lopsided smirk + nose
  g.strokeStyle = INK; g.lineWidth = lw; g.beginPath(); g.moveTo(-r * 0.2, r * 0.42); g.quadraticCurveTo(r * 0.08, r * 0.58, r * 0.32, r * 0.34); g.stroke();
  g.beginPath(); g.moveTo(r * 0.3, r * 0.3); g.lineTo(r * 0.36, r * 0.4); g.stroke(); g.beginPath(); g.arc(r * 0.02, r * 0.18, r * 0.06, 0.2, Math.PI - 0.2); g.stroke();
  // pith helmet
  g.fillStyle = '#E9DCB8'; g.beginPath(); g.ellipse(0, -r * 0.84, r * 1.32, r * 0.26, -0.04, 0, 7); g.fill(); ink(lw * 1.1);
  g.beginPath(); g.moveTo(-r * 0.9, -r * 0.88); g.bezierCurveTo(-r * 0.93, -r * 1.95, r * 0.93, -r * 1.95, r * 0.9, -r * 0.88); g.closePath(); g.fill(); ink(lw * 1.1);
  g.fillStyle = GOLD; g.beginPath(); g.moveTo(-r * 0.9, -r * 0.88); g.lineTo(-r * 0.88, -r * 1.07); g.quadraticCurveTo(0, -r * 1.19, r * 0.88, -r * 1.07); g.lineTo(r * 0.9, -r * 0.88); g.quadraticCurveTo(0, -r * 1.0, -r * 0.9, -r * 0.88); g.closePath(); g.fill(); ink(lw * 0.8);
  g.fillStyle = 'rgba(255,255,255,0.45)'; g.beginPath(); g.ellipse(-r * 0.35, -r * 1.46, r * 0.22, r * 0.1, -0.5, 0, 7); g.fill();
  // magnifying glass: arm from the right shoulder, handle, lens with a little map, hand ON TOP of the handle
  if (o.lens !== false) { const sx = r * 0.95, sy = r * 1.25, hx = r * 1.55, hy = r * 0.62, lx = r * 1.45, ly = -r * 0.25, lr = r * 0.5;
    g.strokeStyle = INK; g.lineWidth = r * 0.3; g.beginPath(); g.moveTo(sx, sy); g.lineTo(hx, hy); g.stroke(); g.strokeStyle = '#B79A63'; g.lineWidth = r * 0.22; g.stroke();
    g.strokeStyle = INK; g.lineWidth = r * 0.17; g.beginPath(); g.moveTo(lx + lr * 0.45, ly + lr * 0.9); g.lineTo(hx + r * 0.1, hy + r * 0.25); g.stroke(); g.strokeStyle = '#6B3A1A'; g.lineWidth = r * 0.11; g.stroke();
    g.fillStyle = '#BFE6F2'; g.beginPath(); g.arc(lx, ly, lr, 0, 7); g.fill(); g.save(); g.clip();
    g.fillStyle = TEAL; g.globalAlpha = 0.55; g.fillRect(lx - lr, ly - lr, lr * 2, lr * 2); g.globalAlpha = 1; g.fillStyle = OLIVE; g.beginPath(); g.moveTo(lx - lr, ly + lr * 0.1); g.bezierCurveTo(lx - lr * 0.4, ly - lr * 0.6, lx + lr * 0.1, ly + lr * 0.4, lx + lr * 0.4, ly - lr * 0.2); g.lineTo(lx + lr, ly - lr); g.lineTo(lx + lr, ly + lr); g.lineTo(lx - lr, ly + lr); g.closePath(); g.fill();
    g.strokeStyle = '#FFF'; g.lineWidth = lw * 0.8; g.setLineDash([lw * 1.5, lw * 1.2]); g.beginPath(); g.moveTo(lx - lr * 0.2, ly + lr * 0.8); g.quadraticCurveTo(lx + lr * 0.1, ly + lr * 0.1, lx + lr * 0.55, ly + lr * 0.45); g.stroke(); g.setLineDash([]);
    g.fillStyle = '#E63946'; g.font = '800 ' + (lr * 0.6) + 'px M'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('✕', lx + lr * 0.55, ly + lr * 0.4);
    g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.ellipse(lx - lr * 0.35, ly - lr * 0.45, lr * 0.32, lr * 0.13, -0.6, 0, 7); g.fill(); g.restore();
    g.beginPath(); g.arc(lx, ly, lr, 0, 7); g.strokeStyle = INK; g.lineWidth = r * 0.17; g.stroke(); g.strokeStyle = GOLD; g.lineWidth = r * 0.1; g.stroke();
    g.fillStyle = SKIN; g.beginPath(); g.arc(hx, hy, r * 0.2, 0, 7); g.fill(); ink(lw);   // the hand, on top
    g.beginPath(); g.moveTo(hx - r * 0.08, hy - r * 0.12); g.lineTo(hx + r * 0.12, hy - r * 0.02); g.strokeStyle = INK; g.lineWidth = lw * 0.6; g.stroke(); }
  g.restore(); }
`;
(async () => {
  const out = process.argv[2] || 'out'; fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 800, height: 800 } });
  await pg.setContent(`<style>@font-face{font-family:M;font-weight:800;src:url(${F('montserrat-latin-800-normal.woff2')})}</style><script>${GEO}</script><script>${DRAW}</script>`);
  const res = await pg.evaluate(async () => {
    await document.fonts.load('800 100px M');
    const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
    // profile picture
    const [c1, g1] = mk(800, 800); globeBg(g1, 800, 800, 400, 400, 330); atlas(g1, 330, 430, 170);
    // banner
    const [c2, g2] = mk(2560, 1440); worldMap(g2, 2560, 1440, 9.2, 10, 25);
    const sh = g2.createLinearGradient(0, 0, 2560, 0); sh.addColorStop(0, 'rgba(8,24,31,0.25)'); sh.addColorStop(0.35, 'rgba(8,24,31,0.78)'); sh.addColorStop(0.65, 'rgba(8,24,31,0.78)'); sh.addColorStop(1, 'rgba(8,24,31,0.25)'); g2.fillStyle = sh; g2.fillRect(0, 0, 2560, 1440);
    const txt = (t, x, y, s, fill) => { g2.font = '800 ' + s + 'px M'; g2.textAlign = 'left'; g2.textBaseline = 'middle'; g2.fillStyle = 'rgba(0,0,0,0.6)'; g2.fillText(t, x + s * 0.05, y + s * 0.05); g2.lineJoin = 'round'; g2.lineWidth = s * 0.1; g2.strokeStyle = '#0B1A20'; g2.strokeText(t, x, y); g2.fillStyle = fill; g2.fillText(t, x, y); };
    txt('EVERY BORDER', 560, 640, 118, '#FFFFFF'); g2.font = '800 118px M'; const wHas = g2.measureText('HAS A ').width; txt('HAS A ', 560, 770, 118, '#FFFFFF'); txt('STORY', 560 + wHas, 770, 118, GOLD);
    g2.font = '800 40px M'; g2.fillStyle = '#CFE3E8'; g2.textBaseline = 'middle'; g2.fillText('MAP MYSTERIES  ·  HISTORY  ·  NEW EVERY WEEK', 566, 870);
    atlas(g2, 1850, 700, 96);
    return [c1.toDataURL('image/png'), c2.toDataURL('image/png')];
  });
  fs.writeFileSync(path.join(out, 'atlasly_dp.png'), Buffer.from(res[0].split(',')[1], 'base64'));
  fs.writeFileSync(path.join(out, 'atlasly_banner.png'), Buffer.from(res[1].split(',')[1], 'base64'));
  await b.close();
})();
