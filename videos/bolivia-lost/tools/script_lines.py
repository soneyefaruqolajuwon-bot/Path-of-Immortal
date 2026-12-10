"""Display paragraphs (captions) + their spoken form (aligner)."""
import os, re
HERE = os.path.dirname(os.path.abspath(__file__))
P = [l.strip() for l in open(os.path.join(HERE, "script.txt")) if l.strip()]
SPOKEN = {"1879": "eighteen seventy nine", "5,000": "five thousand", "4": "four", "60": "sixty", "8%": "eight percent", "20": "twenty",
          "10,000": "ten thousand", "2,000": "two thousand", "95%": "ninety five percent", "90": "ninety", "16": "sixteen", "St.": "saint", "30": "thirty", "70": "seventy", "44": "forty four", "two-thirds": "two thirds"}
def spoken(par):
    out = []
    for tk in par.split():
        k = tk.strip("…,.:?!\"")
        out.append(SPOKEN.get(k, k))
    return re.sub(r"[-–]", " ", " ".join(out))
LINES = [spoken(p) for p in P]
