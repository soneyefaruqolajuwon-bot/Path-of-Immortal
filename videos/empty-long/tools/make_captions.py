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
 "So let's try something. Let's leave the crowded 10%… and try to move into the empty 90. 4 walls… 4 places to try. And people have tried every single one.",
 'First… the Ice Wall. Why are the 2 largest countries on Earth almost completely empty?',
 "Look at Canada. It is larger in total area than the entire United States, yet about 2 out of 3 Canadians live within 60 miles of the American border. Pause and look at the north of this map… there's barely a single light.",
 "In 1896, gold was found in Canada's frozen Yukon… and the biggest gold rush in history began. About 100,000 people set out for the north. Only around 30 to 40,000 made it… and a boomtown called Dawson City exploded to about 30,000 people almost overnight.",
 'Then the cold won. Frozen ground called permafrost cracks roads and sinks buildings. Summers are short, winters are brutal, and almost nothing grows. Within a few years, the crowds were gone. Today, Dawson City is home to about 1,600 people.',
 'Cross the Arctic to Russia, and you see the exact same trap. Russia stretches across 11 time zones, yet roughly three quarters of its people live in the smaller western side near Europe.',
 "Wall number 2… the Sand Wall. Why do almost all of Earth's biggest deserts sit on the exact same 2 lines?",
 'Trace a line 30° north and 30° south of the equator. Giant loops of air dump heavy rain near the equator, then push bone-dry air back down near those latitudes… creating the Sahara, the Arabian Desert, the American Southwest, and the Australian Outback in one sweep.',
 'The Sahara alone is nearly the size of the entire United States. And Australia is the ultimate proof: roughly 85% of Australians live within about 30 miles of the coast.',
 'So what happens to the people who move into the middle?',
 'Meet Coober Pedy, an opal-mining town in the Outback. Summer heat regularly passes 100 degrees… so about half the town simply moved underground. Homes, churches, even hotels, dug straight into the rock, where it stays cool all year.',
 "That's what it takes to beat the Sand Wall. You don't live on the desert… you live under it.",
 'Wall number 3… the Sky Wall. What happens when the ground itself rises too high to farm, or even breathe easily?',
 "The Tibetan Plateau averages roughly 15,000 feet above sea level. The air is thin, the soil is rocky, and the winters are brutal. It's so extreme that most airline routes avoid flying straight over it.",
 "And in China, you can see this wall with a single pencil line. In 1935, geographer Hu Huanyong drew it diagonally across the country. Today, about 94% of China's 1.4 billion people still live east of his line… on less than half the land.",
 "But some people climb right up the wall anyway. High in Peru's Andes sits La Rinconada… the highest town on Earth, at about 16,700 feet. Tens of thousands of gold miners live there, breathing air with about half the oxygen of the coast.",
 'No proper roads, freezing nights, and every breath a struggle. They stay for one reason: gold. Without it, nobody would live this high.',
 'And wall number 4… the Green Wall. Wait… if plants love rainforests, why are the biggest jungles on Earth so empty?',
 'The Amazon covers over 2 million square miles. But heavy tropical rain washes nutrients straight out of the soil. Clear the trees for farms, and the dirt turns poor within just a few years. Add flooding rivers, intense humidity, and endless forest, and building roads becomes a battle against nature.',
 'In 1928, the richest car maker in the world decided to beat the jungle anyway. Henry Ford built an entire American town deep in the Amazon to grow rubber for his tires… with houses, a hospital, even a golf course. He called it Fordlândia.',
 'The jungle had other plans. His rubber trees, planted in tidy rows, were wiped out by blight and insects. Workers rioted over the food and the rules. Ford never even visited… and in 1945, after pouring in millions of dollars, his company sold it all for a tiny fraction.',
 "Strip away those 4 walls, and the map suddenly makes sense. Humanity piled into the same geographic jackpots: Europe's mild plains, the American Midwest and coasts… and that one giant circle in Asia, where monsoon rains, Himalayan rivers, and rice feed more people than the rest of the planet combined.",
 "Yet here's the twist. One machine has done more to break these walls than any gold rush… the air conditioner.",
 'In 1950, Phoenix, Arizona, had about 100,000 people. Today, its metro area has nearly 5 million… in a desert where summer days pass 110 degrees. Air conditioning and giant water pipelines did what the Klondike, Coober Pedy, and Henry Ford never could… they made an empty place feel livable.',
 'But geography always sends a bill. Desert cities in the American Southwest are running headfirst into a shrinking Colorado River… while crowded coastal cities from Miami to Sydney face rising seas.',
 'We think we conquered the planet. But 8 billion of us are still huddled on one tenth of it… and the walls are still standing.',
 'So where would you build? The ice that broke a gold rush… the desert where people live underground… the town where the air runs out… or the jungle that beat Henry Ford?',
]
SPOKEN = {'8': 1, '95%': 3, '10%': 2, '90%': 2, '4': 1, '2,500': 4, '2': 1, '3': 1, '60': 1, 'sold-out': 2, '11': 1, '30°': 2, 'bone-dry': 2, '85%': 3, '30': 1, '15,000': 2, '1935': 3, '94%': 3, '1.4': 3, 'year-round': 2, '1896': 3, '100,000': 3, '40,000': 2, '30,000': 2, '1,600': 4, '100': 2, '16,700': 4, '1928': 3, '1945': 3, '1950': 2, '5': 1, '110': 3, 'opal-mining': 2, '90': 1}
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
