"""Render the nuclear-vaults Short to MP4 (video via headless Chromium, audio procedural + voice).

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

BEATS = [(1, 0, 10.99), (2, 10.99, 20.13), (3, 20.13, 31.13), (4, 31.13, 36.27), (5, 36.27, 48.02), (6, 48.02, 56.82), (7, 56.82, 63.95), (8, 63.95, 74.11)]   # last beat includes END_HOLD
ANCHORS = []            # storyboard built on the voiceover's own clock
VO_DELAY, VO_TAIL = 0.06, 0.25
END_HOLD = 2.2          # ~1.5 s card (question already on screen during the last line) + 0.7 s glide into frame 1

SFX_CUES = [
    (63.95, "whoosh", 0),
    (65.08, "ding", 0),
    (65.23, "ding", 0),
    (66.05, "slap", 0),
    (67.50, "pop", 0),
    (68.00, "pop", 0),
    (69.57, "pop", 0),
    (69.91, "tick", 0),
    (70.02, "tick", 0),
    (70.13, "tick", 0),
    (70.24, "tick", 0),
    (70.35, "tick", 0),
    (70.46, "tick", 0),
    (70.57, "tick", 0),
    (70.75, "thud", 0),
    (71.65, "whoosh", 0),
    (71.70, "harp", 0),
    (71.90, "pop", 0),
    (57.25, "boing", 0),
    (0.05, "whoosh", 0),
    (0.22, "slap", 0),
    (0.50, "tick", 0),
    (1.63, "pop", 0),
    (3.10, "drip", 0),
    (3.60, "drip", 0),
    (4.84, "whoosh", 0),
    (5.00, "pop", 0),
    (5.33, "pop", 0),
    (6.18, "thud", 0),
    (6.20, "slap", 0),
    (6.63, "pop", 0),
    (7.60, "pop", 0),
    (7.90, "scratch", 0),
    (8.19, "pop", 0),
    (8.50, "scratch", 0),
    (9.44, "pop", 0),
    (9.75, "scratch", 0),
    (10.99, "whoosh", 0),
    (11.15, "slap", 0),
    (11.97, "pop", 0),
    (13.26, "thud", 0),
    (13.36, "thud", 0),
    (13.46, "thud", 0),
    (13.90, "pop", 0),
    (14.24, "jet", 0),
    (14.54, "pop", 0),
    (15.40, "pop", 0),
    (15.98, "chaching", 0),
    (16.25, "chaching", 0),
    (18.56, "boing", 0),
    (19.00, "ding", 0),
    (20.13, "whoosh", 0),
    (20.30, "pop", 0),
    (21.70, "chaching", 0),
    (22.20, "pop", 0),
    (24.00, "whoosh", 0),
    (24.10, "pop", 0),
    (24.69, "rumble", 0),
    (25.50, "thud", 0),
    (26.24, "pop", 0),
    (27.59, "harp", 0),
    (28.20, "pop", 0),
    (28.80, "ding", 0),
    (29.28, "pop", 0),
    (31.13, "whoosh", 0),
    (31.24, "pop", 0),
    (32.60, "scratch", 0),
    (33.23, "pop", 0),
    (33.50, "pop", 0),
    (34.17, "slap", 0),
    (34.50, "boing", 0),
    (36.27, "whoosh", 0),
    (36.40, "pop", 0),
    (36.60, "pop", 0),
    (37.37, "pop", 0),
    (37.67, "pop", 0),
    (37.80, "pop", 0),
    (37.90, "pop", 0),
    (38.65, "ding", 0),
    (39.83, "chaching", 0),
    (39.90, "slap", 0),
    (40.53, "pop", 0),
    (41.39, "boing", 0),
    (42.91, "whoosh", 0),
    (43.10, "thud", 0),
    (43.88, "pop", 0),
    (45.31, "pop", 0),
    (45.50, "scratch", 0),
    (46.01, "pop", 0),
    (46.20, "scratch", 0),
    (48.02, "whoosh", 0),
    (48.20, "scribble", 0),
    (48.95, "thud", 0),
    (49.00, "slap", 0),
    (50.19, "pop", 0),
    (52.10, "whoosh", 0),
    (52.26, "slap", 0),
    (52.40, "pop", 0),
    (53.05, "pop", 0),
    (53.40, "tick", 0),
    (53.69, "tick", 0),
    (53.98, "tick", 0),
    (54.27, "tick", 0),
    (54.56, "tick", 0),
    (54.60, "rumble", 0),
    (54.85, "tick", 0),
    (55.14, "tick", 0),
    (55.43, "pop", 0),
    (55.60, "horn", 0),
    (56.82, "whoosh", 0),
    (57.06, "slap", 0),
    (58.34, "pop", 0),
    (58.40, "pop", 0),
    (58.50, "pop", 0),
    (59.29, "pop", 0),
    (59.71, "ding", 0),
    (59.86, "ding", 0),
    (61.30, "pop", 0),
    (61.36, "pop", 0),
    (62.26, "pop", 0),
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
    name = ("oil_short_tiktok.mp4" if os.environ.get("TIKTOK") == "1" else "oil_short.mp4") if tl.vo else "oil_draft_no_voice.mp4"
    final = os.path.join(OUT, name)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", silent, "-i", wav, "-c:v", "libx264", "-crf", "23", "-preset", "slow",
                    "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", final], check=True)
    print("wrote", final, f"{os.path.getsize(final) / 1e6:.1f} MB in {time.time() - t0:.0f}s")


if __name__ == "__main__":
    main()
