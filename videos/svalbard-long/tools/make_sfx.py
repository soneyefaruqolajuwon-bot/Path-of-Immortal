"""Builds SFX_CUES for render.py from the timings written in src/scene.js (every pop-in gets a sound)."""
import re, os
HERE = os.path.dirname(os.path.abspath(__file__)); S = open(os.path.join(HERE, "..", "src", "scene.js")).read()
N = r"(\d+(?:\.\d+)?)"
cues = []   # (t, name, priority)
for m in re.finditer(r"stamp\(ctx, [^;]*?, t, " + N, S): cues.append((float(m.group(1)), "slap", 3))
for m in re.finditer(r"(chip|bubble|emo|kinetic|scrollDoc|rectFlag|poleFlag|shipSide|panel|txt|trawler|cgShip|plane|rifle|bearSign|crab|court|eiffel|iconX|redX)\(ctx[^;]*?(?:pop|win)\(t,? -? ?" + N, S):
    cues.append((float(m.group(2)), "pop", 1))
for m in re.finditer(r"person\(ctx[^;]*?pop\(t - " + N, S): cues.append((float(m.group(1)), "boing", 0))
for m in re.finditer(r"odometer\(ctx, t, " + N + ", " + N, S):
    t0, d = float(m.group(1)), float(m.group(2)); k = 0
    while k * 0.09 < d: cues.append((t0 + k * 0.09, "tick", 2)); k += 1
    cues.append((t0 + d, "ding", 3))
cuts = re.search(r"const CUTS = \[([^\]]*)\]", S).group(1)
for c in cuts.split(","): cues.append((float(c) - 0.12, "whoosh", 2))
for t0 in (54.43, 79.42, 180.15, 221.01): cues.append((t0 + 0.05, "drums", 4))
cues += [(8.59, "horn", 5), (8.7, "whoosh", 4), (12.42, "horn", 4), (48.62, "jet", 5), (79.6, "jet", 5), (88.4, "thud", 3), (115.7, "cannon", 4), (137.94, "chaching", 5), (166.43, "whoosh", 3), (174.0, "rumble", 4), (196.3, "scratch", 4), (205.2, "whistle", 3), (213.9, "whoosh", 3), (224.47, "horn", 4), (260.44, "horn", 5), (263.5, "slap", 5), (272.91, "cuffs", 5), (277.59, "hammer", 5), (290.87, "hammer", 5), (312.75, "harp", 4), (316.3, "whoosh", 5)]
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
