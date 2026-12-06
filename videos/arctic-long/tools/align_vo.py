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
    "Nineteen eighty four A helicopter lands on a bare rock between Canada and Greenland A Danish government minister climbs out plants a Danish flag and leaves behind a bottle of schnapps",
    "Then Canadian soldiers show up take the Danish flag down put up their own and leave a bottle of Canadian whisky",
    "Two friendly countries fighting over a rock with ALCOHOL And they kept it up for almost forty years",
    "That rock is one tiny piece of the biggest unanswered question on the map Who actually owns the top of the world",
    "Look at the Arctic from above and it's a ring Five countries sit around one frozen ocean the United States Canada Denmark through Greenland Norway and Russia And their claims overlap almost EVERYWHERE",
    "So let's go around the ring Five fights over the Arctic from the silliest to the biggest",
    "Number five the Whisky War",
    "Remember that rock It's called Hans Island It's about half a square mile with no trees no people and no water Just stone sitting in the narrow strait between Canada's Ellesmere Island and Greenland",
    "In nineteen seventy three Canada and Denmark sat down and drew a sea border right up that strait Easy until they reached Hans Island Neither side would give it up So they did what diplomats do best they skipped it The line just stops at one shore and starts again on the other",
    "And that gap is where the flags and bottles started Every few years someone new would land swap the flag and leave a drink for the other side In two thousand five Canada's defence minister flew out personally to stand on it Denmark sent an official complaint",
    "Then in twenty twenty two they finally settled it Not with a court Not with a war They just cut the island in HALF",
    "Which means Canada now has a land border with a second country It's less than a mile long and it runs across a rock that nobody lives on",
    "Number four the line that points the wrong way",
    "Way over on the other side of the ring Alaska meets Canada's Yukon On land that border is famous it's a dead straight line running north along a meridian for hundreds of miles Then it hits the Beaufort Sea and nobody agrees which way it goes next",
    "Canada says easy just keep going straight north The United States says no a sea border should point straight OUT from the coast And because that coast slants the two lines split apart leaving a wedge of ocean roughly the size of New Jersey Underneath it there could be oil and gas",
    "And here's the funny part Go far enough out to sea and each country's own rule starts handing more water to the OTHER side So both countries are defending a principle that would cost them further out",
    "Two of the closest allies on Earth and that line still isn't settled",
    "Number three the shortcut through the ice",
    "For four hundred years explorers hunted for a sea route over the top of North America the Northwest Passage It swallowed whole expeditions In eighteen forty five Sir John Franklin sailed in with two ships and a hundred and twenty nine men None of them came back",
    "Today the ice is thinning and that shortcut between the Atlantic and the Pacific is opening up Which raises a simple question Whose water is it",
    "Canada says it's Canadian The passage winds between Canadian islands so it's internal water just like a lake The United States says no it connects two oceans so it's an international strait and any ship can sail through without asking",
    "So the U S tested it In nineteen sixty nine an American oil tanker the Manhattan smashed its way through In nineteen eighty five a U S Coast Guard icebreaker the Polar Sea sailed through without asking permission Canada was FURIOUS Within months it drew a line around its entire Arctic archipelago and declared everything inside it Canadian",
    "The fix In nineteen eighty eight both sides signed a deal The U S would ask before sending icebreakers and Canada would agree and both would officially agree to keep disagreeing",
    "Number two the islands that belong to everyone",
    "Halfway between Norway and the North Pole sits Svalbard a cluster of icy islands with more polar bears than people It belongs to Norway But in nineteen twenty Norway only got it on one condition",
    "The treaty that handed it over says every country that signs can come and fish hunt and mine there on equal terms Dozens of countries signed Even North Korea signed on in twenty sixteen",
    "And one country took it seriously Russia still runs a coal mining town on Svalbard called Barentsburg with Russian signs a statue of Lenin and a few hundred residents on Norwegian soil",
    "So Norway owns the islands but has to share them And as the ice melts and the waters around Svalbard fill with fish and maybe oil who gets to do what out there is becoming a very real fight",
    "And number one the North Pole itself",
    "The North Pole isn't land It's floating sea ice on top of an ocean more than two miles deep and more than four hundred miles from the nearest coast Every country's sea border stops at two hundred nautical miles So for most of history the pole belonged to nobody",
    "Then in two thousand seven Russia sent two small submarines almost fourteen thousand feet down through the dark and planted a titanium Russian flag on the sea floor right under the pole",
    "Canada's foreign minister snapped back this isn't the fifteenth century you can't just go around the world planting flags",
    "But the flag was a stunt The real fight is about rock Under the sea rules most of the world signed a country can claim the sea floor beyond two hundred miles IF it can prove its continental shelf keeps going out there",
    "And right under the pole runs an underwater mountain range the Lomonosov Ridge eleven hundred miles long from Russia all the way to Greenland and Canada Russia says the ridge is part of Russia Denmark says it's part of Greenland Canada says it's part of Canada",
    "So all three filed claims with the United Nations and all three claims cover the North Pole Denmark's alone is bigger than Texas",
    "And the United States It never ratified those sea rules so it can't file a claim with that UN panel at all In twenty twenty three it just published its own map of the sea floor it says is American",
    "Here's the catch The UN panel only checks the science It can say whether the shelf really reaches that far It CAN'T say who wins when the claims overlap That part only the countries themselves can settle",
    "So who owns the Arctic Right now big pieces of it are still up for grabs And the only Arctic fight that's ever been fully settled ended the way it began Two countries one rock a line straight through the middle and a bottle of something good"
]
EXTRA = {"barentsburg": "B AE R AH N T S B ER G", "lomonosov": "L AA M AH N AA S AA F", "slants": "S L AE N T S", "svalbard": "S V AA L B AA R D", "suvorov": "S UW V AO R AO F", "suvorov's": "S UW V AO R AO F S", "subutai": "S UW B UW T AY", "khalid": "K AA L IH D", "khalid's": "K AA L IH D Z", "ibn": "IH B AH N", "al": "AE L", "walid": "W AA L IY D",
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
