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
LINES = [
    "North Korea is allowed to mine coal in Norway",
    "Not because of a secret deal Not because Norway lost a war It's written into a treaty and Norway signed it",
    "The place is a group of frozen islands way up in the Arctic halfway between Norway and the North Pole They're called Svalbard Norway owns them Every map agrees",
    "But a hundred years ago they belonged to nobody Whalers hunters and miners from all over the world just showed up with no police no courts and no laws",
    "So in nineteen twenty after World War One the big powers made a deal in Paris Norway gets the islands on ONE condition Every country that signs gets the same right to live fish hunt and mine there as Norwegians do",
    "And people took that seriously Anyone on Earth can move there no visa no work permit Russia still runs a coal town there with Russian signs and a giant statue of Lenin on Norwegian soil And in twenty sixteen North Korea signed up too",
    "So Norway owns the islands and more than forty countries get to use them",
]
EXTRA = {"they're": "DH EH R", "it's": "IH T S", "svalbard": "S V AA L B AA R D", "barentsburg": "B AE R AH N T S B ER G", "whalers": "W EY L ER Z", "norwegians": "N AO R W IY JH AH N Z", "neighbour": "N EY B ER", "neighbours": "N EY B ER Z", "schnapps": "SH N AA P S", "hans": "HH AA N S", "isn't": "IH Z AH N T", "isnt": "IH Z AH N T", "titanium": "T AY T EY N IY AH M", "underwater": "AH N D ER W AO T ER", "santa's": "S AE N T AH Z", "santas": "S AE N T AH Z", "h": "EY CH", "yi": "IY", "sun": "S UW N", "sin": "SH IH N", "warships": "W AO R SH IH P S", "undefeated": "AH N D IH F IY T IH D", "mattering": "M AE T ER IH NG", "catchphrase": "K AE CH F R EY Z", "its": "IH T S", "venezuelas": "V EH N AH Z W EY L AH Z", "heres": "HH IH R Z", "tv": "T IY V IY", "venezuelans": "V EH N AH Z W EY L AH N Z", "quadrupled": "K W AA D R UW P AH L D", "norwegian": "N AO R W IY JH AH N"}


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
