"""Render the America land-purchases long-form to MP4 (video via headless Chromium, audio procedural + voice).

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

BEATS = [(1, 0.0, 11.4), (2, 11.4, 19.28), (3, 19.28, 33.66), (4, 33.66, 50.73), (5, 50.73, 69.16), (6, 69.16, 80.96), (7, 80.96, 101.58), (8, 101.58, 114.29), (9, 114.29, 128.51), (10, 128.51, 143.68), (11, 143.68, 160.46), (12, 160.46, 177.72), (13, 177.72, 195.47), (14, 195.47, 210.76), (15, 210.76, 224.94), (16, 224.94, 239.4), (17, 239.4, 244.09), (18, 244.09, 260.69), (19, 260.69, 273.16), (20, 273.16, 293.18), (21, 293.18, 308.53), (22, 308.53, 334.51), (23, 334.51, 345.47), (24, 345.47, 357.03), (25, 357.03, 373.97), (26, 373.97, 382.79), (27, 382.79, 403.54), (28, 403.54, 416.12), (29, 416.12, 430.79), (30, 430.79, 438.33), (31, 438.33, 460.07), (32, 460.07, 470.46), (33, 470.46, 483.51), (34, 483.51, 504.78), (35, 504.78, 517.76), (36, 517.76, 540.93)]   # nominal == real voice clock (set_beats.py)
ANCHORS = []
VO_DELAY, VO_TAIL = 0.06, 0.45
END_HOLD = 6.0          # end card: question + subscribe + Atlasly seal

SFX_CUES = []


def music_env(T):
    return 0.85


REAL_SFX = [   # (beat, word, nth, offset, sfx)
    (1, 'robert', 0, 0, 'pop'), (1, 'one', 0, 0, 'pop'), (1, 'no', 0, 0, 'thud'), (2, 'leans', 0, 0, 'whoosh'), (2, 'what', 0, 0, 'pop'), (2, 'for', 0, 0, 'pop'),
    (3, 'all', 0, -0.2, 'rumble'), (3, 'eight', 0, 0, 'tick'), (3, 'mississippi', 0, 0, 'pop'), (3, 'rocky', 0, 0, 'pop'), (3, 'orders', 0, 0, 'whoosh'), (3, 'ten', 0, 0, 'thud'),
    (3, 'nobody', 0, 0, 'ding'), (4, 'sign', 0, 0, 'hammer'), (4, 'habit', 0, 0, 'whoosh'), (4, 'more', 0, 0, 'thud'), (4, 'five', 0, 0, 'pop'), (4, 'four', 0, 0, 'pop'),
    (4, 'sellers', 0, 0, 'pop'), (5, 'president', 0, 0, 'pop'), (5, 'secretly', 0, 0, 'whoosh'), (5, 'handed', 0, 0.6, 'thud'), (5, 'jefferson', 1, -0.15, 'whoosh'), (6, 'floated', 0, 0, 'whoosh'),
    (6, 'whoever', 0, 0, 'thud'), (6, 'jefferson', 0, 0, 'pop'), (6, 'livingston', 0, 0, 'pop'), (6, 'monroe', 0, 0, 'pop'), (7, 'look', 0, 0, 'whoosh'), (7, 'saint', 0, 0, 'pop'),
    (7, 'sent', 0, 0, 'whoosh'), (7, 'tens', 0, 0, 'tick'), (7, 'haitian', 0, 0, 'pop'), (7, 'fought', 0, 0, 'hammer'), (7, 'fever', 0, 0, 'rumble'), (7, 'died', 0, 0, 'thud'),
    (8, 'empty', 0, 0, 'pop'), (8, 'expensive', 0, 0, 'pop'), (8, 'britain', 0, 0, 'rumble'), (8, 'navy', 0, 0, 'pop'), (8, 'money', 0, 0, 'tick'), (8, 'now', 0, 0, 'thud'),
    (9, 'monroe', 0, 0, 'pop'), (9, 'silverware', 0, 0, 'pop'), (9, 'china', 0, 0, 'pop'), (9, 'sold', 0, 0, 'thud'), (9, 'united', 0, 0, 'whoosh'), (9, 'fifteen', 0, -0.3, 'tick'),
    (9, 'less', 0, 0, 'ding'), (10, 'constitution', 0, 0, 'whoosh'), (10, 'drafted', 0, 0, 'pop'), (10, 'talked', 0, 0, 'thud'), (10, 'approved', 0, 0, 'hammer'), (11, 'doubled', 0, 0, 'ding'),
    (11, 'fifteen', 0, 0, 'pop'), (11, 'jumps', 0, 0, 'tick'), (11, 'let', 0, 0, 'harp'), (12, 'army', 0, 0, 'rumble'), (12, 'eighteen', 0, 0, 'pop'), (12, 'marched', 0, 0, 'whoosh'),
    (12, 'seized', 0, 0, 'thud'), (12, 'executed', 0, 0, 'hammer'), (13, 'punished', 0, 0, 'pop'), (13, 'opening', 0, 0, 'ding'), (13, 'spain', 0, -0.15, 'whoosh'), (13, 'colonies', 0, 0, 'pop'),
    (13, 'called', 0, 0, 'whoosh'), (13, 'control', 0, 0, 'pop'), (13, 'hand', 0, 0, 'pop'), (14, 'handed', 0, 0, 'whoosh'), (14, 'single', 0, 0, 'thud'), (14, 'five', 0, 0, 'tick'),
    (14, 'paid', 0, 0, 'ding'), (14, 'florida', 0, 0, 'pop'), (15, 'drew', 0, 0, 'whoosh'), (15, 'when', 0, -0.15, 'whoosh'), (15, 'eighteen', 0, 0, 'pop'), (15, 'jackson', 0, 0, 'pop'),
    (15, 'ticks', 0, 0, 'tick'), (16, 'shiny', 0, 0, 'harp'), (16, 'gold', 0, 0, 'ding'), (16, 'still', 0, 0, 'pop'), (17, 'nine', 0, 0, 'tick'), (17, 'signs', 0, 0, 'hammer'),
    (17, 'gold', 0, 0, 'thud'), (18, 'texas', 0, 0, 'pop'), (18, 'forty', 0, 0, 'pop'), (18, 'nueces', 0, 0, 'whoosh'), (18, 'rio', 0, 0, 'whoosh'), (19, 'president', 0, 0, 'pop'),
    (19, 'troops', 0, 0, 'whoosh'), (19, 'attacked', 0, 0, 'hammer'), (19, 'declared', 0, 0, 'thud'), (20, 'california', 0, 0, 'whoosh'), (20, 'new', 0, 0, 'whoosh'), (20, 'landed', 0, 0, 'whoosh'),
    (20, 'captured', 0, 0, 'thud'), (20, 'chapultepec', 0, -0.15, 'whoosh'), (20, 'ni', 0, 0, 'harp'), (21, 'bought', 0, 0, 'pop'), (21, 'rule', 0, 0, 'ding'), (21, 'nicholas', 0, -0.15, 'whoosh'),
    (21, 'ordered', 0, 0, 'whoosh'), (21, 'kept', 0, 0, 'thud'), (22, 'took', 0, 0, 'rumble'), (22, 'fifty', 0, 0, 'thud'), (22, 'fifteen', 0, 0, 'tick'), (22, 'furious', 0, 0, 'thud'),
    (22, 'senate', 0, 0, 'pop'), (22, 'fired', 0, 0, 'hammer'), (23, 'paper', 0, 0, 'pop'), (23, 'reality', 0, 0, 'thud'), (23, 'invasion', 0, 0, 'pop'), (23, 'both', 0, 0, 'ding'),
    (24, 'three', 0, 0, 'tick'), (24, 'two', 0, 0, 'tick'), (24, 'mexico', 0, 0, 'thud'), (24, 'leaps', 0, 0, 'ding'), (25, 'railroad', 0, 0, 'whoosh'), (25, 'still', 0, 0, 'pop'),
    (25, 'mesilla', 0, 0, 'pop'), (25, 'soldiers', 0, 0, 'rumble'), (26, 'james', 0, 0, 'pop'), (26, 'santa', 0, 0, 'pop'), (26, 'money', 0, 0, 'thud'), (27, 'eighteen', 0, 0, 'pop'),
    (27, 'ten', 0, 0, 'tick'), (27, 'thirty', 0, 0, 'tick'), (27, 'tucson', 0, 0, 'pop'), (27, 'drew', 0, 0, 'whoosh'), (27, 'unpopular', 0, -0.1, 'whoosh'), (27, 'forced', 0, 0, 'hammer'),
    (28, 'texas', 0, 0, 'pop'), (28, 'oregon', 0, 0, 'pop'), (28, 'still', 0, 0, 'thud'), (29, 'march', 0, -0.15, 'whoosh'), (29, 'william', 0, 0, 'pop'), (29, 'russian', 0, 0, 'pop'),
    (29, 'sell', 0, 0, 'ding'), (29, 'tomorrow', 0, 0, 'pop'), (30, 'why', 0, 0, 'pop'), (30, 'four', 0, 0, 'tick'), (30, 'signed', 0, 0, 'hammer'), (31, 'crimean', 0, 0, 'rumble'),
    (31, 'british', 0, 0, 'pop'), (31, 'otters', 0, 0, 'pop'), (31, 'extinction', 0, 0, 'thud'), (31, 'eighteen', 0, 0, 'pop'), (31, 'better', 0, 0, 'ding'), (32, 'seven', 0, 0, 'tick'),
    (32, 'cents', 0, 0, 'pop'), (32, 'twice', 0, 0, 'pop'), (32, 'back', 0, -0.1, 'whoosh'), (32, 'laughed', 0, 0, 'thud'), (33, 'russian', 0, 0, 'pop'), (33, 'american', 0, 0, 'pop'),
    (33, 'stuck', 0, 0, 'thud'), (33, 'three', 0, 0, 'pop'), (33, 'cannons', 0, 0, 'rumble'), (33, 'fired', 0, 0, 'rumble'), (34, 'klondike', 0, 0, 'pop'), (34, 'oil', 0, 0, 'pop'),
    (34, 'biggest', 0, 0, 'ding'), (34, 'crosses', 0, 0, 'harp'), (34, 'fifty', 0, 0, 'thud'), (35, 'louisiana', 0, 0, 'pop'), (35, 'florida', 0, 0, 'pop'), (35, 'cession', 0, 0, 'pop'),
    (35, 'desert', 0, 0, 'pop'), (35, 'alaska', 0, 0, 'pop'), (35, 'more', 0, 0, 'thud'), (35, 'fifty', 0, 0, 'tick'), (36, 'lost', 0, 0, 'pop'), (36, 'crumbling', 0, 0, 'pop'),
    (36, 'lost', 1, 0, 'pop'), (36, 'empty', 0, 0, 'pop'), (36, 'war', 1, 0, 'pop'), (36, 'and', 0, -0.15, 'whoosh'), (36, 'asked', 0, 0, 'ding'),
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
    name = "america_bought.mp4" if tl.vo else "america_bought_draft_no_voice.mp4"
    final = os.path.join(OUT, name)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", silent, "-i", wav, "-c:v", "libx264", "-crf", "23", "-preset", "veryfast",
                    "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", final], check=True)
    print("wrote", final, f"{os.path.getsize(final) / 1e6:.1f} MB in {time.time() - t0:.0f}s")


if __name__ == "__main__":
    main()
