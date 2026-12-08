const NOSUBS = new URLSearchParams(location.search).has('nosubs');
function drawText(ctx, t) { if (NOSUBS) return; for (const [t0, t1, s] of CAPTIONS) { const k = win(t, t0, t1, .2, .14); if (k > 0) { setFont(ctx, CAPTION.font, CAPTION.size); const w = Math.min(1700, ctx.measureText(s).width) + 56; ctx.save(); ctx.globalAlpha = 0.5 * clamp(k); ctx.fillStyle = '#05080A'; ctx.beginPath(); ctx.roundRect(W / 2 - w / 2, CAPTION.y + 80 - 36, w, 72, 18); ctx.fill(); ctx.restore(); styledText(ctx, s, W / 2, CAPTION.y + 80, CAPTION.size, { k, shadow: CAPTION.shadow, maxW: 1700 }); } } }
function vignette(ctx) { const g = ctx.createRadialGradient(W / 2, H * .5, H * .45, W / 2, H * .5, H * 1.0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.4)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function thumb(ctx) {   // thumbnail: Svalbard ringed on the map + 3-4 big words
  const c = ctr(...pj(18.5, 78.6), 102, 1300, 480, NORTHUP); polarMap(ctx, c, { hl: { svalbard: 1 } });
  const p = new Path2D(); p.addPath(polarPath('svalbard'), cMat(c)); ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 6; ctx.shadowColor = C.yellow; ctx.shadowBlur = 28; ctx.stroke(p); ctx.stroke(p); ctx.restore();
  const g = ctx.createLinearGradient(0, 0, 1100, 0); g.addColorStop(0, 'rgba(5,15,20,0.55)'); g.addColorStop(1, 'rgba(5,15,20,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1100, H);
  const [cx, cy] = [1300, 480]; ctx.save(); ctx.strokeStyle = '#F2545B'; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 16; ctx.lineWidth = 15; ctx.beginPath(); ctx.arc(cx, cy, 290, 0, 7); ctx.stroke();
  ctx.lineWidth = 7; ctx.setLineDash([34, 22]); ctx.beginPath(); ctx.arc(cx, cy, 328, Math.PI * 0.45, Math.PI * 1.35); ctx.stroke(); ctx.restore();
  ctx.save(); setFont(ctx, 'Montserrat', 84); const sw = ctx.measureText('SVALBARD').width + 90; ctx.fillStyle = '#2A2E5C'; ctx.strokeStyle = '#0B0D14'; ctx.lineWidth = 9; ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
  ctx.beginPath(); ctx.roundRect(1300 - sw / 2, 70, sw, 128, 26); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.stroke(); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('SVALBARD', 1300, 138); ctx.restore();
  const big = (txt, y, fill) => { ctx.save(); ctx.font = '800 228px "Anton", sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
    ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowOffsetX = 8; ctx.shadowOffsetY = 12; ctx.shadowBlur = 10; ctx.strokeStyle = '#0B0D14'; ctx.lineWidth = 26; ctx.strokeText(txt, 70, y); ctx.shadowColor = 'transparent'; ctx.fillStyle = fill; ctx.fillText(txt, 70, y); ctx.restore(); };
  big('WHO OWNS', 450, '#FFFFFF'); big('THIS ISLAND?!', 700, '#F7C23E');
  ctx.save(); ctx.translate(560, 880); ctx.rotate(-3 * Math.PI / 180); setFont(ctx, 'Montserrat', 96); const pw = ctx.measureText('40+ COUNTRIES').width + 120; ctx.fillStyle = '#F2545B'; ctx.strokeStyle = '#0B0D14'; ctx.lineWidth = 10; ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 10;
  ctx.beginPath(); ctx.roundRect(-pw / 2, -88, pw, 176, 88); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.stroke(); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('40+ COUNTRIES', 0, 6); ctx.restore();
  person(ctx, 'no', 1700, 1100, 380, {}); }
function renderAt(t, ctx) {
  ctx = ctx || document.getElementById('cv').getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  if (t >= 900) { thumb(ctx); return; }
  scene(ctx, t); vignette(ctx); if (t < END) drawText(ctx, t);
  if (t > END + 0.2) styledText(ctx, QUESTION, W / 2, 570, 64, { k: pop(t - END - 0.2), fill: C.yellow, stroke: C.goldDark, rot: -2, maxW: 1700 });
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
