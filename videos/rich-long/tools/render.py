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

BEATS = [(1, 0, 11.89), (2, 11.89, 19.32), (3, 19.32, 25.75), (4, 25.75, 33.83), (5, 33.83, 42.43), (6, 42.43, 54.43), (7, 54.43, 66.69), (8, 66.69, 79.42), (9, 79.42, 92.48), (10, 92.48, 105.63), (11, 105.63, 115.38), (12, 115.38, 129.81), (13, 129.81, 139.22), (14, 139.22, 151.66), (15, 151.66, 162.93), (16, 162.93, 175.05), (17, 175.05, 180.15), (18, 180.15, 192.44), (19, 192.44, 198.38), (20, 198.38, 215.31), (21, 215.31, 221.01), (22, 221.01, 225.77), (23, 225.77, 238.21), (24, 238.21, 251.67), (25, 251.67, 269.23), (26, 269.23, 283.69), (27, 283.69, 294.33), (28, 294.33, 307.97), (29, 307.97, 322.2)]   # last beat includes END_HOLD
ANCHORS = []            # storyboard built on the voiceover's own clock (incl. 1.3 s breathers)
VO_DELAY, VO_TAIL = 0.06, 0.6
END_HOLD = 6.0          # end card: question + subscribe + Atlasly seal

