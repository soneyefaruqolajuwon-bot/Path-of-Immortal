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
    "Thirteen ships against more than one hundred thirty In fifteen ninety seven a Korean admiral who had just been tortured by his own king sailed into that fight and he didn't lose a single ship",
    "He's one of only a handful of commanders in history who never lost a major battle Not once Not even Napoleon could say that he lost seven",
    "And every one of them won the same way They turned the map into a weapon A narrow strait Frozen mountain passes A river gorge The endless steppe",
    "Five undefeated generals counting down to the greatest of all And the only thing that ever stopped him wasn't an enemy",
    "Number five the old man who crossed the Alps Alexander Suvorov",
    "Suvorov was a sickly kid in eighteenth century Russia and his father thought he'd never be a soldier So he trained himself cold baths long runs books on every battle ever fought His whole method fit in one line hard in training easy in battle",
    "It worked Over more than sixty battles from Poland to Italy he never lost one",
    "Then in seventeen ninety nine at sixty nine years old he was trapped in Switzerland French armies on every side The only way out was straight up over the Alps In autumn With no proper roads",
    "His soldiers fought across a narrow gorge called the Devil's Bridge then dragged themselves over a pass more than eight thousand feet high through snow and fog with almost no food Thousands didn't make it But the army escaped and his record stayed perfect",
    "His reward The highest rank in the Russian army A few months later the emperor turned on him The general no enemy could beat died in disgrace",
    "Number four the general who rode around the Caspian Sea Subutai",
    "Subutai was a blacksmith's son from the Mongolian steppe who became Genghis Khan's greatest general His secret was the steppe itself every rider brought several spare horses so a Mongol army could cover distances nobody thought possible",
    "In twelve twenty one Subutai was sent to chase a fleeing king He never stopped Around the Caspian Sea over the Caucasus mountains deep into what's now Ukraine More than five thousand miles",
    "At the Kalka River the princes of Rus gathered a huge army to stop him Subutai pretended to retreat for days drew them out stretched thin then turned and smashed them Then he simply rode home",
    "Twenty years later he did it again all the way into Hungary From China to the edge of Western Europe no general covered more of the map",
    "Number three the man called the Sword of God Khalid ibn al Walid",
    "Here's the twist Khalid's most famous early victory was against the very side he'd go on to lead In six twenty five he fought against the Muslim army at the Battle of Uhud and his cavalry charge decided it",
    "A few years later he switched sides And the Prophet Muhammad gave him a new title Sayf Allah the Sword of God",
    "By tradition Khalid fought around one hundred battles and never lost one His masterpiece came in six thirty six at the Yarmouk River in today's Syria and Jordan The Byzantine army was bigger But the battlefield was cut by deep river gorges and Khalid used them like the walls of a trap He seized the bridges closed the exits and the Byzantine army had nowhere to go",
    "And how did the undefeated Sword of God die In bed He's said to have complained there wasn't a spot on his body without a battle scar and yet here he was dying like an old camel",
    "Quick pause if you've made it this far you're officially undefeated at watching Mapheld Subscribe and keep the streak alive",
    "Number two remember those thirteen ships Admiral Yi Sun sin",
    "In fifteen ninety two Japan invaded Korea On land Korea collapsed But at sea one admiral kept winning with his famous turtle ships armored warships covered in iron spikes",
    "Then his own government turned on him A Japanese spy fed the king a fake tip Yi refused to sail into what he knew was a trap so the king had him arrested and tortured His replacement sailed straight into it and almost the entire Korean fleet was destroyed",
    "So they begged Yi to come back He was handed what was left of the navy thirteen ships And more than one hundred thirty Japanese warships were coming",
    "Yi waited for them in the Myeongnyang Strait a channel so narrow and so fast that its current switches direction several times a day He waited until the tide turned The current reversed the Japanese ships smashed into each other in the narrow channel and Yi's thirteen ships tore them apart Around thirty Japanese ships destroyed Not one of Yi's lost",
    "A year later in his very last battle Yi was hit by a bullet His final order Don't tell anyone I'm dead the battle isn't over His fleet won",
    "And number one the man who conquered most of the known world by the age of thirty Alexander the Great",
    "Alexander became king of Macedon at twenty after his father was murdered Two years later he crossed into Asia to take on the Persian Empire the biggest empire on Earth",
    "At Gaugamela in three thirty one B C the Persian king Darius chose a wide flat plain and even had it leveled so his chariots with blades on their wheels could charge at full speed Alexander was badly outnumbered",
    "So Alexander turned Darius's perfect battlefield against him He led his cavalry off to the side pulling the Persian lines apart then turned and drove straight through the gap toward Darius himself Darius fled The empire fell",
    "Alexander kept marching through Egypt Persia Afghanistan all the way to India More than ten thousand miles Elephants rivers mountains nothing could beat him in battle",
    "So what finally stopped him Not an enemy His own army On the banks of an Indian river his exhausted soldiers simply refused to march another step Alexander the Great turned back and two years later he was dead at thirty two",
    "So what made these five unbeatable Suvorov had the mountains Subutai had the steppe Khalid had the gorges Yi had the strait And Alexander turned even his enemy's flat plain into a trap Each one understood the ground better than the man across from him and made the map fight for him",
    "Napoleon lost seven battles and died a prisoner on a tiny island in the middle of the ocean These five never lost one",
]
EXTRA = {"suvorov": "S UW V AO R AO F", "suvorov's": "S UW V AO R AO F S", "subutai": "S UW B UW T AY", "khalid": "K AA L IH D", "khalid's": "K AA L IH D Z", "ibn": "IH B AH N", "al": "AE L", "walid": "W AA L IY D",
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
