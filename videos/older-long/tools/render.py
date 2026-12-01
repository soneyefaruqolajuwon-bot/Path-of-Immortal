"""Render the Canada long-form to MP4 (video via headless Chromium, audio procedural + voice).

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

BEATS = [(1, 0, 9.44), (2, 9.44, 22.93), (3, 22.93, 38.51), (4, 38.51, 57.98), (5, 57.98, 62.77), (6, 62.77, 74.56), (7, 74.56, 84.53), (8, 84.53, 94.02), (9, 94.02, 98.03), (10, 98.03, 114.99), (11, 114.99, 130.44), (12, 130.44, 140.98), (13, 140.98, 145.43), (14, 145.43, 162.89), (15, 162.89, 179.39), (16, 179.39, 193.06), (17, 193.06, 202.53), (18, 202.53, 207.68), (19, 207.68, 230.42), (20, 230.42, 253.0), (21, 253.0, 267.8), (22, 267.8, 274.71), (23, 274.71, 289.47), (24, 289.47, 301.03), (25, 301.03, 316.35), (26, 316.35, 331.25), (27, 331.25, 337.22), (28, 337.22, 342.37), (29, 342.37, 358.61), (30, 358.61, 369.64), (31, 369.64, 385.09), (32, 385.09, 395.26), (33, 395.26, 407.34), (34, 407.34, 427.39), (35, 427.39, 439.38)]   # last beat includes END_HOLD
ANCHORS = []            # storyboard built on the voiceover's own clock (incl. 1.3 s breathers)
VO_DELAY, VO_TAIL = 0.06, 1.1
END_HOLD = 6.0          # end card: question + subscribe + Mapheld seal

SFX_CUES = [
    (0.05, "whoosh", 0),
    (0.20, "slap", 0),
    (1.00, "pop", 0),
    (3.03, "ding", 0),
    (6.03, "zap", 0),
    (6.20, "harp", 0),
    (9.55, "thud", 0),
    (10.21, "slap", 0),
    (10.84, "thud", 0),
    (11.43, "slap", 0),
    (12.01, "thud", 0),
    (12.53, "thud", 0),
    (13.05, "thud", 0),
    (13.60, "thud", 0),
    (14.38, "slap", 0),
    (15.60, "rumble", 0),
    (16.41, "slap", 0),
    (17.53, "tick", 0),
    (17.80, "tick", 0),
    (18.10, "tick", 0),
    (18.40, "tick", 0),
    (19.99, "zap", 0),
    (20.30, "tick", 0),
    (20.60, "tick", 0),
    (20.70, "pop", 0),
    (20.90, "ding", 0),
    (23.00, "whoosh", 0),
    (23.17, "pop", 0),
    (25.31, "boing", 0),
    (27.70, "boing", 0),
    (31.72, "boing", 0),
    (34.77, "pop", 0),
    (35.15, "ding", 0),
    (38.51, "whoosh", 0),
    (39.71, "pop", 0),
    (41.93, "pop", 0),
    (42.55, "pop", 0),
    (43.05, "pop", 0),
    (43.75, "pop", 0),
    (44.19, "pop", 0),
    (44.83, "pop", 0),
    (45.36, "pop", 0),
    (47.28, "scratch", 0),
    (47.97, "scratch", 0),
    (48.89, "scratch", 0),
    (49.10, "pop", 0),
    (50.80, "whoosh", 0),
    (51.65, "pop", 0),
    (52.06, "pop", 0),
    (53.32, "slap", 0),
    (54.54, "tick", 0),
    (54.90, "tick", 0),
    (55.30, "tick", 0),
    (55.70, "tick", 0),
    (56.04, "ding", 0),
    (57.98, "whoosh", 0),
    (58.30, "horn", 0),
    (58.60, "pop", 0),
    (58.75, "pop", 0),
    (62.77, "whoosh", 0),
    (63.00, "pop", 0),
    (67.03, "slap", 0),
    (68.30, "pop", 0),
    (69.22, "pop", 0),
    (69.90, "whoosh", 0),
    (70.00, "pop", 0),
    (70.50, "pop", 0),
    (72.06, "tick", 0),
    (72.40, "tick", 0),
    (72.70, "tick", 0),
    (72.96, "ding", 0),
    (76.63, "pop", 0),
    (76.70, "pop", 0),
    (78.24, "slap", 0),
    (78.80, "pop", 0),
    (79.40, "whoosh", 0),
    (79.50, "pop", 0),
    (79.90, "pop", 0),
    (80.00, "pop", 0),
    (80.30, "pop", 0),
    (80.93, "boing", 0),
    (84.70, "pop", 0),
    (86.16, "zap", 0),
    (86.80, "pop", 0),
    (88.19, "pop", 0),
    (88.94, "pop", 0),
    (90.50, "pop", 0),
    (91.16, "boing", 0),
    (94.02, "whoosh", 0),
    (94.30, "horn", 0),
    (94.60, "pop", 0),
    (94.75, "pop", 0),
    (98.03, "whoosh", 0),
    (99.27, "rumble", 0),
    (100.00, "pop", 0),
    (100.30, "pop", 0),
    (100.60, "pop", 0),
    (103.23, "pop", 0),
    (103.80, "pop", 0),
    (104.13, "pop", 0),
    (105.11, "whoosh", 0),
    (105.35, "tick", 0),
    (105.70, "tick", 0),
    (106.10, "tick", 0),
    (106.55, "ding", 0),
    (107.54, "pop", 0),
    (108.73, "slap", 0),
    (111.25, "pop", 0),
    (112.25, "pop", 0),
    (115.60, "slap", 0),
    (116.12, "pop", 0),
    (118.20, "pop", 0),
    (118.72, "whoosh", 0),
    (119.30, "slap", 0),
    (119.50, "thud", 0),
    (120.36, "pop", 0),
    (122.00, "whoosh", 0),
    (122.06, "pop", 0),
    (122.69, "pop", 0),
    (124.09, "slap", 0),
    (125.39, "pop", 0),
    (127.62, "slap", 0),
    (127.90, "ding", 0),
    (130.44, "whoosh", 0),
    (133.07, "pop", 0),
    (133.63, "ding", 0),
    (136.67, "pop", 0),
    (136.90, "pop", 0),
    (137.00, "tick", 0),
    (137.20, "tick", 0),
    (137.24, "boing", 0),
    (137.40, "tick", 0),
    (140.98, "whoosh", 0),
    (141.30, "horn", 0),
    (141.60, "pop", 0),
    (141.75, "pop", 0),
    (145.43, "whoosh", 0),
    (145.62, "slap", 0),
    (146.90, "pop", 0),
    (148.23, "pop", 0),
    (148.87, "pop", 0),
    (150.02, "pop", 0),
    (151.56, "pop", 0),
    (154.05, "pop", 0),
    (156.00, "whoosh", 0),
    (156.82, "pop", 0),
    (157.97, "pop", 0),
    (159.48, "ding", 0),
    (160.31, "whoosh", 0),
    (162.89, "whoosh", 0),
    (165.47, "pop", 0),
    (166.20, "scratch", 0),
    (169.13, "thud", 0),
    (169.40, "pop", 0),
    (171.83, "clink", 0),
    (172.13, "pop", 0),
    (172.80, "whoosh", 0),
    (172.88, "pop", 0),
    (174.78, "slap", 0),
    (176.42, "scribble", 0),
    (177.74, "ding", 0),
    (179.39, "whoosh", 0),
    (179.61, "scribble", 0),
    (182.54, "tick", 0),
    (182.90, "tick", 0),
    (183.10, "pop", 0),
    (183.30, "tick", 0),
    (183.70, "tick", 0),
    (183.94, "ding", 0),
    (186.90, "whoosh", 0),
    (187.08, "pop", 0),
    (187.30, "pop", 0),
    (188.00, "ding", 0),
    (190.92, "slap", 0),
    (193.10, "whoosh", 0),
    (193.30, "pop", 0),
    (194.15, "pop", 0),
    (196.94, "ding", 0),
    (197.58, "pop", 0),
    (198.15, "slap", 0),
    (198.30, "thud", 0),
    (199.13, "chaching", 0),
    (199.80, "pop", 0),
    (200.50, "scratch", 0),
    (200.78, "ding", 0),
    (202.53, "whoosh", 0),
    (202.87, "horn", 0),
    (203.17, "pop", 0),
    (203.32, "pop", 0),
    (207.68, "whoosh", 0),
    (209.24, "pop", 0),
    (209.83, "harp", 0),
    (212.12, "pop", 0),
    (214.35, "rumble", 0),
    (214.69, "pop", 0),
    (217.93, "thud", 0),
    (218.07, "pop", 0),
    (220.37, "slap", 0),
    (221.55, "pop", 0),
    (221.84, "whoosh", 0),
    (222.81, "slap", 0),
    (223.21, "pop", 0),
    (223.91, "pop", 0),
    (224.07, "pop", 0),
    (224.76, "thud", 0),
    (224.82, "slap", 0),
    (226.59, "ding", 0),
    (230.42, "whoosh", 0),
    (233.21, "pop", 0),
    (235.47, "pop", 0),
    (235.77, "pop", 0),
    (238.17, "ding", 0),
    (241.92, "boing", 0),
    (244.71, "slap", 0),
    (245.77, "pop", 0),
    (247.54, "scratch", 0),
    (247.77, "thud", 0),
    (248.81, "pop", 0),
    (251.14, "slap", 0),
    (253.00, "whoosh", 0),
    (253.76, "pop", 0),
    (253.87, "pop", 0),
    (255.71, "ding", 0),
    (256.47, "pop", 0),
    (259.67, "whoosh", 0),
    (260.07, "pop", 0),
    (260.47, "pop", 0),
    (260.87, "pop", 0),
    (261.14, "pop", 0),
    (261.77, "pop", 0),
    (263.13, "slap", 0),
    (265.43, "boing", 0),
    (267.80, "whoosh", 0),
    (268.07, "horn", 0),
    (268.37, "pop", 0),
    (268.52, "pop", 0),
    (274.71, "whoosh", 0),
    (274.90, "slap", 0),
    (275.91, "pop", 0),
    (276.66, "pop", 0),
    (277.59, "slap", 0),
    (277.77, "thud", 0),
    (279.34, "pop", 0),
    (282.17, "slap", 0),
    (282.88, "ding", 0),
    (284.62, "pop", 0),
    (284.87, "whoosh", 0),
    (290.78, "pop", 0),
    (291.54, "harp", 0),
    (293.45, "zap", 0),
    (293.47, "pop", 0),
    (294.33, "slap", 0),
    (296.78, "pop", 0),
    (298.24, "boing", 0),
    (302.69, "pop", 0),
    (305.42, "whoosh", 0),
    (306.22, "pop", 0),
    (307.10, "slap", 0),
    (308.04, "pop", 0),
    (308.52, "pop", 0),
    (312.02, "pop", 0),
    (312.55, "harp", 0),
    (312.79, "pop", 0),
    (313.78, "ding", 0),
    (314.35, "pop", 0),
    (316.47, "pop", 0),
    (319.02, "pop", 0),
    (320.88, "boing", 0),
    (321.37, "boing", 0),
    (322.36, "boing", 0),
    (325.08, "slap", 0),
    (326.76, "pop", 0),
    (327.84, "ding", 0),
    (331.25, "whoosh", 0),
    (332.52, "slap", 0),
    (334.57, "pop", 0),
    (334.79, "pop", 0),
    (335.19, "ding", 0),
    (337.22, "whoosh", 0),
    (337.47, "horn", 0),
    (337.77, "pop", 0),
    (337.92, "pop", 0),
    (342.37, "whoosh", 0),
    (342.83, "slap", 0),
    (343.90, "pop", 0),
    (345.25, "pop", 0),
    (347.83, "rumble", 0),
    (348.44, "ding", 0),
    (352.76, "thud", 0),
    (352.87, "pop", 0),
    (353.03, "thud", 0),
    (353.70, "pop", 0),
    (354.18, "pop", 0),
    (354.65, "pop", 0),
    (356.81, "slap", 0),
    (356.97, "ding", 0),
    (358.61, "whoosh", 0),
    (361.71, "pop", 0),
    (361.97, "tick", 0),
    (362.27, "tick", 0),
    (363.57, "pop", 0),
    (363.77, "pop", 0),
    (363.93, "pop", 0),
    (365.27, "pop", 0),
    (367.30, "slap", 0),
    (369.64, "whoosh", 0),
    (369.83, "slap", 0),
    (370.93, "pop", 0),
    (372.64, "pop", 0),
    (373.43, "boing", 0),
    (374.26, "pop", 0),
    (376.47, "pop", 0),
    (376.78, "harp", 0),
    (379.42, "ding", 0),
    (381.14, "pop", 0),
    (382.82, "pop", 0),
    (385.09, "whoosh", 0),
    (385.42, "slap", 0),
    (386.83, "rumble", 0),
    (387.47, "pop", 0),
    (390.08, "tick", 0),
    (390.47, "tick", 0),
    (390.87, "ding", 0),
    (392.19, "tick", 0),
    (392.57, "tick", 0),
    (392.97, "tick", 0),
    (393.39, "chaching", 0),
    (395.26, "whoosh", 0),
    (395.50, "scribble", 0),
    (396.62, "slap", 0),
    (397.51, "pop", 0),
    (398.68, "pop", 0),
    (399.83, "ding", 0),
    (401.07, "whoosh", 0),
    (402.35, "pop", 0),
    (403.55, "tick", 0),
    (403.97, "tick", 0),
    (404.37, "tick", 0),
    (404.77, "tick", 0),
    (405.15, "ding", 0),
    (405.63, "pop", 0),
    (407.34, "whoosh", 0),
    (410.38, "pop", 0),
    (410.81, "pop", 0),
    (411.49, "pop", 0),
    (413.28, "ding", 0),
    (415.32, "rumble", 0),
    (416.28, "pop", 0),
    (417.07, "pop", 0),
    (417.97, "pop", 0),
    (418.97, "pop", 0),
    (420.38, "pop", 0),
    (421.52, "pop", 0),
    (424.35, "ding", 0),
    (427.39, "whoosh", 0),
    (427.47, "pop", 0),
    (428.17, "pop", 0),
    (429.91, "pop", 0),
    (430.11, "chaching", 0),
    (431.36, "boing", 0),
    (432.77, "whoosh", 0),
    (432.87, "harp", 0),
    (433.07, "pop", 0),
    (433.47, "pop", 0),
    (433.67, "pop", 0),
]


def music_env(T):
    return 0.85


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
    subprocess.run([sys.executable, os.path.join(HERE, "build_html.py")], check=True)
    _register_sfx()
    tl = Timeline(not a.no_vo)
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
    AU.mix(tl.duration, [(tl.to_real(t), nm, pan) for t, nm, pan in SFX_CUES], tl.vo_events(),
           lambda tr: music_env(tl.nominal(tr)), wav, music_gain=0.14 if tl.vo else 0.18, sfx_duck=0.6)
    loud = os.path.join(seg, "mix_loud.wav")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wav, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000", loud], check=True)
    wav = loud
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wav, "-c:a", "libmp3lame", "-b:a", "96k", os.path.join(R, "dist", "mix.mp3")], check=True)
    subprocess.run([sys.executable, os.path.join(HERE, "build_html.py")], check=True)
    name = "older_long.mp4" if tl.vo else "older_long_draft_no_voice.mp4"
    final = os.path.join(OUT, name)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", silent, "-i", wav, "-c:v", "libx264", "-crf", "23", "-preset", "slow",
                    "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", final], check=True)
    print("wrote", final, f"{os.path.getsize(final) / 1e6:.1f} MB in {time.time() - t0:.0f}s")


if __name__ == "__main__":
    main()
