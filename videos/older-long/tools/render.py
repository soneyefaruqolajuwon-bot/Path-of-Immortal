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

BEATS = [(1, 0, 9.44), (2, 9.44, 22.93), (3, 22.93, 38.51), (4, 38.51, 57.98), (5, 57.98, 62.77), (6, 62.77, 74.56), (7, 74.56, 84.53), (8, 84.53, 94.02), (9, 94.02, 98.03), (10, 98.03, 114.99), (11, 114.99, 130.44), (12, 130.44, 140.98), (13, 140.98, 145.43), (14, 145.43, 162.89), (15, 162.89, 179.39), (16, 179.39, 193.06), (17, 193.06, 198.21), (18, 198.21, 220.95), (19, 220.95, 243.53), (20, 243.53, 258.33), (21, 258.33, 265.24), (22, 265.24, 280.0), (23, 280.0, 291.56), (24, 291.56, 306.88), (25, 306.88, 321.78), (26, 321.78, 327.75), (27, 327.75, 332.9), (28, 332.9, 349.14), (29, 349.14, 360.17), (30, 360.17, 375.62), (31, 375.62, 385.79), (32, 385.79, 397.87), (33, 397.87, 417.92), (34, 417.92, 429.91)]   # last beat includes END_HOLD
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
    (193.06, "whoosh", 0),
    (193.40, "horn", 0),
    (193.70, "pop", 0),
    (193.85, "pop", 0),
    (198.21, "whoosh", 0),
    (199.77, "pop", 0),
    (200.36, "harp", 0),
    (202.65, "pop", 0),
    (204.88, "rumble", 0),
    (205.22, "pop", 0),
    (208.46, "thud", 0),
    (208.60, "pop", 0),
    (210.90, "slap", 0),
    (212.08, "pop", 0),
    (212.37, "whoosh", 0),
    (213.34, "slap", 0),
    (213.74, "pop", 0),
    (214.44, "pop", 0),
    (214.60, "pop", 0),
    (215.29, "thud", 0),
    (215.35, "slap", 0),
    (217.12, "ding", 0),
    (220.95, "whoosh", 0),
    (223.74, "pop", 0),
    (226.00, "pop", 0),
    (226.30, "pop", 0),
    (228.70, "ding", 0),
    (232.45, "boing", 0),
    (235.24, "slap", 0),
    (236.30, "pop", 0),
    (238.07, "scratch", 0),
    (238.30, "thud", 0),
    (239.34, "pop", 0),
    (241.67, "slap", 0),
    (243.53, "whoosh", 0),
    (244.29, "pop", 0),
    (244.40, "pop", 0),
    (246.24, "ding", 0),
    (247.00, "pop", 0),
    (250.20, "whoosh", 0),
    (250.60, "pop", 0),
    (251.00, "pop", 0),
    (251.40, "pop", 0),
    (251.67, "pop", 0),
    (252.30, "pop", 0),
    (253.66, "slap", 0),
    (255.96, "boing", 0),
    (258.33, "whoosh", 0),
    (258.60, "horn", 0),
    (258.90, "pop", 0),
    (259.05, "pop", 0),
    (265.24, "whoosh", 0),
    (265.43, "slap", 0),
    (266.44, "pop", 0),
    (267.19, "pop", 0),
    (268.12, "slap", 0),
    (268.30, "thud", 0),
    (269.87, "pop", 0),
    (272.70, "slap", 0),
    (273.41, "ding", 0),
    (275.15, "pop", 0),
    (275.40, "whoosh", 0),
    (281.31, "pop", 0),
    (282.07, "harp", 0),
    (283.98, "zap", 0),
    (284.00, "pop", 0),
    (284.86, "slap", 0),
    (287.31, "pop", 0),
    (288.77, "boing", 0),
    (293.22, "pop", 0),
    (295.95, "whoosh", 0),
    (296.75, "pop", 0),
    (297.63, "slap", 0),
    (298.57, "pop", 0),
    (299.05, "pop", 0),
    (302.55, "pop", 0),
    (303.08, "harp", 0),
    (303.32, "pop", 0),
    (304.31, "ding", 0),
    (304.88, "pop", 0),
    (307.00, "pop", 0),
    (309.55, "pop", 0),
    (311.41, "boing", 0),
    (311.90, "boing", 0),
    (312.89, "boing", 0),
    (315.61, "slap", 0),
    (317.29, "pop", 0),
    (318.37, "ding", 0),
    (321.78, "whoosh", 0),
    (323.05, "slap", 0),
    (325.10, "pop", 0),
    (325.32, "pop", 0),
    (325.72, "ding", 0),
    (327.75, "whoosh", 0),
    (328.00, "horn", 0),
    (328.30, "pop", 0),
    (328.45, "pop", 0),
    (332.90, "whoosh", 0),
    (333.36, "slap", 0),
    (334.43, "pop", 0),
    (335.78, "pop", 0),
    (338.36, "rumble", 0),
    (338.97, "ding", 0),
    (343.29, "thud", 0),
    (343.40, "pop", 0),
    (343.56, "thud", 0),
    (344.23, "pop", 0),
    (344.71, "pop", 0),
    (345.18, "pop", 0),
    (347.34, "slap", 0),
    (347.50, "ding", 0),
    (349.14, "whoosh", 0),
    (352.24, "pop", 0),
    (352.50, "tick", 0),
    (352.80, "tick", 0),
    (354.10, "pop", 0),
    (354.30, "pop", 0),
    (354.46, "pop", 0),
    (355.80, "pop", 0),
    (357.83, "slap", 0),
    (360.17, "whoosh", 0),
    (360.36, "slap", 0),
    (361.46, "pop", 0),
    (363.17, "pop", 0),
    (363.96, "boing", 0),
    (364.79, "pop", 0),
    (367.00, "pop", 0),
    (367.31, "harp", 0),
    (369.95, "ding", 0),
    (371.67, "pop", 0),
    (373.35, "pop", 0),
    (375.62, "whoosh", 0),
    (375.95, "slap", 0),
    (377.36, "rumble", 0),
    (378.00, "pop", 0),
    (380.61, "tick", 0),
    (381.00, "tick", 0),
    (381.40, "ding", 0),
    (382.72, "tick", 0),
    (383.10, "tick", 0),
    (383.50, "tick", 0),
    (383.92, "chaching", 0),
    (385.79, "whoosh", 0),
    (386.03, "scribble", 0),
    (387.15, "slap", 0),
    (388.04, "pop", 0),
    (389.21, "pop", 0),
    (390.36, "ding", 0),
    (391.60, "whoosh", 0),
    (392.88, "pop", 0),
    (394.08, "tick", 0),
    (394.50, "tick", 0),
    (394.90, "tick", 0),
    (395.30, "tick", 0),
    (395.68, "ding", 0),
    (396.16, "pop", 0),
    (397.87, "whoosh", 0),
    (400.91, "pop", 0),
    (401.34, "pop", 0),
    (402.02, "pop", 0),
    (403.81, "ding", 0),
    (405.85, "rumble", 0),
    (406.81, "pop", 0),
    (407.60, "pop", 0),
    (408.50, "pop", 0),
    (409.50, "pop", 0),
    (410.91, "pop", 0),
    (412.05, "pop", 0),
    (414.88, "ding", 0),
    (417.92, "whoosh", 0),
    (418.00, "pop", 0),
    (418.70, "pop", 0),
    (420.44, "pop", 0),
    (420.64, "chaching", 0),
    (421.89, "boing", 0),
    (423.30, "whoosh", 0),
    (423.40, "harp", 0),
    (423.60, "pop", 0),
    (424.00, "pop", 0),
    (424.20, "pop", 0),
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
