
// ================================================================== nuclear-vaults kit
const ISO_FLAG = {
  deu: (g, x, y, w, h) => { ['#000000', '#DD0000', '#FFCE00'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x, y + i * h / 3, w, h / 3 + 0.5); }); },
  ita: (g, x, y, w, h) => { ['#009246', '#FFFFFF', '#CE2B37'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x + i * w / 3, y, w / 3 + 0.5, h); }); },
  bel: (g, x, y, w, h) => { ['#000000', '#FDDA24', '#EF3340'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x + i * w / 3, y, w / 3 + 0.5, h); }); },
  nld: (g, x, y, w, h) => { ['#AE1C28', '#FFFFFF', '#21468B'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x, y + i * h / 3, w, h / 3 + 0.5); }); },
  tur: (g, x, y, w, h) => { g.fillStyle = '#E30A17'; g.fillRect(x, y, w, h); const cx = x + w * 0.4, cy = y + h / 2, r = h * 0.25; g.fillStyle = '#FFF'; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); g.fillStyle = '#E30A17'; g.beginPath(); g.arc(cx + r * 0.25, cy, r * 0.8, 0, 7); g.fill(); starPath(g, cx + r * 1.15, cy, r * 0.35); g.fillStyle = '#FFF'; g.fill(); },
  usa: (g, x, y, w, h) => { for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? '#FFFFFF' : '#B22234'; g.fillRect(x, y + i * h / 13, w, h / 13 + 0.5); } g.fillStyle = '#3C3B6E'; g.fillRect(x, y, w * 0.42, h * 7 / 13); },
};
function starPath(g, x, y, r) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r; g.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)); } g.closePath(); }
function flagRect(ctx, iso, x, y, w, h, o = {}) { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ISO_FLAG[iso](ctx, x, y, w, h); ctx.restore(); if (o.border !== false) { ctx.strokeStyle = C.ink; ctx.lineWidth = o.lw || 3; ctx.strokeRect(x, y, w, h); } }
function flagPin(ctx, iso, x, y, r, k) {   // round flag marker: only for naming a country
  if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.arc(4, 6, r + 6, 0, 7); ctx.fill();
  ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(0, 0, r + 6, 0, 7); ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.clip(); ISO_FLAG[iso](ctx, -r * 1.5, -r, r * 3, r * 2); ctx.restore();
  ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
function trefoil(ctx, x, y, r, col = C.ink, bg = null) {   // radiation symbol
  ctx.save(); ctx.translate(x, y); if (bg) { ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(0, 0, r * 1.15, 0, 7); ctx.fill(); }
  ctx.fillStyle = col; for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 3; ctx.beginPath(); ctx.arc(0, 0, r, a - 0.52, a + 0.52); ctx.arc(0, 0, r * 0.3, a + 0.52, a - 0.52, true); ctx.closePath(); ctx.fill(); }
  ctx.beginPath(); ctx.arc(0, 0, r * 0.18, 0, 7); ctx.fill(); ctx.restore(); }
function noNukes(ctx, x, y, r, k) {   // trefoil in a red no-sign
  if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.fillStyle = '#FFD43B'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); trefoil(ctx, 0, 0, r * 0.72, C.ink);
  ctx.strokeStyle = '#E63946'; ctx.lineWidth = r * 0.2; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-r * 0.7, -r * 0.7); ctx.lineTo(r * 0.7, r * 0.7); ctx.stroke(); ctx.restore(); }
function bomb(ctx, x, y, len, o = {}) {   // B61-style gravity bomb, horizontal, nose to the right
  const k = o.k === undefined ? 1 : o.k; if (k <= 0.001) return; const r = len * 0.085;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(k, k); ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(6, r + 10, len * 0.5, r * 0.35, 0, 0, 7); ctx.fill();
  const body = new Path2D(); body.moveTo(-len * 0.38, -r); body.lineTo(len * 0.3, -r); body.quadraticCurveTo(len * 0.5, -r * 0.8, len * 0.5, 0); body.quadraticCurveTo(len * 0.5, r * 0.8, len * 0.3, r); body.lineTo(-len * 0.38, r); body.lineTo(-len * 0.44, r * 0.6); body.lineTo(-len * 0.44, -r * 0.6); body.closePath();
  const fins = new Path2D(); fins.moveTo(-len * 0.3, -r); fins.lineTo(-len * 0.42, -r * 2.3); fins.lineTo(-len * 0.5, -r * 2.3); fins.lineTo(-len * 0.46, -r * 0.5); fins.closePath();
  fins.moveTo(-len * 0.3, r); fins.lineTo(-len * 0.42, r * 2.3); fins.lineTo(-len * 0.5, r * 2.3); fins.lineTo(-len * 0.46, r * 0.5); fins.closePath();
  ctx.fillStyle = o.fin || '#8C949C'; ctx.fill(fins); ctx.strokeStyle = C.ink; ctx.lineWidth = Math.max(2, len * 0.012); ctx.stroke(fins);
  const g = ctx.createLinearGradient(0, -r, 0, r); g.addColorStop(0, o.light || '#E6EAEE'); g.addColorStop(0.5, o.col || '#B9C0C7'); g.addColorStop(1, o.dark || '#7E868E'); ctx.fillStyle = o.flat || g; ctx.fill(body); ctx.stroke(body);
  if (!o.flat) { ctx.fillStyle = '#3A3F45'; ctx.beginPath(); ctx.moveTo(len * 0.38, -r * 0.92); ctx.quadraticCurveTo(len * 0.5, -r * 0.8, len * 0.5, 0); ctx.quadraticCurveTo(len * 0.5, r * 0.8, len * 0.38, r * 0.92); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#D9B53A'; ctx.fillRect(len * 0.05, -r, len * 0.025, r * 2); if (o.flag) flagRect(ctx, 'usa', -len * 0.18, -r * 0.55, len * 0.16, r * 1.1, { lw: 2 }); }
  ctx.restore(); }
function shelterIcon(ctx, x, y, s, k, o = {}) {   // hardened aircraft shelter with a little flag pennant (map marker for a nuclear base)
  if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(4, 6, 46, 9, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#A9AEB2'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-42, 0); ctx.bezierCurveTo(-40, -44, 40, -44, 42, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#2B2F33'; ctx.beginPath(); ctx.moveTo(-18, 0); ctx.bezierCurveTo(-17, -20, 17, -20, 18, 0); ctx.closePath(); ctx.fill();
  const flags = o.flags || ['usa'];
  flags.forEach((iso, i) => { const px = 26 - i * 52, top = -78; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(px, -24); ctx.lineTo(px, top); ctx.stroke();
    const wv = Math.sin((o.t || 0) * 5 + i) * 2; ctx.save(); ctx.translate(px + (i ? -2 : 2), top); if (i) ctx.scale(-1, 1); ctx.transform(1, wv * 0.02, 0, 1, 0, 0); flagRect(ctx, iso, 0, 0, 40, 26, { lw: 2.5 }); ctx.restore(); });
  ctx.restore(); }
function jetSide(ctx, x, y, w, o = {}) {   // swing-wing strike jet, side view, nose right
  const k = o.k === undefined ? 1 : o.k; if (k <= 0.001) return; const s = w / 300;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * k * (o.flip ? -1 : 1), s * k); ctx.lineJoin = 'round'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4 / s;
  ctx.fillStyle = o.col || '#7D8A84';
  ctx.beginPath(); ctx.moveTo(-120, -6); ctx.lineTo(-150, -70); ctx.lineTo(-118, -70); ctx.lineTo(-80, -12); ctx.closePath(); ctx.fill(); ctx.stroke();   // tail fin
  ctx.beginPath(); ctx.moveTo(-140, -10); ctx.lineTo(100, -14); ctx.quadraticCurveTo(140, -12, 160, 0); ctx.quadraticCurveTo(140, 12, 100, 14); ctx.lineTo(-140, 12); ctx.closePath(); ctx.fill(); ctx.stroke();   // fuselage
  ctx.fillStyle = '#9FD3E6'; ctx.beginPath(); ctx.moveTo(60, -13); ctx.quadraticCurveTo(80, -32, 112, -14); ctx.closePath(); ctx.fill(); ctx.stroke();   // canopy
  ctx.fillStyle = o.col2 || '#66726C'; ctx.beginPath(); ctx.moveTo(-10, 4); ctx.lineTo(-80, 34); ctx.lineTo(-56, 36); ctx.lineTo(30, 8); ctx.closePath(); ctx.fill(); ctx.stroke();   // swept wing
  ctx.beginPath(); ctx.moveTo(-110, 4); ctx.lineTo(-146, 26); ctx.lineTo(-128, 28); ctx.lineTo(-96, 8); ctx.closePath(); ctx.fill(); ctx.stroke();   // tailplane
  if (o.cross) { ctx.save(); ctx.translate(-40, -1); ctx.fillStyle = '#FFF'; ctx.fillRect(-11, -4, 22, 8); ctx.fillRect(-4, -11, 8, 22); ctx.fillStyle = '#111'; ctx.fillRect(-8, -2.5, 16, 5); ctx.fillRect(-2.5, -8, 5, 16); ctx.restore(); }
  if (o.flame) { ctx.fillStyle = '#FFB13B'; ctx.beginPath(); ctx.moveTo(-140, -7); ctx.lineTo(-175, 0); ctx.lineTo(-140, 7); ctx.fill(); }
  ctx.restore(); }
function pine(ctx, x, y, h, col, edge) {
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y - h);
  for (let i = 1; i <= 3; i++) { const yy = y - h + h * i / 3.3, ww = h * (0.12 + i * 0.09); ctx.lineTo(x + ww, yy); ctx.lineTo(x + ww * 0.45, yy); }
  ctx.lineTo(x + h * 0.06, y); ctx.lineTo(x - h * 0.06, y);
  for (let i = 3; i >= 1; i--) { const yy = y - h + h * i / 3.3, ww = h * (0.12 + i * 0.09); ctx.lineTo(x - ww * 0.45, yy); ctx.lineTo(x - ww, yy); }
  ctx.closePath(); ctx.fill(); if (edge) { ctx.strokeStyle = edge; ctx.lineWidth = 2; ctx.stroke(); } }
