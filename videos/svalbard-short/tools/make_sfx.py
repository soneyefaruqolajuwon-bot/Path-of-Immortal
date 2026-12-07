"""Builds SFX_CUES for render.py from the timings written in src/scene.js (every pop-in gets a sound)."""
import re, os
HERE = os.path.dirname(os.path.abspath(__file__)); S = open(os.path.join(HERE, "..", "src", "scene.js")).read()
N = r"(\d+(?:\.\d+)?)"
cues = []   # (t, name, priority)
for m in re.finditer(r"stamp\(ctx, [^;]*?, t, " + N, S): cues.append((float(m.group(1)), "slap", 3))
for m in re.finditer(r"(chip|bubble|emo|kinetic|scrollDoc|rectFlag|poleFlag|bottleIcon|oilRig|shipSide|swords|passport|lenin|eiffel|title|iconX)\(ctx[^;]*?(?:pop|win)\(t,? -? ?" + N, S):
    cues.append((float(m.group(2)), "pop", 1))
for m in re.finditer(r"person\(ctx[^;]*?pop\(t - " + N, S): cues.append((float(m.group(1)), "boing", 0))
for m in re.finditer(r"odometer\(ctx, t, " + N + ", " + N, S):
    t0, d = float(m.group(1)), float(m.group(2)); k = 0
    st = max(0.09, d / 12)
    while k * st < d: cues.append((t0 + k * st, "tick", 2)); k += 1
    cues.append((t0 + d, "ding", 3))
cuts = re.search(r"const CUTS = \[([^\]]*)\]", S).group(1)
for c in cuts.split(","): cues.append((float(c) - 0.12, "whoosh", 2))

cues += [(1.68, "clink", 5), (2.88, "thud", 5), (4.85, "scratch", 5), (6.45, "scratch", 5), (11.43, "harp", 5), (13.0, "whoosh", 4), (15.2, "drums", 4),
         (15.51, "harp", 5), (25.6, "hammer", 5), (28.7, "thud", 5), (32.7, "drums", 4), (37.75, "clink", 5), (40.48, "chaching", 5), (43.1, "scratch", 5),
         (43.8, "scratch", 5), (47.57, "thud", 5), (51.08, "thud", 5), (52.13, "harp", 4)]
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
