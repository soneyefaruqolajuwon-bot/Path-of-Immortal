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
    "The United States declared independence in seventeen seventy six Canada became a country in eighteen sixty seven And Germany one of the oldest names in Europe didn't become a country until eighteen seventy one It's younger than both of them",
    "Because a hundred years before that this is what Germany looked like Not one country but more than three hundred Kingdoms duchies church lands free cities some smaller than a single county in Texas each with its own ruler its own taxes and sometimes its own army",
    "And here's the strange part more Americans list German as their ancestry than any other background Over forty million of them So if that's you pause and see if you can spot where your family came from Because back then your ancestors probably didn't call themselves German at all",
    "So how did three hundred pieces become one country in just sixty five years It comes down to four moments We'll count down to the one that finally made it happen And here's the twist running through all of them almost every person who tried to keep Germany divided ended up helping to build it",
    "Number four the man who stole a goddess",
    "In eighteen oh six Napoleon wiped out hundreds of tiny states and ended the thousand year old Holy Roman Empire If you saw our Short you know that part But that same year he crushed Prussia's army in a single day and marched into Berlin On top of the Brandenburg Gate stood a bronze goddess driving a chariot pulled by four horses the pride of the city Napoleon had her taken down packed into crates and shipped to Paris",
    "He wanted to break the Germans Instead he gave them the one thing three hundred separate rulers never could a reason to be angry together",
    "Number three the fairy tales that built a nation",
    "Before Napoleon a farmer in Bavaria and a merchant in Hamburg had about as much in common as a Texan and a Canadian Different rulers Different laws Even different words for the same things But under French occupation two brothers from the town of Hanau started going door to door collecting old folk tales told by ordinary families Cinderella Snow White Hansel and Gretel",
    "The Brothers Grimm weren't just collecting bedtime stories They were making an argument that all these little states shared one language and one culture long before they shared one country And it was a very hard argument to arrest because it was hiding inside children's books",
    "By eighteen thirteen people believed it At Leipzig German soldiers fought alongside Russia Austria and Sweden in what became known as the Battle of the Nations Roughly half a million soldiers The biggest battle Europe had ever seen Napoleon lost and two years later he was finished at Waterloo The goddess came home to Berlin now carrying an Iron Cross",
    "So did Germany finally unite No At the Congress of Vienna Europe's kings redrew the map And the German rulers who had grown rich on Napoleon's land simply kept it Three hundred states became thirty nine No shared government No shared army No shared money They had beaten Napoleon and then carefully protected the map he left behind",
    "Number two the country that was united by money before it was united by a flag",
    "Picture a merchant hauling a cart of cloth from Hamburg down to Bavaria Every few miles a new border A new toll A new currency even a different idea of how heavy a pound was In eighteen nineteen an economist named Friedrich List counted thirty eight customs and toll lines strangling trade inside Germany alone",
    "Imagine driving from New York to Chicago and paying a tax at every state line and at a few county lines too Eventually the cheapest option is to stay home",
    "List got so frustrated he moved to America to Pennsylvania just as the first railroads were changing everything He came home with a simple idea if you can't unite Germany's rulers unite its roads",
    "In eighteen thirty four Prussia led most of the German states into a customs union called the Zollverein Goods crossed freely Railways spread Factories boomed Thirty nine countries on paper were becoming one economy in practice And the biggest German power of all stayed out Austria",
    "That choice decided everything When the time came to pick who would lead a united Germany Prussia already held the money the trade and the railways Austria held the old title and very little else That's why Austria isn't part of Germany today",
    "And number one the editor who started a war",
    "In eighteen forty eight German liberals tried to unite the country the polite way They gathered in Frankfurt wrote a constitution and offered the crown to the King of Prussia He refused calling it a crown picked up from the gutter He didn't want a crown handed to him by ordinary people So he waited and got one handed to him by an army instead",
    "That army belonged to Otto von Bismarck In his first big speech as Prussia's leader he warned that the great questions of the day would not be settled by speeches and votes but by iron and blood",
    "He played it like chess One opponent at a time First Denmark Then Austria beaten in just seven weeks and pushed out of German affairs for good For his final move he needed something bigger a war so threatening that every German state north and south would have to stand together",
    "In eighteen seventy a telegram landed on his desk a polite report of a meeting between the Prussian king and the French ambassador Bismarck picked up a pen cut a few lines and turned diplomacy into an insult Possibly the most dangerous edit in history France took the bait and declared war And within weeks a German army that didn't officially exist yet had crushed the French",
    "On January eighteenth eighteen seventy one with Paris still under siege Germany's princes gathered in the most famous room in France the Hall of Mirrors at Versailles and proclaimed the King of Prussia Emperor of Germany",
    "So look at who really built Germany Napoleon who tried to break it The kings at Vienna who tried to keep it divided A king who refused its crown And France which declared the war that finished it Germany was born inside a French palace ninety five years after America's Declaration of Independence",
    "And France never forgot Forty eight years later after the First World War it was Germany's turn to sign a peace treaty and France chose the room On June twenty eighth nineteen nineteen the Treaty of Versailles was signed in the very same Hall of Mirrors",
    "The room where Germany was born is the room where it was humbled",
]
EXTRA = {"duchies": "D AH CH IY Z", "prussias": "P R AH SH AH Z", "redrew": "R IY D R UW", "zollverein": "T S AO L F ER AY N", "hanau": "HH AA N AW"}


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
