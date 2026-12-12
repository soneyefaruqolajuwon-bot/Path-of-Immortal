"""Render the slave-trade long-form to MP4 (video via headless Chromium, audio procedural + voice).

  python tools/render.py            # uses vo/NN.mp3 + vo/timing.json if present
  python tools/render.py --no-vo
"""
import argparse, re, glob, json, os, shutil, subprocess, sys, time
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
R = os.path.abspath(os.path.join(HERE, ".."))
sys.path.insert(0, os.path.join(R, "..", "pig-war", "src"))
import audio as AU  # noqa: E402  (shared SFX + music engine)

VO_DIR = os.path.join(R, "vo")
OUT = os.path.join(R, "out")
FPS = 30

BEATS = [(1, 0.0, 11.14), (2, 11.14, 24.35), (3, 24.35, 32.93), (4, 32.93, 51.1), (5, 51.1, 65.27), (6, 65.27, 79.34), (7, 79.34, 90.4), (8, 90.4, 108.15), (9, 108.15, 130.87), (10, 130.87, 134.88), (11, 134.88, 150.64), (12, 150.64, 162.54), (13, 162.54, 178.52), (14, 178.52, 188.38), (15, 188.38, 201.5), (16, 201.5, 213.48), (17, 213.48, 227.71), (18, 227.71, 244.61)]   # = the voice's own clock (nominal == real); last beat includes END_HOLD
ANCHORS = []
VO_DELAY, VO_TAIL = 0.06, 0.45
END_HOLD = 6.0          # end card: question + subscribe + Atlasly seal

SFX_CUES = []


def music_env(T):
    return 0.85


