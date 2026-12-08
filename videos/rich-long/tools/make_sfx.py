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
cues += [(0.05, "drums", 5), (2.32, "drums", 4), (9.66, "cannon", 5), (14.6, "horn", 4), (19.81, "drums", 4), (24.05, "chaching", 5), (34.16, "harp", 5), (41.41, "chaching", 4), (47.6, "whoosh", 4), (53.79, "whoosh", 4), (54.01, "whoosh", 3), (54.23, "whoosh", 3), (59.71, "harp", 5), (66.97, "zap", 4), (72.03, "drums", 4), (88.61, "whoosh", 4), (95.16, "harp", 4), (107.8, "whoosh", 4), (113.91, "rumble", 4), (142.16, "whoosh", 4), (143.6, "horn", 4), (150.73, "harp", 4), (157.38, "horn", 4), (165.4, "whoosh", 3), (167.05, "chaching", 4), (175.78, "thud", 4), (181.03, "zap", 5), (192.4, "whistle", 4), (197.7, "rumble", 4), (202.93, "hammer", 5), (207.54, "whoosh", 4), (208.3, "drums", 4), (214.07, "whoosh", 4), (224.4, "horn", 4), (236.6, "clink", 3), (238.0, "clink", 3), (238.46, "chaching", 4), (242.48, "drums", 4), (247.27, "horn", 4), (254.4, "whoosh", 3), (271.72, "harp", 4), (273.02, "whoosh", 3), (274.0, "whoosh", 3), (274.99, "whoosh", 3), (278.72, "rumble", 4), (284.3, "drums", 4), (286.6, "harp", 5)]
cues += [(145.0 + k * 0.02, "tick", 2) for k in range(60)]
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
