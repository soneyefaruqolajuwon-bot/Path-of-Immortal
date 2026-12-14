"""Builds SFX_CUES for render.py from the timings written in src/scene.js (every pop-in gets a sound)."""
import re, os
HERE = os.path.dirname(os.path.abspath(__file__)); S = open(os.path.join(HERE, "..", "src", "scene.js")).read()
N = r"(\d+(?:\.\d+)?)"
cues = []   # (t, name, priority)
for m in re.finditer(r"stamp\(ctx, [^;]*?, t, " + N, S): cues.append((float(m.group(1)), "slap", 3))
for m in re.finditer(r"(chip|bubble|emo|kinetic|scrollDoc|rectFlag|poleFlag|bottleIcon|oilRig|shipSide|swords|shipEmo|port|bricks|barge|title|iconX)\(ctx[^;]*?(?:pop|win)\(t,? -? ?" + N, S):
    cues.append((float(m.group(2)), "pop", 1))
for m in re.finditer(r"person\(ctx[^;]*?pop\(t - " + N, S): cues.append((float(m.group(1)), "boing", 0))
for m in re.finditer(r"odometer\(ctx, t, " + N + ", " + N, S):
    t0, d = float(m.group(1)), float(m.group(2)); k = 0
    st = max(0.09, d / 12)
    while k * st < d: cues.append((t0 + k * st, "tick", 2)); k += 1
    cues.append((t0 + d, "ding", 3))
cuts = re.search(r"const CUTS = \[([^\]]*)\]", S).group(1)
for c in cuts.split(","): cues.append((float(c) - 0.12, "whoosh", 2))

cues += [(2.97, "whoosh", 5), (6.6, "ding", 5), (7.96, "horn", 5), (10.39, "scratch", 5), (13.5, "rumble", 5), (17.2, "scratch", 5), (20.6, "whoosh", 5), (21.2, "harp", 5),
         (25.0, "scribble", 5), (29.6, "rumble", 5), (30.9, "thud", 4), (31.9, "scratch", 4), (34.2, "thud", 4), (37.5, "whoosh", 4), (39.84, "drip", 4), (41.89, "rumble", 5),
         (45.55, "scratch", 5), (47.8, "horn", 5), (51.9, "horn", 5), (53.95, "thud", 5), (55.8, "harp", 5), (60.08, "hammer", 5), (61.45, "ding", 5)]
cues.sort()
out = []
for t, nm, p in cues:   # one sound per 0.12 s, the stronger one wins; ticks may sit close together
    if out and t - out[-1][0] < (0.05 if nm == out[-1][1] == "tick" else 0.12):
        if p > out[-1][2]: out[-1] = (t, nm, p)
        continue
    out.append((t, nm, p))
body = "SFX_CUES = [\n" + "".join(f"    ({t:.2f}, \"{nm}\", 0),\n" for t, nm, _ in out) + "]"
R = os.path.join(HERE, "render.py"); src = open(R).read()
src = re.sub(r"SFX_CUES = \[.*?\n\]", body, src, count=1, flags=re.S); open(R, "w").write(src)
from collections import Counter; print(len(out), Counter(n for _, n, _ in out))