REAL_SFX = [   # (beat, word, nth, offset, sfx)
    (1, 'july', 0, -0.1, 'whoosh'), (1, 'mobile', 0, 0, 'pop'), (1, 'captain', 0, 0, 'pop'), (1, 'fire', 0, 0, 'rumble'),
    (2, 'clotilda', 0, 0, 'thud'), (2, 'hundred', 0, 0, 'tick'), (2, 'benin', 0, 0, 'pop'), (2, 'bringing', 0, 0.3, 'hammer'), (2, 'fifty', 0, 0, 'tick'), (2, 'burned', 0, 0, 'thud'),
    (3, 'last', 0, 0, 'ding'), (3, 'thirty', 0, 0, 'tick'), (3, 'where', 0, -0.1, 'whoosh'),
    (4, 'twelve', 0, 0, 'tick'), (4, 'brazil', 0, -0.3, 'whoosh'), (4, 'five', 0, 0, 'thud'), (4, 'caribbean', 0, -0.4, 'whoosh'), (4, 'united', 0, 0, 'whoosh'), (4, 'three', 0, 0, 'pop'), (4, 'less', 0, 0, 'ding'),
    (5, 'number', 0, 0, 'whoosh'), (5, 'four', 0, 0, 'tick'), (5, 'far', 0, 0, 'pop'), (5, 'far', 1, 0, 'pop'), (5, 'add', 0, 0, 'thud'), (5, 'sugar', 0, 0, 'harp'),
    (6, 'fourteen', 0, -0.1, 'whoosh'), (6, 'tom', 0, 0, 'pop'), (6, 'convicts', 0, 0, 'pop'), (6, 'kongo', 0, 0, 'pop'), (6, 'benin', 0, 0, 'pop'), (6, 'plant', 0, 0, 'pop'),
    (7, 'fifteen', 0, -0.1, 'whoosh'), (7, 'biggest', 0, 0, 'ding'), (7, 'blueprint', 0, -0.15, 'whoosh'), (7, 'crop', 0, 0, 'pop'), (7, 'island', 1, 0, 'pop'), (7, 'people', 0, 0, 'pop'), (7, 'paid', 0, 0, 'thud'),
    (8, 'crosses', 0, 0, 'whoosh'), (8, 'bigger', 0, 0, 'pop'), (8, 'spain', 0, 0, 'pop'), (8, 'britain', 0, 0, 'pop'), (8, 'france', 0, 0, 'pop'), (8, 'netherlands', 0, 0, 'pop'), (8, 'portugal', 0, -0.2, 'whoosh'), (8, 'close', 0, 0, 'tick'), (8, 'three', 0, 0, 'tick'),
    (9, 'left', 0, 0, 'whoosh'), (9, 'cloth', 0, 0, 'pop'), (9, 'metal', 0, 0, 'pop'), (9, 'guns', 0, 0, 'pop'), (9, 'rulers', 0, 0, 'pop'), (9, 'middle', 0, 0, 'thud'), (9, 'weeks', 0, 0, 'pop'), (9, 'chained', 0, 0, 'pop'), (9, 'one', 0, 0, 'tick'), (9, 'died', 0, 0, 'thud'), (9, 'ships', 1, 0, 'whoosh'),
    (10, 'why', 0, 0, 'whoosh'),
    (11, 'cutting', 0, -0.1, 'whoosh'), (11, 'boiling', 0, 0, 'pop'), (11, 'on', 0, -0.15, 'whoosh'), (11, 'deaths', 0, 0, 'thud'), (11, 'births', 0, 0, 'pop'), (11, 'plantation', 0, 0, 'pop'), (11, 'replaced', 0, 0, 'thud'), (11, 'next', 0, 0, 'whoosh'),
    (12, 'different', 0, 0, 'whoosh'), (12, 'grew', 0, 0, 'pop'), (12, 'banned', 0, 0, 'hammer'), (12, 'moved', 0, 0, 'thud'),
    (13, 'cotton', 0, 0, 'pop'), (13, 'between', 0, 0, 'whoosh'), (13, 'one', 0, 0, 'tick'), (13, 'virginia', 0, 0, 'pop'), (13, 'maryland', 0, 0, 'pop'), (13, 'forced', 0, 0, 'whoosh'), (13, 'sold', 0, 0, 'pop'), (13, 'alabama', 0, 0, 'pop'), (13, 'mississippi', 0, 0, 'pop'), (13, 'louisiana', 0, 0, 'pop'), (13, 'husbands', 0, -0.15, 'thud'), (13, 'children', 0, 0, 'thud'),
    (14, 'became', 0, 0, 'whoosh'), (14, 'four', 0, 0, 'tick'), (14, 'ships', 0, 0, 'thud'), (14, 'generations', 0, 0, 'pop'), (14, 'sold', 0, 0, 'pop'),
    (15, 'by', 0, -0.1, 'whoosh'), (15, 'banned', 0, 0, 'hammer'), (15, 'later', 0, 0, 'hammer'), (15, 'cuba', 0, 0, 'pop'), (15, 'last', 0, 0, 'ding'),
    (16, 'gamble', 0, 0, 'whoosh'), (16, 'backer', 0, 0, 'pop'), (16, 'bet', 0, 0, 'ding'), (16, 'officers', 0, 0, 'pop'), (16, 'did', 0, 0, 'hammer'), (16, 'then', 0, -0.1, 'rumble'),
    (17, 'kossola', 0, 0, 'harp'), (17, 'thirty', 0, 0, 'pop'), (17, 'built', 0, 0, 'pop'), (17, 'africatown', 0, 0, 'ding'), (17, 'descendants', 0, 0, 'harp'),
    (18, 'twenty', 0, -0.1, 'whoosh'), (18, 'found', 0, 0, 'ding'), (18, 'foster', 0, 0, 'rumble'), (18, "didn't", 0, 0, 'harp'),
]


def real_word(tl, b, w, nth=0):
    rs = dict((bb, s) for bb, s, e in tl.real)[b]
    hits = [x for x in tl.words.get(b, []) if x[0] == w]
    return rs + VO_DELAY + hits[nth][1] if len(hits) > nth else None


