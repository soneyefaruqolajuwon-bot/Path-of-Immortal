"""Render the Baarle Short to MP4 (video via headless Chromium, audio procedural + voice).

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

BEATS = [(1, 0.0, 3.65), (2, 3.65, 16.27), (3, 16.27, 23.34), (4, 23.34, 36.11), (5, 36.11, 47.87), (6, 47.87, 53.24), (7, 53.24, 62.9)]   # nominal == real voice clock (set_beats.py)
ANCHORS = []
VO_DELAY, VO_TAIL = 0.06, 0.25
END_HOLD = 1.8          # ~1.5 s end card (question already on screen during the last line)
SFX_CUES = []
REAL_SFX = [   # (beat, word, nth, offset, sfx)
    (1, 'this', 0, 0, 'pop'), (1, 'front', 0, 0, 'ding'), (1, 'decides', 0, 0, 'pop'), (1, 'country', 0, 0, 'whoosh'),
    (2, 'baarle', 0, 0, 'ding'), (2, 'netherlands', 0, 0, 'pop'), (2, 'belgium', 0, 0, 'pop'), (2, 'around', 0, 0, 'whoosh'), (2, 'town', 0, 0.1, 'thud'), (2, 'runs', 0, 0, 'scratch'),
    (2, 'streets', 0, 0, 'pop'), (2, 'shops', 0, 0, 'pop'), (2, 'living', 0, 0, 'pop'), (2, 'crosses', 0, 0, 'scribble'), (2, 'stops', 0, 0, 'thud'),
    (3, 'house', 0, 0, 'pop'), (3, 'wherever', 0, 0, 'whoosh'), (3, 'belgian', 0, 0, 'ding'), (3, 'belgian', 1, 0, 'thud'), (3, 'bed', 0, 0, 'boing'), (3, 'netherlands', 0, 0, 'pop'),
    (4, 'medieval', 0, 0, 'harp'), (4, 'duke', 0, 0, 'pop'), (4, 'breda', 0, 0, 'pop'), (4, 'carved', 0, 0, 'scratch'), (4, 'farmland', 0, 0, 'pop'), (4, 'rest', 0, 0, 'pop'),
    (4, 'centuries', 0, 0, 'whoosh'), (4, 'countries', 0, 0, 'ding'), (4, 'kept', 0, 0, 'pop'),
    (5, 'eighteen', 0, 0, 'thud'), (5, 'draw', 0, 0, 'scratch'), (5, "couldn't", 0, 0, 'scribble'), (5, 'twenty', 0, 0, 'whoosh'), (5, 'pieces', 0, 0, 'clink'), (5, 'them', 1, -0.1, 'pop'),
    (6, 'locals', 0, 0, 'pop'), (6, 'moved', 0, 0, 'whoosh'), (6, 'steps', 0, 0, 'thud'), (6, 'taxes', 0, 0, 'chaching'),
    (7, 'house', 0, 0, 'pop'), (7, 'line', 0, 0, 'ding'), (7, 'addresses', 0, 0, 'whoosh'), (7, 'loveren', 0, 0.2, 'pop'), (7, 'loveren', 1, 0.2, 'pop'),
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


def real_word(tl, b, w, nth=0):
    rs = dict((bb, s) for bb, s, e in tl.real)[b]
    hits = [x for x in tl.words.get(b, []) if x[0] == w]
    return rs + VO_DELAY + hits[nth][1] if len(hits) > nth else None


def write_data(tl):
    """Word times (absolute) for scene.js, and 2-4 word captions built from the script + those times."""
    import re
    sys.path.insert(0, HERE); from align_pauses import spoken
    lines = [l.strip() for l in open(os.path.join(HERE, "script.txt")) if l.strip()]
    starts = dict((b, s) for b, s, e in tl.real)
    w = {b: [[x[0], round(starts[b] + VO_DELAY + x[1], 3), round(starts[b] + VO_DELAY + x[2], 3)] for x in ws] for b, ws in tl.words.items()}
    caps = []
    for (b, rs, re_), line in zip(tl.real, lines):
        chunks = []
        for ph in re.split(r"(?<=[,.…?!])\s+", line):
            toks = ph.split(); n = len(toks); STOP = {"the", "to", "a", "of", "and", "has", "in", "on", "for", "you", "your", "so", "it", "that", "was", "is", "would", "have", "just", "there's", "more", "than", "only", "nearly"}
            best = [0.0] + [1e9] * n; prv = [0] * (n + 1)
            for j in range(1, n + 1):
                for L in range(1, min(4, j) + 1):
                    last = toks[j - 1].lower().strip(",.…?!")
                    c = best[j - L] + {1: 4, 2: 0.6, 3: 0, 4: 0.8}[L] + (3 if last in STOP and j < n else 0)
                    if c < best[j]: best[j], prv[j] = c, j - L
            cuts, j = [], n
            while j > 0: cuts.append((prv[j], j)); j = prv[j]
            chunks += [" ".join(toks[a:b]) for a, b in reversed(cuts)]
        i, st = 0, []
        for ch in chunks:
            st.append(w[b][i][1]); i += len(re.findall(r"[A-Za-z']+", spoken(ch)))
        assert i == len(w[b]), (b, i, len(w[b]))
        for j, ch in enumerate(chunks):
            t1 = st[j + 1] - 0.05 if j + 1 < len(st) else min(w[b][-1][2] + 0.35, re_ - 0.05)
            caps.append([round(st[j] - 0.05, 2), round(t1, 2), ch.rstrip(",")])
    js = "window.TLD = " + json.dumps({"w": w, "beats": [[b, round(s, 3), round(e, 3)] for b, s, e in tl.real]}) + ";\nwindow.CAPTIONS = " + json.dumps(caps, ensure_ascii=False) + ";\n"
    open(os.path.join(R, "src", "tl_data.js"), "w").write(js)


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--no-vo", action="store_true"); ap.add_argument("--workers", type=int, default=4)
    a = ap.parse_args()
    _register_sfx()
    tl = Timeline(not a.no_vo)
    write_data(tl)
    subprocess.run([sys.executable, os.path.join(HERE, "build_html.py")], check=True)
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
    rs = [(real_word(tl, b, w, n) + off, nm, 0) for b, w, n, off, nm in REAL_SFX if real_word(tl, b, w, n) is not None]
    AU.mix(tl.duration, [(tl.to_real(t), nm, pan) for t, nm, pan in SFX_CUES] + rs, tl.vo_events(),
           lambda tr: music_env(tl.nominal(tr)), wav, music_gain=0.07 if tl.vo else 0.18, sfx_duck=0.6)
    loud = os.path.join(seg, "mix_loud.wav")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wav, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000", loud], check=True)
    wav = loud
    name = ("baarle_short_tiktok.mp4" if os.environ.get("TIKTOK") == "1" else "baarle_short.mp4") if tl.vo else "baarle_short_draft.mp4"
    final = os.path.join(OUT, name)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", silent, "-i", wav, "-c:v", "libx264", "-crf", "23", "-preset", "veryfast",
                    "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", final], check=True)
    print("wrote", final, f"{os.path.getsize(final) / 1e6:.1f} MB in {time.time() - t0:.0f}s")


if __name__ == "__main__":
    main()
