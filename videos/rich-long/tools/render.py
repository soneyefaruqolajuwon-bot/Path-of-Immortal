"""Render the Svalbard long-form to MP4 (video via headless Chromium, audio procedural + voice).

  python tools/render.py            # uses vo/NN.mp3 + vo/timing.json if present
  python tools/render.py --no-vo
"""
import argparse, glob, json, os, shutil, subprocess, sys, time
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
R = os.path.abspath(os.path.join(HERE, ".."))
sys.path.insert(0, os.path.join(R, "..", "pig-war", "src"))
import audio as AU  # noqa: E402  (shared SFX + music engine)

VO_DIR = os.path.join(R, "vo")
OUT = os.path.join(R, "out")
FPS = 30

BEATS = [(1, 0, 12.42), (2, 12.42, 26.35), (3, 26.35, 44.17), (4, 44.17, 61.55), (5, 61.55, 79.63), (6, 79.63, 106.23), (7, 106.23, 123.66), (8, 123.66, 129.94), (9, 129.94, 147.92), (10, 147.92, 171.01), (11, 171.01, 196.02), (12, 196.02, 206.66), (13, 206.66, 229.84), (14, 229.84, 241.57), (15, 241.57, 265.56), (16, 265.56, 277.32), (17, 277.32, 292.92)]   # last beat includes END_HOLD
from make_anchors import auto as _auto  # noqa: E402
ANCHORS = _auto(skip={2})   # Dec 9 re-record: same words -> same visual moment as the old storyboard (beat 2 is fully real-time)
VO_DELAY, VO_TAIL = 0.06, 0.6
END_HOLD = 6.0          # end card: question + subscribe + Atlasly seal

