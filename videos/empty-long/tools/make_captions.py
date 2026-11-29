"""Lower-third captions synced to vo/timing.json -> src/captions.js.
Display text per paragraph (digits, punctuation) is split into short chunks at punctuation; each chunk's spoken-word count
(numbers expanded via SPOKEN) maps it onto the aligner's word timings."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(HERE, "..")
sys.path.insert(0, HERE)
from render import BEATS
P = [
 'Look at Earth at night, and it feels like humans have spread out everywhere. 8 billion people, endless cities, highways from coast to coast.',
 'But roughly 95% of us live on just 10% of the land. All 8 billion of us could squeeze, standing up, into the city of Los Angeles… and leave the rest of the planet empty.',
 "Here is the map secret. Turn off the lights on 90% of Earth's land, and humanity is squeezed onto a thin ribbon of coastlines, river valleys, and mild plains. Everything else is locked behind 4 invisible walls: ice, sand, altitude, and jungle.",
 'And the crowding gets even stranger. You can draw one circle on the map, centered near Myanmar and reaching about 2,500 miles in every direction… and more people live inside that circle than in the entire rest of the world combined.',
 'First… the Ice Wall. Why are the 2 largest countries on Earth almost completely empty?',
 "Look at Canada. It is larger in total area than the entire United States, yet about 2 out of 3 Canadians live within 60 miles of the American border. Pause and look at the north of this map… there's barely a single light.",
 "Take Nunavut, Canada's northernmost territory. It's bigger than Mexico… yet it's home to fewer people than a single sold-out football stadium.",
 'The reason is frozen ground called permafrost. It cracks roads, sinks buildings, and leaves almost no growing season. Cross the Arctic to Russia, and you see the exact same trap. Russia stretches across 11 time zones, yet roughly three quarters of its people live in the smaller western side near Europe.',
 "Wall number 2… the Sand Wall. Why do almost all of Earth's biggest deserts sit on the exact same 2 lines?",
 'Trace a line 30° north and 30° south of the equator. Giant loops of air dump heavy rain near the equator, then push bone-dry air back down near those latitudes… creating the Sahara, the Arabian Desert, the American Southwest, and the Australian Outback in one sweep.',
 'The Sahara alone is nearly the size of the entire United States. And Australia is the ultimate proof: roughly 85% of Australians live within about 30 miles of the coast. Step into the red center, and towns disappear for hundreds of miles at a time.',
 'Wall number 3… the Sky Wall. What happens when the ground itself rises too high to farm, or even breathe easily?',
 "The Tibetan Plateau averages roughly 15,000 feet above sea level. The air is thin, the soil is rocky, and the winters are brutal. It's so extreme that most airline routes avoid flying straight over it. On the other side of the world, the Andes build the same wall down the spine of South America.",
 "And in China, you can see this wall with a single pencil line. In 1935, geographer Hu Huanyong drew it diagonally across the country. Today, about 94% of China's 1.4 billion people still live east of his line… on less than half the land.",
 'And wall number 4… the Green Wall. Wait… if plants love rainforests, why are the biggest jungles on Earth so empty?',
 'The Amazon covers over 2 million square miles. But heavy tropical rain washes nutrients straight out of the soil. Clear the trees for farms, and the dirt turns poor within just a few years. Add flooding rivers, intense humidity, and endless forest, and building roads becomes a battle against nature.',
 "Manaus, a city of 2 million people deep in the jungle, still has no fully paved road to Brazil's big southern cities. Most of what it eats, drives, and buys… arrives by river.",
 "Strip away those 4 walls, and the map suddenly makes sense. Humanity piled into the same geographic jackpots: Europe's mild plains, the American Midwest and coasts… and that one giant circle in Asia, where monsoon rains, Himalayan rivers, and rice feed more people than the rest of the planet combined.",
 'Yet here is the twist. For thousands of years, those 4 walls were unbreakable. In the last century, we finally started smashing through them.',
 'Air conditioning and giant water pipelines turned scorching deserts into booming cities like Phoenix, Las Vegas, and Riyadh. Meanwhile, warming temperatures are slowly opening Arctic shipping routes across northern Canada and Russia that used to be locked in ice year-round.',
 'But geography always sends a bill. Desert cities in the American Southwest are running headfirst into a shrinking Colorado River… while crowded coastal cities from Miami to Sydney face rising seas.',
 '8 billion people… and most of our planet is still wild, quiet, and empty.',
 'If you had to build a home behind one of these 4 walls… ice, desert, high mountains, or deep jungle… which one would you pick?',
]
SPOKEN = {"8": 1, "95%": 3, "10%": 2, "90%": 2, "4": 1, "2,500": 4, "2": 1, "3": 1, "60": 1, "sold-out": 2, "11": 1, "30°": 2, "bone-dry": 2, "85%": 3, "30": 1, "15,000": 2, "1935": 3, "94%": 3, "1.4": 3, "year-round": 2}
def count(chunk):
    n = 0
    for tk in chunk.split():
        k = tk.strip("…,.:?!")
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