function siloIcon(ctx, x, y, s) {   // missile peeking out of an open silo
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5;
  ctx.fillStyle = '#6F7A55'; ctx.beginPath(); ctx.ellipse(0, 40, 66, 18, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#1D2124'; ctx.beginPath(); ctx.ellipse(0, 38, 34, 10, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#E8ECEF'; ctx.beginPath(); ctx.moveTo(-16, 38); ctx.lineTo(-16, -30); ctx.quadraticCurveTo(0, -66, 16, -30); ctx.lineTo(16, 38); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#E63946'; ctx.beginPath(); ctx.moveTo(-15, -30); ctx.quadraticCurveTo(0, -66, 15, -30); ctx.closePath(); ctx.fill(); ctx.restore(); }
function padIcon(ctx, x, y, s) {   // rocket on a launch pad with a tower
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5;
  ctx.fillStyle = '#8E8E8E'; ctx.fillRect(-60, 38, 120, 14); ctx.strokeRect(-60, 38, 120, 14);
  ctx.strokeStyle = '#C0392B'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(34, 38); ctx.lineTo(34, -50); ctx.moveTo(48, 38); ctx.lineTo(48, -50); for (let yy = 30; yy > -50; yy -= 18) { ctx.moveTo(34, yy); ctx.lineTo(48, yy - 12); } ctx.stroke();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillStyle = '#F4F4F4'; ctx.beginPath(); ctx.moveTo(-14, 38); ctx.lineTo(-14, -34); ctx.quadraticCurveTo(0, -70, 14, -34); ctx.lineTo(14, 38); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#2C6A78'; ctx.beginPath(); ctx.moveTo(-14, 20); ctx.lineTo(-30, 38); ctx.lineTo(-14, 38); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(14, 20); ctx.lineTo(30, 38); ctx.lineTo(14, 38); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
function signIcon(ctx, x, y, s) {   // yellow warning triangle with a radiation symbol, on a post
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6;
  ctx.fillStyle = '#7A5A3A'; ctx.fillRect(-5, 0, 10, 52); ctx.strokeRect(-5, 0, 10, 52);
  ctx.fillStyle = '#FFD43B'; ctx.beginPath(); ctx.moveTo(0, -62); ctx.lineTo(56, 26); ctx.lineTo(-56, 26); ctx.closePath(); ctx.fill(); ctx.stroke(); trefoil(ctx, 0, 0, 22, C.ink); ctx.restore(); }
function iconCard(ctx, x, y, k, label, drawIcon, xk) {
  if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.fillStyle = 'rgba(8,20,28,0.88)'; ctx.strokeStyle = C.gold; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(-140, -105, 280, 250, 26); ctx.fill(); ctx.stroke();
  drawIcon(ctx, 0, -10, 1.15); styledText(ctx, label, 0, 108, 30, { shadow: 2, maxW: 250 }); ctx.restore();
  redX(ctx, x, y - 10, 170 * k, xk); }
function spotlight(ctx, x, y, r, a) { ctx.save(); const g = ctx.createRadialGradient(x, y, r * 0.2, x, y, r); g.addColorStop(0, `rgba(255,240,200,${0.28 * a})`); g.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore(); }

// ------------------------------------------------------------------ the map (Mercator)
const WP = {};
function worldPath(key) { if (WP[key]) return WP[key]; const p = new Path2D(); for (const r of GEO[key]) { for (let i = 0; i < r.length; i += 2) { const x = r[i], y = -mercY(r[i + 1]); i ? p.lineTo(x, y) : p.moveTo(x, y); } p.closePath(); } return (WP[key] = p); }
function camPath(c, key) { const p = new Path2D(); p.addPath(worldPath(key), camMatrix(c)); return p; }
const CAM_EU = { cx: 17.5, cy: -mercY(47.2), z: 19.4, sx: 540, sy: 930 }, CAM_TR = { cx: 34.6, cy: -mercY(38.7), z: 54, sx: 540, sy: 860 };
function camLerp(a, b, u) { const e = easeIO(u); return { cx: lerp(a.cx, b.cx, e), cy: lerp(a.cy, b.cy, e), z: Math.exp(lerp(Math.log(a.z), Math.log(b.z), e)), sx: lerp(a.sx, b.sx, e), sy: lerp(a.sy, b.sy, e) }; }
const HOSTS = [['deu', 0], ['ita', 1], ['bel', 2], ['nld', 3], ['tur', 4]];
const HOST_T = { deu: 15.88, ita: 18.46, bel: 18.87, nld: 19.53, tur: 20.20 };
const PIN = { deu: [[10.4, 51.0], [10.4, 51.0]], ita: [[12.4, 43.0], [12.4, 43.0]], bel: [[4.6, 50.6], [-6.5, 50.3]], nld: [[5.7, 52.3], [2.2, 55.6]], tur: [[34.0, 39.0], [34.0, 39.0]] };
const BASES = [[7.18, 50.17, 'deu'], [5.47, 51.17, 'bel'], [5.71, 51.66, 'nld'], [10.27, 45.43, 'ita'], [12.6, 46.03, 'ita'], [35.43, 37.0, 'tur']];
function drawMap(ctx, c, t, o = {}) {
  ctx.fillStyle = C.ocean; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = 0.6; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  const land = camPath(c, 'land'); ctx.save(); ctx.strokeStyle = C.halo; ctx.lineWidth = 10; ctx.globalAlpha = 0.5; ctx.stroke(land); ctx.restore();
  ctx.fillStyle = C.land; ctx.fill(land, 'evenodd');
  ctx.save(); ctx.clip(land, 'evenodd'); ctx.globalAlpha = 0.5; ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  for (const [iso] of HOSTS) { const a = o.hi ? o.hi(iso) : 0; if (a <= 0) continue; const p = camPath(c, iso); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = o.hiCol ? o.hiCol(iso) : '#E0B43A'; ctx.fill(p, 'evenodd'); ctx.strokeStyle = '#FFF2B0'; ctx.lineWidth = 4; ctx.shadowColor = '#FFE27A'; ctx.shadowBlur = 16; ctx.stroke(p); ctx.restore(); }
  ctx.save(); ctx.strokeStyle = 'rgba(40,44,36,0.55)'; ctx.lineWidth = 1.6; ctx.stroke(camPath(c, 'borders')); ctx.restore();
  ctx.strokeStyle = C.coast; ctx.lineWidth = 2.2; ctx.stroke(land);
}

// ------------------------------------------------------------------ scene 1: the quiet forest (0–8.6)
function sceneForest(ctx, t, yo) {
  ctx.save(); ctx.translate(0, yo); const zk = 1 + 0.035 * clamp(t / 8.4); ctx.translate(W / 2, 1000); ctx.scale(zk, zk); ctx.translate(-W / 2, -1000);
  const sky = ctx.createLinearGradient(0, 0, 0, 1150); sky.addColorStop(0, '#071521'); sky.addColorStop(1, '#1D3C4A'); ctx.fillStyle = sky; ctx.fillRect(-60, -60, W + 120, H + 120);
  const r = rnd(9); for (let i = 0; i < 90; i++) { const x = r() * W, y = r() * 900, s = 1 + r() * 2.2, ph = r() * 6.28; ctx.globalAlpha = 0.35 + 0.55 * Math.abs(Math.sin(t * (0.5 + r()) + ph)); ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
  ctx.fillStyle = '#F4EFD8'; ctx.beginPath(); ctx.arc(820, 230, 62, 0, 7); ctx.fill(); ctx.fillStyle = '#071521'; ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.arc(845, 215, 56, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  // far hills + far pines
  ctx.fillStyle = '#122A33'; ctx.beginPath(); ctx.moveTo(-60, 1080); for (let x = -60; x <= W + 60; x += 30) ctx.lineTo(x, 990 + 26 * Math.sin(x * 0.008) + 14 * Math.sin(x * 0.021)); ctx.lineTo(W + 60, 1200); ctx.lineTo(-60, 1200); ctx.fill();
  const drift = t * 6; const r2 = rnd(21); for (let i = 0; i < 46; i++) { const x = ((i * 26 + r2() * 20 - drift * 0.4) % (W + 120)) - 60; pine(ctx, x, 1060 + r2() * 20, 90 + r2() * 50, '#0E2229'); }
  // the base: ground, runway, three hardened shelters, fence, searchlight
  const bk = clamp((t - 2.84) / 0.6);
  ctx.fillStyle = '#1F3A33'; ctx.fillRect(-60, 1080, W + 120, 500);
  if (bk > 0) {
    ctx.save(); ctx.globalAlpha = bk;
    ctx.fillStyle = '#2E3A3C'; ctx.beginPath(); ctx.moveTo(-60, 1250); ctx.lineTo(W + 60, 1215); ctx.lineTo(W + 60, 1265); ctx.lineTo(-60, 1305); ctx.fill();
    ctx.strokeStyle = '#D8D2B8'; ctx.lineWidth = 4; ctx.setLineDash([30, 26]); ctx.beginPath(); ctx.moveTo(-60, 1278); ctx.lineTo(W + 60, 1240); ctx.stroke(); ctx.setLineDash([]);
    for (const [x, w, d] of [[200, 250, 0], [520, 270, 0.12], [850, 250, 0.24]]) { const kk = pop(t - 2.84 - d, 0.4); if (kk <= 0) continue; ctx.save(); ctx.translate(x, 1200); ctx.scale(kk, kk);
      ctx.fillStyle = '#5E676B'; ctx.strokeStyle = '#0B1418'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.bezierCurveTo(-w / 2, -w * 0.52, w / 2, -w * 0.52, w / 2, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#7A8488'; ctx.beginPath(); ctx.moveTo(-w * 0.4, -6); ctx.bezierCurveTo(-w * 0.38, -w * 0.38, -w * 0.05, -w * 0.4, 0, -w * 0.39); ctx.lineTo(0, -w * 0.33); ctx.bezierCurveTo(-w * 0.2, -w * 0.32, -w * 0.32, -w * 0.25, -w * 0.32, -6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#141A1D'; ctx.beginPath(); ctx.moveTo(-w * 0.26, 0); ctx.bezierCurveTo(-w * 0.25, -w * 0.26, w * 0.25, -w * 0.26, w * 0.26, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#FFD27A'; ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 3 + x); ctx.beginPath(); ctx.arc(w * 0.36, -w * 0.12, 5, 0, 7); ctx.fill(); ctx.restore(); }
    // watchtower + sweeping searchlight
    ctx.fillStyle = '#20282B'; ctx.fillRect(1000, 1060, 14, 180); ctx.fillRect(985, 1040, 44, 26);
    const sa = -2.2 + 0.55 * Math.sin(t * 0.9); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const sg = ctx.createRadialGradient(1007, 1050, 10, 1007, 1050, 900); sg.addColorStop(0, 'rgba(255,248,220,0.30)'); sg.addColorStop(1, 'rgba(255,248,220,0)');
    ctx.fillStyle = sg; ctx.beginPath(); ctx.moveTo(1007, 1050); ctx.arc(1007, 1050, 900, sa - 0.09, sa + 0.09); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.restore();
  }
  // fence with razor wire
  const fk = clamp((t - 2.9) / 0.5);
  if (fk > 0) { ctx.save(); ctx.globalAlpha = fk; ctx.strokeStyle = '#8D979B'; ctx.lineWidth = 5; for (let x = -40; x < W + 60; x += 90) { ctx.beginPath(); ctx.moveTo(x, 1420); ctx.lineTo(x, 1320); ctx.stroke(); }
    ctx.lineWidth = 2; ctx.globalAlpha = fk * 0.6; for (let x = -40; x < W + 60; x += 18) { ctx.beginPath(); ctx.moveTo(x, 1330); ctx.lineTo(x + 30, 1418); ctx.moveTo(x + 30, 1330); ctx.lineTo(x, 1418); ctx.stroke(); }
    ctx.globalAlpha = fk; ctx.lineWidth = 3; for (let x = -40; x < W + 60; x += 22) { ctx.beginPath(); ctx.arc(x, 1316, 12, 0, 7); ctx.stroke(); } ctx.restore(); }
  // near pines framing the shot
  const r3 = rnd(33); for (let i = 0; i < 14; i++) { const side = i % 2 ? 1 : -1, x = (side < 0 ? 60 : W - 60) + side * (r3() * 120) - drift * (side < 0 ? 0.8 : 0.8) % 40, h = 380 + r3() * 260; pine(ctx, x, 1600 + r3() * 260, h, '#09191E'); }
  ctx.fillStyle = '#0A1A1F'; ctx.fillRect(-60, 1560, W + 120, 500);
  // fireflies of moving light so the frame is never still
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const r4 = rnd(7); for (let i = 0; i < 14; i++) { const x = r4() * W + 30 * Math.sin(t * 0.7 + i), y = 1100 + r4() * 450 + 20 * Math.cos(t * 0.9 + i * 2); ctx.globalAlpha = 0.4 + 0.4 * Math.sin(t * 2 + i); ctx.fillStyle = '#E8F7A0'; ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fill(); } ctx.restore();
  ctx.restore();
  if (yo !== 0) return;
  // Germany inset with the base marked
  const ik = 0;
  if (ik > 0) { ctx.save(); ctx.translate(540, 700); ctx.scale(ik, ik); const k = 34, cl = Math.cos(51 * Math.PI / 180), gp = (lo, la) => [(lo - 10.4) * k * cl, -(la - 51.2) * k];
    ctx.fillStyle = 'rgba(8,20,28,0.85)'; ctx.strokeStyle = C.gold; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(-200, -210, 400, 400, 30); ctx.fill(); ctx.stroke();
    const p = new Path2D(); for (const rr of GEO.deu) { for (let i = 0; i < rr.length; i += 2) { const q = gp(rr[i], rr[i + 1]); i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1]); } p.closePath(); }
    ctx.save(); ctx.clip(p, 'evenodd'); ISO_FLAG.deu(ctx, -200, -180, 400, 340); ctx.restore(); ctx.strokeStyle = '#FFF'; ctx.lineWidth = 3; ctx.stroke(p);
    const [bx, by] = gp(7.18, 50.17); ring(ctx, bx, by, 26, t, C.gold); shelterIcon(ctx, bx, by + 6, 0.55, pop(t - 1.8), { flags: [] }); ctx.restore(); }
  goldLabel(ctx, 'BÜCHEL AIR BASE', 540, 905, 70, win(t, 3.08, 8.2));
  chip(ctx, 'WESTERN GERMANY', 540, 990, win(t, 3.2, 8.2), { size: 32 });
  // three things it does NOT have
  iconCard(ctx, 195, 440, win(t, 3.58, 8.3), 'MISSILE SILOS', siloIcon, clamp((t - 4.05) / 0.3));
  iconCard(ctx, 540, 440, win(t, 4.74, 8.3), 'LAUNCHPADS', padIcon, clamp((t - 5.2) / 0.3));
  iconCard(ctx, 885, 440, win(t, 5.99, 8.3), 'NUKE SIGNS', signIcon, clamp((t - 6.5) / 0.3));
  kinetic(ctx, 'NO…', 250, win(t, 3.58, 6.9), 84, -4);
  kinetic(ctx, 'NOTHING TO SEE HERE?', 250, win(t, 7.0, 8.35), 70, -3, '#FFFFFF');
}

// ------------------------------------------------------------------ scene 2: under the shelter floor (8.46–15.1)
function sceneVault(ctx, t, yo) {
  ctx.save(); ctx.translate(0, yo);
  // shelter interior (cutaway): curved concrete arch, the jet parked inside
  ctx.fillStyle = '#0B1418'; ctx.fillRect(0, -40, W, 820);
  ctx.fillStyle = '#3F474B'; ctx.beginPath(); ctx.moveTo(-20, 780); ctx.bezierCurveTo(-20, 160, W + 20, 160, W + 20, 780); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1E2529'; ctx.beginPath(); ctx.moveTo(50, 780); ctx.bezierCurveTo(50, 240, W - 50, 240, W - 50, 780); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 4; i++) { const lx = 260 + i * 190, ly = 420 - (i === 1 || i === 2 ? 30 : 0); spotlight(ctx, lx, ly + 40, 240, 0.9 + 0.1 * Math.sin(t * 5 + i)); ctx.fillStyle = '#FFE9A8'; ctx.fillRect(lx - 16, ly, 32, 8); }
  jetSide(ctx, 540, 700, 640, { cross: true });
  chip(ctx, 'INSIDE AN AIRCRAFT SHELTER', 540, 330, win(t, 9.6, 11.0), { size: 34 });
  // the floor slab and the earth below
  ctx.fillStyle = '#9AA0A3'; ctx.fillRect(0, 780, W, 46); ctx.fillStyle = '#5B4632'; ctx.fillRect(0, 826, W, 1200);
  const r = rnd(4); for (let i = 0; i < 220; i++) { ctx.fillStyle = r() < 0.5 ? 'rgba(0,0,0,0.18)' : 'rgba(255,255,255,0.06)'; ctx.beginPath(); ctx.arc(r() * W, 830 + r() * 1100, 4 + r() * 12, 0, 7); ctx.fill(); }
  ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 6; for (const y of [1060, 1380]) { ctx.beginPath(); for (let x = 0; x <= W; x += 30) ctx.lineTo(x, y + 14 * Math.sin(x * 0.012 + y)); ctx.stroke(); }
  const fl = win(t, 9.1, 10.95);
  if (fl > 0) { ctx.save(); ctx.globalAlpha = fl; ctx.strokeStyle = C.yellow; ctx.lineWidth = 8; ctx.setLineDash([26, 16]); ctx.lineDashOffset = -t * 60; ctx.shadowColor = C.yellow; ctx.shadowBlur = 16; ctx.beginPath(); ctx.moveTo(0, 803); ctx.lineTo(W, 803); ctx.stroke(); ctx.restore();
    sarrow(ctx, 540, 900, 540, 1060, clamp((t - 9.3) / 0.4), C.yellow, 14); chip(ctx, 'UNDER THE FLOOR', 540, 1150, fl, { size: 40, stroke: C.yellow }); }
  // the steel vault (rises a little on "vaults" so we can peek inside)
  const vk = pop(t - 10.9, 0.4); if (vk > 0) {
    const lift = 70 * easeOut((t - 11.52) / 0.7), vx = 340, vy = 860 - lift, vw = 400, vh = 400;
    ctx.save(); ctx.translate(540, vy + vh / 2); ctx.scale(vk, vk); ctx.translate(-540, -(vy + vh / 2));
    ctx.fillStyle = '#2A2F33'; ctx.fillRect(vx - 14, vy - 14, vw + 28, vh + 28);
    const g = ctx.createLinearGradient(vx, 0, vx + vw, 0); g.addColorStop(0, '#59626A'); g.addColorStop(0.5, '#8D969E'); g.addColorStop(1, '#59626A'); ctx.fillStyle = g; ctx.fillRect(vx, vy, vw, vh);
    ctx.fillStyle = '#12171B'; ctx.fillRect(vx + 30, vy + 30, vw - 60, vh - 60);
    ctx.fillStyle = '#C9CED3'; for (const [x, y] of [[vx + 14, vy + 14], [vx + vw - 14, vy + 14], [vx + 14, vy + vh - 14], [vx + vw - 14, vy + vh - 14]]) { ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fill(); }
    ctx.strokeStyle = '#0B0E10'; ctx.lineWidth = 6; ctx.strokeRect(vx, vy, vw, vh);
    // hazard stripes on the lid edge
    ctx.save(); ctx.beginPath(); ctx.rect(vx, vy - 14, vw, 14); ctx.clip(); for (let x = vx - 20; x < vx + vw; x += 28) { ctx.fillStyle = '#F4D03F'; ctx.beginPath(); ctx.moveTo(x, vy); ctx.lineTo(x + 14, vy - 14); ctx.lineTo(x + 28, vy - 14); ctx.lineTo(x + 14, vy); ctx.fill(); } ctx.restore();
    // what's inside: silhouette tease, then the reveal
    const reveal = clamp((t - 13.13) / 0.3), drawBombs = g2 => { bomb(g2, 540, vy + 140, 300, { flag: reveal > 0.5 }); bomb(g2, 540, vy + 270, 300, { flag: reveal > 0.5 }); };
    if (t > 11.6) { if (reveal < 1) silhouette(ctx, g2 => drawBombs(g2), reveal); else drawBombs(ctx); }
    if (t > 11.7 && t < 13.2) styledText(ctx, '?', 540, vy + vh / 2, 170, { k: pop(t - 11.75) * popOut(13.15 - t), fill: C.yellow, stroke: C.goldDark });
    ctx.restore();
    chip(ctx, 'STEEL VAULTS', 540, 1360, win(t, 11.12, 13.0), { size: 44 });
    goldLabel(ctx, 'US NUCLEAR BOMBS (B61)', 540, 1360, 58, win(t, 13.2, 15.2));
  }
  ctx.restore();
  if (yo === 0) stamp(ctx, 'WIDELY BELIEVED', 540, 210, t, 11.9, { size: 56, color: '#F4D03F', rot: -6, until: 15.0 });
}

// ------------------------------------------------------------------ scene 3: the five countries (15.07–28.5) + scene 6: Turkey (43.9–55.9)
function sceneMap(ctx, t) {
  const toTR = clamp((t - 46.46) / 1.5), c0 = t < 43.8 ? CAM_EU : camLerp(CAM_EU, CAM_TR, toTR);
  const c = { ...c0, z: c0.z * (1 + 0.012 * Math.sin(t * 0.5)) };
  const late = t > 43.8;
  drawMap(ctx, c, t, { hi: iso => late ? (iso === 'tur' ? clamp((t - 48.05) / 0.4) : 0) : clamp((t - HOST_T[iso]) / 0.35) * (t > 43.5 ? 1 - clamp((t - 43.5) / 0.3) : 1), hiCol: iso => late ? '#E8484F' : '#E0B43A' });
  if (!late) {
    // country name pins + a "no nukes" badge on each host
    for (const [iso, i] of HOSTS) { const [[lo, la], [plo, pla]] = PIN[iso], k = pop(t - HOST_T[iso]) * popOut(28.4 - t), [x, y] = P(c, lo, la), [px, py] = P(c, plo, pla);
      if (k > 0 && (px !== x || py !== y)) { ctx.save(); ctx.globalAlpha = clamp(k); ctx.strokeStyle = '#FFF'; ctx.lineWidth = 3; ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(px, py); ctx.stroke(); ctx.restore(); }
      flagPin(ctx, iso, px, py, 30, k); noNukes(ctx, px + 34, py - 34, 20, pop(t - HOST_T[iso] - 0.25) * popOut(24.4 - t)); }
    chip(ctx, 'OFFICIALLY:', 540, 250, win(t, 15.18, 21.0), { size: 40 });
    stamp(ctx, 'NO NUCLEAR WEAPONS', 540, 360, t, 16.45, { size: 58, rot: -5, until: 21.0, bg: 'rgba(255,255,255,0.92)' });
    chip(ctx, 'A COLD WAR DEAL', 540, 250, win(t, 21.3, 24.3), { size: 40 });
    title(ctx, 'NUCLEAR SHARING', 370, win(t, 22.89, 24.3), 96);
    // the US keeps ~100 bombs: count up, then they fly to the bases
    person(ctx, 'us_point', 190, 1560, 300, { k: win(t, 23.68, 28.4) });
    chip(ctx, 'ESTIMATED', 540, 400, win(t, 24.46, 28.3), { size: 34, stroke: '#9FB3BB' });
    odometer(ctx, t, 25.43, 1.0, 0, 100, v => `~${Math.round(v)} US BOMBS`, 540, 270, 100, { k: t < 28.2 ? 1 : popOut(28.4 - t) });
    for (let i = 0; i < BASES.length; i++) { const [lo, la] = BASES[i], [bx, by] = P(c, lo, la), t0 = 26.6 + i * 0.14, u = clamp((t - t0) / 0.55);
      if (u > 0 && u < 1) { const sx = 280, sy = 1060, e = easeIO(u); bomb(ctx, lerp(sx, bx, e), lerp(sy, by, e) - 160 * Math.sin(Math.PI * e), 70, { rot: Math.atan2(by - sy, bx - sx) - 0.8 * Math.cos(Math.PI * e) }); }
      shelterIcon(ctx, bx, by, 0.5, pop(t - t0 - 0.55) * popOut(28.4 - t), { t }); }
  } else {
    // Turkey: the strangest vault (real clock, v2 voice: 46.35–62.97)
    const [ix, iy] = P(c, 35.43, 37.0);
    kinetic(ctx, 'THE STRANGEST VAULT', 260, win(t, 46.6, 48.85), 82);
    flagPin(ctx, 'tur', ...P(c, 33.0, 39.6), 34, pop(t - 48.05) * popOut(60.0 - t));
    const off = t > 57.8;
    if (t > 47.9 && t < 57.7) ring(ctx, ix, iy, 60, t, C.gold);
    shelterIcon(ctx, ix, iy, 1.4, pop(t - 47.9), { t, flags: ['tur', 'usa'] });
    goldLabel(ctx, 'İNCİRLİK AIR BASE', ix - 40, iy + 70, 54, win(t, 48.05, 57.7));
    stamp(ctx, 'JULY 2016', 540, 300, t, 49.0, { size: 96, color: '#E63946', rot: -6, until: 50.9, bg: 'rgba(255,255,255,0.92)' });
    // coup attempt: red alert
    const alert = win(t, 50.17, 57.7);
    if (alert > 0) { const pu = 0.5 + 0.5 * Math.sin(t * 9); ctx.save(); ctx.globalAlpha = alert * (0.14 + 0.18 * pu); ctx.strokeStyle = '#FF2A2A'; ctx.lineWidth = 60; ctx.strokeRect(0, 0, W, H); ctx.restore();
      chip(ctx, '⚠ COUP ATTEMPT', 540, 430, win(t, 50.17, 54.85), { size: 46, bg: '#B3121B', stroke: '#FFF' }); }
    chip(ctx, 'TURKISH OFFICIALS SAID:', 540, 300, win(t, 50.98, 54.85), { size: 40 });
    // the tanker takes off from the base and refuels the rebel fighter jets
    if (t > 51.9 && t < 55.0) { const u = easeOut((t - 51.97) / 2.2), fx = lerp(ix, 640, u), fy = lerp(iy, 1330, u), k = popOut(54.95 - t), sc = lerp(0.35, 1, easeOut((t - 51.97) / 0.8));
      ctx.save(); ctx.globalAlpha = k; ctx.strokeStyle = C.yellow; ctx.lineWidth = 7; ctx.setLineDash([16, 12]); ctx.lineCap = 'round'; ctx.shadowColor = C.yellow; ctx.shadowBlur = t > 54.11 ? 18 : 0;
      ctx.beginPath(); ctx.moveTo(ix, iy); ctx.quadraticCurveTo(lerp(ix, fx, 0.5) + 120, lerp(iy, fy, 0.5) - 60, fx - 120 * sc, fy); ctx.stroke(); ctx.restore();
      const bob = Math.sin(t * 3) * 6;
      if (t > 53.2) { const jk = pop(t - 53.24) * k; for (const [dx, dy] of [[-300, 70], [-300, -60]]) { ctx.save(); ctx.strokeStyle = '#2A2F33'; ctx.lineWidth = 5; ctx.globalAlpha = jk; ctx.beginPath(); ctx.moveTo(fx - 130, fy + bob + 8); ctx.lineTo(fx + dx * 0.55 + 70, fy + dy * 0.9 + bob); ctx.stroke(); ctx.restore(); jetSide(ctx, fx + dx * 0.55, fy + dy + bob, 170, { col: '#4D5A55', k: jk }); } }
      jetSide(ctx, fx, fy + bob, 330 * sc, { col: '#C9CED3', col2: '#A9B0B6', k });
      chip(ctx, 'TANKER', fx + 40, fy - 70 + bob, win(t, 52.0, 54.85), { size: 28 });
      chip(ctx, 'REBEL FIGHTER JETS', fx - 160, fy + 160 + bob, win(t, 53.3, 54.85), { size: 28, bg: '#B3121B', stroke: '#FFF' });
      kinetic(ctx, 'REFUELLED FROM THIS BASE', 540, win(t, 54.11, 54.9), 66); }
    // up to half of the bombs
    kinetic(ctx, 'UP TO HALF', 270, win(t, 56.0, 57.7), 108);
    chip(ctx, 'BELIEVED', 540, 525, win(t, 55.15, 57.7), { size: 32, stroke: '#9FB3BB' });
    if (t > 54.85 && t < 57.85) { for (let i = 0; i < 10; i++) { const x = 140 + (i % 5) * 200, y = 1290 + Math.floor(i / 5) * 110, hot = i < 5 && t > 56.07; bomb(ctx, x, y, 150, { k: pop(t - 54.9 - i * 0.05) * popOut(57.8 - t), flat: hot ? null : '#5E666D', fin: hot ? '#8C949C' : '#4A5157' }); if (hot) spotlight(ctx, x, y, 90, 0.9); } }
    // power cut: the lights go out, then a spotlight finds the commander
    if (off) { const fl = t < 58.3 ? (Math.sin(t * 55) > 0 ? 0.9 : 0.35) : 0.84; dim(ctx, fl);
      kinetic(ctx, 'POWER CUT', 300, win(t, 58.1, 58.95), 110, -4, '#FFFFFF'); styledText(ctx, '🔌', 820, 300, 90, { k: win(t, 58.1, 58.95), shadow: 0 });
      if (t > 58.7) { const a = clamp((t - 58.75) / 0.25); ctx.save(); ctx.globalAlpha = a; const g = ctx.createLinearGradient(540, 0, 540, 1400); g.addColorStop(0, 'rgba(255,245,210,0.0)'); g.addColorStop(1, 'rgba(255,245,210,0.22)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(500, 0); ctx.lineTo(580, 0); ctx.lineTo(800, 1360); ctx.lineTo(280, 1360); ctx.closePath(); ctx.fill(); ctx.restore();
        chip(ctx, 'THE BASE COMMANDER', 540, 430, win(t, 59.0, 60.55), { size: 40 });
        const cuffed = t > 59.85; person(ctx, cuffed ? 'tr_cuffed' : 'tr_cmd', 540, 1360, 360, { k: pop(t - 58.85) * popOut(60.7 - t) * (cuffed ? 1 + 0.06 * Math.max(0, 1 - (t - 59.85) * 5) : 1) });
        puff(ctx, 380, 1000, 160, clamp((t - 59.82) / 0.4), 5); puff(ctx, 700, 1000, 160, clamp((t - 59.82) / 0.4), 6);
        stamp(ctx, 'ARRESTED', 540, 640, t, 59.85, { size: 90, rot: -8, until: 60.7, bg: 'rgba(255,255,255,0.92)' }); } }
  }
}

// ------------------------------------------------------------------ scene 4: the idea — park US bombs in Europe (28.5–34.1)
function sceneIdea(ctx, t) {
  cutWorld(ctx, 1, 'blueprint', t);
  kinetic(ctx, 'THE IDEA WAS SIMPLE', 260, win(t, 28.6, 31.2), 78, -3, '#FFFFFF');
  chip(ctx, 'PARKED IN EUROPE', 540, 260, win(t, 31.25, 33.95), { size: 44 });
  // a parking lot called Europe
  const lk = pop(t - 28.75, 0.4); if (lk > 0) { ctx.save(); ctx.translate(780, 760); ctx.scale(lk, lk);
    ctx.fillStyle = '#2B3138'; ctx.strokeStyle = '#FFF'; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-250, -230, 500, 460, 24); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#F4F4F4'; ctx.lineWidth = 6; for (let i = 0; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(-200, -180 + i * 120); ctx.lineTo(200, -180 + i * 120); ctx.stroke(); }
    ctx.fillStyle = '#1E5BD8'; ctx.strokeStyle = '#FFF'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(150, -340, 120, 120, 16); ctx.fill(); ctx.stroke(); setFont(ctx, 'Montserrat', 92); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('P', 210, -276);
    ctx.fillStyle = '#9AA4AA'; ctx.fillRect(204, -220, 12, 60); ctx.restore();
    styledText(ctx, 'EUROPE', 690, 465, 54, { k: lk, fill: C.gold, stroke: C.goldDark }); }
  for (let i = 0; i < 3; i++) { const t0 = 30.27 + i * 0.28, u = easeOut((t - t0) / 0.55); if (t < t0) continue; const x = lerp(-200, 780, u), y = 640 + i * 120; bomb(ctx, x, y, 300, { flag: true, k: 1 }); if (u < 1) { ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 5; for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.moveTo(x - 180 - j * 30, y - 20 + j * 20); ctx.lineTo(x - 260 - j * 40, y - 20 + j * 20); ctx.stroke(); } ctx.restore(); } }
  person(ctx, 'us_point', 170, 1000, 290, { k: pop(t - 28.9) });
  // the allies: "our own bomb?" ... no need
  const ak = pop(t - 31.91);
  [['de_ok', 280], ['it_ok', 540], ['nl_ok', 800]].forEach(([nm, x], i) => person(ctx, nm, x, 1575, 230, { k: pop(t - 31.91 - i * 0.1), sq: 0.03 * Math.sin(t * 6 + i) }));
  if (t > 31.95) { bubble(ctx, 540, 1100, 'BUILD OUR OWN BOMB?', 40, [0, 70], ak * popOut(32.75 - t)); stamp(ctx, 'NO NEED ✓', 540, 1100, t, 32.77, { size: 66, color: '#1E9E57', rot: -6, bg: 'rgba(255,255,255,0.95)' }); }
}

// ------------------------------------------------------------------ scene 5: two keys (34.05–43.9)
function sceneKeys(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1A2228'); g.addColorStop(1, '#2E3840'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 3; for (let x = 0; x < W; x += 135) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  ctx.save(); ctx.beginPath(); ctx.rect(0, 1590, W, 36); ctx.clip(); for (let x = -40; x < W + 40; x += 60) { ctx.fillStyle = '#F4D03F'; ctx.beginPath(); ctx.moveTo(x, 1626); ctx.lineTo(x + 30, 1590); ctx.lineTo(x + 60, 1590); ctx.lineTo(x + 30, 1626); ctx.fill(); } ctx.restore();
  spotlight(ctx, 540, 600, 620, 0.8 + 0.1 * Math.sin(t * 2));
  // the vault door, split down the middle
  const split = easeOut((t - 35.88) / 0.6) * 16, dk = pop(t - 34.15, 0.4), x0 = 330, x1 = 750, y0 = 450, y1 = 990;
  ctx.save(); ctx.translate(540, 720); ctx.scale(dk, dk); ctx.translate(-540, -720);
  for (const side of [-1, 1]) { const xa = side < 0 ? x0 - split : 540 + split, xb = side < 0 ? 540 - split : x1 + split, dg = ctx.createLinearGradient(xa, 0, xb, 0);
    dg.addColorStop(0, '#6E777F'); dg.addColorStop(0.5, '#A3ACB4'); dg.addColorStop(1, '#6E777F'); ctx.fillStyle = dg; ctx.fillRect(xa, y0, xb - xa, y1 - y0); ctx.strokeStyle = '#0B0E10'; ctx.lineWidth = 6; ctx.strokeRect(xa, y0, xb - xa, y1 - y0);
    const tint = clamp((t - 36.48) / 0.4); if (tint > 0) { ctx.save(); ctx.globalAlpha = 0.28 * tint; flagRect(ctx, side < 0 ? 'usa' : 'deu', xa, y0, xb - xa, y1 - y0, { border: false }); ctx.restore(); }
    const kx = side < 0 ? 435 - split : 645 + split, glow = side < 0 ? win(t, 37.61, 43.8) : win(t, 41.45, 43.8);
    ctx.fillStyle = '#20262B'; ctx.beginPath(); ctx.arc(kx, 700, 46, 0, 7); ctx.fill(); ctx.strokeStyle = glow > 0 ? C.yellow : '#0B0E10'; ctx.lineWidth = 6; if (glow > 0) { ctx.shadowColor = C.yellow; ctx.shadowBlur = 20 * glow; } ctx.stroke(); ctx.shadowBlur = 0;
    ctx.fillStyle = '#05080A'; ctx.beginPath(); ctx.arc(kx, 690, 13, 0, 7); ctx.fill(); ctx.fillRect(kx - 6, 690, 12, 30);
    for (let yy = y0 + 40; yy < y1; yy += 120) { ctx.fillStyle = '#C9CED3'; ctx.beginPath(); ctx.arc(xa + 20, yy, 6, 0, 7); ctx.arc(xb - 20, yy, 6, 0, 7); ctx.fill(); } }
  if (split > 1) { ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 6; ctx.shadowColor = C.yellow; ctx.shadowBlur = 24; ctx.beginPath(); ctx.moveTo(540, y0 - 20); ctx.lineTo(540, y1 + 20); ctx.stroke(); ctx.restore(); }
  trefoil(ctx, 540, 545, 34, '#111', '#FFD43B');
  ctx.restore();
  kinetic(ctx, 'NOBODY USES ONE ALONE', 270, win(t, 34.3, 35.85), 74);
  kinetic(ctx, 'CONTROL: SPLIT IN TWO', 270, win(t, 35.9, 40.3), 74);
  kinetic(ctx, 'AT MOST OF THESE BASES', 270, win(t, 40.35, 43.85), 70, -3, '#FFFFFF');
  // US side: guards the vaults + holds the arming codes
  const codes = t > 39.36; person(ctx, codes ? 'us_codes' : 'us_key', 175, 1560, 290, { k: pop(t - 37.61) });
  puff(ctx, 175, 1200, 200, clamp((t - 39.33) / 0.45), 3);
  chip(ctx, 'US: GUARDS THE VAULTS', 540, 1080, win(t, 38.2, 39.3), { size: 32 });
  chip(ctx, 'US: HOLDS THE ARMING CODES', 540, 1080, win(t, 39.36, 41.35), { size: 32 });
  // host side: owns the jets
  person(ctx, 'de_key', 905, 1560, 290, { k: pop(t - 41.45) });
  chip(ctx, 'HOST COUNTRY: OWNS THE JETS', 540, 1080, win(t, 41.45, 43.85), { size: 30 });
  if (t > 42.4) { const u = easeOut((t - 42.46) / 0.6); jetSide(ctx, lerp(-260, 540, u), 1330, 330, { cross: true }); }
}

// ------------------------------------------------------------------ storyboard (real time = voice time)
// ------------------------------------------------------------------ v2 opening: "pull up a satellite map…" (0–3.9, real clock)
const SH = 2.46;   // v2 voice: line 1 is 2.46 s longer; scenes 2–5 keep their old clock (ts = t - SH)
const FKN = [[3.2, 0.27], [5.43, 2.84], [5.65, 3.08], [6.13, 3.58], [6.61, 4.05], [7.21, 4.74], [7.43, 4.90], [8.45, 5.99], [8.63, 6.16], [9.59, 7.19], [10.92, 8.46], [12, 9.54]];
function fmap(t) { if (t <= FKN[0][0]) return Math.max(0, FKN[0][1] - (FKN[0][0] - t)); for (let i = 1; i < FKN.length; i++) if (t <= FKN[i][0]) { const [a0, b0] = FKN[i - 1], [a1, b1] = FKN[i]; return lerp(b0, b1, (t - a0) / (a1 - a0)); } return t - SH; }
const ZK = [[0, 22], [1.3, 26], [2.2, 62], [2.68, 72], [3.7, 6000]];
function zoomAt(t) { if (t <= ZK[0][0]) return ZK[0][1]; for (let i = 1; i < ZK.length; i++) if (t <= ZK[i][0]) { const [a0, z0] = ZK[i - 1], [a1, z1] = ZK[i]; return Math.exp(lerp(Math.log(z0), Math.log(z1), easeIO((t - a0) / (a1 - a0)))); } return ZK[ZK.length - 1][1]; }
let CROWNS = null;
function sceneOpen(ctx, t) {
  const u = clamp((t - 3.2) / 0.5), e = easeIn(u);
  ctx.save(); ctx.globalAlpha = 1 - clamp((u - 0.45) / 0.55);
  if (u === 0) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0B1820'); g.addColorStop(1, '#16303B'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  ctx.translate(540, 940); ctx.scale(1 + 3.2 * e, 1 + 3.2 * e); ctx.translate(-540, -940);
  const X0 = 250, Y0 = 380, PW = 580, PH = 1120, SX0 = X0 + 18, SY0 = Y0 + 18, SW = PW - 36, SHh = PH - 36;
  ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.roundRect(X0 + 14, Y0 + 20, PW, PH, 70); ctx.fill();
  ctx.fillStyle = '#121417'; ctx.strokeStyle = '#3A3F45'; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(X0, Y0, PW, PH, 70); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.roundRect(SX0, SY0, SW, SHh, 54); ctx.clip();
  const z = zoomAt(t), m = clamp((t - 2.2) / 0.8), c = { cx: lerp(10.5, 7.18, easeIO(m)), cy: -mercY(lerp(50.6, 50.17, easeIO(m))), z, sx: 540, sy: 960 };
  drawMap(ctx, c, t, { hi: iso => iso === 'deu' ? win(t, 1.6, 2.9) * 0.55 : 0 });
  const sat = clamp((Math.log(z) - Math.log(110)) / (Math.log(900) - Math.log(110)));
  if (sat > 0) { ctx.save(); ctx.globalAlpha = sat; ctx.fillStyle = '#20391F'; ctx.fillRect(SX0, SY0, SW, SHh);
    if (!CROWNS) { const r = rnd(77); CROWNS = []; for (let i = 0; i < 3200; i++) CROWNS.push([7.18 + (r() - 0.5) * 0.3, 50.17 + (r() - 0.5) * 0.24, 0.7 + r() * 0.6, r()]); }
    for (const [lo, la, rr, sh] of CROWNS) { const [x, y] = P(c, lo, la); if (x < SX0 - 20 || x > SX0 + SW + 20 || y < SY0 - 20 || y > SY0 + SHh + 20) continue; const rad = Math.max(1.2, z * 0.0011 * rr); ctx.fillStyle = sh < 0.5 ? '#2E5230' : '#3A6638'; ctx.beginPath(); ctx.arc(x, y, rad, 0, 7); ctx.fill(); }
    // the base from above: runway, taxiway and shelter humps
    const [ax, ay] = P(c, 7.155, 50.168), [bx, by] = P(c, 7.205, 50.176), rw = Math.max(2, z * 0.0011); ctx.strokeStyle = '#8A8F92'; ctx.lineWidth = rw; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
    ctx.strokeStyle = '#6E7376'; ctx.lineWidth = rw * 0.4; ctx.beginPath(); ctx.moveTo(ax, ay + rw * 1.6); ctx.lineTo(bx, by + rw * 1.6); ctx.stroke();
    for (let i = 0; i < 7; i++) { const [hx, hy] = P(c, 7.163 + i * 0.006, 50.1655 + (i % 2) * 0.0015); ctx.fillStyle = '#B5BABD'; ctx.beginPath(); ctx.ellipse(hx, hy, rw * 0.9, rw * 0.6, 0, 0, 7); ctx.fill(); }
    ctx.restore(); }
  if (t > 3.0) ring(ctx, ...P(c, 7.18, 50.17), 70, t, C.yellow);
  flagPin(ctx, 'deu', ...P(c, 10.4, 51.0), 26, win(t, 1.69, 2.6));
  // map-app search bar
  ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.beginPath(); ctx.roundRect(SX0 + 24, SY0 + 70, SW - 48, 74, 37); ctx.fill();
  const q = 'western germany', typed = q.slice(0, Math.floor(clamp((t - 1.25) / 0.6) * q.length)); setFont(ctx, 'Montserrat', 32); ctx.fillStyle = typed ? '#141416' : '#8A8F92'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText('🔍  ' + (typed || 'Search satellite map'), SX0 + 50, SY0 + 108); if (typed && Math.sin(t * 12) > 0 && t < 2.6) { const w = ctx.measureText('🔍  ' + typed).width; ctx.fillRect(SX0 + 52 + w, SY0 + 88, 3, 40); }
  chip(ctx, t < 2.6 ? 'MAP' : 'SATELLITE', SX0 + SW - 110, SY0 + SHh - 70, 1, { size: 26 });
  ctx.restore();
  ctx.fillStyle = '#05080A'; ctx.beginPath(); ctx.roundRect(540 - 70, Y0 + 26, 140, 30, 15); ctx.fill();
  ctx.restore();
  if (u === 0) { kinetic(ctx, 'TRY THIS 📱', 220, popOut(3.25 - t), 84, -4); chip(ctx, 'PULL UP A SATELLITE MAP', 540, 320, popOut(3.25 - t), { size: 36 }); }
  chip(ctx, 'ZOOM IN  ＋', 540, 1560, win(t, 2.68, 3.25), { size: 40, stroke: C.yellow });
}

// ------------------------------------------------------------------ storyboard (real time = voice time; scenes 2–5 run on their old clock)
function scene(ctx, t) {
  const ts = t - SH;
  if (t < 11.75) { const u = clamp((t - 10.96) / 0.75), e = easeIO(u); if (t > 3.15) sceneForest(ctx, fmap(t), -H * e); if (t < 3.9) sceneOpen(ctx, t); if (u > 0) sceneVault(ctx, ts, H * (1 - e)); }
  else if (ts < 15.07) sceneVault(ctx, ts, 0);
  else if (ts < 28.49) sceneMap(ctx, ts);
  else if (ts < 34.05) sceneIdea(ctx, ts);
  else if (t < 46.35) sceneKeys(ctx, ts);
  else sceneMap(ctx, t);
  for (const tc of [17.53, 30.95, 36.51, 46.35]) { const d = t - tc; if (d > -0.18 && d < 0.18) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(d) / 0.18; ctx.fillStyle = '#05080A'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  flash(ctx, clamp((ts - 13.13) / 0.35)); flash(ctx, clamp((t - 59.85) / 0.3), '#FFDDDD');
  // end card
  if (t > 60.55) { const kc = clamp((t - 60.6) / 0.3); dim(ctx, 0.74 * kc); title(ctx, '~100 US BOMBS\nIN 5 COUNTRIES', 500, pop(t - 60.65), 100);
    if (window.TIKTOK) { const kc2 = pop(t - 60.8); chip(ctx, 'FULL VIDEO ON YOUTUBE', W / 2, 1180, kc2, { size: 50 }); styledText(ctx, 'SEARCH: MAPHELD', W / 2, 1290, 64, { k: kc2 * (1 + 0.04 * Math.sin(t * 8)), fill: C.yellow, stroke: C.goldDark, rot: -2 }); }
    else person(ctx, 'tr_cuffed', 540, 1560, 320, { k: pop(t - 60.85) }); }
}
const QUESTION = 'SHOULD EUROPE KEEP\nTHESE NUCLEAR VAULTS? 👇';
const CAPTIONS = [
  [0.00, 1.30, 'Pull up a satellite map'],
  [1.30, 2.60, 'of western Germany'],
  [2.60, 4.80, 'zoom into a quiet pine forest'],
  [4.80, 6.10, "you'll find an air base"],
  [6.10, 7.15, 'no missile silos'],
  [7.15, 8.40, 'no launchpads'],
  [8.40, 10.85, 'no nuclear warning signs'],
  [10.96, 13.31, 'Yet under its shelter floors'],
  [13.31, 14.34, 'sit steel vaults'],
  [14.34, 15.56, 'widely believed to hold'],
  [15.56, 17.41, 'American nuclear bombs'],
  [17.56, 20.41, 'Officially, Germany owns no nukes'],
  [20.41, 21.96, 'neither do Italy, Belgium'],
  [21.96, 23.36, 'the Netherlands or Turkey'],
  [23.41, 24.86, 'But under a Cold War deal'],
  [24.86, 26.06, 'called nuclear sharing'],
  [26.06, 27.86, 'the US is estimated to keep'],
  [27.86, 29.26, 'about 100 nuclear bombs'],
  [29.26, 30.81, 'across those five countries'],
  [31.01, 32.26, 'The idea was simple'],
  [32.26, 34.21, 'park US bombs in Europe'],
  [34.21, 36.41, "so allies wouldn't build their own"],
  [36.56, 38.26, 'so nobody could use one alone'],
  [38.26, 39.96, 'control was split in two'],
  [39.96, 41.41, 'US troops guard the vaults'],
  [41.41, 42.56, 'and hold the arming codes'],
  [42.56, 43.86, 'at most of these bases'],
  [43.86, 44.86, 'the host country owns'],
  [44.86, 46.26, 'the jets built to carry them'],
  [46.40, 47.90, 'But the strangest vault…'],
  [47.90, 48.85, 'is in Turkey'],
  [48.85, 49.85, 'In 2016'],
  [49.85, 50.95, 'during a coup attempt'],
  [50.95, 51.90, 'Turkish officials said'],
  [51.90, 53.20, 'the tanker planes refuelling'],
  [53.20, 54.10, 'the rebel fighter jets'],
  [54.10, 55.50, 'took off from the base'],
  [55.50, 57.50, 'believed to hold up to half'],
  [57.60, 58.75, 'Its power was cut'],
  [58.75, 60.45, 'and its own commander was arrested'],
];
function drawText(ctx, t) { for (const [t0, t1, txt] of CAPTIONS) { const k = t0 === 0 ? (t < t1 ? 1 : 0) * popOut(t1 - t, 0.18) : win(t, t0, t1, .22, .16); if (k > 0) styledText(ctx, txt, W / 2, CAPTION.y + 80, CAPTION.size, { k, shadow: CAPTION.shadow, maxW: 1000 }); } }
function vignette(ctx) { const g = ctx.createRadialGradient(W / 2, H * .45, H * .35, W / 2, H * .5, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.42)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function renderAt(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  scene(ctx, t); vignette(ctx); if (t < 60.55) drawText(ctx, t);
  if (t > 59.3) { const y = t < 60.55 ? 1480 : lerp(1480, 830, easeIO((t - 60.55) / 0.45)); styledText(ctx, QUESTION, W / 2, y, 56, { k: pop(t - 59.3), fill: C.yellow, stroke: C.goldDark, rot: -2 }); }
  ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = ctx.createPattern(NOISE_FINE, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
}
window.renderAt = renderAt; window.READY = false;
loadAssets().then(() => {
  window.READY = true; if (new URLSearchParams(location.search).has('render')) return;
  const ctl = document.getElementById('ctl'), bar = document.getElementById('bar'), btn = document.getElementById('play');
  ctl.style.display = 'flex'; let playing = false, t = 0, last = 0;
  const draw = () => { renderAt(t); bar.value = t; };
  btn.onclick = () => { playing = !playing; btn.textContent = playing ? '❚❚' : '▶'; last = performance.now(); };
  bar.max = DURATION; bar.oninput = () => { t = +bar.value; draw(); };
  const tick = now => { if (playing) { t += (now - last) / 1000; if (t >= DURATION) t = 0; last = now; draw(); } requestAnimationFrame(tick); };
  requestAnimationFrame(tick); draw();
});