SFX_CUES = [
    (0.05, "drums", 0),
    (0.40, "pop", 0),
    (2.32, "drums", 0),
    (4.05, "pop", 0),
    (7.38, "tick", 0),
    (7.47, "tick", 0),
    (7.56, "tick", 0),
    (7.65, "tick", 0),
    (7.74, "tick", 0),
    (7.83, "tick", 0),
    (7.92, "tick", 0),
    (8.01, "tick", 0),
    (8.18, "ding", 0),
    (9.66, "cannon", 0),
    (10.20, "boing", 0),
    (10.38, "slap", 0),
    (11.15, "pop", 0),
    (12.30, "whoosh", 0),
    (28.40, "pop", 0),
    (28.76, "pop", 0),
    (31.84, "pop", 0),
    (32.61, "pop", 0),
    (33.44, "pop", 0),
    (34.16, "harp", 0),
    (34.40, "pop", 0),
    (37.00, "pop", 0),
    (37.50, "tick", 0),
    (37.59, "tick", 0),
    (37.68, "tick", 0),
    (37.77, "tick", 0),
    (37.86, "tick", 0),
    (37.95, "tick", 0),
    (38.04, "tick", 0),
    (38.20, "ding", 0),
    (39.26, "pop", 0),
    (39.60, "pop", 0),
    (41.41, "chaching", 0),
    (41.59, "tick", 0),
    (41.68, "tick", 0),
    (41.77, "tick", 0),
    (41.86, "tick", 0),
    (41.95, "tick", 0),
    (42.04, "tick", 0),
    (42.21, "ding", 0),
    (44.05, "whoosh", 0),
    (44.39, "pop", 0),
    (46.15, "pop", 0),
    (47.60, "whoosh", 0),
    (48.00, "pop", 0),
    (48.40, "pop", 0),
    (51.48, "slap", 0),
    (52.88, "whoosh", 0),
    (53.79, "whoosh", 0),
    (54.01, "whoosh", 0),
    (54.23, "whoosh", 0),
    (55.66, "pop", 0),
    (57.88, "whoosh", 0),
    (62.55, "pop", 0),
    (63.00, "pop", 0),
    (64.11, "pop", 0),
    (64.80, "tick", 0),
    (64.89, "tick", 0),
    (64.98, "tick", 0),
    (65.07, "tick", 0),
    (65.16, "tick", 0),
    (65.25, "tick", 0),
    (65.34, "tick", 0),
    (65.43, "tick", 0),
    (65.60, "ding", 0),
    (66.14, "pop", 0),
    (66.97, "zap", 0),
    (69.43, "pop", 0),
    (70.56, "pop", 0),
    (71.16, "pop", 0),
    (72.03, "drums", 0),
    (73.08, "whoosh", 0),
    (79.51, "whoosh", 0),
    (82.12, "pop", 0),
    (83.65, "pop", 0),
    (84.06, "pop", 0),
    (88.61, "whoosh", 0),
    (90.56, "pop", 0),
    (91.06, "pop", 0),
    (92.52, "pop", 0),
    (94.36, "pop", 0),
    (95.16, "harp", 0),
    (97.43, "boing", 0),
    (98.41, "boing", 0),
    (99.98, "pop", 0),
    (101.00, "pop", 0),
    (101.13, "pop", 0),
    (101.60, "pop", 0),
    (106.11, "whoosh", 0),
    (107.80, "whoosh", 0),
    (113.91, "rumble", 0),
    (115.67, "pop", 0),
    (116.46, "pop", 0),
    (116.91, "pop", 0),
    (119.25, "pop", 0),
    (120.56, "pop", 0),
    (121.19, "pop", 0),
    (121.78, "pop", 0),
    (123.54, "whoosh", 0),
    (124.20, "pop", 0),
    (124.50, "pop", 0),
    (128.57, "slap", 0),
    (129.82, "whoosh", 0),
    (130.26, "pop", 0),
    (130.40, "pop", 0),
    (130.80, "pop", 0),
    (135.30, "pop", 0),
    (136.00, "pop", 0),
    (136.40, "pop", 0),
    (137.56, "slap", 0),
    (137.98, "whoosh", 0),
    (139.80, "pop", 0),
    (142.16, "whoosh", 0),
    (143.60, "horn", 0),
    (143.95, "pop", 0),
    (145.00, "tick", 0),
    (145.06, "tick", 0),
    (145.12, "tick", 0),
    (145.18, "tick", 0),
    (145.24, "tick", 0),
    (145.30, "tick", 0),
    (145.36, "tick", 0),
    (145.42, "tick", 0),
    (145.48, "tick", 0),
    (145.54, "tick", 0),
    (145.60, "tick", 0),
    (145.66, "tick", 0),
    (145.72, "tick", 0),
    (145.78, "tick", 0),
    (145.84, "tick", 0),
    (145.90, "tick", 0),
    (145.96, "tick", 0),
    (146.02, "tick", 0),
    (146.08, "tick", 0),
    (146.14, "tick", 0),
    (147.80, "whoosh", 0),
    (150.73, "harp", 0),
    (151.25, "pop", 0),
    (153.10, "pop", 0),
    (154.48, "whoosh", 0),
    (154.79, "pop", 0),
    (155.91, "pop", 0),
    (157.38, "horn", 0),
    (163.07, "tick", 0),
    (163.16, "tick", 0),
    (163.25, "tick", 0),
    (163.34, "tick", 0),
    (163.43, "tick", 0),
    (163.52, "tick", 0),
    (163.61, "tick", 0),
    (163.70, "tick", 0),
    (163.79, "tick", 0),
    (163.88, "tick", 0),
    (163.97, "tick", 0),
    (164.07, "ding", 0),
    (165.40, "whoosh", 0),
    (166.30, "pop", 0),
    (167.05, "chaching", 0),
    (167.50, "pop", 0),
    (169.37, "pop", 0),
    (170.89, "whoosh", 0),
    (173.77, "pop", 0),
    (175.78, "thud", 0),
    (176.55, "pop", 0),
    (177.35, "pop", 0),
    (177.67, "pop", 0),
    (178.99, "pop", 0),
    (181.03, "zap", 0),
    (181.90, "pop", 0),
    (184.20, "pop", 0),
    (185.29, "pop", 0),
    (185.64, "pop", 0),
    (186.38, "whoosh", 0),
    (187.39, "tick", 0),
    (187.48, "tick", 0),
    (187.57, "tick", 0),
    (187.66, "tick", 0),
    (187.75, "tick", 0),
    (187.84, "tick", 0),
    (187.93, "tick", 0),
    (188.02, "tick", 0),
    (188.11, "tick", 0),
    (188.29, "ding", 0),
    (189.54, "pop", 0),
    (190.91, "pop", 0),
    (191.73, "whoosh", 0),
    (192.40, "whistle", 0),
    (193.78, "slap", 0),
    (195.90, "whoosh", 0),
    (197.70, "rumble", 0),
    (199.36, "pop", 0),
    (202.93, "hammer", 0),
    (204.54, "slap", 0),
    (206.54, "whoosh", 0),
    (207.54, "whoosh", 0),
    (208.30, "drums", 0),
    (209.08, "whoosh", 0),
    (210.11, "pop", 0),
    (211.62, "slap", 0),
    (214.07, "whoosh", 0),
    (215.50, "pop", 0),
    (216.12, "pop", 0),
    (216.68, "whoosh", 0),
    (220.69, "slap", 0),
    (223.14, "tick", 0),
    (223.23, "tick", 0),
    (223.32, "tick", 0),
    (223.41, "tick", 0),
    (223.50, "tick", 0),
    (223.59, "tick", 0),
    (223.68, "tick", 0),
    (223.77, "tick", 0),
    (223.94, "ding", 0),
    (224.40, "horn", 0),
    (225.28, "whoosh", 0),
    (229.72, "whoosh", 0),
    (232.16, "tick", 0),
    (232.25, "tick", 0),
    (232.34, "tick", 0),
    (232.43, "tick", 0),
    (232.52, "tick", 0),
    (232.61, "tick", 0),
    (232.70, "tick", 0),
    (232.79, "tick", 0),
    (232.96, "ding", 0),
    (233.48, "pop", 0),
    (234.58, "whoosh", 0),
    (235.10, "pop", 0),
    (236.60, "clink", 0),
    (238.00, "clink", 0),
    (238.46, "chaching", 0),
    (241.45, "whoosh", 0),
    (241.78, "pop", 0),
    (242.48, "drums", 0),
    (243.23, "pop", 0),
    (244.00, "pop", 0),
    (245.50, "pop", 0),
    (247.27, "horn", 0),
    (247.88, "whoosh", 0),
    (248.17, "pop", 0),
    (250.74, "pop", 0),
    (252.40, "pop", 0),
    (252.53, "boing", 0),
    (253.35, "pop", 0),
    (254.40, "whoosh", 0),
    (254.56, "pop", 0),
    (258.03, "pop", 0),
    (259.88, "whoosh", 0),
    (260.30, "boing", 0),
    (260.50, "boing", 0),
    (263.80, "slap", 0),
    (265.44, "whoosh", 0),
    (266.40, "pop", 0),
    (271.20, "pop", 0),
    (271.72, "harp", 0),
    (273.02, "whoosh", 0),
    (274.00, "whoosh", 0),
    (274.99, "whoosh", 0),
    (277.20, "whoosh", 0),
    (277.60, "pop", 0),
    (278.72, "rumble", 0),
    (279.84, "pop", 0),
    (280.00, "pop", 0),
    (281.31, "pop", 0),
    (282.32, "slap", 0),
    (283.28, "whoosh", 0),
    (283.52, "pop", 0),
    (283.73, "boing", 0),
    (284.30, "drums", 0),
    (285.69, "pop", 0),
    (286.60, "harp", 0),
]


