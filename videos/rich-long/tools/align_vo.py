"""Split one full-script voice take into per-line clips using forced alignment, then speed them up.

  python tools/align_vo.py take.mp3 [--tempo 1.2]

Writes vo/raw/NN.mp3 + vo/raw/timing.json (original speed) and vo/NN.mp3 + vo/timing.json (sped up).
Default tempo is 1.2x (house style: always speed the voice by 1.2x).
"""
import argparse, json, os, re, subprocess, sys
from pocketsphinx import Decoder

HERE = os.path.dirname(os.path.abspath(__file__))
VO = os.path.join(HERE, "..", "vo")
RAW = os.path.join(VO, "raw")
import sys as _s; _s.path.insert(0, HERE)
from script_lines import LINES
EXTRA = {"wheats": "W IY T S", "antofagasta": "AE N T AH F AH G AA S T AH", "eurasia": "Y UH R EY ZH AH", "llamas": "L AA M AH Z", "duluth": "D AH L UW TH", "kuan": "K W AA N", "yew": "Y UW", "lee": "L IY", "rainforest": "R EY N F AO R AH S T", "longyearbyen": "L AO NG Y IH R B Y EH N", "longyear": "L AO NG Y IH R", "pyramiden": "P IH R AH M IY D AH N", "nato": "N EY T OW", "trawler": "T R AO L ER", "munro": "M AH N R OW", "doomsday": "D UW M Z D EY", "e": "IY", "u": "Y UW", "barentsburg": "B AE R AH N T S B ER G", "lomonosov": "L AA M AH N AA S AA F", "slants": "S L AE N T S", "svalbard": "S V AA L B AA R D", "suvorov": "S UW V AO R AO F", "suvorov's": "S UW V AO R AO F S", "subutai": "S UW B UW T AY", "khalid": "K AA L IH D", "khalid's": "K AA L IH D Z", "ibn": "IH B AH N", "al": "AE L", "walid": "W AA L IY D",
         "uhud": "UW HH UW D", "sayf": "S AY F", "allah": "AA L AH", "yarmouk": "Y AA R M UW K", "byzantine": "B IH Z AH N T IY N", "mapheld": "M AE P HH EH L D", "sun": "S AH N", "sin": "S IH N", "yi": "Y IY", "yi's": "Y IY Z",
         "myeongnyang": "M Y AO NG N Y AE NG", "gaugamela": "G AO G AH M IY L AH", "darius": "D ER AY AH S", "darius's": "D ER AY AH S IH Z", "kalka": "K AE L K AH", "rus": "R UW S", "macedon": "M AE S AH D AA N", "genghis": "JH EH NG G IH S", "khan's": "K AA N Z", "blacksmith's": "B L AE K S M IH TH S", "eighteenth": "EY T IY N TH", "b": "B IY", "c": "S IY", "he'd": "HH IY D", "devil's": "D EH V AH L Z", "enemy's": "EH N AH M IY Z", "he's": "HH IY Z", "you've": "Y UW V", "you're": "Y UH R", "don't": "D OW N T", "i'm": "AY M", "isn't": "IH Z AH N T", "blacksmiths": "B L AE K S M IH TH S", "yis": "Y IY Z", "dariuss": "D ER AY AH S IH Z"}


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("take"); ap.add_argument("--tempo", type=float, default=1.2)
    a = ap.parse_args()
    os.makedirs(RAW, exist_ok=True)
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", a.take, "-f", "s16le", "-ac", "1", "-ar", "16000", "-"],
                         capture_output=True, check=True).stdout
    total = len(pcm) / 32000
    d = Decoder(samprate=16000, loglevel="ERROR")
    words = [(i, w.strip("'").lower()) for i, l in enumerate(LINES) for w in re.findall(r"[A-Za-z']+", l)]
    words = [(i, w if d.lookup_word(w) is not None else w.replace("'", "")) for i, w in words]
    words = [(i, w) for i, w in words]
    for w, p in EXTRA.items():
        if d.lookup_word(w) is None:
            d.add_word(w, p, True)
    missing = {w for _, w in words if d.lookup_word(w) is None}
    if missing:
        sys.exit(f"not in dictionary: {missing}")
    d.set_align_text(" ".join(w for _, w in words))
    d.start_utt(); d.process_raw(pcm, full_utt=True); d.end_utt()
    segs = [(re.sub(r"\(\d+\)$", "", s.word), s.start_frame / 100, s.end_frame / 100)
            for s in d.seg() if s.word not in ("<s>", "</s>", "<sil>", "(NULL)")]
    assert len(segs) == len(words), (len(segs), len(words))
    rng = {}
    for (i, _), (_, s, e) in zip(words, segs):
        rng.setdefault(i, [s, e]); rng[i][1] = e
    timing_raw, timing_fast = {}, {}
    for i in sorted(rng):
        s, e = rng[i]
        lo = 0.0 if i == 0 else (rng[i - 1][1] + s) / 2
        hi = total if i == len(LINES) - 1 else (e + rng[i + 1][0]) / 2
        cs, ce = max(lo, s - 0.06), min(hi, e + 0.15)
        key = f"{i + 1:02d}"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{cs:.3f}", "-to", f"{ce:.3f}", "-i", a.take, "-af",
                        "afade=t=in:d=0.02,areverse,afade=t=in:d=0.04,areverse", "-c:a", "libmp3lame", "-b:a", "192k",
                        os.path.join(RAW, key + ".mp3")], check=True)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(RAW, key + ".mp3"), "-af", f"atempo={a.tempo}",
                        "-c:a", "libmp3lame", "-b:a", "192k", os.path.join(VO, key + ".mp3")], check=True)
        ws = [[w, round(st - cs, 3), round(en - cs, 3)] for (j, _), (w, st, en) in zip(words, segs) if j == i]
        timing_raw[key] = ws
        timing_fast[key] = [[w, round(st / a.tempo, 3), round(en / a.tempo, 3)] for w, st, en in ws]
        print(key, f"{cs:6.2f}-{ce:6.2f}  raw {ce - cs:5.2f}s -> {(ce - cs) / a.tempo:5.2f}s  |", " ".join(w for w, *_ in ws[:6]), "…")
    json.dump(timing_raw, open(os.path.join(RAW, "timing.json"), "w"), indent=0)
    json.dump(timing_fast, open(os.path.join(VO, "timing.json"), "w"), indent=0)


if __name__ == "__main__":
    main()
