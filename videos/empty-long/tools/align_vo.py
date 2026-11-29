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
    "Look at Earth at night and it feels like humans have spread out everywhere Eight billion people endless cities highways from coast to coast",
    "But roughly ninety five percent of us live on just ten percent of the land All eight billion of us could squeeze standing up into the city of Los Angeles and leave the rest of the planet empty",
    "Here is the map secret Turn off the lights on ninety percent of Earth's land and humanity is squeezed onto a thin ribbon of coastlines river valleys and mild plains Everything else is locked behind four invisible walls ice sand altitude and jungle",
    "And the crowding gets even stranger You can draw one circle on the map centered near Myanmar and reaching about two thousand five hundred miles in every direction and more people live inside that circle than in the entire rest of the world combined",
    "First the Ice Wall Why are the two largest countries on Earth almost completely empty",
    "Look at Canada It is larger in total area than the entire United States yet about two out of three Canadians live within sixty miles of the American border Pause and look at the north of this map there's barely a single light",
    "Take Nunavut Canada's northernmost territory It's bigger than Mexico yet it's home to fewer people than a single sold out football stadium",
    "The reason is frozen ground called permafrost It cracks roads sinks buildings and leaves almost no growing season Cross the Arctic to Russia and you see the exact same trap Russia stretches across eleven time zones yet roughly three quarters of its people live in the smaller western side near Europe",
    "Wall number two the Sand Wall Why do almost all of Earth's biggest deserts sit on the exact same two lines",
    "Trace a line thirty degrees north and thirty degrees south of the equator Giant loops of air dump heavy rain near the equator then push bone dry air back down near those latitudes creating the Sahara the Arabian Desert the American Southwest and the Australian Outback in one sweep",
    "The Sahara alone is nearly the size of the entire United States And Australia is the ultimate proof roughly eighty five percent of Australians live within about thirty miles of the coast Step into the red center and towns disappear for hundreds of miles at a time",
    "Wall number three the Sky Wall What happens when the ground itself rises too high to farm or even breathe easily",
    "The Tibetan Plateau averages roughly fifteen thousand feet above sea level The air is thin the soil is rocky and the winters are brutal It's so extreme that most airline routes avoid flying straight over it On the other side of the world the Andes build the same wall down the spine of South America",
    "And in China you can see this wall with a single pencil line In nineteen thirty five geographer Hu Huanyong drew it diagonally across the country Today about NINETY four percent of China's one point four billion people still live east of his line on less than half the land",
    "And wall number four the Green Wall Wait if plants love rainforests why are the biggest jungles on Earth so empty",
    "The Amazon covers over two million square miles But heavy tropical rain washes nutrients straight out of the soil Clear the trees for farms and the dirt turns poor within just a few years Add flooding rivers intense humidity and endless forest and building roads becomes a battle against nature",
    "Manaus a city of two million people deep in the jungle still has no fully paved road to Brazil's big southern cities Most of what it eats drives and buys arrives by river",
    "Strip away those four walls and the map suddenly makes sense Humanity piled into the same geographic jackpots Europe's mild plains the American Midwest and coasts and that one giant circle in Asia where monsoon rains Himalayan rivers and rice feed more people than the rest of the planet combined",
    "Yet here is the twist For thousands of years those four walls were unbreakable In the last century we finally started smashing through them",
    "Air conditioning and giant water pipelines turned scorching deserts into booming cities like Phoenix Las Vegas and Riyadh Meanwhile warming temperatures are slowly opening Arctic shipping routes across northern Canada and Russia that used to be locked in ice year round",
    "But geography always sends a bill Desert cities in the American Southwest are running headfirst into a shrinking Colorado River while crowded coastal cities from Miami to Sydney face rising seas",
    "Eight billion people and most of our planet is still wild quiet and empty",
    "If you had to build a home behind one of these four walls ice desert high mountains or deep jungle which one would you pick",
]
EXTRA = {"earths": "ER TH S", "theres": "DH EH R Z", "its": "IH T S", "nunavut": "N UW N AH V UW T", "canadas": "K AE N AH D AH Z", "northernmost": "N AO R DH ER N M OW S T", "permafrost": "P ER M AH F R AO S T", "australians": "AO S T R EY L Y AH N Z", "tibetan": "T IH B EH T AH N", "huanyong": "HH W AA N Y AO NG", "hu": "HH UW", "chinas": "CH AY N AH Z", "manaus": "M AH N AW S", "brazils": "B R AH Z IH L Z", "riyadh": "R IY Y AA D", "myanmar": "M Y AA N M AA R", "europes": "Y UH R AH P S", "andes": "AE N D IY Z", "sahara": "S AH HH EH R AH"}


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
