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

BEATS = [(1, 0, 12.18), (2, 12.18, 20.81), (3, 20.81, 30.33), (4, 30.33, 38.08), (5, 38.08, 43.42), (6, 43.42, 58.16), (7, 58.16, 64.02), (8, 64.02, 76.1), (9, 76.1, 90.61), (10, 90.61, 99.71), (11, 99.71, 104.87), (12, 104.87, 117.73), (13, 117.73, 129.21), (14, 129.21, 140.69), (15, 140.69, 149.19), (16, 149.19, 154.81), (17, 154.81, 166.71), (18, 166.71, 174.19), (19, 174.19, 194.68), (20, 194.68, 205.12), (21, 205.12, 212.49), (22, 212.49, 217.76), (23, 217.76, 229.52), (24, 229.52, 244.32), (25, 244.32, 253.26), (26, 253.26, 273.6), (27, 273.6, 284.16), (28, 284.16, 291.46), (29, 291.46, 302.0), (30, 302.0, 314.78), (31, 314.78, 328.71), (32, 328.71, 340.04), (33, 340.04, 354.68), (34, 354.68, 371.69), (35, 371.69, 385.59)]   # last beat includes END_HOLD
ANCHORS = []            # storyboard built on the voiceover's own clock (incl. 1.3 s breathers)
VO_DELAY, VO_TAIL = 0.06, 1.1
END_HOLD = 6.0          # end card: question + subscribe + Mapheld seal

