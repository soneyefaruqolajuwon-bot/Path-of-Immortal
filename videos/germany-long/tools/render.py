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

BEATS = [(1, 0, 13.25), (2, 13.25, 29.17), (3, 29.17, 44.34), (4, 44.34, 59.63), (5, 59.63, 63.69), (6, 63.69, 86.74), (7, 86.74, 95.45), (8, 95.45, 99.35), (9, 99.35, 118.98), (10, 118.98, 133.51), (11, 133.51, 155.62), (12, 155.62, 175.96), (13, 175.96, 181.48), (14, 181.48, 199.54), (15, 199.54, 208.72), (16, 208.72, 220.67), (17, 220.67, 237.48), (18, 237.48, 251.33), (19, 251.33, 255.39), (20, 255.39, 274.89), (21, 274.89, 286.39), (22, 286.39, 302.55), (23, 302.55, 323.8), (24, 323.8, 336.61), (25, 336.61, 353.94), (26, 353.94, 368.58), (27, 368.58, 379.05)]   # last beat includes END_HOLD
ANCHORS = []            # storyboard built on the voiceover's own clock (incl. 1.3 s breathers)
VO_DELAY, VO_TAIL = 0.06, 1.1
END_HOLD = 6.0          # end card: question + subscribe + Mapheld seal

