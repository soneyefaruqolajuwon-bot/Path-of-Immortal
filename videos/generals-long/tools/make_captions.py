"""Lower-third captions synced to vo/timing.json -> src/captions.js.
Display text per paragraph (digits, punctuation) is split into short chunks at punctuation; each chunk's spoken-word count
(numbers expanded via SPOKEN) maps it onto the aligner's word timings."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(HERE, "..")
sys.path.insert(0, HERE)
from render import BEATS
P = ["13 ships… against more than 130. In 1597, a Korean admiral who had just been tortured by his own king sailed into that fight… and he didn't lose a single ship.", "He's one of only a handful of commanders in history who NEVER lost a major battle. Not once. Not even Napoleon could say that… he lost seven.", 'And every one of them won the same way. They turned the map into a weapon. A narrow strait. Frozen mountain passes. A river gorge. The endless steppe.', "Five undefeated generals… counting down to the greatest of all. And the only thing that ever stopped HIM… wasn't an enemy.", 'Number five… the old man who crossed the Alps. Alexander Suvorov.', "Suvorov was a sickly kid in 18th-century Russia, and his father thought he'd never be a soldier. So he trained himself… cold baths, long runs, books on every battle ever fought. His whole method fit in one line: hard in training… easy in battle.", 'It worked. Over more than 60 battles, from Poland to Italy… he never lost one.', 'Then, in 1799, at 69 years old, he was trapped in Switzerland. French armies on every side. The only way out was straight up… over the Alps. In autumn. With no proper roads.', "His soldiers fought across a narrow gorge called the Devil's Bridge… then dragged themselves over a pass more than 8,000 feet high, through snow and fog, with almost no food. Thousands didn't make it. But the army escaped… and his record stayed perfect.", 'His reward? The highest rank in the Russian army. A few months later, the emperor turned on him. The general no enemy could beat… died in disgrace.', 'Number four… the general who rode around the Caspian Sea. Subutai.', "Subutai was a blacksmith's son from the Mongolian steppe who became Genghis Khan's greatest general. His secret was the steppe itself: every rider brought several spare horses, so a Mongol army could cover distances nobody thought possible.", "In 1221, Subutai was sent to chase a fleeing king. He never stopped. Around the Caspian Sea… over the Caucasus mountains… deep into what's now Ukraine. More than 5,000 miles.", 'At the Kalka River, the princes of Rus gathered a huge army to stop him. Subutai pretended to retreat for days… drew them out, stretched thin… then turned and smashed them. Then he simply rode home.', '20 years later, he did it again, all the way into Hungary. From China to the edge of Western Europe… no general covered more of the map.', 'Number three… the man called the Sword of God. Khalid ibn al-Walid.', "Here's the twist. Khalid's most famous early victory… was against the very side he'd go on to lead. In 625, he fought AGAINST the Muslim army at the Battle of Uhud… and his cavalry charge decided it.", 'A few years later, he switched sides. And the Prophet Muhammad gave him a new title: Sayf Allah… the Sword of God.', "By tradition, Khalid fought around 100 battles… and never lost one. His masterpiece came in 636, at the Yarmouk River, in today's Syria and Jordan. The Byzantine army was bigger. But the battlefield was cut by deep river gorges… and Khalid used them like the walls of a trap. He seized the bridges, closed the exits… and the Byzantine army had nowhere to go.", "And how did the undefeated Sword of God die? In bed. He's said to have complained there wasn't a spot on his body without a battle scar… and yet here he was, dying like an old camel.", "Quick pause… if you've made it this far, you're officially undefeated at watching Mapheld. Subscribe, and keep the streak alive.", 'Number two… remember those 13 ships? Admiral Yi Sun-sin.', 'In 1592, Japan invaded Korea. On land, Korea collapsed. But at sea, one admiral kept winning… with his famous turtle ships, armored warships covered in iron spikes.', 'Then his own government turned on him. A Japanese spy fed the king a fake tip. Yi refused to sail into what he knew was a trap… so the king had him arrested and tortured. His replacement sailed straight into it… and almost the entire Korean fleet was destroyed.', 'So they begged Yi to come back. He was handed what was left of the navy… 13 ships. And more than 130 Japanese warships were coming.', "Yi waited for them in the Myeongnyang Strait… a channel so narrow and so fast that its current switches direction several times a day. He waited… until the tide turned. The current reversed, the Japanese ships smashed into each other in the narrow channel… and Yi's 13 ships tore them apart. Around 30 Japanese ships destroyed. Not one of Yi's lost.", 'A year later, in his very last battle, Yi was hit by a bullet. His final order: "Don\'t tell anyone I\'m dead… the battle isn\'t over." His fleet won.', 'And number one… the man who conquered most of the known world by the age of 30. Alexander the Great.', 'Alexander became king of Macedon at 20, after his father was murdered. Two years later, he crossed into Asia… to take on the Persian Empire, the biggest empire on Earth.', 'At Gaugamela, in 331 BC, the Persian king Darius chose a wide, flat plain… and even had it leveled, so his chariots with blades on their wheels could charge at full speed. Alexander was badly outnumbered.', "So Alexander turned Darius's perfect battlefield against him. He led his cavalry off to the side… pulling the Persian lines apart… then turned and drove straight through the gap toward Darius himself. Darius fled. The empire fell.", 'Alexander kept marching… through Egypt, Persia, Afghanistan… all the way to India. More than 10,000 miles. Elephants, rivers, mountains… nothing could beat him in battle.', 'So what finally stopped him? Not an enemy. His own army. On the banks of an Indian river, his exhausted soldiers simply refused to march another step. Alexander the Great turned back… and two years later, he was dead at 32.', "So what made these five unbeatable? Suvorov had the mountains. Subutai had the steppe. Khalid had the gorges. Yi had the strait. And Alexander turned even his enemy's flat plain into a trap. Each one understood the ground better than the man across from him… and made the map fight for him.", 'Napoleon lost seven battles… and died a prisoner on a tiny island in the middle of the ocean. These five never lost one.']
SPOKEN = {'13': 1, '130': 3, '1597': 3, '18th-century': 2, '60': 1, '1799': 3, '69': 2, '8,000': 2, '1221': 3, '5,000': 2, '20': 1, '625': 3, '100': 2, '636': 3, 'Sun-sin': 2, '1592': 3, '30': 1, '331': 3, 'BC': 2, '10,000': 2, '32': 2, 'al-Walid': 2}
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
