"""Lower-third captions synced to vo/timing.json -> src/captions.js.
Display text per paragraph (digits, punctuation) is split into short chunks at punctuation; each chunk's spoken-word count
(numbers expanded via SPOKEN) maps it onto the aligner's word timings."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(HERE, "..")
sys.path.insert(0, HERE)
from render import BEATS
P = ["The United States declared independence in 1776. Canada became a country in 1867. And Germany… one of the oldest names in Europe… didn't become a country until 1871. It's younger than BOTH of them.",
 'Because a hundred years before that, this is what Germany looked like. Not one country… but more than 300. Kingdoms, duchies, church lands, free cities… some smaller than a single county in Texas, each with its own ruler, its own taxes, and sometimes its own army.',
 "And here's the strange part… more Americans list German as their ancestry than ANY other background. Over 40 million of them. So if that's you… pause and see if you can spot where your family came from. Because back then, your ancestors probably didn't call themselves German at all.",
 "So how did 300 pieces become one country in just 65 years? It comes down to 4 moments. We'll count down to the one that finally made it happen. And here's the twist running through all of them… almost every person who tried to keep Germany divided… ended up helping to build it.",
 'Number 4… the man who stole a goddess.',
 "In 1806, Napoleon wiped out hundreds of tiny states and ended the thousand-year-old Holy Roman Empire. If you saw our Short, you know that part. But that same year, he crushed Prussia's army in a single day… and marched into Berlin. On top of the Brandenburg Gate stood a bronze goddess driving a chariot pulled by 4 horses… the pride of the city. Napoleon had her taken down… packed into crates… and shipped to Paris.",
 'He wanted to break the Germans. Instead, he gave them the one thing 300 separate rulers never could… a reason to be angry TOGETHER.',
 'Number 3… the fairy tales that built a nation.',
 'Before Napoleon, a farmer in Bavaria and a merchant in Hamburg had about as much in common as a Texan and a Canadian. Different rulers. Different laws. Even different words for the same things. But under French occupation, two brothers from the town of Hanau started going door to door… collecting old folk tales told by ordinary families. Cinderella… Snow White… Hansel and Gretel.',
 "The Brothers Grimm weren't just collecting bedtime stories. They were making an argument… that all these little states shared ONE language and ONE culture… long before they shared one country. And it was a very hard argument to arrest… because it was hiding inside children's books.",
 'By 1813, people believed it. At Leipzig, German soldiers fought alongside Russia, Austria and Sweden in what became known as the Battle of the Nations. Roughly half a million soldiers. The biggest battle Europe had ever seen. Napoleon lost… and 2 years later, he was finished at Waterloo. The goddess came home to Berlin… now carrying an Iron Cross.',
 "So… did Germany finally unite? No. At the Congress of Vienna, Europe's kings redrew the map. And the German rulers who had grown rich on Napoleon's land simply… kept it. 300 states became 39. No shared government. No shared army. No shared money. They had beaten Napoleon… and then carefully protected the map he left behind.",
 'Number 2… the country that was united by money before it was united by a flag.',
 'Picture a merchant hauling a cart of cloth from Hamburg down to Bavaria. Every few miles… a new border. A new toll. A new currency… even a different idea of how heavy a pound was. In 1819, an economist named Friedrich List counted 38 customs and toll lines strangling trade… inside Germany alone.',
 'Imagine driving from New York to Chicago… and paying a tax at every state line… and at a few county lines too. Eventually, the cheapest option is to stay home.',
 "List got so frustrated he moved to America… to Pennsylvania… just as the first railroads were changing everything. He came home with a simple idea: if you can't unite Germany's rulers… unite its roads.",
 'In 1834, Prussia led most of the German states into a customs union called the Zollverein. Goods crossed freely. Railways spread. Factories boomed. 39 countries on paper… were becoming ONE economy in practice. And the biggest German power of all stayed OUT… Austria.',
 "That choice decided everything. When the time came to pick who would lead a united Germany, Prussia already held the money… the trade… and the railways. Austria held the old title… and very little else. That's why Austria isn't part of Germany today.",
 'And number 1… the editor who started a war.',
 "In 1848, German liberals tried to unite the country the polite way. They gathered in Frankfurt, wrote a constitution… and offered the crown to the King of Prussia. He refused, calling it a crown picked up from the gutter. He didn't want a crown handed to him by ordinary people. So Prussia waited… and its next king got one handed to him by an army instead.",
 "That army belonged to Otto von Bismarck. In his first big speech as Prussia's leader, he warned that the great questions of the day would not be settled by speeches and votes… but by iron and blood.",
 'He played it like chess. One opponent at a time. First Denmark. Then Austria, beaten in just 7 weeks and pushed out of German affairs for good. For his final move, he needed something bigger… a war so threatening that every German state, north and south, would have to stand together.',
 "In 1870, a telegram landed on his desk… a polite report of a meeting between the Prussian king and the French ambassador. Bismarck picked up a pen… cut a few lines… and turned diplomacy into an insult. Possibly the most dangerous edit in history. France took the bait and declared war. And within weeks, a German army that didn't officially exist yet… had crushed the French.",
 "On January 18, 1871… with Paris still under siege… Germany's princes gathered in the most famous room in France, the Hall of Mirrors at Versailles, and proclaimed the King of Prussia… Emperor of Germany.",
 "So look at who really built Germany. Napoleon, who tried to break it. The kings at Vienna, who tried to keep it divided. A king who refused its crown. And France… which declared the war that finished it. Germany was born inside a French palace… 95 years after America's Declaration of Independence.",
 "And France never forgot. 48 years later, after the First World War, it was Germany's turn to sign a peace treaty… and France chose the room. On June 28, 1919, the Treaty of Versailles was signed… in the very same Hall of Mirrors.",
 'The room where Germany was born… is the room where it was humbled.']
SPOKEN = {'1776': 3, '1867': 3, '1871': 3, '300': 2, '40': 1, '65': 2, '4': 1, '1806': 3, 'thousand-year-old': 3, '3': 1, '1813': 2, '2': 1, '39': 2, '1819': 2, '38': 2, '1834': 3, '1': 1, '1848': 3, '7': 1, '1870': 2, '18': 1, '95': 2, '48': 2, '28': 2, '1919': 2}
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
