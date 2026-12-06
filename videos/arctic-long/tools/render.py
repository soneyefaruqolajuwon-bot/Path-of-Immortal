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

BEATS = [(1, 0, 10.69), (2, 10.69, 16.89), (3, 16.89, 23.24), (4, 23.24, 30.36), (5, 30.36, 42.54), (6, 42.54, 47.82), (7, 47.82, 50.41), (8, 50.41, 61.44), (9, 61.44, 76.26), (10, 76.26, 89.49), (11, 89.49, 96.29), (12, 96.29, 103.68), (13, 103.68, 106.96), (14, 106.96, 120.47), (15, 120.47, 136.02), (16, 136.02, 146.27), (17, 146.27, 150.79), (18, 150.79, 153.75), (19, 153.75, 168.52), (20, 168.52, 176.47), (21, 176.47, 189.61), (22, 189.61, 208.87), (23, 208.87, 219.27), (24, 219.27, 222.68), (25, 222.68, 233.92), (26, 233.92, 244.56), (27, 244.56, 255.69), (28, 255.69, 267.32), (29, 267.32, 270.54), (30, 270.54, 285.0), (31, 285.0, 295.87), (32, 295.87, 302.3), (33, 302.3, 314.46), (34, 314.46, 328.88), (35, 328.88, 336.83), (36, 336.83, 347.16), (37, 347.16, 358.81), (38, 358.81, 377.96)]   # last beat includes END_HOLD
ANCHORS = []            # storyboard built on the voiceover's own clock (incl. 1.3 s breathers)
VO_DELAY, VO_TAIL = 0.06, 0.6
END_HOLD = 6.0          # end card: question + subscribe + Atlasly seal