def music_env(T):
    return 0.85


REAL_SFX = [(2, 'chile', 0, 0, 'pop'), (2, 'bolivia', 0, 0.05, 'pop'), (2, 'four', 0, 0, 'slap'), (2, 'bolivia', 0, -0.1, 'whoosh'), (2, 'five', 0, 0, 'tick'),
            (2, 'on', 0, 0.1, 'slap'), (2, 'how', 0, -0.25, 'whoosh'), (2, 'map', 0, 0, 'pop'), (2, 'deals', 0, 0.2, 'whoosh'), (2, 'cards', 0, 0, 'pop'), (2, 'very', 0, 0, 'slap'), (2, 'what', 0, 0, 'pop'),
            (4, 'mountain', 0, 0, 'whoosh'), (4, 'southeastern', 0, 0, 'pop'), (5, 'people', 0, 0, 'boing'),
            (6, "that's", 0, 0, 'whoosh'), (6, 'card', 0, 0, 'ding'), (6, 'worth', 0, 0, 'pop'),
            (7, 'so', 0, -0.1, 'whoosh'), (7, 'drew', 0, 0, 'pop'), (7, 'drew', 0, 0.15, 'pop'), (7, 'tie', 0, 0, 'slap'),
            (10, 'remember', 0, -0.1, 'whoosh'), (10, 'card', 0, -0.1, 'whoosh'), (10, 'lost', 0, 0, 'thud'), (10, 'kept', 0, 0, 'ding'), (10, 'broken', 0, 0, 'slap'),
            (12, 'bolivia', 0, -0.3, 'whoosh'), (12, 'tropical', 0, 0, 'pop'), (12, 'cold', 0, 0, 'pop'), (12, "chile's", 0, -0.15, 'whoosh'), (12, 'weather', 0, 0, 'pop'), (12, 'another', 0, 0, 'ding'), (12, 'card', 0, 0, 'slap'),
            (14, 'forty', 0, 0, 'tick'), (14, 'sixteen', 0, 0, 'pop'), (15, 'different', 0, 0, 'slap'),
            (16, 'continent', 0, 0, 'ding'), (16, 'easy', 0, 0, 'ding'), (16, 'mild', 0, 0, 'ding'), (16, 'chile', 0, 0, 'pop'), (16, 'two', 0, 0, 'chaching'), (16, 'bolivia', 0, 0, 'pop'), (16, 'none', 0, 0, 'slap')]