def write_data(tl):
    """Word times (absolute; nominal == real here) for scene.js, and captions built from the script + those times."""
    sys.path.insert(0, HERE); from align_pauses import spoken
    lines = [l.strip() for l in open(os.path.join(HERE, "script.txt")) if l.strip()]
    starts = dict((b, s) for b, s, e in tl.real)
    w = {b: [[x[0], round(starts[b] + VO_DELAY + x[1], 3), round(starts[b] + VO_DELAY + x[2], 3)] for x in ws] for b, ws in tl.words.items()}
    STOP = {"the", "to", "a", "of", "and", "has", "in", "on", "for", "you", "your", "so", "it", "that", "was", "is", "would", "have", "just", "more", "than", "its", "their", "with", "through", "about", "every"}
    caps = []
    for (b, rs, re_), line in zip(tl.real, lines):
        chunks = []
        for ph in re.split(r"(?<=[,.…?!:])\s+", line):
            toks = ph.split(); n = len(toks); best = [0.0] + [1e9] * n; prv = [0] * (n + 1)
            for j in range(1, n + 1):
                for L in range(1, min(7, j) + 1):
                    last = toks[j - 1].lower().strip(",.…?!:")
                    c = best[j - L] + {1: 3, 2: 1, 3: 0.4, 4: 0, 5: 0, 6: 0.3, 7: 1}[L] + (3 if last in STOP and j < n else 0)
                    if c < best[j]: best[j], prv[j] = c, j - L
            cuts, j = [], n
            while j > 0: cuts.append((prv[j], j)); j = prv[j]
            chunks += [" ".join(toks[a:b]) for a, b in reversed(cuts)]
        i, st = 0, []
        for ch in chunks: st.append(w[b][i][1]); i += len(re.findall(r"[A-Za-z']+", spoken(ch)))
        assert i == len(w[b]), (b, i, len(w[b]))
        for j, ch in enumerate(chunks):
            t1 = st[j + 1] - 0.05 if j + 1 < len(st) else min(w[b][-1][2] + 0.4, re_ - 0.05)
            caps.append([round(st[j] - 0.05, 2), round(t1, 2), ch.rstrip(",")])
    open(os.path.join(R, "src", "tl_data.js"), "w").write("window.TLD = " + json.dumps({"w": w, "beats": [[b, round(s, 3), round(e, 3)] for b, s, e in tl.real]}) + ";\n")
    open(os.path.join(R, "src", "captions.js"), "w").write("// generated by tools/render.py\nconst CAPTIONS = " + json.dumps(caps, ensure_ascii=False) + ";\n")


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
    rsfx = [(real_word(tl, b, w, n) + off, nm, 0) for b, w, n, off, nm in REAL_SFX if tl.words and real_word(tl, b, w, n) is not None]
    AU.mix(tl.duration, [(tl.to_real(t), nm, pan) for t, nm, pan in SFX_CUES] + rsfx, tl.vo_events(),
           lambda tr: music_env(tl.nominal(tr)), wav, music_gain=0.06 if tl.vo else 0.18, sfx_duck=0.6)
    loud = os.path.join(seg, "mix_loud.wav")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wav, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000", loud], check=True)
    wav = loud
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wav, "-c:a", "libmp3lame", "-b:a", "96k", os.path.join(R, "dist", "mix.mp3")], check=True)
    subprocess.run([sys.executable, os.path.join(HERE, "build_html.py")], check=True)
    name = "slave_ships.mp4" if tl.vo else "slave_ships_draft_no_voice.mp4"
    final = os.path.join(OUT, name)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", silent, "-i", wav, "-c:v", "libx264", "-crf", "23", "-preset", "veryfast",
                    "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", final], check=True)
    print("wrote", final, f"{os.path.getsize(final) / 1e6:.1f} MB in {time.time() - t0:.0f}s")


if __name__ == "__main__":
    main()