SFX_CUES = [
    (271.05, "pop", 0.5),
    (0.05, "whoosh", 0),
    (0.40, "scribble", 0),
    (0.83, "pop", -0.5),
    (1.85, "ding", -0.4),
    (3.37, "pop", -0.3),
    (4.62, "ding", 0),
    (6.16, "pop", 0.5),
    (8.29, "boing", 0.4),
    (9.47, "ding", 0.4),
    (10.86, "slap", 0),
    (11.00, "harp", 0),
    (13.30, "whoosh", 0),
    (14.91, "rumble", 0),
    (16.61, "pop", 0),
    (18.00, "tick", 0),
    (18.10, "tick", 0),
    (18.20, "tick", 0),
    (18.30, "tick", 0),
    (18.40, "tick", 0),
    (18.50, "tick", 0),
    (18.60, "tick", 0),
    (18.70, "tick", 0),
    (18.80, "tick", 0),
    (18.90, "tick", 0),
    (19.00, "ding", 0),
    (19.33, "pop", -0.5),
    (19.91, "pop", -0.5),
    (20.51, "pop", -0.5),
    (21.22, "pop", -0.5),
    (22.14, "pop", 0.6),
    (22.90, "ding", 0.6),
    (24.42, "pop", 0),
    (25.83, "pop", 0),
    (27.27, "pop", 0),
    (29.30, "whoosh", 0),
    (30.00, "scribble", 0),
    (30.82, "pop", 0),
    (34.18, "tick", 0),
    (34.28, "tick", 0),
    (34.38, "tick", 0),
    (34.48, "tick", 0),
    (34.58, "tick", 0),
    (34.68, "tick", 0),
    (34.78, "tick", 0),
    (34.88, "tick", 0),
    (34.98, "tick", 0),
    (35.08, "tick", 0),
    (35.20, "chaching", 0),
    (35.90, "whoosh", 0),
    (36.82, "pop", 0),
    (37.30, "pop", 0),
    (37.54, "pop", 0),
    (37.78, "pop", 0),
    (38.02, "pop", 0),
    (38.26, "pop", 0),
    (39.62, "pop", 0),
    (42.20, "pop", 0),
    (42.60, "scratch", 0),
    (44.85, "tick", 0),
    (44.96, "tick", 0),
    (45.07, "tick", 0),
    (45.18, "tick", 0),
    (45.29, "tick", 0),
    (45.40, "tick", 0),
    (45.51, "tick", 0),
    (45.62, "tick", 0),
    (45.73, "tick", 0),
    (45.84, "tick", 0),
    (45.90, "harp", 0),
    (47.15, "pop", 0),
    (49.14, "slap", 0),
    (49.20, "pop", 0),
    (49.32, "pop", 0),
    (49.44, "pop", 0),
    (49.56, "pop", 0),
    (52.87, "rumble", 0),
    (53.20, "pop", 0),
    (53.38, "pop", 0),
    (53.56, "pop", 0),
    (53.74, "pop", 0),
    (54.42, "pop", 0),
    (57.09, "slap", 0),
    (57.10, "ding", 0),
    (59.60, "whoosh", 0),
    (59.74, "thud", 0),
    (60.00, "ding", 0),
    (63.65, "whoosh", 0),
    (63.88, "slap", 0),
    (64.82, "pop", -0.6),
    (65.30, "pop", 0),
    (65.30, "rumble", 0),
    (65.42, "pop", 0),
    (65.54, "pop", 0),
    (65.66, "pop", 0),
    (65.78, "pop", 0),
    (65.90, "pop", 0),
    (67.21, "pop", 0),
    (68.91, "slap", 0),
    (69.68, "pop", 0),
    (71.50, "pop", 0),
    (72.58, "zap", 0),
    (73.01, "clink", 0),
    (73.40, "clink", 0),
    (73.70, "thud", 0),
    (74.76, "whoosh", 0),
    (75.34, "pop", 0),
    (76.20, "whoosh", 0),
    (76.60, "pop", 0),
    (78.15, "ding", 0),
    (80.03, "pop", 0),
    (80.74, "pop", 0),
    (82.17, "pop", -0.5),
    (82.84, "scratch", 0),
    (83.60, "thud", 0),
    (83.80, "thud", 0),
    (84.61, "whoosh", 0),
    (84.70, "slap", 0),
    (86.60, "whoosh", 0),
    (87.19, "slap", 0),
    (88.33, "pop", 0),
    (90.09, "pop", 0),
    (90.15, "tick", 0),
    (90.25, "tick", 0),
    (90.35, "tick", 0),
    (90.45, "tick", 0),
    (90.55, "tick", 0),
    (90.65, "tick", 0),
    (90.75, "tick", 0),
    (90.85, "tick", 0),
    (92.44, "rumble", 0),
    (93.11, "slap", 0),
    (93.20, "horn", 0),
    (95.45, "whoosh", 0),
    (95.56, "thud", 0),
    (95.80, "ding", 0),
    (99.30, "whoosh", 0),
    (100.39, "pop", 0.2),
    (101.46, "pop", -0.3),
    (102.58, "pop", 0),
    (105.04, "pop", 0.6),
    (105.81, "pop", 0.6),
    (106.66, "pop", 0.6),
    (106.85, "boing", 0),
    (107.10, "boing", 0),
    (107.30, "ding", 0),
    (108.64, "zap", 0),
    (110.00, "whoosh", 0),
    (110.04, "pop", 0),
    (112.04, "thud", 0),
    (112.44, "thud", 0),
    (112.84, "thud", 0),
    (113.24, "thud", 0),
    (113.40, "pop", 0),
    (113.75, "pop", 0),
    (114.10, "pop", 0),
    (114.45, "pop", 0),
    (115.57, "pop", 0),
    (116.25, "pop", 0),
    (117.01, "pop", 0),
    (119.00, "whoosh", 0),
    (119.20, "pop", 0),
    (121.74, "scribble", 0),
    (124.17, "slap", 0),
    (125.03, "slap", 0),
    (125.97, "pop", 0),
    (127.73, "pop", 0.3),
    (128.30, "boing", 0),
    (130.11, "slap", 0),
    (133.50, "whoosh", 0),
    (133.74, "slap", 0),
    (136.44, "clink", 0),
    (137.09, "whoosh", 0),
    (138.52, "whoosh", 0),
    (138.97, "whoosh", 0),
    (139.69, "whoosh", 0),
    (140.40, "rumble", 0),
    (141.38, "horn", 0),
    (142.72, "tick", 0),
    (142.83, "tick", 0),
    (142.94, "tick", 0),
    (143.05, "tick", 0),
    (143.16, "tick", 0),
    (143.27, "tick", 0),
    (143.38, "tick", 0),
    (143.49, "tick", 0),
    (143.60, "tick", 0),
    (143.71, "tick", 0),
    (144.78, "pop", 0),
    (147.02, "boing", -0.5),
    (147.46, "slap", 0),
    (149.88, "thud", 0),
    (150.79, "whoosh", 0),
    (153.55, "ding", 0),
    (155.73, "pop", 0),
    (158.15, "slap", 0),
    (158.80, "whoosh", 0),
    (158.94, "pop", 0),
    (159.99, "pop", 0),
    (160.14, "pop", 0),
    (160.29, "pop", 0),
    (160.44, "pop", 0),
    (160.60, "scribble", 0),
    (161.84, "pop", 0),
    (164.41, "pop", 0),
    (164.51, "pop", 0),
    (164.61, "pop", 0),
    (164.71, "pop", 0),
    (165.40, "whoosh", 0),
    (165.63, "tick", 0),
    (165.73, "tick", 0),
    (165.83, "tick", 0),
    (165.93, "tick", 0),
    (166.03, "tick", 0),
    (166.13, "tick", 0),
    (166.23, "tick", 0),
    (166.33, "tick", 0),
    (166.43, "tick", 0),
    (166.53, "tick", 0),
    (167.92, "pop", 0),
    (168.22, "scratch", 0),
    (168.88, "pop", 0),
    (169.18, "scratch", 0),
    (169.84, "pop", 0),
    (170.14, "scratch", 0),
    (170.98, "pop", 0.6),
    (172.00, "boing", 0.6),
    (172.52, "pop", 0),
    (175.96, "whoosh", 0),
    (176.07, "thud", 0),
    (176.30, "chaching", 0),
    (181.45, "whoosh", 0),
    (182.40, "scribble", 0),
    (183.66, "pop", 0),
    (184.46, "pop", 0),
    (185.29, "thud", 0),
    (185.35, "clink", 0),
    (186.14, "thud", 0),
    (186.20, "clink", 0),
    (186.99, "thud", 0),
    (187.05, "clink", 0),
    (187.82, "pop", 0),
    (187.84, "thud", 0),
    (187.90, "clink", 0),
    (188.10, "pop", 0),
    (188.40, "pop", 0),
    (188.69, "thud", 0),
    (188.75, "clink", 0),
    (188.95, "pop", 0),
    (189.54, "thud", 0),
    (189.60, "clink", 0),
    (191.27, "slap", 0),
    (192.32, "pop", 0.6),
    (194.15, "tick", 0),
    (194.25, "tick", 0),
    (194.35, "tick", 0),
    (194.45, "tick", 0),
    (194.55, "tick", 0),
    (194.65, "tick", 0),
    (194.75, "tick", 0),
    (194.85, "tick", 0),
    (195.92, "slap", 0),
    (199.54, "whoosh", 0),
    (199.98, "jet", 0),
    (200.48, "pop", 0),
    (200.94, "pop", 0),
    (202.60, "chaching", 0),
    (202.85, "chaching", 0),
    (203.10, "chaching", 0),
    (203.35, "chaching", 0),
    (204.11, "clink", 0),
    (204.25, "clink", 0),
    (204.40, "clink", 0),
    (204.55, "clink", 0),
    (205.40, "scratch", 0),
    (205.83, "slap", 0),
    (208.72, "whoosh", 0),
    (208.83, "pop", 0.4),
    (209.55, "whoosh", 0),
    (211.27, "pop", 0),
    (212.59, "pop", 0),
    (212.70, "horn", 0),
    (214.78, "whoosh", 0),
    (215.30, "ding", 0),
    (215.50, "pop", 0),
    (216.50, "whoosh", 0),
    (216.57, "pop", 0),
    (217.40, "scratch", 0),
    (218.39, "slap", 0),
    (218.50, "scribble", 0),
    (220.88, "slap", 0),
    (221.88, "pop", 0),
    (223.90, "rumble", 0),
    (224.85, "harp", 0),
    (225.81, "pop", 0),
    (225.91, "pop", 0),
    (226.01, "pop", 0),
    (226.11, "pop", 0),
    (226.21, "pop", 0),
    (226.31, "pop", 0),
    (227.05, "scribble", 0),
    (228.05, "pop", 0),
    (228.17, "pop", 0),
    (228.29, "pop", 0),
    (228.41, "pop", 0),
    (228.53, "pop", 0),
    (229.29, "pop", 0),
    (230.98, "slap", 0),
    (233.20, "zap", 0),
    (233.27, "pop", 0),
    (237.48, "whoosh", 0),
    (239.49, "slap", 0),
    (241.94, "pop", -0.5),
    (242.89, "pop", -0.5),
    (243.48, "pop", -0.5),
    (244.23, "pop", -0.5),
    (245.02, "pop", 0.5),
    (245.98, "pop", 0.5),
    (246.64, "boing", 0.6),
    (247.70, "whoosh", 0),
    (248.00, "pop", 0),
    (248.20, "pop", 0),
    (248.65, "ding", 0),
    (251.33, "whoosh", 0),
    (251.60, "thud", 0),
    (251.90, "ding", 0),
    (255.39, "whoosh", 0),
    (255.56, "slap", 0),
    (256.62, "pop", -0.5),
    (257.68, "pop", 0),
    (259.80, "pop", 0),
    (260.60, "scribble", 0),
    (261.58, "ding", 0),
    (262.48, "pop", 0.5),
    (263.48, "slap", 0),
    (264.29, "boing", 0),
    (266.54, "pop", 0),
    (269.35, "tick", 0),
    (269.94, "tick", 0),
    (270.56, "tick", 0),
    (270.68, "thud", 0),
    (270.74, "thud", 0),
    (270.78, "horn", 0),
    (271.05, "thud", 0),
    (271.36, "thud", 0),
    (271.67, "thud", 0),
    (271.79, "pop", 0),
    (271.97, "thud", 0),
    (272.28, "thud", 0),
    (274.89, "whoosh", 0),
    (275.00, "pop", 0),
    (276.09, "ding", 0),
    (277.52, "pop", 0),
    (279.61, "pop", 0),
    (282.40, "pop", -0.4),
    (282.62, "scratch", -0.4),
    (283.02, "pop", 0.4),
    (283.22, "scratch", 0.4),
    (284.14, "thud", 0),
    (284.17, "slap", 0),
    (284.27, "rumble", 0),
    (286.39, "whoosh", 0),
    (287.69, "pop", 0),
    (289.07, "pop", 0),
    (289.67, "clink", 0),
    (290.22, "pop", 0),
    (291.45, "tick", 0),
    (291.54, "tick", 0),
    (291.62, "tick", 0),
    (291.71, "tick", 0),
    (291.79, "tick", 0),
    (291.88, "tick", 0),
    (291.96, "tick", 0),
    (292.27, "clink", 0),
    (292.37, "whoosh", 0),
    (294.44, "thud", 0),
    (294.47, "pop", 0),
    (297.22, "slap", 0),
    (298.96, "pop", 0),
    (299.52, "pop", 0),
    (300.48, "harp", 0),
    (302.55, "whoosh", 0),
    (302.67, "scribble", 0),
    (305.46, "slap", 0),
    (306.89, "pop", 0),
    (308.98, "pop", -0.5),
    (310.27, "scratch", 0),
    (310.39, "scratch", 0),
    (310.51, "scratch", 0),
    (310.63, "scratch", 0),
    (310.75, "scratch", 0),
    (311.42, "slap", 0),
    (313.47, "boing", 0),
    (316.02, "pop", 0.6),
    (317.16, "horn", 0),
    (318.17, "whoosh", 0),
    (318.37, "rumble", 0),
    (319.12, "pop", 0),
    (321.07, "thud", 0),
    (321.54, "slap", 0),
    (324.06, "slap", 0),
    (326.41, "rumble", 0),
    (326.67, "tick", 0),
    (326.72, "tick", 0),
    (326.77, "tick", 0),
    (326.82, "tick", 0),
    (326.87, "tick", 0),
    (326.92, "tick", 0),
    (326.97, "tick", 0),
    (327.02, "tick", 0),
    (327.07, "tick", 0),
    (327.12, "tick", 0),
    (327.97, "pop", 0),
    (328.67, "whoosh", 0),
    (328.77, "harp", 0),
    (328.77, "pop", 0),
    (328.92, "pop", 0),
    (329.07, "ding", 0),
    (329.07, "pop", 0),
    (329.22, "pop", 0),
    (332.56, "pop", 0),
    (334.26, "horn", 0),
    (334.32, "ding", 0),
    (336.61, "whoosh", 0),
    (336.72, "pop", 0),
    (338.51, "zap", 0),
    (338.56, "ding", 0),
    (340.28, "zap", 0),
    (340.33, "ding", 0),
    (342.63, "zap", 0),
    (342.68, "ding", 0),
    (344.58, "zap", 0),
    (344.63, "ding", 0),
    (346.35, "slap", 0),
    (347.07, "whoosh", 0),
    (347.19, "slap", 0),
    (349.64, "tick", 0),
    (349.76, "tick", 0),
    (349.88, "tick", 0),
    (350.00, "tick", 0),
    (350.12, "tick", 0),
    (350.24, "tick", 0),
    (350.36, "tick", 0),
    (350.48, "tick", 0),
    (350.60, "tick", 0),
    (350.67, "ding", 0),
    (350.72, "tick", 0),
    (353.94, "whoosh", 0),
    (354.15, "slap", 0),
    (355.77, "slap", 0),
    (358.27, "thud", 0),
    (358.50, "pop", -0.4),
    (360.46, "pop", 0.5),
    (360.92, "boing", 0.5),
    (362.10, "slap", 0),
    (364.03, "ding", 0),
    (365.59, "pop", 0),
    (368.67, "whoosh", -0.5),
    (370.53, "whoosh", 0.5),
    (372.42, "whoosh", 0),
    (372.52, "harp", 0),
    (372.67, "pop", 0),
    (373.07, "ding", 0),
    (373.27, "pop", 0),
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
    name = "germany_long.mp4" if tl.vo else "germany_long_draft_no_voice.mp4"
    final = os.path.join(OUT, name)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", silent, "-i", wav, "-c:v", "libx264", "-crf", "23", "-preset", "slow",
                    "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", final], check=True)
    print("wrote", final, f"{os.path.getsize(final) / 1e6:.1f} MB in {time.time() - t0:.0f}s")


if __name__ == "__main__":
    main()