def real_word(tl, b, w, nth=0):
    rs = dict((bb, s) for bb, s, e in tl.real)[b]
    hits = [x for x in tl.words.get(b, []) if x[0] == w]
    return rs + VO_DELAY + hits[nth][1] if len(hits) > nth else None


def write_tl_js(tl):
    """Export the real<->nominal knots + every word's real start time for the real-time reveals in scene.js."""
    w = {b: [[x[0], round(dict((bb, s) for bb, s, e in tl.real)[b] + VO_DELAY + x[1], 3)] for x in ws] for b, ws in tl.words.items()}
    js = "window.TLD = " + json.dumps({"kr": [round(float(v), 3) for v in tl.kr], "kn": [round(float(v), 3) for v in tl.kn], "w": w}) + ";\n"
    open(os.path.join(R, "src", "tl_data.js"), "w").write(js)


def _register_sfx():
    def jet():
        d = 3.6
        t = AU.t_(d)
        x = AU.lp(AU.noise(d), 700) * 1.0 + 0.5 * AU.bp(AU.noise(d), 900, 2600)
        return AU.norm(x * np.sin(np.pi * t / d) ** 1.5, 0.9)

    def rumble():
        d = 2.2
        t = AU.t_(d)
        return AU.norm(AU.lp(AU.noise(d), 160, 3) * np.sin(np.pi * t / d), 0.9)

    def drip():
        d = 0.25
        t = AU.t_(d)
        f = 1400 + 900 * np.exp(-t * 40)
        return AU.norm(AU.chirp_sine(f, d) * AU.env_exp(d, 30), 0.35)

    def tick():
        d = 0.03
        t = AU.t_(d)
        return AU.norm(AU.bp(AU.noise(d), 2500, 6000) * AU.env_exp(d, 120), 0.5)

    AU.SFX.update(jet=jet, rumble=rumble, drip=drip, tick=tick)
    AU.GAIN.update(jet=0.22, rumble=0.6, drip=0.5, tick=0.35)   # the plane is a background swish, never louder than the voice


def probe(path):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of",
                                 "default=nw=1:nk=1", path], capture_output=True, text=True).stdout)


