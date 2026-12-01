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

BEATS = [(1, 0, 12.89), (2, 12.89, 27.37), (3, 27.37, 51.36), (4, 51.36, 59.11), (5, 59.11, 63.87), (6, 63.87, 86.89), (7, 86.89, 101.12), (8, 101.12, 121.01), (9, 121.01, 131.15), (10, 131.15, 135.81), (11, 135.81, 159.33), (12, 159.33, 172.2), (13, 172.2, 190.2), (14, 190.2, 194.16), (15, 194.16, 213.11), (16, 213.11, 231.43), (17, 231.43, 241.0), (18, 241.0, 248.17), (19, 248.17, 263.72), (20, 263.72, 280.82), (21, 280.82, 287.8), (22, 287.8, 305.76), (23, 305.76, 316.51), (24, 316.51, 332.32), (25, 332.32, 343.54), (26, 343.54, 356.56), (27, 356.56, 373.89), (28, 373.89, 386.4)]   # last beat includes END_HOLD
ANCHORS = []            # storyboard built on the voiceover's own clock (incl. 1.3 s breathers)
VO_DELAY, VO_TAIL = 0.06, 1.1
END_HOLD = 6.0          # end card: question + subscribe + Mapheld seal

SFX_CUES = [
    (0.05, "whoosh", 0),
    (0.23, "slap", 0),
    (5.01, "pop", -0.5),
    (6.13, "thud", -0.5),
    (8.55, "pop", 0.5),
    (9.16, "thud", 0.5),
    (9.26, "thud", 0.5),
    (9.36, "thud", 0.5),
    (9.46, "thud", 0.5),
    (13.00, "pop", 0),
    (14.58, "pop", -0.5),
    (15.86, "tick", 0),
    (15.96, "tick", 0),
    (16.06, "tick", 0),
    (16.16, "tick", 0),
    (16.26, "tick", 0),
    (16.36, "tick", 0),
    (16.46, "tick", 0),
    (16.56, "tick", 0),
    (16.66, "tick", 0),
    (16.76, "tick", 0),
    (17.76, "chaching", -0.4),
    (22.09, "slap", 0.5),
    (24.57, "tick", 0),
    (24.67, "tick", 0),
    (24.77, "tick", 0),
    (24.87, "tick", 0),
    (24.97, "tick", 0),
    (25.07, "tick", 0),
    (25.17, "tick", 0),
    (25.27, "tick", 0),
    (25.37, "tick", 0),
    (25.47, "tick", 0),
    (25.60, "horn", 0.4),
    (27.37, "whoosh", 0),
    (27.48, "slap", 0),
    (30.95, "pop", 0),
    (31.15, "pop", 0),
    (31.39, "pop", 0),
    (31.63, "pop", 0),
    (31.87, "pop", 0),
    (32.11, "pop", 0),
    (32.35, "pop", 0),
    (32.59, "pop", 0),
    (32.83, "pop", 0),
    (33.07, "pop", 0),
    (34.17, "zap", 0),
    (37.31, "thud", 0),
    (38.39, "pop", 0),
    (41.28, "pop", 0),
    (42.16, "pop", 0),
    (49.10, "harp", 0),
    (49.20, "rumble", 0),
    (51.40, "whoosh", 0),
    (52.11, "pop", 0),
    (52.26, "pop", 0),
    (52.41, "pop", 0),
    (53.81, "boing", 0),
    (55.60, "pop", 0),
    (59.11, "whoosh", 0),
    (59.22, "thud", 0),
    (59.50, "ding", 0),
    (63.87, "whoosh", 0),
    (63.98, "pop", -0.5),
    (64.52, "ding", 0),
    (66.56, "pop", 0),
    (68.30, "pop", 0),
    (74.28, "slap", 0),
    (75.39, "chaching", 0),
    (76.07, "pop", 0),
    (78.60, "whoosh", 0),
    (79.36, "scribble", 0),
    (80.35, "scribble", 0),
    (81.50, "pop", 0),
    (82.43, "thud", 0),
    (84.00, "rumble", 0),
    (84.55, "slap", 0),
    (86.89, "whoosh", 0),
    (87.30, "pop", 0),
    (90.58, "pop", 0),
    (91.60, "pop", 0),
    (92.30, "chaching", 0),
    (93.58, "pop", 0),
    (93.95, "pop", 0),
    (94.70, "pop", 0),
    (95.84, "boing", 0),
    (97.75, "slap", 0),
    (101.12, "whoosh", 0),
    (101.20, "pop", -0.4),
    (102.98, "pop", 0),
    (105.54, "horn", 0),
    (107.90, "whoosh", 0),
    (108.11, "slap", 0),
    (110.20, "pop", 0),
    (110.90, "chaching", 0),
    (113.06, "pop", 0),
    (117.53, "slap", 0),
    (117.60, "thud", 0),
    (121.01, "whoosh", 0),
    (121.12, "pop", 0),
    (123.00, "tick", 0),
    (123.10, "tick", 0),
    (123.20, "tick", 0),
    (123.30, "tick", 0),
    (123.40, "tick", 0),
    (123.50, "tick", 0),
    (123.60, "tick", 0),
    (123.70, "tick", 0),
    (123.80, "tick", 0),
    (123.90, "tick", 0),
    (126.24, "pop", 0),
    (128.46, "zap", 0),
    (131.15, "whoosh", 0),
    (131.26, "thud", 0),
    (131.50, "ding", 0),
    (135.81, "whoosh", 0),
    (136.01, "slap", 0),
    (139.03, "pop", 0),
    (140.76, "ding", 0),
    (143.10, "pop", 0),
    (143.46, "pop", 0),
    (146.52, "whoosh", 0),
    (146.93, "chaching", 0),
    (148.29, "pop", 0),
    (148.50, "boing", 0),
    (149.66, "pop", 0),
    (153.29, "pop", 0),
    (157.29, "harp", 0),
    (159.33, "whoosh", 0),
    (159.60, "pop", 0),
    (159.70, "pop", 0),
    (159.80, "pop", 0),
    (161.24, "ding", 0),
    (162.56, "pop", 0),
    (163.09, "pop", 0),
    (163.83, "pop", 0),
    (164.59, "whoosh", 0),
    (166.00, "chaching", 0),
    (167.94, "slap", 0),
    (169.40, "boing", 0),
    (172.20, "whoosh", 0),
    (175.50, "horn", 0),
    (175.54, "pop", 0),
    (178.66, "slap", 0),
    (178.70, "thud", 0),
    (180.17, "pop", 0),
    (181.94, "thud", 0),
    (187.41, "tick", 0),
    (187.50, "tick", 0),
    (187.59, "tick", 0),
    (187.68, "tick", 0),
    (187.77, "tick", 0),
    (187.86, "tick", 0),
    (187.95, "tick", 0),
    (188.04, "tick", 0),
    (188.13, "tick", 0),
    (188.22, "tick", 0),
    (190.20, "whoosh", 0),
    (190.31, "thud", 0),
    (190.60, "ding", 0),
    (194.16, "whoosh", 0),
    (194.30, "pop", 0),
    (196.79, "pop", -0.5),
    (196.90, "pop", 0.5),
    (198.76, "slap", 0),
    (200.70, "whoosh", 0),
    (201.00, "pop", 0),
    (204.50, "thud", 0),
    (205.34, "slap", 0),
    (206.39, "pop", 0),
    (209.06, "pop", 0),
    (209.84, "pop", 0),
    (213.11, "whoosh", 0),
    (213.84, "pop", -0.5),
    (216.25, "pop", 0),
    (217.39, "pop", 0),
    (220.50, "chaching", 0),
    (222.81, "jet", 0),
    (224.29, "ding", 0),
    (226.12, "slap", 0),
    (231.43, "whoosh", 0),
    (232.50, "pop", 0),
    (236.91, "slap", 0),
    (237.27, "pop", 0),
    (238.11, "ding", 0),
    (241.00, "whoosh", 0),
    (241.11, "pop", 0),
    (243.41, "slap", 0),
    (244.26, "pop", 0),
    (244.60, "boing", 0),
    (246.30, "zap", 0),
    (248.17, "whoosh", 0),
    (248.28, "slap", 0),
    (249.40, "pop", 0.5),
    (250.38, "thud", 0),
    (254.61, "boing", 0),
    (255.86, "slap", 0),
    (258.37, "thud", 0),
    (259.31, "harp", 0),
    (260.76, "pop", 0),
    (263.72, "whoosh", 0),
    (264.34, "pop", 0),
    (264.64, "slap", 0),
    (265.00, "chaching", 0),
    (265.60, "clink", 0),
    (267.80, "pop", 0),
    (271.70, "pop", 0),
    (274.67, "tick", 0),
    (274.76, "tick", 0),
    (274.85, "tick", 0),
    (274.94, "tick", 0),
    (275.03, "tick", 0),
    (275.12, "tick", 0),
    (275.21, "tick", 0),
    (275.30, "tick", 0),
    (275.39, "tick", 0),
    (275.48, "tick", 0),
    (276.43, "pop", -0.5),
    (277.81, "ding", 0),
    (280.82, "whoosh", 0),
    (281.56, "pop", 0),
    (284.00, "boing", 0),
    (284.03, "slap", 0),
    (287.80, "whoosh", 0),
    (288.02, "zap", 0),
    (288.10, "ding", 0),
    (290.25, "slap", 0),
    (291.94, "pop", 0),
    (293.90, "tick", 0),
    (294.01, "tick", 0),
    (294.13, "tick", 0),
    (294.24, "tick", 0),
    (294.36, "tick", 0),
    (294.47, "tick", 0),
    (294.59, "tick", 0),
    (297.56, "pop", -0.5),
    (297.60, "ding", 0),
    (299.83, "slap", 0),
    (300.84, "pop", 0),
    (302.25, "harp", 0),
    (305.80, "whoosh", 0),
    (306.53, "slap", 0),
    (308.12, "ding", 0),
    (308.64, "pop", 0),
    (311.04, "slap", 0),
    (312.14, "rumble", 0),
    (313.50, "pop", -0.5),
    (316.51, "whoosh", 0),
    (316.62, "pop", 0),
    (318.40, "scribble", 0),
    (319.70, "slap", 0),
    (321.60, "pop", 0),
    (321.90, "scratch", 0),
    (322.20, "pop", 0),
    (322.50, "scratch", 0),
    (322.80, "pop", 0),
    (323.10, "scratch", 0),
    (325.84, "chaching", 0),
    (328.67, "ding", 0),
    (332.32, "whoosh", 0),
    (334.47, "pop", 0),
    (336.20, "harp", 0),
    (336.90, "pop", 0),
    (337.02, "pop", 0),
    (337.14, "pop", 0),
    (337.26, "pop", 0),
    (338.60, "pop", 0),
    (339.24, "pop", 0),
    (340.83, "pop", 0),
    (341.08, "pop", 0),
    (341.33, "pop", 0),
    (341.58, "pop", 0),
    (343.54, "whoosh", 0),
    (343.65, "pop", 0.6),
    (344.73, "pop", 0),
    (345.32, "pop", 0),
    (345.93, "pop", 0),
    (346.10, "pop", 0),
    (346.30, "pop", 0),
    (346.78, "scribble", 0),
    (348.27, "pop", 0),
    (351.08, "ding", 0),
    (353.21, "pop", 0),
    (356.56, "whoosh", 0),
    (356.67, "slap", 0),
    (361.86, "pop", 0),
    (362.45, "pop", 0),
    (364.12, "pop", 0),
    (366.80, "ding", 0),
    (368.42, "pop", 0),
    (371.30, "scratch", 0),
    (373.89, "whoosh", 0),
    (374.09, "slap", 0),
    (375.32, "pop", -0.5),
    (375.84, "pop", 0.5),
    (377.78, "harp", 0),
    (377.99, "thud", 0.5),
    (379.45, "whoosh", 0),
    (379.55, "slap", 0),
    (379.70, "pop", 0),
    (380.20, "ding", 0),
    (380.40, "pop", 0),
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
