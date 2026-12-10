"""After (re-)aligning the voice: make BEATS in render.py equal the voice's own clock (nominal == real), set DURATION in
src/head.js, and regenerate src/tl_data.js + src/captions.js.   python tools/set_beats.py"""
import os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(HERE, "..")
sys.path.insert(0, HERE)
import render as RD

RD.BEATS = [(b, 0, 1) for b, *_ in RD.BEATS]
tl = RD.Timeline(True)
beats = [(b, round(s, 2), round(e, 2)) for b, s, e in tl.real]
p = os.path.join(HERE, "render.py"); s = open(p).read()
s = re.sub(r"^BEATS = \[.*?\]   #", "BEATS = " + repr(beats).replace("), (", "), (") + "   #", s, count=1, flags=re.M)
open(p, "w").write(s)
h = os.path.join(R, "src", "head.js"); hs = open(h).read()
open(h, "w").write(re.sub(r"DURATION = [0-9.]+", f"DURATION = {beats[-1][2]:.2f}", hs, count=1))
RD.BEATS = beats
tl = RD.Timeline(True); RD.write_data(tl)
print("BEATS =", beats); print("duration", round(tl.duration, 2))