class Timeline:
    def __init__(self, use_vo=True):
        self.vo, self.words = {}, {}
        if use_vo:
            for bid, *_ in BEATS:
                hits = [h for h in sorted(glob.glob(os.path.join(VO_DIR, f"{bid:02d}*")))
                        if h.lower().endswith((".mp3", ".wav", ".m4a", ".ogg"))]
                if hits:
                    self.vo[bid] = (hits[0], probe(hits[0]))
            tj = os.path.join(VO_DIR, "timing.json")
            if self.vo and os.path.exists(tj):
                self.words = {int(k): v for k, v in json.load(open(tj)).items()}
        knots, t = [(0.0, 0.0)], 0.0
        self.real = []
        for bid, s, e in BEATS:
            dur = max(self.vo[bid][1] + VO_DELAY + VO_TAIL, (e - s) * 0.45) if bid in self.vo else e - s
            if bid in self.vo and bid == BEATS[-1][0]:
                dur += END_HOLD          # let the final scene breathe after the last word
            self.real.append((bid, t, t + dur))
            ks = []
            for ab, w, nth, tn in ANCHORS:
                if ab == bid and bid in self.words:
                    hits = [x for x in self.words[bid] if x[0] == w]
                    if len(hits) > nth:
                        ks.append((t + VO_DELAY + hits[nth][1], tn))
            lr, ln = knots[-1]
            for r, n in sorted(ks):
                if r > lr + 0.05 and n > ln + 0.05 and r < t + dur - 0.05 and n < e - 0.05:
                    knots.append((r, n)); lr, ln = r, n
            knots.append((t + dur, e)); t += dur
        self.duration = t
        self.kr, self.kn = np.array([k[0] for k in knots]), np.array([k[1] for k in knots])

    def nominal(self, tr): return float(np.interp(tr, self.kr, self.kn))
    def to_real(self, tn): return float(np.interp(tn, self.kn, self.kr))
    def vo_events(self): return [(rs + VO_DELAY, self.vo[b][0]) for b, rs, re in self.real if b in self.vo]


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--no-vo", action="store_true"); ap.add_argument("--workers", type=int, default=4)
    a = ap.parse_args()
    _register_sfx()
    tl = Timeline(not a.no_vo)
    write_tl_js(tl)
    import make_captions; make_captions.build(tl)
    subprocess.run([sys.executable, os.path.join(HERE, "build_html.py")], check=True)
    print(f"duration {tl.duration:.2f}s, VO lines: {len(tl.vo)}/{len(BEATS)}")
    n = int(round(tl.duration * FPS))
    frames = [round(tl.nominal(i / FPS), 4) for i in range(n)]
    seg = os.path.join(OUT, "segments"); shutil.rmtree(seg, ignore_errors=True); os.makedirs(seg)
    fj = os.path.join(seg, "frames.json"); json.dump(frames, open(fj, "w"))
    t0 = time.time()
    env = dict(os.environ, NODE_PATH=subprocess.run(["npm", "root", "-g"], capture_output=True, text=True).stdout.strip())
    subprocess.run(["node", os.path.join(HERE, "render.cjs"), "video", fj, seg, str(a.workers)], check=True, env=env)
    segs = sorted(glob.glob(os.path.join(seg, "seg*.mp4")))
    with open(os.path.join(seg, "list.txt"), "w") as f:
        f.writelines(f"file '{os.path.basename(s)}'\n" for s in segs)
    silent = os.path.join(seg, "silent.mp4")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", os.path.join(seg, "list.txt"), "-c", "copy", silent], check=True)
    wav = os.path.join(seg, "mix.wav")
    rsfx = [(real_word(tl, b, w, n) + off, nm, 0) for b, w, n, off, nm in REAL_SFX if tl.words and real_word(tl, b, w, n) is not None]
    AU.mix(tl.duration, [(tl.to_real(t), nm, pan) for t, nm, pan in SFX_CUES] + rsfx, tl.vo_events(),
           lambda tr: music_env(tl.nominal(tr)), wav, music_gain=0.14 if tl.vo else 0.18, sfx_duck=0.6)
    loud = os.path.join(seg, "mix_loud.wav")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wav, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000", loud], check=True)
    wav = loud
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wav, "-c:a", "libmp3lame", "-b:a", "96k", os.path.join(R, "dist", "mix.mp3")], check=True)
    subprocess.run([sys.executable, os.path.join(HERE, "build_html.py")], check=True)
    name = "rich_long.mp4" if tl.vo else "rich_long_draft_no_voice.mp4"
    final = os.path.join(OUT, name)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", silent, "-i", wav, "-c:v", "libx264", "-crf", "23", "-preset", "slow",
                    "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", final], check=True)
    print("wrote", final, f"{os.path.getsize(final) / 1e6:.1f} MB in {time.time() - t0:.0f}s")


if __name__ == "__main__":
    main()
