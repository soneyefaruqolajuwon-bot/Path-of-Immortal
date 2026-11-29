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

BEATS = [(1, 0, 8.53), (2, 8.53, 19.22), (3, 19.22, 34.51), (4, 34.51, 47.45), (5, 47.45, 53.47), (6, 53.47, 65.45), (7, 65.45, 73.48), (8, 73.48, 89.74), (9, 89.74, 96.98), (10, 96.98, 112.3), (11, 112.3, 126.42), (12, 126.42, 134.42), (13, 134.42, 151.28), (14, 151.28, 167.15), (15, 167.15, 175.26), (16, 175.26, 191.7), (17, 191.7, 202.42), (18, 202.42, 219.75), (19, 219.75, 228.43), (20, 228.43, 242.5), (21, 242.5, 253.64), (22, 253.64, 259.47), (23, 259.47, 274.05)]   # last beat includes END_HOLD
ANCHORS = []            # storyboard built on the voiceover's own clock (incl. 1.3 s breathers)
VO_DELAY, VO_TAIL = 0.06, 1.1
END_HOLD = 6.0          # end card: question + subscribe + Mapheld seal

SFX_CUES = [
    (0.05, "whoosh", 0),
    (3.67, "pop", 0),
    (3.67, "tick", 0),
    (3.76, "tick", 0),
    (3.85, "tick", 0),
    (3.94, "tick", 0),
    (4.03, "tick", 0),
    (4.12, "tick", 0),
    (4.21, "tick", 0),
    (4.30, "tick", 0),
    (4.39, "tick", 0),
    (4.48, "tick", 0),
    (4.57, "tick", 0),
    (4.66, "tick", 0),
    (4.91, "pop", -0.4),
    (5.81, "pop", 0.4),
    (9.00, "zap", 0),
    (9.05, "tick", 0),
    (9.14, "tick", 0),
    (9.23, "tick", 0),
    (9.32, "tick", 0),
    (9.41, "tick", 0),
    (9.50, "tick", 0),
    (9.59, "tick", 0),
    (9.68, "tick", 0),
    (9.77, "tick", 0),
    (9.86, "tick", 0),
    (9.95, "tick", 0),
    (10.77, "slap", 0),
    (12.30, "whoosh", 0),
    (12.63, "tick", 0),
    (12.72, "tick", 0),
    (12.81, "tick", 0),
    (12.90, "tick", 0),
    (12.99, "tick", 0),
    (13.08, "tick", 0),
    (13.17, "tick", 0),
    (13.26, "tick", 0),
    (13.35, "tick", 0),
    (13.44, "tick", 0),
    (13.53, "tick", 0),
    (13.62, "tick", 0),
    (13.71, "tick", 0),
    (13.80, "tick", 0),
    (13.89, "tick", 0),
    (15.40, "ding", 0),
    (16.42, "whoosh", 0),
    (17.10, "pop", 0),
    (19.22, "whoosh", 0),
    (21.00, "zap", 0),
    (25.35, "pop", -0.4),
    (26.02, "pop", 0.3),
    (26.85, "pop", 0),
    (29.19, "slap", 0),
    (30.81, "thud", 0.3),
    (31.31, "thud", -0.3),
    (31.99, "thud", 0.2),
    (32.81, "thud", -0.4),
    (34.50, "whoosh", 0),
    (37.13, "scribble", 0),
    (38.30, "pop", 0),
    (39.63, "pop", 0),
    (42.07, "pop", -0.3),
    (42.90, "thud", -0.3),
    (43.43, "ding", 0),
    (47.45, "whoosh", 0),
    (47.60, "slap", 0),
    (49.24, "pop", 0),
    (49.57, "zap", 0),
    (53.47, "whoosh", 0),
    (54.67, "pop", 0),
    (57.58, "slap", 0),
    (58.73, "ding", 0),
    (61.13, "pop", 0),
    (62.88, "pop", 0),
    (65.45, "whoosh", 0),
    (65.90, "ding", 0),
    (68.00, "whoosh", 0),
    (69.53, "pop", -0.3),
    (70.55, "pop", 0.3),
    (73.48, "whoosh", 0),
    (75.11, "slap", 0),
    (76.13, "scratch", 0),
    (76.96, "thud", 0.3),
    (78.13, "pop", 0),
    (79.73, "whoosh", 0),
    (81.30, "pop", 0),
    (83.66, "tick", 0),
    (83.76, "tick", 0),
    (83.86, "tick", 0),
    (83.96, "tick", 0),
    (84.06, "tick", 0),
    (84.16, "tick", 0),
    (84.26, "tick", 0),
    (84.36, "tick", 0),
    (84.46, "tick", 0),
    (84.56, "tick", 0),
    (85.32, "slap", 0),
    (86.84, "pop", 0),
    (89.74, "whoosh", 0),
    (89.90, "slap", 0),
    (91.99, "pop", 0),
    (97.61, "zap", 0),
    (98.72, "zap", 0),
    (100.40, "whoosh", 0),
    (101.37, "pop", 0),
    (103.40, "pop", 0),
    (105.81, "whoosh", 0),
    (106.22, "pop", -0.2),
    (106.91, "pop", 0.2),
    (107.89, "pop", -0.4),
    (109.28, "pop", 0.4),
    (112.30, "whoosh", 0),
    (113.40, "slap", 0),
    (115.97, "whoosh", 0),
    (117.72, "slap", 0),
    (119.64, "pop", 0),
    (121.51, "pop", 0),
    (122.88, "pop", 0),
    (126.42, "whoosh", 0),
    (126.60, "slap", 0),
    (128.64, "pop", 0),
    (134.60, "thud", 0),
    (136.12, "tick", 0),
    (136.21, "tick", 0),
    (136.30, "tick", 0),
    (136.39, "tick", 0),
    (136.48, "tick", 0),
    (136.57, "tick", 0),
    (136.66, "tick", 0),
    (136.75, "tick", 0),
    (136.84, "tick", 0),
    (136.93, "tick", 0),
    (137.02, "tick", 0),
    (137.11, "tick", 0),
    (137.20, "tick", 0),
    (138.72, "pop", -0.3),
    (139.58, "pop", 0.3),
    (140.89, "pop", 0),
    (143.47, "jet", 0),
    (146.04, "whoosh", 0),
    (147.26, "thud", 0),
    (151.28, "whoosh", 0),
    (152.40, "pop", 0),
    (154.88, "slap", 0),
    (155.83, "pop", 0),
    (157.17, "scribble", 0),
    (159.79, "tick", 0),
    (159.88, "tick", 0),
    (159.97, "tick", 0),
    (160.06, "tick", 0),
    (160.15, "tick", 0),
    (160.24, "tick", 0),
    (160.33, "tick", 0),
    (160.42, "tick", 0),
    (160.51, "tick", 0),
    (160.60, "tick", 0),
    (160.69, "tick", 0),
    (161.16, "pop", 0),
    (164.52, "pop", 0),
    (167.15, "whoosh", 0),
    (167.30, "slap", 0),
    (169.68, "boing", 0),
    (171.83, "pop", 0),
    (175.40, "pop", 0),
    (176.42, "pop", 0),
    (178.17, "whoosh", 0),
    (179.28, "drip", 0),
    (181.45, "scratch", 0),
    (182.82, "pop", 0),
    (185.26, "pop", -0.3),
    (186.50, "pop", 0.3),
    (187.23, "pop", 0),
    (188.31, "slap", 0),
    (191.70, "whoosh", 0),
    (191.90, "ding", 0),
    (192.83, "pop", 0),
    (194.73, "scribble", 0),
    (195.26, "pop", 0),
    (198.13, "pop", 0),
    (198.63, "pop", 0),
    (199.13, "pop", 0),
    (200.29, "slap", 0),
    (202.42, "whoosh", 0),
    (204.16, "pop", 0),
    (207.34, "slap", 0),
    (208.71, "ding", -0.3),
    (210.03, "ding", -0.4),
    (211.66, "scribble", 0.3),
    (213.66, "pop", 0),
    (214.58, "pop", 0),
    (215.58, "pop", 0),
    (216.01, "slap", 0),
    (219.75, "whoosh", 0),
    (220.57, "slap", 0),
    (221.40, "thud", 0),
    (223.53, "scratch", 0),
    (226.33, "zap", 0),
    (226.40, "rumble", 0),
    (228.43, "whoosh", 0),
    (232.71, "pop", -0.3),
    (233.24, "pop", -0.2),
    (233.98, "pop", 0.3),
    (234.64, "whoosh", 0),
    (236.54, "horn", 0),
    (242.50, "whoosh", 0),
    (242.73, "slap", 0),
    (243.79, "chaching", 0),
    (247.54, "drip", 0),
    (249.30, "pop", 0),
    (251.43, "pop", 0),
    (253.64, "whoosh", 0),
    (256.35, "ding", 0),
    (259.47, "whoosh", 0),
    (262.60, "pop", -0.4),
    (263.21, "pop", -0.1),
    (263.93, "pop", 0.1),
    (264.83, "pop", 0.4),
    (265.90, "pop", 0),
    (268.05, "whoosh", 0),
    (268.10, "harp", 0),
    (268.70, "pop", 0),
    (269.10, "pop", 0),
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
