"""Lower-third captions synced to vo/timing.json -> src/captions.js.
Display text per paragraph (digits, punctuation) is split into short chunks at punctuation; each chunk's spoken-word count
(numbers expanded via SPOKEN) maps it onto the aligner's word timings."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(HERE, "..")
sys.path.insert(0, HERE)
from render import BEATS
P = ["1984. A helicopter lands on a bare rock between Canada and Greenland. A Danish government minister climbs out… plants a Danish flag… and leaves behind a bottle of schnapps.", "Then Canadian soldiers show up… take the Danish flag down… put up their own… and leave a bottle of Canadian whisky.", "Two friendly countries… fighting over a rock… with ALCOHOL. And they kept it up for almost 40 years.", "That rock is one tiny piece of the biggest unanswered question on the map. Who actually owns the top of the world?", "Look at the Arctic from above, and it's a ring. Five countries sit around one frozen ocean: the United States, Canada, Denmark through Greenland, Norway… and Russia. And their claims overlap almost EVERYWHERE.", "So let's go around the ring. Five fights over the Arctic… from the silliest… to the biggest.", "Number five… the Whisky War.", "Remember that rock? It's called Hans Island. It's about half a square mile, with no trees, no people and no water. Just stone, sitting in the narrow strait between Canada's Ellesmere Island and Greenland.", "In 1973, Canada and Denmark sat down and drew a sea border right up that strait. Easy… until they reached Hans Island. Neither side would give it up. So they did what diplomats do best… they skipped it. The line just stops at one shore… and starts again on the other.", "And that gap is where the flags and bottles started. Every few years someone new would land, swap the flag, and leave a drink for the other side. In 2005, Canada's defence minister flew out personally to stand on it. Denmark sent an official complaint.", "Then in 2022… they finally settled it. Not with a court. Not with a war. They just cut the island in HALF.", "Which means Canada now has a land border with a second country. It's less than a mile long… and it runs across a rock that nobody lives on.", "Number four… the line that points the wrong way.", "Way over on the other side of the ring, Alaska meets Canada's Yukon. On land, that border is famous: it's a dead straight line, running north along a meridian for hundreds of miles. Then it hits the Beaufort Sea… and nobody agrees which way it goes next.", "Canada says easy… just keep going straight north. The United States says no… a sea border should point straight OUT from the coast. And because that coast slants, the two lines split apart, leaving a wedge of ocean roughly the size of New Jersey. Underneath it… there could be oil and gas.", "And here's the funny part. Go far enough out to sea, and each country's own rule starts handing more water to the OTHER side. So both countries are defending a principle that would cost them further out.", "Two of the closest allies on Earth… and that line still isn't settled.", "Number three… the shortcut through the ice.", "For 400 years, explorers hunted for a sea route over the top of North America… the Northwest Passage. It swallowed whole expeditions. In 1845, Sir John Franklin sailed in with two ships and 129 men. None of them came back.", "Today the ice is thinning… and that shortcut between the Atlantic and the Pacific is opening up. Which raises a simple question. Whose water is it?", "Canada says it's Canadian. The passage winds between Canadian islands, so it's internal water, just like a lake. The United States says no… it connects two oceans, so it's an international strait, and any ship can sail through without asking.", "So the U.S. tested it. In 1969, an American oil tanker, the Manhattan, smashed its way through. In 1985, a U.S. Coast Guard icebreaker, the Polar Sea, sailed through without asking permission. Canada was FURIOUS. Within months, it drew a line around its entire Arctic archipelago and declared everything inside it Canadian.", "The fix? In 1988, both sides signed a deal. The U.S. would ask before sending icebreakers… and Canada would agree… and both would officially agree… to keep disagreeing.", "Number two… the islands that belong to everyone.", "Halfway between Norway and the North Pole sits Svalbard, a cluster of icy islands with more polar bears than people. It belongs to Norway. But in 1920, Norway only got it on one condition.", "The treaty that handed it over says every country that signs can come and fish, hunt and mine there… on equal terms. Dozens of countries signed. Even North Korea signed on, in 2016.", "And one country took it seriously. Russia still runs a coal mining town on Svalbard called Barentsburg… with Russian signs, a statue of Lenin, and a few hundred residents… on Norwegian soil.", "So Norway owns the islands… but has to share them. And as the ice melts, and the waters around Svalbard fill with fish… and maybe oil… who gets to do what out there is becoming a very real fight.", "And number one… the North Pole itself.", "The North Pole isn't land. It's floating sea ice, on top of an ocean more than 2 miles deep, and more than 400 miles from the nearest coast. Every country's sea border stops at 200 nautical miles. So for most of history… the pole belonged to nobody.", "Then in 2007, Russia sent two small submarines almost 14,000 feet down through the dark… and planted a titanium Russian flag on the sea floor, right under the pole.", "Canada's foreign minister snapped back: this isn't the 15th century… you can't just go around the world planting flags.", "But the flag was a stunt. The real fight is about rock. Under the sea rules most of the world signed, a country can claim the sea floor beyond 200 miles… IF it can prove its continental shelf keeps going out there.", "And right under the pole runs an underwater mountain range… the Lomonosov Ridge… 1,100 miles long, from Russia all the way to Greenland and Canada. Russia says the ridge is part of Russia. Denmark says it's part of Greenland. Canada says it's part of Canada.", "So all three filed claims with the United Nations… and all three claims cover the North Pole. Denmark's alone is bigger than Texas.", "And the United States? It never ratified those sea rules, so it can't file a claim with that UN panel at all. In 2023, it just published its own map of the sea floor it says is American.", "Here's the catch. The UN panel only checks the science. It can say whether the shelf really reaches that far. It CAN'T say who wins when the claims overlap. That part… only the countries themselves can settle.", "So who owns the Arctic? Right now… big pieces of it are still up for grabs. And the only Arctic fight that's ever been fully settled… ended the way it began. Two countries… one rock… a line straight through the middle… and a bottle of something good."]
SPOKEN = {"1984": 3, "40": 1, "1973": 3, "2005": 3, "2022": 3, "1845": 3, "129": 5, "400": 2, "1969": 3, "1985": 3, "1988": 3, "1920": 2, "2016": 2, "2": 1, "200": 2, "2007": 3, "14,000": 2, "15th": 1, "1,100": 2, "2023": 3, "U.S.": 2, "U.S": 2}
def count(chunk):
    n = 0
    for tk in chunk.split():
        k = tk.strip("…,.:?!\"")
        if k in SPOKEN: n += SPOKEN[k]
        elif k: n += 1
    return n
def chunks(par, maxc=44):
    parts = re.split(r'(?<=[.?…,])\s+', par)
    out = []
    for p in parts:
        words = p.split(); cur = []
        for w in words:
            if cur and len(" ".join(cur + [w])) > maxc: out.append(" ".join(cur)); cur = [w]
            else: cur.append(w)
        if cur: out.append(" ".join(cur))
    # merge very short fragments into the previous chunk when it still fits
    merged = []
    for c in out:
        if merged and len(c) < 14 and len(merged[-1]) + len(c) + 1 <= maxc + 10: merged[-1] += " " + c
        else: merged.append(c)
    return merged
tj = json.load(open(os.path.join(R, "vo", "timing.json")))
caps = []
for (b, s, e), par in zip(BEATS, P):
    ws = tj[f"{b:02d}"]; i = 0; cs = chunks(par); starts = []
    for c in cs:
        assert i < len(ws), (b, c); starts.append(s + 0.06 + ws[i][1]); i += count(c)
    assert i == len(ws), (b, i, len(ws), cs, [w[0] for w in ws])
    lend = s + 0.06 + ws[-1][2] + 0.35
    for j, c in enumerate(cs):
        t1 = starts[j + 1] - 0.06 if j + 1 < len(starts) else min(lend, e - 0.1)
        caps.append([round(starts[j] - 0.05, 2), round(t1, 2), c])
open(os.path.join(R, "src", "captions.js"), "w").write("// generated by tools/make_captions.py\nconst CAPTIONS = " + json.dumps(caps, ensure_ascii=False) + ";\n")
print(len(caps), "captions")