SFX_CUES = [
    (0.05, "whoosh", 0),
    (0.20, "rumble", 0),
    (1.44, "pop", 0),
    (1.75, "tick", 0),
    (2.10, "tick", 0),
    (2.50, "tick", 0),
    (2.95, "ding", 0),
    (3.82, "slap", 0),
    (4.98, "pop", 0),
    (6.40, "pop", 0),
    (7.77, "whoosh", 0),
    (9.66, "slap", 0),
    (9.80, "ding", 0),
    (12.18, "whoosh", 0),
    (12.60, "pop", 0),
    (12.78, "pop", 0),
    (12.96, "pop", 0),
    (13.14, "pop", 0),
    (13.32, "pop", 0),
    (14.73, "ding", 0),
    (17.46, "pop", 0),
    (18.90, "thud", 0),
    (20.81, "whoosh", 0),
    (23.86, "boing", 0),
    (25.36, "pop", 0),
    (26.37, "pop", 0),
    (27.59, "pop", 0),
    (28.75, "pop", 0),
    (30.44, "whoosh", 0),
    (30.60, "pop", 0),
    (30.75, "pop", 0),
    (30.90, "pop", 0),
    (31.01, "ding", 0),
    (31.05, "pop", 0),
    (31.20, "pop", 0),
    (34.35, "boing", 0),
    (35.98, "pop", 0),
    (38.08, "whoosh", 0),
    (38.40, "horn", 0),
    (38.70, "pop", 0),
    (38.85, "pop", 0),
    (43.42, "whoosh", 0),
    (43.50, "pop", 0),
    (44.23, "pop", 0),
    (49.68, "pop", 0),
    (50.45, "pop", 0),
    (51.12, "pop", 0),
    (55.19, "scribble", 0),
    (56.60, "ding", 0),
    (58.16, "whoosh", 0),
    (59.20, "slap", 0),
    (59.38, "slap", 0),
    (59.49, "tick", 0),
    (59.56, "slap", 0),
    (59.74, "slap", 0),
    (59.90, "tick", 0),
    (59.92, "slap", 0),
    (60.10, "slap", 0),
    (60.30, "tick", 0),
    (60.70, "tick", 0),
    (60.89, "ding", 0),
    (61.66, "ding", 0),
    (64.02, "whoosh", 0),
    (64.66, "slap", 0),
    (66.37, "pop", 0),
    (67.50, "pop", 0),
    (67.93, "pop", 0),
    (68.77, "pop", 0),
    (68.90, "pop", 0),
    (69.00, "pop", 0),
    (69.10, "pop", 0),
    (71.27, "whoosh", 0),
    (72.97, "pop", 0),
    (76.10, "whoosh", 0),
    (76.30, "rumble", 0),
    (78.28, "thud", 0),
    (79.45, "whoosh", 0),
    (81.24, "tick", 0),
    (81.60, "tick", 0),
    (82.00, "tick", 0),
    (82.24, "ding", 0),
    (85.34, "thud", 0),
    (88.52, "slap", 0),
    (88.60, "ding", 0),
    (90.61, "whoosh", 0),
    (91.63, "harp", 0),
    (94.34, "pop", 0),
    (94.50, "pop", 0),
    (97.34, "slap", 0),
    (97.40, "thud", 0),
    (99.71, "whoosh", 0),
    (100.00, "horn", 0),
    (100.30, "pop", 0),
    (100.45, "pop", 0),
    (104.87, "whoosh", 0),
    (105.00, "pop", 0),
    (105.65, "pop", 0),
    (106.64, "pop", 0),
    (108.04, "pop", 0),
    (111.69, "pop", 0),
    (111.89, "pop", 0),
    (112.09, "pop", 0),
    (112.29, "pop", 0),
    (112.78, "ding", 0),
    (117.73, "whoosh", 0),
    (117.94, "slap", 0),
    (119.40, "whoosh", 0),
    (122.52, "pop", 0),
    (123.72, "pop", 0),
    (125.54, "pop", 0),
    (126.57, "tick", 0),
    (126.90, "tick", 0),
    (127.20, "tick", 0),
    (127.57, "ding", 0),
    (129.21, "whoosh", 0),
    (129.47, "pop", 0),
    (130.24, "pop", 0),
    (132.87, "pop", 0),
    (133.33, "whoosh", 0),
    (134.37, "tick", 0),
    (134.80, "tick", 0),
    (135.20, "tick", 0),
    (135.60, "tick", 0),
    (136.69, "boing", 0),
    (137.23, "slap", 0),
    (137.30, "thud", 0),
    (138.22, "pop", 0),
    (140.69, "whoosh", 0),
    (141.30, "whoosh", 0),
    (143.27, "pop", 0),
    (144.21, "pop", 0),
    (145.00, "ding", 0),
    (146.21, "pop", 0),
    (149.19, "whoosh", 0),
    (149.50, "horn", 0),
    (149.80, "pop", 0),
    (149.95, "pop", 0),
    (154.81, "whoosh", 0),
    (154.92, "boing", 0),
    (155.93, "pop", 0),
    (161.52, "pop", 0),
    (162.87, "slap", 0),
    (163.27, "pop", 0),
    (164.12, "whoosh", 0),
    (164.86, "pop", 0),
    (166.71, "whoosh", 0),
    (167.83, "pop", 0),
    (170.25, "harp", 0),
    (172.01, "pop", 0),
    (174.19, "whoosh", 0),
    (175.90, "tick", 0),
    (176.30, "tick", 0),
    (176.70, "tick", 0),
    (177.10, "ding", 0),
    (177.47, "ding", 0),
    (179.59, "slap", 0),
    (180.79, "pop", 0),
    (183.17, "pop", 0),
    (183.63, "pop", 0),
    (186.00, "rumble", 0),
    (186.21, "pop", 0),
    (187.25, "pop", 0),
    (189.49, "pop", 0),
    (189.69, "pop", 0),
    (189.92, "scratch", 0),
    (190.12, "scratch", 0),
    (190.94, "whoosh", 0),
    (192.65, "slap", 0),
    (194.68, "whoosh", 0),
    (197.47, "thud", 0),
    (197.59, "pop", 0),
    (200.97, "pop", 0),
    (203.48, "boing", 0),
    (205.12, "whoosh", 0),
    (205.98, "pop", 0),
    (207.19, "ding", 0),
    (208.77, "pop", 0),
    (209.48, "chaching", 0),
    (210.24, "pop", 0),
    (212.49, "whoosh", 0),
    (212.80, "horn", 0),
    (213.10, "pop", 0),
    (213.25, "pop", 0),
    (213.57, "ding", 0),
    (217.76, "whoosh", 0),
    (217.97, "slap", 0),
    (219.04, "whoosh", 0),
    (220.00, "whoosh", 0),
    (221.52, "thud", 0),
    (222.56, "ding", 0),
    (225.22, "pop", 0),
    (226.17, "pop", 0),
    (229.52, "whoosh", 0),
    (231.72, "pop", 0),
    (232.81, "pop", 0),
    (233.16, "pop", 0),
    (234.30, "pop", 0),
    (237.31, "slap", 0),
    (237.40, "thud", 0),
    (238.80, "whoosh", 0),
    (240.55, "rumble", 0),
    (241.59, "thud", 0),
    (244.32, "whoosh", 0),
    (244.43, "pop", 0),
    (244.67, "pop", 0),
    (248.08, "tick", 0),
    (248.40, "tick", 0),
    (248.68, "ding", 0),
    (249.73, "tick", 0),
    (250.10, "tick", 0),
    (250.50, "tick", 0),
    (250.73, "ding", 0),
    (253.26, "whoosh", 0),
    (254.34, "pop", 0),
    (257.74, "pop", 0),
    (260.20, "tick", 0),
    (260.70, "tick", 0),
    (261.20, "tick", 0),
    (262.52, "zap", 0),
    (262.60, "whoosh", 0),
    (263.95, "thud", 0),
    (264.25, "slap", 0),
    (264.60, "thud", 0),
    (265.00, "slap", 0),
    (265.40, "thud", 0),
    (268.70, "tick", 0),
    (269.10, "tick", 0),
    (269.70, "ding", 0),
    (270.85, "ding", 0),
    (273.60, "whoosh", 0),
    (273.76, "slap", 0),
    (276.77, "thud", 0),
    (277.84, "scribble", 0),
    (282.15, "slap", 0),
    (282.30, "ding", 0),
    (284.16, "whoosh", 0),
    (284.50, "horn", 0),
    (284.80, "pop", 0),
    (284.95, "pop", 0),
    (291.46, "whoosh", 0),
    (291.60, "pop", 0),
    (292.77, "pop", 0),
    (293.38, "pop", 0),
    (296.33, "whoosh", 0),
    (298.03, "pop", 0),
    (299.25, "ding", 0),
    (302.00, "whoosh", 0),
    (302.19, "slap", 0),
    (306.27, "pop", 0),
    (308.57, "pop", 0),
    (311.80, "pop", 0),
    (312.51, "thud", 0),
    (314.78, "whoosh", 0),
    (319.17, "whoosh", 0),
    (320.90, "pop", 0),
    (322.05, "whoosh", 0),
    (322.60, "pop", 0),
    (325.29, "boing", 0),
    (326.47, "slap", 0),
    (326.60, "thud", 0),
    (328.71, "whoosh", 0),
    (329.37, "whoosh", 0),
    (330.43, "pop", 0),
    (330.97, "pop", 0),
    (331.55, "pop", 0),
    (333.00, "pop", 0),
    (333.79, "tick", 0),
    (334.20, "tick", 0),
    (334.60, "tick", 0),
    (334.99, "ding", 0),
    (335.63, "pop", 0),
    (336.14, "pop", 0),
    (336.73, "pop", 0),
    (337.92, "ding", 0),
    (340.04, "whoosh", 0),
    (340.30, "pop", 0),
    (341.86, "pop", 0),
    (342.80, "slap", 0),
    (344.27, "pop", 0),
    (345.67, "pop", 0),
    (345.77, "pop", 0),
    (345.87, "pop", 0),
    (345.97, "pop", 0),
    (346.07, "pop", 0),
    (346.95, "thud", 0),
    (352.25, "slap", 0),
    (352.40, "thud", 0),
    (354.68, "whoosh", 0),
    (354.79, "pop", 0),
    (356.97, "pop", 0),
    (358.40, "pop", 0),
    (359.84, "pop", 0),
    (361.27, "pop", 0),
    (362.68, "pop", 0),
    (366.10, "ding", 0),
    (371.69, "whoosh", 0),
    (371.80, "pop", 0),
    (372.29, "thud", 0),
    (374.50, "pop", 0),
    (376.67, "pop", 0),
    (376.77, "pop", 0),
    (376.87, "pop", 0),
    (376.97, "pop", 0),
    (377.07, "pop", 0),
    (377.65, "ding", 0),
    (378.70, "whoosh", 0),
    (378.80, "harp", 0),
    (379.40, "pop", 0),
    (379.60, "pop", 0),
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
    name = "generals_long.mp4" if tl.vo else "generals_long_draft_no_voice.mp4"
    final = os.path.join(OUT, name)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", silent, "-i", wav, "-c:v", "libx264", "-crf", "23", "-preset", "slow",
                    "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", final], check=True)
    print("wrote", final, f"{os.path.getsize(final) / 1e6:.1f} MB in {time.time() - t0:.0f}s")


if __name__ == "__main__":
    main()
