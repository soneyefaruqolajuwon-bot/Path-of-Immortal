"""Display paragraphs (captions) + their spoken form (aligner)."""
import os, re
HERE = os.path.dirname(os.path.abspath(__file__))
P = [l.strip() for l in open(os.path.join(HERE, "script.txt")) if l.strip()]
SPOKEN = {"1906": "nineteen oh six", "1920": "nineteen twenty", "25%": "twenty five percent", "8%": "eight percent", "22": "twenty two",
          "1930s": "nineteen thirties", "1998": "nineteen ninety eight", "1970s": "nineteen seventies", "200": "two hundred",
          "2005": "two thousand five", "2017": "twenty seventeen", "EU": "e u", "40": "forty", "50": "fifty"}
def spoken(par):
    out = []
    for tk in par.split():
        k = tk.strip("…,.:?!\"")
        out.append(SPOKEN.get(k, k))
    return re.sub(r"[-–]", " ", " ".join(out))
LINES = [spoken(p) for p in P]
