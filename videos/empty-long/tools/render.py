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

BEATS = [(1, 0, 8.53), (2, 8.53, 19.22), (3, 19.22, 34.51), (4, 34.51, 47.45), (5, 47.45, 58.57), (6, 58.57, 64.59), (7, 64.59, 76.56), (8, 76.56, 93.66), (9, 93.66, 109.13), (10, 109.13, 119.3), (11, 119.3, 126.55), (12, 126.55, 141.87), (13, 141.87, 152.12), (14, 152.12, 155.76), (15, 155.76, 169.28), (16, 169.28, 174.69), (17, 174.69, 182.7), (18, 182.7, 195.25), (19, 195.25, 211.11), (20, 211.11, 225.2), (21, 225.2, 234.02), (22, 234.02, 242.13), (23, 242.13, 258.57), (24, 258.57, 272.58), (25, 272.58, 288.47), (26, 288.47, 305.8), (27, 305.8, 312.84), (28, 312.84, 331.29), (29, 331.29, 342.43), (30, 342.43, 350.28), (31, 350.28, 365.88)]   # last beat includes END_HOLD
ANCHORS = []            # storyboard built on the voiceover's own clock (incl. 1.3 s breathers)
VO_DELAY, VO_TAIL = 0.06, 1.1
END_HOLD = 6.0          # end card: question + subscribe + Mapheld seal

