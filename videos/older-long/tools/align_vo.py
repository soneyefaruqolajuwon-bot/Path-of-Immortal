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
    "Picture the world map on July fourth seventeen seventy six the day the United States was born Now switch off every country that didn't exist yet",
    "Germany gone Italy gone Canada Mexico Brazil India gone Almost all of Africa gone Out of about one hundred ninety five countries today only around two dozen were already on the map",
    "And the survivors are stranger than you'd think One of them is technically younger than America One begged to be ruled again and got the President of France as its prince And one is so old it said no to Napoleon Let's count down six of them saving the oldest for last",
    "Number six the country America was fighting Great Britain",
    "You'd think Britain had been around forever But Great Britain as one country was only created in seventeen oh seven when England and Scotland merged So the empire the colonists rebelled against was just sixty nine years old",
    "And it gets better The United Kingdom with Ireland added in only began in eighteen oh one So technically the U K is twenty five years younger than the United States",
    "Number five the closest call Nepal",
    "In the seventeen hundreds the Himalayas were a patchwork of rival little kingdoms Then a king from the hill town of Gorkha Prithvi Narayan Shah spent twenty five years fighting his way toward the rich Kathmandu Valley In seventeen sixty eight he finally took it and modern Nepal was born just eight years before America",
    "Forty years later the British Empire which had swallowed almost all of India marched into the mountains Nepal lost land but the British were so impressed by its Gurkha soldiers that they started recruiting them instead Gurkhas still serve in the British Army today Nepal was never colonized",
    "Number four America's oldest friend Morocco",
    "In seventeen seventy seven the brand new United States was broke at war and recognized by almost no one Then the Sultan of Morocco ruling a kingdom whose roots go back over twelve hundred years announced that American ships were welcome in his ports That's why Morocco is often called the first country to recognize the United States",
    "Their friendship treaty from seventeen eighty six is still in force the longest unbroken treaty in American history And the sultan even gave America a building in Tangier the first property the United States ever owned abroad It's still there today",
    "Number three the kingdom that beat an empire Ethiopia",
    "In seventeen seventy six Ethiopia's emperors claimed a royal line reaching back to King Solomon and the Queen of Sheba ruling from a mountain plateau that invaders could barely reach A century later Europe carved up almost all of Africa In eighteen ninety six Italy marched in and at the Battle of Adwa the Ethiopian army crushed them Italy was forced to sign a treaty recognizing Ethiopia's independence",
    "Ethiopia and Liberia were the only African countries never turned into colonies And Ethiopia kept its own way of counting time too Its calendar has thirteen months and right now it says the year is twenty nineteen In Ethiopia it's still seven years ago",
    "Number two the country with two princes And one of them is the President of France Andorra",
    "In twelve seventy eight a French count and a Spanish bishop were fighting over a small valley high in the Pyrenees Instead of fighting forever they signed a deal to share it Two rulers one valley Neither side could take it without starting a war with the other so nobody ever did",
    "Over the centuries the count's title passed to the kings of France Then came the French Revolution and in seventeen ninety three France threw out the deal as a relic of the old kings Andorra was suddenly free",
    "So what did Andorra do It asked to be ruled again Without France on one side Spain could simply swallow it In eighteen oh six Napoleon agreed and took the title back And ever since France's leader has been Andorra's co prince today that means the French president",
    "Andorra still has no army Its best defense has always been two neighbors watching each other",
    "And number one the oldest republic on Earth San Marino",
    "In the year three hundred one a stonemason named Marinus fled the Roman emperor's persecution of Christians He climbed Mount Titano a giant rock in northern Italy and built a tiny community at the top Rome fell Popes dukes and warlords came and went San Marino stayed",
    "In seventeen ninety seven Napoleon offered it more land San Marino said no thanks bigger only meant more worth invading When Italy unified in the eighteen hundreds San Marino was left alone partly because it had once sheltered the unification's hero Giuseppe Garibaldi",
    "And in nineteen forty four when the front line of World War two rolled past its mountain a country of fifteen thousand people took in around one hundred thousand refugees",
    "Its constitution written in sixteen hundred is still in use Abraham Lincoln was made an honorary citizen And when America was born San Marino was already one thousand four hundred seventy five years old",
    "So what do the survivors have in common The bigger ones like Britain and Morocco survived by being strong The tiny ones survived another way mountains Titano The Pyrenees The Himalayas The Ethiopian highlands Too hard to reach too small to be worth it or in Andorra's case too useful to both neighbors to take",
    "America is two hundred fifty years old In San Marino that's still the new part of town",
]
EXTRA = {"gorkha": "G AO R K AH", "prithvi": "P R IH T V IY", "narayan": "N AA R AY AH N", "kathmandu": "K AE T M AE N D UW", "gurkha": "G ER K AH", "gurkhas": "G ER K AH Z",
         "tangier": "T AE N JH IH R", "adwa": "AA D W AA", "andorra": "AE N D AO R AH", "andorra's": "AE N D AO R AH Z", "andorras": "AE N D AO R AH Z", "pyrenees": "P IH R AH N IY Z", "titano": "T IY T AA N OW",
         "marinus": "M AH R IY N AH S", "garibaldi": "G AE R AH B AO L D IY", "giuseppe": "JH UW S EH P IY", "stonemason": "S T OW N M EY S AH N", "unification's": "Y UW N AH F AH K EY SH AH N Z", "unifications": "Y UW N AH F AH K EY SH AH N Z",
         "co": "K OW", "sheba": "SH IY B AH", "u": "Y UW", "k": "K EY", "ethiopia's": "IY TH IY OW P IY AH Z", "ethiopias": "IY TH IY OW P IY AH Z", "emperor's": "EH M P ER ER Z", "emperors": "EH M P ER ER Z"}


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
