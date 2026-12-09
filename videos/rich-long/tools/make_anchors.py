"""Map the Dec 9 re-record onto the existing storyboard: match each line's words to the old take's words
(same word -> same visual moment). Prints ANCHORS for render.py. Old timing lives in vo_old_timing.json."""
import json, os, difflib
HERE = os.path.dirname(os.path.abspath(__file__))
OLD = json.load(open(os.path.join(HERE, "vo_old_timing.json")))
NEW = json.load(open(os.path.join(HERE, "..", "vo", "timing.json")))
STARTS = {1: 0, 2: 12.42, 3: 26.35, 4: 44.17, 5: 61.55, 6: 79.63, 7: 106.23, 8: 123.66, 9: 129.94, 10: 147.92, 11: 171.01,
          12: 196.02, 13: 206.66, 14: 229.84, 15: 241.57, 16: 265.56, 17: 277.32}
STOP = {"the", "a", "and", "of", "to", "it", "is", "in", "on", "that", "but", "so", "its", "they", "their", "this", "more", "than", "about"}
def auto(skip=()):
    out = []
    for b in range(1, 18):
        if b in skip: continue
        o, n = OLD[f"{b:02d}"], NEW[f"{b:02d}"]
        sm = difflib.SequenceMatcher(None, [w for w, *_ in o], [w for w, *_ in n], autojunk=False)
        last = -9
        for blk in sm.get_matching_blocks():
            for k in range(blk.size):
                ow, nw = o[blk.a + k], n[blk.b + k]
                if ow[0] in STOP: continue
                tn = round(STARTS[b] + 0.06 + ow[1], 2)
                if tn - last < 0.5: continue
                nth = sum(1 for w, *_ in n[:blk.b + k] if w == nw[0])
                out.append((b, nw[0], nth, tn)); last = tn
    return out
if __name__ == "__main__":
    for a in auto(): print(a)
