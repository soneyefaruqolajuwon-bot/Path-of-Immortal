"""Bundle app.js + geometry + SVG assets + fonts into one self-contained dist/baarle_short.html."""
import base64, glob, json, os
HERE = os.path.dirname(os.path.abspath(__file__))
R = os.path.join(HERE, "..")
open(os.path.join(R, "src", "scene.js"), "w").write("".join(open(os.path.join(R, "src", f)).read() for f in ("_head_part.js", "story.js", "_tail_part.js")))

def b64(path):
    return base64.b64encode(open(path, "rb").read()).decode()

assets = {os.path.splitext(os.path.basename(f))[0]: "data:image/svg+xml;base64," + b64(f)
          for f in sorted(glob.glob(os.path.join(R, "assets", "*.svg")))}
fonts = "".join(
    f'@font-face{{font-family:"{fam}";font-weight:800;src:url(data:font/woff2;base64,{b64(os.path.join(R, "assets", "fonts", fn))}) format("woff2")}}'
    for fam, fn in (("Montserrat", "montserrat-latin-800-normal.woff2"), ("Playfair Display", "playfair-display-latin-800-normal.woff2")))
html = f"""<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Your Front Door Picks Your Country</title>
<style>{fonts}
:root{{--bg:#0b1a20;--fg:#e8eef0}}
html,body{{margin:0;height:100%;background:var(--bg);color:var(--fg);font-family:Montserrat,system-ui,sans-serif;overflow:hidden}}
#wrap{{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:8px 16px;box-sizing:border-box}}
canvas{{height:calc(100% - 56px);max-width:100%;aspect-ratio:9/16;object-fit:contain;border-radius:10px;box-shadow:0 6px 30px #0008}}
#ctl{{display:none;gap:10px;align-items:center;width:min(100%,420px)}}
#ctl button{{font:inherit;font-size:18px;width:44px;height:40px;border-radius:10px;border:0;background:#F4D03F;color:#141416}}
#ctl input{{flex:1}}
body.render #wrap{{padding:0}} body.render canvas{{height:auto;width:1080px;border-radius:0;box-shadow:none}}
</style></head><body>
<div id="wrap"><canvas id="cv" width="1080" height="1920"></canvas>
<div id="ctl"><button id="play" aria-label="Play">▶</button><input id="bar" type="range" min="0" max="69.53" step="0.01" value="0"></div></div>
<audio id="aud" preload="auto"></audio>
<script>if(location.search.includes('render'))document.body.classList.add('render');
window.ASSETS={json.dumps(assets)};window.TIKTOK={'true' if os.environ.get('TIKTOK') == '1' else 'false'};</script>
<script>{open(os.path.join(R, "src", "geo_data.js")).read()}</script>
<script>{open(os.path.join(R, "src", "tl_data.js")).read()}</script>
<script>{"".join(open(os.path.join(R, "src", f)).read() for f in ("head.js", "kit.js", "scene.js"))}</script>
</body></html>"""
out = os.path.join(R, "dist", "baarle_short.html")
os.makedirs(os.path.dirname(out), exist_ok=True)
open(out, "w").write(html)
print(out, os.path.getsize(out) // 1024, "KB")
