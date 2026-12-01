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
    "In nineteen sixty nine two countries were sitting on giant oil fortunes One was Norway which had just struck oil under the North Sea The other was Venezuela already one of the richest countries in Latin America",
    "Fifty years later Norway had saved up a fund worth around two trillion dollars more than three hundred thousand dollars for every person in the country And Venezuela By twenty eighteen prices there were rising by more than a million percent a year",
    "Same treasure Opposite fate And it's not just these two Lay a map of the world's biggest oil gas and diamond deposits over a map of corruption and the same pattern keeps lighting up Venezuela scores just ten out of one hundred on the world's corruption index Equatorial Guinea and South Sudan sit right beside it at the bottom Countries sitting on a fortune sinking to the bottom Economists even have a name for it the resource curse",
    "It comes down to three clues And then the two countries that broke the curse one of them a place almost nobody would expect",
    "Clue number one the man who called oil the devil's excrement",
    "His name was Juan Pablo Perez Alfonzo He was Venezuela's oil minister and one of the founders of OPEC the club of the world's biggest oil producers If anyone should have loved oil it was him But in the nineteen seventies with money pouring into Caracas he gave his own country a chilling warning Ten years from now twenty years from now you will see Oil will bring us ruin Oil is the devil's excrement",
    "What did he see coming Think about how a normal country pays its bills With nothing in the ground the government has to tax its own people farmers shop owners factory workers And people who hand over their hard earned money start watching very closely where it goes",
    "Americans know this better than anyone The whole American Revolution started with a slogan No taxation without representation But oil flips that rule upside down When a government gets billions straight from foreign oil buyers it doesn't need its people's taxes And economists have a dark twist on that old slogan no taxation no representation",
    "By the twenty tens oil made up around ninety five percent of everything Venezuela sold to the world The government wasn't working for its citizens anymore It was working for the oil price",
    "Clue number two the money that kills everything else",
    "In nineteen fifty nine the Netherlands found one of the biggest natural gas fields on Earth near the town of Groningen It sounds like pure luck But foreign buyers rushed to buy Dutch money to pay for all that gas and the currency shot up so high that Dutch factories suddenly became too expensive to sell anything abroad It was such a famous mess that in nineteen seventy seven The Economist gave it a name that's still used today Dutch disease",
    "Picture a small town where someone strikes gold Overnight the baker the mechanic and the farmer all quit their jobs to dig For a while everyone's rich But when the gold runs dry nobody remembers how to bake bread anymore",
    "That's what happened to Venezuela With oil dollars flooding in it became cheaper to import food than to grow it So when oil prices crashed in twenty fourteen there was nothing left to fall back on Shelves emptied and that's how one of the richest countries in South America ended up with prices rising by more than a million percent a year",
    "Clue number three the fight for the faucet",
    "When all of a country's wealth comes out of a few wells power stops being about winning votes and becomes about controlling the faucet Take Equatorial Guinea a small country in Central Africa When big oil was found offshore in the nineteen nineties it became one of the richest countries in Africa per person on paper Yet most of its people still live in poverty",
    "Meanwhile the president's son was living a very different life in California On an official salary of around one hundred thousand dollars a year he bought a thirty million dollar mansion in Malibu a Ferrari and a collection of Michael Jackson memorabilia In twenty fourteen the US government made him give up around thirty million dollars in assets",
    "Today Equatorial Guinea sits near the very bottom of the corruption index Oil didn't build that country It built a prize and whoever held the faucet kept it",
    "So is buried treasure always a curse Not quite Because two countries sat on a fortune and escaped",
    "The first escape Norway When it struck oil in nineteen sixty nine it did something almost no oil country does It slowed down In nineteen seventy one its parliament wrote down a set of rules nicknamed the ten oil commandments to keep the oil working for the public",
    "Later it built the world's largest locked piggy bank a giant fund that invests oil money all over the world with a strict rule that the government can only spend around three percent of it each year That's where those two trillion dollars come from And today Norway scores eighty one on the corruption index",
    "But Norway was already rich and well run when it found oil The second escape is the one that shouldn't have been possible",
    "Botswana When it became independent in nineteen sixty six it was one of the poorest countries on Earth with just seven miles of paved road in the entire country Its first president was Seretse Khama a chief's son who'd once been banished by Britain for marrying an Englishwoman and came back to lead his country to independence",
    "Then just one year later geologists found one of the richest diamond deposits ever discovered And here's the twist The diamonds were under the land of Seretse Khama's own people",
    "He could have kept them Instead he changed the law so that the diamonds belonged to the whole country not to any one chief or tribe including his own Then Botswana went into a fifty fifty partnership with the diamond giant De Beers so the money flowed into the government's books in the open",
    "And Botswana had one more secret weapon older than the country itself the kgotla A public meeting under a tree where even chiefs had to stand in front of their people and listen to every complaint",
    "So the diamond money went into roads schools and clinics For decades Botswana was one of the fastest growing economies on the planet Today it scores fifty eight on the corruption index higher than several countries in the European Union",
    "So here's the real rule hidden on the map Oil gas and diamonds don't curse a country on their own They work like a giant magnifying glass Put them in a country where leaders have to answer to their people and treasure makes it richer Put them in a country where nobody's watching and the same treasure makes the corruption bigger",
    "In nineteen sixty nine Norway and Venezuela both struck it rich Only one of them was watching",
]
EXTRA = {"khama": "K AA M AH", "khamas": "K AA M AH Z", "groningen": "G R OW N IH NG AH N", "seretse": "S EH R EH T S IY", "kgotla": "K OW T L AH"}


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
