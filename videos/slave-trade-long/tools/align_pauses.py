"""Split one full-script take into per-line clips WITHOUT a speech recognizer (pocketsphinx isn't installed in the sandbox).

  python tools/align_pauses.py take.mp3 [--tempo 1.2]

How: ffmpeg finds the pauses; the script (tools/script.txt, one line per beat) is split into phrases at sentence ends and
'…'; a dynamic program puts every phrase boundary on a pause so that each phrase's speech time matches its length.
Word times inside a phrase are spread by word length (good to ~0.2 s). Writes vo/raw/NN.mp3 + timing.json and
vo/NN.mp3 + timing.json (sped up, house style 1.2x).
"""
import argparse, json, math, os, re, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); VO = os.path.join(HERE, "..", "vo"); RAW = os.path.join(VO, "raw")
NUM = {"5,000": "five thousand", "14th": "fourteenth", "1879": "eighteen seventy nine", "10": "ten", "100": "hundred", "250": "two hundred and fifty",
       "1904": "nineteen oh four", "300,000": "three hundred thousand", "1915": "nineteen fifteen", "2%": "two percent", "2013": "twenty thirteen",
       "2018": "twenty eighteen", "12": "twelve", "3": "three", "130": "a hundred and thirty", "500": "five hundred", "40": "forty", "14": "fourteen",
       "200": "two hundred", "1880": "eighteen eighty", "1971": "nineteen seventy one", "1975": "nineteen seventy five", "1978": "nineteen seventy eight", "23rd": "twenty third"}


def spoken(t):
    for k, v in sorted(NUM.items(), key=lambda kv: -len(kv[0])): t = re.sub(r"(?<![\d,])" + re.escape(k) + r"(?![\d%]|,\d)", v, t)
    return t.replace("-", " ")


def words(t): return [w.strip("'").lower() for w in re.findall(r"[A-Za-z']+", spoken(t))]


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("take"); ap.add_argument("--tempo", type=float, default=1.2); ap.add_argument("--script", default=os.path.join(HERE, "script.txt")); ap.add_argument("--outdir", default=None); a = ap.parse_args()
    global RAW, VO
    if a.outdir: RAW = VO = a.outdir          # just cut the paragraphs (e.g. re-recorded lines) into a folder, no speed-up
    P = [l.strip() for l in open(a.script) if l.strip()]
    total = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", a.take], capture_output=True, text=True).stdout)
    log = subprocess.run(["ffmpeg", "-i", a.take, "-af", "silencedetect=noise=-38dB:d=0.12", "-f", "null", "-"], capture_output=True, text=True).stderr
    v = [float(x) for x in re.findall(r"silence_(?:start|end): ([0-9.]+)", log)]; sil = list(zip(v[0::2], v[1::2]))
    start0 = sil[0][1] if sil and sil[0][0] < 0.05 else 0.0
    pts = [(s, e) for s, e in sil if s > 0.05 and e < total - 0.05]
    phr = []
    for pi, p in enumerate(P):
        parts = re.split(r"(?<!St\.)(?<=[.?!…])\s+", p)
        for k, t in enumerate(parts): phr.append((pi, t, k == len(parts) - 1))
    C = [len(re.sub(r"[^a-z]", "", spoken(t).lower())) + 3 for _, t, _ in phr]
    speech = total - start0 - sum(e - s for s, e in pts); rate = speech / sum(C)
    def sp(a0, b0): return (b0 - a0) - sum(e - s for s, e in pts if s >= a0 - 1e-6 and e <= b0 + 1e-6)
    def cost(d, c, pend, sl): return 4 * math.log(max(d, 0.05) / (c * rate)) ** 2 + (max(0, 0.45 - sl) * 6 if pend else 0)
    N, S, INF = len(phr), len(pts), 1e18
    dp = [[INF] * S for _ in range(N)]; bk = [[-1] * S for _ in range(N)]
    for j in range(S): dp[0][j] = cost(sp(start0, pts[j][0]), C[0], phr[0][2], pts[j][1] - pts[j][0])
    for k in range(1, N - 1):
        for j in range(k, S):
            for i in range(max(0, j - 12), j):
                if dp[k - 1][i] < INF:
                    c = dp[k - 1][i] + cost(sp(pts[i][1], pts[j][0]), C[k], phr[k][2], pts[j][1] - pts[j][0])
                    if c < dp[k][j]: dp[k][j], bk[k][j] = c, i
    best, bi = INF, -1
    for i in range(S):
        if dp[N - 2][i] < INF:
            c = dp[N - 2][i] + cost(sp(pts[i][1], total), C[N - 1], True, 1)
            if c < best: best, bi = c, i
    ends = [None] * N; ends[N - 2] = bi
    for k in range(N - 2, 0, -1): ends[k - 1] = bk[k][ends[k]]
    seg, prev = [], start0
    for k in range(N):
        if k < N - 1: s, e = pts[ends[k]]; seg.append((prev, s)); prev = e
        else: seg.append((prev, total - 0.05))
    wl = []
    for (pi, t, _), (a0, b0) in zip(phr, seg):
        r = (b0 - a0) / (len(re.sub(r"[^a-z]", "", spoken(t).lower())) + 3) / rate
        print(f"{pi + 1:02d} {a0:6.2f}-{b0:6.2f} r={r:.2f} {t[:46]}")
        ws = words(t); iv, cur = [], a0
        for s, e in sil:
            if s > a0 + 0.01 and e < b0 - 0.01: iv.append((cur, s)); cur = e
        iv.append((cur, b0)); L = sum(y - x for x, y in iv); ln = [len(w) + 1.2 for w in ws]; tot = sum(ln)
        def at(f):
            r = f * L
            for x, y in iv:
                if r <= y - x + 1e-9: return x + r
                r -= y - x
            return b0
        c = 0
        for w, l in zip(ws, ln): wl.append((pi, w, at(c / tot), at((c + l) / tot))); c += l
    os.makedirs(RAW, exist_ok=True); rng = {}
    for pi, w, s, e in wl: rng.setdefault(pi, [s, e]); rng[pi][1] = e
    tr, tf = {}, {}
    for i in range(len(P)):
        s, e = rng[i]; lo = 0.0 if i == 0 else (rng[i - 1][1] + s) / 2; hi = total if i == len(P) - 1 else (e + rng[i + 1][0]) / 2
        cs, ce, key = max(lo, s - 0.06), min(hi, e + 0.15), f"{i + 1:02d}"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{cs:.3f}", "-to", f"{ce:.3f}", "-i", a.take, "-af", "afade=t=in:d=0.02,areverse,afade=t=in:d=0.04,areverse", "-c:a", "libmp3lame", "-b:a", "192k", os.path.join(RAW, key + ".mp3")], check=True)
        if not a.outdir: subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(RAW, key + ".mp3"), "-af", f"atempo={a.tempo}", "-c:a", "libmp3lame", "-b:a", "192k", os.path.join(VO, key + ".mp3")], check=True)
        ws = [[w, round(s0 - cs, 3), round(e0 - cs, 3)] for p, w, s0, e0 in wl if p == i]
        tr[key] = ws; tf[key] = [[w, round(x / a.tempo, 3), round(y / a.tempo, 3)] for w, x, y in ws]
        print(key, f"{(ce - cs) / a.tempo:5.2f}s")
    json.dump(tr, open(os.path.join(RAW, "timing.json"), "w"), indent=0); json.dump(tf, open(os.path.join(VO, "timing.json"), "w"), indent=0)


if __name__ == "__main__":
    main()
