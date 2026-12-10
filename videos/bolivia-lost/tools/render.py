"""Render the Svalbard long-form to MP4 (video via headless Chromium, audio procedural + voice).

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

BEATS = [(1, 0.0, 12.16), (2, 12.16, 31.11), (3, 31.11, 39.17), (4, 39.17, 57.26), (5, 57.26, 78.59), (6, 78.59, 107.63), (7, 107.63, 134.7), (8, 134.7, 153.34), (9, 153.34, 173.31), (10, 173.31, 197.34), (11, 197.34, 209.55), (12, 209.55, 237.07), (13, 237.07, 250.25), (14, 250.25, 267.82), (15, 267.82, 292.52), (16, 292.52, 303.97), (17, 303.97, 323.89), (18, 323.89, 350.44)]   # = the voice's own clock (nominal == real); last beat includes END_HOLD
ANCHORS = []
VO_DELAY, VO_TAIL = 0.06, 0.45
END_HOLD = 6.0          # end card: question + subscribe + Atlasly seal

SFX_CUES = []


def music_env(T):
    return 0.85


REAL_SFX = [   # (beat, word, nth, offset, sfx): every pop-in gets a sound, on the word it illustrates
    (1, 'navy', 0, 0, 'pop'), (1, 'five', 0, 0, 'tick'), (1, 'ocean', 0, 0, 'slap'), (1, 'today', 0, -0.1, 'whoosh'), (1, 'chile', 0, 0, 'chaching'), (1, 'four', 0, 0, 'slap'), (1, 'same', 0, -0.1, 'whoosh'), (1, 'continent', 0, 0, 'ding'), (1, 'mountains', 0, 0, 'ding'), (1, 'spanish', 0, 0, 'ding'),
    (2, 'february', 0, -0.1, 'whoosh'), (2, 'officials', 0, 0, 'pop'), (2, 'auction', 0, 0, 'hammer'), (2, 'company', 0, 0, 'thud'), (2, 'crime', 0, 0, 'pop'), (2, 'tax', 0, 0, 'scribble'), (2, 'ten', 0, 0, 'pop'), (2, 'chance', 0, 0, 'thud'), (2, 'soldiers', 0, 0, 'drums'), (2, 'shot', 0, 0, 'crickets'),
    (3, 'ask', 0, -0.1, 'whoosh'), (3, 'say', 0, 0, 'pop'), (3, 'beach', 0, 0, 'pop'), (3, 'more', 0, 0, 'pop'), (3, 'paying', 0, 0, 'chaching'),
    (4, 'start', 0, -0.1, 'whoosh'), (4, 'miles', 0, 0, 'tick'), (4, 'ports', 0, 0, 'pop'), (4, 'ohio', 0, 0, 'boing'), (4, 'chile', 0, 0, 'thud'), (4, 'looks', 0, -0.1, 'whoosh'), (4, 'driest', 0, 0, 'pop'), (4, 'why', 0, 0, 'pop'), (4, 'fast', 0, 0, 'tick'),
    (5, 'three', 0, 0, 'pop'), (5, 'chilean', 0, 0, 'slap'), (5, 'andes', 0, 0, 'whoosh'), (5, 'warship', 0, 0, 'thud'), (5, 'license', 0, 0, 'scribble'), (5, 'pirates', 0, 0, 'boing'), (5, 'work', 0, 0, 'scratch'),
    (6, 'calama', 0, 0, 'pop'), (6, 'thirty', 0, 0, 'tick'), (6, 'chileans', 0, 0, 'drums'), (6, 'abaroa', 0, 0, 'harp'), (6, 'surrender', 0, 0, 'pop'), (6, 'grandmother', 0, 0, 'slap'), (6, 'word', 0, 0, 'zap'), (6, 'stamps', 0, 0, 'thud'), (6, 'killed', 0, 0, 'thud'),
    (7, 'alliance', 0, 0, 'pop'), (7, 'warships', 0, 0, 'horn'), (7, 'fourteen', 0, 0, 'cannon'), (7, 'cavalry', 0, 0, 'boing'), (7, 'water', 0, 0, 'pop'), (7, 'trapped', 0, 0, 'cannon'), (7, 'coast', 0, 0, 'ding'), (7, 'send', 0, 0, 'crickets'),
    (8, 'sea', 0, 0, 'horn'), (8, 'wine', 0, 0, 'clink'), (8, 'two', 0, 0, 'thud'), (8, 'turned', 0, 0, 'scratch'), (8, 'overthrown', 0, 0, 'slap'), (8, 'war', 0, 0, 'thud'),
    (9, 'door', 0, 0, 'clink'), (9, 'signed', 0, 0, 'scribble'), (9, 'paid', 0, 0, 'chaching'), (9, 'railway', 0, 0, 'horn'), (9, 'generous', 0, 0, 'pop'), (9, 'ports', 0, 0, 'ding'), (9, 'which', 0, -0.1, 'whoosh'), (9, 'war', 0, 0, 'bang'),
    (10, 'nitrate', 0, 0, 'harp'), (10, 'farmers', 0, 0, 'pop'), (10, 'armies', 0, 0, 'bang'), (10, 'took', 0, 0, 'slap'), (10, 'taxed', 0, 0, 'thud'), (10, 'half', 0, 0, 'ding'), (10, 'railways', 0, 0, 'pop'), (10, 'ports', 0, 0, 'pop'), (10, 'schools', 0, 0, 'pop'),
    (11, 'german', 0, -0.1, 'whoosh'), (11, 'air', 0, 0, 'zap'), (11, 'factories', 0, 0, 'pop'), (11, 'collapsed', 0, 0, 'thud'), (11, 'finished', 0, 0, 'drums'),
    (12, 'copper', 0, 0, 'harp'), (12, 'chuquicamata', 0, 0, 'pop'), (12, 'abaroa', 0, 0, 'pop'), (12, 'guggenheims', 0, 0, 'pop'), (12, 'unanimous', 0, 0, 'slap'), (12, 'empire', 0, 0, 'boing'), (12, 'half', 0, 0, 'ding'), (12, 'biggest', 0, 0, 'chaching'),
    (13, 'two', 0, 0, 'tick'), (13, 'thirteen', 0, 0, 'chaching'), (13, 'grandson', 0, 0, 'pop'), (13, 'richest', 0, 0, 'chaching'), (13, 'mining', 0, 0, 'pop'),
    (14, 'salt', 0, 0, 'pop'), (14, 'born', 0, 0, 'pop'), (14, 'bolivian', 0, 0, 'thud'), (14, 'gram', 0, 0, 'ding'), (14, 'phone', 0, 0, 'pop'), (14, 'second', 0, 0, 'pop'),
    (15, 'close', 0, 0, 'pop'), (15, 'corridor', 0, 0, 'harp'), (15, 'exchange', 0, 0, 'pop'), (15, 'agree', 0, 0, 'thud'), (15, 'arica', 0, 0, 'pop'), (15, 'no', 0, 0, 'scratch'), (15, 'ties', 0, 0, 'thud'),
    (16, 'court', 0, 0, 'thud'), (16, 'negotiate', 0, 0, 'pop'), (16, 'no', 0, 0, 'hammer'), (16, 'twelve', 0, 0, 'slap'), (16, 'remember', 0, -0.1, 'whoosh'), (16, 'lake', 0, 0, 'boing'),
    (17, 'beach', 0, 0, 'scratch'), (17, 'door', 0, 0, 'ding'), (17, 'tax', 0, 0, 'ding'), (17, 'ground', 0, 0, 'ding'), (17, 'salt', 0, 0, 'ding'), (17, 'choices', 0, 0, 'thud'), (17, 'lithium', 1, 0, 'pop'),
    (18, 'sit', 0, 0, 'pop'), (18, 'feet', 0, 0, 'pop'), (18, 'both', 0, 0, 'pop'), (18, 'two', 0, 0, 'thud'), (18, 'third', 0, 0, 'ding'), (18, 'march', 0, 0, 'drums'), (18, 'this', 0, 0, 'harp'),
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
           lambda tr: music_env(tl.nominal(tr)), wav, music_gain=0.14 if tl.vo else 0.18, sfx_duck=0.6)
    loud = os.path.join(seg, "mix_loud.wav")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wav, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000", loud], check=True)
    wav = loud
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wav, "-c:a", "libmp3lame", "-b:a", "96k", os.path.join(R, "dist", "mix.mp3")], check=True)
    subprocess.run([sys.executable, os.path.join(HERE, "build_html.py")], check=True)
    name = "bolivia_lost.mp4" if tl.vo else "bolivia_lost_draft_no_voice.mp4"
    final = os.path.join(OUT, name)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", silent, "-i", wav, "-c:v", "libx264", "-crf", "23", "-preset", "veryfast",
                    "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", final], check=True)
    print("wrote", final, f"{os.path.getsize(final) / 1e6:.1f} MB in {time.time() - t0:.0f}s")


if __name__ == "__main__":
    main()