SFX_CUES = [
    (0.05, "whoosh", 0.0),
    (3.67, "pop", 0.0),
    (3.67, "tick", 0.0),
    (3.76, "tick", 0.0),
    (3.85, "tick", 0.0),
    (3.94, "tick", 0.0),
    (4.03, "tick", 0.0),
    (4.12, "tick", 0.0),
    (4.21, "tick", 0.0),
    (4.30, "tick", 0.0),
    (4.39, "tick", 0.0),
    (4.48, "tick", 0.0),
    (4.57, "tick", 0.0),
    (4.66, "tick", 0.0),
    (4.91, "pop", -0.4),
    (5.81, "pop", 0.4),
    (9.00, "zap", 0.0),
    (9.05, "tick", 0.0),
    (9.14, "tick", 0.0),
    (9.23, "tick", 0.0),
    (9.32, "tick", 0.0),
    (9.41, "tick", 0.0),
    (9.50, "tick", 0.0),
    (9.59, "tick", 0.0),
    (9.68, "tick", 0.0),
    (9.77, "tick", 0.0),
    (9.86, "tick", 0.0),
    (9.95, "tick", 0.0),
    (10.77, "slap", 0.0),
    (12.30, "whoosh", 0.0),
    (12.63, "tick", 0.0),
    (12.72, "tick", 0.0),
    (12.81, "tick", 0.0),
    (12.90, "tick", 0.0),
    (12.99, "tick", 0.0),
    (13.08, "tick", 0.0),
    (13.17, "tick", 0.0),
    (13.26, "tick", 0.0),
    (13.35, "tick", 0.0),
    (13.44, "tick", 0.0),
    (13.53, "tick", 0.0),
    (13.62, "tick", 0.0),
    (13.71, "tick", 0.0),
    (13.80, "tick", 0.0),
    (13.89, "tick", 0.0),
    (15.40, "ding", 0.0),
    (16.42, "whoosh", 0.0),
    (17.10, "pop", 0.0),
    (19.22, "whoosh", 0.0),
    (21.00, "zap", 0.0),
    (25.35, "pop", -0.4),
    (26.02, "pop", 0.3),
    (26.85, "pop", 0.0),
    (29.19, "slap", 0.0),
    (30.81, "thud", 0.3),
    (31.31, "thud", -0.3),
    (31.99, "thud", 0.2),
    (32.81, "thud", -0.4),
    (34.50, "whoosh", 0.0),
    (37.13, "scribble", 0.0),
    (38.30, "pop", 0.0),
    (39.63, "pop", 0.0),
    (42.07, "pop", -0.3),
    (42.90, "thud", -0.3),
    (43.43, "ding", 0.0),
    (47.45, "whoosh", 0),
    (47.60, "pop", 0),
    (48.99, "pop", 0),
    (51.07, "slap", 0),
    (51.36, "horn", 0.3),
    (53.14, "thud", -0.3),
    (53.29, "thud", 0),
    (53.44, "thud", 0.3),
    (53.59, "thud", 0.4),
    (55.86, "ding", 0),
    (56.06, "ding", 0.2),
    (58.57, "whoosh", 0.0),
    (58.72, "slap", 0.0),
    (60.36, "pop", 0.0),
    (60.69, "zap", 0.0),
    (64.59, "whoosh", 0.0),
    (65.79, "pop", 0.0),
    (68.70, "slap", 0.0),
    (69.85, "ding", 0.0),
    (72.25, "pop", 0.0),
    (74.00, "pop", 0.0),
    (76.56, "whoosh", 0),
    (76.78, "slap", 0),
    (77.88, "chaching", 0),
    (79.66, "pop", 0),
    (80.49, "slap", 0),
    (82.85, "whoosh", 0),
    (83.01, "tick", 0),
    (83.10, "tick", 0),
    (83.19, "tick", 0),
    (83.28, "tick", 0),
    (83.37, "tick", 0),
    (83.46, "tick", 0),
    (83.55, "tick", 0),
    (83.64, "tick", 0),
    (83.73, "tick", 0),
    (83.82, "tick", 0),
    (83.91, "tick", 0),
    (84.00, "tick", 0),
    (84.09, "tick", 0),
    (84.18, "tick", 0),
    (84.27, "tick", 0),
    (85.50, "pop", 0),
    (87.75, "pop", 0),
    (89.40, "ding", 0),
    (89.40, "tick", 0),
    (89.49, "tick", 0),
    (89.58, "tick", 0),
    (89.67, "tick", 0),
    (89.76, "tick", 0),
    (89.85, "tick", 0),
    (89.94, "tick", 0),
    (90.03, "tick", 0),
    (90.12, "tick", 0),
    (90.21, "tick", 0),
    (90.30, "tick", 0),
    (90.39, "tick", 0),
    (90.48, "tick", 0),
    (90.57, "tick", 0),
    (90.66, "tick", 0),
    (93.66, "whoosh", 0),
    (93.77, "zap", 0),
    (96.36, "pop", 0),
    (97.05, "scratch", 0),
    (97.90, "thud", 0),
    (98.97, "pop", 0),
    (101.09, "pop", 0),
    (102.54, "slap", 0),
    (104.08, "thud", 0),
    (104.90, "tick", 0),
    (105.02, "tick", 0),
    (105.14, "tick", 0),
    (105.26, "tick", 0),
    (105.38, "tick", 0),
    (105.50, "tick", 0),
    (105.62, "tick", 0),
    (105.74, "tick", 0),
    (105.86, "tick", 0),
    (105.98, "tick", 0),
    (106.10, "tick", 0),
    (106.22, "tick", 0),
    (106.34, "tick", 0),
    (109.27, "whoosh", 0.0),
    (110.84, "pop", 0.0),
    (113.20, "tick", 0.0),
    (113.30, "tick", 0.0),
    (113.40, "tick", 0.0),
    (113.50, "tick", 0.0),
    (113.60, "tick", 0.0),
    (113.70, "tick", 0.0),
    (113.80, "tick", 0.0),
    (113.90, "tick", 0.0),
    (114.00, "tick", 0.0),
    (114.10, "tick", 0.0),
    (114.86, "slap", 0.0),
    (116.38, "pop", 0.0),
    (119.28, "whoosh", 0.0),
    (119.30, "whoosh", 0.0),
    (119.46, "slap", 0.0),
    (121.55, "pop", 0.0),
    (127.18, "zap", 0.0),
    (128.29, "zap", 0.0),
    (129.97, "whoosh", 0.0),
    (130.94, "pop", 0.0),
    (132.97, "pop", 0.0),
    (135.38, "whoosh", 0.0),
    (135.79, "pop", -0.2),
    (136.48, "pop", 0.2),
    (137.46, "pop", -0.4),
    (138.85, "pop", 0.4),
    (141.87, "whoosh", 0.0),
    (142.97, "slap", 0.0),
    (145.54, "whoosh", 0.0),
    (147.29, "slap", 0.0),
    (149.21, "pop", 0.0),
    (152.12, "whoosh", 0),
    (152.23, "pop", 0),
    (155.87, "pop", 0),
    (156.05, "ding", 0),
    (158.00, "whoosh", 0),
    (158.70, "pop", -0.4),
    (161.19, "pop", 0),
    (162.44, "rumble", 0),
    (163.56, "pop", -0.3),
    (164.01, "pop", 0),
    (164.70, "pop", 0.3),
    (166.53, "ding", 0),
    (169.39, "slap", 0),
    (170.00, "pop", 0),
    (172.55, "slap", 0),
    (174.69, "whoosh", 0.0),
    (174.87, "slap", 0.0),
    (176.91, "pop", 0.0),
    (182.88, "thud", 0.0),
    (184.40, "tick", 0.0),
    (184.49, "tick", 0.0),
    (184.58, "tick", 0.0),
    (184.67, "tick", 0.0),
    (184.76, "tick", 0.0),
    (184.85, "tick", 0.0),
    (184.94, "tick", 0.0),
    (185.03, "tick", 0.0),
    (185.12, "tick", 0.0),
    (185.21, "tick", 0.0),
    (185.30, "tick", 0.0),
    (185.39, "tick", 0.0),
    (185.48, "tick", 0.0),
    (187.00, "pop", -0.3),
    (187.86, "pop", 0.3),
    (189.17, "pop", 0.0),
    (191.75, "jet", 0.0),
    (195.25, "whoosh", 0.0),
    (196.37, "pop", 0.0),
    (198.85, "slap", 0.0),
    (199.80, "pop", 0.0),
    (201.14, "scribble", 0.0),
    (203.76, "tick", 0.0),
    (203.85, "tick", 0.0),
    (203.94, "tick", 0.0),
    (204.03, "tick", 0.0),
    (204.12, "tick", 0.0),
    (204.21, "tick", 0.0),
    (204.30, "tick", 0.0),
    (204.39, "tick", 0.0),
    (204.48, "tick", 0.0),
    (204.57, "tick", 0.0),
    (204.66, "tick", 0.0),
    (205.13, "pop", 0.0),
    (208.49, "pop", 0.0),
    (211.11, "whoosh", 0),
    (211.22, "pop", 0),
    (213.65, "whoosh", 0),
    (214.99, "pop", 0),
    (215.92, "ding", 0),
    (217.65, "tick", 0),
    (217.74, "tick", 0),
    (217.83, "tick", 0),
    (217.92, "tick", 0),
    (218.01, "tick", 0),
    (218.10, "tick", 0),
    (218.19, "tick", 0),
    (218.28, "tick", 0),
    (218.37, "tick", 0),
    (218.46, "tick", 0),
    (218.55, "tick", 0),
    (218.64, "tick", 0),
    (218.73, "tick", 0),
    (218.82, "tick", 0),
    (218.91, "tick", 0),
    (219.00, "tick", 0),
    (219.64, "pop", 0),
    (221.69, "zap", 0.4),
    (222.35, "pop", 0),
    (225.31, "pop", 0),
    (226.21, "pop", 0),
    (227.35, "pop", 0),
    (228.78, "slap", 0),
    (230.28, "chaching", 0),
    (230.98, "pop", 0),
    (234.02, "whoosh", 0.0),
    (234.17, "slap", 0.0),
    (236.55, "boing", 0.0),
    (238.70, "pop", 0.0),
    (242.27, "pop", 0.0),
    (243.29, "pop", 0.0),
    (245.04, "whoosh", 0.0),
    (246.15, "drip", 0.0),
    (248.32, "scratch", 0.0),
    (249.69, "pop", 0.0),
    (252.13, "pop", -0.3),
    (253.37, "pop", 0.3),
    (254.10, "pop", 0.0),
    (255.18, "slap", 0.0),
    (258.57, "whoosh", 0),
    (258.76, "slap", 0),
    (259.70, "pop", 0),
    (263.13, "horn", 0),
    (263.67, "pop", -0.3),
    (266.35, "pop", 0.3),
    (267.70, "pop", 0),
    (268.39, "pop", -0.3),
    (269.20, "pop", -0.1),
    (270.51, "ding", 0),
    (272.69, "slap", 0),
    (276.42, "pop", 0),
    (277.62, "scratch", 0.3),
    (278.74, "slap", 0),
    (280.74, "pop", 0),
    (283.21, "chaching", 0),
    (285.51, "thud", 0),
    (290.21, "pop", 0.0),
    (293.39, "slap", 0.0),
    (294.76, "ding", -0.3),
    (296.08, "ding", -0.4),
    (297.71, "scribble", 0.3),
    (299.71, "pop", 0.0),
    (300.63, "pop", 0.0),
    (301.63, "pop", 0.0),
    (302.06, "slap", 0.0),
    (305.80, "whoosh", 0),
    (306.09, "slap", 0),
    (307.28, "pop", 0),
    (309.60, "pop", 0),
    (310.68, "ding", 0),
    (312.84, "whoosh", 0),
    (313.81, "pop", 0),
    (314.82, "tick", 0),
    (314.91, "tick", 0),
    (315.00, "tick", 0),
    (315.09, "tick", 0),
    (315.18, "tick", 0),
    (315.27, "tick", 0),
    (315.36, "tick", 0),
    (315.45, "tick", 0),
    (316.44, "ding", 0),
    (316.60, "tick", 0),
    (316.72, "tick", 0),
    (316.84, "tick", 0),
    (316.96, "tick", 0),
    (317.08, "tick", 0),
    (317.20, "tick", 0),
    (317.32, "tick", 0),
    (317.44, "tick", 0),
    (317.56, "tick", 0),
    (317.68, "tick", 0),
    (317.80, "tick", 0),
    (317.92, "tick", 0),
    (318.04, "tick", 0),
    (318.16, "tick", 0),
    (318.28, "tick", 0),
    (319.88, "pop", 0.4),
    (322.19, "pop", -0.3),
    (324.93, "scribble", -0.2),
    (325.64, "scribble", 0),
    (326.44, "scribble", 0.2),
    (327.95, "ding", 0),
    (331.29, "whoosh", 0.0),
    (331.52, "slap", 0.0),
    (332.58, "chaching", 0.0),
    (336.33, "drip", 0.0),
    (338.09, "pop", 0.0),
    (340.22, "pop", 0.0),
    (342.43, "whoosh", 0),
    (344.57, "pop", 0),
    (347.52, "slap", 0),
    (347.65, "thud", -0.3),
    (347.89, "thud", 0.3),
    (350.28, "whoosh", 0),
    (350.39, "slap", 0),
    (351.84, "pop", -0.4),
    (353.38, "pop", -0.1),
    (355.36, "pop", 0.1),
    (357.06, "pop", 0.4),
    (358.40, "pop", 0),
    (359.80, "harp", 0),
    (360.20, "pop", 0),
    (360.60, "pop", 0),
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
    name = "empty_long.mp4" if tl.vo else "empty_long_draft_no_voice.mp4"
    final = os.path.join(OUT, name)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", silent, "-i", wav, "-c:v", "libx264", "-crf", "23", "-preset", "slow",
                    "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", final], check=True)
    print("wrote", final, f"{os.path.getsize(final) / 1e6:.1f} MB in {time.time() - t0:.0f}s")


if __name__ == "__main__":
    main()
