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

BEATS = [(1, 0, 9.44), (2, 9.44, 22.93), (3, 22.93, 38.51), (4, 38.51, 43.3), (5, 43.3, 55.09), (6, 55.09, 65.06), (7, 65.06, 74.55), (8, 74.55, 78.56), (9, 78.56, 95.52), (10, 95.52, 110.97), (11, 110.97, 121.51), (12, 121.51, 125.96), (13, 125.96, 143.42), (14, 143.42, 159.92), (15, 159.92, 173.59), (16, 173.59, 183.06), (17, 183.06, 188.21), (18, 188.21, 210.95), (19, 210.95, 233.53), (20, 233.53, 248.33), (21, 248.33, 255.24), (22, 255.24, 270.0), (23, 270.0, 281.56), (24, 281.56, 296.88), (25, 296.88, 311.78), (26, 311.78, 317.75), (27, 317.75, 322.9), (28, 322.9, 339.14), (29, 339.14, 350.17), (30, 350.17, 365.62), (31, 365.62, 375.79), (32, 375.79, 387.87), (33, 387.87, 407.92), (34, 407.92, 419.91)]   # last beat includes END_HOLD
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
    (38.51, "whoosh", 0),
    (38.83, "horn", 0),
    (39.13, "pop", 0),
    (39.28, "pop", 0),
    (43.30, "whoosh", 0),
    (43.53, "pop", 0),
    (47.56, "slap", 0),
    (48.83, "pop", 0),
    (49.75, "pop", 0),
    (50.43, "whoosh", 0),
    (50.53, "pop", 0),
    (51.03, "pop", 0),
    (52.59, "tick", 0),
    (52.93, "tick", 0),
    (53.23, "tick", 0),
    (53.49, "ding", 0),
    (57.16, "pop", 0),
    (57.23, "pop", 0),
    (58.77, "slap", 0),
    (59.33, "pop", 0),
    (59.93, "whoosh", 0),
    (60.03, "pop", 0),
    (60.43, "pop", 0),
    (60.53, "pop", 0),
    (60.83, "pop", 0),
    (61.46, "boing", 0),
    (65.23, "pop", 0),
    (66.69, "zap", 0),
    (67.33, "pop", 0),
    (68.72, "pop", 0),
    (69.47, "pop", 0),
    (71.03, "pop", 0),
    (71.69, "boing", 0),
    (74.55, "whoosh", 0),
    (74.83, "horn", 0),
    (75.13, "pop", 0),
    (75.28, "pop", 0),
    (78.56, "whoosh", 0),
    (79.80, "rumble", 0),
    (80.53, "pop", 0),
    (80.83, "pop", 0),
    (81.13, "pop", 0),
    (83.76, "pop", 0),
    (84.33, "pop", 0),
    (84.66, "pop", 0),
    (85.64, "whoosh", 0),
    (85.88, "tick", 0),
    (86.23, "tick", 0),
    (86.63, "tick", 0),
    (87.08, "ding", 0),
    (88.07, "pop", 0),
    (89.26, "slap", 0),
    (91.78, "pop", 0),
    (92.78, "pop", 0),
    (96.13, "slap", 0),
    (96.65, "pop", 0),
    (98.73, "pop", 0),
    (99.25, "whoosh", 0),
    (99.83, "slap", 0),
    (100.03, "thud", 0),
    (100.89, "pop", 0),
    (102.53, "whoosh", 0),
    (102.59, "pop", 0),
    (103.22, "pop", 0),
    (104.62, "slap", 0),
    (105.92, "pop", 0),
    (108.15, "slap", 0),
    (108.43, "ding", 0),
    (110.97, "whoosh", 0),
    (113.60, "pop", 0),
    (114.16, "ding", 0),
    (117.20, "pop", 0),
    (117.43, "pop", 0),
    (117.53, "tick", 0),
    (117.73, "tick", 0),
    (117.77, "boing", 0),
    (117.93, "tick", 0),
    (121.51, "whoosh", 0),
    (121.83, "horn", 0),
    (122.13, "pop", 0),
    (122.28, "pop", 0),
    (125.96, "whoosh", 0),
    (126.15, "slap", 0),
    (127.43, "pop", 0),
    (128.76, "pop", 0),
    (129.40, "pop", 0),
    (130.55, "pop", 0),
    (132.09, "pop", 0),
    (134.58, "pop", 0),
    (136.53, "whoosh", 0),
    (137.35, "pop", 0),
    (138.50, "pop", 0),
    (140.01, "ding", 0),
    (140.84, "whoosh", 0),
    (143.42, "whoosh", 0),
    (146.00, "pop", 0),
    (146.73, "scratch", 0),
    (149.66, "thud", 0),
    (149.93, "pop", 0),
    (152.36, "clink", 0),
    (152.66, "pop", 0),
    (153.33, "whoosh", 0),
    (153.41, "pop", 0),
    (155.31, "slap", 0),
    (156.95, "scribble", 0),
    (158.27, "ding", 0),
    (159.92, "whoosh", 0),
    (160.14, "scribble", 0),
    (163.07, "tick", 0),
    (163.43, "tick", 0),
    (163.63, "pop", 0),
    (163.83, "tick", 0),
    (164.23, "tick", 0),
    (164.47, "ding", 0),
    (167.43, "whoosh", 0),
    (167.61, "pop", 0),
    (167.83, "pop", 0),
    (168.53, "ding", 0),
    (171.45, "slap", 0),
    (173.63, "whoosh", 0),
    (173.83, "pop", 0),
    (174.68, "pop", 0),
    (177.47, "ding", 0),
    (178.11, "pop", 0),
    (178.68, "slap", 0),
    (178.83, "thud", 0),
    (179.66, "chaching", 0),
    (180.33, "pop", 0),
    (181.03, "scratch", 0),
    (181.31, "ding", 0),
    (183.06, "whoosh", 0),
    (183.40, "horn", 0),
    (183.70, "pop", 0),
    (183.85, "pop", 0),
    (188.21, "whoosh", 0),
    (189.77, "pop", 0),
    (190.36, "harp", 0),
    (192.65, "pop", 0),
    (194.88, "rumble", 0),
    (195.22, "pop", 0),
    (198.46, "thud", 0),
    (198.60, "pop", 0),
    (200.90, "slap", 0),
    (202.08, "pop", 0),
    (202.37, "whoosh", 0),
    (203.34, "slap", 0),
    (203.74, "pop", 0),
    (204.44, "pop", 0),
    (204.60, "pop", 0),
    (205.29, "thud", 0),
    (205.35, "slap", 0),
    (207.12, "ding", 0),
    (210.95, "whoosh", 0),
    (213.74, "pop", 0),
    (216.00, "pop", 0),
    (216.30, "pop", 0),
    (218.70, "ding", 0),
    (222.45, "boing", 0),
    (225.24, "slap", 0),
    (226.30, "pop", 0),
    (228.07, "scratch", 0),
    (228.30, "thud", 0),
    (229.34, "pop", 0),
    (231.67, "slap", 0),
    (233.53, "whoosh", 0),
    (234.29, "pop", 0),
    (234.40, "pop", 0),
    (236.24, "ding", 0),
    (237.00, "pop", 0),
    (240.20, "whoosh", 0),
    (240.60, "pop", 0),
    (241.00, "pop", 0),
    (241.40, "pop", 0),
    (241.67, "pop", 0),
    (242.30, "pop", 0),
    (243.66, "slap", 0),
    (245.96, "boing", 0),
    (248.33, "whoosh", 0),
    (248.60, "horn", 0),
    (248.90, "pop", 0),
    (249.05, "pop", 0),
    (255.24, "whoosh", 0),
    (255.43, "slap", 0),
    (256.44, "pop", 0),
    (257.19, "pop", 0),
    (258.12, "slap", 0),
    (258.30, "thud", 0),
    (259.87, "pop", 0),
    (262.70, "slap", 0),
    (263.41, "ding", 0),
    (265.15, "pop", 0),
    (265.40, "whoosh", 0),
    (271.31, "pop", 0),
    (272.07, "harp", 0),
    (273.98, "zap", 0),
    (274.00, "pop", 0),
    (274.86, "slap", 0),
    (277.31, "pop", 0),
    (278.77, "boing", 0),
    (283.22, "pop", 0),
    (285.95, "whoosh", 0),
    (286.75, "pop", 0),
    (287.63, "slap", 0),
    (288.57, "pop", 0),
    (289.05, "pop", 0),
    (292.55, "pop", 0),
    (293.08, "harp", 0),
    (293.32, "pop", 0),
    (294.31, "ding", 0),
    (294.88, "pop", 0),
    (297.00, "pop", 0),
    (299.55, "pop", 0),
    (301.41, "boing", 0),
    (301.90, "boing", 0),
    (302.89, "boing", 0),
    (305.61, "slap", 0),
    (307.29, "pop", 0),
    (308.37, "ding", 0),
    (311.78, "whoosh", 0),
    (313.05, "slap", 0),
    (315.10, "pop", 0),
    (315.32, "pop", 0),
    (315.72, "ding", 0),
    (317.75, "whoosh", 0),
    (318.00, "horn", 0),
    (318.30, "pop", 0),
    (318.45, "pop", 0),
    (322.90, "whoosh", 0),
    (323.36, "slap", 0),
    (324.43, "pop", 0),
    (325.78, "pop", 0),
    (328.36, "rumble", 0),
    (328.97, "ding", 0),
    (333.29, "thud", 0),
    (333.40, "pop", 0),
    (333.56, "thud", 0),
    (334.23, "pop", 0),
    (334.71, "pop", 0),
    (335.18, "pop", 0),
    (337.34, "slap", 0),
    (337.50, "ding", 0),
    (339.14, "whoosh", 0),
    (342.24, "pop", 0),
    (342.50, "tick", 0),
    (342.80, "tick", 0),
    (344.10, "pop", 0),
    (344.30, "pop", 0),
    (344.46, "pop", 0),
    (345.80, "pop", 0),
    (347.83, "slap", 0),
    (350.17, "whoosh", 0),
    (350.36, "slap", 0),
    (351.46, "pop", 0),
    (353.17, "pop", 0),
    (353.96, "boing", 0),
    (354.79, "pop", 0),
    (357.00, "pop", 0),
    (357.31, "harp", 0),
    (359.95, "ding", 0),
    (361.67, "pop", 0),
    (363.35, "pop", 0),
    (365.62, "whoosh", 0),
    (365.95, "slap", 0),
    (367.36, "rumble", 0),
    (368.00, "pop", 0),
    (370.61, "tick", 0),
    (371.00, "tick", 0),
    (371.40, "ding", 0),
    (372.72, "tick", 0),
    (373.10, "tick", 0),
    (373.50, "tick", 0),
    (373.92, "chaching", 0),
    (375.79, "whoosh", 0),
    (376.03, "scribble", 0),
    (377.15, "slap", 0),
    (378.04, "pop", 0),
    (379.21, "pop", 0),
    (380.36, "ding", 0),
    (381.60, "whoosh", 0),
    (382.88, "pop", 0),
    (384.08, "tick", 0),
    (384.50, "tick", 0),
    (384.90, "tick", 0),
    (385.30, "tick", 0),
    (385.68, "ding", 0),
    (386.16, "pop", 0),
    (387.87, "whoosh", 0),
    (390.91, "pop", 0),
    (391.34, "pop", 0),
    (392.02, "pop", 0),
    (393.81, "ding", 0),
    (395.85, "rumble", 0),
    (396.81, "pop", 0),
    (397.60, "pop", 0),
    (398.50, "pop", 0),
    (399.50, "pop", 0),
    (400.91, "pop", 0),
    (402.05, "pop", 0),
    (404.88, "ding", 0),
    (407.92, "whoosh", 0),
    (408.00, "pop", 0),
    (408.70, "pop", 0),
    (410.44, "pop", 0),
    (410.64, "chaching", 0),
    (411.89, "boing", 0),
    (413.30, "whoosh", 0),
    (413.40, "harp", 0),
    (413.60, "pop", 0),
    (414.00, "pop", 0),
    (414.20, "pop", 0),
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
