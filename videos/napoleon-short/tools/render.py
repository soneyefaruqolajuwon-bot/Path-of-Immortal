"""Render the Napoleon / Germany short to MP4 (video via headless Chromium, audio procedural + voice).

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

BEATS = [(1, 0, 6.0), (2, 6.0, 16.74), (3, 16.74, 25.59), (4, 25.59, 30.55), (5, 30.55, 33.79), (6, 33.79, 45.3), (7, 45.3, 50.81), (8, 50.81, 63.11), (9, 63.11, 73.8)]   # v2 voice  # last beat includes END_HOLD (1.5 s card + glide back to frame 1)
ANCHORS = []            # storyboard built on the voiceover's own clock
VO_DELAY, VO_TAIL = 0.06, 0.25
END_HOLD = 2.2          # ~1.5 s card (question already on screen during the last line) + 0.7 s glide into frame 1

SFX_CUES = [
    (0.05, "whoosh", 0),
    (0.25, "ding", 0),
    (1.44, "pop", 0),
    (2.00, "pop", -0.3),
    (2.30, "pop", -0.3),
    (6.30, "tick", 0),
    (6.39, "tick", 0),
    (6.48, "tick", 0),
    (6.57, "tick", 0),
    (6.66, "tick", 0),
    (6.75, "tick", 0),
    (6.84, "tick", 0),
    (6.93, "tick", 0),
    (7.02, "tick", 0),
    (7.11, "tick", 0),
    (7.20, "tick", 0),
    (7.29, "tick", 0),
    (7.30, "whoosh", 0),
    (7.38, "tick", 0),
    (7.83, "zap", 0),
    (7.90, "scratch", 0),
    (9.15, "slap", 0),
    (11.30, "pop", 0),
    (13.90, "pop", 0),
    (13.95, "whoosh", 0),
    (15.71, "ding", 0),
    (16.80, "whoosh", 0),
    (18.80, "tick", 0),
    (18.89, "tick", 0),
    (18.98, "tick", 0),
    (19.07, "tick", 0),
    (19.16, "tick", 0),
    (19.25, "tick", 0),
    (19.34, "tick", 0),
    (19.43, "tick", 0),
    (19.52, "tick", 0),
    (19.61, "tick", 0),
    (19.70, "tick", 0),
    (19.79, "tick", 0),
    (19.88, "tick", 0),
    (20.79, "pop", -0.3),
    (21.39, "pop", 0.3),
    (21.96, "pop", -0.3),
    (22.66, "pop", 0.3),
    (24.17, "ding", 0),
    (26.40, "pop", -0.3),
    (26.77, "pop", -0.3),
    (27.30, "pop", 0.2),
    (28.02, "scribble", -0.3),
    (28.80, "scribble", 0),
    (29.67, "scribble", 0.3),
    (30.55, "whoosh", 0),
    (32.20, "pop", 0.2),
    (32.70, "boing", 0),
    (33.75, "whoosh", 0),
    (33.90, "pop", -0.3),
    (34.80, "slap", 0),
    (36.60, "slap", 0),
    (37.60, "rumble", 0),
    (38.90, "boing", 0.2),
    (39.20, "boing", -0.2),
    (39.50, "boing", -0.3),
    (41.75, "pop", 0),
    (41.80, "ding", 0),
    (42.45, "pop", 0.3),
    (42.50, "ding", 0.3),
    (43.10, "slap", 0),
    (43.15, "chaching", 0),
    (44.00, "pop", 0),
    (45.83, "slap", 0),
    (47.70, "zap", 0),
    (47.80, "pop", 0),
    (49.19, "thud", 0),
    (50.07, "slap", 0),
    (51.10, "tick", 0),
    (51.22, "tick", 0),
    (51.34, "tick", 0),
    (51.46, "tick", 0),
    (51.58, "tick", 0),
    (51.70, "tick", 0),
    (51.82, "tick", 0),
    (51.94, "tick", 0),
    (52.06, "tick", 0),
    (52.18, "tick", 0),
    (52.30, "tick", 0),
    (52.42, "tick", 0),
    (52.54, "tick", 0),
    (52.66, "tick", 0),
    (52.78, "tick", 0),
    (52.90, "tick", 0),
    (53.02, "tick", 0),
    (53.14, "tick", 0),
    (53.26, "tick", 0),
    (53.38, "tick", 0),
    (53.50, "tick", 0),
    (55.55, "pop", 0),
    (55.85, "thud", -0.3),
    (56.30, "pop", 0),
    (57.94, "scribble", 0),
    (58.85, "pop", -0.2),
    (58.90, "pop", 0.2),
    (59.20, "boing", -0.2),
    (59.70, "boing", 0.2),
    (60.40, "whoosh", 0),
    (60.90, "slap", 0),
    (61.30, "pop", 0),
    (63.15, "whoosh", 0),
    (63.30, "tick", 0),
    (63.39, "tick", 0),
    (63.48, "tick", 0),
    (63.57, "tick", 0),
    (63.66, "tick", 0),
    (63.75, "tick", 0),
    (63.84, "tick", 0),
    (63.93, "tick", 0),
    (64.02, "tick", 0),
    (64.11, "tick", 0),
    (64.20, "tick", 0),
    (64.90, "whoosh", 0),
    (65.07, "zap", 0),
    (65.10, "ding", 0),
    (65.88, "pop", 0),
    (67.50, "pop", 0),
    (67.90, "scribble", 0),
    (68.27, "whoosh", 0),
    (68.70, "pop", 0),
    (70.64, "ding", 0),
    (71.45, "whoosh", 0),
    (71.50, "harp", 0),
    (71.75, "pop", 0),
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
    AU.GAIN.update(jet=0.22, rumble=0.8, drip=0.5, tick=0.35)   # the plane is a background swish, never louder than the voice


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
    name = ("napoleon_short_tiktok.mp4" if os.environ.get("TIKTOK") == "1" else "napoleon_short_v2.mp4") if tl.vo else "darien_draft_no_voice.mp4"
    final = os.path.join(OUT, name)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", silent, "-i", wav, "-c:v", "libx264", "-crf", "23", "-preset", "slow",
                    "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", final], check=True)
    print("wrote", final, f"{os.path.getsize(final) / 1e6:.1f} MB in {time.time() - t0:.0f}s")


if __name__ == "__main__":
    main()