SFX_CUES = [
    (0.64, "slap", 0),
    (2.30, "pop", 0),
    (4.10, "pop", 0),
    (6.24, "boing", 0),
    (7.13, "pop", 0),
    (8.59, "horn", 0),
    (9.54, "pop", 0),
    (11.77, "whoosh", 0),
    (12.42, "horn", 0),
    (13.88, "tick", 0),
    (13.97, "tick", 0),
    (14.06, "tick", 0),
    (14.15, "tick", 0),
    (14.24, "tick", 0),
    (14.33, "tick", 0),
    (14.42, "tick", 0),
    (14.51, "tick", 0),
    (14.60, "tick", 0),
    (14.69, "tick", 0),
    (14.78, "tick", 0),
    (14.87, "tick", 0),
    (14.96, "tick", 0),
    (15.05, "tick", 0),
    (15.14, "tick", 0),
    (15.23, "tick", 0),
    (15.32, "tick", 0),
    (15.41, "tick", 0),
    (15.50, "tick", 0),
    (15.59, "tick", 0),
    (15.68, "tick", 0),
    (15.77, "tick", 0),
    (15.86, "tick", 0),
    (15.95, "tick", 0),
    (16.04, "tick", 0),
    (16.13, "tick", 0),
    (16.22, "tick", 0),
    (16.31, "tick", 0),
    (16.40, "tick", 0),
    (16.49, "tick", 0),
    (16.58, "tick", 0),
    (16.67, "tick", 0),
    (16.76, "tick", 0),
    (16.85, "tick", 0),
    (16.94, "tick", 0),
    (17.03, "tick", 0),
    (17.12, "tick", 0),
    (17.28, "ding", 0),
    (18.10, "pop", 0),
    (19.20, "whoosh", 0),
    (22.03, "tick", 0),
    (22.12, "tick", 0),
    (22.21, "tick", 0),
    (22.30, "tick", 0),
    (22.39, "tick", 0),
    (22.48, "tick", 0),
    (22.57, "tick", 0),
    (22.73, "ding", 0),
    (23.19, "pop", 0),
    (24.44, "pop", 0),
    (25.63, "whoosh", 0),
    (26.87, "pop", 0),
    (27.97, "pop", 0),
    (28.26, "pop", 0),
    (29.10, "pop", 0),
    (29.65, "pop", 0),
    (30.24, "tick", 0),
    (30.33, "tick", 0),
    (30.42, "tick", 0),
    (30.51, "tick", 0),
    (30.60, "tick", 0),
    (30.69, "tick", 0),
    (30.78, "tick", 0),
    (30.87, "tick", 0),
    (31.04, "ding", 0),
    (31.24, "boing", 0),
    (31.58, "pop", 0),
    (32.40, "slap", 0),
    (33.71, "whoosh", 0),
    (33.94, "pop", 0),
    (34.86, "tick", 0),
    (34.95, "tick", 0),
    (35.04, "tick", 0),
    (35.13, "tick", 0),
    (35.22, "tick", 0),
    (35.31, "tick", 0),
    (35.40, "tick", 0),
    (35.49, "tick", 0),
    (35.66, "ding", 0),
    (35.89, "pop", 0),
    (39.08, "boing", 0),
    (39.67, "pop", 0),
    (40.57, "boing", 0),
    (41.06, "pop", 0),
    (41.42, "pop", 0),
    (42.31, "whoosh", 0),
    (42.60, "pop", 0),
    (45.09, "slap", 0),
    (47.07, "pop", 0),
    (48.62, "jet", 0),
    (53.19, "pop", 0),
    (54.31, "whoosh", 0),
    (54.48, "drums", 0),
    (54.60, "pop", 0),
    (59.00, "pop", 0),
    (61.63, "pop", 0),
    (64.11, "pop", 0),
    (64.80, "pop", 0),
    (66.57, "whoosh", 0),
    (67.95, "pop", 0),
    (68.98, "pop", 0),
    (69.30, "pop", 0),
    (69.71, "pop", 0),
    (72.19, "pop", 0),
    (72.54, "pop", 0),
    (73.55, "slap", 0),
    (76.90, "pop", 0),
    (77.20, "pop", 0),
    (79.30, "whoosh", 0),
    (79.47, "drums", 0),
    (79.60, "jet", 0),
    (81.04, "pop", 0),
    (81.76, "pop", 0),
    (83.34, "tick", 0),
    (83.43, "tick", 0),
    (83.52, "tick", 0),
    (83.61, "tick", 0),
    (83.70, "tick", 0),
    (83.79, "tick", 0),
    (83.94, "ding", 0),
    (84.89, "pop", 0),
    (86.43, "pop", 0),
    (87.05, "pop", 0),
    (88.40, "thud", 0),
    (88.72, "pop", 0),
    (90.53, "pop", 0),
    (92.36, "whoosh", 0),
    (92.60, "pop", 0),
    (97.94, "slap", 0),
    (100.68, "pop", 0),
    (101.34, "pop", 0),
    (104.30, "pop", 0),
    (105.51, "whoosh", 0),
    (107.71, "slap", 0),
    (108.47, "boing", 0),
    (108.76, "pop", 0),
    (110.39, "pop", 0),
    (111.22, "pop", 0),
    (112.02, "slap", 0),
    (113.19, "pop", 0),
    (114.10, "pop", 0),
    (115.26, "whoosh", 0),
    (115.70, "cannon", 0),
    (116.60, "pop", 0),
    (116.79, "pop", 0),
    (117.50, "pop", 0),
    (118.88, "whoosh", 0),
    (119.21, "slap", 0),
    (120.02, "pop", 0),
    (120.84, "pop", 0),
    (121.46, "boing", 0),
    (121.82, "pop", 0),
    (122.88, "slap", 0),
    (124.07, "pop", 0),
    (125.46, "pop", 0),
    (129.69, "whoosh", 0),
    (130.00, "pop", 0),
    (133.03, "pop", 0),
    (135.47, "tick", 0),
    (135.56, "tick", 0),
    (135.65, "tick", 0),
    (135.74, "tick", 0),
    (135.83, "tick", 0),
    (135.92, "tick", 0),
    (136.07, "ding", 0),
    (137.94, "chaching", 0),
    (139.10, "whoosh", 0),
    (139.33, "pop", 0),
    (141.10, "pop", 0),
    (142.21, "pop", 0),
    (143.66, "pop", 0),
    (144.65, "pop", 0),
    (146.69, "pop", 0),
    (147.98, "pop", 0),
    (148.26, "pop", 0),
    (148.84, "pop", 0),
    (149.48, "pop", 0),
    (150.04, "pop", 0),
    (150.44, "pop", 0),
    (151.54, "whoosh", 0),
    (152.30, "pop", 0),
    (154.69, "boing", 0),
    (155.40, "pop", 0),
    (157.00, "pop", 0),
    (158.84, "pop", 0),
    (161.44, "slap", 0),
    (162.81, "whoosh", 0),
    (163.10, "pop", 0),
    (165.83, "pop", 0),
    (166.43, "whoosh", 0),
    (166.63, "pop", 0),
    (168.08, "whoosh", 0),
    (168.27, "pop", 0),
    (169.24, "tick", 0),
    (169.33, "tick", 0),
    (169.42, "tick", 0),
    (169.51, "tick", 0),
    (169.60, "tick", 0),
    (169.69, "tick", 0),
    (169.78, "tick", 0),
    (169.87, "tick", 0),
    (169.96, "tick", 0),
    (170.14, "ding", 0),
    (170.40, "pop", 0),
    (172.43, "pop", 0),
    (174.00, "rumble", 0),
    (174.93, "whoosh", 0),
    (175.23, "pop", 0),
    (176.48, "pop", 0),
    (178.87, "pop", 0),
    (179.04, "slap", 0),
    (180.03, "whoosh", 0),
    (180.20, "drums", 0),
    (180.50, "pop", 0),
    (182.14, "pop", 0),
    (184.78, "whoosh", 0),
    (185.00, "pop", 0),
    (186.52, "pop", 0),
    (187.40, "boing", 0),
    (188.12, "pop", 0),
    (190.10, "pop", 0),
    (190.50, "pop", 0),
    (192.32, "whoosh", 0),
    (193.55, "pop", 0),
    (194.93, "pop", 0),
    (196.30, "scratch", 0),
    (196.81, "slap", 0),
    (198.26, "whoosh", 0),
    (200.08, "pop", 0),
    (200.78, "whoosh", 0),
    (201.43, "pop", 0),
    (201.97, "pop", 0),
    (203.80, "slap", 0),
    (205.20, "whistle", 0),
    (210.18, "pop", 0),
    (213.73, "slap", 0),
    (213.90, "whoosh", 0),
    (215.19, "whoosh", 0),
    (215.53, "boing", 0),
    (215.89, "pop", 0),
    (216.38, "boing", 0),
    (216.92, "pop", 0),
    (217.54, "pop", 0),
    (218.42, "slap", 0),
    (220.89, "whoosh", 0),
    (221.06, "drums", 0),
    (221.27, "pop", 0),
    (224.47, "horn", 0),
    (225.65, "whoosh", 0),
    (225.95, "pop", 0),
    (230.89, "pop", 0),
    (232.60, "slap", 0),
    (234.27, "tick", 0),
    (234.36, "tick", 0),
    (234.45, "tick", 0),
    (234.54, "tick", 0),
    (234.63, "tick", 0),
    (234.72, "tick", 0),
    (234.81, "tick", 0),
    (234.90, "tick", 0),
    (235.07, "ding", 0),
    (235.87, "boing", 0),
    (236.50, "pop", 0),
    (238.09, "whoosh", 0),
    (238.32, "boing", 0),
    (239.30, "pop", 0),
    (244.98, "boing", 0),
    (245.52, "pop", 0),
    (246.03, "boing", 0),
    (247.04, "pop", 0),
    (247.60, "pop", 0),
    (248.42, "pop", 0),
    (249.80, "pop", 0),
    (251.55, "whoosh", 0),
    (254.63, "slap", 0),
    (255.93, "boing", 0),
    (256.68, "pop", 0),
    (257.30, "pop", 0),
    (260.44, "horn", 0),
    (261.10, "tick", 0),
    (261.19, "tick", 0),
    (261.28, "tick", 0),
    (261.37, "tick", 0),
    (261.46, "tick", 0),
    (261.55, "tick", 0),
    (261.70, "ding", 0),
    (262.44, "pop", 0),
    (263.50, "slap", 0),
    (264.68, "boing", 0),
    (264.87, "boing", 0),
    (265.68, "pop", 0),
    (266.74, "slap", 0),
    (269.11, "whoosh", 0),
    (270.43, "pop", 0),
    (271.59, "slap", 0),
    (272.55, "pop", 0),
    (272.91, "cuffs", 0),
    (273.39, "pop", 0),
    (273.73, "pop", 0),
    (274.61, "pop", 0),
    (274.89, "pop", 0),
    (275.88, "whoosh", 0),
    (277.59, "hammer", 0),
    (277.80, "pop", 0),
    (279.28, "pop", 0),
    (280.31, "pop", 0),
    (280.50, "pop", 0),
    (281.10, "pop", 0),
    (281.74, "pop", 0),
    (282.34, "pop", 0),
    (283.57, "whoosh", 0),
    (285.30, "pop", 0),
    (287.42, "pop", 0),
    (289.36, "pop", 0),
    (290.10, "pop", 0),
    (290.87, "hammer", 0),
    (292.17, "slap", 0),
    (294.21, "whoosh", 0),
    (294.99, "pop", 0),
    (296.99, "pop", 0),
    (297.55, "pop", 0),
    (298.25, "pop", 0),
    (305.39, "pop", 0),
    (307.85, "whoosh", 0),
    (308.10, "pop", 0),
    (309.19, "pop", 0),
    (309.80, "boing", 0),
    (310.24, "pop", 0),
    (312.75, "harp", 0),
    (314.65, "slap", 0),
    (316.30, "whoosh", 0),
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
    name = "svalbard_long.mp4" if tl.vo else "svalbard_long_draft_no_voice.mp4"
    final = os.path.join(OUT, name)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", silent, "-i", wav, "-c:v", "libx264", "-crf", "23", "-preset", "slow",
                    "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", final], check=True)
    print("wrote", final, f"{os.path.getsize(final) / 1e6:.1f} MB in {time.time() - t0:.0f}s")


if __name__ == "__main__":
    main()
