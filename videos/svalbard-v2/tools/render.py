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

BEATS = [(1, 0, 13.41), (2, 13.41, 22.06), (3, 22.06, 31.05), (4, 31.05, 42.82), (5, 42.82, 54.55), (6, 54.55, 67.41), (7, 67.41, 82.46), (8, 82.46, 91.75), (9, 91.75, 104.32), (10, 104.32, 115.82), (11, 115.82, 132.13), (12, 132.13, 148.64), (13, 148.64, 163.07), (14, 163.07, 178.25), (15, 178.25, 194.04), (16, 194.04, 199.82), (17, 199.82, 219.57), (18, 219.57, 236.48), (19, 236.48, 247.8), (20, 247.8, 262.98), (21, 262.98, 275.24), (22, 275.24, 293.19)]   # last beat includes END_HOLD
ANCHORS = []            # storyboard built on the voiceover's own clock (incl. 1.3 s breathers)
VO_DELAY, VO_TAIL = 0.06, 0.6
END_HOLD = 6.0          # end card: question + subscribe + Atlasly seal

SFX_CUES = [
    (0.10, "jet", 0),
    (0.87, "tick", 0),
    (0.96, "tick", 0),
    (1.05, "tick", 0),
    (1.14, "tick", 0),
    (1.23, "tick", 0),
    (1.32, "tick", 0),
    (1.41, "tick", 0),
    (1.50, "tick", 0),
    (1.59, "tick", 0),
    (1.68, "tick", 0),
    (1.77, "tick", 0),
    (1.87, "ding", 0),
    (2.00, "pop", 0),
    (2.60, "rumble", 0),
    (5.18, "pop", 0),
    (5.53, "pop", 0),
    (6.00, "slap", 0),
    (7.57, "slap", 0),
    (8.59, "horn", 0),
    (9.13, "pop", 0),
    (10.95, "pop", 0),
    (12.22, "ding", 0),
    (13.29, "whoosh", 0),
    (13.97, "pop", 0),
    (15.21, "pop", 0),
    (16.21, "pop", 0),
    (16.61, "tick", 0),
    (16.70, "tick", 0),
    (16.79, "tick", 0),
    (16.88, "tick", 0),
    (16.97, "tick", 0),
    (17.06, "tick", 0),
    (17.15, "tick", 0),
    (17.24, "tick", 0),
    (17.41, "ding", 0),
    (17.53, "pop", 0),
    (18.12, "pop", 0),
    (18.78, "pop", 0),
    (19.63, "boing", 0),
    (19.98, "pop", 0),
    (20.64, "slap", 0),
    (21.94, "whoosh", 0),
    (22.17, "pop", 0),
    (23.00, "tick", 0),
    (23.09, "tick", 0),
    (23.18, "tick", 0),
    (23.27, "tick", 0),
    (23.36, "tick", 0),
    (23.45, "tick", 0),
    (23.54, "tick", 0),
    (23.70, "ding", 0),
    (24.19, "pop", 0),
    (27.44, "boing", 0),
    (28.17, "pop", 0),
    (29.14, "boing", 0),
    (29.86, "pop", 0),
    (30.21, "pop", 0),
    (30.93, "whoosh", 0),
    (31.20, "pop", 0),
    (32.25, "pop", 0),
    (33.01, "pop", 0),
    (34.59, "thud", 0),
    (36.16, "pop", 0),
    (42.70, "whoosh", 0),
    (42.87, "drums", 0),
    (44.17, "slap", 0),
    (45.10, "pop", 0),
    (49.55, "pop", 0),
    (50.30, "pop", 0),
    (51.70, "pop", 0),
    (54.43, "whoosh", 0),
    (55.65, "slap", 0),
    (56.40, "boing", 0),
    (56.69, "pop", 0),
    (58.32, "pop", 0),
    (59.18, "pop", 0),
    (60.00, "slap", 0),
    (62.80, "scratch", 0),
    (63.54, "pop", 0),
    (63.86, "pop", 0),
    (65.42, "pop", 0),
    (67.29, "whoosh", 0),
    (68.04, "pop", 0),
    (68.65, "pop", 0),
    (69.45, "pop", 0),
    (70.30, "pop", 0),
    (71.13, "pop", 0),
    (71.88, "whoosh", 0),
    (72.00, "whoosh", 0),
    (72.41, "pop", 0),
    (72.95, "slap", 0),
    (74.08, "pop", 0),
    (74.73, "boing", 0),
    (75.07, "pop", 0),
    (76.10, "slap", 0),
    (77.24, "pop", 0),
    (78.58, "pop", 0),
    (82.34, "whoosh", 0),
    (84.00, "pop", 0),
    (85.68, "whoosh", 0),
    (85.80, "whoosh", 0),
    (86.02, "pop", 0),
    (86.42, "pop", 0),
    (86.60, "pop", 0),
    (88.07, "pop", 0),
    (91.63, "whoosh", 0),
    (92.12, "pop", 0),
    (93.40, "pop", 0),
    (93.90, "pop", 0),
    (96.13, "pop", 0),
    (96.41, "pop", 0),
    (96.80, "pop", 0),
    (97.66, "pop", 0),
    (98.32, "pop", 0),
    (99.79, "pop", 0),
    (101.23, "pop", 0),
    (102.28, "pop", 0),
    (104.20, "whoosh", 0),
    (105.93, "pop", 0),
    (106.92, "pop", 0),
    (108.45, "pop", 0),
    (110.08, "pop", 0),
    (110.67, "pop", 0),
    (111.60, "thud", 0),
    (111.80, "pop", 0),
    (113.90, "pop", 0),
    (115.70, "whoosh", 0),
    (115.95, "pop", 0),
    (116.59, "pop", 0),
    (117.59, "pop", 0),
    (118.05, "pop", 0),
    (119.04, "pop", 0),
    (119.28, "pop", 0),
    (120.33, "pop", 0),
    (120.63, "pop", 0),
    (121.59, "pop", 0),
    (122.94, "pop", 0),
    (123.58, "pop", 0),
    (125.12, "pop", 0),
    (125.25, "pop", 0),
    (126.26, "pop", 0),
    (128.34, "pop", 0),
    (129.93, "slap", 0),
    (132.01, "whoosh", 0),
    (132.18, "drums", 0),
    (132.31, "pop", 0),
    (133.99, "pop", 0),
    (134.55, "pop", 0),
    (136.40, "pop", 0),
    (137.79, "pop", 0),
    (138.23, "pop", 0),
    (139.41, "slap", 0),
    (139.88, "whoosh", 0),
    (140.22, "pop", 0),
    (140.35, "pop", 0),
    (142.63, "tick", 0),
    (142.72, "tick", 0),
    (142.81, "tick", 0),
    (142.90, "tick", 0),
    (142.99, "tick", 0),
    (143.08, "tick", 0),
    (143.23, "ding", 0),
    (144.02, "chaching", 0),
    (144.73, "whoosh", 0),
    (145.05, "pop", 0),
    (146.21, "pop", 0),
    (147.34, "pop", 0),
    (148.52, "whoosh", 0),
    (149.32, "pop", 0),
    (150.45, "boing", 0),
    (151.13, "pop", 0),
    (152.75, "pop", 0),
    (153.65, "pop", 0),
    (154.98, "slap", 0),
    (156.03, "pop", 0),
    (158.35, "pop", 0),
    (159.19, "pop", 0),
    (159.37, "pop", 0),
    (160.60, "pop", 0),
    (161.56, "pop", 0),
    (162.95, "whoosh", 0),
    (163.18, "pop", 0),
    (163.50, "pop", 0),
    (166.32, "pop", 0),
    (168.68, "whoosh", 0),
    (168.80, "whoosh", 0),
    (169.35, "pop", 0),
    (170.30, "pop", 0),
    (171.07, "boing", 0),
    (171.96, "pop", 0),
    (174.00, "pop", 0),
    (174.73, "pop", 0),
    (175.72, "pop", 0),
    (176.68, "slap", 0),
    (178.13, "whoosh", 0),
    (179.11, "pop", 0),
    (179.78, "whoosh", 0),
    (179.90, "whoosh", 0),
    (180.34, "pop", 0),
    (180.90, "pop", 0),
    (181.35, "pop", 0),
    (182.75, "slap", 0),
    (188.35, "pop", 0),
    (190.14, "pop", 0),
    (190.45, "pop", 0),
    (191.70, "pop", 0),
    (191.93, "pop", 0),
    (193.92, "whoosh", 0),
    (194.28, "boing", 0),
    (194.60, "boing", 0),
    (195.01, "whistle", 0),
    (195.77, "pop", 0),
    (196.40, "pop", 0),
    (196.68, "slap", 0),
    (199.70, "whoosh", 0),
    (199.87, "drums", 0),
    (200.05, "pop", 0),
    (202.24, "pop", 0),
    (204.62, "slap", 0),
    (206.30, "pop", 0),
    (207.64, "pop", 0),
    (208.89, "tick", 0),
    (208.98, "tick", 0),
    (209.07, "tick", 0),
    (209.16, "tick", 0),
    (209.25, "tick", 0),
    (209.34, "tick", 0),
    (209.43, "tick", 0),
    (209.52, "tick", 0),
    (209.69, "ding", 0),
    (211.09, "boing", 0),
    (212.03, "pop", 0),
    (213.21, "boing", 0),
    (213.75, "pop", 0),
    (214.41, "boing", 0),
    (215.43, "pop", 0),
    (215.95, "pop", 0),
    (216.08, "pop", 0),
    (217.58, "pop", 0),
    (219.45, "whoosh", 0),
    (219.77, "slap", 0),
    (220.50, "horn", 0),
    (221.42, "pop", 0),
    (223.20, "pop", 0),
    (224.39, "pop", 0),
    (226.05, "pop", 0),
    (227.79, "boing", 0),
    (228.20, "pop", 0),
    (228.48, "pop", 0),
    (228.60, "jet", 0),
    (230.36, "pop", 0),
    (232.14, "pop", 0),
    (232.82, "pop", 0),
    (233.90, "pop", 0),
    (236.36, "whoosh", 0),
    (236.59, "pop", 0),
    (237.96, "tick", 0),
    (238.05, "tick", 0),
    (238.14, "tick", 0),
    (238.23, "tick", 0),
    (238.32, "tick", 0),
    (238.41, "tick", 0),
    (238.50, "tick", 0),
    (238.59, "tick", 0),
    (238.68, "tick", 0),
    (238.77, "tick", 0),
    (238.86, "tick", 0),
    (238.95, "tick", 0),
    (239.04, "tick", 0),
    (239.13, "tick", 0),
    (239.22, "tick", 0),
    (239.31, "tick", 0),
    (239.40, "tick", 0),
    (239.49, "tick", 0),
    (239.58, "tick", 0),
    (239.67, "tick", 0),
    (239.76, "tick", 0),
    (239.85, "tick", 0),
    (239.94, "tick", 0),
    (240.03, "tick", 0),
    (240.12, "tick", 0),
    (240.21, "tick", 0),
    (240.30, "tick", 0),
    (240.39, "tick", 0),
    (240.48, "tick", 0),
    (240.57, "tick", 0),
    (240.66, "tick", 0),
    (240.75, "tick", 0),
    (240.84, "tick", 0),
    (240.93, "tick", 0),
    (241.02, "tick", 0),
    (241.16, "ding", 0),
    (242.01, "pop", 0),
    (243.12, "thud", 0),
    (244.35, "boing", 0),
    (244.55, "boing", 0),
    (244.97, "pop", 0),
    (245.80, "slap", 0),
    (247.68, "whoosh", 0),
    (247.91, "pop", 0),
    (250.03, "pop", 0),
    (250.90, "slap", 0),
    (252.02, "pop", 0),
    (252.38, "cuffs", 0),
    (252.87, "pop", 0),
    (253.76, "pop", 0),
    (254.05, "pop", 0),
    (255.08, "whoosh", 0),
    (255.20, "whoosh", 0),
    (256.73, "pop", 0),
    (257.77, "pop", 0),
    (258.50, "pop", 0),
    (259.26, "pop", 0),
    (260.03, "pop", 0),
    (260.82, "pop", 0),
    (261.55, "pop", 0),
    (262.86, "whoosh", 0),
    (263.40, "hammer", 0),
    (264.00, "pop", 0),
    (265.71, "pop", 0),
    (268.13, "pop", 0),
    (269.08, "pop", 0),
    (270.85, "pop", 0),
    (271.38, "scratch", 0),
    (272.98, "slap", 0),
    (275.12, "whoosh", 0),
    (275.35, "pop", 0),
    (277.68, "whoosh", 0),
    (277.80, "whoosh", 0),
    (278.00, "pop", 0),
    (279.18, "pop", 0),
    (279.83, "boing", 0),
    (280.34, "pop", 0),
    (283.14, "pop", 0),
    (284.15, "slap", 0),
    (286.70, "whoosh", 0),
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
    name = "svalbard_v2.mp4" if tl.vo else "svalbard_v2_draft_no_voice.mp4"
    final = os.path.join(OUT, name)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", silent, "-i", wav, "-c:v", "libx264", "-crf", "23", "-preset", "slow",
                    "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", final], check=True)
    print("wrote", final, f"{os.path.getsize(final) / 1e6:.1f} MB in {time.time() - t0:.0f}s")


if __name__ == "__main__":
    main()