SFX_CUES = [
    (0.20, "jet", 0),
    (6.06, "boing", 0),
    (6.85, "clink", 0),
    (9.04, "pop", 0),
    (9.30, "pop", 0),
    (9.60, "jet", 0),
    (11.38, "boing", 0),
    (12.45, "pop", 0),
    (12.60, "clink", 0),
    (13.82, "pop", 0),
    (15.01, "pop", 0),
    (15.40, "pop", 0),
    (17.22, "boing", 0),
    (19.66, "pop", 0),
    (21.32, "tick", 0),
    (21.41, "tick", 0),
    (21.50, "tick", 0),
    (21.59, "tick", 0),
    (21.68, "tick", 0),
    (21.77, "tick", 0),
    (21.86, "tick", 0),
    (21.95, "tick", 0),
    (22.04, "tick", 0),
    (22.13, "tick", 0),
    (22.22, "tick", 0),
    (22.31, "tick", 0),
    (22.40, "tick", 0),
    (22.49, "tick", 0),
    (22.58, "tick", 0),
    (22.72, "ding", 0),
    (23.12, "whoosh", 0),
    (23.60, "pop", 0),
    (24.45, "pop", 0),
    (27.62, "pop", 0),
    (30.24, "whoosh", 0),
    (34.20, "pop", 0),
    (40.30, "slap", 0),
    (45.59, "pop", 0),
    (46.54, "pop", 0),
    (47.70, "whoosh", 0),
    (47.87, "drums", 0),
    (50.29, "whoosh", 0),
    (51.83, "pop", 0),
    (53.18, "pop", 0),
    (56.94, "pop", 0),
    (58.95, "pop", 0),
    (60.26, "pop", 0),
    (61.32, "whoosh", 0),
    (61.62, "slap", 0),
    (62.63, "boing", 0),
    (63.13, "boing", 0),
    (64.60, "pop", 0),
    (66.12, "pop", 0),
    (68.36, "pop", 0),
    (68.67, "pop", 0),
    (71.86, "slap", 0),
    (73.17, "pop", 0),
    (74.36, "pop", 0),
    (76.14, "whoosh", 0),
    (77.30, "pop", 0),
    (77.90, "pop", 0),
    (83.27, "slap", 0),
    (84.56, "boing", 0),
    (84.70, "pop", 0),
    (87.17, "boing", 0),
    (87.40, "pop", 0),
    (87.64, "pop", 0),
    (89.37, "whoosh", 0),
    (90.04, "slap", 0),
    (94.46, "bang", 0),
    (94.90, "pop", 0),
    (95.15, "pop", 0),
    (96.17, "whoosh", 0),
    (98.37, "pop", 0),
    (99.62, "tick", 0),
    (99.71, "tick", 0),
    (99.80, "tick", 0),
    (99.89, "tick", 0),
    (99.98, "tick", 0),
    (100.07, "tick", 0),
    (100.22, "ding", 0),
    (102.09, "pop", 0),
    (103.56, "whoosh", 0),
    (103.73, "drums", 0),
    (106.84, "whoosh", 0),
    (108.65, "pop", 0),
    (109.77, "pop", 0),
    (112.91, "pop", 0),
    (116.87, "pop", 0),
    (120.58, "boing", 0),
    (121.20, "pop", 0),
    (123.16, "boing", 0),
    (124.20, "pop", 0),
    (128.18, "pop", 0),
    (131.83, "pop", 0),
    (134.46, "pop", 0),
    (136.60, "pop", 0),
    (140.41, "slap", 0),
    (141.56, "pop", 0),
    (144.36, "pop", 0),
    (146.15, "whoosh", 0),
    (146.40, "boing", 0),
    (146.74, "pop", 0),
    (149.46, "slap", 0),
    (150.67, "whoosh", 0),
    (150.84, "drums", 0),
    (153.63, "whoosh", 0),
    (153.97, "tick", 0),
    (154.06, "tick", 0),
    (154.15, "tick", 0),
    (154.24, "tick", 0),
    (154.33, "tick", 0),
    (154.42, "tick", 0),
    (154.51, "tick", 0),
    (154.60, "tick", 0),
    (154.77, "ding", 0),
    (158.37, "pop", 0),
    (159.86, "pop", 0),
    (161.78, "slap", 0),
    (163.22, "pop", 0),
    (163.60, "pop", 0),
    (166.71, "drip", 0),
    (169.16, "pop", 0),
    (171.13, "pop", 0),
    (171.70, "pop", 0),
    (174.94, "pop", 0),
    (176.58, "boing", 0),
    (177.30, "pop", 0),
    (181.86, "pop", 0),
    (182.50, "boing", 0),
    (183.54, "pop", 0),
    (184.16, "pop", 0),
    (188.30, "pop", 0),
    (191.37, "pop", 0),
    (193.15, "pop", 0),
    (194.35, "thud", 0),
    (195.89, "pop", 0),
    (200.21, "slap", 0),
    (201.26, "boing", 0),
    (201.94, "slap", 0),
    (207.55, "pop", 0),
    (208.75, "whoosh", 0),
    (209.81, "slap", 0),
    (211.23, "pop", 0),
    (212.21, "boing", 0),
    (212.60, "pop", 0),
    (214.66, "boing", 0),
    (215.16, "pop", 0),
    (217.63, "slap", 0),
    (219.15, "whoosh", 0),
    (219.32, "drums", 0),
    (222.56, "whoosh", 0),
    (224.92, "pop", 0),
    (227.39, "pop", 0),
    (228.16, "pop", 0),
    (228.96, "boing", 0),
    (229.47, "pop", 0),
    (230.37, "slap", 0),
    (232.37, "pop", 0),
    (233.80, "whoosh", 0),
    (234.10, "pop", 0),
    (239.12, "pop", 0),
    (240.17, "pop", 0),
    (241.88, "pop", 0),
    (242.30, "pop", 0),
    (243.05, "pop", 0),
    (244.44, "whoosh", 0),
    (245.75, "pop", 0),
    (246.61, "boing", 0),
    (247.38, "whoosh", 0),
    (247.60, "pop", 0),
    (248.20, "pop", 0),
    (252.40, "pop", 0),
    (253.87, "slap", 0),
    (254.00, "pop", 0),
    (255.57, "whoosh", 0),
    (255.93, "pop", 0),
    (258.80, "pop", 0),
    (259.17, "pop", 0),
    (261.49, "pop", 0),
    (262.74, "pop", 0),
    (265.78, "pop", 0),
    (266.00, "cannon", 0),
    (267.20, "whoosh", 0),
    (267.37, "drums", 0),
    (270.42, "whoosh", 0),
    (271.33, "slap", 0),
    (272.48, "pop", 0),
    (274.68, "tick", 0),
    (274.77, "tick", 0),
    (274.86, "tick", 0),
    (274.95, "tick", 0),
    (275.04, "tick", 0),
    (275.13, "tick", 0),
    (275.28, "ding", 0),
    (275.68, "whoosh", 0),
    (276.18, "tick", 0),
    (276.27, "tick", 0),
    (276.36, "tick", 0),
    (276.45, "tick", 0),
    (276.54, "tick", 0),
    (276.63, "tick", 0),
    (276.72, "tick", 0),
    (276.81, "tick", 0),
    (276.98, "ding", 0),
    (277.43, "pop", 0),
    (279.60, "pop", 0),
    (283.77, "slap", 0),
    (284.88, "whoosh", 0),
    (285.54, "slap", 0),
    (286.75, "boing", 0),
    (287.50, "rumble", 0),
    (288.71, "tick", 0),
    (288.80, "tick", 0),
    (288.89, "tick", 0),
    (288.98, "tick", 0),
    (289.07, "tick", 0),
    (289.16, "tick", 0),
    (289.25, "tick", 0),
    (289.34, "tick", 0),
    (289.43, "tick", 0),
    (289.52, "tick", 0),
    (289.61, "tick", 0),
    (289.70, "tick", 0),
    (289.79, "tick", 0),
    (289.88, "tick", 0),
    (290.01, "ding", 0),
    (291.39, "hammer", 0),
    (291.60, "clink", 0),
    (291.81, "pop", 0),
    (294.43, "pop", 0),
    (295.75, "whoosh", 0),
    (296.00, "boing", 0),
    (296.39, "pop", 0),
    (297.93, "pop", 0),
    (299.43, "pop", 0),
    (302.18, "whoosh", 0),
    (303.30, "scratch", 0),
    (303.88, "whoosh", 0),
    (304.14, "pop", 0),
    (306.34, "pop", 0),
    (309.52, "pop", 0),
    (310.88, "pop", 0),
    (314.34, "whoosh", 0),
    (317.44, "pop", 0),
    (318.74, "tick", 0),
    (318.83, "tick", 0),
    (318.92, "tick", 0),
    (319.01, "tick", 0),
    (319.10, "tick", 0),
    (319.19, "tick", 0),
    (319.28, "tick", 0),
    (319.37, "tick", 0),
    (319.46, "tick", 0),
    (319.55, "tick", 0),
    (319.64, "tick", 0),
    (319.74, "ding", 0),
    (319.95, "pop", 0),
    (328.76, "whoosh", 0),
    (330.60, "pop", 0),
    (332.62, "slap", 0),
    (334.94, "pop", 0),
    (336.71, "whoosh", 0),
    (337.08, "boing", 0),
    (338.32, "slap", 0),
    (340.94, "pop", 0),
    (342.24, "slap", 0),
    (345.92, "pop", 0),
    (347.04, "whoosh", 0),
    (348.28, "pop", 0),
    (349.30, "harp", 0),
    (349.69, "pop", 0),
    (351.26, "pop", 0),
    (353.65, "pop", 0),
    (356.28, "boing", 0),
    (357.71, "slap", 0),
    (358.69, "whoosh", 0),
    (359.07, "pop", 0),
    (362.06, "slap", 0),
    (362.78, "whoosh", 0),
    (363.30, "pop", 0),
    (366.82, "boing", 0),
    (366.99, "boing", 0),
    (368.45, "clink", 0),
    (368.60, "pop", 0),
    (370.04, "pop", 0),
    (370.85, "clink", 0),
    (371.90, "whoosh", 0),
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
    name = "arctic_long.mp4" if tl.vo else "arctic_long_draft_no_voice.mp4"
    final = os.path.join(OUT, name)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", silent, "-i", wav, "-c:v", "libx264", "-crf", "23", "-preset", "slow",
                    "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", final], check=True)
    print("wrote", final, f"{os.path.getsize(final) / 1e6:.1f} MB in {time.time() - t0:.0f}s")


if __name__ == "__main__":
    main()
